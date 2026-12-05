import { useState } from 'react';
import { AT_DEFAULT, officer, sizing } from '../data.js';
import { emi, tk } from '../format.js';
import { useDemo } from '../store.jsx';
import { Card, Icon } from './ui.jsx';

// The four choices open to the officer. Nirikkhon never picks one.
export const DECISIONS = [
  { id: 'approve', label: 'Approve as recommended' },
  { id: 'other', label: 'Approve a different amount' },
  { id: 'hold', label: 'Hold for original statement' },
  { id: 'decline', label: 'Decline' },
];

export function decisionText(d) {
  const cond = d.conditional ? ', on condition that the original bank statement is checked' : '';
  if (d.choice === 'approve') return `Approve ${tk(sizing.recommended)} as recommended${cond}.`;
  if (d.choice === 'other') return `Approve a different amount: ${tk(d.amount)}${cond}.`;
  if (d.choice === 'hold') return 'Hold until the original bank statement is checked.';
  return 'Decline the application.';
}

const MIN_AMOUNT = 10000;

export default function Decision() {
  const { decision, setDecision, log, flagStatus } = useDemo();
  const pending = flagStatus[1] !== 'explained';
  const [choice, setChoice] = useState(decision?.choice || '');
  const [amount, setAmount] = useState(String(decision?.amount || 250000));
  const [reason, setReason] = useState(decision?.reason || '');
  const [editing, setEditing] = useState(false);

  const n = Number(amount);
  const amountOk = n >= MIN_AMOUNT && n <= sizing.bbCap;
  const monthly = amountOk ? emi(n, sizing.rate, sizing.tenure) : 0;
  const within = monthly <= AT_DEFAULT.safeEmi;
  const needsReason = choice === 'other' || choice === 'decline';
  const ready = choice && (choice !== 'other' || amountOk) && (!needsReason || reason.trim());

  const record = (e) => {
    e.preventDefault();
    if (!ready) return;
    const d = { choice, amount: choice === 'other' ? n : null, reason: reason.trim(), conditional: pending };
    setDecision(d);
    setEditing(false);
    log(officer.name, `Decision recorded: ${decisionText(d)}${d.reason ? ` Reason: ${d.reason}` : ''}`, needsReason);
  };

  if (decision && !editing) {
    return (
      <Card title="Officer decision">
        <div className="dec-done" role="status">
          <span className="dec-done-k"><Icon name="check" size={16} /> Recorded by {officer.name}</span>
          <strong>{decisionText(decision)}</strong>
          {decision.reason && <span className="small">Reason: {decision.reason}</span>}
        </div>
        <button className="btn btn-ghost btn-sm" onClick={() => setEditing(true)}>Change decision</button>
      </Card>
    );
  }

  return (
    <Card title="Officer decision" sub="Your call, not the system’s. It is saved to the audit log.">
      <form className="dec" onSubmit={record}>
        <fieldset>
          <legend className="sr-only">Decision on this application</legend>
          {DECISIONS.map((d) => (
            <label key={d.id} className={`dec-opt ${choice === d.id ? 'on' : ''}`}>
              <input type="radio" name="decision" value={d.id} checked={choice === d.id} onChange={() => setChoice(d.id)} />
              <span>
                {d.label}
                {d.id === 'approve' && <small>{tk(sizing.recommended)} · 24 months{pending ? ' · conditional' : ''}</small>}
              </span>
            </label>
          ))}
        </fieldset>

        {choice === 'other' && (
          <div className="dec-field">
            <label htmlFor="dec-amount">Amount (Tk)</label>
            <input id="dec-amount" type="number" min={MIN_AMOUNT} max={sizing.bbCap} step="10000" value={amount} onChange={(e) => setAmount(e.target.value)} />
            <p className={`dec-check ${amountOk && within ? 'ok' : 'warn'}`} aria-live="polite">
              <Icon name={amountOk && within ? 'check' : 'alert'} size={14} />
              {amountOk
                ? `Instalment ${tk(monthly)}: ${within ? 'within' : 'above'} the safe limit of ${tk(AT_DEFAULT.safeEmi)} at a 20% drop.`
                : `Enter an amount from ${tk(MIN_AMOUNT)} to ${tk(sizing.bbCap)}.`}
            </p>
          </div>
        )}

        {choice && (
          <div className="dec-field">
            <label htmlFor="dec-reason">Reason {needsReason ? '(required)' : '(optional)'}</label>
            <textarea id="dec-reason" rows={2} value={reason} onChange={(e) => setReason(e.target.value)} />
          </div>
        )}

        <button type="submit" className="btn btn-primary btn-block" disabled={!ready}>Record decision</button>
      </form>
    </Card>
  );
}

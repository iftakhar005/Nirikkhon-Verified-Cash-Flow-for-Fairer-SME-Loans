import { Fragment, useState } from 'react';
import { BANK, bkashRows, flags, pdfMeta, statementRows } from '../data.js';
import { groupBD } from '../format.js';
import { Badge, Card, FileStrip, Icon, NextLink } from '../components/ui.jsx';
import { go, useDemo } from '../store.jsx';

const STATUS_TEXT = {
  open: ['Open · needs officer action', 'amber', 'alert'],
  requested: ['Original statement requested (logged)', 'info', 'send'],
  explained: ['Marked as explained (logged)', 'teal', 'check'],
  counted: ['Handled: counted once, not as sales', 'teal', 'check'],
  excluded: ['Handled: excluded from income', 'teal', 'check'],
};

function Annotation({ flagId }) {
  if (flagId === 1)
    return (
      <div className="annot">
        <strong>Balance break.</strong> Row 40 balance Tk 36,210 + row 41 credit Tk 12,000 = <strong>expected Tk 48,210</strong>.
        Statement shows <strong>Tk 98,210</strong>. Gap: exactly <strong>Tk 50,000</strong>, carried into every later balance.
      </div>
    );
  if (flagId === 3)
    return (
      <div className="annot">
        <strong>Loan, not income.</strong> Tk 60,000 disbursed by a microfinance institution (loan a/c 22-0193). Excluded from verified income.
      </div>
    );
  return null;
}

export default function Evidence({ params }) {
  const sel = Number(params.flag) || 1;
  const flag = flags.find((f) => f.id === sel) || flags[0];
  const { flagStatus, setFlag, flagNotes, log } = useDemo();
  const [explaining, setExplaining] = useState(null);
  const [reason, setReason] = useState('');

  const ask = (f) => {
    setFlag(f.id, 'requested');
    log('Tanvir Hasan', `Flag ${f.id}: asked borrower for an original statement from the bank (SMS sent).`);
  };
  const explain = (f) => {
    const why = reason.trim() || 'Borrower explanation recorded in branch visit notes.';
    setFlag(f.id, 'explained', why);
    log('Tanvir Hasan', `Flag ${f.id} marked as explained. Reason: ${why}`, true);
    setExplaining(null);
    setReason('');
  };

  return (
    <div className="stack">
      <FileStrip />
      <div className="grid-evidence">
        {/* ---------- Left: the source document ---------- */}
        <div className="stack">
          <div className="doc" aria-label="Bank statement page 4 of 9">
            <div className="doc-head">
              <div>
                <div className="doc-bank">{BANK}</div>
                <div className="doc-sub">Mirpur Branch · Statement of Account</div>
              </div>
              <div className="doc-right">
                <div>A/C: Current ****4417</div>
                <div>Name: RINA AKTER (RINA'S SAREE GHOR)</div>
                <div>Period: 01/05/2026 – 31/10/2026</div>
              </div>
            </div>
            <div className="doc-pagebar">
              <span>Page 4 of 9 · July 2026 · rows 31–44 of 44</span>
              <span className="doc-src">Source: Statement_May-Oct_2026.pdf</span>
            </div>
            <table className="stmt">
              <thead>
                <tr>
                  <th>Row</th><th>Date</th><th>Particulars</th><th>Ref.</th>
                  <th className="num">Debit (Tk)</th><th className="num">Credit (Tk)</th><th className="num">Balance (Tk)</th>
                </tr>
              </thead>
              <tbody>
                {statementRows.map((r) => {
                  const hit = flag.rows.includes(r.r);
                  const otherFlag = flags.find((f) => f.id !== flag.id && f.rows.includes(r.r));
                  return (
                    <Fragment key={r.r}>
                      <tr className={hit ? 'stmt-hit' : otherFlag ? 'stmt-other' : ''}>
                        <td className="stmt-row">
                          {hit ? <span className="row-tag"><Icon name="flag" size={11} /> {r.r}</span> : r.r}
                        </td>
                        <td>{r.date}</td>
                        <td className="stmt-desc">{r.desc}</td>
                        <td className="stmt-ref">{r.ref}</td>
                        <td className="num">{r.dr ? groupBD(r.dr) : ''}</td>
                        <td className="num">{r.cr ? groupBD(r.cr) : ''}</td>
                        <td className="num">
                          {r.expected && hit ? (
                            <span className="bal-break">
                              {groupBD(r.bal)}
                              <span className="bal-exp">expected {groupBD(r.expected)}</span>
                            </span>
                          ) : (
                            groupBD(r.bal)
                          )}
                        </td>
                      </tr>
                      {hit && (r.r === 41 || r.r === 35) && (
                        <tr className="stmt-annot"><td colSpan={7}><Annotation flagId={flag.id} /></td></tr>
                      )}
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
            <div className="doc-foot">
              Rows highlighted in amber and marked with a flag icon belong to the selected flag. Rows with a dotted outline belong to other flags.
            </div>
          </div>

          {flag.id === 1 && (
            <Card title="PDF file check" sub="Metadata read from Statement_May-Oct_2026.pdf">
              <dl className="kv kv-meta">
                {pdfMeta.map((m) => (
                  <div key={m.k}>
                    <dt>{m.k}</dt>
                    <dd>
                      {m.v}{' '}
                      {m.ok ? <Badge tone="teal" icon="check">OK</Badge> : <Badge tone="amber" icon="alert">Check</Badge>}
                    </dd>
                  </div>
                ))}
              </dl>
            </Card>
          )}

          {flag.id === 2 && (
            <>
              <div className="doc doc-bkash" aria-label="bKash statement page 3">
                <div className="doc-pagebar">
                  <span>bKash statement · wallet 017XXXXX482 · page 3 of 7</span>
                  <span className="doc-src">Source: bKash_statement_017XXXXX482.pdf</span>
                </div>
                <table className="stmt">
                  <thead>
                    <tr><th>Row</th><th>Date / time</th><th>Transaction</th><th className="num">In (Tk)</th><th className="num">Out (Tk)</th></tr>
                  </thead>
                  <tbody>
                    {bkashRows.map((r) => {
                      const hit = flag.bkashRows.includes(r.r);
                      return (
                        <tr key={r.r} className={hit ? 'stmt-hit' : ''}>
                          <td className="stmt-row">{hit ? <span className="row-tag"><Icon name="flag" size={11} /> {r.r}</span> : r.r}</td>
                          <td>{r.date}</td>
                          <td className="stmt-desc">{r.desc}</td>
                          <td className="num">{r.dir === 'in' ? groupBD(r.amt) : ''}</td>
                          <td className="num">{r.dir === 'out' ? groupBD(r.amt) : ''}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <Card title="All 4 round trips" sub="Same Tk 1,20,000, bank → own bKash → bank">
                <table className="table table-compact">
                  <thead><tr><th>Out of bank</th><th>Back to bank</th><th>Days</th><th className="num">Amount</th><th>Source rows</th></tr></thead>
                  <tbody>
                    {flag.trips.map((t) => (
                      <tr key={t.out} className={t.out === '14 Jul' ? 'row-sel' : ''}>
                        <td>{t.out}</td><td>{t.back}</td><td>{t.days}</td><td className="num">Tk 1,20,000</td><td className="mono small">{t.src}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
            </>
          )}
        </div>

        {/* ---------- Right: the flags ---------- */}
        <div className="stack">
          <div className="flags-head">
            <h2 className="card-title">3 flags found</h2>
            <p className="card-sub">Plain-language reasons. Click a flag to highlight its rows. The officer decides what to do.</p>
          </div>
          {flags.map((f) => {
            const st = STATUS_TEXT[flagStatus[f.id]];
            const active = f.id === flag.id;
            return (
              <article
                key={f.id}
                className={`flag-card ${active ? 'flag-active' : ''}`}
                onClick={() => go(`/evidence?flag=${f.id}`)}
                role="button"
                tabIndex={0}
                aria-pressed={active}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(`/evidence?flag=${f.id}`); } }}
              >
                <div className="flag-top">
                  <span className="flag-num"><Icon name="flag" size={13} /> Flag {f.id}</span>
                  <span className="flag-src">{f.source}</span>
                </div>
                <h3 className="flag-title">{f.title}</h3>
                <p className="flag-plain">{f.plain}</p>
                <div className="flag-effect"><strong>Effect:</strong> {f.effect}</div>
                <div className="flag-status">
                  <Badge tone={st[1]} icon={st[2]}>{st[0]}</Badge>
                </div>
                {flagNotes[f.id] && <div className="flag-note">Officer note: {flagNotes[f.id]}</div>}
                {active && (
                  <div className="flag-actions" onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()}>
                    {f.id === 1 && <p className="flag-reco"><Icon name="arrow" size={13} /> Suggested: {f.action}</p>}
                    {explaining === f.id ? (
                      <div className="explain-box">
                        <label htmlFor={`why-${f.id}`}>Reason (saved to audit log)</label>
                        <textarea
                          id={`why-${f.id}`}
                          rows={2}
                          value={reason}
                          onChange={(e) => setReason(e.target.value)}
                          placeholder="e.g. Borrower brought a bank-sealed statement; balances match."
                        />
                        <div className="btn-row">
                          <button className="btn btn-primary btn-sm" onClick={() => explain(f)}>Save as explained</button>
                          <button className="btn btn-ghost btn-sm" onClick={() => setExplaining(null)}>Cancel</button>
                        </div>
                      </div>
                    ) : (
                      <div className="btn-row">
                        <button className="btn btn-amber btn-sm" onClick={() => ask(f)} disabled={flagStatus[f.id] === 'requested'}>
                          <Icon name="send" size={14} /> Ask borrower for original
                        </button>
                        <button className="btn btn-secondary btn-sm" onClick={() => setExplaining(f.id)}>
                          <Icon name="check" size={14} /> Mark as explained (logged)
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
          <NextLink to="/cashflow">See rebuilt cash flow</NextLink>
        </div>
      </div>
    </div>
  );
}

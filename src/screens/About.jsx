import { Icon, Logo } from '../components/ui.jsx';
import { team } from '../data.js';
import { go, useDemo } from '../store.jsx';

const STEPS = [
  ['Read', 'Extract every transaction from bank, bKash and courier files, each with a page and row source link.'],
  ['Check', 'Catch edited statements: running-balance breaks, PDF metadata, duplicate rows.'],
  ['Untangle', 'Spot money going in circles between the owner’s own accounts, and loan inflows that are not income.'],
  ['Rebuild', 'Rebuild real monthly business income and match courier payouts to deposits.'],
  ['Size', 'Recommend a safe loan with a stress slider, within Bangladesh Bank’s Tk 5 lakh f-commerce cap.'],
  ['Memo', 'Draft an English or Bangla credit memo where every number links to its source. The officer decides.'],
];

export default function About() {
  const { resetDemo } = useDemo();
  return (
    <div className="stack about">
      <section className="hero">
        <div className="hero-text">
          <div className="hero-brand"><Logo size={44} /><span>Nirikkhon</span></div>
          <h2 className="hero-title">Verified cash flow for fairer SME loans.</h2>
          <p className="hero-lead">
            <em>Nirikkhon</em> means “careful inspection” in Bangla. It helps SME credit officers at Bangladeshi banks and NBFIs read a small
            business’s bank statement, bKash statement and courier payouts in minutes, see what is real, and size a loan the borrower can repay.
          </p>
          <div className="btn-row">
            <button className="btn btn-primary" onClick={() => { resetDemo(); go('/request'); }}>Start guided demo <Icon name="arrow" size={16} /></button>
            <a className="btn btn-secondary on-dark" href="#/evidence">Jump to evidence</a>
          </div>
        </div>
        <div className="hero-card" aria-hidden="true">
          <div className="hc-row"><span>Claimed</span><span className="hc-strike">Tk 4.9 lakh/month</span></div>
          <div className="hc-row hc-teal"><span>✓ Verified</span><span>Tk 2.1 lakh/month</span></div>
          <div className="hc-row hc-amber"><span>⚑ Flags</span><span>3 found</span></div>
          <div className="hc-row"><span>Safe loan</span><span>Tk 2,80,000</span></div>
        </div>
      </section>

      <div className="grid-2">
        <section className="card">
          <div className="card-body">
            <h2 className="card-title">The problem</h2>
            <ul className="about-list">
              <li>CMSME loans were <strong>15.87%</strong> of total bank lending in Q1 2026, against Bangladesh Bank’s <strong>25.5%</strong> target (TBS).</li>
              <li>Assessing a small loan costs a bank about <strong>Tk 10,000–12,000 per file</strong> (verbal estimates from industry figures), so small files are slow or skipped.</li>
              <li>F-commerce sellers earn through bKash and courier cash on delivery. Their income is real but scattered, and statements are easy to edit.</li>
              <li>Officers spend days reconciling PDFs by hand, and still miss edited balances, money cycled between the owner’s own accounts, and hidden loans.</li>
            </ul>
          </div>
        </section>
        <section className="card">
          <div className="card-body">
            <h2 className="card-title">What Nirikkhon does</h2>
            <ul className="about-list">
              <li>Shows <strong>verified</strong> monthly income instead of the raw sum of inflows.</li>
              <li>Explains every flag in plain language, with a link to the exact page and row.</li>
              <li>Sizes the loan on the weakest month under stress, so the borrower is not over-lent.</li>
              <li>Keeps a full audit log and a replay check. <strong>The officer always decides.</strong></li>
            </ul>
          </div>
        </section>
      </div>

      <section className="card">
        <div className="card-body">
          <h2 className="card-title">How it works, in 6 steps</h2>
          <ol className="steps6">
            {STEPS.map(([t, d], i) => (
              <li key={t}>
                <span className="s6-n">{i + 1}</span>
                <span className="s6-t">{t}</span>
                <span className="s6-d">{d}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="card">
        <div className="card-body">
          <h2 className="card-title">{team.name}</h2>
          <ul className="about-list">
            {team.members.map((m) => <li key={m}>{m}</li>)}
          </ul>
        </div>
      </section>

      <div className="about-note">
        <Icon name="alert" size={16} />
        <span>
          Static mockup for Aethermind 2026 Round 1. No backend or AI code yet; built Dec 11–20. All borrower and officer names, accounts and amounts are synthetic.
        </span>
      </div>
    </div>
  );
}

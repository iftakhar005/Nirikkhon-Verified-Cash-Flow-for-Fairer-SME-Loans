import { Icon } from '../components/ui.jsx';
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
      <header className="page-head">
        <div>
          <h1 className="sh-title">About Nirikkhon</h1>
          <p className="sh-try"><span className="bn" lang="bn">নিরীক্ষণ</span> means “careful inspection” in Bangla.</p>
        </div>
        <button className="btn btn-amber btn-lg" onClick={() => { resetDemo(); go('/request'); }}>
          <Icon name="play" size={16} /> Start guided demo
        </button>
      </header>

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

      <div className="grid-2">
        <section className="card">
          <div className="card-body">
            <h2 className="card-title">In this prototype</h2>
            <ul className="about-list">
              <li>Clickable screens for one synthetic loan file.</li>
              <li>Live loan arithmetic: the stress slider and the officer’s own amount.</li>
              <li>Source links, flag actions, officer decision and audit log (kept in the browser only).</li>
            </ul>
          </div>
        </section>
        <section className="card">
          <div className="card-body">
            <h2 className="card-title">Planned for the build phase</h2>
            <ul className="about-list">
              <li>Reading real statement layouts into transactions with page and row sources.</li>
              <li>Balance, PDF metadata and money-flow checks on uploaded files.</li>
              <li>Memo drafting and a true replay from the raw files.</li>
            </ul>
          </div>
        </section>
      </div>

      <div className="about-note">
        <Icon name="alert" size={16} />
        <span>
          Static mockup for Aethermind 2026 Round 1. No backend or AI code yet; the build phase is Dec 11–20. All names, accounts and amounts are synthetic.
        </span>
      </div>
    </div>
  );
}

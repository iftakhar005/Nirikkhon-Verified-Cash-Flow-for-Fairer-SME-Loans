import { AT_DEFAULT, EMI_RECOMMENDED, TOTAL_TX, borrower, flags, income, sizing, team } from '../data.js';
import { groupBD, lakh, tk } from '../format.js';
import { Icon, Logo } from '../components/ui.jsx';
import { go, useDemo } from '../store.jsx';

const PHASES = [
  {
    n: '1',
    t: 'Collect, with consent',
    d: `The borrower agrees in Bangla and shares bank, bKash and courier files. ${groupBD(TOTAL_TX)} transactions, each tied to its page and row.`,
    to: '/request',
    steps: 'Steps 1–2',
  },
  {
    n: '2',
    t: 'Find what is real',
    d: 'Spot an edited statement, money going in circles and a hidden loan. Rebuild the real monthly income.',
    to: '/evidence',
    steps: 'Steps 3–4',
  },
  {
    n: '3',
    t: 'Lend safely',
    d: 'Size the loan on the weakest month under stress, draft a source-linked memo, and let the officer decide.',
    to: '/sizing',
    steps: 'Steps 5–6',
  },
];

const FLAG_LINES = {
  1: 'Statement edited: Tk 50,000 inserted',
  2: 'Same Tk 1,20,000 cycled 4 times',
  3: 'Tk 60,000 loan counted as income',
};

export default function Intro() {
  const { resetDemo } = useDemo();
  const start = () => {
    resetDemo();
    go('/request');
  };
  const verifiedPct = (income.verifiedAvg / income.claimedAvg) * 100;

  return (
    <div className="intro-page">
      <header className="intro-bar">
        <a href="#/" className="brand" aria-label="Nirikkhon, introduction">
          <Logo />
          <span className="brand-name">Nirikkhon</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#/queue">Officer queue</a>
          <a href="#/about">About</a>
        </nav>
        <span className="demo-badge" title="All names, accounts and numbers are invented for this demo">
          <span className="dot" aria-hidden="true" />
          Demo · synthetic data
        </span>
      </header>

      <main className="intro screen-enter">
        <section className="intro-hero">
          <div className="intro-copy">
            <p className="intro-kicker">For SME credit officers at Bangladeshi banks and NBFIs</p>
            <h1 className="intro-title">Verified cash flow for <span>fairer SME loans.</span></h1>
            <p className="intro-lead">
              Small sellers earn through bKash and courier cash on delivery. <strong>Nirikkhon</strong> <span className="bn" lang="bn">(নিরীক্ষণ)</span> reads
              their statements, shows what is real, and suggests a loan they can repay.
            </p>
            <div className="intro-cta">
              <button className="btn btn-amber btn-xl" onClick={start}>
                <Icon name="play" size={17} /> Start guided demo
              </button>
              <a className="btn btn-outline-dark btn-xl" href="#/queue">Open officer queue</a>
            </div>
            <p className="intro-note">6 steps · about 2 minutes</p>
          </div>

          <div className="case" aria-label="Demo case summary">
            <div className="case-head">
              <div>
                <div className="case-biz">{borrower.business}</div>
                <div className="case-sub">Facebook saree seller · Mirpur, Dhaka</div>
              </div>
              <div className="case-ask">
                <span>Asks for</span>
                <strong>{tk(borrower.requested)}</strong>
              </div>
            </div>

            <div className="case-bars">
              <div className="cbar">
                <div className="cbar-top"><span>Statements seem to show</span><strong className="strike">{lakh(income.claimedAvg)}/month</strong></div>
                <div className="cbar-track" aria-hidden="true"><div className="cbar-fill claimed" style={{ width: '100%' }} /></div>
              </div>
              <div className="cbar">
                <div className="cbar-top"><span><Icon name="check" size={14} /> Verified sales</span><strong className="teal">{lakh(income.verifiedAvg)}/month</strong></div>
                <div className="cbar-track" aria-hidden="true"><div className="cbar-fill verified" style={{ width: `${verifiedPct}%` }} /></div>
              </div>
            </div>

            <ul className="case-flags">
              {flags.map((f) => (
                <li key={f.id}><Icon name="flag" size={14} /> {FLAG_LINES[f.id]}</li>
              ))}
            </ul>

            <div className="case-result">
              <div>
                <span>Safe to lend</span>
                <strong>{tk(sizing.recommended)}</strong>
              </div>
              <p>{tk(EMI_RECOMMENDED)} a month, within the safe limit of {tk(AT_DEFAULT.safeEmi)}. Conditional on an original bank statement. The officer makes the final decision.</p>
            </div>
          </div>
        </section>

        <section className="phases" aria-label="How it works">
          {PHASES.map((p) => (
            <a key={p.n} className="phase" href={`#${p.to}`}>
              <span className="phase-n" aria-hidden="true">{p.n}</span>
              <span className="phase-t">{p.t}</span>
              <span className="phase-d">{p.d}</span>
              <span className="phase-go">{p.steps} <Icon name="arrow" size={13} /></span>
            </a>
          ))}
        </section>

        <footer className="intro-foot">
          <span><Icon name="alert" size={14} /> Decision support only. The credit officer makes the final decision.</span>
          <span className="intro-foot-r">
            <Logo size={20} /> {team.name} · Aethermind 2026, Round 1 · Static prototype with synthetic demo data
          </span>
        </footer>
      </main>
    </div>
  );
}

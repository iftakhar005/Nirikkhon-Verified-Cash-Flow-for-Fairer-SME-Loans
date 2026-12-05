import { useEffect, useState } from 'react';
import { go, useDemo, useHashRoute } from './store.jsx';
import { borrower, demoSteps, officer } from './data.js';
import { FileLine, Icon, Logo, Stepper } from './components/ui.jsx';
import Intro from './screens/Intro.jsx';
import Queue from './screens/Queue.jsx';
import RequestDocs from './screens/RequestDocs.jsx';
import Intake from './screens/Intake.jsx';
import Evidence from './screens/Evidence.jsx';
import CashFlow from './screens/CashFlow.jsx';
import Sizing from './screens/Sizing.jsx';
import Memo from './screens/Memo.jsx';
import About from './screens/About.jsx';

const SCREENS = {
  '/': Intro,
  '/queue': Queue,
  '/request': RequestDocs,
  '/intake': Intake,
  '/evidence': Evidence,
  '/cashflow': CashFlow,
  '/sizing': Sizing,
  '/memo': Memo,
  '/about': About,
};

export default function App() {
  const { path: rawPath, params } = useHashRoute();
  const path = SCREENS[rawPath] ? rawPath : '/';
  const Screen = SCREENS[path];
  const step = demoSteps.find((s) => s.path === path);
  const isAbout = path === '/about';
  const isIntro = path === '/';
  const title = step ? step.title : isAbout ? 'About Nirikkhon' : isIntro ? 'Verified cash flow for fairer SME loans' : 'Officer queue';
  const { hintsOn, setHintsOn, resetDemo, resetCount } = useDemo();
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    setNavOpen(false);
    document.title = `${title} · Nirikkhon`;
  }, [path, title]);

  const startDemo = () => {
    resetDemo();
    go('/request');
  };

  // The introduction is a full page of its own, without the officer workspace around it.
  if (isIntro) return <Intro />;

  return (
    <div className="shell">
      <a className="skip" href="#main-content" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>Skip to content</a>
      <aside className={`sidebar ${navOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
        <div className="sidebar-top">
          <a href="#/" className="brand" aria-label="Nirikkhon, introduction">
            <Logo />
            <span>
              <span className="brand-name">Nirikkhon</span>
              <span className="brand-sub">Verified cash flow</span>
            </span>
          </a>
          <button className="icon-btn menu-btn" onClick={() => setNavOpen((o) => !o)} aria-expanded={navOpen} aria-controls="side-nav" aria-label={navOpen ? 'Close menu' : 'Open menu'}>
            <Icon name={navOpen ? 'x' : 'menu'} size={20} />
          </button>
        </div>

        <div id="side-nav" className="side-body">
          <button className="btn btn-amber btn-block" onClick={startDemo}>
            <Icon name="play" size={15} /> Start guided demo
          </button>

          <nav className="nav">
            <div className="nav-group">Workspace</div>
            <a href="#/" className="nav-item">
              <span className="nav-n" aria-hidden="true"><Icon name="play" size={12} /></span>Introduction
            </a>
            <a href="#/queue" className={`nav-item ${path === '/queue' ? 'active' : ''}`} aria-current={path === '/queue' ? 'page' : undefined}>
              <span className="nav-n" aria-hidden="true"><Icon name="list" size={13} /></span>Officer queue
            </a>
            <div className="nav-group">
              Current file
              <span className="nav-file">{borrower.business} · {borrower.fileId}</span>
            </div>
            {demoSteps.map((s, i) => (
              <a key={s.path} href={`#${s.path}`} className={`nav-item ${path === s.path ? 'active' : ''}`} aria-current={path === s.path ? 'page' : undefined}>
                <span className="nav-n" aria-hidden="true">{i + 1}</span>
                {s.title}
              </a>
            ))}
            <div className="nav-group">Project</div>
            <a href="#/about" className={`nav-item ${isAbout ? 'active' : ''}`} aria-current={isAbout ? 'page' : undefined}>
              <span className="nav-n" aria-hidden="true">i</span>About Nirikkhon
            </a>
          </nav>

          <div className="sidebar-foot">
            <button className="btn btn-ghost-dark btn-sm" onClick={() => { resetDemo(); go('/'); }}>
              <Icon name="replay" size={14} /> Reset demo
            </button>
            <p>Static mockup · synthetic data<br />Aethermind 2026 · Round 1</p>
          </div>
        </div>
      </aside>

      <div className="main-col">
        <header className="topbar">
          <div className="topbar-left">
            <div className="crumbs">
              {isAbout ? 'Project' : step ? <>Files <span aria-hidden="true">/</span> {borrower.business}</> : 'Workspace'}
            </div>
            <h1 className="page-title">{title}</h1>
          </div>
          <div className="topbar-right">
            {step && (
              <button
                className={`toggle ${hintsOn ? 'on' : ''}`}
                onClick={() => setHintsOn(!hintsOn)}
                aria-pressed={hintsOn}
                title="Show or hide the short “What you’re seeing” notes for first-time viewers"
              >
                <Icon name="info" size={14} /> Hints {hintsOn ? 'on' : 'off'}
              </button>
            )}
            <span className="demo-badge" title="All names, accounts and numbers are invented for this demo">
              <span className="dot" aria-hidden="true" />
              Demo · synthetic data
            </span>
            <div className="user">
              <span className="avatar" aria-hidden="true">{officer.initials}</span>
              <span className="user-text">
                <span className="user-name">{officer.name}</span>
                <span className="user-role">{officer.role} · {officer.branch}</span>
              </span>
            </div>
          </div>
        </header>

        {step && (
          <div className="stepbar">
            <FileLine />
            <Stepper path={path} />
          </div>
        )}

        <main id="main" tabIndex={-1} className="main">
          <div id="main-content" className="content">
            <div key={`${path}-${resetCount}`} className="screen-enter">
              <Screen params={params} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

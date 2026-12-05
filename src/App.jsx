import { useEffect } from 'react';
import { go, useDemo, useHashRoute } from './store.jsx';
import { demoSteps, officer } from './data.js';
import { FileLine, Icon, Logo, StepDock, Stepper, stepIndex } from './components/ui.jsx';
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

const TITLES = { '/': 'Verified cash flow for fairer SME loans', '/queue': 'Officer queue', '/about': 'About' };

// Left and right arrow keys move through the demo, so a presenter never has to hunt for a button.
function useArrowSteps(path) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.defaultPrevented) return;
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      if (e.target.closest?.('input, textarea, select, [contenteditable="true"]')) return;
      const i = stepIndex(path);
      const dir = e.key === 'ArrowRight' ? 1 : -1;
      if (path === '/') {
        if (dir === 1) go(demoSteps[0].path);
        return;
      }
      if (i < 0) return;
      const next = i + dir;
      if (next < 0) go('/');
      else if (next < demoSteps.length) go(demoSteps[next].path);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [path]);
}

export default function App() {
  const { path: rawPath, params } = useHashRoute();
  const path = SCREENS[rawPath] ? rawPath : '/';
  const Screen = SCREENS[path];
  const step = demoSteps.find((s) => s.path === path);
  const isIntro = path === '/';
  const title = step ? step.title : TITLES[path];
  const { resetDemo, resetCount } = useDemo();
  useArrowSteps(path);

  useEffect(() => {
    document.title = `${title} · Nirikkhon`;
  }, [title]);

  const link = (to, label) => (
    <a href={`#${to}`} className={`top-link ${path === to ? 'active' : ''}`} aria-current={path === to ? 'page' : undefined}>{label}</a>
  );

  return (
    <div className={`shell ${isIntro ? 'shell-intro' : ''}`}>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>Skip to content</a>
      <header className="appbar">
        <a href="#/" className="brand" aria-label="Nirikkhon, introduction">
          <Logo size={32} />
          <span className="brand-name">Nirikkhon</span>
        </a>
        <nav className="top-nav" aria-label="Main navigation">
          {link('/', 'Intro')}
          {link('/queue', 'Officer queue')}
          {link('/about', 'About')}
        </nav>
        <div className="appbar-right">
          <span className="demo-badge" title="All names, accounts and numbers are invented for this demo">
            <span className="dot" aria-hidden="true" />
            Demo · synthetic data
          </span>
          {!isIntro && (
            <>
              <button className="btn btn-ghost-dark btn-sm" onClick={() => { resetDemo(); go('/'); }} aria-label="Reset demo">
                <Icon name="replay" size={14} /> <span className="reset-l">Reset demo</span>
              </button>
              <span className="user" title={`${officer.name} · ${officer.role} · ${officer.branch}`}>
                <span className="avatar" aria-hidden="true">{officer.initials}</span>
                <span className="user-name">{officer.name}</span>
              </span>
            </>
          )}
        </div>
      </header>

      {step && (
        <div className="stepbar">
          <FileLine />
          <Stepper path={path} />
        </div>
      )}

      <main id="main" tabIndex={-1} className="main">
        <div className="content">
          <div key={`${path}-${resetCount}`} className="screen-enter">
            <Screen params={params} />
          </div>
        </div>
      </main>

      {step && <StepDock path={path} />}
    </div>
  );
}

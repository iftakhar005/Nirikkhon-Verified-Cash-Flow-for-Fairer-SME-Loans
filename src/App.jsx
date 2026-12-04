import { useHashRoute } from './store.jsx';
import { borrower, officer } from './data.js';
import { Logo } from './components/ui.jsx';
import Queue from './screens/Queue.jsx';
import RequestDocs from './screens/RequestDocs.jsx';
import Intake from './screens/Intake.jsx';
import Evidence from './screens/Evidence.jsx';
import CashFlow from './screens/CashFlow.jsx';
import Sizing from './screens/Sizing.jsx';
import Memo from './screens/Memo.jsx';
import About from './screens/About.jsx';

const NAV = [
  { path: '/', label: 'Officer queue', n: '1', title: 'Officer queue', screen: Queue },
  { path: '/request', label: 'Request documents', n: '2', title: 'Request documents', screen: RequestDocs, file: true },
  { path: '/intake', label: 'File intake', n: '3', title: 'File intake', screen: Intake, file: true },
  { path: '/evidence', label: 'Evidence', n: '4', title: 'Evidence', screen: Evidence, file: true },
  { path: '/cashflow', label: 'Cash flow', n: '5', title: 'Cash flow', screen: CashFlow, file: true },
  { path: '/sizing', label: 'Loan sizing', n: '6', title: 'Loan sizing', screen: Sizing, file: true },
  { path: '/memo', label: 'Credit memo', n: '7', title: 'Credit memo', screen: Memo, file: true },
];

export default function App() {
  const { path, params } = useHashRoute();
  const isAbout = path === '/about';
  const current = NAV.find((n) => n.path === path) || (isAbout ? null : NAV[0]);
  const Screen = isAbout ? About : current.screen;

  return (
    <div className="shell">
      <a className="skip" href="#main-content" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>Skip to content</a>
      <aside className="sidebar" aria-label="Main navigation">
        <a href="#/" className="brand" aria-label="Nirikkhon home">
          <Logo />
          <span>
            <span className="brand-name">Nirikkhon</span>
            <span className="brand-sub">Verified cash flow</span>
          </span>
        </a>

        <nav className="nav">
          <div className="nav-group">Workspace</div>
          <a href="#/" className={`nav-item ${path === '/' ? 'active' : ''}`}>
            <span className="nav-n">1</span>Officer queue
          </a>
          <div className="nav-group">
            Current file
            <span className="nav-file">{borrower.business} · {borrower.fileId}</span>
          </div>
          {NAV.filter((n) => n.file).map((n) => (
            <a key={n.path} href={`#${n.path}`} className={`nav-item ${path === n.path ? 'active' : ''}`} aria-current={path === n.path ? 'page' : undefined}>
              <span className="nav-n">{n.n}</span>
              {n.label}
            </a>
          ))}
          <div className="nav-group">Project</div>
          <a href="#/about" className={`nav-item ${isAbout ? 'active' : ''}`}>
            <span className="nav-n">i</span>About Nirikkhon
          </a>
        </nav>

        <div className="sidebar-foot">
          Static mockup · synthetic data
          <br />
          Aethermind 2026 · Round 1
        </div>
      </aside>

      <div className="main-col">
        <header className="topbar">
          <div className="topbar-left">
            <div className="crumbs">
              {isAbout ? 'Project' : current.file ? <>Files <span aria-hidden="true">/</span> {borrower.business}</> : 'Workspace'}
            </div>
            <h1 className="page-title">{isAbout ? 'About Nirikkhon' : current.title}</h1>
          </div>
          <div className="topbar-right">
            <span className="demo-badge" title="All names, accounts and numbers are invented for this demo">
              <span className="dot" aria-hidden="true" />
              Demo · synthetic data
            </span>
            <div className="user">
              <span className="avatar" aria-hidden="true">{officer.initials}</span>
              <span>
                <span className="user-name">{officer.name}</span>
                <span className="user-role">{officer.role} · {officer.branch}</span>
              </span>
            </div>
          </div>
        </header>
        <main id="main" tabIndex={-1} className="main">
          <div id="main-content" className="content">
            <Screen params={params} />
          </div>
        </main>
      </div>
    </div>
  );
}

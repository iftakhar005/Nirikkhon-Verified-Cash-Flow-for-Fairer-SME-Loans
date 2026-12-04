import { borrower, pipelineSteps } from '../data.js';
import { tk } from '../format.js';

export function Logo({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="logo">
      <rect width="64" height="64" rx="14" fill="#12233D" />
      <circle cx="28" cy="28" r="13" fill="none" stroke="#F7F6F2" strokeWidth="5" />
      <path d="M37.5 37.5 L49 49" stroke="#E0A526" strokeWidth="6" strokeLinecap="round" />
      <path d="M22 28.5 l4.5 4.5 l8-9" fill="none" stroke="#5FC2B4" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Icons are always paired with words; colour is never the only signal.
export function Icon({ name, size = 16 }) {
  const p = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  switch (name) {
    case 'check':
      return <svg {...p}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>;
    case 'flag':
      return <svg {...p}><path d="M5 21V4" /><path d="M5 4h11l-2 4 2 4H5" /></svg>;
    case 'alert':
      return <svg {...p}><path d="M12 3l10 18H2L12 3z" /><path d="M12 10v5" /><path d="M12 18h.01" /></svg>;
    case 'arrow':
      return <svg {...p}><path d="M5 12h14" /><path d="M13 6l6 6-6 6" /></svg>;
    case 'file':
      return <svg {...p}><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z" /><path d="M14 3v5h5" /></svg>;
    case 'lock':
      return <svg {...p}><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>;
    case 'replay':
      return <svg {...p}><path d="M3 12a9 9 0 1 0 3-6.7" /><path d="M3 4v5h5" /></svg>;
    case 'link':
      return <svg {...p}><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></svg>;
    case 'send':
      return <svg {...p}><path d="M22 2L11 13" /><path d="M22 2l-7 20-4-9-9-4z" /></svg>;
    default:
      return null;
  }
}

export function Card({ title, sub, right, children, className = '', pad = true }) {
  return (
    <section className={`card ${className}`}>
      {(title || right) && (
        <header className="card-head">
          <div>
            {title && <h2 className="card-title">{title}</h2>}
            {sub && <p className="card-sub">{sub}</p>}
          </div>
          {right && <div className="card-right">{right}</div>}
        </header>
      )}
      <div className={pad ? 'card-body' : ''}>{children}</div>
    </section>
  );
}

export function Badge({ tone = 'neutral', icon, children }) {
  return (
    <span className={`badge badge-${tone}`}>
      {icon && <Icon name={icon} size={13} />}
      {children}
    </span>
  );
}

export function StatusBadge({ status }) {
  const map = {
    New: { tone: 'neutral', label: 'New' },
    Processing: { tone: 'info', label: 'Processing' },
    'Needs review': { tone: 'amber', label: 'Needs review', icon: 'alert' },
    Ready: { tone: 'teal', label: 'Ready', icon: 'check' },
  };
  const m = map[status] || map.New;
  return <Badge tone={m.tone} icon={m.icon}>{m.label}</Badge>;
}

// A number that links to its source. Used in the memo and elsewhere.
export function Chip({ to, children, tone = 'teal', title }) {
  return (
    <a className={`chip chip-${tone}`} href={`#${to}`} title={title || 'Open source line'}>
      {children}
      <Icon name="link" size={11} />
    </a>
  );
}

export function FileStrip() {
  return (
    <div className="file-strip">
      <div>
        <div className="fs-name">{borrower.business}</div>
        <div className="fs-meta">
          {borrower.name} · {borrower.type} · {borrower.location}
        </div>
      </div>
      <div className="fs-items">
        <div><span className="fs-k">File</span>{borrower.fileId}</div>
        <div><span className="fs-k">Requested</span>{tk(borrower.requested)}</div>
        <div><span className="fs-k">Statement period</span>May – Oct 2026</div>
        <div><span className="fs-k">Status</span><Badge tone="amber" icon="alert">3 flags · Needs review</Badge></div>
      </div>
    </div>
  );
}

export function Pipeline({ done = 6, active = -1 }) {
  return (
    <ol className="pipeline" aria-label="Processing steps">
      {pipelineSteps.map((s, i) => {
        const state = i < done ? 'done' : i === active ? 'active' : 'todo';
        return (
          <li key={s.key} className={`pl-step pl-${state}`}>
            <span className="pl-dot" aria-hidden="true">{state === 'done' ? <Icon name="check" size={14} /> : i + 1}</span>
            <span className="pl-text">
              <span className="pl-label">{s.label}</span>
              <span className="pl-desc">{s.desc}</span>
              <span className="pl-state">{state === 'done' ? 'Done' : state === 'active' ? 'Running…' : 'Waiting'}</span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export function NextLink({ to, children }) {
  return (
    <div className="next-row">
      <a className="btn btn-primary" href={`#${to}`}>
        {children} <Icon name="arrow" size={16} />
      </a>
    </div>
  );
}

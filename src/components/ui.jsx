import { useEffect, useId, useRef, useState } from 'react';
import { borrower, demoSteps, glossary, pipelineSteps } from '../data.js';
import { tk } from '../format.js';
import { prefersReducedMotion, useDemo } from '../store.jsx';

export function Logo({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="logo">
      <rect width="64" height="64" rx="14" fill="#12233D" />
      <circle cx="28" cy="28" r="13" fill="none" stroke="#F7F6F2" strokeWidth="5" />
      <path d="M37.5 37.5 L49 49" stroke="#E3A019" strokeWidth="6" strokeLinecap="round" />
      <path d="M22 28.5 l4.5 4.5 l8-9" fill="none" stroke="#8FD8C6" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Icons are always paired with words; colour is never the only signal.
export function Icon({ name, size = 16 }) {
  const p = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: 'false' };
  switch (name) {
    case 'check':
      return <svg {...p}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>;
    case 'flag':
      return <svg {...p}><path d="M5 21V4" /><path d="M5 4h11l-2 4 2 4H5" /></svg>;
    case 'alert':
      return <svg {...p}><path d="M12 3l10 18H2L12 3z" /><path d="M12 10v5" /><path d="M12 18h.01" /></svg>;
    case 'arrow':
      return <svg {...p}><path d="M5 12h14" /><path d="M13 6l6 6-6 6" /></svg>;
    case 'back':
      return <svg {...p}><path d="M19 12H5" /><path d="M11 6l-6 6 6 6" /></svg>;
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
    case 'x':
      return <svg {...p}><path d="M6 6l12 12" /><path d="M18 6L6 18" /></svg>;
    case 'info':
      return <svg {...p}><circle cx="12" cy="12" r="9" /><path d="M12 11v5" /><path d="M12 8h.01" /></svg>;
    case 'play':
      return <svg {...p}><path d="M7 5l12 7-12 7z" /></svg>;
    case 'chevron':
      return <svg {...p}><path d="M9 6l6 6-6 6" /></svg>;
    case 'menu':
      return <svg {...p}><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></svg>;
    case 'list':
      return <svg {...p}><path d="M9 6h11" /><path d="M9 12h11" /><path d="M9 18h11" /><path d="M4 6h.01" /><path d="M4 12h.01" /><path d="M4 18h.01" /></svg>;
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
            {title && <h3 className="card-title">{title}</h3>}
            {sub && <p className="card-sub">{sub}</p>}
          </div>
          {right && <div className="card-right">{right}</div>}
        </header>
      )}
      <div className={pad ? 'card-body' : ''}>{children}</div>
    </section>
  );
}

// Secondary detail lives in a native <details>, so it is keyboard- and screen-reader-friendly.
export function Disclosure({ title, sub, children, defaultOpen = false, pad = true }) {
  return (
    <details className="card disclosure" open={defaultOpen || undefined}>
      <summary>
        <span className="disc-chev" aria-hidden="true"><Icon name="chevron" size={16} /></span>
        <span>
          <span className="card-title">{title}</span>
          {sub && <span className="card-sub disc-sub">{sub}</span>}
        </span>
        <span className="disc-state" aria-hidden="true" />
      </summary>
      <div className={pad ? 'card-body' : 'disc-flush'}>{children}</div>
    </details>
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

// A word with a plain-language explanation on hover or keyboard focus.
// Inside another control (e.g. a button) pass nested so it does not add a second tab stop.
export function Term({ k, children, nested = false }) {
  const id = useId();
  const text = glossary[k];
  if (!text) return children;
  return (
    <span className="term" tabIndex={nested ? undefined : 0} aria-describedby={id}>
      {children}
      <span role="tooltip" id={id} className="term-tip">{text}</span>
    </span>
  );
}

// Animated number. Jumps straight to the end value when reduced motion is on.
export function CountUp({ from = 0, to, duration = 900, format = (v) => String(Math.round(v)), delay = 0 }) {
  const [v, setV] = useState(prefersReducedMotion() ? to : from);
  const raf = useRef(0);
  useEffect(() => {
    if (prefersReducedMotion()) {
      setV(to);
      return undefined;
    }
    let start = 0;
    const t0 = setTimeout(() => {
      const tick = (ts) => {
        if (!start) start = ts;
        const p = Math.min(1, (ts - start) / duration);
        const e = 1 - Math.pow(1 - p, 3);
        setV(from + (to - from) * e);
        if (p < 1) raf.current = requestAnimationFrame(tick);
      };
      raf.current = requestAnimationFrame(tick);
    }, delay);
    return () => {
      clearTimeout(t0);
      cancelAnimationFrame(raf.current);
    };
  }, [from, to, duration, delay]);
  return <>{format(v)}</>;
}

// ---------- Guided demo ----------
export const stepIndex = (path) => demoSteps.findIndex((s) => s.path === path);

export function Stepper({ path }) {
  const cur = stepIndex(path);
  return (
    <nav className="stepper" aria-label="Demo progress">
      <ol>
        {demoSteps.map((s, i) => {
          const state = i < cur ? 'done' : i === cur ? 'current' : 'todo';
          return (
            <li key={s.path} className={`st st-${state}`}>
              <a href={`#${s.path}`} aria-current={state === 'current' ? 'step' : undefined}>
                <span className="st-n" aria-hidden="true">{state === 'done' ? <Icon name="check" size={13} /> : i + 1}</span>
                <span className="st-l">{s.label}</span>
                <span className="sr-only">{state === 'done' ? ' (done)' : state === 'current' ? ' (current step)' : ''}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function FileLine() {
  return (
    <div className="file-line">
      <span className="fl-name">{borrower.business}</span>
      <span className="fl-meta">{borrower.name} · {borrower.fileId} · requests <strong>{tk(borrower.requested)}</strong> · May–Oct 2026</span>
    </div>
  );
}

export function ScreenHead({ path, extra }) {
  const i = stepIndex(path);
  const s = demoSteps[i];
  const { hintsOn, dismissed, dismissHint } = useDemo();
  const showHint = hintsOn && !dismissed[path];
  return (
    <header className="screen-head">
      <div className="sh-text">
        <div className="sh-kicker">Step {i + 1} of {demoSteps.length} · {s.title}</div>
        <h2 className="sh-title">{s.headline}</h2>
      </div>
      {extra}
      {showHint && (
        <aside className="hint" aria-label="What you're seeing">
          <Icon name="info" size={16} />
          <p><strong>What you’re seeing.</strong> {s.hint}</p>
          <button className="icon-btn" onClick={() => dismissHint(path)} aria-label="Dismiss this hint">
            <Icon name="x" size={15} />
          </button>
        </aside>
      )}
    </header>
  );
}

export function StepNav({ path, nextLabel }) {
  const i = stepIndex(path);
  const prev = i > 0 ? demoSteps[i - 1] : null;
  const next = i < demoSteps.length - 1 ? demoSteps[i + 1] : null;
  return (
    <nav className="step-nav" aria-label="Previous and next step">
      <a className="btn btn-secondary" href={prev ? `#${prev.path}` : '#/'}>
        <Icon name="back" size={16} /> {prev ? `Back: ${prev.label}` : 'Back to queue'}
      </a>
      <span className="sn-pos" aria-hidden="true">{i + 1} / {demoSteps.length}</span>
      {next ? (
        <a className="btn btn-primary" href={`#${next.path}`}>
          {nextLabel || `Next: ${next.label}`} <Icon name="arrow" size={16} />
        </a>
      ) : (
        <a className="btn btn-primary" href="#/">
          Finish: back to queue <Icon name="arrow" size={16} />
        </a>
      )}
    </nav>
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

// Temporary: still used by screens that have not moved to ScreenHead/StepNav yet.
export function FileStrip() {
  return <FileLine />;
}

export function NextLink({ to, children }) {
  return (
    <div className="step-nav">
      <span />
      <a className="btn btn-primary" href={`#${to}`}>{children} <Icon name="arrow" size={16} /></a>
    </div>
  );
}

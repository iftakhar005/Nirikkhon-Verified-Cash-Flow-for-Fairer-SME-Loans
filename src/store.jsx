import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { baseAudit } from './data.js';
import { nowStamp } from './format.js';

// ---------- Hash router (no server rewrites needed) ----------
function parseHash() {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [path, query = ''] = raw.split('?');
  const params = Object.fromEntries(new URLSearchParams(query));
  return { path: path || '/', params };
}

export function useHashRoute() {
  const [route, setRoute] = useState(parseHash);
  useEffect(() => {
    const onChange = () => {
      setRoute((prev) => {
        const next = parseHash();
        // Only jump to the top when the screen changes. A query change on the same
        // screen (e.g. picking a different flag) must keep the reader's place.
        if (next.path !== prev.path) {
          const main = document.getElementById('main');
          if (main) main.scrollTo({ top: 0 });
          window.scrollTo({ top: 0 });
        }
        return next;
      });
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}

export const go = (to) => {
  window.location.hash = to;
};

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Demo state (in-memory only; nothing leaves the browser) ----------
const DemoCtx = createContext(null);

const INITIAL_FLAGS = { 1: 'open', 2: 'counted', 3: 'excluded' };

export function DemoProvider({ children }) {
  const [flagStatus, setFlagStatus] = useState(INITIAL_FLAGS);
  const [flagNotes, setFlagNotes] = useState({});
  const [extraAudit, setExtraAudit] = useState([]);
  const [request, setRequest] = useState({ stage: 'idle', uploaded: [] });
  const [stress, setStress] = useState(0.2);
  const [intakeDone, setIntakeDone] = useState(false);
  const [hintsOn, setHintsOn] = useState(true);
  const [decision, setDecision] = useState(null);
  const [dismissed, setDismissed] = useState({});
  const [resetCount, setResetCount] = useState(0);

  const log = useCallback((who, what, override = false) => {
    setExtraAudit((a) => [...a, { t: nowStamp(), who, what, override, live: true }]);
  }, []);

  const resetDemo = useCallback(() => {
    setFlagStatus(INITIAL_FLAGS);
    setFlagNotes({});
    setExtraAudit([]);
    setRequest({ stage: 'idle', uploaded: [] });
    setStress(0.2);
    setIntakeDone(false);
    setDismissed({});
    setHintsOn(true);
    setDecision(null);
    setResetCount((n) => n + 1);
  }, []);

  const value = useMemo(
    () => ({
      flagStatus,
      setFlag: (id, status, note) => {
        setFlagStatus((s) => ({ ...s, [id]: status }));
        if (note) setFlagNotes((n) => ({ ...n, [id]: note }));
      },
      flagNotes,
      audit: [...baseAudit, ...extraAudit],
      log,
      request,
      setRequest,
      stress,
      setStress,
      intakeDone,
      setIntakeDone,
      hintsOn,
      setHintsOn,
      decision,
      setDecision,
      dismissed,
      dismissHint: (key) => setDismissed((d) => ({ ...d, [key]: true })),
      resetDemo,
      resetCount,
    }),
    [flagStatus, flagNotes, extraAudit, log, request, stress, intakeDone, hintsOn, decision, dismissed, resetDemo, resetCount],
  );
  return <DemoCtx.Provider value={value}>{children}</DemoCtx.Provider>;
}

export const useDemo = () => useContext(DemoCtx);

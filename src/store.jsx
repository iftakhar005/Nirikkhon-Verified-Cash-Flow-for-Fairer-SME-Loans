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
      setRoute(parseHash());
      const main = document.getElementById('main');
      if (main) main.scrollTo({ top: 0 });
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}

export const go = (to) => {
  window.location.hash = to;
};

// ---------- Demo state (in-memory only; nothing leaves the browser) ----------
const DemoCtx = createContext(null);

export function DemoProvider({ children }) {
  const [flagStatus, setFlagStatus] = useState({ 1: 'open', 2: 'counted', 3: 'excluded' });
  const [flagNotes, setFlagNotes] = useState({});
  const [extraAudit, setExtraAudit] = useState([]);
  const [request, setRequest] = useState({ stage: 'idle', uploaded: [] });
  const [stress, setStress] = useState(0.2);

  const log = useCallback((who, what, override = false) => {
    setExtraAudit((a) => [...a, { t: nowStamp(), who, what, override, live: true }]);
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
    }),
    [flagStatus, flagNotes, extraAudit, log, request, stress],
  );
  return <DemoCtx.Provider value={value}>{children}</DemoCtx.Provider>;
}

export const useDemo = () => useContext(DemoCtx);

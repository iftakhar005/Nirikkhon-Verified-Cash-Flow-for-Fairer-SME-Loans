import { Fragment, useState } from 'react';
import { queue } from '../data.js';
import { tk } from '../format.js';
import { Badge, Card, Icon, StatusBadge } from '../components/ui.jsx';
import { go, useDemo } from '../store.jsx';

function FlagCell({ f }) {
  if (f.flags === null) return <span className="muted">Not yet checked</span>;
  if (f.flags === 0) return <Badge tone="teal" icon="check">Verified · 0 flags</Badge>;
  if (f.flagsExplained) return <Badge tone="teal" icon="check">{f.flags} flag · explained</Badge>;
  return <Badge tone="amber" icon="flag">{f.flags} flags</Badge>;
}

export default function Queue() {
  const { resetDemo } = useDemo();
  const [openClean, setOpenClean] = useState(null);
  const start = () => {
    resetDemo();
    go('/request');
  };

  return (
    <div className="stack">
      <header className="page-head">
        <div>
          <h1 className="sh-title">Officer queue</h1>
          <p className="sh-try">Rina’s file is the live demo. The other rows are samples.</p>
        </div>
        <button className="btn btn-amber btn-lg" onClick={start}>
          <Icon name="play" size={16} /> Start guided demo
        </button>
      </header>

      <Card
        title="Loan files"
        sub="SME working-capital applications assigned to you."
        pad={false}
      >
        <div className="table-wrap">
          <table className="table queue-table">
            <thead>
              <tr>
                <th scope="col">Business</th>
                <th scope="col">File</th>
                <th scope="col" className="num">Requested</th>
                <th scope="col">Received</th>
                <th scope="col">Status</th>
                <th scope="col">Checks</th>
                <th scope="col"><span className="sr-only">Open</span></th>
              </tr>
            </thead>
            <tbody>
              {queue.map((f) => (
                <Fragment key={f.id}>
                <tr
                  className={f.isDemo ? 'row-demo clickable' : ''}
                  onClick={f.isDemo ? () => go('/request') : undefined}
                >
                  <td>
                    <div className="cell-strong">{f.business}</div>
                    <div className="cell-sub">{f.owner} · {f.sector}</div>
                  </td>
                  <td className="mono nowrap">{f.id}</td>
                  <td className="num">{tk(f.requested)}</td>
                  <td>{f.received}</td>
                  <td>
                    {f.isDemo ? <Badge tone="amber" icon="alert">Needs review</Badge> : <StatusBadge status={f.status} />}
                  </td>
                  <td><FlagCell f={f} /></td>
                  <td className="num">
                    {f.isDemo ? (
                      <a className="btn btn-primary btn-sm" href="#/request" onClick={(e) => e.stopPropagation()}>
                        Open file <Icon name="arrow" size={14} />
                      </a>
                    ) : f.flags === 0 ? (
                      <button className="btn btn-secondary btn-sm" aria-expanded={openClean === f.id} onClick={() => setOpenClean(openClean === f.id ? null : f.id)}>
                        {openClean === f.id ? 'Hide checks' : 'View checks'}
                      </button>
                    ) : (
                      <span className="muted small" title="Only Rina's file is walked through in this demo">Sample row</span>
                    )}
                  </td>
                </tr>
                {openClean === f.id && (
                  <tr className="row-empty reveal">
                    <td colSpan={7}>
                      <div className="empty-state">
                        <Icon name="check" size={18} />
                        <span>
                          <strong>No flags on {f.business}.</strong>
                          Nothing needs explaining: no balance breaks, round trips or loan inflows were raised. The officer still reviews the file and makes the decision.
                          This is a sample row; the full walk-through uses Rina's file.
                        </span>
                      </div>
                    </td>
                  </tr>
                )}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <p className="footnote">
        All files, names and amounts on this screen are synthetic. Nirikkhon never approves or rejects a loan; the officer does.
      </p>
    </div>
  );
}

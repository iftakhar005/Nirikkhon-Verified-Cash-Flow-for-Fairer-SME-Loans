import { Fragment, useState } from 'react';
import { borrower, demoSteps, kpis, queue } from '../data.js';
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
      <section className="start-banner" aria-labelledby="start-t">
        <div className="sb-text">
          <div className="sb-kicker">Guided demo · about 2 minutes</div>
          <h2 id="start-t" className="sb-title">Follow one loan file from request to credit memo.</h2>
          <p className="sb-lead">
            {borrower.name} sells sarees on Facebook and asks for <strong>{tk(borrower.requested)}</strong>. Her statements suggest
            Tk 4.9 lakh a month. Nirikkhon checks every transaction, finds what is real, and suggests a loan she can repay.
            The officer makes the final decision.
          </p>
          <ol className="sb-steps" aria-label="Demo steps">
            {demoSteps.map((s, i) => (
              <li key={s.path}><span aria-hidden="true">{i + 1}</span>{s.label}</li>
            ))}
          </ol>
        </div>
        <button className="btn btn-amber btn-lg" onClick={start}>
          <Icon name="play" size={16} /> Start guided demo
        </button>
      </section>

      <div className="kpi-row">
        <div className="kpi">
          <div className="kpi-label">
            Files this month <Badge tone="info">Sample</Badge>
          </div>
          <div className="kpi-value">{kpis.filesThisMonth}</div>
          <div className="kpi-note">Mirpur Branch · SME desk</div>
        </div>
        <div className="kpi">
          <div className="kpi-label">
            Avg review time <Badge tone="info">Target</Badge>
          </div>
          <div className="kpi-value">{kpis.avgReview}</div>
          <div className="kpi-note">was {kpis.avgReviewWas} of manual checking per file</div>
        </div>
        <div className="kpi">
          <div className="kpi-label">
            Flags caught <Badge tone="info">Sample</Badge>
          </div>
          <div className="kpi-value">{kpis.flagsCaught}</div>
          <div className="kpi-note">edited statements, round trips, hidden loans</div>
        </div>
        <div className="kpi kpi-dark">
          <div className="kpi-label">Officer decides</div>
          <div className="kpi-value kpi-small">Every file</div>
          <div className="kpi-note">Nirikkhon drafts and links evidence. It never approves or rejects.</div>
        </div>
      </div>

      <Card
        title="Loan files"
        sub="SME working-capital applications assigned to you. Rina's file is the live demo; the others are sample rows."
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
        All files, names and amounts on this screen are synthetic. Review-time figure is a target for the pilot, not a measured result.
      </p>
    </div>
  );
}

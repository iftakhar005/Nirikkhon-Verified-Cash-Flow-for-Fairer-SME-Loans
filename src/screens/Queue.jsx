import { queue, kpis } from '../data.js';
import { tk } from '../format.js';
import { Badge, Card, Icon, StatusBadge } from '../components/ui.jsx';
import { go } from '../store.jsx';

function FlagCell({ f }) {
  if (f.flags === null) return <span className="muted">Not yet checked</span>;
  if (f.flags === 0) return <Badge tone="teal" icon="check">Verified · 0 flags</Badge>;
  if (f.flagsExplained) return <Badge tone="teal" icon="check">{f.flags} flag · explained</Badge>;
  return <Badge tone="amber" icon="flag">{f.flags} flags</Badge>;
}

export default function Queue() {
  return (
    <div className="stack">
      <div className="kpi-row">
        <div className="kpi">
          <div className="kpi-label">Files this month</div>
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
          <div className="kpi-label">Flags caught</div>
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
        sub="SME working-capital applications assigned to you. Click a file to open it."
        right={<a className="btn btn-secondary" href="#/request"><Icon name="send" size={15} /> New document request</a>}
        pad={false}
      >
        <table className="table queue-table">
          <thead>
            <tr>
              <th>Business</th>
              <th>File</th>
              <th className="num">Requested</th>
              <th>Received</th>
              <th>Status</th>
              <th>Checks</th>
              <th aria-label="Open" />
            </tr>
          </thead>
          <tbody>
            {queue.map((f) => (
              <tr
                key={f.id}
                className={f.isDemo ? 'row-demo clickable' : ''}
                onClick={f.isDemo ? () => go('/evidence') : undefined}
              >
                <td>
                  <div className="cell-strong">{f.business}</div>
                  <div className="cell-sub">{f.owner} · {f.sector}</div>
                </td>
                <td className="mono">{f.id}</td>
                <td className="num">{tk(f.requested)}</td>
                <td>{f.received}</td>
                <td>
                  {f.isDemo ? <Badge tone="amber" icon="alert">3 flags · Needs review</Badge> : <StatusBadge status={f.status} />}
                </td>
                <td><FlagCell f={f} /></td>
                <td className="num">
                  {f.isDemo ? (
                    <a className="btn btn-primary btn-sm" href="#/evidence" onClick={(e) => e.stopPropagation()}>
                      Open file <Icon name="arrow" size={14} />
                    </a>
                  ) : (
                    <span className="muted small">Sample file</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <p className="footnote">
        All files, names and amounts on this screen are synthetic. Review-time figure is a target for the pilot, not a measured result.
      </p>
    </div>
  );
}

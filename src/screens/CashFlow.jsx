import { income, months, reconciliation } from '../data.js';
import { groupBD, lakh, tk } from '../format.js';
import { Badge, Card, FileStrip, Icon, NextLink } from '../components/ui.jsx';

const C_CLAIMED = '#7D8A9C';
const C_VERIFIED = '#0B7468';

function BarChart() {
  const W = 680;
  const H = 320;
  const m = { l: 56, r: 120, t: 24, b: 48 };
  const iw = W - m.l - m.r;
  const ih = H - m.t - m.b;
  const max = 700000;
  const y = (v) => m.t + ih - (v / max) * ih;
  const band = iw / months.length;
  const bw = 30;
  const ticks = [0, 100000, 200000, 300000, 400000, 500000, 600000, 700000];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="chart" role="img" aria-labelledby="chart-t chart-d">
      <title id="chart-t">Claimed versus verified monthly inflow, May to October 2026</title>
      <desc id="chart-d">
        {months.map((d) => `${d.full}: claimed ${lakh(d.claimed)}, verified ${lakh(d.verified)}.`).join(' ')}
      </desc>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={m.l} x2={m.l + iw} y1={y(t)} y2={y(t)} stroke="#E2DFD6" strokeWidth="1" />
          <text x={m.l - 10} y={y(t) + 4} textAnchor="end" className="ax">{t === 0 ? '0' : `${t / 100000}L`}</text>
        </g>
      ))}
      <text x={14} y={m.t + ih / 2} transform={`rotate(-90 14 ${m.t + ih / 2})`} textAnchor="middle" className="ax">Tk lakh per month</text>

      {/* average lines, labelled in words */}
      <line x1={m.l} x2={m.l + iw} y1={y(income.claimedAvg)} y2={y(income.claimedAvg)} stroke={C_CLAIMED} strokeDasharray="5 4" strokeWidth="1.5" />
      <text x={m.l + iw + 8} y={y(income.claimedAvg) - 2} className="avg">Claimed avg</text>
      <text x={m.l + iw + 8} y={y(income.claimedAvg) + 13} className="avg avg-b">Tk 4.9 lakh</text>
      <line x1={m.l} x2={m.l + iw} y1={y(income.verifiedAvg)} y2={y(income.verifiedAvg)} stroke={C_VERIFIED} strokeDasharray="5 4" strokeWidth="1.5" />
      <text x={m.l + iw + 8} y={y(income.verifiedAvg) - 2} className="avg avg-teal">Verified avg</text>
      <text x={m.l + iw + 8} y={y(income.verifiedAvg) + 13} className="avg avg-b avg-teal">Tk 2.1 lakh</text>
      {months.map((d, i) => {
        const cx = m.l + band * i + band / 2;
        return (
          <g key={d.m}>
            <rect x={cx - bw - 2} y={y(d.claimed)} width={bw} height={y(0) - y(d.claimed)} rx="3" fill={C_CLAIMED} />
            <rect x={cx + 2} y={y(d.verified)} width={bw} height={y(0) - y(d.verified)} rx="3" fill={C_VERIFIED} />
            <text x={cx - bw / 2 - 2} y={y(d.claimed) - 6} textAnchor="middle" className="val">{(d.claimed / 100000).toFixed(1)}</text>
            <text x={cx + bw / 2 + 2} y={y(d.verified) - 6} textAnchor="middle" className="val val-teal">{(d.verified / 100000).toFixed(1)}</text>
            <text x={cx} y={y(0) + 18} textAnchor="middle" className="ax ax-strong">{d.m}</text>
            {d.verified === income.best && <text x={cx} y={y(0) + 34} textAnchor="middle" className="ax">Best (Eid)</text>}
            {d.verified === income.weakest && <text x={cx} y={y(0) + 34} textAnchor="middle" className="ax">Weakest</text>}
          </g>
        );
      })}

      <line x1={m.l} x2={m.l} y1={m.t} y2={y(0)} stroke="#C9C5BA" />
    </svg>
  );
}

function Node({ x, y, w, h, title, sub, tone = 'ink' }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="10" className={`mf-node mf-${tone}`} />
      <text x={x + w / 2} y={y + (sub ? h / 2 - 4 : h / 2 + 5)} textAnchor="middle" className="mf-t">{title}</text>
      {sub && <text x={x + w / 2} y={y + h / 2 + 14} textAnchor="middle" className="mf-s">{sub}</text>}
    </g>
  );
}

function MoneyFlow() {
  return (
    <svg viewBox="0 0 800 380" className="moneyflow" role="img" aria-labelledby="mf-t mf-d">
      <title id="mf-t">Money flow for Rina's Saree Ghor</title>
      <desc id="mf-d">
        Customers pay through Steadfast courier cash on delivery and through bKash; these are sales. Rina's bank account and her own bKash wallet
        exchanged the same Tk 1.2 lakh four times; this is round-tripping, not sales. An MFI paid a Tk 60,000 loan into the bank; it is excluded from income.
      </desc>
      <defs>
        {[['teal', '#0B7468'], ['amber', '#9A6B00'], ['ink', '#12233D']].map(([k, c]) => (
          <marker key={k} id={`ah-${k}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill={c} />
          </marker>
        ))}
      </defs>

      {/* sales edges */}
      <path d="M180 168 C 225 168, 235 72, 278 72" className="mf-e mf-e-teal" markerEnd="url(#ah-teal)" />
      <text x="290" y="122" className="mf-l mf-l-teal">COD orders = sales</text>
      <path d="M180 198 C 225 198, 235 285, 278 285" className="mf-e mf-e-teal" markerEnd="url(#ah-teal)" />
      <text x="290" y="241" className="mf-l mf-l-teal">bKash payments = sales</text>
      <path d="M480 72 C 600 72, 690 85, 690 136" className="mf-e mf-e-teal" markerEnd="url(#ah-teal)" />
      <text x="512" y="60" className="mf-l mf-l-teal">Payouts = sales ✓ · 94% matched</text>

      {/* round trips */}
      <path d="M480 268 C 540 268, 560 196, 598 196" className="mf-e mf-e-amber" markerEnd="url(#ah-amber)" />
      <path d="M598 212 C 560 212, 545 300, 482 300" className="mf-e mf-e-amber" markerEnd="url(#ah-amber)" />
      <rect x="236" y="334" width="300" height="38" rx="8" className="mf-tag" />
      <text x="386" y="350" textAnchor="middle" className="mf-l mf-l-amber">⇄ 4 round trips · Tk 1.2 lakh</text>
      <text x="386" y="365" textAnchor="middle" className="mf-l">Same money moving in a circle, not sales</text>

      {/* loan */}
      <path d="M690 300 L690 228" className="mf-e mf-e-amber" markerEnd="url(#ah-amber)" />
      <text x="700" y="268" className="mf-l mf-l-amber">Loan</text>

      <Node x={20} y={150} w={160} h={66} title="Customers" sub="Facebook orders" />
      <Node x={280} y={40} w={200} h={64} title="Steadfast courier" sub="Cash on delivery" />
      <Node x={280} y={250} w={200} h={70} title="Rina's own bKash" sub="017XXXXX482" />
      <Node x={600} y={138} w={180} h={88} title="Rina's bank A/C" sub="Current ****4417" tone="dark" />
      <Node x={600} y={302} w={180} h={64} title="Shapla MFI" sub="Tk 60,000 · excluded" tone="amber" />
    </svg>
  );
}

export default function CashFlow() {
  return (
    <div className="stack">
      <FileStrip />

      <div className="stat-row">
        <div className="stat stat-muted"><span className="stat-l">Claimed (raw inflows)</span><span className="stat-v">Tk 4.9 lakh<small>/month</small></span></div>
        <div className="stat stat-teal"><span className="stat-l"><Icon name="check" size={13} /> Verified business inflow</span><span className="stat-v">Tk 2.1 lakh<small>/month</small></span></div>
        <div className="stat"><span className="stat-l">Best month</span><span className="stat-v">Tk 3.4 lakh</span><span className="stat-n">May 2026 (Eid-ul-Adha)</span></div>
        <div className="stat"><span className="stat-l">Weakest month</span><span className="stat-v">Tk 1.5 lakh</span><span className="stat-n">June 2026 · used for sizing</span></div>
        <div className="stat"><span className="stat-l">Courier payouts matched</span><span className="stat-v">94%</span><span className="stat-n">49 of 52 to bank/bKash deposits</span></div>
      </div>

      <div className="grid-2">
        <Card
          title="Claimed vs verified, by month"
          sub="Tk lakh per month. Verified removes round trips, own transfers, loans and the unsupported balance jump."
          right={
            <div className="legend">
              <span><i style={{ background: C_CLAIMED }} /> Claimed</span>
              <span><i style={{ background: C_VERIFIED }} /> Verified</span>
            </div>
          }
        >
          <BarChart />
        </Card>

        <Card title="From claimed to verified" sub="6-month totals. Click a line to see its evidence." pad={false}>
          <table className="table recon">
            <tbody>
              {reconciliation.map((r) => (
                <tr key={r.label} className={`recon-${r.kind === 'flag' ? 'row-flag' : r.kind}`}>
                  <td>
                    <a href={`#${r.link}`} className="recon-link">
                      {r.kind === 'flag' && <span className="recon-flag"><Icon name="flag" size={12} /> Flag</span>}
                      {r.label}
                    </a>
                  </td>
                  <td className="num nowrap">{r.amount < 0 ? '− ' : ''}{tk(Math.abs(r.amount))}</td>
                </tr>
              ))}
              <tr className="recon-note">
                <td colSpan={2}>
                  Monthly average: {tk(income.claimedTotal / 6)} claimed → <strong>{tk(income.verifiedTotal / 6)} verified</strong>
                </td>
              </tr>
            </tbody>
          </table>
        </Card>
      </div>

      <Card title="Monthly income table" sub="Statement period 1 May – 31 Oct 2026" pad={false}>
        <table className="table">
          <thead>
            <tr>
              <th>Month</th>
              <th className="num">Claimed inflow</th>
              <th className="num">Verified business inflow</th>
              <th className="num">Verified share</th>
              <th>Courier payouts matched</th>
              <th>Note</th>
            </tr>
          </thead>
          <tbody>
            {months.map((d) => (
              <tr key={d.m} className={d.verified === income.weakest ? 'row-weak' : ''}>
                <td className="cell-strong">{d.full}</td>
                <td className="num">{tk(d.claimed)}</td>
                <td className="num cell-strong">{tk(d.verified)}</td>
                <td className="num">{Math.round((d.verified / d.claimed) * 100)}%</td>
                <td>{d.courier}</td>
                <td>
                  {d.verified === income.weakest ? (
                    <Badge tone="amber" icon="alert">Weakest month · used for sizing</Badge>
                  ) : d.verified === income.best ? (
                    <Badge tone="teal" icon="check">Best month (Eid-ul-Adha)</Badge>
                  ) : (
                    <span className="muted">{d.note}</span>
                  )}
                </td>
              </tr>
            ))}
            <tr className="row-total">
              <td>6-month average</td>
              <td className="num">{tk(income.claimedAvg)}</td>
              <td className="num">{tk(income.verifiedAvg)}</td>
              <td className="num">{Math.round((income.verifiedAvg / income.claimedAvg) * 100)}%</td>
              <td>{income.courierMatched} of {income.courierTotal} ({income.courierMatchPct}%)</td>
              <td />
            </tr>
          </tbody>
        </table>
      </Card>

      <Card
        title="Where the money really came from"
        sub="Green paths are sales. Amber paths are not income and are excluded or counted once."
        right={
          <div className="legend">
            <span><i style={{ background: '#0B7468' }} /> Sales (counted)</span>
            <span><i style={{ background: '#E0A526' }} /> Not income (flagged)</span>
          </div>
        }
      >
        <MoneyFlow />
      </Card>

      <p className="footnote">Synthetic demo data. Total verified inflow over 6 months: Tk {groupBD(income.verifiedTotal)}.</p>
      <NextLink to="/sizing">Size a safe loan</NextLink>
    </div>
  );
}

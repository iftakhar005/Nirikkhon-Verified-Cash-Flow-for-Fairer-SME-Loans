import { income, months, reconciliation } from '../data.js';
import { groupBD, lakh, tk } from '../format.js';
import { Badge, Card, CountUp, Disclosure, Icon, ScreenHead, StepNav, Term } from '../components/ui.jsx';

const C_CLAIMED = '#7D8A9C';
const C_VERIFIED = '#0E6E62';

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
        {[['teal', '#0E6E62'], ['amber', '#8A5A00'], ['ink', '#12233D']].map(([k, c]) => (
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

// Short labels and plain reasons for each step of the waterfall (same order as `reconciliation`).
const STEP_INFO = [
  { short: 'Everything that came in', why: 'Raw sum of every credit across bank, bKash and courier files, as presented.' },
  { short: 'Round trips', why: 'The same Tk 1,20,000 sent to her own bKash and back, 4 times. Both legs looked like income each time.', flag: 2 },
  { short: 'Own-account sweeps', why: 'Moving bKash sales into the bank. The sale was already counted when the customer paid on bKash.' },
  { short: 'MFI loan', why: 'Borrowed money, not earned. Paid out in July (month 3).', flag: 3 },
  { short: 'Edited balance', why: 'The Tk 50,000 jump on page 4, row 41 has no transaction behind it.', flag: 1 },
  { short: 'Family transfers', why: 'Personal money from relatives, not business sales.' },
  { short: 'Verified sales', why: 'Real business inflow over 6 months: customers paying through courier COD and bKash.' },
];

const L = (v) => (v / 100000).toFixed(1);

function Waterfall() {
  const max = reconciliation[0].amount;
  let running = max;
  const cols = reconciliation.map((r, i) => {
    let hi;
    let lo;
    if (r.kind === 'start' || r.kind === 'end') {
      hi = r.amount;
      lo = 0;
    } else {
      hi = running;
      lo = running + r.amount;
      running = lo;
    }
    return { ...r, ...STEP_INFO[i], hi, lo, i };
  });

  return (
    <div className="wf" role="list" aria-label="From claimed to verified income, 6-month totals">
      {cols.map((c) => {
        const top = (1 - c.hi / max) * 100;
        const h = ((c.hi - c.lo) / max) * 100;
        const tone = c.kind === 'start' ? 'start' : c.kind === 'end' ? 'end' : c.flag ? 'flag' : 'neutral';
        const href = c.flag ? `#/evidence?flag=${c.flag}` : null;
        const Tag = href ? 'a' : 'div';
        return (
          <div className="wf-col" role="listitem" key={c.label} style={{ '--d': `${c.i * 140}ms` }}>
            <Tag className={`wf-hit ${href ? 'wf-link' : ''}`} {...(href ? { href, title: `Open flag ${c.flag} evidence` } : {})}>
              <div className="wf-plot">
                <div className={`wf-bar wf-${tone}`} style={{ top: `${top}%`, height: `${Math.max(h, 0.8)}%` }}>
                  <span className="wf-val">
                    {c.amount < 0 ? '−' : ''}{L(Math.abs(c.amount))}L
                  </span>
                </div>
                {c.kind !== 'start' && c.kind !== 'end' && <div className="wf-conn" style={{ top: `${top}%` }} aria-hidden="true" />}
              </div>
              <div className="wf-lab">
                {c.flag && <span className="wf-flag"><Icon name="flag" size={11} /> Flag {c.flag}</span>}
                <span className="wf-short">{c.short}</span>
                <span className="sr-only">: {c.amount < 0 ? 'minus ' : ''}{tk(Math.abs(c.amount))}. {c.why}</span>
              </div>
            </Tag>
          </div>
        );
      })}
    </div>
  );
}

export default function CashFlow() {
  return (
    <div className="stack">
      <ScreenHead path="/cashflow" />

      <section className="cf-hero" aria-label="Claimed versus verified monthly income">
        <div className="cf-from">
          <span className="cf-k">Looks like (raw inflows)</span>
          <span className="cf-v cf-claimed">Tk 4.9 lakh<small>/month</small></span>
        </div>
        <span className="cf-arrow" aria-hidden="true"><Icon name="arrow" size={28} /></span>
        <div className="cf-to">
          <span className="cf-k"><Icon name="check" size={14} /> Verified business income</span>
          <span className="cf-v cf-verified">
            <span aria-hidden="true">Tk <CountUp from={4.9} to={2.1} duration={1500} delay={350} format={(v) => v.toFixed(1)} /> lakh<small>/month</small></span>
            <span className="sr-only">Tk 2.1 lakh per month</span>
          </span>
        </div>
        <div className="cf-side">
          <div><span className="cf-sk">Best month</span><span className="cf-sv">Tk 3.4 lakh</span><span className="cf-sn">May 2026 (Eid)</span></div>
          <div><span className="cf-sk">Weakest month</span><span className="cf-sv">Tk 1.5 lakh</span><span className="cf-sn">June 2026 · used for loan size</span></div>
          <div><span className="cf-sk"><Term k="COD">Courier</Term> payouts matched</span><span className="cf-sv">94%</span><span className="cf-sn">49 of 52 found in bank/bKash</span></div>
        </div>
      </section>

      <Card
        title="What was removed, and why"
        sub="6-month totals in Tk lakh: 29.4 lakh came in, 12.6 lakh was real sales. That is Tk 4.9 lakh → Tk 2.1 lakh a month. Flagged steps link to their evidence."
      >
        <Waterfall />
        <p className="wf-swipe" aria-hidden="true">Swipe the chart sideways to see all steps →</p>
        <ol className="wf-why">
          {reconciliation.map((r, i) => {
            const info = STEP_INFO[i];
            return (
              <li key={r.label} className={`wfw-${r.kind}`}>
                <span className="wfw-amt">{r.amount < 0 ? '− ' : ''}{tk(Math.abs(r.amount))}</span>
                <span className="wfw-text">
                  <strong>{info.short}.</strong> {info.why}
                  {info.flag && (
                    <> <a href={`#/evidence?flag=${info.flag}`} className="wfw-link">See flag {info.flag} <Icon name="arrow" size={12} /></a></>
                  )}
                </span>
              </li>
            );
          })}
        </ol>
      </Card>

      <Disclosure
        title="By month: claimed vs verified"
        sub="June is the weakest month (Tk 1.5 lakh). The loan is sized on it."
        defaultOpen={false}
      >
        <div className="legend legend-left">
          <span><i style={{ background: C_CLAIMED }} /> Claimed (grey)</span>
          <span><i style={{ background: C_VERIFIED }} /> Verified (green)</span>
        </div>
        <BarChart />
      </Disclosure>

      <Disclosure title="Monthly income table" sub="Statement period 1 May – 31 Oct 2026" pad={false}>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Month</th>
                <th scope="col" className="num">Claimed inflow</th>
                <th scope="col" className="num">Verified business inflow</th>
                <th scope="col" className="num">Verified share</th>
                <th scope="col">Courier payouts matched</th>
                <th scope="col">Note</th>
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
        </div>
      </Disclosure>

      <Disclosure title="Where the money really came from" sub="Green paths are sales. Dashed amber paths are not income and are excluded or counted once.">
        <MoneyFlow />
      </Disclosure>

      <p className="footnote">Synthetic demo data. Total verified inflow over 6 months: Tk {groupBD(income.verifiedTotal)}.</p>
      <StepNav path="/cashflow" nextLabel="Next: size a safe loan" />
    </div>
  );
}

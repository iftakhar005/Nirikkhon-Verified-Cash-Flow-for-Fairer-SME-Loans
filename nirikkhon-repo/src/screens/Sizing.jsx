import { EMI_RECOMMENDED, EMI_REQUESTED, sizeAt, sizing } from '../data.js';
import { groupBD, tk } from '../format.js';
import { Badge, Card, FileStrip, Icon, NextLink } from '../components/ui.jsx';
import { useDemo } from '../store.jsx';

const fmt2 = (n) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function EmiBar({ label, value, limit, max }) {
  const pass = value <= limit;
  return (
    <div className="emibar">
      <div className="emibar-top">
        <span>{label}</span>
        <span className="cell-strong">{tk(value)}/month</span>
      </div>
      <div className="emibar-track">
        <div className={`emibar-fill ${pass ? 'pass' : 'fail'}`} style={{ width: `${(value / max) * 100}%` }} />
        <div className="emibar-limit" style={{ left: `${(limit / max) * 100}%` }}>
          <span>Safe limit {tk(limit)}</span>
        </div>
      </div>
      <div className="emibar-verdict">
        {pass ? <Badge tone="teal" icon="check">Passes</Badge> : <Badge tone="amber" icon="alert">Fails: above safe limit by {tk(value - limit)}</Badge>}
      </div>
    </div>
  );
}

export default function Sizing() {
  const { stress, setStress } = useDemo();
  const s = sizeAt(stress);
  const pct = Math.round(stress * 100);
  const reqPass = EMI_REQUESTED <= s.safeEmi;
  const recPass = EMI_RECOMMENDED <= s.safeEmi;
  const maxBar = 26000;

  return (
    <div className="stack">
      <FileStrip />

      <div className="grid-sizing">
        <Card title="Stress test" sub="What if sales drop in the weakest month? Move the slider. All arithmetic runs in your browser.">
          <div className="slider-box">
            <label htmlFor="stress" className="slider-label">
              Sales drop in weakest month: <strong>{pct}%</strong>
            </label>
            <input
              id="stress"
              type="range"
              min="0"
              max="40"
              step="1"
              value={pct}
              onChange={(e) => setStress(Number(e.target.value) / 100)}
              aria-valuetext={`${pct} percent sales drop`}
            />
            <div className="slider-scale" aria-hidden="true"><span>0%</span><span>10%</span><span>20% (default)</span><span>30%</span><span>40%</span></div>
          </div>

          <ol className="calc">
            <li><span>Weakest verified month (June 2026)</span><span>{tk(sizing.weakestInflow)}</span></li>
            <li><span>After {pct}% sales drop</span><span>{tk(s.stressedInflow)}</span></li>
            <li><span>Net monthly cash flow (33% of inflow)</span><span>{tk(s.netCash)}</span></li>
            <li className="calc-key"><span>Safe instalment (35% of net cash flow)</span><span>{tk(s.safeEmi)}</span></li>
            <li className="calc-key"><span>Maximum loan, 24 months at 14% (rounded down to Tk 10,000)</span><span>{tk(s.maxLoan)}</span></li>
          </ol>
        </Card>

        <div className="stack">
          <div className="big-out">
            <div>
              <div className="big-l">Safe instalment at {pct}% stress</div>
              <div className="big-v">{tk(s.safeEmi)}<small>/month</small></div>
            </div>
            <div>
              <div className="big-l">Maximum loan</div>
              <div className="big-v">{tk(s.maxLoan)}</div>
            </div>
          </div>

          <div className="compare">
            <div className={`cmp ${reqPass ? 'cmp-pass' : 'cmp-fail'}`}>
              <div className="cmp-head">
                <span className="cmp-k">Requested</span>
                {reqPass ? <Badge tone="teal" icon="check">Passes</Badge> : <Badge tone="amber" icon="alert">Fails in weakest month</Badge>}
              </div>
              <div className="cmp-v">Tk 5 lakh</div>
              <div className="cmp-d">{tk(sizing.requested)} · 24 months · 14% p.a.</div>
              <div className="cmp-emi">Instalment {tk(EMI_REQUESTED)}/month <span className="muted">(exact {fmt2(EMI_REQUESTED)})</span></div>
              <p className="cmp-why">
                {reqPass
                  ? `Within the safe limit of ${tk(s.safeEmi)} at ${pct}% stress.`
                  : `Needs ${tk(EMI_REQUESTED)} a month, but only ${tk(s.safeEmi)} is safe in the weakest month at ${pct}% stress. That is ${Math.round((EMI_REQUESTED / s.netCash) * 100)}% of her net cash flow.`}
              </p>
            </div>
            <div className={`cmp ${recPass ? 'cmp-pass' : 'cmp-fail'}`}>
              <div className="cmp-head">
                <span className="cmp-k">Recommended</span>
                {recPass ? <Badge tone="teal" icon="check">Passes</Badge> : <Badge tone="amber" icon="alert">Fails at this stress</Badge>}
              </div>
              <div className="cmp-v">Tk 2.8 lakh</div>
              <div className="cmp-d">{tk(sizing.recommended)} · 24 months · 14% p.a.</div>
              <div className="cmp-emi">Instalment {tk(EMI_RECOMMENDED)}/month <span className="muted">(exact {fmt2(EMI_RECOMMENDED)})</span></div>
              <p className="cmp-why">
                {recPass
                  ? `Within the safe limit of ${tk(s.safeEmi)} at ${pct}% stress (${Math.round((EMI_RECOMMENDED / s.netCash) * 100)}% of net cash flow).`
                  : `Above the safe limit of ${tk(s.safeEmi)} at ${pct}% stress. Passes up to a 22% sales drop. Consider ${tk(s.maxLoan)}.`}
              </p>
            </div>
          </div>

          <Card title="Instalment vs safe limit" sub={`Weakest month, ${pct}% sales drop`}>
            <EmiBar label="Requested Tk 5,00,000" value={EMI_REQUESTED} limit={s.safeEmi} max={maxBar} />
            <EmiBar label="Recommended Tk 2,80,000" value={EMI_RECOMMENDED} limit={s.safeEmi} max={maxBar} />
          </Card>
        </div>
      </div>

      <div className="grid-3">
        <Card title="The rule">
          <p className="rule">
            Instalment ≤ <strong>35%</strong> of net monthly cash flow in the <strong>weakest month</strong> after a <strong>stress drop</strong> in sales.
          </p>
          <p className="small muted">
            Sizing on the weakest month, not the average, protects the borrower in slow months like June, when verified inflow was Tk 1.5 lakh.
          </p>
        </Card>
        <Card title="Assumptions (officer can change)">
          <ul className="assume">
            <li>Interest: <strong>14% p.a.</strong>, reducing balance, monthly instalments</li>
            <li>Tenure: <strong>24 months</strong></li>
            <li>Net cash flow = <strong>33%</strong> of verified inflow (after stock purchases, courier fees, ads and the existing MFI instalment)</li>
            <li>Default stress: <strong>20%</strong> sales drop</li>
            <li>EMI = P·r·(1+r)<sup>n</sup> / ((1+r)<sup>n</sup> − 1), r = 14%/12, n = 24</li>
          </ul>
        </Card>
        <Card title="Bangladesh Bank cap">
          <p className="rule-sm">
            <Icon name="check" size={15} /> F-commerce seller loans: up to <strong>Tk 5 lakh</strong>.
          </p>
          <p className="small muted">
            Rina's request of Tk 5,00,000 is within the cap, but the cap is a ceiling, not a target. The recommendation of {tk(sizing.recommended)} stays well under it.
            Maximum loans from the slider are also capped at {tk(sizing.bbCap)}.
          </p>
        </Card>
      </div>

      <p className="footnote">
        Exact figures at 20% stress: safe instalment Tk {groupBD(13860)}; maximum loan before rounding Tk {groupBD(Math.floor(sizeAt(0.2).rawMax))}; EMI on Tk 2,80,000 = Tk {fmt2(EMI_RECOMMENDED)}; EMI on Tk 5,00,000 = Tk {fmt2(EMI_REQUESTED)}.
      </p>
      <NextLink to="/memo">Draft the credit memo</NextLink>
    </div>
  );
}

import { EMI_RECOMMENDED, EMI_REQUESTED, STRESS_BREAKPOINT, sizeAt, sizing } from '../data.js';
import { groupBD, tk } from '../format.js';
import { Card, Disclosure, Icon, ScreenHead, Term } from '../components/ui.jsx';
import { useDemo } from '../store.jsx';

const fmt2 = (n) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const SLIDER_MAX = 40;
const BREAK_PCT = (STRESS_BREAKPOINT * 100).toFixed(1); // "22.4"

// One loan amount against the safe limit: verdict, instalment, bar and a plain sentence.
function Option({ kind, amount, principal, value, limit, children }) {
  const pass = value <= limit;
  const max = 26000;
  return (
    <section className={`cmp ${pass ? 'cmp-pass' : 'cmp-fail'}`} aria-label={`${kind} loan`}>
      <div className="cmp-head">
        <span className="cmp-k">{kind}</span>
        <span className="cmp-stamp"><Icon name={pass ? 'check' : 'alert'} size={16} /> {pass ? 'Passes' : 'Fails'}</span>
      </div>
      <div className="cmp-v">{amount}</div>
      <div className="cmp-d">{tk(principal)} · 24 months · 14% p.a.</div>
      <div className="cmp-emi"><Term k="EMI">Instalment</Term> <strong>{tk(value)}</strong>/month</div>
      <div className="emibar-track" aria-hidden="true">
        <div className={`emibar-fill ${pass ? 'pass' : 'fail'}`} style={{ width: `${Math.min(100, (value / max) * 100)}%` }} />
        <div className="emibar-limit" style={{ left: `${(limit / max) * 100}%` }}>
          <span>Safe limit {tk(limit)}</span>
        </div>
      </div>
      <p className="cmp-gap">{pass ? `${tk(limit - value)} under the safe limit` : `${tk(value - limit)} over the safe limit`}</p>
      <p className="cmp-why">{children}</p>
    </section>
  );
}

export default function Sizing() {
  const { stress, setStress } = useDemo();
  const s = sizeAt(stress);
  const pct = Math.round(stress * 100);
  const reqPass = EMI_REQUESTED <= s.safeEmi;
  const recPass = EMI_RECOMMENDED <= s.safeEmi;

  return (
    <div className="stack">
      <ScreenHead path="/sizing" />

      <div className="grid-sizing">
        <Card
          title={<>Stress test: what if sales drop?</>}
          sub="Sized on the weakest month (June), not the average."
        >
          <div className="slider-box">
            <label htmlFor="stress" className="slider-label">
              Sales drop in the weakest month: <strong className="slider-val">{pct}%</strong>
            </label>
            <div className="slider-wrap" style={{ '--brk': `${(STRESS_BREAKPOINT * 100) / SLIDER_MAX * 100}%` }}>
              <input
                id="stress"
                type="range"
                min="0"
                max={SLIDER_MAX}
                step="1"
                value={pct}
                onChange={(e) => setStress(Number(e.target.value) / 100)}
                aria-valuetext={`${pct} percent sales drop. Recommended loan ${recPass ? 'passes' : 'fails'}.`}
              />
              <span className="slider-brk" aria-hidden="true"><span>Tk 2.8 lakh fails above ~{BREAK_PCT}%</span></span>
            </div>
            <div className="slider-scale" aria-hidden="true"><span>0%</span><span>10%</span><span>20% default</span><span>30%</span><span>40%</span></div>
            {pct !== 20 && (
              <button className="btn btn-ghost btn-sm slider-reset" onClick={() => setStress(0.2)}>
                <Icon name="replay" size={13} /> Back to 20% default
              </button>
            )}
          </div>

          <ol className="calc">
            <li><span>Weakest verified month (June 2026)</span><span>{tk(sizing.weakestInflow)}</span></li>
            <li><span>After a {pct}% sales drop</span><span>{tk(s.stressedInflow)}</span></li>
            <li><span><Term k="net cash flow">Net monthly cash flow</Term> (33% of inflow)</span><span>{tk(s.netCash)}</span></li>
            <li className="calc-key"><span>Safe instalment (35% of net cash flow)</span><span>{tk(s.safeEmi)}</span></li>
            <li className="calc-key"><span>Maximum loan, 24 months at 14% (rounded down to Tk 10,000)</span><span>{tk(s.maxLoan)}</span></li>
          </ol>
        </Card>

        <div className="compare" aria-live="polite">
          <Option kind="Requested" amount="Tk 5 lakh" principal={sizing.requested} value={EMI_REQUESTED} limit={s.safeEmi}>
            {reqPass
              ? `Within the safe limit at a ${pct}% drop.`
              : `That would take ${Math.round((EMI_REQUESTED / s.netCash) * 100)}% of her net cash flow in a weak month. The limit is 35%.`}
          </Option>
          <Option kind="Recommended" amount="Tk 2.8 lakh" principal={sizing.recommended} value={EMI_RECOMMENDED} limit={s.safeEmi}>
            {recPass
              ? `Takes ${Math.round((EMI_RECOMMENDED / s.netCash) * 100)}% of net cash flow. Holds up to about a ${BREAK_PCT}% drop.`
              : `It passes up to about a ${BREAK_PCT}% drop. At ${pct}%, consider ${tk(s.maxLoan)}.`}
          </Option>
        </div>
      </div>

      <Disclosure title="The rule and its assumptions" sub="Instalment ≤ 35% of net monthly cash flow in the weakest month, after a stress drop in sales.">
        <div className="grid-3">
          <div>
            <h4 className="mini-h">The rule</h4>
            <p className="rule">
              Instalment ≤ <strong>35%</strong> of net monthly cash flow in the <strong>weakest month</strong> after a <strong>stress drop</strong> in sales.
            </p>
            <p className="small muted">
              Sizing on the weakest month, not the average, protects the borrower in slow months like June, when verified inflow was Tk 1.5 lakh.
            </p>
          </div>
          <div>
            <h4 className="mini-h">Assumptions (officer can change)</h4>
            <ul className="assume">
              <li>Interest: <strong>14% p.a.</strong>, reducing balance, monthly instalments</li>
              <li>Tenure: <strong>24 months</strong></li>
              <li>Net cash flow = <strong>33%</strong> of verified inflow (after stock purchases, courier fees, ads and the existing MFI instalment)</li>
              <li>Default stress: <strong>20%</strong> sales drop</li>
              <li>EMI = P·r·(1+r)<sup>n</sup> / ((1+r)<sup>n</sup> − 1), r = 14%/12, n = 24</li>
            </ul>
          </div>
          <div>
            <h4 className="mini-h">Bangladesh Bank cap</h4>
            <p className="rule-sm">
              <Icon name="check" size={15} /> F-commerce seller loans: up to <strong>Tk 5 lakh</strong>.
            </p>
            <p className="small muted">
              Rina's request of Tk 5,00,000 is within the cap, but the cap is a ceiling, not a target. Maximum loans from the slider are also capped at {tk(sizing.bbCap)}.
            </p>
          </div>
        </div>
        <p className="footnote calc-foot">
          Exact figures at 20% stress: safe instalment Tk {groupBD(13860)}; maximum loan before rounding Tk {groupBD(Math.floor(sizeAt(0.2).rawMax))}; EMI on Tk 2,80,000 = Tk {fmt2(EMI_RECOMMENDED)}; EMI on Tk 5,00,000 = Tk {fmt2(EMI_REQUESTED)}. The recommendation stops passing above a {(STRESS_BREAKPOINT * 100).toFixed(2)}% drop.
        </p>
      </Disclosure>

    </div>
  );
}

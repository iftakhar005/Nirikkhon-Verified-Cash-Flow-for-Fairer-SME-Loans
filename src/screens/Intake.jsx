import { useEffect, useState } from 'react';
import { files, flags, TOTAL_TX, statementRows } from '../data.js';
import { groupBD } from '../format.js';
import { Badge, Card, CountUp, Disclosure, Icon, Pipeline, ScreenHead, StepNav } from '../components/ui.jsx';
import { prefersReducedMotion, useDemo } from '../store.jsx';

const STEP_MS = 600; // 6 steps ≈ 3.6 s, skippable
const TOTAL_PAGES = files.reduce((s, f) => s + f.pages, 0);

export default function Intake() {
  const { intakeDone, setIntakeDone } = useDemo();
  const [done, setDone] = useState(intakeDone || prefersReducedMotion() ? 6 : 0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (done >= 6) {
      setIntakeDone(true);
      return undefined;
    }
    const t = setTimeout(() => setDone((d) => d + 1), STEP_MS);
    return () => clearTimeout(t);
  }, [done, run, setIntakeDone]);

  const finished = done >= 6;
  const replay = () => {
    setDone(0);
    setRun((x) => x + 1);
  };
  const sample = statementRows.filter((r) => [34, 35, 37, 41, 42].includes(r.r));

  return (
    <div className="stack">
      <ScreenHead path="/intake" />

      <Card
        title={finished ? 'All files read and checked' : 'Reading Rina’s files…'}
        sub="Each step is deterministic and logged, so the same files always give the same result."
        right={
          finished ? (
            <button className="btn btn-ghost btn-sm" onClick={replay}>
              <Icon name="replay" size={14} /> Play again
            </button>
          ) : (
            <button className="btn btn-secondary btn-sm" onClick={() => setDone(6)}>
              Skip animation <Icon name="arrow" size={14} />
            </button>
          )
        }
      >
        <div className="progress" role="progressbar" aria-label="Processing progress" aria-valuemin={0} aria-valuemax={6} aria-valuenow={done} aria-valuetext={`${done} of 6 steps done`}>
          <div className="progress-fill" style={{ width: `${(done / 6) * 100}%` }} />
        </div>
        <Pipeline done={done} active={finished ? -1 : done} />
      </Card>

      <div className="stat-row" aria-live="polite">
        <div className="stat"><span className="stat-l">Files received</span><span className="stat-v">4</span></div>
        <div className="stat"><span className="stat-l">Pages read</span><span className="stat-v">{TOTAL_PAGES}</span></div>
        <div className="stat">
          <span className="stat-l">Transactions extracted</span>
          <span className="stat-v">
            {finished ? groupBD(TOTAL_TX) : <CountUp key={run} to={TOTAL_TX} duration={STEP_MS * 5} format={(v) => groupBD(v)} />}
          </span>
        </div>
        <div className="stat"><span className="stat-l">With page/row source link</span><span className="stat-v">100%</span></div>
        <div className={`stat ${finished ? 'stat-amber' : ''}`}>
          <span className="stat-l"><Icon name="flag" size={13} /> Flags for review</span>
          <span className="stat-v">{finished ? 3 : '…'}</span>
        </div>
      </div>

      <div className={`flag-teaser ${finished ? 'is-in' : ''}`} aria-hidden={!finished}>
        {finished && (
          <>
            <h3 className="card-title">3 things need the officer’s attention</h3>
            <ul className="teaser-list">
              {flags.map((f) => (
                <li key={f.id}>
                  <a href={`#/evidence?flag=${f.id}`} className="teaser">
                    <span className="flag-num"><Icon name="flag" size={12} /> Flag {f.id}</span>
                    <span className="teaser-t">{f.short}</span>
                    <span className="teaser-s">{f.source}</span>
                    <Icon name="arrow" size={15} />
                  </a>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      <Disclosure title="Uploaded files, auto-classified" sub="Document type is detected from layout and headers. The officer can correct it." pad={false}>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">File</th>
                <th scope="col">Classified as</th>
                <th scope="col" className="num">Pages</th>
                <th scope="col" className="num">Transactions</th>
                <th scope="col">Notes</th>
              </tr>
            </thead>
            <tbody>
              {files.map((f) => (
                <tr key={f.id}>
                  <td>
                    <div className="cell-file"><Icon name={f.id === 'bkash' ? 'lock' : 'file'} size={16} /><span><span className="cell-strong">{f.name}</span><span className="cell-sub">{f.detail}</span></span></div>
                  </td>
                  <td><Badge tone="ink">{f.kind}</Badge></td>
                  <td className="num">{f.pages}</td>
                  <td className="num">{f.transactions ? groupBD(f.transactions) : '—'}</td>
                  <td>
                    {f.noteFlag ? (
                      <span className="note-flag"><Icon name="alert" size={14} /> Flag: {f.note}</span>
                    ) : (
                      <span className="note-ok"><Icon name="check" size={14} /> {f.note}</span>
                    )}
                  </td>
                </tr>
              ))}
              <tr className="row-total">
                <td colSpan={2}>Total</td>
                <td className="num">{TOTAL_PAGES}</td>
                <td className="num">{groupBD(TOTAL_TX)}</td>
                <td />
              </tr>
            </tbody>
          </table>
        </div>
      </Disclosure>

      <Disclosure title="Sample of extracted transactions" sub="Every row keeps a link back to the exact page and row it came from." pad={false}>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Date</th><th scope="col">Description</th><th scope="col" className="num">Amount</th><th scope="col">Category</th><th scope="col">Source</th>
              </tr>
            </thead>
            <tbody>
              {sample.map((r) => {
                const cat = r.r === 35 ? ['Loan (excluded)', 'amber'] : r.r === 37 ? ['Own transfer (round trip)', 'amber'] : r.r === 41 ? ['Balance break', 'amber'] : ['Sales (courier COD)', 'teal'];
                const flagId = r.r === 35 ? 3 : r.r === 37 ? 2 : 1;
                return (
                  <tr key={r.r}>
                    <td className="nowrap">{r.date} 2026</td>
                    <td className="mono small">{r.desc}</td>
                    <td className="num nowrap">Tk {groupBD(r.cr || r.dr)}</td>
                    <td><Badge tone={cat[1]} icon={cat[1] === 'amber' ? 'flag' : 'check'}>{cat[0]}</Badge></td>
                    <td>
                      {cat[1] === 'amber' ? (
                        <a className="src-link" href={`#/evidence?flag=${flagId}`}>Bank p4 r{r.r}</a>
                      ) : (
                        <span className="src-link src-plain">Bank p4 r{r.r}</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Disclosure>

      <StepNav path="/intake" nextLabel="Next: see the evidence" />
    </div>
  );
}

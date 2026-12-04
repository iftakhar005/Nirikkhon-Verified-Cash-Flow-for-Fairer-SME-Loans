import { useEffect, useState } from 'react';
import { files, TOTAL_TX, statementRows } from '../data.js';
import { groupBD } from '../format.js';
import { Badge, Card, FileStrip, Icon, NextLink, Pipeline } from '../components/ui.jsx';

const KIND_TONE = {
  'Bank statement': 'ink',
  'bKash statement': 'ink',
  'Courier payout': 'ink',
  'Trade licence': 'ink',
};

export default function Intake() {
  const [done, setDone] = useState(0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    setDone(0);
    let i = 0;
    const t = setInterval(() => {
      i += 1;
      setDone(i);
      if (i >= 6) clearInterval(t);
    }, 380);
    return () => clearInterval(t);
  }, [run]);

  const finished = done >= 6;
  const sample = statementRows.filter((r) => [34, 35, 37, 41, 42].includes(r.r));

  return (
    <div className="stack">
      <FileStrip />

      <Card
        title="Processing steps"
        sub="Each step is deterministic and logged, so the same files always give the same result."
        right={
          <button className="btn btn-ghost btn-sm" onClick={() => setRun((x) => x + 1)}>
            <Icon name="replay" size={14} /> Play again
          </button>
        }
      >
        <Pipeline done={done} active={finished ? -1 : done} />
      </Card>

      <div className="stat-row">
        <div className="stat"><span className="stat-v">4</span><span className="stat-l">files received</span></div>
        <div className="stat"><span className="stat-v">{files.reduce((s, f) => s + f.pages, 0)}</span><span className="stat-l">pages read</span></div>
        <div className="stat"><span className="stat-v">{finished ? groupBD(TOTAL_TX) : '…'}</span><span className="stat-l">transactions extracted</span></div>
        <div className="stat"><span className="stat-v">100%</span><span className="stat-l">with page/row source link</span></div>
        <div className="stat stat-amber"><span className="stat-v">{finished ? 3 : '…'}</span><span className="stat-l"><Icon name="flag" size={13} /> flags for review</span></div>
      </div>

      <Card title="Uploaded files, auto-classified" sub="Document type is detected from layout and headers. The officer can correct it." pad={false}>
        <table className="table">
          <thead>
            <tr>
              <th>File</th>
              <th>Classified as</th>
              <th className="num">Pages</th>
              <th className="num">Transactions</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {files.map((f) => (
              <tr key={f.id}>
                <td>
                  <div className="cell-file"><Icon name={f.id === 'bkash' ? 'lock' : 'file'} size={16} /><span><span className="cell-strong">{f.name}</span><span className="cell-sub">{f.detail}</span></span></div>
                </td>
                <td><Badge tone={KIND_TONE[f.kind]}>{f.kind}</Badge></td>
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
              <td className="num">{files.reduce((s, f) => s + f.pages, 0)}</td>
              <td className="num">{groupBD(TOTAL_TX)}</td>
              <td />
            </tr>
          </tbody>
        </table>
      </Card>

      <Card title="Sample of extracted transactions" sub="Every row keeps a link back to the exact page and row it came from." pad={false}>
        <table className="table">
          <thead>
            <tr>
              <th>Date</th><th>Description</th><th className="num">Amount</th><th>Category</th><th>Source</th>
            </tr>
          </thead>
          <tbody>
            {sample.map((r) => {
              const cat = r.r === 35 ? ['Loan (excluded)', 'amber'] : r.r === 37 ? ['Own transfer (round trip)', 'amber'] : r.r === 41 ? ['Balance break', 'amber'] : ['Sales (courier COD)', 'teal'];
              return (
                <tr key={r.r}>
                  <td>{r.date} 2026</td>
                  <td className="mono small">{r.desc}</td>
                  <td className="num">Tk {groupBD(r.cr || r.dr)}</td>
                  <td><Badge tone={cat[1]} icon={cat[1] === 'amber' ? 'flag' : 'check'}>{cat[0]}</Badge></td>
                  <td><a className="src-link" href={`#/evidence?flag=${r.r === 35 ? 3 : r.r === 37 ? 2 : 1}`}>Bank p4 r{r.r}</a></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>

      <NextLink to="/evidence">Review evidence and flags</NextLink>
    </div>
  );
}

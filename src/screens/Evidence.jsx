import { Fragment, useEffect, useRef, useState } from 'react';
import { BANK, bkashRows, flags, pdfMeta, statementRows } from '../data.js';
import { groupBD } from '../format.js';
import { Badge, Disclosure, Icon, ScreenHead, StepNav, Term } from '../components/ui.jsx';
import { go, prefersReducedMotion, useDemo } from '../store.jsx';

const STATUS_TEXT = {
  open: ['Open · needs officer action', 'amber', 'alert'],
  requested: ['Original statement requested (logged)', 'info', 'send'],
  explained: ['Marked as explained (logged)', 'teal', 'check'],
  counted: ['Handled: counted once, not as sales', 'teal', 'check'],
  excluded: ['Handled: excluded from income', 'teal', 'check'],
};

// Titles with the jargon explained in place.
const FLAG_TITLE = {
  1: <>The balance jumps by Tk 50,000 with no deposit to explain it</>,
  2: <>The same Tk 1,20,000 went in a circle 4 times (<Term k="round-tripping" nested>round-tripping</Term>)</>,
  3: <>Tk 60,000 is a loan from an <Term k="MFI" nested>MFI</Term>, not income</>,
};

const row40 = statementRows.find((r) => r.r === 40);
const row41 = statementRows.find((r) => r.r === 41);

function BalanceMath() {
  return (
    <div className="annot annot-math" role="note" aria-label="Balance check for row 41">
      <div className="math-label">Running-balance check, row 41</div>
      <div className="math">
        <span className="m-term"><span className="m-v">{groupBD(row40.bal)}</span><span className="m-k">row 40 balance</span></span>
        <span className="m-op" aria-label="plus">+</span>
        <span className="m-term"><span className="m-v">{groupBD(row41.cr)}</span><span className="m-k">cash deposit</span></span>
        <span className="m-op" aria-label="equals">=</span>
        <span className="m-term m-ok"><span className="m-v">{groupBD(row41.expected)}</span><span className="m-k">expected</span></span>
        <span className="m-op m-neq" aria-label="but the statement shows">≠</span>
        <span className="m-term m-bad"><span className="m-v">{groupBD(row41.bal)}</span><span className="m-k">statement shows</span></span>
      </div>
      <p className="math-gap">
        <Icon name="alert" size={14} /> Gap of exactly <strong>Tk 50,000</strong> with no transaction behind it. Every later balance carries it.
      </p>
    </div>
  );
}

function Annotation({ flagId, rowNo }) {
  if (flagId === 1 && rowNo === 41) return <BalanceMath />;
  if (flagId === 2 && rowNo === 37)
    return (
      <div className="annot">
        <strong>Same money, back again.</strong> Tk 1,20,000 left on 14 Jul (row 33) to Rina’s own bKash, and the same amount came back on 16 Jul.
        It is not new sales. This happened 4 times between June and September.
      </div>
    );
  if (flagId === 3 && rowNo === 35)
    return (
      <div className="annot">
        <strong>Loan, not income.</strong> Tk 60,000 paid out by Shapla MFI (loan a/c 22-0193). Borrowed money is excluded from verified income.
      </div>
    );
  return null;
}

export default function Evidence({ params }) {
  const sel = Number(params.flag) || 1;
  const flag = flags.find((f) => f.id === sel) || flags[0];
  const { flagStatus, setFlag, flagNotes, log } = useDemo();
  const [explaining, setExplaining] = useState(null);
  const [reason, setReason] = useState('');
  // The flag whose rows are already in view. Arriving without ?flag= keeps the page at the top.
  const shownFlag = useRef(params.flag ? null : flag.id);
  const docRef = useRef(null);

  const scrollToRows = () => {
    const el = docRef.current?.querySelector('.stmt-annot') || docRef.current?.querySelector('.stmt-hit');
    el?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center' });
  };

  // Bring the highlighted rows into view whenever the flag changes (or on arrival via a link).
  // Idempotent, so React StrictMode's double effect run in dev does not scroll twice.
  useEffect(() => {
    if (shownFlag.current === flag.id) return undefined;
    const t = setTimeout(() => {
      shownFlag.current = flag.id;
      scrollToRows();
    }, shownFlag.current === null ? 320 : 40);
    return () => clearTimeout(t);
  }, [flag.id]);

  const select = (id) => (id === flag.id ? scrollToRows() : go(`/evidence?flag=${id}`));

  const ask = (f) => {
    setFlag(f.id, 'requested');
    log('Tanvir Hasan', `Flag ${f.id}: asked borrower for an original statement from the bank (SMS sent).`);
  };
  const explain = (f) => {
    const why = reason.trim() || 'Borrower explanation recorded in branch visit notes.';
    setFlag(f.id, 'explained', why);
    log('Tanvir Hasan', `Flag ${f.id} marked as explained. Reason: ${why}`, true);
    setExplaining(null);
    setReason('');
  };

  return (
    <div className="stack">
      <ScreenHead path="/evidence" />
      <div className="grid-evidence">
        {/* ---------- Left: the source document ---------- */}
        <div className="stack" ref={docRef}>
          <div className="doc" role="region" aria-label="Bank statement, page 4 of 9">
            <div className="doc-head">
              <div>
                <div className="doc-bank">{BANK}</div>
                <div className="doc-sub">Mirpur Branch · Statement of Account</div>
              </div>
              <div className="doc-right">
                <div>A/C: Current ****4417</div>
                <div>Name: RINA AKTER (RINA'S SAREE GHOR)</div>
                <div>Period: 01/05/2026 – 31/10/2026</div>
              </div>
            </div>
            <div className="doc-pagebar">
              <span>Page 4 of 9 · July 2026 · rows 31–44</span>
              <span className="doc-src">Source: Statement_May-Oct_2026.pdf</span>
            </div>
            <div className="table-wrap">
              <table className="stmt stmt-bank">
                <caption className="sr-only">Bank statement rows 31 to 44. Rows for flag {flag.id} are marked “flagged”.</caption>
                <thead>
                  <tr>
                    <th scope="col">Row</th><th scope="col">Date</th><th scope="col">Particulars</th><th scope="col">Ref.</th>
                    <th scope="col" className="num">Debit (Tk)</th><th scope="col" className="num">Credit (Tk)</th><th scope="col" className="num">Balance (Tk)</th>
                  </tr>
                </thead>
                <tbody key={flag.id}>
                  {statementRows.map((r) => {
                    const hit = flag.rows.includes(r.r);
                    const otherFlag = flags.find((f) => f.id !== flag.id && f.rows.includes(r.r));
                    const annot = hit ? <Annotation flagId={flag.id} rowNo={r.r} /> : null;
                    return (
                      <Fragment key={r.r}>
                        <tr className={hit ? 'stmt-hit' : otherFlag ? 'stmt-other' : ''}>
                          <td className="stmt-row">
                            {hit ? (
                              <span className="row-tag"><Icon name="flag" size={11} /> {r.r}<span className="sr-only"> (flagged)</span></span>
                            ) : (
                              <>{r.r}{otherFlag && <span className="sr-only"> (flag {otherFlag.id})</span>}</>
                            )}
                          </td>
                          <td>{r.date}</td>
                          <td className="stmt-desc">{r.desc}</td>
                          <td className="stmt-ref">{r.ref}</td>
                          <td className="num">{r.dr ? groupBD(r.dr) : ''}</td>
                          <td className="num">{r.cr ? groupBD(r.cr) : ''}</td>
                          <td className="num">
                            {r.expected && hit ? (
                              <span className="bal-break">
                                {groupBD(r.bal)}
                                <span className="bal-exp">should be {groupBD(r.expected)}</span>
                              </span>
                            ) : (
                              groupBD(r.bal)
                            )}
                          </td>
                        </tr>
                        {annot && (
                          <tr className="stmt-annot"><td colSpan={7}>{annot}</td></tr>
                        )}
                      </Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="doc-foot">
              <span className="lg"><i className="lg-hit" aria-hidden="true" /><Icon name="flag" size={11} /> Selected flag</span>
              <span className="lg"><i className="lg-other" aria-hidden="true" /> Striped: belongs to another flag</span>
            </div>
          </div>

          {flag.id === 2 && (
            <div className="doc doc-bkash reveal" role="region" aria-label="bKash statement, page 3">
              <div className="doc-pagebar">
                <span><Term k="bKash">bKash</Term> statement · Rina’s own wallet 017XXXXX482 · page 3 of 7</span>
                <span className="doc-src">Source: bKash_statement_017XXXXX482.pdf</span>
              </div>
              <div className="table-wrap">
                <table className="stmt">
                  <thead>
                    <tr><th scope="col">Row</th><th scope="col">Date / time</th><th scope="col">Transaction</th><th scope="col" className="num">In (Tk)</th><th scope="col" className="num">Out (Tk)</th></tr>
                  </thead>
                  <tbody>
                    {bkashRows.map((r) => {
                      const hit = flag.bkashRows.includes(r.r);
                      return (
                        <tr key={r.r} className={hit ? 'stmt-hit' : ''}>
                          <td className="stmt-row">{hit ? <span className="row-tag"><Icon name="flag" size={11} /> {r.r}<span className="sr-only"> (flagged)</span></span> : r.r}</td>
                          <td>{r.date}</td>
                          <td className="stmt-desc">{r.desc}</td>
                          <td className="num">{r.dir === 'in' ? groupBD(r.amt) : ''}</td>
                          <td className="num">{r.dir === 'out' ? groupBD(r.amt) : ''}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {flag.id === 1 && (
            <Disclosure title="PDF file check: re-saved by editing software" sub="Metadata read from Statement_May-Oct_2026.pdf" defaultOpen>
              <dl className="kv kv-meta">
                {pdfMeta.map((m) => (
                  <div key={m.k}>
                    <dt>{m.k}</dt>
                    <dd>
                      {m.v}{' '}
                      {m.ok ? <Badge tone="teal" icon="check">OK</Badge> : <Badge tone="amber" icon="alert">Check</Badge>}
                    </dd>
                  </div>
                ))}
              </dl>
            </Disclosure>
          )}

          {flag.id === 2 && (
            <Disclosure title="All 4 round trips" sub="Same Tk 1,20,000, bank → own bKash → bank, within 2–3 days" pad={false}>
              <div className="table-wrap">
                <table className="table table-compact">
                  <thead><tr><th scope="col">Out of bank</th><th scope="col">Back to bank</th><th scope="col">Days</th><th scope="col" className="num">Amount</th><th scope="col">Source rows</th></tr></thead>
                  <tbody>
                    {flag.trips.map((t) => (
                      <tr key={t.out} className={t.out === '14 Jul' ? 'row-sel' : ''}>
                        <td>{t.out}{t.out === '14 Jul' && <span className="sr-only"> (shown above)</span>}</td><td>{t.back}</td><td>{t.days}</td><td className="num">Tk 1,20,000</td><td className="mono small">{t.src}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Disclosure>
          )}
        </div>

        {/* ---------- Right: the flags ---------- */}
        <div className="stack flags-col">
          <div className="flags-head">
            <h3 className="card-title">3 flags found</h3>
            <p className="card-sub">Click a flag to highlight its rows. The officer decides what to do.</p>
          </div>
          {flags.map((f) => {
            const st = STATUS_TEXT[flagStatus[f.id]];
            const active = f.id === flag.id;
            return (
              <article key={f.id} className={`flag-card ${active ? 'flag-active' : ''}`}>
                <button className="flag-select" onClick={() => select(f.id)} aria-pressed={active} aria-controls="main">
                  <span className="flag-top">
                    <span className="flag-num"><Icon name="flag" size={13} /> Flag {f.id} · {f.short}</span>
                    <span className="flag-src">{f.source}</span>
                  </span>
                  <span className="flag-title">{FLAG_TITLE[f.id]}</span>
                  <span className="flag-more">{active && f.id === 1 ? 'Show the maths on the statement' : 'Show on statement'} <Icon name="arrow" size={13} /></span>
                </button>
                {active && (
                  <div className="flag-detail">
                    <p className="flag-plain">{f.plain}</p>
                    <div className="flag-effect"><strong>Effect on income:</strong> {f.effect}</div>
                    <div className="flag-status">
                      <Badge tone={st[1]} icon={st[2]}>{st[0]}</Badge>
                    </div>
                    {flagNotes[f.id] && <div className="flag-note">Officer note: {flagNotes[f.id]}</div>}
                    <div className="flag-actions">
                      {f.id === 1 && <p className="flag-reco"><Icon name="arrow" size={13} /> Suggested: {f.action}</p>}
                      {explaining === f.id ? (
                        <div className="explain-box">
                          <label htmlFor={`why-${f.id}`}>Reason (saved to audit log)</label>
                          <textarea
                            id={`why-${f.id}`}
                            rows={2}
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                            placeholder="e.g. Borrower brought a bank-sealed statement; balances match."
                            autoFocus
                          />
                          <div className="btn-row">
                            <button className="btn btn-primary btn-sm" onClick={() => explain(f)}>Save as explained</button>
                            <button className="btn btn-ghost btn-sm" onClick={() => setExplaining(null)}>Cancel</button>
                          </div>
                        </div>
                      ) : (
                        <div className="btn-row">
                          {f.id === 1 && (
                            <button className="btn btn-amber btn-sm" onClick={() => ask(f)} disabled={flagStatus[f.id] === 'requested'}>
                              <Icon name="send" size={14} /> {flagStatus[f.id] === 'requested' ? 'Original requested' : 'Ask borrower for original'}
                            </button>
                          )}
                          <button className="btn btn-secondary btn-sm" onClick={() => setExplaining(f.id)}>
                            <Icon name="check" size={14} /> {f.id === 1 ? 'Mark as explained' : 'Override (needs a reason)'}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
      <StepNav path="/evidence" nextLabel="Next: rebuild real income" />
    </div>
  );
}

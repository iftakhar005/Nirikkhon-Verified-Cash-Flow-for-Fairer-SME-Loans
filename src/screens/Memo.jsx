import { useEffect, useRef, useState } from 'react';
import { BRANCH, EMI_RECOMMENDED, EMI_REQUESTED, TOTAL_TX, borrower, files, officer } from '../data.js';
import { nowStamp, tk } from '../format.js';
import { Badge, Card, Chip, Icon, ScreenHead } from '../components/ui.jsx';
import Decision, { DECISIONS, decisionText } from '../components/Decision.jsx';
import { prefersReducedMotion, useDemo } from '../store.jsx';

// What the replay re-computes and compares, in order.
const REPLAY_CHECKS = [
  { label: 'Re-read 4 raw files', detail: `${files.reduce((s, f) => s + f.pages, 0)} pages` },
  { label: `Re-extracted ${TOTAL_TX} transactions`, detail: `${TOTAL_TX} of ${TOTAL_TX} identical` },
  { label: 'Re-ran balance, metadata and transfer checks', detail: '3 of 3 flags identical' },
  { label: 'Rebuilt monthly income', detail: '6 of 6 monthly totals identical' },
  { label: 'Re-sized the loan', detail: 'Tk 2,80,000 · EMI Tk 13,444 identical' },
];
const REPLAY_STEP_MS = 420;

const EMI_REC = Math.round(EMI_RECOMMENDED); // 13,444
const EMI_REQ = Math.round(EMI_REQUESTED); // 24,006

function MemoEN({ flag1 }) {
  return (
    <div className="memo-body" lang="en">
      <h3>1. Business summary</h3>
      <p>
        Rina Akter runs <strong>Rina's Saree Ghor</strong>, a Facebook (f-commerce) saree shop in Mirpur-10, Dhaka, since 2021. Customers order on
        Facebook and pay by Steadfast cash on delivery or bKash. She requests <Chip to="/sizing" tone="neutral">{tk(borrower.requested)}</Chip> working capital to
        buy stock before Eid-ul-Fitr. From the bank statement (9 pages), bKash statement, Steadfast payouts and trade licence,{' '}
        <Chip to="/intake">612 transactions</Chip> were extracted, each linked to its page and row.
      </p>

      <h3>2. Verified income</h3>
      <p>
        Verified business inflow is <Chip to="/cashflow">Tk 2.1 lakh/month</Chip>, against <Chip to="/cashflow" tone="neutral">Tk 4.9 lakh/month</Chip>{' '}
        claimed (raw sum of all inflows). Best month <Chip to="/cashflow">Tk 3.4 lakh</Chip> (May 2026, Eid-ul-Adha); weakest month{' '}
        <Chip to="/cashflow">Tk 1.5 lakh</Chip> (June 2026). <Chip to="/cashflow">94%</Chip> of Steadfast payouts match bank or bKash deposits.
      </p>

      <h3>3. Flags (3)</h3>
      <ol className="memo-flags">
        <li>
          <span className="memo-flag-k"><Icon name="flag" size={12} /> Balance break, <Chip to="/evidence?flag=1" tone="amber">page 4, row 41</Chip></span>
          Expected balance <Chip to="/evidence?flag=1" tone="amber">Tk 48,210</Chip>, statement shows <Chip to="/evidence?flag=1" tone="amber">Tk 98,210</Chip>.
          A <Chip to="/evidence?flag=1" tone="amber">Tk 50,000</Chip> deposit appears inserted, and the PDF was re-saved by editing software after issue.{' '}
          <em>Status: {flag1}.</em>
        </li>
        <li>
          <span className="memo-flag-k"><Icon name="flag" size={12} /> Round-tripping</span>
          The same <Chip to="/evidence?flag=2" tone="amber">Tk 1,20,000</Chip> moved bank → own bKash → bank within 2–3 days,{' '}
          <Chip to="/evidence?flag=2" tone="amber">4 times</Chip>. Counted as the same money, not sales.
        </li>
        <li>
          <span className="memo-flag-k"><Icon name="flag" size={12} /> Loan inflow</span>
          <Chip to="/evidence?flag=3" tone="amber">Tk 60,000</Chip> from an MFI in July 2026 (month 3). This is a loan, not income, and is excluded.
        </li>
      </ol>

      <h3>4. Recommendation</h3>
      <div className="memo-reco">
        Recommend <Chip to="/sizing">{tk(280000)}</Chip> over <Chip to="/sizing">24 months</Chip> at 14% p.a., instalment{' '}
        <Chip to="/sizing">{tk(EMI_REC)}/month</Chip>, instead of the requested {tk(500000)}.
      </div>

      <h3>5. Reasons</h3>
      <ul>
        <li>
          The instalment stays within the safe limit of <Chip to="/sizing">{tk(13860)}</Chip>: 35% of net cash flow in the weakest month after a{' '}
          <Chip to="/sizing">20%</Chip> sales drop.
        </li>
        <li>The requested {tk(500000)} needs <Chip to="/sizing" tone="amber">{tk(EMI_REQ)}/month</Chip> and fails that test in the weakest month.</li>
        <li>Within the Bangladesh Bank cap of Tk 5 lakh for f-commerce sellers.</li>
        <li>Sales are real and regular: courier payouts in all 6 months, 94% matched to deposits.</li>
      </ul>

      <h3>6. Conditions before disbursement</h3>
      <ul>
        <li>Original bank statement (bank-sealed, or downloaded by the officer from the bank) confirming page 4 balances.</li>
        <li>Confirm the outstanding balance on the existing MFI loan.</li>
      </ul>
    </div>
  );
}

function MemoBN({ flag1 }) {
  return (
    <div className="memo-body bn" lang="bn">
      <h3>১. ব্যবসার সারসংক্ষেপ</h3>
      <p>
        রিনা আক্তার ২০২১ সাল থেকে ঢাকার মিরপুর-১০-এ <strong>Rina's Saree Ghor</strong> নামে একটি ফেসবুকভিত্তিক (এফ-কমার্স) শাড়ির ব্যবসা চালান।
        গ্রাহকেরা ফেসবুকে অর্ডার দেন এবং Steadfast ক্যাশ অন ডেলিভারি বা বিকাশে টাকা পরিশোধ করেন। ঈদুল ফিতরের আগে মজুত কেনার জন্য তিনি{' '}
        <Chip to="/sizing" tone="neutral">৫,০০,০০০ টাকা</Chip> চলতি মূলধন ঋণ চেয়েছেন। জমা দেওয়া কাগজপত্র থেকে <Chip to="/intake">৬১২টি লেনদেন</Chip> বের করা হয়েছে,
        প্রতিটির পৃষ্ঠা ও সারির লিংকসহ।
      </p>

      <h3>২. যাচাইকৃত আয়</h3>
      <p>
        যাচাইকৃত ব্যবসায়িক আয় মাসে <Chip to="/cashflow">২.১ লাখ টাকা</Chip>; দাবিকৃত (সব জমার মোট যোগফল) মাসে{' '}
        <Chip to="/cashflow" tone="neutral">৪.৯ লাখ টাকা</Chip>। সেরা মাস <Chip to="/cashflow">৩.৪ লাখ টাকা</Chip> (মে ২০২৬, ঈদুল আজহা); সবচেয়ে দুর্বল মাস{' '}
        <Chip to="/cashflow">১.৫ লাখ টাকা</Chip> (জুন ২০২৬)। Steadfast পেমেন্টের <Chip to="/cashflow">৯৪%</Chip> ব্যাংক বা বিকাশ জমার সাথে মিলেছে।
      </p>

      <h3>৩. সতর্কতা (৩টি)</h3>
      <ol className="memo-flags">
        <li>
          <span className="memo-flag-k"><Icon name="flag" size={12} /> ব্যালান্সে অসংগতি, <Chip to="/evidence?flag=1" tone="amber">পৃষ্ঠা ৪, সারি ৪১</Chip></span>
          প্রত্যাশিত ব্যালান্স <Chip to="/evidence?flag=1" tone="amber">৪৮,২১০ টাকা</Chip>, স্টেটমেন্টে দেখানো <Chip to="/evidence?flag=1" tone="amber">৯৮,২১০ টাকা</Chip>।
          মনে হচ্ছে <Chip to="/evidence?flag=1" tone="amber">৫০,০০০ টাকা</Chip> জমা বসানো হয়েছে; ইস্যুর পরে PDF ফাইলটি এডিটিং সফটওয়্যারে আবার সেভ করা হয়েছে।{' '}
          <em>অবস্থা: {flag1}।</em>
        </li>
        <li>
          <span className="memo-flag-k"><Icon name="flag" size={12} /> রাউন্ড-ট্রিপিং</span>
          একই <Chip to="/evidence?flag=2" tone="amber">১,২০,০০০ টাকা</Chip> ২–৩ দিনের মধ্যে ব্যাংক → নিজের বিকাশ → ব্যাংকে{' '}
          <Chip to="/evidence?flag=2" tone="amber">৪ বার</Chip> ঘোরানো হয়েছে। এটি একই টাকা, বিক্রি নয়।
        </li>
        <li>
          <span className="memo-flag-k"><Icon name="flag" size={12} /> ঋণের টাকা</span>
          জুলাই ২০২৬-এ একটি এমএফআই থেকে <Chip to="/evidence?flag=3" tone="amber">৬০,০০০ টাকা</Chip> এসেছে। এটি ঋণ, আয় নয়, তাই বাদ দেওয়া হয়েছে।
        </li>
      </ol>

      <h3>৪. সুপারিশ</h3>
      <div className="memo-reco">
        চাওয়া ৫,০০,০০০ টাকার বদলে ১৪% বার্ষিক সুদে <Chip to="/sizing">২৪ মাসের</Chip> জন্য <Chip to="/sizing">২,৮০,০০০ টাকা</Chip>, মাসিক কিস্তি{' '}
        <Chip to="/sizing">১৩,৪৪৪ টাকা</Chip>।
      </div>

      <h3>৫. কারণ</h3>
      <ul>
        <li>
          কিস্তি নিরাপদ সীমা <Chip to="/sizing">১৩,৮৬০ টাকা</Chip>-র মধ্যে থাকে: সবচেয়ে দুর্বল মাসে <Chip to="/sizing">২০%</Chip> বিক্রি কমলে নিট নগদ প্রবাহের ৩৫%।
        </li>
        <li>চাওয়া ৫,০০,০০০ টাকার জন্য মাসিক কিস্তি <Chip to="/sizing" tone="amber">২৪,০০৬ টাকা</Chip> লাগে, যা দুর্বল মাসে এই পরীক্ষায় উত্তীর্ণ হয় না।</li>
        <li>এফ-কমার্স বিক্রেতাদের জন্য বাংলাদেশ ব্যাংকের ৫ লাখ টাকার সীমার মধ্যে।</li>
        <li>বিক্রি বাস্তব ও নিয়মিত: ৬ মাসেই কুরিয়ার পেমেন্ট আছে, ৯৪% জমার সাথে মিলেছে।</li>
      </ul>

      <h3>৬. ঋণ বিতরণের আগে শর্ত</h3>
      <ul>
        <li>পৃষ্ঠা ৪-এর ব্যালান্স নিশ্চিত করতে ব্যাংকের মূল স্টেটমেন্ট (সিলমোহরযুক্ত, বা অফিসার নিজে ব্যাংক থেকে সংগ্রহ করবেন)।</li>
        <li>বিদ্যমান এমএফআই ঋণের বকেয়া পরিমাণ নিশ্চিত করা।</li>
      </ul>
    </div>
  );
}

const FLAG1_TEXT = {
  en: { open: 'open, original statement to be requested', requested: 'original statement requested from borrower', explained: 'marked as explained by officer' },
  bn: { open: 'খোলা, মূল স্টেটমেন্ট চাইতে হবে', requested: 'গ্রাহকের কাছে মূল স্টেটমেন্ট চাওয়া হয়েছে', explained: 'অফিসার ব্যাখ্যা গ্রহণ করেছেন' },
};

export default function Memo() {
  const [lang, setLang] = useState('en');
  // step: -1 idle, 0..n running, n done
  const [replay, setReplay] = useState({ step: -1, at: null });
  const { audit, log, flagStatus, decision } = useDemo();
  const n = REPLAY_CHECKS.length;
  const running = replay.step >= 0 && replay.step < n;
  const finished = replay.step === n;
  const logged = useRef(false);

  useEffect(() => {
    if (!running) return undefined;
    const t = setTimeout(() => setReplay((r) => ({ ...r, step: r.step + 1 })), prefersReducedMotion() ? 0 : REPLAY_STEP_MS);
    return () => clearTimeout(t);
  }, [running, replay.step]);

  useEffect(() => {
    if (finished && !logged.current) {
      logged.current = true;
      setReplay((r) => ({ ...r, at: nowStamp() }));
      log('System', 'Replay: re-ran from raw files. Identical result, 0 differences.');
    }
  }, [finished, log]);

  const runReplay = () => {
    logged.current = false;
    setReplay({ step: 0, at: null });
  };

  const f1 = FLAG1_TEXT[lang][flagStatus[1]] || FLAG1_TEXT[lang].open;

  return (
    <div className="stack">
      <ScreenHead path="/memo" />
      <dl className="glance" aria-label="The case at a glance">
        <div><dt>Asked for</dt><dd>{tk(borrower.requested)}</dd></div>
        <div><dt>Verified income</dt><dd>Tk 2.1 lakh<small>/month</small></dd></div>
        <div className="glance-flag"><dt><Icon name="flag" size={13} /> Flags</dt><dd>3 found</dd></div>
        <div className="glance-good"><dt><Icon name="check" size={13} /> Recommended</dt><dd>{tk(280000)}</dd></div>
      </dl>
      <div className="grid-memo">
        <article className="memo">
          <header className="memo-head">
            <div>
              <div className="memo-kicker">{lang === 'en' ? 'Credit memo · Draft v1' : 'ক্রেডিট মেমো · খসড়া v1'}</div>
              <h3 className="memo-title">{borrower.business} — {borrower.name}</h3>
              <div className="memo-meta">
                {borrower.fileId} · {BRANCH} · Prepared for {officer.name}, {officer.role} · 02 Dec 2026
              </div>
            </div>
            <div className="memo-tools">
              <div className="seg" role="group" aria-label="Memo language">
                <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')} aria-pressed={lang === 'en'}>English</button>
                <button className={lang === 'bn' ? 'on bn' : 'bn'} onClick={() => setLang('bn')} aria-pressed={lang === 'bn'} lang="bn">বাংলা</button>
              </div>
              <button className="btn btn-secondary btn-sm" onClick={() => window.print()}>
                <Icon name="file" size={14} /> Print memo
              </button>
            </div>
          </header>
          <div className="memo-tip">
            <Icon name="link" size={13} /> Every number is a chip. Click it to open its source line (Evidence, Cash flow or Loan sizing).
          </div>

          <div key={lang} className="fade-in">
            {lang === 'en' ? <MemoEN flag1={f1} /> : <MemoBN flag1={f1} />}
          </div>

          <div className="decision">
            <div className="decision-t">Officer decision (not made by Nirikkhon)</div>
            <div className="decision-opts">
              {DECISIONS.map((d) => (
                <span key={d.id} className={decision?.choice === d.id ? 'opt opt-on' : 'opt'}>
                  {decision?.choice === d.id ? '☑' : '☐'} {d.label}
                </span>
              ))}
            </div>
            {decision && <p className="decision-rec">Recorded by {officer.name}: {decisionText(decision)}{decision.reason ? ` Reason: ${decision.reason}` : ''}</p>}
          </div>

          <footer className="memo-foot">
            <Icon name="alert" size={14} />
            <span>
              Decision support only. The credit officer makes the final decision.
              <span className="print-only"> Demo · synthetic data.</span>
              {lang === 'bn' && <span className="bn" lang="bn"> শুধু সিদ্ধান্ত গ্রহণে সহায়তা। চূড়ান্ত সিদ্ধান্ত নেবেন ক্রেডিট অফিসার।</span>}
            </span>
          </footer>
        </article>

        <div className="stack memo-side">
          <Card title="1. Replay check" sub="Re-run every step from the raw uploaded files and compare with this memo. Same files must give the same answer.">
            <button className="btn btn-primary" onClick={runReplay} disabled={running}>
              <Icon name="replay" size={16} /> {running ? 'Re-running…' : finished ? 'Replay again' : 'Replay'}
            </button>
            {replay.step >= 0 && (
              <ol className="replay-steps" aria-live="polite">
                {REPLAY_CHECKS.map((c, i) => {
                  const st = i < replay.step ? 'done' : i === replay.step ? 'run' : 'todo';
                  return (
                    <li key={c.label} className={`rs rs-${st}`}>
                      <span className="rs-dot" aria-hidden="true">{st === 'done' ? <Icon name="check" size={12} /> : ''}</span>
                      <span className="rs-l">{c.label}</span>
                      <span className="rs-d">{st === 'done' ? c.detail : st === 'run' ? 'running…' : 'waiting'}</span>
                    </li>
                  );
                })}
              </ol>
            )}
            {finished && (
              <div className="replay-ok" role="status">
                <div className="replay-big"><span className="replay-zero">0</span> differences</div>
                <div className="replay-line"><Icon name="check" size={16} /> Re-ran from raw files · identical result</div>
                <div className="small">Compared: {TOTAL_TX} transactions, 3 flags, 6 monthly totals, 1 recommendation</div>
                {replay.at && <div className="small mono">{replay.at}</div>}
              </div>
            )}
          </Card>

          <Decision />

          <Card title="Audit log" sub="Who did what, when. Officer overrides always carry a reason." pad={false}>
            <ol className="audit" tabIndex={0} aria-label="Audit log entries, newest first">
              {[...audit].reverse().map((a, i) => (
                <li key={`${a.t}-${i}`} className={a.live ? 'audit-live' : ''}>
                  <div className="audit-t">
                    <span className="mono">{a.t}</span>
                    {a.override && <Badge tone="amber">Override</Badge>}
                    {a.live && <Badge tone="info">This session</Badge>}
                  </div>
                  <div className="audit-who">{a.who}</div>
                  <div className="audit-what">{a.what}</div>
                </li>
              ))}
            </ol>
          </Card>
        </div>
      </div>
    </div>
  );
}

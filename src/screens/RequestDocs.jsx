import { useEffect, useRef } from 'react';
import { BANK, BRANCH, borrower } from '../data.js';
import { tk } from '../format.js';
import { Badge, Card, Icon, ScreenHead, StepNav } from '../components/ui.jsx';
import { prefersReducedMotion, useDemo } from '../store.jsx';

const DOCS = [
  { id: 'bank', label: 'Bank statement', hint: 'Last 6 months, PDF from the bank', file: 'Statement_May-Oct_2026.pdf · 9 pages' },
  { id: 'bkash', label: 'bKash statement', hint: 'Last 6 months, PDF (password-protected is fine)', file: 'bKash_statement_017XXXXX482.pdf · unlocked' },
  { id: 'courier', label: 'Courier payouts', hint: 'Steadfast or Pathao COD payout export', file: 'Steadfast_COD_payouts_May-Oct.xlsx · 52 payouts' },
  { id: 'licence', label: 'Trade licence', hint: 'Photo or scan', file: 'Trade_licence_DNCC.jpg' },
];

export default function RequestDocs() {
  const { request, setRequest, log } = useDemo();
  const { stage, uploaded } = request;
  const phoneRef = useRef(null);

  // When the phone needs a tap, make sure the whole phone is on screen.
  useEffect(() => {
    if (stage !== 'sent' && stage !== 'consent') return;
    phoneRef.current?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'nearest' });
  }, [stage]);

  // Simulated uploads arrive one by one after consent (front-end timers only).
  useEffect(() => {
    if (stage !== 'uploading') return undefined;
    if (uploaded.length >= DOCS.length) {
      setRequest({ stage: 'done', uploaded });
      return undefined;
    }
    const t = setTimeout(() => {
      setRequest((r) => ({ ...r, uploaded: [...r.uploaded, DOCS[r.uploaded.length].id] }));
    }, 750);
    return () => clearTimeout(t);
  }, [stage, uploaded, setRequest]);

  const send = () => {
    setRequest({ stage: 'sent', uploaded: [] });
    log('Tanvir Hasan', 'Sent document request by SMS link to borrower (demo replay).');
  };
  const agree = () => {
    setRequest({ stage: 'uploading', uploaded: [] });
    log('Rina Akter (borrower)', 'Gave consent on the Bangla consent screen (demo replay).');
  };
  const reset = () => setRequest({ stage: 'idle', uploaded: [] });

  const allIn = uploaded.length === DOCS.length;

  return (
    <div className="stack">
      <ScreenHead path="/request" />
      <div className="grid-req">
        <div className="stack">
          <Card
            title="Request documents from the borrower"
            sub="Rina gets an SMS link, reads a plain Bangla consent screen, and uploads her files from her phone. Nothing is shared without her consent."
          >
            <dl className="kv">
              <div><dt>Borrower</dt><dd>{borrower.name} · {borrower.business}</dd></div>
              <div><dt>Mobile</dt><dd className="mono">{borrower.phone}</dd></div>
              <div><dt>Purpose</dt><dd>Assess this loan application only ({tk(borrower.requested)}, working capital)</dd></div>
              <div><dt>Retention</dt><dd>Files deleted 90 days after decision</dd></div>
              <div><dt>Sent from</dt><dd>{BRANCH}</dd></div>
            </dl>
            <div className="btn-row">
              {stage === 'idle' ? (
                <button className="btn btn-primary" onClick={send}>
                  <Icon name="send" size={16} /> Request documents
                </button>
              ) : (
                <Badge tone="teal" icon="check">Request sent by SMS · 10:02</Badge>
              )}
              {stage !== 'idle' && (
                <button className="btn btn-ghost" onClick={reset}>Restart this step</button>
              )}
            </div>
          </Card>

          <Card
            title="Upload checklist"
            sub={allIn ? 'All four documents received. Nirikkhon has started reading them.' : 'Each item turns green, with the word “Received”, when the file arrives.'}
            right={<span className="count-pill">{uploaded.length} of {DOCS.length} received</span>}
          >
            <ul className="checklist">
              {DOCS.map((d) => {
                const ok = uploaded.includes(d.id);
                return (
                  <li key={d.id} className={ok ? 'ck ck-ok' : 'ck'}>
                    <span className="ck-box" aria-hidden="true">{ok ? <Icon name="check" size={15} /> : null}</span>
                    <span className="ck-text">
                      <span className="ck-label">{d.label} {ok && <span aria-hidden="true">✓</span>}</span>
                      <span className="ck-hint">{ok ? d.file : d.hint}</span>
                    </span>
                    <span className="ck-state">{ok ? 'Received' : stage === 'uploading' && uploaded.length === DOCS.indexOf(d) ? 'Uploading…' : 'Waiting'}</span>
                  </li>
                );
              })}
            </ul>
            {allIn && (
              <div className="btn-row">
                <a className="btn btn-primary" href="#/intake">Next: read the files <Icon name="arrow" size={16} /></a>
              </div>
            )}
          </Card>
        </div>

        <div className="phone-col" ref={phoneRef}>
          <div className="phone" role="region" aria-label="Borrower's phone (mockup)" aria-live="polite">
            <div className="phone-notch" aria-hidden="true" />
            <div className="phone-status" aria-hidden="true"><span>10:2{stage === 'idle' ? '0' : '8'}</span><span>4G ▮▮▮</span></div>
            <div className="phone-screen">
              {stage === 'idle' && (
                <div className="ph-empty">
                  <div className="ph-time">10:20</div>
                  <div className="ph-date">Wednesday, 2 December</div>
                  <p className="ph-muted">No new messages.<br />Click “Request documents” to send the SMS link.</p>
                </div>
              )}

              {stage === 'sent' && (
                <div className="ph-sms">
                  <div className="ph-sms-head">
                    <span className="ph-avatar" aria-hidden="true">B</span>
                    <span><strong>{BANK}</strong><br /><span className="ph-muted">SMS · now</span></span>
                  </div>
                  <div className="ph-bubble">
                    {BANK}: Dear Rina Akter, please share documents for your loan application securely here:
                    <br />
                    <button className="ph-link" onClick={() => setRequest({ stage: 'consent', uploaded: [] })}>nirikkhon.example/r/7K2Q</button>
                    <br />
                    Link valid 72 hours. We will never ask for your PIN or OTP.
                  </div>
                  <p className="ph-hint">Tap the link to open the consent screen.</p>
                </div>
              )}

              {stage === 'consent' && (
                <div className="ph-consent bn" lang="bn">
                  <div className="ph-bankbar">{BANK} · মিরপুর শাখা</div>
                  <h3>আপনার সম্মতি প্রয়োজন</h3>
                  <p>
                    <strong>{BANK} — মিরপুর শাখা</strong> আপনার ঋণ আবেদন যাচাইয়ের জন্য নিচের কাগজপত্র দেখতে চায়।
                  </p>
                  <div className="ph-sec">
                    <div className="ph-sec-t">যা বিশ্লেষণ করা হবে</div>
                    <ul>
                      <li>ব্যাংক স্টেটমেন্ট (শেষ ৬ মাস)</li>
                      <li>বিকাশ স্টেটমেন্ট (শেষ ৬ মাস)</li>
                      <li>কুরিয়ার পেমেন্ট রিপোর্ট (Steadfast)</li>
                      <li>ট্রেড লাইসেন্স</li>
                    </ul>
                  </div>
                  <div className="ph-sec">
                    <div className="ph-sec-t">উদ্দেশ্য</div>
                    <p>শুধু আপনার ৫,০০,০০০ টাকার ঋণ আবেদন মূল্যায়ন। অন্য কোনো কাজে ব্যবহার হবে না।</p>
                  </div>
                  <div className="ph-sec">
                    <div className="ph-sec-t">কতদিন রাখা হবে</div>
                    <p>সিদ্ধান্তের ৯০ দিন পর ফাইল মুছে ফেলা হবে। আপনি যেকোনো সময় সম্মতি প্রত্যাহার করতে পারবেন।</p>
                  </div>
                  <p className="ph-small">চূড়ান্ত সিদ্ধান্ত নেবেন ব্যাংকের ক্রেডিট অফিসার।</p>
                  <button className="ph-agree" onClick={agree}>আমি সম্মত (I agree)</button>
                </div>
              )}

              {(stage === 'uploading' || stage === 'done') && (
                <div className="ph-upload">
                  <div className="ph-bankbar">{BANK} · Secure upload</div>
                  <h3 className="ph-up-title">Upload your documents</h3>
                  <ul>
                    {DOCS.map((d) => {
                      const ok = uploaded.includes(d.id);
                      return (
                        <li key={d.id} className={ok ? 'ok' : ''}>
                          <span>{d.label}</span>
                          <span className="ph-st">{ok ? '✓ Uploaded' : 'Waiting'}</span>
                        </li>
                      );
                    })}
                  </ul>
                  {stage === 'done' && <div className="ph-done">✓ Thank you. Your files were sent to the bank.</div>}
                </div>
              )}
            </div>
          </div>
          <p className="phone-caption">Borrower view (mockup). Consent is recorded per file in the audit log.</p>
        </div>
      </div>
      <StepNav path="/request" />
    </div>
  );
}

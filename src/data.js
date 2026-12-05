// ---------------------------------------------------------------------------
// SYNTHETIC DEMO DATA. Every person, business, account and number below is
// invented for the Aethermind 2026 Round 1 mockup. No real customer data.
// All screens read from this one file so the numbers stay consistent.
// ---------------------------------------------------------------------------
import { emi, principalFromEmi } from './format.js';

export const team = {
  name: 'Team SpongeBob SquarePants',
  members: ['Iftakhar Majumder (leader)', 'Azmain Elahi'],
};

export const BANK = '[Bank name]';
export const BRANCH = `${BANK} — Mirpur Branch`;

export const officer = {
  name: 'Tanvir Hasan',
  role: 'SME Relationship Officer',
  branch: BRANCH,
  initials: 'TH',
};

export const borrower = {
  name: 'Rina Akter',
  business: "Rina's Saree Ghor",
  type: 'Facebook (f-commerce) saree seller',
  location: 'Mirpur-10, Dhaka',
  since: '2021',
  fileId: 'NKN-2026-1147',
  requested: 500000,
  purpose: 'Working capital: saree stock before Eid-ul-Fitr',
  period: '1 May – 31 Oct 2026 (6 months)',
  phone: '017XX-XXX482',
  received: '02 Dec 2026',
};

export const files = [
  {
    id: 'bank',
    name: 'Statement_May-Oct_2026.pdf',
    kind: 'Bank statement',
    detail: `${BANK} current account ****4417 · 6 months`,
    pages: 9,
    transactions: 289,
    note: 'PDF re-saved by editing software after issue (see flag 1)',
    noteFlag: true,
  },
  {
    id: 'bkash',
    name: 'bKash_statement_017XXXXX482.pdf',
    kind: 'bKash statement',
    detail: 'Personal wallet 017XXXXX482 · 6 months',
    pages: 7,
    transactions: 271,
    note: 'Password-protected PDF · unlocked with borrower-provided password',
    noteFlag: false,
  },
  {
    id: 'courier',
    name: 'Steadfast_COD_payouts_May-Oct.xlsx',
    kind: 'Courier payout',
    detail: 'Steadfast merchant payout export · 52 payouts',
    pages: 1,
    transactions: 52,
    note: '49 of 52 payouts matched to bank/bKash deposits (94%)',
    noteFlag: false,
  },
  {
    id: 'licence',
    name: 'Trade_licence_DNCC.jpg',
    kind: 'Trade licence',
    detail: 'DNCC trade licence · valid to 30 Jun 2027',
    pages: 1,
    transactions: 0,
    note: 'Name and address match the bank account holder',
    noteFlag: false,
  },
];

export const TOTAL_TX = files.reduce((s, f) => s + f.transactions, 0); // 612

export const pipelineSteps = [
  { key: 'read', label: 'Read', desc: 'Extract every transaction with its page and row' },
  { key: 'check', label: 'Check', desc: 'Running balance, PDF metadata, duplicates' },
  { key: 'untangle', label: 'Untangle', desc: 'Own-account transfers, round trips, loans' },
  { key: 'rebuild', label: 'Rebuild', desc: 'Real monthly business income' },
  { key: 'size', label: 'Size', desc: 'Safe instalment under stress' },
  { key: 'memo', label: 'Memo', desc: 'Source-linked credit memo draft' },
];

// ----- Officer queue -------------------------------------------------------
export const queue = [
  { id: 'NKN-2026-1147', business: "Rina's Saree Ghor", owner: 'Rina Akter', sector: 'F-commerce · sarees', requested: 500000, status: 'Needs review', flags: 3, received: '02 Dec', isDemo: true },
  { id: 'NKN-2026-1146', business: 'Karim Mobile Accessories', owner: 'Abdul Karim', sector: 'Retail · Mirpur-1', requested: 300000, status: 'Ready', flags: 0, received: '01 Dec' },
  { id: 'NKN-2026-1145', business: 'Shuvo Electronics Repair', owner: 'Shuvo Das', sector: 'Services · Pallabi', requested: 400000, status: 'Needs review', flags: 2, received: '01 Dec' },
  { id: 'NKN-2026-1144', business: "Nabila's Homemade Foods", owner: 'Nabila Islam', sector: 'F-commerce · food', requested: 150000, status: 'Processing', flags: null, received: '30 Nov' },
  { id: 'NKN-2026-1143', business: 'Habib Organic Honey', owner: 'Habibur Rahman', sector: 'F-commerce · food', requested: 200000, status: 'Ready', flags: 1, flagsExplained: true, received: '28 Nov' },
  { id: 'NKN-2026-1142', business: 'Tasnim Jamdani Crafts', owner: 'Tasnim Ahmed', sector: 'F-commerce · textiles', requested: 250000, status: 'New', flags: null, received: '04 Dec' },
];

export const kpis = {
  filesThisMonth: 38,
  avgReview: '14 min',
  avgReviewWas: '~2 days',
  flagsCaught: 23,
};

// ----- Monthly income (claimed vs verified) --------------------------------
// Claimed = raw sum of every credit / balance increase across all files, as presented.
// Verified = business inflow after removing round trips, own-account sweeps, loans,
// the unsupported balance jump and personal transfers.
export const months = [
  { m: 'May', full: 'May 2026', claimed: 500000, verified: 340000, note: 'Best month (Eid-ul-Adha)', courier: '10 of 10' },
  { m: 'Jun', full: 'Jun 2026', claimed: 460000, verified: 150000, note: 'Weakest month', courier: '7 of 8' },
  { m: 'Jul', full: 'Jul 2026', claimed: 600000, verified: 170000, note: 'MFI loan + balance break', courier: '8 of 8' },
  { m: 'Aug', full: 'Aug 2026', claimed: 480000, verified: 160000, note: 'Round trip', courier: '7 of 8' },
  { m: 'Sep', full: 'Sep 2026', claimed: 520000, verified: 180000, note: 'Round trip', courier: '8 of 8' },
  { m: 'Oct', full: 'Oct 2026', claimed: 380000, verified: 260000, note: 'Durga Puja season', courier: '9 of 10' },
];

export const income = {
  claimedAvg: 490000, // Tk 4.9 lakh
  verifiedAvg: 210000, // Tk 2.1 lakh
  best: 340000,
  bestMonth: 'May 2026 (Eid-ul-Adha)',
  weakest: 150000,
  weakestMonth: 'June 2026',
  courierMatchPct: 94,
  courierMatched: 49,
  courierTotal: 52,
  claimedTotal: 2940000,
  verifiedTotal: 1260000,
};

export const reconciliation = [
  { label: 'Raw sum of all inflows (as presented)', amount: 2940000, kind: 'start', link: '/cashflow' },
  { label: 'Round trips: same Tk 1,20,000 cycled bank → own bKash → bank, 4 times (2 inflow legs each)', amount: -960000, kind: 'flag', link: '/evidence?flag=2' },
  { label: 'Own-account sweeps bKash → bank (sales already counted when customers paid on bKash)', amount: -560000, kind: 'neutral', link: '/cashflow' },
  { label: 'MFI loan disbursement, July (a loan, not income)', amount: -60000, kind: 'flag', link: '/evidence?flag=3' },
  { label: 'Unsupported balance jump, bank page 4 row 41', amount: -50000, kind: 'flag', link: '/evidence?flag=1' },
  { label: 'Personal / family transfers received', amount: -50000, kind: 'neutral', link: '/cashflow' },
  { label: 'Verified business inflow', amount: 1260000, kind: 'end', link: '/cashflow' },
];

// ----- Flags ---------------------------------------------------------------
export const flags = [
  {
    id: 1,
    short: 'Balance break',
    title: 'Balance continuity broken — page 4, row 41',
    source: 'Bank p4 r41',
    rows: [41],
    bkashRows: [],
    plain:
      'Row 40 ends at Tk 36,210. Row 41 adds a Tk 12,000 cash deposit, so the balance should be Tk 48,210. The statement shows Tk 98,210. The Tk 50,000 gap looks like an inserted deposit, and every later balance carries it. The PDF was also re-saved by editing software after the bank issued it.',
    action: 'Ask borrower for an original statement from the bank.',
    effect: 'Tk 50,000 excluded from income until an original statement is checked.',
  },
  {
    id: 2,
    short: 'Round-tripping',
    title: 'Round-tripping: Tk 1,20,000 cycled 4 times',
    source: 'Bank p4 r33, r37 · bKash p3 r18, r24',
    rows: [33, 37],
    bkashRows: [18, 24],
    plain:
      "The owner moved Tk 1,20,000 from her bank account to her own bKash wallet and back within 2–3 days, four times (Jun, Jul, Aug, Sep). It is the same money going in a circle, so it makes the business look bigger. We count it once, as a transfer, not as sales.",
    action: 'Counted as the same money, not sales.',
    effect: 'Tk 9,60,000 of inflow legs removed from income (6 months).',
    trips: [
      { out: '08 Jun', back: '10 Jun', days: 2, src: 'Bank p2 r27 → r33' },
      { out: '14 Jul', back: '16 Jul', days: 2, src: 'Bank p4 r33 → r37' },
      { out: '11 Aug', back: '14 Aug', days: 3, src: 'Bank p6 r12 → r19' },
      { out: '09 Sep', back: '11 Sep', days: 2, src: 'Bank p7 r30 → r36' },
    ],
  },
  {
    id: 3,
    short: 'Loan inflow',
    title: 'Loan inflow: Tk 60,000 from an MFI in month 3',
    source: 'Bank p4 r35',
    rows: [35],
    bkashRows: [],
    plain:
      'A Tk 60,000 credit on 15 July comes from a microfinance institution (loan account 22-0193). This is borrowed money, not income. It also means Rina already repays another lender, which is checked in the loan sizing.',
    action: 'Excluded from income; existing MFI loan noted.',
    effect: 'Tk 60,000 removed from income.',
  },
];

// Bank statement page 4 (July 2026) excerpt, rows 31–44. Balances as printed.
export const statementRows = [
  { r: 31, date: '13 Jul', desc: 'BEFTN CR STEADFAST COURIER LTD', ref: 'SF-COD-0713', dr: null, cr: 18450, bal: 146890 },
  { r: 32, date: '13 Jul', desc: 'TRF TO SUPPLIER ISLAMPUR SAREE HAAT', ref: 'NPSB-55120', dr: 22000, cr: null, bal: 124890 },
  { r: 33, date: '14 Jul', desc: 'TRF TO bKash 017XXXXX482 (OWN)', ref: 'BK-ADD-7741', dr: 120000, cr: null, bal: 4890 },
  { r: 34, date: '14 Jul', desc: 'BEFTN CR STEADFAST COURIER LTD', ref: 'SF-COD-0714', dr: null, cr: 9870, bal: 14760 },
  { r: 35, date: '15 Jul', desc: 'MFI DISB SHAPLA MFI LOAN A/C 22-0193', ref: 'MFI-DSB-0193', dr: null, cr: 60000, bal: 74760 },
  { r: 36, date: '15 Jul', desc: 'CHQ 0048213 NAZ TEXTILES', ref: 'CHQ-0048213', dr: 45000, cr: null, bal: 29760 },
  { r: 37, date: '16 Jul', desc: 'TRF FROM bKash 017XXXXX482 (OWN)', ref: 'BK-B2B-3310', dr: null, cr: 120000, bal: 149760 },
  { r: 38, date: '16 Jul', desc: 'TRF TO SUPPLIER TANGAIL TANT GHAR', ref: 'NPSB-55207', dr: 85000, cr: null, bal: 64760 },
  { r: 39, date: '17 Jul', desc: 'ATM WDL MIRPUR-10', ref: 'ATM-10-2231', dr: 10000, cr: null, bal: 54760 },
  { r: 40, date: '18 Jul', desc: 'CARD PURCHASE FACEBK ADS', ref: 'VISA-8812', dr: 18550, cr: null, bal: 36210 },
  { r: 41, date: '19 Jul', desc: 'CASH DEPOSIT MIRPUR BR', ref: 'CSH-DEP-4410', dr: null, cr: 12000, bal: 98210, expected: 48210 },
  { r: 42, date: '20 Jul', desc: 'BEFTN CR STEADFAST COURIER LTD', ref: 'SF-COD-0720', dr: null, cr: 14320, bal: 112530 },
  { r: 43, date: '21 Jul', desc: 'TRF FROM bKash 017XXXXX482 (SWEEP)', ref: 'BK-B2B-3388', dr: null, cr: 25000, bal: 137530 },
  { r: 44, date: '22 Jul', desc: 'UTILITY DESCO ELECTRICITY', ref: 'DESCO-0722', dr: 2140, cr: null, bal: 135390 },
];

export const bkashRows = [
  { r: 17, date: '14 Jul 10:42', desc: 'Payment received · customer 018XXXXX219', amt: 3200, dir: 'in' },
  { r: 18, date: '14 Jul 15:22', desc: `Add Money from bank · ${BANK} ****4417`, amt: 120000, dir: 'in' },
  { r: 19, date: '14 Jul 18:05', desc: 'Payment received · customer 017XXXXX904', amt: 2850, dir: 'in' },
  { r: 24, date: '16 Jul 11:05', desc: `Transfer to bank · ${BANK} ****4417`, amt: 120000, dir: 'out' },
];

export const pdfMeta = [
  { k: 'Created by', v: `${BANK} e-Statement system`, ok: true },
  { k: 'Created', v: '01 Nov 2026, 09:14', ok: true },
  { k: 'Last modified', v: '03 Nov 2026, 22:47 (2 days after issue)', ok: false },
  { k: 'Saved with', v: 'Third-party PDF editing software', ok: false },
];

// ----- Loan sizing ---------------------------------------------------------
export const sizing = {
  rate: 0.14, // 14% p.a., monthly instalments
  tenure: 24, // months
  netMargin: 0.33, // net monthly cash flow = 33% of verified inflow (assumption)
  dsrCap: 0.35, // instalment <= 35% of net monthly cash flow
  defaultStress: 0.2, // 20% sales drop
  weakestInflow: 150000,
  requested: 500000,
  recommended: 280000,
  bbCap: 500000, // Bangladesh Bank cap for f-commerce seller loans
  roundTo: 10000,
};

export function sizeAt(stress) {
  const s = sizing;
  const stressedInflow = s.weakestInflow * (1 - stress);
  const netCash = stressedInflow * s.netMargin;
  const safeEmi = netCash * s.dsrCap;
  const rawMax = principalFromEmi(safeEmi, s.rate, s.tenure);
  const maxLoan = Math.min(Math.floor(rawMax / s.roundTo) * s.roundTo, s.bbCap);
  return { stressedInflow, netCash, safeEmi, rawMax, maxLoan };
}

export const EMI_RECOMMENDED = emi(sizing.recommended, sizing.rate, sizing.tenure); // 13,443.61
export const EMI_REQUESTED = emi(sizing.requested, sizing.rate, sizing.tenure); // 24,006.44
export const AT_DEFAULT = sizeAt(sizing.defaultStress); // safe EMI 13,860; max loan 2,80,000

// ----- Audit log -----------------------------------------------------------
export const baseAudit = [
  { t: '02 Dec 2026, 10:02', who: 'Tanvir Hasan', what: 'Requested documents from borrower by SMS link (bank statement, bKash statement, courier payouts, trade licence).' },
  { t: '02 Dec 2026, 10:29', who: 'Rina Akter (borrower)', what: 'Gave consent on the Bangla consent screen: purpose = this loan application only, retention 90 days.' },
  { t: '02 Dec 2026, 10:31', who: 'Rina Akter (borrower)', what: 'Uploaded 4 files. bKash PDF unlocked with borrower-provided password.' },
  { t: '02 Dec 2026, 10:33', who: 'System', what: `Extracted ${TOTAL_TX} transactions with page/row sources. Raised 3 flags.` },
  { t: '02 Dec 2026, 10:41', who: 'Tanvir Hasan', what: 'Flag 3 (MFI loan Tk 60,000) confirmed: excluded from income.' },
  { t: '02 Dec 2026, 10:44', who: 'Tanvir Hasan', what: 'Override: manually matched Steadfast payout of Tk 8,400 (17 Aug) to bKash deposit on 18 Aug. Reason: borrower showed the Steadfast app payout record; same amount, next day. Verified income unchanged.', override: true },
  { t: '02 Dec 2026, 10:47', who: 'Tanvir Hasan', what: 'Kept stress scenario at 20% sales drop. Reason: saree demand falls sharply after Eid.', override: true },
  { t: '02 Dec 2026, 10:52', who: 'System', what: 'Credit memo draft v1 generated. Every number linked to its source line.' },
];

// Stress level above which the recommended Tk 2,80,000 stops passing (≈ 22.4%).
export const STRESS_BREAKPOINT =
  1 - EMI_RECOMMENDED / (sizing.weakestInflow * sizing.netMargin * sizing.dsrCap);

// ----- Guided demo ---------------------------------------------------------
// One plain-English headline per screen: what that screen proves.
export const demoSteps = [
  {
    path: '/request',
    label: 'Request',
    title: 'Request documents',
    headline: 'Rina shares her files from her phone, with consent in Bangla.',
    hint: 'Click “Request documents”, then tap the SMS link on the phone and press “আমি সম্মত (I agree)”. The four files arrive one by one.',
  },
  {
    path: '/intake',
    label: 'Intake',
    title: 'File intake',
    headline: '612 transactions read in seconds, each linked to its page and row.',
    hint: 'Nirikkhon reads the bank, bKash and courier files and keeps a source link for every row. Three things need the officer’s attention.',
  },
  {
    path: '/evidence',
    label: 'Evidence',
    title: 'Evidence',
    headline: 'This statement was edited, and two more things inflate income.',
    hint: 'Pick a flag. The exact rows light up on the statement, with the maths shown. Flag 1 is the big one: Tk 50,000 appears out of nowhere.',
  },
  {
    path: '/cashflow',
    label: 'Cash flow',
    title: 'Cash flow',
    headline: 'Real income is Tk 2.1 lakh a month, not Tk 4.9 lakh.',
    hint: 'Each step down removes money that is not sales: the same money going in circles, a loan, the edited balance. Click a step to see its evidence.',
  },
  {
    path: '/sizing',
    label: 'Loan size',
    title: 'Loan sizing',
    headline: 'Tk 2,80,000 is safe to lend. Tk 5,00,000 is not.',
    hint: 'Drag the slider to test a worse sales drop. The recommendation holds up to about a 22.4% drop; the request fails even with no drop at all.',
  },
  {
    path: '/memo',
    label: 'Memo',
    title: 'Credit memo',
    headline: 'A draft memo where every number links to its proof.',
    hint: 'Click any number chip to jump to its source. Press “Replay” to re-run everything from the raw files: same result, 0 differences.',
  },
];

// Plain-language explanations for words a judge may not know.
export const glossary = {
  'round-tripping': 'Moving the same money out of an account and back again (here: bank → own bKash → bank) so it looks like extra sales.',
  bKash: 'Bangladesh’s largest mobile wallet. Many small sellers are paid by customers through bKash.',
  COD: 'Cash on delivery. The courier collects cash from the buyer and pays it to the seller later, as a “payout”.',
  MFI: 'Microfinance institution: a lender of small loans. Money from an MFI is borrowed, not earned.',
  EMI: 'Equated monthly instalment: the fixed amount the borrower repays every month.',
  'f-commerce': 'Selling through Facebook pages and groups, very common for small businesses in Bangladesh.',
  stress: 'A “what if” test: how much the loan can be if sales fall by this much in the weakest month.',
  'net cash flow': 'Money left each month after buying stock, courier fees, ads and existing loan instalments. Assumed to be 33% of verified inflow.',
};

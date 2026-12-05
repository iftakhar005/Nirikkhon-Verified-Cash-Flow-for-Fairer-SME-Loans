# Nirikkhon (নিরীক্ষণ)

**Verified cash flow for fairer SME loans.**

*Nirikkhon* is Bangla for "careful inspection". It is a B2B tool for SME credit officers at Bangladeshi banks and NBFIs. The officer uploads a small business borrower's bank statement, bKash statement and courier cash-on-delivery (COD) payout sheet. Nirikkhon rebuilds the business's real monthly income, flags anything suspicious with a link to the exact source line, and recommends a loan size the borrower can safely repay. **The officer always makes the decision.**

> **Round 1 status:** static clickable mockup, synthetic data, no backend/AI code (per competition rules).
> Built for **Aethermind 2026** (BRAC University Computer Club), Round 1.

---

## The problem

- **SME credit is under-served.** CMSME loans were **15.87%** of total bank lending in Q1 2026, well below Bangladesh Bank's **25.5%** target (*The Business Standard*, TBS).
- **Small files cost too much to assess.** Assessing a small loan costs a bank about **Tk 10,000–12,000 per file** (verbal estimates by industry figures). For a Tk 3–5 lakh loan, that cost makes many files not worth the effort.
- **Income is real but scattered.** F-commerce sellers get paid through bKash and courier COD payouts (Steadfast, Pathao). Officers reconcile PDFs and spreadsheets by hand, which takes days.
- **Statements are easy to game.** Edited PDFs, money cycled between the owner's own bank and bKash accounts ("round-tripping"), and loan inflows counted as sales all make a business look bigger than it is. Some good borrowers are then refused, and some are lent more than they can repay.

## The solution

For each loan file, Nirikkhon:

1. **Reads** every transaction from the bank statement, bKash statement and courier payout sheet, keeping a page/row source link for each one.
2. **Checks** for edited statements: running-balance breaks, PDF metadata (re-saved by editing software), duplicate rows.
3. **Untangles** round-tripping between the owner's own accounts, and removes loan inflows (e.g. from MFIs) from income.
4. **Rebuilds** real monthly business income and matches courier payouts to deposits.
5. **Sizes** a safe loan on the weakest month under a stress test (e.g. a 20% sales drop), within Bangladesh Bank's Tk 5 lakh cap for f-commerce sellers.
6. **Drafts** a credit memo (English or Bangla) where every number links to its source line, with an audit log and a replay check.

Nirikkhon is decision support only. It never approves or rejects a loan.

## The demo (synthetic data)

The mockup follows one synthetic file end to end:

- **Borrower:** Rina Akter, *Rina's Saree Ghor*, a Facebook saree seller in Mirpur, Dhaka. Requests **Tk 5,00,000** working capital before Eid.
- **Officer:** Tanvir Hasan, SME Relationship Officer, [Bank name] — Mirpur Branch.
- **Files:** bank statement (9 pages, 6 months), bKash statement (password-protected PDF, unlocked), Steadfast COD payout export, trade licence. **612** transactions extracted.
- **Flags:**
  1. Balance continuity broken on page 4, row 41: expected Tk 48,210, statement shows Tk 98,210. A Tk 50,000 deposit appears inserted, and the PDF was re-saved by editing software.
  2. Round-tripping: the same Tk 1,20,000 moved bank → own bKash → bank within 2–3 days, 4 times.
  3. Loan inflow: Tk 60,000 from an MFI in month 3.
- **Income:** claimed Tk 4.9 lakh/month (raw sum of all inflows) vs **verified Tk 2.1 lakh/month**. Best month Tk 3.4 lakh (Eid), weakest Tk 1.5 lakh. 94% of courier payouts matched to deposits.
- **Loan sizing:** 14% p.a., 24 monthly instalments, EMI from the standard annuity formula.
  - Rule: *instalment ≤ 35% of net monthly cash flow in the weakest month after a stress drop*. Net cash flow is assumed to be 33% of verified inflow.
  - At 20% stress: 1,50,000 × 0.8 × 0.33 × 0.35 = **Tk 13,860** safe instalment → max loan Tk 2,88,672 → rounded down to **Tk 2,80,000**.
  - Recommended **Tk 2,80,000 over 24 months: EMI Tk 13,443.61 (≈ Tk 13,444)**. Passes.
  - Requested Tk 5,00,000 over 24 months: EMI Tk 24,006.44 (≈ Tk 24,006). Fails in the weakest month.
  - The recommendation stops passing above a 22.4% sales drop (1 − 13,443.61 / 17,325).

All people, businesses, account numbers and amounts in this repo are invented.

## How to demo (about 2 minutes)

Best at 1440×900 or 1920×1080. Every demo step has a 6-step progress bar at the top and a fixed **Back / Next** bar at the bottom. The **← →** keys also move between steps.

1. **Intro** (`/#/`, ~15 s): the whole case on one card: asks Tk 5,00,000, statements seem to show Tk 4.9 lakh, verified Tk 2.1 lakh, 3 flags, safe to lend Tk 2,80,000. Click **Start guided demo** (this also resets the demo).
2. **Request** (~20 s): **Request documents** → tap the SMS link on the phone → **আমি সম্মত (I agree)**. The four files arrive one by one. **Next**.
3. **Intake** (~10 s): about 4 seconds of simulated processing (**Skip animation** if short on time): 612 transactions, 3 flags. **Next**.
4. **Evidence** (~25 s): point at the balance check: **36,210 + 12,000 = 48,210 ≠ 98,210**. Click **Flag 2** (the rows light up and the bKash page appears), then **Flag 3**. Optionally press **Ask borrower for original** on flag 1.
5. **Cash flow** (~15 s): **Tk 4.9 lakh** is struck through and counts down to **Tk 2.1 lakh**; the waterfall shows what was removed.
6. **Loan size** (~15 s): Tk 5 lakh **Fails**, Tk 2.8 lakh **Passes**. Drag the slider to 23%: the recommendation fails; at 22% it passes.
7. **Memo** (~20 s): switch to **বাংলা** or click a number chip to jump to its source; press **Replay** (**0 differences**); then record an **Officer decision** and show it in the audit log. **Finish demo** returns to the intro.

To start over at any time: **Reset demo** in the top bar.

## Screens and routes

Hash-based routing, so no server rewrites are needed.

| # | Screen | Route |
|---|--------|-------|
| – | Intro (home) | `/#/` |
| – | Officer queue | `/#/queue` |
| 1 | Request documents / borrower consent (Bangla) | `/#/request` |
| 2 | File intake | `/#/intake` |
| 3 | Evidence (statement page + flags) | `/#/evidence` (`?flag=1`, `2`, `3`) |
| 4 | Cash flow (claimed → verified waterfall; detail on demand) | `/#/cashflow` |
| 5 | Loan sizing (stress slider) | `/#/sizing` |
| 6 | Credit memo (English/Bangla, replay, officer decision, audit log) | `/#/memo` |
| – | About | `/#/about` |

## Changes

### Redesign

- **New intro page** that tells the whole story before the demo starts.
- **Simpler layout:** the sidebar is replaced by one top bar; Back / Next stay fixed at the bottom; arrow keys move between steps.
- **Less text:** one large headline and one "Try it" line per step (replacing the dismissible hint boxes).
- **Loan sizing:** two large cards, Requested (Fails) and Recommended (Passes), each with its own bar against the safe limit.
- **Cash flow:** hero and waterfall first; reasons, monthly figures and money flow open on demand.
- **New: officer decision** on the memo (approve, different amount with a live instalment check, hold, decline). Kept in the browser and written to the audit log.
- **New: case summary strip** and **Print memo** on the memo screen.
- **Removed:** the queue's headline statistics and repeated demo banner. About now separates what is in the prototype from what is planned.

### Earlier polish pass

- **Guided demo** with a 6-step progress bar and a global reset.
- **Evidence:** picking a flag scrolls to and flashes the exact rows; flag 1 shows the balance check as an equation.
- **Intake:** short simulated processing with a Skip button, then links to each flag.
- **Empty state:** the 0-flag sample file in the queue opens a "No flags" panel.
- **Consistency:** one set of design tokens, short transitions that respect `prefers-reduced-motion`, phone layout, readable contrast, visible focus rings and labelled controls.
- **Fix:** courier sales rows in the intake sample table no longer link to the balance-break flag.
- No new dependencies.

## Planned architecture (build phase, Dec 11–20)

None of this is in the Round 1 repo. It is the plan for the build phase.

```
PDFs / XLSX ──► 1. Vision-LLM extraction with provenance (page, row, bounding box per transaction)
            ──► 2. Deterministic checks: balance continuity, PDF metadata, duplicates
            ──► 3. Transaction graph + anomaly scoring with SHAP reasons (round trips, own transfers, loan inflows)
            ──► 4. OR-Tools loan-sizing optimiser (stress scenarios, DSR rule, regulatory cap)
            ──► 5. Source-linked memo (English/Bangla), every number tied to a transaction ID
            ──► 6. Replay verification: re-run from raw files, diff against the saved result
```

- **Planned stack:** FastAPI (Python), Postgres, React.
- Steps 2, 4 and 6 are deterministic, so the same files always give the same answer. The model is used only where it has to be (reading messy documents, scoring patterns), and every output links back to a source line the officer can check.

## Data plan

- Synthetic bank, bKash and courier statements generated **in the real formats** (layouts, column names, password-protected PDFs), with planted edits, round trips and loan inflows for testing.
- **No real customer data** is used in development or in the demo.

## Privacy

- **Consent per file:** the borrower sees a plain Bangla consent screen listing which bank is asking, what will be analysed, the purpose and the retention period.
- **Purpose limitation:** files are used only to assess the loan application they were shared for.
- **Retention:** files deleted 90 days after the decision (default; configurable per bank policy).
- Designed to follow Bangladesh's **Personal Data Protection Ordinance (PDPO) 2025**.

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve the production build
```

## Deploy to Vercel

1. Push this repo to your GitHub account.
2. In Vercel: **Add New → Project → Import** the repo.
3. Framework preset: **Vite**.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy. No environment variables or rewrites are needed (hash routing).

## Sustainable Development Goals

- **SDG 9.3:** increase access of small-scale enterprises to financial services, including affordable credit. Indicator **9.3.2**: proportion of small-scale industries with a loan or line of credit.
- **SDG 8.3:** support the growth of micro, small and medium-sized enterprises, including through access to financial services.

## Team

- [Member 1]
- [Member 2]

## AI tools used

- **Claude (Anthropic):** research, pitch deck drafting, and generating the code for this mockup.
- [add any other tools you use]

**Planned AI components for the build phase** (not in this repo):

- Vision-LLM document extraction with page/row provenance.
- Anomaly scoring on the transaction graph, with SHAP-based reasons shown in plain language.
- LLM drafting of the English/Bangla credit memo from structured, source-linked facts (numbers are filled from computed values, not generated).

All AI outputs are decision support. The credit officer makes the final decision.

## License

[MIT](LICENSE) © 2026 [Team name]

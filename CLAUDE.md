# Nirikkhon — project rules for AI coding agents

## What this is
Nirikkhon (নিরীক্ষণ, "careful inspection"): verified cash flow for fairer SME loans. A B2B tool for SME credit officers at Bangladeshi banks and NBFIs.
- The officer uploads a borrower's bank, bKash and courier COD statements.
- Nirikkhon:
  - extracts the transactions with source links;
  - catches edited statements (balance breaks);
  - finds round-tripping between the owner's own accounts;
  - excludes loan inflows;
  - rebuilds real income;
  - recommends a stress-tested safe loan;
  - drafts a source-linked credit memo.
- **The officer always makes the final decision.**
- Competition: Aethermind 2026 (BRAC University Computer Club). Fintech track, SDG 9.3.

## Current phase: static prototype (until Dec 11, 12 PM)
- NO backend, database, API/network calls or AI/ML code. Frontend only, with synthetic data from the single data file.
- Simple frontend arithmetic (e.g. the loan slider) is allowed.
- Keep the "Demo · synthetic data" label and the disclaimer "Decision support only. The credit officer makes the final decision." visible.
- No fake partner logos, testimonials or claims of real bank usage.

## Stack and conventions
- Vite + React (JavaScript), plain CSS with shared design tokens, hash routing. Deployed on Vercel.
- Fonts: [the fonts currently used] + Noto Sans Bengali for Bangla.
- Colours:
  - brand teal #0E6E62, dark #0B2B30, mint #8FD8C6;
  - amber #E3A019 for flags (dark text on it);
  - never use colour alone to carry meaning.
- Keep dependencies minimal; justify any new one in the README.
- Must look perfect at 1440×900 and 1920×1080.
- Accessibility: contrast ≥ 4.5:1, visible focus, keyboard access.

## Fixed demo story — these numbers also appear in the pitch deck; never change them
- **Borrower:** Rina Akter, "Rina's Saree Ghor", Facebook saree seller, Mirpur. Requests Tk 5,00,000.
- **Officer:** Tanvir Hasan, [Bank name], Mirpur Branch.
- **Statements:** May–Oct 2026; 612 transactions.
- **Flag 1:** page 4, row 41 (19 Jul, cash deposit Tk 12,000). Expected balance Tk 48,210, shown Tk 98,210, so Tk 50,000 was inserted. The PDF was also re-saved by editing software.
- **Flag 2:** round-tripping, Tk 1,20,000 bank → own bKash → bank, 4 times.
- **Flag 3:** a Tk 60,000 MFI loan in month 3 (a loan, not income).
- **Income:** claimed Tk 4.9 lakh/month vs verified Tk 2.1 lakh/month. Best month Tk 3.4 lakh (May), weakest Tk 1.5 lakh (Jun). Courier match 94% (49/52).
- **Loan:**
  - terms: 14% p.a., 24 months;
  - recommended Tk 2,80,000, EMI Tk 13,444;
  - the requested Tk 5,00,000 needs EMI Tk 24,006, which fails;
  - rule: EMI ≤ 35% of net monthly cash flow (net = 33% of verified inflow) in the weakest month after a stress drop;
  - at 20% stress the safe EMI is Tk 13,860;
  - the recommendation fails above about 22.4% stress.

## Before finishing any task
1. `npm run build` passes with no errors.
2. Click through every route; no console errors.
3. Every number above is still consistent everywhere.
4. Grep: no fetch/axios/API or AI code in this phase.
5. Make small, clear commits. Do NOT push; the team pushes from their own GitHub accounts.

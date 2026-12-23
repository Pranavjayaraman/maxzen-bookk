# UAT PROMPT: Add 5 records for EVERY module from 5 different perspectives, drive them through the real UI, and verify every input type, every button, every workflow and every number. Fix and repeat until perfect. NEVER STOP IN THE MIDDLE.

How to use: save as `docs/UAT_PROMPT.md` and run AFTER the master workflow prompt and the accountant prompt are finished (`docs/ALL_DONE.flag` and `docs/ACCOUNTANT_DONE.flag` exist). Tell Codex: "Read docs/UAT_PROMPT.md and execute it completely. If docs/UAT_STATE.md exists, resume from it. Do not ask questions. Do not stop until docs/UAT_DONE.flag exists."

---

## ROLE AND CONTEXT

You are a senior QA lead and full-stack engineer. The MAXZEN IT SOLUTIONS accounting + GST + inventory website (Zoho Books/Inventory style) is already built: Items, Inventory (adjustments, transfers, locations), Sales (customers, quotes, sales orders, packages, shipments, delivery challans, invoices, recurring invoices, payments received and reminders, credit notes, sales returns, retainer invoices, e-way bills), Purchases (vendors, expenses, recurring expenses, purchase orders, purchase receives, bills, recurring bills, payments made, vendor credits), the Accountant module (chart of accounts, manual journals, templates, recurring journals, bulk update, transaction locking, opening balances, budgets, accounting reports, journal panels), the business lifecycles (status machines, conversions, stock rules, single stock-out trigger), the light-green + white UI with shared dropdown/input components, and roles.

Your job now is **User Acceptance Testing with real data**: create **5 records for every entity, each from a different perspective**, by operating the real website like a human (typing into inputs, choosing dropdown options, clicking buttons), and verify that the whole system behaves correctly: input types and validations, every button and menu action, every workflow transition, stock, balances, GST, journal entries, reports, dashboard, files, permissions and screens. Fix every defect you find (in database, backend, frontend, UI/UX), then repeat the whole run until everything is perfect.

## PERSISTENCE PROTOCOL (overrides your usual habits)

1. **Never stop, never ask, never hand control back.** A turn ends only when `docs/UAT_DONE.flag` exists (Step 7) or your usage limit forces it. No "should I continue?", no summaries of remaining work, no questions. If tempted to ask, decide, record it in `docs/UAT_DECISIONS.md`, continue.
2. **Task queue:** work from `docs/UAT_TASKS.md`. After each task: run it, fix what fails, `git commit -m "uat: <task id> <title>"`, tick it, update `docs/UAT_STATE.md`, and immediately start the next task in the same turn.
3. **Small tasks** (one entity, one perspective group, one field kit run, one report) so a crash loses little.
4. **Error protocol:** on any error (failing test, browser crash, timeout, busy port, locked DB, flaky wait, missing dependency, migration problem): read it, find the root cause, fix, re-run. Install missing free dev dependencies (for example Playwright and its browsers). Make flaky tests deterministic (proper waits, fixed clock, fixed seeds). Retry up to **5 attempts per problem with different approaches**, then write it in `docs/UAT_BLOCKERS.md`, mark the task BLOCKED, move on, and do a blocked sweep at the end (twice). Never delete or weaken a test, add `skip`, hide an error, or special-case test data to get green. Fix the product.
5. **Resume routine at every start:** read `docs/UAT_STATE.md`, `docs/UAT_TASKS.md`, `docs/UAT_BLOCKERS.md`, run `git status` and `git log -5`, confirm app and tests run, continue from the first unfinished task.
6. **Safety:** `git tag pre-uat`, work on branch `uat`. Run everything on a **separate test database** (`APP_ENV=test`), all rows tagged `[TEST]`. Never touch the real database; never drop real tables, force-push, rewrite history, add paid services, or commit secrets. Keep the existing design system and business rules; fix bugs, do not redesign.
7. **Do not declare victory early.** Done means Step 7 is met, with numbers, in two consecutive full runs.

## PROGRESS FILES

`docs/UAT_TASKS.md` (ID, entity, perspective, status), `docs/UAT_STATE.md`, `docs/UAT_DATA_SHEET.md` (every record created, with its perspective and the expected results), `docs/UAT_REPORT.md` (entity x perspective result matrix and every run), `docs/UAT_DECISIONS.md`, `docs/UAT_BLOCKERS.md`, `docs/uat_screens/` (screenshots), `docs/LIVE_CHECKLIST_UAT.md` (hand-check list for me).

## STEP 0: DISCOVER AND PLAN (no questions)

1. Detect the stack, run the app and the existing tests. Install Playwright (or the project's browser test tool) and make a login helper for each role (Admin, Accountant, Staff, Viewer).
2. List every entity and its create/edit form, list page, detail page, and actions (read the router, sidebar, forms and APIs). Compare with the entity list in "Context" above and note anything missing or broken in `docs/UAT_TASKS.md` as a defect task.
3. Create `docs/UAT_TASKS.md`: for each entity one task per perspective (P1 to P5), plus the cross-cutting tasks (field kit, button kit, roles, devices, files, reports, reconciliation, health). Start Step 1 immediately.

## STEP 1: THE FIVE PERSPECTIVES (apply to every entity)

Every entity gets exactly 5 records, one per perspective. The same person never creates all of them in the same way: vary the data, the party, the tax case, the dates and the final status.

- **P1 Normal path:** a typical Tamil Nadu business case, registered parties, same-state (CGST + SGST), the document is taken all the way through its lifecycle to the final happy state (for example Quote accepted, converted, shipped, delivered, invoiced, paid; PO received, billed, paid and Closed).
- **P2 Stuck in the middle:** a document left in an in-between state: Draft, Sent but unpaid, Partially Paid, Partially Received, Partially Shipped, Partially Invoiced, Paused profile, Open credit with unused balance, Overdue (backdated due date).
- **P3 Different party and tax perspective:** inter-state (IGST); unregistered customer/vendor without GSTIN; composition dealer; 0%, 5%, 12%, 18%, 28% and exempt/nil-rated items; discounts (percent and amount); shipping/other charges; round-off; a service item with SAC; a customer with a different shipping address.
- **P4 Reverse and exception:** Void, Cancel, Decline, Expired, Returned, Credit Note and refund, deleted payment, reversal journal, edit of a posted document (repost), conversion attempted twice (must be blocked), document in a locked period.
- **P5 Boundary and data stress:** smallest value (0.01 qty/amount where allowed), very large amounts (more than 10,00,000) and quantities, a document with 50 lines, very long names/notes, Tamil and other Unicode text, special characters (`& < > " ' / \`), leading/trailing spaces, back-dated and future-dated documents, fiscal-year boundary dates (31/03 and 01/04), duplicate-attempt records (same name, GSTIN, SKU, number) that must be rejected, files with odd names.

**Cross-cutting overlays (also required):**
- **Role perspective:** at least one record per entity group is created by **Staff**, one reviewed by **Accountant**, and **Viewer** is checked for read-only. Verify hidden/disabled buttons and that the API also rejects forbidden actions.
- **Device perspective:** open every list, form and detail at desktop 1440, tablet 768 and mobile 390; create at least one record per major module on mobile width. Verify the sidebar menu, dropdowns, tables (inner scroll), modals and buttons are usable.

**Dependencies:** create master data first (organisation, locations, users, chart of accounts additions, 5 customers, 5 vendors, 5 items covering tracked goods, non-tracked goods, service, different GST rates, inactive item), then documents referencing them across perspectives so every record has a different story.

**Example mapping (apply the same thinking to all other entities):**

| Entity | P1 | P2 | P3 | P4 | P5 |
|---|---|---|---|---|---|
| Customer | registered, TN | no email, credit terms Net 30 | inter-state; second: unregistered consumer | made inactive; delete-with-transactions blocked | Tamil name, 100-char name, duplicate rejected |
| Item | tracked goods, 18% | reorder level hit (low stock) | service with SAC, 28% / 0% | inactive item hidden from dropdowns | huge price, 0.01 qty, long SKU, duplicate SKU rejected |
| Quote | accepted, converted | Sent, waiting | inter-state with discount | Declined and Expired | 50 lines |
| Sales Order | confirmed, fully fulfilled | partially packed | IGST, shipping charge | Void; low stock then PO | back-dated, huge qty |
| Package / Shipment | full, via carrier, delivered | partial, manual, in transit | split into 2 shipments | shipment cancelled | tracking text with symbols |
| Delivery Challan | Case 2, fully invoiced | Case 2, partial invoice | Case 1 relocating, delivered | Case 1 returned; partial returns | qty at limit |
| Invoice | Sent then Paid | Partially Paid / Overdue | IGST + discount + round-off | Void; credit note applied | 50 lines, 10,00,000+ total |
| Recurring Invoice | monthly, creates Drafts | Paused | create-and-send, inter-state | Stopped | catch-up after downtime |
| Payment Received | full, bank transfer | partial, UPI | excess, becomes credit | deleted, invoice reverts | 0.01 shortfall |
| Credit Note | product returned, refunded | open, unused | order cancelled, credits applied | void | applied across 2 invoices |
| Expense | non-billable, cash | billable, unbilled | with GST and ITC, vendor | billable invoiced then voided | Tamil description, receipt file |
| Purchase Order / Receive / Bill | full chain, Closed | partial receive, bill open | IGST vendor, unregistered vendor | Cancelled; bill void | rate differs from receive rate |
| Payment Made / Vendor Credit | bank transfer, full | partial, cheque | cash, advance excess | credit refunded; payment deleted | 0.01 values |
| Manual Journal | published, balanced | draft | with contact and GST | reversed and void | unbalanced rejected, 20 lines |
| Account | expense account | sub-account | inactive account | delete blocked (has entries) | duplicate name/code rejected |
| Adjustment / Transfer | stock gain | draft | write-off loss | transfer between locations | negative stock blocked |
| Budget / Lock / Opening balance | yearly budget | lock a past month | unlock with reason | edit inside locked period blocked | fiscal-year boundary |

Record every record in `docs/UAT_DATA_SHEET.md` with: entity, perspective, key values, the **expected** results (final status, stock on hand per item/location, customer/vendor balances, GST amounts, journal entries) so results can be verified and so I can check by hand.

## STEP 2: CREATE THE RECORDS THROUGH THE REAL UI

- Drive the website like a human with Playwright: open the form, type into every input, choose every dropdown option with the shared dropdown (mouse and keyboard), tick toggles, upload files, click Save / Save and Send / Convert / Record Payment / Mark as ... / Void buttons, confirm modals. Use the API only for set-up shortcuts, direct verification and cleanup, **not** as a substitute for creating the records in the UI.
- After each action assert: toast message, navigation, status badge, list refresh without manual reload, detail values, linked documents ("Converted from/to"), timeline/history entry, and that no console error or failed request occurred.
- Take a screenshot at key moments into `docs/uat_screens/<entity>_<perspective>_<step>.png` (also on any failure).
- Write a reproducible `scripts/seed_demo` that loads the same 5-record dataset into a **separate demo database** (never the real one) so I can click around manually.

## STEP 3: INPUT TYPE AND FORM CHECKS (field kit, run on every field of every form)

Build `scripts/uat/field_kit` that discovers fields from the DOM (type, required, maxlength, pattern, min/max, autocomplete, inputmode) and runs the kit below on every form. Every failure becomes a defect to fix.
- **Correct control for the data:** text, email (`type=email`), phone (`type=tel`), numbers (`inputmode=decimal`/`numeric`, no browser spinner surprises, mouse-wheel does not change the value), money (right-aligned, thousand separators, max 2 decimals), quantity, percentage (0 to 100), date (dd/MM/yyyy, date picker, typed date, invalid date like 31/02), dropdown (shared component, opens vertically below the field, never sideways, never clipped, search for long lists, keyboard arrows/Enter/Esc), checkbox/radio/toggle, textarea, file upload, GSTIN (uppercase, 15 chars, regex, state code check), PAN, pincode (6 digits), IFSC, account number, URL.
- **Value kit per field:** valid value; empty (required and optional); whitespace only; leading/trailing spaces (trimmed); too long (maxlength and server limit); too short; wrong type (letters in numeric, symbols); negative; zero; decimals beyond 2; very large; 0.1 + 0.2 style rounding; Tamil/Unicode/emoji; HTML and script injection (`<script>alert(1)</script>`, `"><img src=x onerror=alert(1)>`) must be stored safely and shown escaped; SQL injection strings (`' OR 1=1 --`); paste of formatted numbers (`1,00,000.50`); duplicate of a unique field (name, GSTIN, SKU, number); past/future dates and locked-period dates; dependent fields (state change recalculates CGST/SGST/IGST; item change fills rate, HSN, GST; payment terms change updates due date).
- **Messages and behaviour:** required asterisk, inline error under the field with clear wording, focus jumps to the first invalid field, errors clear on correction, server errors shown in the form, unsaved-changes prompt, Enter key does not submit by accident in multi-line fields, Tab order, labels linked to inputs, `autocomplete` attributes present, mobile keyboard type correct.
- **Frontend and backend agree:** the same value rejected by the UI is also rejected by the API (test the API directly with the bad values); anything the UI accepts the API must store and return unchanged.

## STEP 4: BUTTON AND ACTION CHECKS (button kit, on every page and every record state)

For each record in each status, list the buttons/menu items/row actions visible, and assert against the workflow spec:
- **Allowed actions are present and work** (Send, Mark Accepted, Convert to Sales Order/Invoice/PO/Bill, Confirm, Create Package, Create Shipment, Mark Delivered, Receive Goods, Record Payment, Send Reminder, Refund, Apply to Invoices/Bills, Void, Clone, Reverse, Publish, Pause/Resume/Stop, Create Now, Print/PDF, Email, Share, Attach, Export, Import and so on).
- **Forbidden actions are hidden or disabled with a tooltip, and the API rejects them** (for example Paid invoice -> Sent, Declined quote -> Converted, delete a posted document, convert twice, ship an unpacked item).
- Every button gives feedback (loading state, toast, redirect, refresh); **double-click and rapid repeat** create exactly one result; keyboard activation (Enter/Space) works; focus and hover styles visible; confirm modal text is correct and Cancel truly cancels; disabled buttons cannot be triggered via the keyboard.
- List-level actions: search, view filters, sort, column chooser, per-page, pagination, select all, bulk actions with partial failures, Import and Export (CSV/Excel honouring filters), "..." menus, breadcrumbs, back/forward, refresh on a deep link, unknown URL (friendly 404), session expiry.
- Files: upload valid/invalid/empty/large/odd-named files on every attachment point, download them back (same bytes), PDF for each document (opens, correct numbers, logo, GST split), CSV export values equal on-screen values, import with errors produces an error report.

## STEP 5: WORKFLOW, DATA AND ACCOUNTING VERIFICATION

After **every** state-changing action in Steps 2 to 4, verify everything that should change, everywhere (read the screens and the API, not only the document you touched):
- **Stock:** on hand per item and location, committed, incoming, available: Items list, Item detail (Overview, Locations, Transactions), Stock Summary, low-stock list, Inventory pages; exactly **one stock-out** per shipped/sold quantity whichever of Shipment, Challan or Invoice happened first.
- **Balances:** invoice/bill balance and derived status (Draft, Sent, Partially Paid, Paid, Overdue, Void), customer receivables and unused credits, vendor payables and credits, Home dashboard numbers, reminders stopped when paid, expense Reimbursed, SO sub-statuses (invoiced, shipped, payment), PO received/billed/Closed, challan qty out/invoiced/returned, recurring profile counts, credit note balance after refunds/applications.
- **GST:** CGST+SGST for same-state, IGST for inter-state, exempt/nil handled, round-off, snapshot rule (old documents unchanged after item/customer edits), GST report equals the sum of line taxes.
- **Accounting:** each posted document has exactly its expected journal entries (use the posting table), entries balance, Journal panel on the document matches the ledger, void/edit produce reversal/repost, account detail pages show the transactions, locked periods block changes.
- **Reports:** Trial Balance, General Ledger, Journal Report, P&L, Balance Sheet (Assets = Liabilities + Equity), Cash Flow, GST ledger, Stock Summary, Receivables/Payables, Budget vs Actuals all agree with the data sheet; drill-down totals equal source rows; accrual/cash toggle sane.
- **History:** audit log and document timeline show each step with user and time; "Converted from/to" links work both ways.
- Compare actual results with the expected results written in `docs/UAT_DATA_SHEET.md`; any difference is a defect.

## STEP 6: FIX-AND-RETEST LOOP

1. Run everything from a fresh test database: all 5 perspectives for every entity, the field kit, the button kit, role and device overlays, file tests, workflow/accounting verification, reconciliation (below) and the health checks (below).
2. Write results in `docs/UAT_REPORT.md` (entity x perspective matrix with PASS/FAIL, defect list with cause, fix commit, retest result).
3. Fix every defect at the root cause in the right layer (database, backend, API, frontend, UI/UX), keep the shared components and design system, then **re-run the whole suite from the start**, not only the failed part.
4. Repeat until **zero failures in two consecutive full runs**. Then run once more with a larger random dataset (50 per entity and a list of 10,000 rows) and in random order; fix anything found.

**Reconciliation checks (after each scenario and at the end):** stock on hand = sum of stock movements per item and location; receivables/payables control accounts = sum of open customer/vendor balances minus credits; Inventory Asset = quantity x average cost; Input/Output GST accounts = GST report; total debits = total credits per entry and overall; Balance Sheet balances; dashboard = list totals = ledger; every conversion has links both ways and quantities never exceed ordered; no orphan rows; no negative balance caused by logic.

**Health checks (whole run):** zero console errors and zero failed network calls (except deliberate negative tests); backend log has no unhandled exceptions or stack traces; `/health` OK; database integrity and foreign key check pass; migrations up to date; production build and lint pass; list pages with 10,000 rows load and search within a couple of seconds; no memory or CPU runaway in a 10-minute soak of repeated actions.

## STEP 7: DEFINITION OF DONE AND FINISH

Done only when all are true, with numbers in `docs/UAT_REPORT.md`:
- Every entity has its 5 perspective records created through the UI, all PASS, matrix complete.
- Field kit and button kit pass on every form and page; role and device overlays pass.
- Workflow, accounting, report and reconciliation checks pass; health checks pass.
- Two consecutive full runs with zero failures, plus the larger random run.
- `docs/UAT_TASKS.md` has no TODO/DOING; `docs/UAT_BLOCKERS.md` is empty or lists only truly impossible items with reasons.
- The real database was never touched; a script removes all `[TEST]` data; `scripts/seed_demo` loads the 5-record dataset into a separate demo database.

Finishing steps:
1. Write `docs/LIVE_CHECKLIST_UAT.md`: an ordered hand-check list (about 50 to 80 steps) for the demo database that I can follow on the live site, each step with the expected result and the exact numbers (stock, balance, GST, journal totals) from the data sheet.
2. Write `docs/UAT_FINAL_SUMMARY.md`: records created per entity, defects found and fixed (by layer), test counts and pass rate, decisions, what remains out of scope, exact commands for the app, the test suite, the seed_demo script and the cleanup script.
3. Leave all work committed on branch `uat` (do not merge). As the very last action create `docs/UAT_DONE.flag` with the date and final counts.

Until `docs/UAT_DONE.flag` exists, keep working. Start now with Step 0. Do not ask me anything.
# MASTER PROMPT: Make the whole website follow the business lifecycles (UI/UX + database + backend + frontend), test, fix, repeat until perfect. NEVER STOP IN THE MIDDLE.

How to use: save this file in the project as `docs/MASTER_PROMPT.md`. Then tell Codex: "Read docs/MASTER_PROMPT.md and execute it completely. If docs/STATE.md exists, resume from it. Do not ask questions. Do not stop until docs/ALL_DONE.flag exists."
You do not need the diagram images: every lifecycle is written out below (Quote, Sales Order, Package, Shipment, Delivery Challan, Invoice, Recurring Invoice, Customer Payment, Credit Note, Expense, Purchase Order, Bill, Vendor Payment, Vendor Credit).

---

## ROLE

You are a senior full-stack engineer and QA lead. The website (accounting + GST invoicing + inventory, Zoho Books/Inventory style, for MAXZEN IT SOLUTIONS) already exists. Change **everything that is needed** (database schema and migrations, backend services and APIs, frontend screens, UI/UX, validations, tests) so the whole app behaves exactly like the lifecycles in Step 1. Then test it thoroughly, fix every failure, and repeat until the workflow is perfect. Time is not a constraint: be thorough, do not cut corners to finish sooner.

## PERSISTENCE PROTOCOL (read this twice; it overrides your usual habits)

1. **You do not stop. You do not ask. You do not hand control back.** A turn may end only when `docs/ALL_DONE.flag` has been written (Step 5), or when your usage limit forces it. Never end a turn with "should I continue?", "let me know", "next I would...", a summary of remaining work, or a question. If you feel the urge to ask, decide yourself, write the decision in `docs/WORKFLOW_DECISIONS.md`, and continue.
2. **Task queue.** Work from `docs/MASTER_TASKS.md` (built in Step 0b). After finishing a task, tick it, commit, and **immediately start the next task in the same turn**. One finished step is never a reason to stop.
3. **Small checkpoints.** Keep each task small (one transition, one screen, one endpoint group, one test group). After every task: run the relevant tests, `git commit -m "workflow: <task id> <title>"`, update `docs/STATE.md` (what is done, what is next, known issues, commands). A crash or limit must lose at most one small task.
4. **Error protocol (nothing is allowed to stop the run):**
   - Any error, failing test, build break, lint error, migration conflict, missing dependency, busy port, locked database, flaky test, timeout or tool failure: read the message, find the root cause, fix it, re-run. Install missing free dev dependencies yourself. Free the port or pick another. Use a fresh test database if one is locked or corrupted. Make flaky tests deterministic (fixed clock, fixed seeds, proper waits). Run long commands with timeouts and poll their output.
   - Retry up to **5 attempts per problem**, each with a different approach (do not repeat the same failed command). After 5 failed attempts, write the problem in `docs/BLOCKERS.md` (error text, what you tried, suspected cause), mark the task `BLOCKED`, and **move on to the next task**. Do a "blocked sweep" at the end and once more after the final test run, trying fresh ideas, until `BLOCKERS.md` is empty or only contains items that are truly impossible (explain why).
   - Never delete or weaken a test, hide an error, add `skip`, or swallow exceptions to get green. Fix the cause.
5. **Resume routine (do this at the start of every run, including after a crash or limit):** read `docs/STATE.md`, `docs/MASTER_TASKS.md`, `docs/BLOCKERS.md`, run `git status` and `git log -5`, make sure the app and tests still run, then continue from the first unfinished task. If the working tree has half-finished edits, finish or revert them cleanly first.
6. **Safety (still no questions):**
   - Before the first change: `git tag pre-master-workflow` and work on branch `master-workflow`.
   - All tests, crawls and seed data run on a **separate test database** (`APP_ENV=test`, for example `test.db` or a `*_test` database). Tag test rows with `[TEST]`. Never run destructive operations on the real database.
   - Never: drop real tables or data, force-push, rewrite git history, add paid services, commit secrets. Migrations must be non-destructive and reversible where possible.
   - Keep the existing design system (light green + white theme, shared dropdown and input components, Inter font, logo). New or changed screens must use the shared components and tokens.
7. **Do not declare victory early.** "Done" means the Definition of Done in Step 5 is met with numbers, in two consecutive full runs.

## PROGRESS FILES (all must exist and be kept current)

- `docs/MASTER_TASKS.md`: the task queue (ID, title, layer, status: TODO / DOING / DONE / BLOCKED).
- `docs/STATE.md`: short current state for resuming (done, next task, known issues, how to run app and tests).
- `docs/WORKFLOW_SPEC.md`: the state machines of Step 1 adapted to the real code.
- `docs/WORKFLOW_PROGRESS.md`: per module and per transition: Pending / Done / Verified.
- `docs/WORKFLOW_TEST_REPORT.md`: every full test run (date, counts, failures, fixes).
- `docs/WORKFLOW_DECISIONS.md`: every choice you made on your own.
- `docs/BLOCKERS.md`: problems that resisted 5 attempts.

## STEP 0: UNDERSTAND THE EXISTING APP (no questions)

1. Detect the stack and run the app. List every module, model/table, API endpoint, status field and screen related to: Customers, Vendors, Items, Quotes, Sales Orders, Packages, Shipments, Delivery Challans, Invoices, Recurring Invoices, Payments Received, Payment Reminders, Credit Notes/Sales Returns, Expenses, Purchase Orders, Purchase Receives, Bills, Payments Made, Vendor Credits, stock/inventory.
2. Compare what exists with the spec below. Write the gaps in `docs/WORKFLOW_PROGRESS.md` (missing status, missing transition, missing conversion button, wrong side effect, status stored wrongly, duplicated logic).

## STEP 0b: BUILD THE TASK QUEUE

Create `docs/MASTER_TASKS.md`. For **every module** in Step 2's order and **every transition and rule** in Step 1, create tasks for each layer that needs work:
- **DB:** tables, columns (status, links, quantities, version, timestamps), indexes, non-destructive migrations, data back-fill for existing rows.
- **Backend:** state machine function, services (side effects on stock, balances, GST, links), endpoints, validation, permissions, audit log.
- **Frontend and UI/UX:** status badges, buttons that appear only for allowed actions, forms, conversion dialogs, timeline/history panel, related-document links, lifecycle diagram in empty states, toasts and error messages, loading states, shared components.
- **Tests:** unit and API tests, UI/e2e flow, reconciliation checks.
Each task is small and has a clear "done when" line. Then start Step 1 without waiting.

## STEP 1: THE WORKFLOW SPEC (implement exactly this)

### 1.1 Quote (Estimate)
Diagram: **Draft a Quote → Send to Customer → (Accept → Convert to Invoice) or (Decline)**
- Statuses: `Draft`, `Sent`, `Accepted`, `Declined`, `Expired` (auto when expiry date passes and still Sent), `Converted` (to Sales Order or Invoice).
- Transitions: Draft → Sent (Send), Sent → Accepted (Mark accepted), Sent → Declined (Mark declined), Sent → Expired (auto), Accepted → Converted (Convert to Sales Order, or Convert to Invoice). Declined/Expired can be re-opened to Draft (Clone/Reopen).
- Side effects: none on stock, receivables or GST until an Invoice (or confirmed Sales Order for committed stock) is created.
- A quote converts only when Accepted (or allow converting from Sent with "mark accepted" done automatically, recorded in history). Conversion copies lines with the snapshot rule and stores two-way links.

### 1.2 Sales Order
Diagram: **Customer Request** or **Accepted Estimate → Create Sales Order → (Convert to Open) Confirm Sales Order → [Low Stock] Convert Sales Order to Purchase Order → (Receive Goods) → Convert Sales Order to Invoice → Get Paid**
- Sources: created manually (customer request) or from an Accepted Quote.
- Statuses: `Draft` → `Open/Confirmed` → `Closed`, plus `Void`. Sub-statuses: Invoiced (Not / Partially / Fully), Shipped (Not Shipped / Partially Shipped / Shipped / Delivered; derived from Packages and Shipments, see 1.2b and 1.2c), Payment (Unpaid / Partially / Paid; derived from linked invoices).
- Transitions: Draft → Confirmed ("Convert to Open"). Confirmed → Invoiced (Convert to Invoice, full or partial qty). Confirmed → Purchase Order (**Low stock**: if ordered qty is greater than available stock, offer "Convert to Purchase Order" with the shortfall qty pre-filled; link SO line to PO line). When the PO goods are received, the SO becomes fulfillable and can be converted to Invoice. Closed automatically when fully invoiced and fully paid (or closed manually). Void possible while nothing is invoiced.
- Side effects: Confirmed increases **committed** stock only (no stock movement). Invoice creation reduces stock (unless a Delivery Challan already did). Void releases committed stock.
- Never allow converting the same quantity twice (track `invoiced_qty` per line).

### 1.2b Package
Diagram: **Confirmed SO → New Package → Not Shipped → Shipped → Delivered**
- A Package is the physical packing of goods for a Confirmed Sales Order. New menu: **Sales > Packages** (placed right after Sales Orders). Package number auto `PKG-00001`.
- Create only from a **Confirmed** Sales Order (button "Create Package" on the SO). Lines: item, ordered qty, already packed qty, **qty to pack now** (partial packing allowed, many packages per SO). Fields: package date, customer (from SO), location, notes, optional weight and dimensions.
- Statuses: `Not Shipped` (a new package starts here) → `Shipped` → `Delivered`. Status of a package changes only through its Shipment (see 1.2c) or manual "Mark as Shipped/Delivered" which creates/links a shipment automatically.
- Rules: packed qty per SO line can never exceed (ordered qty minus already packed qty); cannot pack more than the available stock at that location (if short, block and offer "Convert to Purchase Order" from 1.2); a package can be edited or deleted only while `Not Shipped` and not attached to a shipment; Delivered packages are locked.
- Side effects: packing **reserves** quantity (packed qty shown on the SO and item) but creates **no stock movement**.

### 1.2c Shipment
Diagram: **Sales Order Confirmed → Packages Created → Create Shipment → (Via Carrier | Manually) → Shipped → Delivered**
- New menu: **Sales > Shipments**. Shipment number auto `SHP-00001`.
- Create from one or more `Not Shipped` packages that belong to the same customer (and normally the same SO). A shipment cannot be created without at least one package.
- Fields: shipment date, **delivery method: Via Carrier** (carrier name from a shared dropdown, tracking number, tracking URL, expected delivery date, shipping charge) or **Manually** (delivery person/vehicle, notes, optional tracking reference), customer shipping address (snapshot), notes. Optional "Generate e-Way Bill" button that pre-fills the e-Way Bill form (vehicle number, transporter, distance) from the shipment when the invoice value requires it.
- Statuses: `Shipped` → `Delivered` (with delivered date and received-by). Optionally `Cancelled` only while Shipped and before delivery.
- Transitions: Create Shipment (all packages become Shipped, shipment status Shipped) → Mark as Delivered (all packages become Delivered, delivered date saved). Cancelling a shipment returns its packages to `Not Shipped` and reverses its stock movement.
- Sales Order derived **Shipped status**: `Not Shipped` (no shipment), `Partially Shipped` (some qty shipped), `Shipped` (all ordered qty shipped), `Delivered` (all shipments delivered). A Sales Order is only auto-closed when fully shipped/delivered (if Shipment flow is used), fully invoiced and fully paid.
- **Stock rule (single stock-out trigger, no double reduction):** stock goes down when a Shipment becomes `Shipped`. If a line was already reduced by a Shipment, a later Invoice (or Delivery Challan) for the same quantity must NOT reduce stock again; if an Invoice was Sent first and reduced stock, a later Shipment must not reduce it again. Track `stock_posted_by` (shipment / challan / invoice) per SO line and per invoice line, and decide the trigger by "whichever happens first wins". Record this decision in `docs/WORKFLOW_DECISIONS.md`.
- Invoicing is allowed before or after shipping (setting "Invoice before shipment" default on). The invoice shows linked packages/shipments and delivery status; the shipment shows the linked invoice.
- Returns after delivery go through Sales Return / Credit Note (section 1.10 rules); a Delivered shipment itself is never reversed silently.
- UI: Sales Order detail gets a **Packages & Shipments** tab and a progress line (Confirmed → Packed → Shipped → Delivered); Package and Shipment lists follow the shared list/split-view style with status filters (All, Not Shipped, Shipped, Delivered); empty states show the "Life cycle of a Package" and "Life cycle of Shipments" diagrams; the Items > Transactions filter and Customer > Transactions include Packages and Shipments.

### 1.3 Invoice
Diagram: **Draft → Sent → Unpaid → (Overdue | Partially Paid) → Paid**; Unpaid can go straight to Paid.
- Statuses: `Draft`, `Sent` (shown as Unpaid until a payment arrives), `Overdue` (computed: due date passed and balance greater than 0), `Partially Paid`, `Paid`, `Void`.
- Transitions: Draft → Sent (Save and Send / Mark as Sent). Sent/Unpaid → Partially Paid (payment less than balance), → Paid (balance 0), → Overdue (auto by date). Overdue → Partially Paid / Paid. Paid → Sent/Unpaid again if a payment is deleted or reduced. Any non-Draft → Void only if no payments are applied (remove payments first).
- Status must be **derived from data** (balance, due date, voided flag) by one central function, never set by hand in many places.
- Side effects when Sent: customer receivables up, stock down (if not already reduced by a challan), GST output recorded, linked Sales Order updated. Draft has no effects. Void reverses everything with reverse rows (never delete rows).
- Payments, credit notes and applied credits all feed the same `balance_due` calculation.

### 1.4 Customer Payment (Payments Received)
Diagram: **Initial request + Reminder 1 + Reminder 2 + Reminder N → paid via PayPal / Credit Card / Bank (client portal) / Manual-Offline**
- Implement fully: **Manual/Offline recording** with modes Cash, Bank Transfer (NEFT/RTGS/IMPS), UPI, Cheque, Card. Allocation across one or many invoices (oldest first by default, editable); excess becomes customer unused credit; deleting or editing a payment recalculates invoice status.
- Implement **Payment Reminders**: for any unpaid/overdue invoice, "Send reminder" logs a reminder (Initial request, Reminder 1, 2, N with date, channel, sent-by), shows a reminder history on the invoice, and offers **auto-reminder rules** (for example before due date, on due date, every N days after, stop when Paid or Void). Email sending may be a safe stub that records the reminder if no mail server is configured.
- Online gateways (PayPal, credit card, client portal) are **out of scope**: show them as disabled "Coming soon" options, and write the extension point in `docs/WORKFLOW_DECISIONS.md`.

### 1.5 Expense
Diagram: **Expense Incurred → Record Expense → Billable → Convert to Invoice → Get Reimbursed**, or **Non-Billable**.
- Fields needed: billable flag, customer (required when billable), markup/tax optional.
- Statuses: `Non-Billable`, `Unbilled` (billable, not invoiced), `Invoiced`, `Reimbursed` (invoice paid).
- Transitions: Record (billable or not) → if billable: Unbilled → Convert to Invoice (adds the expense as a line on a new or existing Draft invoice for that customer, marks it Invoiced, links both ways) → when that invoice is Paid the expense shows Reimbursed. Non-billable can never be converted. Deleting the invoice line or voiding the invoice returns the expense to Unbilled.
- Side effects: expense reduces profit; GST input credit recorded if the expense has GST.

### 1.6 Purchase Order
Diagram: **Raise Purchase Order → (Convert to Open) Receive Goods → Convert to Bill → Record Payment**
- Statuses: `Draft` → `Open/Issued` → `Partially Received` → `Received` → `Billed` (partially/fully) → `Closed` (received + billed + paid), plus `Cancelled`.
- Transitions: Draft → Open (Convert to Open / Issue). Open → Partially Received / Received via Purchase Receive (stock increases). Open/Received → Billed via Convert to Bill (full or partial). Closed automatically when received, billed and the bills are paid.
- Side effects: Open adds **incoming** stock info only. Purchase Receive adds stock movements (+qty) per location. Convert to Bill adds payables, never adds stock a second time if goods were already received. Cancel only if nothing received or billed.
- A PO can also be created from a Sales Order shortfall (see 1.2) and carries the link back.

### 1.7 Bill
Diagram: **Purchase Items → Record Bill → (Convert to Open) → Record Partial Payment → Record Payment**; or Record Bill → Record Payment directly.
- Statuses: `Draft` → `Open` → `Partially Paid` → `Paid`, plus `Overdue` (computed) and `Void`.
- Transitions mirror Invoice. Bill can be created directly (no PO) or from a PO/Purchase Receive; if it is created directly with "Update stock" ticked it adds stock, otherwise (when a Receive exists) it does not.
- Side effects when Open: payables up, GST input credit recorded, linked PO billed status updated.

### 1.8 Vendor Payment (Payments Made)
Diagram: **Bills → ACH Payment / Check / Manual-Offline**
- India mapping: ACH becomes **Bank Transfer (NEFT/RTGS/IMPS/UPI)**; Check becomes **Cheque** (with cheque number and date); Manual/Offline becomes **Cash / Other**.
- Allocation to one or many bills, partial payments allowed, excess becomes vendor unused credit; deleting/editing recalculates bill status; payment cannot exceed what is allowed without creating credit.

### 1.9 Vendor Credit
Diagram: **Product Returned / Cancelled → Credit Note Received → Record Vendor Credits → Mark as Open → Apply to Future Bills or Record Refund**
- Statuses: `Draft` → `Open` → `Closed` (fully applied/refunded), plus `Void`.
- Transitions: Draft → Open (Mark as Open). Open → apply to one or more bills (reduces bill balance, reduces credit balance) or Record Refund (vendor pays back cash, credit balance reduces). Closed when credit balance is 0.
- Side effects when Open: vendor payables down, GST input credit reduced; if goods were returned, stock **minus** qty.

### 1.9b Delivery Challan
Diagram: **Create Delivery Challan → Convert to Open → ...** with two cases.
- **Case 1: Relocating goods (not a sale).** Open → "Goods delivered?" Yes → `Delivered`; No → `Returned`. No invoice is involved. Challan type "Relocating goods / Job work / Others".
- **Case 2: Delivering goods (sale).** Open → "Sale completed?" Yes → **Convert to Invoice** (all quantity) → `Delivered`; Partially → **Invoice Partially** (only the sold quantity) → **Record Partial Returns** (the unsold quantity comes back) → `Delivered`; No → `Returned`.
- Statuses: `Draft`, `Open`, `Delivered`, `Partially Invoiced`, `Invoiced`, `Partially Returned`, `Returned`, `Void`.
- Per line quantities tracked: `qty_out`, `qty_invoiced`, `qty_returned`, with the rule `qty_invoiced + qty_returned <= qty_out`. A challan is complete (`Delivered`) when `qty_invoiced + qty_returned = qty_out` (Case 2) or when marked delivered (Case 1).
- Transitions: Draft → Open (stock leaves the location). Open → Delivered (Case 1 mark delivered) / Returned (all qty comes back) / Partially Invoiced / Invoiced (convert) / Partially Returned (record partial return). Void only while Open and nothing invoiced or returned.
- Side effects: Open reduces stock (stock-out trigger, see single stock-out rule in 1.2c and 1.10). Returns (full or partial) add reverse stock movements (+qty) at the same location. Converting to Invoice must NOT reduce stock again for the quantity the challan already took out. A "Record partial returns" screen takes per-line return qty and date. Invoice created from a challan stores the link and quantities.
- UI: challan detail shows the case (Relocating / Delivering) with only the valid next buttons (Mark as Delivered, Mark as Returned, Convert to Invoice, Invoice Partially, Record Partial Returns), a quantity table (out / invoiced / returned / balance), links to invoices, and the lifecycle diagram on the empty state.

### 1.9c Recurring Invoice
Diagram: **Recurring Profile → Invoices → (Save as Draft | Sent Invoices | Charge Automatically and Send Invoices)**
- A **recurring profile** (menu Sales > Recurring Invoices) holds: profile name, customer, line items (snapshotted at generation time from the profile's lines, with current item GST), repeat every N days/weeks/months/years, start date, end condition (never / on date / after N invoices), payment terms, place of supply, notes and terms, and **creation mode**: (1) **Save as Draft** (generated invoices stay Draft for review), (2) **Create and Send** (generated invoice is marked Sent and emailed or logged in the outbox), (3) **Charge automatically and send**: online/auto charge is out of scope, show it disabled as "Coming soon" with a tooltip.
- Profile statuses: `Active`, `Paused`, `Stopped`, `Expired` (end condition reached). Actions: Edit, Pause, Resume, Stop, Clone, **Create Invoice Now**, Delete (only if no invoice generated).
- A scheduler (a daily job plus a "run now" script, safe to run any number of times) generates due invoices. It must be **idempotent** (running twice never creates two invoices for the same period), must **catch up** missed periods after downtime, uses a fixed timezone, stores `next_invoice_date` and a run log (date, result, error), and links each generated invoice to its profile (`recurring_profile_id`) so the profile detail shows all child invoices and their status.
- Each generated invoice follows the normal Invoice lifecycle (1.3). Stock moves only when a goods invoice becomes Sent; if stock is short and negative stock is not allowed, the invoice is created as Draft and flagged "Needs attention", never silently skipped.
- Editing a profile affects only future invoices.

### 1.9d Credit Note
Diagram: **Product Returned / Order Cancelled → Credit Notes → Refund | Credits → Apply to Future Invoices**
- Credit Note sources: **Product Returned** (linked to a Sales Return and optionally an invoice) or **Order Cancelled** (linked to an invoice or sales order) or Others (price correction, discount).
- Statuses: `Draft` → `Open` → `Closed` (credit balance 0), plus `Void`.
- Transitions: Draft → Open. Open → **Refund** (record a refund: amount up to credit balance, date, mode, paid-from account; reduces the credit balance) and/or **Credits** (the remaining balance stays as customer credit) → **Apply to invoices** (one or many open invoices, never more than the credit balance or the invoice balance; reduces both). Closed automatically when the balance reaches 0. Void only if nothing refunded or applied (reverse those first).
- Side effects when Open: invoice balance or customer credit balance up by the credit note total; customer receivables down; GST output reduced by the credit note tax (CGST/SGST/IGST same split as the original); stock **+qty** only for lines marked "return to stock" (Product Returned) and for Order Cancelled only when the goods never left or were physically returned.
- A credit note applied at creation time (against a chosen invoice) must update that invoice's status (Paid / Partially Paid) through the central status function.
- UI: Credit Note detail shows balance, refund history, applied-invoices table, buttons Refund / Apply to Invoices / Void, and the customer page shows unused credits.

### 1.10 Cross-module rules (must hold everywhere)
- **One state machine per document type** in one central place (backend service, not scattered). Frontend asks the backend which actions are allowed for the current status and shows only those buttons.
- Illegal transitions are blocked in the backend with a clear error message, and the buttons for them are hidden or disabled in the UI.
- Every conversion (Quote to SO/Invoice, SO to Invoice/PO, PO to Receive/Bill, Expense to Invoice) is **idempotent and tracked**: you can see "Converted from / Converted to" links, and the same quantity can never be converted twice. Double-click or retry must not create two documents.
- Every status change and conversion writes an audit log row and a visible **history/timeline** on the document.
- Document numbers auto-generated, unique, gap-free per series.
- Stock is only changed through the stock ledger (`stock_movements`: +/- rows, voids add reverse rows). Stock on hand is calculated, never edited directly.
- Outgoing stock is reduced exactly once per quantity: the first of Shipment Shipped, Delivery Challan Open or Invoice Sent posts it, and the other two documents must detect it and skip (see 1.2c).
- Rate, GST %, tax amounts, GSTIN, state are **snapshotted** on documents; names are live links. Changing master data never changes old documents.
- Money uses Decimal. Rounding rule applied the same everywhere.
- Multi-table saves run in one DB transaction. Concurrency: a second user/tab editing the same document gets a version conflict error, not silent overwrite.
- Dashboard and lists use the same derived values as the documents (no second source of truth).
- Duplicate protection (see Step 3).

## STEP 2: IMPLEMENT

For each module in `docs/WORKFLOW_PROGRESS.md`, in this order: Master data (Customers, Vendors, Items, Locations) → Quotes → Sales Orders → Packages → Shipments → Delivery Challans → Invoices → Recurring Invoices → Payments Received + Reminders → Credit Notes/Returns → Expenses → Purchase Orders → Purchase Receives → Bills → Payments Made → Vendor Credits → Dashboard/Reports totals.

For each module:
1. Fix or add, in every layer: **database** (tables, columns, migrations, back-fill), **backend** (state machine, services, endpoints, validation), **frontend and UI/UX** (badges, allowed-action buttons, forms, dialogs, timeline, links, empty-state lifecycle diagram, messages), covering the statuses, transitions, conversions, side effects and guards from Step 1. Update existing screens and data that do not match the new rules, not only new ones.
2. Update the UI: status badge, allowed-action buttons for the current status (for example Send, Mark Accepted, Convert to Invoice, Convert to Purchase Order, Receive Goods, Record Payment, Send Reminder, Mark as Open, Apply to Bills, Record Refund, Void), conversion links, a timeline/history panel, and the "Life cycle" diagram on the empty state.
3. Add database migrations where needed (never destructive on real data).
4. Write automated tests for that module (transitions, forbidden transitions, side effects, conversions, calculations) and run them.
5. Commit `workflow: <module>`, tick the module in the progress file, move on immediately.

## STEP 3: DATA TESTS: 5 RECORDS PER MODULE + DUPLICATE CHECKS

Create `scripts/e2e_workflow_check` (language of the project) that runs against the **test database only**. Tag all test rows with `[TEST]` in a note/name field. It must go through the real service/API layer (and also the UI flow where UI tests are available, for example Playwright), not direct SQL inserts.

### 3.1 Add 5 records in every module
Create at least **5 records** for each: Customers, Vendors, Items (tracked goods, with opening stock), Quotes, Sales Orders, Packages, Shipments, Delivery Challans, Invoices, Recurring Invoice profiles, Credit Notes, Payments Received, Expenses, Purchase Orders, Purchase Receives, Bills, Payments Made, Vendor Credits. Use a different path for each of the 5 so every branch is covered, for example:
- Quote 1: Draft → Sent → Accepted → Converted to Invoice → Paid. Quote 2: Declined. Quote 3: Expired. Quote 4: Accepted → Sales Order. Quote 5: left Draft.
- Invoice paths: Draft only; Sent → Paid directly; Sent → Partially Paid → Paid; Sent → Overdue → Paid; Sent → Void.
- Purchase Order paths: Draft; Open → fully received → billed → paid → Closed; Open → partial receive → rest received; Cancelled; created from a Sales Order shortfall.
- Bill paths: direct bill paid in full; partial then full; created from PO; with vendor credit applied; Void.
- Expense paths: non-billable; billable → invoiced → reimbursed; billable left unbilled; billable invoice voided (returns to Unbilled); with GST.
- Vendor credit paths: apply to a future bill; refund; partially applied then closed.
- Package/Shipment paths: package part of an SO and ship it Via Carrier then Deliver; pack the rest and ship Manually; two packages in one shipment; a package left Not Shipped; a shipment cancelled before delivery (package returns to Not Shipped, stock restored); a fully delivered SO that is then invoiced and paid.
- Delivery Challan paths: Case 1 relocating goods delivered; Case 1 returned; Case 2 sale completed and fully invoiced then delivered; Case 2 partially invoiced then partial returns then delivered; Case 2 returned fully.
- Recurring profile paths: monthly profile saving Drafts; profile that creates and sends; profile with an end date; paused then resumed; stopped; profile after downtime (catch-up).
- Credit Note paths: product returned then refunded; order cancelled then credits applied to a future invoice; partly refunded and partly applied; applied at creation; void.
Use both same-state (CGST+SGST) and different-state (IGST) parties in the data.

### 3.2 End-to-end scenarios (all must pass)
S1 Quote → Send → Accept → Sales Order → Confirm → Invoice → Send → partial payment → full payment (check status, stock, balances after EVERY step).
S2 Quote declined / expired cannot be converted; reopen works.
S3 Sales Order with low stock → Convert to Purchase Order for the shortfall → receive goods → convert SO to Invoice → paid.
S4 Invoice becomes Overdue by date; Unpaid paid directly; payment deleted returns status correctly; reminders logged in order (Initial, 1, 2, N) and stop after Paid.
S5 Billable expense → Convert to Invoice → invoice paid → expense Reimbursed; non-billable cannot convert; voiding the invoice returns the expense to Unbilled.
S6 PO → Open → partial receive → full receive → Convert to Bill → partial payment → full payment → PO Closed.
S7 Direct Bill (no PO) with "update stock", paid by Bank Transfer, Cheque, and Cash.
S8 Vendor Credit: return goods → record credit → Mark as Open → apply to a future bill; second credit → record refund; stock decreases correctly.
S9 Credit Note / Sales Return reduces invoice balance and GST and increases stock.
S10 Void/cancel of every posted document type reverses its effects exactly and keeps history.
S11 Confirmed SO → partial Package → Shipment Via Carrier (tracking number saved) → Delivered → pack the remaining qty → Manual Shipment → Delivered → SO shows Delivered → Invoice → paid. Check SO Shipped status, packed/shipped qty and stock after every step.
S12 Stock is reduced exactly once whichever order is used: (a) Shipment then Invoice, (b) Invoice then Shipment, (c) Delivery Challan then Shipment/Invoice. Cancel a shipment and confirm stock and package status return correctly.
S13 Delivery Challan Case 1 (delivered, and returned) and Case 2 (full convert; partial invoice + partial returns + delivered; full return). Check qty_out, qty_invoiced, qty_returned, stock at every step, and that stock is never reduced twice when a challan is converted to an invoice.
S14 Recurring Invoice: create a monthly profile; run the generator for 3 periods (clock mocked); run it again (no duplicates); simulate 2 months of downtime (catch-up creates exactly the missed ones); pause, resume, stop; end after N invoices; Draft mode vs Create-and-Send mode; generated invoices appear on the profile and follow the invoice lifecycle; edit profile affects only future invoices; short stock creates a flagged Draft.
S15 Credit Note: product returned (stock up for marked lines) then refund; order cancelled then credit kept, then applied to a future invoice and partly to another; over-apply blocked; refund above balance blocked; applied at creation updates invoice status; void reverses everything; GST output and receivables correct after each step.

### 3.3 Negative and duplicate tests (all must be rejected or handled safely)
- Duplicate customer display name, vendor display name, item name+SKU, customer/vendor GSTIN (same GSTIN on two parties: block or warn per setting), duplicate document number, duplicate vendor bill number for the same vendor.
- Double-click / repeated submit / retried request creating the same invoice, payment or conversion twice (must create exactly one).
- Converting the same Quote, Sales Order line, PO or Expense twice.
- Payment greater than invoice/bill balance (becomes credit or is blocked, never corrupts balance); payment to a Draft or Void document; negative or zero quantity/amount; invalid GSTIN.
- Editing or deleting a document with dependents (payments, conversions) and illegal status jumps (for example Draft → Paid, Declined → Converted).
- Selling more than stock when negative stock is disallowed.
- Packing more than the SO line quantity or more than available stock; creating a Package from a Draft, Void or Closed SO; creating a Shipment with no package or with packages of different customers; shipping the same package twice; marking Delivered before Shipped; editing/deleting a Shipped or Delivered package; voiding an SO that has Shipped packages; double-click creating two packages or two shipments.
- Concurrent edit of the same document in two sessions (version conflict).
- Deleting master data that is used in transactions (must be blocked, Inactive only).

### 3.4 Reconciliation checks (run after every scenario and at the end)
- Stock on hand per item/location equals the sum of its stock movements.
- Packed qty per SO line is never more than ordered qty; shipped qty is never more than packed qty; SO Shipped status equals the status derived from its packages/shipments; each shipped line has exactly one stock-out movement; every shipment and package has links to its SO and customer.
- Customer receivables equals the sum of balance due of their non-void invoices minus credits; vendor payables likewise.
- Invoice/Bill status equals the status derived from balance, due date and void flag.
- GST totals in reports equal the sum of CGST/SGST/IGST on non-void documents; same-state documents have CGST+SGST only, inter-state have IGST only.
- Every converted document has links both ways, and converted quantities never exceed ordered quantities.
- Challan: `qty_invoiced + qty_returned <= qty_out` per line, and challan status matches those quantities. Recurring: generated invoice count equals the schedule with no duplicates. Credit note: credit balance equals total minus refunds minus applied amounts, never negative.
- Dashboard totals equal the sums from the lists.
- No orphan rows, no negative balances caused by logic errors, audit log rows exist for every status change.

## STEP 4: FIX-AND-RETEST LOOP (do not stop at the first green run)

1. Run the full check (unit tests + e2e script + reconciliation) on a fresh test database.
2. Write the result in `docs/WORKFLOW_TEST_REPORT.md` (counts, every failure with cause).
3. Fix every failure at its root cause (not by weakening a test or hiding the error). Re-run the **whole** suite from the start, not just the failed test.
4. Repeat until there are **zero failures in two consecutive full runs**.
5. Then run one more pass with randomised order and a larger batch (for example 50 records per module) to catch performance or numbering problems; fix anything found.
6. Manually walk the main UI path of each module once (list, create, convert, pay, void) and fix any broken button, wrong status label, missing link or console error.

## STEP 5: DEFINITION OF DONE AND FINISH

Done only when ALL are true, reported with numbers in `docs/WORKFLOW_TEST_REPORT.md`:
- Every lifecycle in Step 1 is implemented in database, backend and UI; every transition has a working button/action and a test; illegal transitions are blocked in the API and hidden in the UI.
- All unit, API, e2e scenario (S1 to S15), negative/duplicate and reconciliation tests pass in **two consecutive full runs** from a fresh test database, and also in the randomised, larger-data run.
- No console errors and no failed network calls during the main UI flows; no dead buttons on the screens you changed.
- `docs/MASTER_TASKS.md` has no TODO or DOING; `docs/BLOCKERS.md` is empty (or lists only truly impossible items with reasons).
- The real database was never touched; a script exists to remove all `[TEST]` data from the test database.

Finishing steps:
1. Update `docs/STATE.md`, `docs/WORKFLOW_PROGRESS.md`, `docs/WORKFLOW_SPEC.md`, `docs/WORKFLOW_DECISIONS.md`.
2. Write the final summary into `docs/FINAL_SUMMARY.md` (modules and transitions implemented, migrations added, bugs found and fixed, tests count and pass rate, decisions you made, what remains out of scope such as online payment gateways and auto-charge, exact commands to run the app, the test suite and the recurring-invoice generator).
3. Merge nothing automatically; leave the work committed on branch `master-workflow`.
4. As the very last action, create the file `docs/ALL_DONE.flag` containing the date and the final test counts.

Until `docs/ALL_DONE.flag` exists, continue working. Start now with Step 0. Do not ask me anything.
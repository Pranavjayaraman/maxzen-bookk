# Credit Notes — implementation prompt from `Screen Recording 2026-12-18 123929.mp4`

## Source review and scope

The recording is 234,777,081 bytes and was sampled at one-second intervals for the full 3 minute 45 second clip (225 frames). It shows the Sales > Credit Notes list, view dropdown, More Actions menus, export dialogs, and export-template builder. It does **not** open the New Credit Note editor. The later New Credit Note form must therefore retain the existing site's simple customer/invoice/date/reason/amount workflow and improve its persistence/validation without claiming those fields were visible in this video. Other sidebar entries in the recording (such as Retainer Invoices, Payment Links, and e-Way Bills) are context only and are out of scope.

Build only Sales > Credit Notes. Do not change Recurring Invoices or other Sales modules.

## Credit Notes list and empty state

- Page/view title **All Credit Notes** with dropdown and favorite stars.
- Views seen: **All**, **Draft**, **Locked**, **Pending Approval**, **Approved**, **Open**, **Closed**, **Void**, **Invoice unassociated**; the view menu ends with **+ New View**. Allow scroll in the view menu.
- Empty state includes the credit note tutorial card **How to create a credit note**, title **Handle Returns and Adjustments With Credit Notes**, description “Create credit notes for returns, refunds, or invoice corrections without modifying the original invoice.”, **CREATE CREDIT NOTE**, and **Import Credit Notes**.
- Search, standard sortable/resizable credit-note columns, pagination/row opening, and useful filtered-empty messages.

## More Actions

- **Sort by** submenu.
- **Import** submenu: **Import Credit Notes**, **Import Applied Credit Notes**, **Import Refunds**.
- **Export** submenu: **Export Credit Notes**, **Export Applied Credit Notes**, **Export Refunds**, **Export as E-Way Bill**, **Export Current View**.
- **Preferences**, **Manage Custom Fields**, **Refresh List**, **Reset Column Width**.
- Implement imports/exports as local CSV workflows and clearly label unavailable integrations; do not create a separate e-Way Bill module.

## Export dialogs and templates

- Export dialogs have a required Module selector; **All [module]** or **Specific Period**; Export Template selector; required Decimal Format selector; required file type radio choices **CSV (Comma Separated Value)**, **XLS (Microsoft Excel 1997–2004 Compatible)**, **XLSX (Microsoft Excel)**; **Include Sensitive Personally Identifiable Information (PII) while exporting** checkbox; File Protection Password field with visibility toggle and a minimum 12-character note; close X and export/cancel actions.
- Export Template editor is titled **New Export Template**. It has required **Template Name**, reorderable field-mapping rows (**FIELD NAME IN ZOHO BOOKS** and **FIELD NAME IN EXPORT FILE**), a searchable source-field selector, editable export header names, remove-row controls, **Add a New Field**, **Save and Select**, and **Cancel**.
- Credit Note export includes its own module and **Credit Notes Applied to Invoices**; Refund exports use **Refunds**. Applied-credit export is a distinct module.
- Persist reusable export templates and user preferences locally. Password protection must be handled safely; do not persist plaintext passwords.

## Credit Note create/details behavior

- The video does not show this form. Preserve and extend the existing site's customer, invoice, date, reason, and amount inputs with validation and a full detail view.
- Store credit notes, lines, applications to invoices, refunds, status/history, number settings, custom fields, and export templates in the existing local SQLite database through an additive migration.
- Draft saves do not affect invoice balances. Applying credit reduces the selected eligible invoice's balance and the note's remaining credit; refunds cannot exceed remaining credit. Prevent edits/deletion that would invalidate applied credits/refunds.
- Keep creation, applying credits, and refunds separate from the Recurring Invoices page.

## Technical guardrails

- Add no dependencies; keep module CSS scoped to Credit Notes.
- Reuse existing customers, items, invoices, invoice balances, and local SQLite.
- Preserve any legacy local Credit Notes when moving this page to database-backed storage.
- Do not infer unseen input fields from the unrelated pages later in the recording.

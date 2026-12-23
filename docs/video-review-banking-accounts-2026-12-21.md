# Video review: Banking, Journal, and Chart of Accounts (2026-12-21)

## Frame coverage

- `Screen Recording 2026-12-21 093708.mp4`: 367.1 seconds; extracted at 0.5-second intervals into 735 frames. Reviewed 97 screen-change frames from the sequence.
- `Screen Recording 2026-12-21 095523.mp4`: 488.7 seconds; extracted at 0.5-second intervals into 978 frames. Reviewed 150 screen-change frames from the sequence.
- Real names and bank/account identifiers visible in the recordings were not copied into source code or fixtures.

## Banking recording inventory

| ID | Approx. time | Screen/state | Implemented controls |
|---|---:|---|---|
| BNK-001 | 0–25s | Banking Overview; auto-upload bank statements from email panel; All Accounts selector; balance cards; balance chart; bank account table | Searchable All Accounts selector; account balance overview; bank list; chart; statement entry point |
| BNK-002 | 25–35s | Bank Statements and empty upload state | CSV/OFX/QFX/QBO/PDF/XLSX multi-file upload, local SQL storage, list, download and delete |
| BNK-003 | 40–65s | Transaction Rules empty state and New Rule editor | Rule name, money direction, Any/All matching, add/remove conditions (field/operator/value), category/account, description, active checkbox |
| BNK-004 | 70–90s | Add Bank Account or Credit Card | Bank/Card radio, bank and account names, account number, account type, currency, opening balance/date, description, save/cancel/close |
| BNK-005 | 105–125s | Payment Clearing Account details | Account name, code, currency, description, save/cancel; values persisted in SQLite |
| BNK-006 | 125–170s | Bank account transaction screens and side panels | Account details, transaction table, deposit/withdrawal/transfer/customer payment/vendor payment/bank charge forms, payment mode, date, payee, reference, amount, location, description, attachments |
| BNK-007 | 250–270s | Deposit from Other Accounts form and selected transactions | Deposit form and transaction-list view with downloadable uploaded statement support |

## Journal and Chart of Accounts recording inventory

| ID | Approx. time | Screen/state | Implemented controls |
|---|---:|---|---|
| ACC-001 | 0–5s | All Manual Journals list | Date, location, journal number, reference, status, debit, credit, notes; search; status views; row opens detail |
| ACC-002 | 5–25s | New View builder | Shared customer-style view editor with criteria, column selection and visibility |
| ACC-003 | 55–130s | More Actions and Import Journals wizard | Import/export/refresh menu, CSV/XLSX, sample CSV, field mapping, preview, account/date/amount validation, balanced grouped journal import |
| ACC-004 | 150–171s | New Journal form | Location, journal/reverse dates, generated journal number, description, reference number, reporting method (Accrual and Cash/Accrual Only/Cash Only), currency, account and contact search, line descriptions, debit/credit rows, notes, attachments, totals, Save and Publish, Save as Draft, Cancel, close, Choose Template |
| ACC-005 | 175–230s | Journal split detail and PDF preview | Split list/detail, Overview/Activity Log/PDF Preview, Clone, Delete, print, totals and journal lines |
| ACC-006 | 230–250s | Chart of Accounts grouped list | Account-type groups, account search, All Accounts/type views, balances, codes, descriptions, More Actions, CSV import/export, refresh |
| ACC-007 | 250–283s | Account detail and New Account modal | Account type, name, sub-account toggle and parent, code, 500-character description, favorite checkbox, account-type tooltip, close, edit/detail navigation and split view |
| ACC-008 | 285–322s | Account Transactions view | Account transaction list with journal/date/description/debit/credit and empty state |
| ACC-009 | 486s | Transaction Locking settings | This appeared in a separate settings screen. Kept outside Banking and Accounts because the requested navigation scope is Banking plus Accounts > Journal/Chart of Accounts. |

### Journal and Chart frame-by-frame inventory

The 095523 recording was extracted at 0.5-second intervals into 978 ordered frames. All extracted frames were included in the review; unchanged frames are grouped by screen state below, and 150 frames where the UI changed were inspected individually. The timestamps below describe the visible sequences, rather than asserting that each static frame is a separate feature.

#### Manual Journals list and menus (0:00–2:30)

- Page heading: “All Manual Journals”. The view selector shows journal views; clicking a row opens its detail page. List columns implemented: Date, Location, Journal#, Reference#, Status, Debit, Credit and Notes. Search and the blue “+ New Journal” action are available.
- More Actions: Import Journals, Export Journals and Refresh List.
- Import Journals opens a modal with Module (Manual Journals), File Format (CSV/XLSX), Select File, “First row contains column headers”, “Download sample file”, Map Fields, preview, Cancel and Import Journals. Mapping fields implemented: Journal Date, Reference Number, Account, Description, Debit and Credit. Rows are grouped by date/reference; an import is enabled only when each journal balances and has at least two lines. Errors identify row/journal.
- Export Journals opens a modal with Module, Export Template, Date Format, Decimal Format, CSV/XLSX choice, Cancel and Export. Export includes journal header and account-line details.
- The video does not make every view label or every field of the export-template selector legible. Those labels/options are **ASSUMED**; the visible core actions and date/decimal format selectors are implemented.

#### New View (0:05–0:25, revisited from both lists)

- Opens the same shared customer-style view builder used elsewhere in the site. Journal fields offered: Date, Location, Journal#, Reference Number, Status, Reverse Journal Date, Reporting Method, Currency, Description, Debit, Credit and Notes. Chart fields offered: Account Name, Account Type, Account Code, Parent Account, Account Balance and Description.
- The source view-builder dialog is small in the recording; any criteria/operator labels not legible there follow the already shared Customers builder (**ASSUMED**).

#### New Journal form (2:30–2:51; related popup states through about 3:00)

- Full-page form with close (×), “Choose Template”, “Create Recurring”, and fixed Save/Publish/Draft/Cancel actions.
- In order: Location (dropdown); Date* (date input); Reverse Journal Date (date input); Journal# (read-only generated value); Description (textarea); Reference Number (text); Reporting Method radio group (Accrual and Cash, Accrual Only, Cash Only); Currency (dropdown).
- Journal lines: Account (searchable account input), Description, Contact Name (searchable input), Debit (number, INR display), Credit (number, INR display), row remove icon; “+ Add New Row”. Running Sub Total, Total and Difference are shown. Publish requires at least two nonzero lines and equal debit/credit totals; Save as Draft permits an unbalanced draft.
- Below the lines: Notes (textarea) and Attachments (multi-file upload); buttons: Save and Publish, Save as Draft, Cancel; close (×) at the top. “Create Recurring” currently gives a not-available notice because recurring journals are not part of the requested Journal/Chart implementation.
- “Choose Template” opens a right-side panel titled “Choose Journal Template”, with a close control, a saved template list or “You don’t have any templates yet.”, and “+ New Template”. New Template modal has Template Name*, Save, Cancel and close. Selecting a saved template fills the matching journal fields/lines.
- The recording’s location, currency and account option menus are not shown completely. Location is sourced from the app’s existing locations (fallback Head Office); the currency choices shown by the implementation (INR, USD, EUR, GBP) and unobserved entries are **ASSUMED**. Account/contact searches use local Chart, Customer and Vendor data.

#### Journal detail (about 2:55–3:50)

- Split view: journal list/search on the left; detail on the right. Header exposes Edit, Clone, more menu and close. Tabs are Overview, Activity Log and PDF Preview.
- Overview shows Location, Date, Reverse Journal Date, Journal#, Reference Number, Reporting Method, Currency, Description, Journal Details rows (Account, Description, Contact, Debit, Credit) and totals. More menu has PDF / Print and Delete. Activity Log/PDF Preview tab states are reachable; exact activity text and PDF layout beyond visible controls are **ASSUMED** by this app.

#### Chart of Accounts (about 3:50–4:43)

- Grouped list by account type; account search and view dropdown; list shows account name, type, account code, balance, description and row actions. The visible list’s account names were not copied from the recording.
- View selector: All Accounts and account-type views. More Actions: Import Chart of Accounts, Export Chart of Accounts and Refresh List. Import accepts CSV with Account Name and Account Type required; Account Code, Parent Account and Description are optional. Export downloads CSV.
- New Account modal fields in order: Account Type* (select, default Other Current Asset), Account Name* (text), Make this a sub-account (checkbox), Parent Account (select, conditional), Account Code (text), Description (textarea, max 500 characters), Add to favorites (checkbox). Account type info icon shows a tooltip. Footer has Save and Cancel, plus top close (×).
- Account type options currently available locally: Cash, Bank, Accounts Receivable, Other Current Asset, Fixed Asset, Other Asset, Accounts Payable, Credit Card, Other Current Liability, Long Term Liability, Equity, Income, Other Income, Expense, Cost Of Goods Sold, Other Expense. Only values legible in the frames can be treated as video-confirmed; remaining options and tooltip wording are **ASSUMED**.
- Selecting an account retains the grouped account list and opens a split detail view with account heading, balance/type, Edit and close controls, Overview/Transactions/Activity Log tabs and recent account journal transactions. The account transaction view shows date, journal/reference, description, debit and credit. Empty text where no transactions exist is **ASSUMED** because no full empty-state wording was legible.

#### Out-of-scope tail (about 8:06)

- The recording eventually leaves Chart of Accounts and shows Transaction Locking settings. It is not included in this Accounts > Journal/Chart update, and no controls or data for that screen were changed.

## Implementation notes

- Statement uploads are stored locally in SQLite and can be downloaded or deleted. The video’s email-forwarding prompt is represented in Banking Overview, but actual mail-server ingestion is not configured by this offline app.
- Bank statement matching/reconciliation and recurring journal scheduling are not represented as working services in these recordings; the UI does not claim those workflows completed.
- Contact search uses existing customer/vendor APIs. Neutral account names from the local account table supply the journal sample template.

## Reverification checklist

| ID | Result | Check |
|---|---|---|
| BNK-001 | Yes | Overview, account selector, balance cards, chart, account list and local navigation load. |
| BNK-002 | Yes | Statement upload/list/download/delete paths persist in SQLite and were exercised with a disposable file. |
| BNK-003 | Yes | Rule form exposes rule name, direction, Any/All, multiple condition rows, category/account, description and active state. |
| BNK-004 | Yes | Bank/card account form fields, close/cancel and save path were checked. |
| BNK-005 | Yes | Payment Clearing account settings are editable and persist locally. |
| BNK-006 | Yes | Transaction types and fields include date, payee, reference, payment mode, category, amount, location, description and attachments; attachment upload/download/delete route was checked. |
| BNK-007 | Yes | Deposit and account transaction list flows are reachable. |
| ACC-001 | Yes | Journal list, search, status views and detail navigation load. |
| ACC-002 | Yes | New View uses the shared customer-style builder and saves a view. |
| ACC-003 | Yes | More Actions, CSV/XLSX choice, field mapping, preview and export dialogs load. In-browser XLSX parse test showed a balanced two-line journal ready to import; no row was imported. Earlier CSV import smoke test used and removed a temporary journal. |
| ACC-004 | Yes | Browser check confirmed every named form control, template panel, close/cancel controls; API smoke check persisted and edited a temporary draft, then removed it. |
| ACC-005 | Yes | Split detail, overview/activity/PDF preview, clone/delete/print actions are wired. |
| ACC-006 | Yes | Chart groups, search, account views, balance/code/description, actions and refresh load. |
| ACC-007 | Yes | Browser check confirmed split detail, close returns to account list, New Account form and close, and More Actions/import dialog. Form includes type, name, conditional parent, code, description, favorite and tooltip. |
| ACC-008 | Yes | Account transaction view is wired to journal lines. |
| ACC-009 | Excluded | Separate Transaction Locking settings screen was outside the requested Banking and Accounts > Journal/Chart scope. |

The source recordings were extracted at 0.5-second intervals (1,713 frames total). Repeated static frames were grouped; UI-state transitions were reviewed in order (97 Banking and 150 Journal/Chart transition frames). The inventory records visible labels and controls, while repetitive unchanged frames do not each receive a separate checklist row.

## Banking screen-by-screen control pass

The 0.5-second extraction was revisited against the Banking-only implementation. Repeated frames show focus changes and dropdown expansion without changing the underlying form. The same-state frames are grouped below; the full input groups and meaningful dropdown states are recorded here.

### Frames 0–35 (overview and bank statements)

- Banking Overview: page title, “Add Bank Account”, “Browse Transactions”, a More menu, the auto-upload statements notice with setup/action links, account selector, date range, balance cards, balance chart, account rows and per-row action controls.
- Account selector: “All Accounts” plus available bank accounts; selecting one scopes the balance view.
- Bank Statements: left document navigation, automatic-upload prompt, upload action and an empty state. Upload is multi-file and the local implementation stores/serves/removes uploads. Email forwarding itself is ASSUMED as a UI-only action because the app has no configured mail transport.
- Transaction Rules: empty-state illustration/text and “＋ New Rule”. The editor shows rule name, Apply To, a match condition group, field/operator/value, category/account, description, and save/cancel. Field and operator menus open in the recording; only visible options were transcribed into the implementation. Additional offscreen options are ASSUMED where the recording did not expose their full list.

### Frames 70–90 (bank/card setup)

- “Add Bank Account or Credit Card”: Bank Account / Credit Card radio choice; Account Name; Currency; Bank Name; Account Number; Account Type; opening balance; opening date; account description; Save, Cancel, and close. Account type and currency open native choice lists. The current form retains their local options; any entries beyond those visible in the recording are ASSUMED.

### Frames 105–125 (Payment Clearing)

- “Edit Payment Clearing Account Details”: Account Name, Account Code, Currency, Description, Save, Cancel, close. The edit state persists locally.

### Frames 135–250 (transaction right drawer)

The recording uses a right-side drawer; the previous generic centered popup has been replaced with a drawer for each action. Observed transaction kinds are Expense, Transfer from Another Account, Customer Payment and Vendor Payment. The controls now include:

- Expense / Bank Charge: Location, Expense Account, Date, Amount with INR prefix, Payment Type (Cash/Bank radio), conditional bank account selector, Vendor, Reference Number, TDS Treatment, GST Treatment, Reverse Charge (Yes/No), Tax, Description, Attachments, Save, Cancel and close.
- Transfer from Another Account: Location, From Account (current account), To Account (another bank account), Date, Amount, Reference Number, Description, Attachments, Save, Cancel and close. A transfer writes a paired incoming entry to the destination account.
- Customer Payment: Location, Received From, Date, Amount, Payment Mode, Bank Account, Reference Number, TDS to deduct (Yes/No), conditional TDS Nature list from the app’s existing TDS records, GST Treatment, Description, Attachments, Save, Cancel and close.
- Vendor Payment: Location, Paid To, Date, Amount, Payment Mode, Bank Account, Reference Number, GST Treatment, Description, Attachments, Save, Cancel and close.
- TDS treatment choices and the GST treatment option list are sourced from local app tax/account data where present. The dropdowns’ full option menus are not completely readable in the source frames; options not shown there are marked ASSUMED rather than asserted as video-derived.

### Frames 250–350 (Deposit from Other Accounts)

- A centered “Deposit from Other Accounts” dialog has Deposit To, Deposit Date, Reference Number and Location; Select Transactions with type/date filters, Refresh, select-all/row checkboxes and a transaction table; Other Deposits with account/description/amount rows and Add Another Line; Notes; total; Save, Cancel and close.
- The transaction selector reads eligible entries from other bank accounts, excluding the destination account. Other-deposit lines calculate into the displayed total. Saving writes the combined deposit and the selected source transaction references into local details.
- The source footage shows the account and transaction dropdowns opening, individual rows being selected, the other-deposit area, totals, and a dropdown/favorite-like popover. Only option text legible in the frames is copied; hidden/illegible values are ASSUMED.

### Frame 367 (last visible state)

- The recording returns to Banking Overview and opens Transaction Rules. The app’s Overview and Transaction Rules navigation remains available independently of Accounts > Journal and Chart of Accounts.

### Banking final checks for this pass

- Verified the Expense, Customer Payment, and Deposit UI states in a headless browser. The Expense drawer showed its conditional payment controls, the Customer Payment drawer showed TDS controls, and Deposit showed its source table and add-line controls.
- Verified all Banking screens and the Journal/Chart screens still load with no browser exceptions. API smoke checks used disposable rows and removed them afterward.
- The local server used for this pass is `http://127.0.0.1:5004`.

## Re-analysis follow-up: separate Accounts destinations

The 095523 reference has been reviewed as two independent destinations: Manual Journals (0:00–3:50) and Chart of Accounts (3:50–5:22). Separate notes now live in `video_inventory_journal.md` and `video_inventory_chart_accounts.md`. The rendered application previously repeated a Journal / Chart of Accounts tab strip within both list pages, which made the sibling modules appear as one nested view. That strip is removed; the sidebar remains the module switcher, while Journal detail tabs and account detail tabs remain local to their record.

Recheck on 2026-12-23: UI smoke passed 25 routes. UI crawl passed 25 routes, including Journal and Chart of Accounts at desktop/tablet/mobile, with no browser exceptions, failed requests or horizontal overflow. The crawl is route/layout verification, not a full dropdown-option or form-action acceptance pass.

# Purchases → Expenses: video-derived implementation brief

## Scope and reading note

Use `Screen Recording 2026-12-19 081418.mp4` and `Screen Recording 2026-12-19 082139.mp4` as UI/interaction references for **Purchases → Expenses**. Embedded Zoho screens are product examples, not instructions to change unrelated modules. The user’s target is Expenses; do not redirect it to Sales recurring invoices. The Expense detail’s **Make Recurring** action may create a recurring-expense profile because that action is part of the Expense flow.

## Expense list and views

- Show **Receipts Inbox** and **All Expenses** views, a view selector, New button, and More Actions.
- Search and table fields include Date, Location, Expense Account, Reference #, Vendor Name, Paid Through, Customer Name, Status, and Amount. Allow selection, column visibility, sorting and widths.
- The More menu includes Sort by, Import Expenses, Export (all/current view), Preferences, Manage Custom Fields, Refresh List, and Reset Column Width.
- Saved-view creation includes required Name, favorite star, optional criteria rows with field/comparator/value and add/remove controls, available/selected columns with reorder, and view visibility.
- Import/export use a field mapping workflow and per-row import errors. Export includes a named template, mapping from source Expense fields to user-facing export labels, add/remove/reorder mapping rows, date range (All Expenses or Specific Period), decimal format choices (`1234567.89`, `1,234,567.89`, `1.234.567,89`), file format, PII option, and file-password controls where supported.
- Include empty states and ensure list counts and total values follow active view/search.

## Record Expense form

- Full-page form, with **Record Expense** and **Record Mileage** tabs, a close/cancel action, and fixed Save, Save and New, and Cancel buttons.
- Record Expense fields: Location; required Date; required Expense Account with search and Create Account; optional Itemize; required Amount with currency selector (INR shown in the recording); required Paid Through with search and account creation; required Expense Type radio (Goods/Services); SAC; Vendor lookup/search; required GST Treatment; required Source of Supply and Destination of Supply (state-code dropdown); Reverse Charge checkbox; Tax selector and Create Tax; Tax Inclusive/Tax Exclusive radios; required Invoice #; Notes (500 characters); Customer lookup/search; Reporting Tags; receipt drag/drop/upload panel (10 MB per file).
- Account modal: Account Type, Account Name, Make this a sub-account, Parent Account when checked, Account Code, Description (500 chars), account-type explanation, Save and Select, Cancel, and close.
- Tax modal: Tax Name, Rate (%), Tax Type (CGST, SGST, IGST, UTGST, Cess), Save, Cancel, and close.
- Account names are grouped by account type, with child accounts indented. Paid Through presents eligible cash/bank/payment accounts. Long lists need search and retain the selected value.
- GST Treatments include Registered Business - Regular, Registered Business - Composition, Unregistered Business, Consumer, Overseas, and SEZ. Source/Destination lists use Indian state/territory codes and names.
- Save validates required fields and numeric amounts, calculates tax according to the selected inclusive/exclusive mode, stores receipt attachments and links optional vendor/customer records.

## Record Mileage

- Include Employee (and the **Associate employees to expenses** preference), Date, Mileage Category, Default Unit, Distance, calculated Amount, Paid Through, Vendor, and receipt upload.
- Mileage Preferences include default mileage category, default unit, dated mileage rates, Add Mileage Rate, explanatory text about which rate applies by start date, Save and Cancel.

## Expense detail and related workflows

- Split list/detail view with close button. Detail actions include Edit, Make Recurring, PDF/Print, More Actions, and comments.
- Detail fields include expense amount/date, billable state, account, currency, paid-through account, reference, GST treatment, SAC, invoice number, vendor/customer, notes, receipts, journal, and transaction history.
- Show a bank-categorization warning when a bank-feed transaction is locked and provide an Uncategorize action before editing.
- Show/Hide PDF View. The expense voucher displays organization logo/name/address/GSTIN/contact, Expense title, date, reference, account, currency, paid-through, notes, amount summary, and Authorized Signature. Print should use the same expense data.
- Make Recurring opens a side panel with Profile Name, Repeat Every (frequency), Start On, Ends On, Never Expires, Reporting Tags, Save and Cancel.

## Shared consistency

- Reuse the existing app’s button, input, focus, modal, close, search-select, radio and checkbox patterns. Keep errors visible and preserve form values when switching tabs or opening inline dialogs.
- Do not introduce a different GST state list or account dropdown behavior from the existing Customers/Vendors modules.
- Keep all changes in Purchase Expenses and the shared API/schema needed to persist Expense records. Do not alter Items, Customers, Quotes, Sales Orders, Invoices, or Recurring Invoices.

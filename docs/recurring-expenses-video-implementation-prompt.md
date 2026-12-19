# Purchases → Recurring Expenses: video-derived implementation brief

## Scope

Use `Screen Recording 2026-12-19 083810.mp4` as the UI and interaction reference for a standalone **Purchases → Recurring Expenses** module. Build the recurrence profile flow only in Purchases. Keep Sales → Recurring Invoices separate. Reuse the existing Expense account, vendor, customer, location, GST, currency, and tax data. Do not silently lose fields when a profile generates an expense.

## Recurring Expenses list

- Add a Purchases sidebar entry named **Recurring Expenses** with a working New shortcut.
- The view selector is **All Profiles**, with All, Active, Stopped, Expired, favorite stars, and New View.
- Include New, More Actions, search, select all/row checkboxes, column settings, resizable columns, empty state, and list/detail navigation.
- Default list columns: Profile Name, Expense Account, Frequency, Next Expense Date, Status, Amount. Optional columns: Location, Vendor Name, Last Expense Date, Customer Name.
- Sort options and direction indicators. More Actions: Sort by; Import Recurring Expenses; Export Recurring Expenses; Export Current View; Refresh List.
- New View is a full-page editor with Name, Favorite, optional criteria (field/comparator/value, add/remove), and available/selected columns with reorder and search. Persist views locally.
- Empty state text and actions should explain periodic expense creation and include New Recurring Expense and Import Recurring Expenses.

## New/Edit Recurring Expense form

- Full-page editor with close X, fixed Save and Cancel buttons, preserved input values, and a visible validation banner.
- Fields and defaults: Profile Name*; Location (default Head Office); Repeat Every*; Start Date (default today, display the computed next creation date); Ends On; Never Expires (checked by default); Expense Account*; Amount* with currency selector default INR; Paid Through*; Expense Type* (Goods/Services); SAC; Vendor lookup/search; GST Treatment*; Source of Supply*; Destination of Supply*; Reverse Charge; Tax; Amount Is (Tax Inclusive/Tax Exclusive); Notes (500 characters); Customer Name lookup/search; Reporting Tags.
- Repeat Every choices include weekly, monthly, 2 months, 3 months, 6 months, yearly, 2 years, 3 years, and Custom. Custom allows a positive interval with day/week/month/year unit. Store frequency and interval so due dates advance correctly.
- Expense Account and Paid Through selectors are searchable, retain selected values, and show account type headings, sub-account indentation, and the full existing chart of accounts. Vendor and Customer lookups support search.
- GST treatment choices include Registered Business - Regular, Registered Business - Composition, Unregistered Business, Consumer, Overseas, SEZ, and Out Of Scope. State selectors show Indian state/territory codes and names. Tax selector searches existing taxes and retains tax rate/type.
- Save validates required profile name, start date, expense account, amount (> 0), Paid Through, GST treatment, and both supply values. Errors display in a closable light-red banner without clearing the form.
- Editing a recurring profile must not reset its next expense date unless the schedule itself is changed.

## Profile views and generated expenses

- Active, Stopped, and Expired filters reflect `is_active` and end date. Pause/resume and delete actions require usable confirmation/feedback.
- Detail view shows profile fields, schedule, next run date, last generated expense, and created expenses. Include Edit, Pause/Resume, Run Now when due, and Delete actions, plus a close button.
- A due profile creates a Purchases Expense using its date, location, account, amount/currency, paid-through account, expense type, vendor/customer, GST fields, tax inclusive mode, notes, tags, and billable flag. Do not create duplicate expenses for the same profile and recurrence period.
- If a profile is billable, keep that state available for the existing Expense → Invoice workflow. Do not create Sales invoices automatically.

## Import

- Import wizard has Configure, Map Fields, and Preview steps, a close X, drag/drop and Browse, maximum file size 25 MB, CSV/TSV/XLS support, character-encoding selector (UTF-8 and common legacy encodings), and downloadable CSV/XLS sample files.
- Map incoming headers to recurring-profile fields, auto-map matching labels, allow Ignore, and report row-level validation errors before import. Only valid rows are imported.

## Export and templates

- Export dialog includes Module (Recurring Expenses), All Recurring Expenses / Specific Period, Export Template, decimal format (1234567.89, 1,234,567.89, 1.234.567,89), CSV/XLS/XLSX, Include PII, File Protection Password, password visibility, minimum 12 characters with upper/lowercase, number, and symbol, and 25,000-row note.
- Template editor includes Template Name*, source field selector, export-file field label, drag reorder, add/remove rows, Save and Select, and Cancel. Seed the default mapping with Recurring Expense Name, Recurrence Frequency, Start Date, Expense Account, and Expense Amount.
- Export must honor the active view/range, chosen template, decimal format, PII choice, file format, and password. Support decrypting the app's own encrypted export on re-import.

## Shared consistency and storage

- Reuse existing button, form, modal, search-select, radio, checkbox, validation, and close patterns. Compare repeated controls with the Expense form and correct inconsistent versions within the shared Purchases workflows.
- Persist recurrence profiles in SQLite and extend the existing recurring-expense table with the Expense/GST/location fields needed to generate complete records. Keep schema changes additive and migrations repeatable.
- Do not change Items, Customers, Quotes, Sales Orders, Invoices, or Recurring Invoices.

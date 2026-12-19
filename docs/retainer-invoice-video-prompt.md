# Retainer Invoices — implementation prompt from the video

Use the uploaded `retainer inovice.mp4` as the visual and interaction source of truth. The recording is 41 seconds long; it was reviewed using 38 captured frames at roughly one-second intervals, with enlarged review of the customer chooser, form, list actions and import screen. Do not copy unrelated navigation products or change existing modules.

## List / empty state

- Add **Sales > Retainer Invoices** as its own page with the view selector **All Retainer Invoices**, a blue **+ New** action, and the three-dot actions menu.
- Empty state says **Get paid in advance.** and explains that a retainer collects advance payments from customers and can be applied to multiple invoices. Include **Create New Retainer Invoice** and **Import Retainer Invoices** actions.
- The actions menu contains **Sort by** (Created Time, Last Modified Time, Date, Retainer Invoice Number, Customer Name, Amount, Balance, Issued Date), **Import Retainer Invoices**, **Export**, **Preferences**, **Manage Custom Fields**, **Refresh List**, and **Reset Column Width**. Sorting shows direction and toggles when a sort is selected again.
- Search should find customer and retainer number. Show status, customer, number, date, amount, balance and issued date in the populated list; support opening a record and row selection/actions.

## New / edit retainer invoice

- Render a full-page form with a close **X**, a scrollable body, and a fixed footer containing **Save as Draft**, **Save and Send**, and **Cancel**. Footer also shows **PDF Template: Standard Template · Change**.
- Top fields, in this order: required searchable **Customer Name** chooser (dropdown has search, customer code/name, selected mark, **New Customer**, and an advanced-search button); **Location** chooser defaulting to Head Office; required **Retainer Invoice Number** (generated `RET-00001` style with number-settings gear); **Reference#** optional text; required **Retainer Invoice Date** date input; **Project Name** selector disabled until a customer is selected, with a note when no project can be associated.
- Editable detail rows have a **Description** text area and **Amount** number input. Include a row drag handle, **Add New Row**, and remove-row controls. Show **Sub Total**, **Round Off**, and **Total** and recalculate as values change.
- Lower fields: **Customer Notes** textarea and **Terms & Conditions** textarea. Show the payment-gateway notice and setup link, then the additional-fields note linking to Settings > Sales > Retainer Invoices.
- Save validates customer, number, date, and valid nonnegative row amounts, shows actionable field errors, and persists locally. Detail view exposes edit, clone, status, delete, history, remaining balance, and application of the retainer to eligible invoices without allowing applied funds to exceed either remaining balance or invoice balance.

## Import / export and preferences

- Import wizard has **Configure → Map Fields → Preview** steps. Configure accepts CSV/TSV/XLS-family files up to 25 MB, drag/drop or file selection, sample CSV/XLS download, encoding choices (UTF-8, UTF-16, ISO-8859-1/2/9, GB2312, Big5), and Page Tips. The Choose File split-button in the recording lists Attach From Desktop, Attach From Cloud, and Attach From Documents; cloud/documents are unavailable in this offline local app and should be shown as unavailable instead of silently pretending to work.
- Map source columns, preview row errors, then import valid rows. Export all or current view in CSV and XLSX. Preferences include default list view and number-series settings. Manage Custom Fields opens a clearly marked local placeholder until a custom-fields settings module exists.

## Implementation boundaries

- Keep Retainer Invoices separate from **Recurring Invoices**: retainers are advance balances; recurring invoices are scheduled billing profiles. Reuse existing customer, location, invoice and styling conventions without altering their calculations or data.
- Use SQLite migrations and seed the `RET-` number series. Keep data offline. Do not add or upgrade packages.
- The video ends in the Configure step; Map Fields and Preview are standard inferred completion screens, not visible video details. Do not claim email delivery or cloud file selection works in an offline local install.

# Recurring Invoices implementation prompt

Implement the existing Sales > Recurring Invoices menu as a local SQLite-backed module. Treat the recording at `C:\Users\HP\Videos\Screen Recordings\recursive invoice.mp4` as the visual and behavior reference. Keep the site's established vanilla JavaScript, Node built-in HTTP, SQLite, and visual styling patterns. Add no package and do not modify or regress other modules.

## List and actions

- Show an `All Recurring Invoices` view, a blue `+ New` action, and a `...` More Actions menu.
- Search recurring profiles by customer and profile name. Show an empty state with `Create New Recurring Invoice` and `Import Recurring Invoices` when there are no records.
- Support sorting by Created Time, Last Modified Time, Customer Name, Profile Name, Last Invoice Date, Next Invoice Date, and Amount, with direction indicators and repeat-click direction toggling.
- More Actions: Import Recurring Invoices; Export (all and current view, CSV/XLSX); Preferences; Refresh List; Reset Column Width.
- Persist records, list changes, status, last/next invoice dates, and generation history in the local SQLite database.

## New/edit recurring invoice form

- Full-page form with title, close X, sticky Save and Cancel, and PDF Template / Change control.
- Customer Name (required searchable customer picker and advanced search), Profile Name (required text), optional Order Number.
- Repeat Every (required select): Week, 2 Weeks, Month, 2 Months, 3 Months, 6 Months, Year, and Custom. Custom reveals a positive integer interval plus a searchable Day(s)/Week(s)/Month(s)/Year(s) unit selector.
- Start On (date, defaults to today); Ends On (date) and Never Expires checkbox (checked by default, disables end date when checked).
- Payment Terms searchable picker with existing payment terms; Salesperson searchable picker with manage/add salesperson dialog; Associate Project(s)/Hours section explains when there are no active projects; Subject textarea with helper tooltip.
- Repeatable item table with item search/select, quantity and rate numeric inputs, computed amount, row drag handle, row menu, Bulk Actions / show additional information, Add New Row / Add New Header, and Add Items in Bulk.
- Totals include Sub Total, Discount percentage, TDS selector, editable Adjustment label and numeric amount, Round Off total (No Rounding, nearest whole number, nearest incremental value with increment input), and Total.
- Customer Notes and Terms & Conditions textareas; attachment picker with size/quantity limits; payment-gateway setup notice and informational CTA; Additional Fields settings note.
- Footer preference reads `Create Invoices as Drafts` and has a settings control. Saving a profile is distinct from generating an invoice. Add Generate Now / Generate Due actions that create normal draft invoices through the existing invoice API, then advance the recurrence schedule and record the generated invoice. Do not send emails or make external payment calls in this offline app.
- Validate customer, profile, repeat interval, at least one valid item, dates, quantity and non-negative numeric rates. Show all errors in a dismissible light-red banner.
- Include record detail with customer, schedule, status, amount, last/next invoice dates, generated invoices and activity/history; actions include edit, clone, pause/resume, generate now, and delete with confirmation.

## Import/export

- Import wizard has Configure, Map Fields, and Preview steps, drag/drop and file chooser, CSV/TSV/XLSX support, sample CSV/XLSX templates, encoding selector (UTF-8, UTF-16, ISO-8859-1, ISO-8859-2, ISO-8859-9, GB2312, Big5), optional customer address mapping, page tips, column mapping, row-wise validation errors, cancel and import.
- Export all or current view as CSV and XLSX. Preserve Indian rupee values and dates.

## Implementation constraints

- Use a new SQLite migration for recurring invoice profiles, their line items, run/idempotency records, and preferences. Use existing customers, items, payment terms, salespersons, TDS and invoice APIs/schema where possible.
- Register the existing sidebar route and quick-create action with the new module. Keep recurring-invoice code and styles in separate additive files. No new packages.
- Verify syntax, API CRUD and generated invoice linkage, and use a browser to exercise list and form actions without leaving test data behind.

# Delivery Challans — build prompt from `delivery challan.mp4`

Review source video: `C:\Users\HP\OneDrive\Desktop\video content\delivery challan.mp4`. It is about 74 seconds. The recording was sampled across the clip (74 one-second frames); key custom-view, challan-form, status-view, and lifecycle screens were inspected at full size. Use the observed labels, fields, and workflow below as the source of truth.

## Delivery Challans list and view menu

- Add **Sales > Delivery Challans**, with the list title/view dropdown **All Delivery Challans**, a blue **+ New** button, a three-dot menu, search and list table.
- The view dropdown contains **All, Draft, Open, Delivered, Returned, Partially Invoiced, Invoiced, For Invoicing**. Each view has a favorite star. End the menu with **+ New View**.
- The empty screen says **Deliver Goods effectively!** and “Create, customize and print professional Delivery Challans”, with **CREATE DELIVERY CHALLAN** and the **Life cycle of a Delivery Challan** diagram.
- Required default columns: **Date**, **Delivery Challan#**, **Customer Name**, **Amount**. Available configurable columns include **Reference#**, **Status**, **Invoice Status**, and **Company Name**; include item/amount/date/customer fields where available. Let users search available columns, move columns between available/selected, and reorder selected columns.
- Add standard table search, row opening, selection, sorting, row actions, and column sizing. Show an informative empty state for a filtered view with no rows.

## Custom View builder

- Full-page **New View** screen with close X, required **Name**, **Mark as Favorite** checkbox, and **Define the criteria (if any)**.
- Each criterion has row number, **Select a field**, **Select a comparator**, value input, add-row (+), and remove-row (trash). Provide **Add Criterion**, **AND/OR** selector between multiple rows, editable **CRITERIA PATTERN** (example `( 1 AND 2 )`), and validation for malformed patterns.
- **Columns Preference** has searchable **AVAILABLE COLUMNS** and **SELECTED COLUMNS** panels. Date, Delivery Challan#, Customer Name, and Amount are required columns. Support moving/reordering optional columns.
- **Visibility Preference / Show this view** offers **Only Me**, **Only selected users**, and **Everyone**. Use **Save** and **Cancel** footer actions. Persist custom views and favorites locally and apply their criteria to the list.
- Criteria fields should include Delivery Challan Total, Customer Name, Order Date, Item Name, Item Description, CRM Potential ID, Currency, status, Reference#, Invoice Status, Company Name. Operators include equals, not equals, contains, does not contain, greater/less than, and empty/not-empty as appropriate to a field.

## New / edit Delivery Challan form

- Full-page form with close X and fixed footer **Save as Draft**, **Cancel**, and **PDF Template: Standard Template · Change**.
- **Customer Name*** searchable selector (“Select or add a customer”) with advanced-search button.
- **Delivery Challan#*** with generated number (example `DC-00001`) and number-settings gear.
- Optional **Reference#** text and required **Delivery Challan Date*** date input.
- Required searchable **Challan Type*** dropdown: **Supply of Liquid Gas**, **Job Work**, **Supply on Approval**, **Others**.
- **Item Table** columns: **Item Details**, **Quantity**, **Rate** (calculator/price helper), **Amount**. Item selection is searchable; default quantity 1. Support add/remove/reorder rows and **Add Items in Bulk**.
- **Reporting Tags** section, with add/select tags.
- Summary: **Sub Total**, **Discount** percent input (default 0), **Adjustment** label and amount input, and **Total (₹)**. Recalculate amounts as rows/discount/adjustment change.
- Lower fields: **Customer Notes** textarea; **Terms & Conditions** textarea; **Attach File(s) to Delivery Challan** upload control, maximum 5 files and 10 MB each; PDF template Change picker.
- Validate customer, challan number, date, challan type, item rows, quantities, and nonnegative rates. Keep entered values and show actionable errors when validation fails.

## Lifecycle and invoice connection

- **Case 1: Relocating Goods** — Create Delivery Challan → convert to **Open** → **Goods Delivered?** YES → **Mark as Delivered**; NO → **Mark as Returned**.
- **Case 2: Delivering Goods** — Create Delivery Challan → convert to **Open** → **Sale Completed?** YES → **Convert to Invoice** → **Mark as Delivered**. Partial completion supports **Invoice Partially** → **Record Partial Returns**.
- Persist challan and line history, delivered/returned quantities, and invoice links. Use the existing invoice service for invoice conversion. Do not add Delivery Challan inside the Invoice form or affect Recurring Invoices.
- Make transitions available only when valid, keep stock movements consistent, and never invoice/return more than the remaining challan quantity. Record status, invoice and return activity.

## Storage and boundaries

- Add SQLite migration/seed for the challan number series (`DC-`), challans, line rows, attachments, reporting tags, custom views/criteria and activity.
- Keep the current website style and local offline operation; no package upgrades. Cloud file attachment support is not visible in this recording, so only implement local upload unless another source supplies cloud requirements.
- Import/export actions are not exercised in the recording; if added to the three-dot list menu, label their behavior clearly and do not invent additional form fields.

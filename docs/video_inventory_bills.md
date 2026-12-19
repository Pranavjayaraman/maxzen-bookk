# Bill video inventory

Reference recording: `reference/videos/bill.mp4` (SHA-256 `BED8C58493C2CD29A7A2CA9A3508251E29238A9677D70E5442E23E8BAFE2FC96`). The original recording available in the user's video folder matches this file. It was extracted at 2 frames per second and all 211 extracted frames (frame 00000 through 00210, 0.0–105.0 seconds) were reviewed in chronological contact sheets. OCR was also run on each frame. No names, addresses, account numbers, phone numbers, e-mail addresses, GSTINs, or sample transaction values from the recording are reproduced here.

## Screen and control inventory

| State / coverage IDs | Visible screen and controls |
|---|---|
| BILL-001 | Purchases > Bills, list view headed **All Bills**. View picker includes All Bills, Draft, Pending Approval, Open, Overdue, Unpaid, Partially Paid, Paid, Void, and **New View**. A search control filters records. The row selection checkboxes include a select-all checkbox. |
| BILL-002 | Summary strip has **Total Outstanding Payables**, **Due Today**, **Due Within 30 Days**, and **OverDue Bills**, each with a rupee amount. |
| BILL-003 | Bills table columns appear in this order: selection checkbox, **DATE**, **LOCATION**, **BILL#**, **REFERENCE NUMBER**, **VENDOR NAME**, **STATUS**, **DUE DATE**, **AMOUNT**, **BALANCE DUE**. Bill numbers open the bill. Statuses visible include Draft, Open, Overdue, Partially Paid, Paid, and Void. |
| BILL-004 | List header has **New Bill**, a summary/calendar view switch, and **More Actions**. More Actions exposes Sort by (Created Time, Date, Due Date, Vendor Name, Amount, Balance Due, Last Modified Time), Import (Import Bills, Import Credit Notes, Fetch From Another Zoho Books), Export, Preferences, Refresh List. Export submenu contains Export Bills and Export Current View. Sort choice displays an ascending/descending arrow. |
| BILL-005 | **Bills Summary** switches to a monthly calendar. Month labels and previous/next controls are visible; bill entries can be selected from calendar dates. A list-view return control and New Bill button remain available. |
| BILL-006 | Bill detail opens in a split view: bill list at left and selected bill at right. Toolbar contains bill number/status, Edit, **Record Payment**, a more-actions menu, and a close button. Bill summary includes vendor, due date, balance, and linked Purchase Order context. |
| BILL-007 | Detail more-actions menu includes state-dependent actions such as Convert to Open, Mark as Paid, Mark as Void, Delete for draft, Create Vendor Credit, and Print/Download PDF. Activity/Journal content appears below the bill preview. |
| BILL-008 | Detail document/PDF preview shows organization header, **BILL**, bill number, bill/due dates, vendor address block, item table, totals, balance due, and a PDF-view toggle. Table labels are **#**, **Item & Description**, **HSN/SAC**, **Qty**, **Rate**, **Tax**, **Amount**. |
| BILL-009 | **New Bill** form is a full-page editor with close X and fixed footer. Fields: **Vendor Name*** (searchable picker), top-level **Location**, **Delivery Address*** (**Location / Customer** radio group, Change destination to deliver action, address textarea), **DELIVERY RECIPIENT GST DETAILS** with GSTIN, Business Legal Name and edit icon, **Bill#***, **Order Number**, **Bill Date*** (placeholder `dd/MM/yyyy`), **Due Date**, **Payment Terms** (default Due on Receipt), and checkbox **This transaction is applicable for reverse charge**. |
| BILL-010 | Vendor picker is a searchable dropdown; selecting a vendor supplies recipient details. Delivery address source choices are Location and Customer. The video shows the address change action. The full address picker list is not legible in the video. |
| BILL-011 | Form also shows **Subject** with info icon and placeholder “Enter a subject within 250 characters”. The transaction row contains **Warehouse Location** (default Head Office), **Selection Type** (default Multiple Location, info icon), and **At Transaction Level** dropdown. The entire set of alternative location/tax options is not legible. |
| BILL-012 | **Item Table** columns: item details, account, quantity, rate, tax, customer details, amount. Row actions include remove, **Add New Row** with dropdown arrow, **Add Landed Cost** with info icon, and **Bulk Actions**. A landed-cost row appears under **LANDED COST DETAILS** and offers a GST selector and **Eligible for ITC** edit control. Selecting an item populates related row details. Item/account/tax/customer picker menus are shown, but their full option lists are not all legible. |
| BILL-013 | Totals panel includes Sub Total, Discount, TDS/TCS selector and tax selector, Round Off, and Total. The displayed bill preview includes tax totals. The recording does not clearly establish the exact formula for each TDS/TCS choice; rates and final totals remain governed by the existing API tax calculation. |
| BILL-014 | Lower form fields include **Notes** (with “It will not be shown in PDF”), **Attach File(s) to Bill / Upload File** (maximum 5 files, 25 MB each), **Terms & Conditions**, and **Journal**. The editor footer has **Save as Draft**, **Save as Open**, **Cancel**, **PDF Template: Standard Template**, **Change**, and **Make Recurring**. |
| BILL-015 | Attempting to leave the editor shows confirmation **Leave this page?** with explanatory text and **Stay Here** / **Leave & Discard Changes** actions. The Bill form has a top-right X close control. |
| BILL-016 | **Record Payment** is a full-page workflow with close/back navigation. Fields shown: **Location**, **Payment Made In** (INR), payment-mode selector, **Payment Date**, **Payment #**, **Paid Through**, **Amount**, **Reference#**, **Notes**, and **Attachments**. Footer actions are **Save as Draft**, **Save as Paid**, and **Cancel**. |
| BILL-017 | Payment Mode dropdown shows Cash, Bank Transfer, Cheque, Credit Card, UPI, and petty cash; **＋ Add New** opens a Payment Mode modal. The modal has a Payment Mode name field, Save, and Cancel. |
| BILL-018 | Paid Through is a searchable account dropdown containing account groups and options. The full list is not reliably legible. Payment account choices depend on organization setup. |
| BILL-019 | Payment editor displays bank/payment integration information and payment mode/bank artwork; these informational provider marks do not create payment processing in the local/offline project. |
| BILL-020 | The active bill detail returns after payment workflow navigation. The video does not show an import mapping completion or a successful payment submission/receipt state. |

## Coverage checklist

| ID | Implemented | Notes |
|---|---|---|
| BILL-001 | Yes | Status view filters, search, row selection, and local New View builder are supported. |
| BILL-002 | Yes | KPI totals use SQLite bill balances and can be hidden or shown. |
| BILL-003 | Yes | Table has the recorded column order and selection controls. Column visibility can be customized; native table sizing remains browser-controlled. |
| BILL-004 | Partial | Sort, CSV export, refresh, column preferences, New View, and CSV/XLSX bill import with mapping and row errors are implemented. Import Credit Notes hands off to the existing Vendor Credits importer when loaded. “Fetch From Another Zoho Books” remains an offline integration placeholder. |
| BILL-005 | Yes | Monthly calendar with previous/next navigation and bill links. |
| BILL-006 | Yes | Split detail layout, bill actions, close control, and linked Purchase Order context are implemented. |
| BILL-007 | Yes | State actions, draft deletion, vendor-credit creation, and Print/Download PDF are wired to local APIs. |
| BILL-008 | Yes | On-page preview and Print/Download both use the selected template and shared document data model. |
| BILL-009 | Partial | Fields, GST details dialog, delivery address dialog, fixed footer, and number series are wired. Native date input is used; the visual format differs from the video’s locale presentation. |
| BILL-010 | Partial | Vendor, item, customer, and account options can be filtered with search fields; account choices are grouped by account type. These are paired with native selects rather than the reference’s integrated searchable picker menu. |
| BILL-011 | Partial | Warehouse, selection type, transaction tax, and subject controls exist. Full option lists are not legible in the recording, so the available local options are used. |
| BILL-012 | Yes | Add/remove item rows, item auto-fill, GST, customer/account fields, separate landed-cost rows, ITC flag, and a multi-item bulk picker all save to Bill lines. |
| BILL-013 | Partial | GST, TDS/TCS, discount, shipping, and round-off are included in bill totals. Exact full tax dropdown options and all formulas are not shown clearly in the recording. |
| BILL-014 | Yes | Notes disclaimer, 5 × 25 MB attachment selection and server limits, terms, journal, footer actions, PDF template picker, and Make Recurring profile creation are connected. |
| BILL-015 | Yes | Unsaved-change confirmation and close controls are implemented. |
| BILL-016 | Partial | Payment record form, modes, draft/paid actions, account allocation, and attachment upload exist. The reference’s provider graphics and payment # behavior are simplified for local storage. |
| BILL-017 | Yes | Payment modes are stored locally; Add New opens a save/cancel modal. |
| BILL-018 | Partial | Local bank/cash accounts populate searchable Paid Through controls. The account type group headings and selected option are present, but the control uses a search field paired with a native select. |
| BILL-019 | Assumed | External payment provider marks are informational only; external payment integrations are not available offline. |
| BILL-020 | Partial | Payment returns to the selected Bill; the reference does not show the successful receipt state. |

## Assumptions and limits

- **ASSUMED:** Dates use the browser's native date input and are displayed in the site's existing local date conventions; the recording's exact calendar picker behavior is not legible.
- **ASSUMED:** Existing SQLite bill/payment APIs and GST logic define the authoritative calculations where the recording does not show a complete formula.
- **ASSUMED:** Payment settlement and provider integrations remain local/offline; no external bank processing is represented as working.
- The reference displays real organization and counterparty data. Those values are intentionally omitted from this inventory and were not copied into the implementation.

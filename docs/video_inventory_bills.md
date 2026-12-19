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
| BILL-009 | **New Bill** form is a full-page editor with close X and fixed footer. Fields: **Vendor Name*** (searchable picker), **Delivery Address*** (Location / Vendor radio group, Change destination to deliver action, address textarea), **DELIVERY RECIPIENT GST DETAILS** with GSTIN, Business Legal Name and edit icon, **Bill#***, **Order Number**, **Bill Date*** (placeholder `dd/MM/yyyy`), **Due Date**, **Payment Terms** (default Due on Receipt), and checkbox **This transaction is applicable for reverse charge**. |
| BILL-010 | Vendor picker is a searchable dropdown; selecting a vendor supplies the recipient details. Location and vendor delivery address radio choices select the delivery source. The video shows the address change action. The full address picker list is not legible in the video. |
| BILL-011 | Form also shows **Subject** with info icon and placeholder “Enter a subject within 250 characters”. The transaction row contains **Warehouse Location** (default Head Office), **Selection Type** (default Multiple Location, info icon), and **At Transaction Level** dropdown. The entire set of alternative location/tax options is not legible. |
| BILL-012 | **Item Table** columns: item details, account, quantity, rate, tax, customer details, amount. Row actions include remove, **Add New Row** with dropdown arrow, **Add Landed Cost** with info icon, and **Bulk Actions**. Selecting an item populates related row details. Item/account/tax/customer picker menus are shown, but their full option lists are not all legible. |
| BILL-013 | Totals panel includes Sub Total, Discount, TDS/TCS selector and tax selector, Round Off, and Total. The displayed bill preview includes tax totals. The recording does not clearly establish the exact formula for each TDS/TCS choice; rates and final totals remain governed by the existing API tax calculation. |
| BILL-014 | Lower form fields include **Notes**, **Attachments** (upload files), **Terms & Conditions**, and **Journal**. The editor footer has **Save as Draft**, **Save as Open**, **Cancel**, **PDF Template: Standard Template**, **Change**, and **Make Recurring**. |
| BILL-015 | Attempting to leave the editor shows confirmation **Leave this page?** with explanatory text and **Stay Here** / **Leave & Discard Changes** actions. The Bill form has a top-right X close control. |
| BILL-016 | **Record Payment** is a full-page workflow with close/back navigation. Fields shown: **Location**, **Payment Made In** (INR), payment-mode selector, **Payment Date**, **Payment #**, **Paid Through**, **Amount**, **Reference#**, **Notes**, and **Attachments**. Footer actions are **Save as Draft**, **Save as Paid**, and **Cancel**. |
| BILL-017 | Payment Mode dropdown shows Cash, Bank Transfer, Cheque, Credit Card, UPI, and petty cash; **＋ Add New** opens a Payment Mode modal. The modal has a Payment Mode name field, Save, and Cancel. |
| BILL-018 | Paid Through is a searchable account dropdown containing account groups and options. The full list is not reliably legible. Payment account choices depend on organization setup. |
| BILL-019 | Payment editor displays bank/payment integration information and payment mode/bank artwork; these informational provider marks do not create payment processing in the local/offline project. |
| BILL-020 | The active bill detail returns after payment workflow navigation. The video does not show an import mapping completion or a successful payment submission/receipt state. |

## Coverage checklist

| ID | Implemented | Notes |
|---|---|---|
| BILL-001 | Yes | View filtering and New View prompt are supported. |
| BILL-002 | Yes | KPI totals are calculated from SQLite bill balances and may be hidden/shown. |
| BILL-003 | Yes | List has matching column order and selectable rows. |
| BILL-004 | Partial | Sort/export/refresh work. Preferences currently gives a message; import actions are shown but do not import data. |
| BILL-005 | Yes | Monthly summary calendar with bill links. |
| BILL-006 | Yes | Split view and primary actions implemented. |
| BILL-007 | Partial | Status changes, draft delete, and print work; Vendor Credit action is informational. |
| BILL-008 | Partial | Split detail has a local bill preview; Print/Download uses the shared PDF template renderer with organization profile and Bill templates. In-pane preview is not yet driven by the selected template config. |
| BILL-009 | Partial | Main fields and fixed footer implemented; the GST recipient edit icon and full date-picker format behavior remain simplified. |
| BILL-010 | Partial | Vendor select and address fill work; full searchable picker and address selection popup are not implemented. |
| BILL-011 | Partial | Fields are present; complete video option lists were not legible. |
| BILL-012 | Partial | Item row, account/tax/customer selection, adding/removing rows work; dedicated Bulk Actions and landed-cost workflows remain simplified. |
| BILL-013 | Partial | GST, TDS, TCS, discount, shipping, and round-off values calculate via API; full tax selection details should be confirmed from a clearer recording. |
| BILL-014 | Partial | Notes, attachments, terms, journal and footer actions exist; Make Recurring shows a link message rather than creating a profile. |
| BILL-015 | Yes | Unsaved-change confirmation and close controls implemented. |
| BILL-016 | Yes | Payment creation/allocation, draft path, attachments, and account selection work. |
| BILL-017 | Yes | Payment mode choices and persistent Add New Payment Mode modal are supported. |
| BILL-018 | Partial | Account selector is populated from the local chart of accounts; searchable grouped account control is not implemented. |
| BILL-019 | Assumed | External payment integrations are informational and cannot operate offline. |
| BILL-020 | Partial | Returning to selected bill works; completion/receipt state is not shown by reference recording. |

## Assumptions and limits

- **ASSUMED:** Dates use the browser's native date input and are displayed in the site's existing local date conventions; the recording's exact calendar picker behavior is not legible.
- **ASSUMED:** Existing SQLite bill/payment APIs and GST logic define the authoritative calculations where the recording does not show a complete formula.
- **ASSUMED:** Import, advanced vendor/account pickers, custom payment-mode creation, and recurring-bill creation may be connected in later focused work; no incomplete operation is represented as a successful import or integration.
- The reference displays real organization and counterparty data. Those values are intentionally omitted from this inventory and were not copied into the implementation.

# Recurring Bills video inventory

Reference: `C:\Users\HP\Videos\Screen Recordings\Screen Recording 2026-12-19 152238.mp4` (113.37 seconds). Extracted at 2 frames per second; all 227 frames (0.0–113.0 seconds) were reviewed in chronological contact sheets. The recording contains real vendor and organization details. They are intentionally omitted here and are not used as app data.

## Screens and coverage checklist

| ID | Video state and visible requirements |
|---|---|
| RBV-001 | Purchases > Recurring Bills list. Header view is **All Recurring Bills**. New button and ellipsis More Actions at upper right. Empty-state title **Create. Set. Repeat.**, text about paying vendors on time by creating recurring bills, **CREATE RECURRING BILL** button, and **Import Recurring Bills** link. Lower life-cycle diagram: Routine Purchase → Create Recurring Profile → Generated Bill → Record Payment, followed by three explanatory bullets. |
| RBV-002 | View dropdown contains **All**, **Active**, **Stopped**, **Expired**, star/favorite controls and **New View**. |
| RBV-003 | New View page has **Name***, **Mark as Favorite**, criteria builder (**Select a field**, **Select a comparator**, value, add/remove criterion, **Add Criteria**), Column Preferences with available **Location**, **Last Bill Date** and selected **Vendor Name***, **Profile Name***, **Frequency***, **Next Bill Date***, **Status***, **Amount***. Visibility Preference choices: **Only Me**, **Only Selected Users & Roles**, **Everyone**. Save, Cancel, close X. |
| RBV-004 | More Actions opens **Sort by**, **Import Recurring Bills**, **Export**, **Refresh List**. Export submenu provides **Export Recurring Bills** and **Export Current View**. |
| RBV-005 | Export dialog has module selector (Recurring Bills), All Recurring Bills / Specific Period choice, Export Template selector, Decimal Format selector, Export File Format radios (CSV, XLS, XLSX), Include Sensitive Personally Identifiable Information (PII) checkbox, File Protection Password input and Export/Cancel buttons. A note describes the export record limit and password use. |
| RBV-006 | Import page title **Recurring Bills - Select File**, progress steps Configure → Map Fields → Preview, drag-and-drop area, Choose File split button, maximum file size 25 MB, CSV/TSV/XLS formats, sample-file download, Character Encoding selector default **UTF-8 (Unicode)** with info icon, Page Tips and accepted GST treatment format link. |
| RBV-007 | New Recurring Bill full-page form has top close X and fixed Save / Cancel footer. First group: **Vendor Name*** searchable vendor picker with search, vendor rows (display name, vendor number, company/email/address metadata), selected highlight and **New Vendor**; **Location** (default Head Office). |
| RBV-008 | **Delivery Address*** with **Locations / Customer** radios, address block and **Change destination to deliver** action. **DELIVERY RECIPIENT GST DETAILS** block shows GSTIN and Business Legal Name with edit icon. Address change opens searchable saved-address options. GST edit popup includes GSTIN, Unregistered Person checkbox, Business Legal Name, Business Trade Name, Update and Cancel. |
| RBV-009 | Recurrence fields: **Profile Name***; **Repeat Every*** selector (Week, 2 Weeks, Month, 2 Months, 3 Months, 4 Months, 6 Months, Year, 2 Years, 3 Years, Custom); **Start On** (date displayed dd/MM/yyyy); **Ends On** date (placeholder dd/MM/yyyy) and checked-by-default **Never Expires**; **Payment Terms** defaults to Due on Receipt. |
| RBV-010 | Payment Terms menu includes Due on Receipt and day-based choices (the scrolled list shows Net 15, Net 30, Net 45, Net 60) and **+ New Payment Term**. New Payment Term popup has **Term Name***, **Due After*** numeric field with Days suffix, Save and Cancel. |
| RBV-011 | Checkbox **This transaction is applicable for reverse charge**. Transaction controls: **Warehouse Location** (Head Office), **Selection Type** (Multiple Location; menu includes Single Location and Multiple Location, with info icon), **At Transaction Level** tax selector. |
| RBV-012 | Item Table columns: **ITEM DETAILS**, **ACCOUNT**, **QUANTITY**, **RATE** (rate helper icon), **TAX**, **CUSTOMER DETAILS**, **AMOUNT**; row item search/select, account picker, quantity, rate, tax picker, customer picker, row handle. **Bulk Actions** link. **Add New Row** split control and **Add Landed Cost** with info icon. |
| RBV-013 | Totals show **Sub Total**, **Discount** with percent/amount controls, **TDS** selector, **ROUND-OFF** amount, **Total**. |
| RBV-014 | Lower **Notes** textarea and small note that it will not be shown in PDF. Form stays scrollable while Save/Cancel footer remains fixed. |
| RBV-015 | Vendor dropdown, location menu, repeat schedule, payment terms, delivery saved-address menu, GST editor and transaction controls were inspected in their open states. The video does not expose the full list of every vendor/address/tax option; organization-specific values are not transcribed. |

## Coverage status

Implementation status is tracked in the completion report after the recurring-bill update. Dropdown values that are organization-specific or unreadable across the recording are treated as setup data, not invented sample records.

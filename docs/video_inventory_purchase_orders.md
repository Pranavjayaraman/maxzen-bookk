# Purchase Orders video inventory

Source: `Screen Recording 2026-12-19 085026.mp4` (755 frames), extracted at 0.5-second intervals. Original names, emails, numbers, and other tenant data are omitted. `reference/videos/` and extracted frames stay outside Git. `Screen Recording 2026-12-19 083810.mp4` is a Recurring Expenses recording and is catalogued separately.

## Captured states and observed controls

### 085026

- Frames 1–60: Purchases > Purchase Orders list. Title `All Purchase Orders`; `+ New`, `...`; columns include row checkbox, Date, Location, Purchase Order#, Reference#, Vendor Name, Status, Billed Status, Amount. Rows show statuses such as Draft, Issued, Closed and billed labels `Yet to be billed` / `Billed`. Sample tenant rows intentionally omitted.
- Frames 61–150: View dropdown. Options observed in order: All, Draft, Pending Approval, Approved, Issued, Billed, Partially Billed, Closed, Canceled, New View. Each view has a favorite star. Dropdown has a scrollbar.
- Frames 151–210: New View builder. `Define the criteria (if any)`, numbered criteria row, `Select a field`, `Select a comparator`, value field, add and delete icons, `Add Criterion`; Columns Preference with Available Columns search and Selected Columns. Required selected columns shown: Date, Purchase Order#, Vendor Name, Status, Amount. Other visible available columns: Location, Reference#, Billed, Delivery Date, Company Name, Created By, Expected Delivery Date, Received. Visibility preference: Only Me, Only Selected Users & Roles, Everyone. Sticky Save/Cancel and close X.
- Frames 211–270: More Actions and sort submenu. Sort choices observed: Created Time, Date, Purchase Order#, Vendor Name, Amount, Delivery Date, Last Modified Time. More Actions: Sort by, Import Purchase Orders, Export, Preferences, Manage Custom Fields, Refresh List.
- Frames 271–337: Export Purchase Orders modal. Information says CSV, XLS, XLSX. Module dropdown with searchable options, including Recurring Expenses, Purchase Orders, Bills, Bill Payments, Recurring Bills, Vendor Credits, Applied Vendor Credits. Export scope All Purchase Orders / Specific Period; Export Template; Decimal Format; file format CSV/XLS/XLSX; PII checkbox; File Protection Password requiring at least 12 characters including uppercase, lowercase, number and special character; limit 25,000 rows; Export/Cancel and X.


## Coverage checklist (provisional; complete before declaring video fidelity)

| ID | Observed requirement |
|---|---|
| PO-L01 | All Purchase Orders list, title, New and More Actions |
| PO-L02 | Exact visible columns, selection controls, status and billed-status labels |
| PO-V01 | Ordered list-view filters and favorite stars |
| PO-V02 | New View criteria controls and Add Criterion |
| PO-V03 | Available/Selected Columns search and required default columns |
| PO-V04 | Share visibility options, Save, Cancel, close |
| PO-M01 | Sort menu options and direction indicator |
| PO-M02 | Import, Export, Preferences, custom fields and refresh actions |
| PO-E01 | Export module dropdown and search |
| PO-E02 | Export scope, template, decimal and file-format controls |
| PO-E03 | PII, password rules, export limit, Export/Cancel/X |
| PO-F01 | New/Edit PO form and field-level choices from full source review |
| PO-D01 | PO detail, status flow, tabs, comments, files and PDF preview from full source review |

## Uncertainty

- PO-F01 and PO-D01 remain untranscribed from the frame sequence at this point. Do not treat the coverage table as complete.
- Exact sort direction defaults, comparator choices, full module dropdown list, export templates and form field options require review of the corresponding open-control frames.
- `Canceled` is the spelling shown by the view dropdown; schema status spelling may remain `cancelled` and should be mapped explicitly.

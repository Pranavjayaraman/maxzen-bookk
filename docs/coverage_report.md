# Video implementation coverage

This report covers the requested Purchase Orders and Recurring Invoices work, the added shared PDF templates area, and local verification. The video footage is the reference where it shows the control. Requirements not visible in the recording are marked **ASSUMED**. Source footage and extracted frames remain ignored and are not included in Git.

| ID | Implemented | File | Note |
|---|---|---|---|
| PO-L01 | Yes | `public/purchase-orders-module.js` | List, search, status views, selection and sorting; default `All Purchase Orders` view now includes all records. |
| PO-L02 | Yes | `public/purchase-orders-module.js` | Date, Location, Purchase Order#, Reference#, Vendor, Status, Billed Status, Amount. |
| PO-V01 | Partial | `public/purchase-orders-module.js` | Video status choices exist; favorite stars and persisted custom views are incomplete. |
| PO-V02 | Partial | `public/purchase-orders-module.js` | New View saves a filter, column set and visibility locally. Multiple criteria, Add Criterion, and account/user sharing remain. |
| PO-V03 | Yes | `public/purchase-orders-module.js`, `public/purchase-orders-module.css` | Columns can be shown/hidden, persist locally, and be resized in the table header. |
| PO-V04 | Partial | `public/purchase-orders-module.js` | Save/Cancel and visibility choices are present; selected-user/role permissions are not connected. |
| PO-M01 | Yes | `public/purchase-orders-module.js` | Sort fields and ascending/descending arrow. |
| PO-M02 | Partial | `public/purchase-orders-module.js` | Export works as CSV; import mapping, preferences and custom fields are placeholders. |
| PO-E01 | Partial | `public/purchase-orders-module.js` | Export is limited to the current CSV shape; module selector is not present. |
| PO-E02 | No | `public/purchase-orders-module.js` | Export scope/template/decimal options are not implemented. |
| PO-E03 | No | `public/purchase-orders-module.js` | PII/password protection and row-limit UI are not implemented. |
| PO-F01 | Partial | `public/purchase-orders-module.js`, `purchases-api.js`, `migrations/024_purchase_order_video_fields.sql` | Vendor, address recipient, GST, dates, terms, shipment preference, warehouse, grouped account picker with New Account modal, lines, withholding, totals, notes, attachments and template selection exist. Creatable shipment preference, advanced vendor/customer search, number-series popup, bulk item modal, and full error banners remain simplified. |
| PO-D01 | Partial | `public/purchase-orders-module.js` | Split view, status actions, activity, comments, attachments, related documents and PDF/Print are present; exact status transitions and full PDF layout need visual validation. |
| PO-STOCK | Yes | `purchases-api.js` | Saving a Purchase Order does not change stock on hand. |
| RI-L01 | Partial | `public/recurring-invoices-module.js` | List, view, search, actions and columns exist; compare every option with the full frame inventory before marking complete. |
| RI-L02 | Yes | `public/recurring-invoices-module.js` | Visible list columns from `recursive invoice.mp4` are represented. |
| RI-L03 | Partial | `public/recurring-invoices-module.js` | Sort menu is implemented; low-contrast choices need direct visual confirmation. |
| RI-L04 | Partial | `public/recurring-invoices-module.js` | Import/export/preferences/refresh/reset controls exist; not every action has been exercised. |
| RI-F01 | Partial | `public/recurring-invoices-module.js` | Video-visible top fields and defaults are present. The source ends before the lower form. |
| RI-F02 | Partial | `public/recurring-invoices-module.js`, `recurring-invoices-api.js`, `migrations/025_recurring_invoice_occurrences.sql` | Occurrence cap added as **ASSUMED** from the task request; lower form sections need browser review. |
| RI-D01 | Partial | `public/recurring-invoices-module.js` | Existing profile actions and generated invoices are present; no detail page is shown in the recording. |
| RI-T01 | Partial | `public/pdf-templates-module.js` | Template picker and shared print renderer exist; the recording only shows a template-change link. |
| C-INPUTS | Partial | `docs/consistency_report.md` | Repeated controls and implementation differences are documented. Shared-control replacement and browser behavior tests remain. |
| D-TEMPLATES | Partial | `public/pdf-templates-module.js`, `pdf-templates-api.js`, `migrations/026_pdf_templates.sql` | Five document types, four system templates each, editor, organization profile, logo upload, print preview, defaults, clone/delete and print rendering exist. Full field parity, Locations integration and per-customer association still need completion. |
| E-API | Yes | Manual HTTP checks | Root page and module APIs returned HTTP 200, including Items, Customers, Quotes, Sales Orders, Invoices, Recurring Invoices, Vendors, Purchase Orders, Expenses, Bills and Vendor Credits. |
| E-JS | Yes | Changed JavaScript files | `node --check` passed. |
| E-UI | Partial | — | A browser automation launch was blocked by the local execution policy, so visual click-through and print preview verification could not be completed here. |
| E-TESTS | No | — | No existing test files or test script were found; financial and scheduler test coverage remains to be added. |

## ASSUMED details

- `End after occurrences` for recurring invoices is required by the task but not shown before the recurring-invoice recording ends.
- PDF editor industry options and the four seeded template names/configurations come from the written task, not an opened template-editor state in the videos.
- The template editor's sample preview uses neutral sample content; no real tenant data from source videos is copied.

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

## Recurring Bills video coverage (Screen Recording 2026-12-19 152238.mp4)

| ID | Implemented | File | Note |
|---|---|---|---|
| RBV-001 | Yes | `public/recurring-bills-video.js`, `.css` | All Recurring Bills list, video empty state, lifecycle summary, create and import actions. |
| RBV-002 | Partial | `public/recurring-bills-video.js` | Built-in view list, favorites and local custom views; favorite star state is local to this browser. |
| RBV-003 | Partial | `public/recurring-bills-video.js` | Criteria, columns and visibility choices are available; only criteria and visibility choice labels persist locally, no user/role permissions exist. |
| RBV-004 | Yes | `public/recurring-bills-video.js` | Sort, Import, Export submenu and Refresh List. |
| RBV-005 | Partial | `public/recurring-bills-video.js` | Export modal, all/current view, date range, CSV/XLS/XLSX selectors and PII/password controls. CSV and XLSX downloads work; XLS and password-protected export are unavailable in the current offline helpers. |
| RBV-006 | Partial | `public/recurring-bills-video.js` | Configure → Map Fields → Preview, sample CSV, UTF encoding selector and row errors. CSV/TSV/XLSX parsing is supported; binary legacy XLS parsing is unavailable without a compatible installed reader. |
| RBV-007 | Yes | `public/recurring-bills-video.js` | Full-page form, searchable vendor picker, New Vendor action and Location selector. |
| RBV-008 | Partial | `public/recurring-bills-video.js`, shared Bill controls | Delivery address modes, destination editor, and reusable GST details editor. Delivery address is entered in a textarea; saved-address options depend on available party data. |
| RBV-009 | Yes | `public/recurring-bills-video.js` | Schedule list, start/end dates, default Never Expires, profile name and payment terms. |
| RBV-010 | Yes | `public/recurring-bills-video.js` | Existing terms plus New Payment Term modal, saved through the existing endpoint. |
| RBV-011 | Partial | `public/recurring-bills-video.js` | Reverse-charge, warehouse, selection and tax-level controls persist in the profile template. Some organization-specific choices were not legible in the video. |
| RBV-012 | Yes | `public/recurring-bills-video.js`, `public/bills-module.js`, `public/bills-enhancements.js` | Bill line editor, account/item/customer pickers, bulk items, landed-cost row, add/remove lines and GST selectors reuse shared Bill logic. |
| RBV-013 | Partial | `public/recurring-bills-video.js`, `public/bills-module.js` | Discount, TDS/TCS selection, round-off and total calculation. Video-specific GST split behavior remains the same as existing Bill totals. |
| RBV-014 | Yes | `public/recurring-bills-video.js` | Notes text and fixed Save/Cancel footer. |
| RBV-015 | Partial | `public/recurring-bills-video.js` | Dropdowns and dialogs are wired; options based on real organization data come from local database setup and were not copied from the recording. |

**ASSUMED:** recurring profiles retain video-only form fields in the existing `template_json` column, avoiding a database migration. User/role view sharing, encrypted export, and legacy `.xls` support are not provided by this offline build.

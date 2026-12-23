# Print, PDF and Email Sharing Audit

Date: 2026-12-22. Tests use synthetic `[TEST]` data. The local live database was only queried for template/profile configuration; lifecycle tests used isolated SQLite files.

## Verified output paths

| Document / section | Template/output path | Print/PDF | Email/Gmail | Result / limit |
|---|---|---|---|---|
| Sales → Quotes | Shared PDF template renderer | Preview and headless browser PDF generated | Shared Gmail draft composer | PASS: template default exists; preview/PDF contain organization, test customer, item, INR total. Gmail recipient/subject/body and PDF callback verified; manual attach is required. |
| Sales → Sales Orders | Shared PDF template renderer | Preview and headless browser PDF generated | Shared Gmail draft composer | PASS with same checks; manual attach is required. |
| Sales → Invoices | Shared PDF template renderer | Preview and headless browser PDF generated | Shared Gmail draft composer | PASS with same checks; manual attach is required. |
| Purchase → Purchase Orders | Shared PDF template renderer | Preview and headless browser PDF generated | No shared email action found in source inventory | PASS print content. Fixed party selection to prefer vendor for purchase documents. |
| Purchase → Bills | Shared PDF template renderer | Preview and headless browser PDF generated | No shared email action found in source inventory | PASS print content. Vendor selection fix applies here too. |
| Sales → Payments Received | Custom payment receipt slip | Browser print popup path found | Shared Gmail draft; PDF callback points to receipt print | Source path located; not end-to-end tested through the print dialog/Gmail. Manual attach is required. |
| Purchase → Payments Made | Custom payment slip | Browser print popup path found | Shared Gmail draft; PDF callback points to slip print | Source path located; not end-to-end tested through the print dialog/Gmail. Manual attach is required. |
| Purchase → Expenses | Custom expense voucher | Browser print popup path found | No shared Gmail action found in source inventory | Source path located; print output not end-to-end tested. |
| Inventory → Packages | Custom package slip | Print menu invokes browser print | No email action found in source inventory | Source path located; not end-to-end tested. |
| Inventory → Shipments | Custom shipment slip | Print menu invokes browser print | Gmail draft now invokes shipment slip print callback | Callback added; source syntax verified. Gmail still requires the user to save and attach the PDF manually. Shipment-specific rendered PDF content is not yet browser-tested. |
| Sales → Delivery Challans | Custom PDF template editor/gallery exists | Print/download action not proven in this run | No shared email action found in source inventory | Pending end-to-end check. |
| Sales → Credit Notes | Detail page lacks a shared renderer route in this audit | `window.print()` style path is not verified | No shared email action found | Pending. |
| Purchase → Vendor Credits | Direct `window.print()` action | Not verified as a document-only print | No shared email action found | **Likely prints full app UI:** needs a dedicated slip/render path. |
| Sales → Retainer Invoices / Recurring Invoices | Templates/actions appear partial or placeholder | Not verified end-to-end | No shared Gmail action found in source inventory | Pending. |
| Purchase → Recurring Expenses | List/profile module | No slip output found | No email action found | No print/email output located. |

## Automated checks run

- `scripts/pdf_output_smoke_check.cjs`: five shared document types (Quote, Sales Order, Invoice, Purchase Order, Bill), each with four templates on local server. Exactly one default template per type. Preview contains organization name/logo, party, test line item and INR total.
- CDP `Page.printToPDF` created non-empty PDF bytes for each of those five types. This checks browser PDF generation from the common renderer; it does not test a user's OS print dialog or physical printer.
- After the shipment callback fix, `node --check` passed for `public/shipments-module.js` and `public/email-composer.js`; the shared PDF/Gmail smoke passed again.
- Gmail composer check verified its PDF callback, recipient, subject, manual-attachment guidance and closes after opening the Gmail draft URL. No Gmail account was logged into; no message was sent and the composer intentionally requires attaching the saved PDF in Gmail.
- Full isolated workflow suite passed 26/26, including this PDF/email output smoke and the existing attachment upload/download/delete test.

## Known output issue fixed

The shared renderer originally selected `customer.display_name` before `vendor.display_name` for every document. If both objects were present, Purchase Orders and Bills could show the customer in the Vendor block. `public/pdf-templates-module.js` now chooses the vendor for those document types. The PDF smoke test caught and verified this.

The shipment Gmail composer did not pass a document callback and fell back to printing the whole page. It now calls `window.print()` with a shipment-specific title while the shipment module's print stylesheet isolates the slip.

## Still open

- Test all custom slip types (payments received/made, expenses, package, shipment, delivery challan, credit note, vendor credit) by generating PDF bytes and inspecting expected fields.
- Add or fix missing email paths consistently. Gmail currently opens a draft; it does not attach/send a PDF automatically. Shipments currently lack a real slip callback in the composer.
- Verify preview / print / download / Gmail draft use identical template data and logo/address after editing organization profile. PDF/email equivalents for every module remain unverified.

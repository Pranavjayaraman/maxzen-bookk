# Inventory Package video review

Source: `Screen Recording 2026-12-21 152311.mp4` (302.333 seconds). Reviewed the extracted 605 frames at 0.5-second intervals in order; grouped repeated, unchanged states while recording the controls below. Extracted frames and contact sheets remain temporary and are not included in git.

## Visible workflow

- Packages board with three lanes: Packages / Not Shipped, Shipped Packages, and Delivered Packages. Header actions include refresh, New Package, and More Actions.
- Package cards show customer, package number, Sales Order number, package date, quantity, and status. Shipped cards also show carrier and tracking details.
- Card actions: Ship Manually, Ship via Carrier, Print Package Slip, Download Package Slip, Delete Package Slip. Shipped packages offer shipment status updates and marking delivered.
- More Actions includes sorting by Package Date, Package#, Carrier, Sales Order#, Shipment Date, Customer Name, Quantity, Created Time, and Last Modified Time; Import Packages, Export Packages, Import Shipments, Export Shipments, and refresh.
- New Package has customer and Sales Order selectors, package date, package details, order items, notes, close, Save, and Cancel. The selected Sales Order supplies the package item rows.
- The package detail has Edit, Ship, PDF / Print, an overflow menu, a package slip preview, Ship To information, a table with # / Item & Description / HSN-SAC / Qty, package notes, and shipment details when shipped.
- Export dialog shows module, all/current-view scope, decimal format, CSV/XLS/XLSX formats, file password, Serial Numbers option, and a 25,000 row notice.
- Import setup shows file drop/Browse, a 25 MB limit, CSV/TSV/XLS/XLSX formats, sample template, auto-generate package number, UTF-8 encoding, and Next into column mapping/preview.
- Shipment status popup has Status, Shipment Notes, date and time, Update, Cancel, and close. Edit Shipment has Package, Shipment Order, Ship Date, Carrier, Tracking#, Tracking URL, Shipping Charges, Notes, delivered checkbox, notification area, Save and Cancel.

## Implementation coverage

| ID | Video state | Implementation |
| --- | --- | --- |
| PKG-001 | Three-lane package board and header actions | Implemented |
| PKG-002 | Package card fields and status actions | Implemented |
| PKG-003 | More Actions sort/import/export | Implemented |
| PKG-004 | New Package tied to customer and Sales Order | Implemented |
| PKG-005 | Sales Order item quantities copied to package | Implemented with remaining-quantity validation |
| PKG-006 | Package split detail and package slip | Implemented |
| PKG-007 | Manual shipment and shipment status | Implemented |
| PKG-008 | Import packages and import shipments | Implemented for CSV/TSV/XLSX; mapping uses recognized column headings |
| PKG-009 | Export package/shipment data | Implemented for CSV/XLS/XLSX |

## ASSUMED / not legible in the recording

- New Package field labels for package dimensions and weight were too faint to read. `Package Type`, Length, Width, Height, Weight, and their units are ASSUMED from the visible form layout and common package details.
- The recording did not show a usable Sales Order selection while creating a package, so exact empty-state and selected-order field behavior beyond the clearly visible customer/order relationship is ASSUMED.
- The full list of status choices and exact wording on the status-update timestamp control were not all readable. The implementation uses the legible shipment statuses and a local date/time input.
- Carrier integrations and email notification delivery are not available in this offline app. Ship via Carrier explains this and directs the user to manual shipment entry.
- CSV and XLSX import/export are supported locally. Legacy binary XLS import and password-protected exports are not implemented; no dependency was installed or upgraded for those formats.

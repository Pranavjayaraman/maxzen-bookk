# Inventory Shipment video review

Source: `Screen Recording 2026-12-21 152543.mp4`, duration 128.3 seconds. Reviewed 257 frames at 0.5-second intervals in order. Temporary extracted frames/contact sheets are ignored and are not part of the application.

## Screens and controls observed

- All Shipments list: All Shipments view menu with search and favorites; `Type: All` filter with All, Carrier, Manual, Aggregators; More Actions; New and its dropdown; EasyPost usage link; column controls; select-all/row checkboxes.
- Table columns in order: checkbox, Date, Shipment Order#, Customer Name, Sales Order#, Package#, Carrier, Tracking#, Status. Shipment number opens the split detail.
- Status view values: All, Shipped, In Transit, Out For Delivery, Failed Delivery Attempt, Customs Clearance, Ready For Pickup, Delayed, Delivered, Delivered to PO, White Glove Delivery, Delivered from Pick Up Point.
- New View uses the shared full-page editor with Name*, favorite, criteria rows, available and selected columns, visibility choices Only Me / Only Selected Users & Roles / Everyone, Save, Cancel, and close.
- Shipment detail: Edit, Send Email, PDF/Print, Mark as Delivered or Update Shipment Status, overflow Delete Shipment, attachment/comment icons, Packages and Associated sales orders links, Shipment Details card, tracking link, and print preview.
- New Shipment: Customer Name; Sales Order#*; Package#*; Shipment Order#* with number settings; Ship Date*; Carrier* (`Select or type to add`); Tracking#; Tracking URL; Shipping Charges (if any), INR; Notes; Shipment already delivered; conditional Delivered On date and time; disabled Send Status Notification with warning; Save, Cancel, and close. A `Switch to carrier shipment` link appears at the top.
- Shipment status update offers status, shipment notes, date, time, Update, Cancel, and close.
- Shipment print preview displays logo/organization details, shipped/delivered ribbon, Shipment Order number, shipment date, carrier, tracking number, Ship To, Sales Order/order date/total quantity, Place of Supply, and an item table (#, Item & Description, HSN/SAC, Qty), plus PDF template controls.

## Implementation coverage

| ID | State | Result |
| --- | --- | --- |
| SHP-001 | Shipment list, rows, status and type filtering | Implemented, backed by package shipment fields |
| SHP-002 | Shared New View editor | Implemented |
| SHP-003 | Customer → Sales Order → Package selectors | Implemented |
| SHP-004 | Shipment number series and settings | Implemented |
| SHP-005 | Carrier/tracking/charges/notes and already-delivered fields | Implemented |
| SHP-006 | Split detail, tracking, status flow and delete | Implemented |
| SHP-007 | Shipment order print preview and shared email composer | Implemented |
| SHP-008 | Import/Export and preferences | CSV/TSV/XLSX imports; CSV export; preferences placeholder |

## ASSUMED / unavailable in the offline app

- The visible form shows common carrier choices including MSS PARCEL, Parcel, COURIER, BIKE, and AUTO; other carrier options in the scrolled list are not transcribed unless visible. The carrier remains creatable.
- EasyPost/carrier integration and email delivery are unavailable offline. Carrier switching is explained as unavailable; the email composer prepares a local message.
- Shipment records are stored on their related Package so there is one shipment per package. Shipment creation and delivery do not change item stock.
- Password-protected shipment export and the full settings behind template/organization links are not exposed from the Shipment list in this local module.

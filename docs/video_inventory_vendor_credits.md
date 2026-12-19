# Vendor Credits recording inventory

Source: `Screen Recording 2026-12-19 153331.mp4`; 337 frames extracted at 0.5-second intervals and reviewed in order. Extracted frames remain under `.tmp` and are not committed.

## Screens and visible controls

- **All Vendor Credits** view with view selector, New button and overflow menu. Empty state says “You deserve some credit too.” and includes “CREATE VENDOR CREDITS” and “Import Vendor Credits”.
- Overflow menu: Sort by; Import Vendor Credits; Import Applied Vendor Credits; Export Vendor Credits; Export Applied Vendor Credits; Export Current View; Export Refunds; Preferences; Refresh List.
- Import/export dialogs show a Module selector, searchable module choices, CSV/XLS/XLSX format, sensitive PII checkbox, file protection password and close/cancel/continue controls.
- New Vendor Credit is a full-page form with close control and bottom actions. Vendor selection is searchable. The form shows credit number, date, reference, reason, account, item lines, quantities/rates/amount, bill selection/application, notes and files. Dropdowns and bill/item selectors appear throughout the recording.
- The bill application view shows bill date/number, reference, bill total, amount due and amount to apply; the credit balance updates with allocations.
- Overflow/detail menu includes credit actions. The recording also shows form validation and a return to the empty list.
- Live organization/vendor data visible in the recording was not copied into code or documentation.

## Coverage IDs

| ID | State |
|---|---|
| VC-001 | Empty All Vendor Credits list |
| VC-002 | View selector and list search/table |
| VC-003 | Sort, import and export menus |
| VC-004 | Import/export dialogs and format choices |
| VC-005 | New Vendor Credit form and close/save actions |
| VC-006 | Vendor, credit date, reference, reason and account fields |
| VC-007 | Item lines, quantity, rate and total |
| VC-008 | Apply credit to open bills and recalculate balance |
| VC-009 | Notes and attachment control |
| VC-010 | Detail, activity, edit, void and delete |

## Assumptions and limits

- **ASSUMED:** The project’s existing Vendor Credit SQL schema and bill-application endpoint define the persisted data shape where the recording does not expose internal behavior.
- Import UI previews a CSV but does not yet commit imported rows. Export actions download CSV. XLS/XLSX, password-protected export and refund exports are not implemented.
- The recording has an empty vendor credit list and no live records are reproduced here.

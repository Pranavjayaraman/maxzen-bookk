# Payment Made video inventory

Source: `Screen Recording 2026-12-19 152824.mp4`, reviewed in chronological 0.5 second frames (282 frames, approximately 141 seconds). This document records the visible workflow and avoids copying the organization's live data.

## List and saved views

- List title/view selector: **All Payments**. Views shown: All Payments, Draft, Paid, Void, Advance Payments, Bill Payments. Favorite star controls and **New View** appear in the view menu.
- Header actions: **New** (tooltip: “New Vendor Payment”) and **…**.
- Search items by payment/vendor/reference; table has select-all and per-row checkboxes, column-settings control, resizable columns, and sortable columns.
- Table headers in order: selection, Date, Location, Payment#, Reference#, Vendor Name, Bill#, Mode, Status.
- More Actions: Sort by (Name/vendor, Payment#, Date, Mode, Amount, Created Time, Last Modified Time); Import Payments; Import Applied Excess Payments; Export Payments; Export Current View; Preferences; Refresh List; Reset Column Width.
- New View: Name*, Mark as Favorite, criteria field/operator/value rows with add/remove, selected and available columns, visibility (Only Me / Only Selected Users & Roles / Everyone), Save, Cancel, close.

## New payment form

- Full-page form with close control and Bill Payment / Vendor Advance tabs; fixed footer actions **Save as Draft**, **Save as Paid**, **Cancel**.
- Common fields: Vendor Name* (searchable vendor picker), Location, Payment #* (number series settings gear), Payment Made* (₹ prefix, numeric), dismissible banking integration note, Payment Date* (date picker), Payment Mode (Bank Remittance, Bank Transfer, Cash, Cheque, Credit Card, UPI; Configure Payment Mode link), Paid Through* (searchable grouped account picker), Reference#, Clear Applied Amount.
- Bill Payment allocation table: Date, Bill#, PO#, Location, Bill Amount, Amount Due, Payment Made On (info), Payment Amount. It displays a vendor-specific no-open-bills message when empty.
- Summary lines: Total, Amount Paid, Amount used for Payments, Amount Refunded, Amount in Excess (warning).
- Vendor Advance has a Deposit To selector and omits bill allocation.
- Notes helper: “Internal use. Not visible to vendor”. Attachments: max 5 files, 10 MB each. Additional Fields section hint.
- Required markers are shown for vendor, payment number, amount, date, and Paid Through. Save errors appear at the top of the form and can be dismissed.

## Detail, voucher, and refund

- Split view: payment list rail at left; detail at right with location/payment identifier, status, Edit, Send Email, PDF/Print, overflow menu, close control, attachment/comment affordances, bill allocation, activity, and printable voucher.
- Overflow items: Refund, View Journal, Void, Delete.
- Refund form: Vendor Name (read-only), Amount* (₹ numeric), Balance (read-only), Refunded On* (date), Payment Mode, Reference#, To Account*, Description; Save and Cancel.
- Payment modes and To Account use dropdowns; the menu may span several frames. No live vendor/account names are reproduced here.

## Coverage checklist

| ID | Recorded state / behavior |
|---|---|
| PM-001 | All Payments list and saved views |
| PM-002 | Search, table columns, sort, resizing and selection |
| PM-003 | More Actions sort, import/export, preferences and refresh |
| PM-004 | New View builder and access/column controls |
| PM-005 | Bill Payment common fields and number series |
| PM-006 | Vendor Advance and Deposit To |
| PM-007 | Bill allocation and excess/payment summaries |
| PM-008 | Notes and attachment limits |
| PM-009 | Payment detail, allocations, activity and toolbar |
| PM-010 | Voucher PDF/Print |
| PM-011 | Refund form, balance validation and persistence |
| PM-012 | View Journal, Void and Delete actions |

## Notes on inference

- The recording shows several scrollable selectors across multiple frames. All readable values above are included, but the complete account list is sourced from the app database rather than transcribed as business-specific data.
- **ASSUMED:** Payment preferences and email delivery are shown as local-app informational messages because no payment preference/email service exists in this project.

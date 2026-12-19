# Payment Made coverage

| ID | Implemented | File | Notes |
|---|---|---|---|
| PM-001 | Yes | `public/payments-made-video.js` | View selector includes All, Draft, Paid, Void, Advance and Bill Payments. |
| PM-002 | Yes | `public/payments-made-video.js`, `public/payments-made-video.css` | Search, selection, sorting and column resizing. Column chooser is present; per-column persistence is not implemented. |
| PM-003 | Partial | `public/payments-made-video.js` | CSV import/export, refresh and width reset work. Import currently previews rows; it does not persist imported records. Preferences opens an informational message. |
| PM-004 | Partial | `public/payments-made-video.js` | New View controls are present, but custom-view criteria and access are not persisted. |
| PM-005 | Partial | `public/payments-made-video.js`, `purchases-api.js`, `migrations/029_payment_made_video.sql` | Form, number series settings, and SQL persistence with bill allocation. |
| PM-006 | Partial | `public/payments-made-video.js`, migration 029 | Vendor Advance fields are present. |
| PM-007 | Yes | `public/payments-made-video.js`, `purchases-api.js` | Open vendor bills, allocation and excess summaries; existing allocation API updates bill balances. |
| PM-008 | Yes | `public/payments-made-video.js`, `purchases-api.js` | Notes and attachment upload enforce a five-file and 10 MB per-file limit. |
| PM-009 | Partial | `public/payments-made-video.js`, `purchases-api.js` | Detail split view, allocations, refunds, attachment metadata and activity. Comments are not wired to the existing purchase comment endpoint. |
| PM-010 | Partial | `public/payments-made-video.js` | Browser print action exists; no payment-specific designed PDF voucher generator. |
| PM-011 | Yes | `public/payments-made-video.js`, `purchases-api.js`, migration 029 | Refund form and durable refund records, bounded by remaining unrefunded payment amount. |
| PM-012 | Partial | `public/payments-made-video.js`, `purchases-api.js` | Void and delete work; View Journal is informational because payment journal records are not exposed by the existing API. |

Verification: `node --check` passes for the added browser module and modified API; the app and API load at `http://127.0.0.1:5001` on a temporary port, with no payment records created during browser checks. Browser checks cover list/menu state, New Payment form, searchable pickers, series popup and validation banner. Import currently previews CSV rows; it does not save imported records. Preferences, email delivery and journal viewing remain informational because their backing services are absent.

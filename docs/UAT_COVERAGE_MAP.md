# UAT cross-section evidence map

**Important:** API/system scenarios listed here are regression evidence only. They do not satisfy the UAT requirement to create five records per entity through the UI. `UI created` is `No` for all rows at this stage.

| Section/entity | Existing isolated tests | Coverage represented by those tests | Five UI perspectives |
|---|---|---|---|
| Customers | `duplicate_records_check.cjs`; UI route smoke/crawl | duplicate display-name guard; route renders | Not run |
| Vendors | `duplicate_records_check.cjs`; purchase lifecycle tests | duplicate vendor checks and purchase linkage | Not run |
| Items/stock | `duplicate_records_check.cjs`; S3/S6/S7/S8/S11/S12/S13 | duplicate SKU; stock receipts/returns/shipment/invoice reconciliation | Not run |
| Inventory adjustments/locations/transfers | UI route crawl only; package/shipment tests | route presence plus shipment/package stock rules | Not run; adjustment/transfer routes not in sidebar |
| Quotes | quote lifecycle, expiry, S1, S2 | valid/invalid transitions, conversion guards | Not run |
| Sales Orders | S1, S3, S6, S11, S12 | confirmation, low-stock purchasing, fulfillment and stock-out once | Not run |
| Packages/Shipments | S11, S12 | split packages, shipment status, no duplicate stock-out | Not run |
| Delivery Challans | S13 | delivery, partial returns/invoice and stock reconciliation | Not run |
| Invoices | invoice payment, S1, S4, S9, S10, S12, S14 | payment status, reminders/overdue, credit note, reversal, stock and recurring generation | Not run |
| Recurring Invoices | S14 | pause/resume, catch-up, expiry and idempotency | Not run |
| Payments Received | invoice payment, S4 | full/partial payment, reversal and reminder stop | Not run |
| Credit Notes / returns | S9, S15, S10 | returned stock, GST, multi-apply/refund/void | Not run |
| Retainer Invoices | UI route smoke/crawl only | route renders | Not run |
| E-way Bills | no test found | none | Not run; route not found |
| Expenses | S5 | billable/non-billable, invoice, reimbursed and void recovery | Not run |
| Recurring Expenses | UI route smoke/crawl only | route renders | Not run |
| Purchase Orders | purchase order status, S3, S6 | status guards, low-stock PO, receive/bill/payment | Not run |
| Purchase Receives | S6 | partial/full receive and stock effects | Not run |
| Bills | S6, S7, S10 | PO/direct bills, payment, stock and void guards | Not run |
| Recurring Bills | UI route smoke/crawl only | route renders | Not run |
| Payments Made | S6, S7 | payment modes, partial/full allocation | Not run |
| Vendor Credits | S8 | return, apply, refund and reconciliation | Not run |
| Banking | UI route smoke/crawl only | route renders | Not run |
| Chart of Accounts / Journal | `accountant_core_check.cjs` | account validation/grouping, journal balance, publish immutability and reversal | Not run |
| Journal templates, recurring journals, locks, budgets, opening balances | no dedicated UAT test found | none | Not run; routes/forms not identified |
| Dashboard/reports | UI crawl cross-checks dashboard; no report screens | dashboard totals checked against API data | Not run; Reports is disabled/Soon |
| Files/PDF/email | `attachment_flow_check.cjs`, `pdf_output_smoke_check.cjs` | bytes upload/download, 5 PDF types and Gmail draft callback | Not run across every entity/file point |

The 25-route viewport crawl and 604-attempt interaction audit are maintained as general baseline evidence in `UAT_REPORT.md`. Their attempts do not prove every menu item or workflow action.

# Propagation Matrix — Required State Changes

Status: `Pending` until a test mutates the source through UI/API and reads every listed destination. The current S1–S15 suite verifies only the destinations described in `docs/WORKFLOW_TEST_REPORT.md`; it does not verify dashboard/report or location-level propagation.

| Action | Expected data changes | Where it must be visible | Current verification |
|---|---|---|---|
| Invoice sent | stock down once per tracked line; receivable/status; tax totals; history | item detail/list, stock ledger/summary, invoice, customer, SO, dashboard, GST report | Partial: stock/status API only |
| Shipment created/delivered | package/shipped status and tracking; no second stock-out | package/shipment/SO detail, inventory, timeline | Partial: stock unchanged and state API only |
| Challan opened/delivered | challan state; delivered stock movement; timeline | challan detail/list, item stock, customer docs, inventory/report | Partial: API return/invoice scenario |
| Sales Order confirmed | committed quantity/status; no physical stock movement | SO, item availability, quote link, dashboard | Partial: API subsets |
| Sales Order voided | commitments and linked states reversed, history retained | SO, items/stock summary, quote and linked docs | Pending comprehensive assertion |
| Package created | packed quantities and remaining SO quantity | package, SO detail/list, item available/committed | Partial: quantity limits only |
| Payment Received added | invoice balance/status and allocation; reminders stop at zero; expense reimbursed if linked | payment, invoice, customer, dashboard, reports, expense | Partial: invoice/payment API |
| Payment Received edited/deleted | prior allocation reversed then new allocation applied; statuses recalculated | payment, invoice, customer, dashboard, linked expense | Partial: deletion reversal only |
| Credit Note opened/returned goods | returned stock exactly once | credit note, item stock/ledger, invoice/customer balance | Partial: API |
| Credit Note applied/refunded | remaining customer credit, invoice balance, tax amounts, status | credit note, invoice, customer, dashboard, reports | Partial: API; dashboard pending |
| Purchase Order issued/open | ordered quantities, not on-hand stock | PO, SO, item on-order and reports | Partial: API shortfall linkage |
| Purchase Receive posted | on-hand stock up by received qty and location; PO received qty/status | receiving document, PO, item/location, stock summary, dashboard | Partial: API aggregate stock |
| Bill opened | payable/GST input and only unreceived stock increases | bill, vendor, PO, item, payable/GST reports | Partial: API |
| Payment Made added/edited/deleted | bill allocation/balance/status, PO close; reversal on delete/void | payment, bill, vendor, PO, dashboard and payables report | Partial: API scenarios |
| Vendor Credit opened/applied/refunded | stock for returned goods; payable and bill credit; refund balance | vendor credit, bill, vendor, item, dashboard/payables | Partial: API |
| Expense recorded | expense totals/tax/receipt status | expense list/detail, accounts, GST input/report | Pending cross-page assertion |
| Billable expense converted | linked invoice line; duplicate conversion blocked; reimbursed state derives from payment | expense, invoice, customer and dashboard | Partial: API |
| Item edited | current name on lookups; rate/HSN/GST only affect new documents; old docs immutable | items, pickers, new/old documents, low stock and reports | Pending |
| Customer edited | name propagates; tax identity/state affects new documents only; delete guard | customer list/detail, linked documents and tax calculations | Pending |
| Vendor edited | name propagates; tax identity/state affects new documents only; delete guard | vendor list/detail, purchase docs and tax calculations | Pending |
| Settings / number series changed | next number/defaults and behavior | next document, settings UI, reports | Pending; some settings actions are stubs |
| Import succeeds | created rows and lookup/list/search/report entries | import summary and all dependent modules | Pending |
| Import partial failure | valid rows only or atomic rollback according to selected mode; row errors | importer, list, audit/history | Pending |
| PDF template/org profile changed | future PDFs use logo/address/config; old document values per defined policy | preview, print, download, email attachment | Pending comprehensive verification |
| Void/Delete document | reverse only its own side effects; retain audit; prevent deletion when linked | source and every linked page/report | Partial: invoice/bill void stock and payment guard |
| Reconciliation | stock ledger sum, receivables/payables, GST, statuses and links agree | items/locations, customer/vendor, reports/dashboard | Pending global reconciliation |

## Location/stock equations to assert

- `item stock on hand = opening stock + signed stock ledger movement sum` per item and location.
- `available stock = on hand - committed quantity` under the configured negative-stock policy.
- `receivables = sum(active invoice balances) - usable customer credits`.
- `payables = sum(active bill balances) - vendor credit applications`.
- `invoice/bill status = status derived from balance, due date and allowed lifecycle transitions`.
- `GST report totals = sum of document line taxes, split by intra/inter-state treatment`.
- Linked conversions have both-way document references and no duplicate posting.

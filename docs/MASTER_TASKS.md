# Workflow Task Queue

Status values: TODO / DOING / DONE / BLOCKED. A task is DONE only when code, API transition tests, UI action and relevant reconciliation pass.

## Step 0 inventory
- [x] INV-01 Identify runtime, SQLite, modules and migration layout.
- [ ] INV-02 Enumerate API routes, tables, status fields, screens and side effects.
- [ ] INV-03 Compare every lifecycle with implementation and record gaps.
- [ ] SAFE-01 Fresh isolated APP_DB_PATH test server and cleanup script.

## Lifecycle layer tasks
Each module has DB, API, UI and test tasks; none are excluded.
| ID | Module | DB | Backend | UI | Tests |
|---|---|---|---|---|---|
| CUS | Customers | TODO | TODO | TODO | TODO |
| VEN | Vendors | TODO | TODO | TODO | TODO |
| ITM | Items / stock ledger | TODO | TODO | TODO | TODO |
| LOC | Locations | TODO | TODO | TODO | TODO |
| QTE | Quotes | TODO | DOING | DOING | DOING |
| SO | Sales Orders | TODO | DOING | TODO | TODO |
| PKG | Packages | TODO | DOING | TODO | TODO |
| SHP | Shipments | TODO | DOING | TODO | TODO |
| DC | Delivery Challans | TODO | TODO | TODO | TODO |
| INV | Invoices | TODO | DOING | DOING | DOING |
| RI | Recurring Invoices | TODO | TODO | TODO | TODO |
| PAYR | Payments Received + reminders | TODO | TODO | TODO | DOING |
| CN | Credit Notes / returns | TODO | TODO | TODO | TODO |
| EXP | Expenses | TODO | DOING | TODO | TODO |
| PO | Purchase Orders | TODO | DOING | TODO | TODO |
| PR | Purchase Receives | TODO | TODO | TODO | TODO |
| BILL | Bills | TODO | DOING | TODO | TODO |
| PAYM | Payments Made | TODO | TODO | TODO | TODO |
| VC | Vendor Credits | TODO | DOING | TODO | TODO |
| DASH | Dashboard / reports | TODO | TODO | TODO | TODO |

## End-to-end and quality
- [ ] S01 Quote to paid invoice; assert status/stock/balance after each step.
- [ ] S02 Declined/expired quote conversion rejection and reopen.
- [ ] S03 Low-stock SO to PO, receive, invoice and payment.
- [ ] S04 Overdue, direct/full/partial payment, deletion reversal, reminder sequence.
- [ ] S05 Billable expense conversion/reimbursement/void recovery; nonbillable guard.
- [ ] S06 PO partial/full receives, bill and payments.
- [ ] S07 Direct bills, stock update and three payment modes.
- [ ] S08 Vendor credit apply/refund and inventory reconciliation.
- [ ] S09 Credit note return, GST, balance and stock.
- [ ] S10 Void/reversal/history for every posted type.
- [ ] S11 Split packages, carrier/manual shipments, delivery and invoice.
- [ ] S12 Single stock-out regardless of shipment/invoice/challan order; cancel reversal.
- [ ] S13 Delivery Challan partial/full returns and invoice conversion.
- [ ] S14 Recurring Invoice generation, catch-up, pause/resume/stop/idempotency.
- [ ] S15 Credit Note multi-apply/refund/void and balance reconciliation.
- [ ] NEG-01 Duplicate, invalid, illegal transition, over-allocation and concurrency tests.
- [ ] REC-01 Stock, packed/shipped, receivable/payable, GST, links and dashboard reconciliation.
- [ ] FULL-01 Fresh DB full run #1.
- [ ] FULL-02 Fresh DB full run #2 consecutive.
- [ ] FULL-03 Randomized 50-record run.
- [ ] UI-01 Manual UI lifecycle walk for every module; no console/network errors.
- [ ] FINAL-01 Cleanup script, final summary, empty blockers and ALL_DONE.flag.

## Completed partial tasks

- [x] SAFE-01 partial: fresh isolated DB runner exists (`scripts/run_workflow_tests.cjs`); its databases are in ignored `.tmp/`.
- [x] QTE API guard test subset.
- [x] PAYR partial/full payment balance test subset.
- [x] PO draft/issued status guard test subset.

## S1–S15 API scenarios

The fifteen scenario scripts, duplicate-record rejection checks, a deterministic-seed randomized 50-invoice reconciliation and headless rendering of all 25 navigation pages passed twice against separate fresh SQLite databases (22/22 checks each). The scenario coverage is recorded in `docs/WORKFLOW_TEST_REPORT.md`. The master requirements remain open for form/action browser walkthroughs and broader accounting/dashboard reconciliation.

# Workflow Verification Update — 2026-12-22

## Isolated S1–S15 API run

The runner uses a new SQLite database for every run (`APP_DB_PATH=.tmp/workflow-e2e-*.sqlite`) and drives the actual HTTP endpoints. Two consecutive fresh-database runs passed **22/22 checks** each. This includes S01–S15, duplicate customer/vendor/SKU/document-number rejection, a deterministic-seed 50-record invoice/payment reconciliation, and a headless Chrome smoke rendering all 25 navigation pages without JavaScript exceptions.

- S01 quote through paid invoice: passed.
- S02 declined/expired quote restrictions and reopen: passed.
- S03 low-stock Sales Order → linked Purchase Order → receive → invoice/payment: passed.
- S04 overdue invoice, reminders, payment allocation reversal: passed.
- S05 billable expense conversion/reimbursement/void recovery: passed.
- S06 partial/full Purchase Order receipt, bill, payment and closure: passed.
- S07 direct bills and Cash/Cheque/Bank Transfer payment: passed.
- S08 Vendor Credit stock, bill application and refund: passed.
- S09 Credit Note return, GST, invoice balance and stock: passed.
- S10 Invoice and Bill void stock reversals; payment-linked void rejection: passed.
- S11 split packages, shipment uniqueness, delivery lock and stock behavior: passed.
- S12 shipment cancellation/re-shipping and one invoice stock-out: passed.
- S13 Delivery Challan partial return, invoice conversion and stock reconciliation: passed.
- S14 recurring invoice pause/resume, missed-run catch-up, occurrence expiry and concurrent idempotency: passed.
- S15 Credit Note multi-apply/refund/void protection and balances: passed.

The S11 tests found and fixed a runtime issue caused by calling `db.transaction()` on Node's `DatabaseSync`. S13 found and fixed loss of the “already delivered” state after a partial return, which caused invoice conversion to double-decrement stock. S10 now prevents voiding an invoice or bill while payment allocations remain attached.

## Remaining verification

The API scenarios are passing. The full master checklist is **not yet complete**: a browser-level walkthrough of every form/action, broader accounting/dashboard reconciliation and final visual checks still need execution. No claim is made that every screen and button has been verified.

## Full-audit continuation — 2026-12-22

- Added `scripts/ui_crawl.cjs` and integrated it into `scripts/run_workflow_tests.cjs`.
- Latest clean isolated run: **23/23 passed** (S1–S15, existing workflow and duplicate checks, 50-record reconciliation, route smoke, UI inventory crawl).
- The crawler visited 25 routes, inventoried 552 visible control instances, checked 75 viewport layouts (desktop 1440, tablet 768, mobile 390), wrote 75 screenshots under `.tmp/`, and observed **0 uncaught browser exceptions / 0 failed requests**.
- No native `<select>` controls were found in that crawl. Many dropdowns are custom components; their option-by-option interactions are still unverified.
- This is stronger than render smoke, but it is not a full interaction crawler and does not prove the prompt's 0 dead-button definition.
- Cleanup guard tested: removed the new isolated test DB and refused `data/items.sqlite`; the real database file remained present and untouched.
- Expected negative scenario tests print their rejected HTTP request errors from the isolated server stderr (409/400); those are intentional assertions and the runner exits 0.

## Remaining audit work

See `docs/FEATURE_MATRIX.md` and `docs/PROPAGATION_MATRIX.md`. In particular, per-control interaction outcomes, dashboard/report propagation, missing Phase 1 pages, file workflows, permissions, 10,000-row performance and complete live checklist execution remain open.

## Full-audit continuation — 2026-12-22

- Added `scripts/ui_crawl.cjs` and integrated it into `scripts/run_workflow_tests.cjs`.
- Latest stable isolated run: **23/23 passed** (S1–S15, workflow and duplicate checks, 50-record reconciliation, route smoke, UI inventory crawl).
- The crawler visited 25 routes, inventoried 549 visible control instances, checked 75 viewport layouts (desktop 1440, tablet 768, mobile 390), wrote 75 screenshots under `.tmp/`, and observed zero horizontal overflow, zero uncaught browser exceptions and zero failed requests.
- It detected zero native HTML `<select>` elements and zero elements marked by `role=combobox`, `aria-haspopup` or `data-dropdown-trigger`; custom dropdowns not exposing those semantics remain unverified.
- A first run revealed a timing-sensitive Home render assertion. The crawler now waits up to two seconds for page content; the next full run passed.
- Cleanup guard tested: removed the isolated test DB and refused `data/items.sqlite`; the real database remained present and untouched.
- Expected negative scenario requests print 400/409 server logs; tests assert the rejection and no duplicate mutation.

## Remaining audit work

See `docs/FEATURE_MATRIX.md` and `docs/PROPAGATION_MATRIX.md`. Per-control interaction outcomes, dashboard/report propagation, missing Phase 1 pages, file workflows, permissions, 10,000-row performance and complete live checklist execution remain open.
- Two consecutive full runs passed **23/23** after the crawler timing fix. The control count varied between 549 and 552 due to asynchronous page content; route count and all error/overflow counts stayed stable.
- Cleaned the generated workflow test DBs with `node scripts/cleanup_workflow_test_data.cjs --all` after the runs.

## Latest run — 2026-12-22

- Full runner: **25/25 passed** on an isolated SQLite database. This includes attachment flow, responsive crawl and interaction audit in addition to the workflow scenarios.
- UI crawl: 25 routes; 556 visible controls; 75 viewport screenshots/states; dashboard KPIs agreed with current APIs; zero horizontal overflow, browser exceptions or failed requests.
- Interaction crawler: 1,056 actions attempted; 8,890 native-select option values exercised; 795 visible changes; 16 network-only outcomes; 226 controls had no detected outcome. The crawler has no expected result contract for each control and uses a short observation window, so those 226 remain unverified and are neither pass nor confirmed failure.
- Attachment flow: verified upload, isolated storage, byte-identical download, deletion and 404 after deletion. Other modules and malformed/oversized files are not covered by that test.
- Expected negative workflow requests log 400/409 server errors by design; assertions pass and no unexpected browser/network errors were observed.
- Follow-up interaction-only run after raising click observation waits to 250 ms: 25 routes, 603 attempted controls, 1,824 option values, 395 visible changes, 18 network-only results and 177 unresolved no-observed outcomes; zero browser exceptions/failed requests. This was a fresh minimally populated test DB, so its counts are separate from the populated 25/25 suite above.
- Final updated full runner after adding the PDF-byte check: **26/26 passed**. UI crawl had 25 routes, 553 controls, 75 viewport screenshots, dashboard cross-check true, zero browser exceptions and zero failed requests. Interaction audit: 613 attempted actions, 3,639 select values, 433 visible changes, 16 network-only and 155 unresolved no-observed outcomes. See `docs/PRINT_EMAIL_AUDIT.md` for per-document print/email scope and gaps.

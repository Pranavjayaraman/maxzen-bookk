# Full Feature Audit Report

Date: 2026-12-22. Scope: current local source tree and isolated test database only.

## Baseline evidence

- Existing workflow runner: `node scripts/run_workflow_tests.cjs`.
- Two consecutive full isolated runs previously passed **22/22 checks each**. The checks include S1-S15 workflow scripts, duplicate-record rejection, deterministic 50-record invoice/payment reconciliation, and a headless Chrome route-render smoke.
- The Chrome smoke rendered **25 navigation pages** without uncaught browser JavaScript exceptions. This only proves route render; it does not prove every button, dropdown option, file flow, responsive state, or propagation destination works.
- Tests use fresh `.tmp/workflow-e2e-*.sqlite` databases via `APP_DB_PATH`. The live database `data/items.sqlite` was not opened for test writes.

## Findings from source inventory

1. Home receivable/payable/stock KPI cards now fetch API data; dashboard configuration remains unwired and recent activity is still a placeholder plus local stock adjustments.
2. Several Settings actions in `public/app.js` only display a “will be available in full setup” toast.
3. `customers-module.js` GST detail prefill contains a TODO and only validates the entered format; it does not retrieve details.
4. Client navigation is held in memory; deep-link, reload, Back/Forward and friendly unknown-route behavior need direct verification.
5. Inventory adjustment is a client-side legacy demo, not a stock-ledger operation. Transfer Orders and a Stock Summary page are absent from navigation/source inventory.
6. Sales Returns and e-Way Bills are absent. Reports is a disabled/stub entry despite the prompt requiring basic reports.
7. API lifecycle coverage is materially stronger than interactive UI coverage. Banking, Journal, Chart of Accounts and PDF template controls remain render-only in current automated browser checks.
8. Upload/import/export/print/email/share, mobile/tablet layouts, permissions and 10,000-row behavior are not comprehensively verified.

## Verification ledger

| Run | Command | Result | Notes |
|---|---|---|---|
| Previous run A | `node scripts/run_workflow_tests.cjs` | 22/22 pass | Fresh isolated DB. |
| Previous run B | `node scripts/run_workflow_tests.cjs` | 22/22 pass | Second fresh isolated DB. |
| Current audit | Two consecutive 23/23 passes | 25 routes; 75 viewport checks/screenshots; 549 visible controls; 0 browser exceptions or failed requests. | Custom control behavior and propagation remain open. |

## Open work

- Build a true interactive crawler with per-control expected outcomes; do not count a click as success merely because it was attempted.
- Add the missing Phase 1 routes/features in priority order, with tests and explicit status transitions.
- Assert cross-page stock, receivable/payable, tax and dashboard propagation.
- Verify every upload/download/import/export/print/email/share case on isolated data.
- Add responsive, keyboard, history, permissions, large-list and 10,000-row checks.
- Keep `docs/FEATURE_MATRIX.md`, `docs/PROPAGATION_MATRIX.md` and `docs/LIVE_CHECKLIST.md` synchronized with evidence.


## Current audit run — 2026-12-22

- `node scripts/run_workflow_tests.cjs`: **23/23 checks passed** using a fresh isolated SQLite DB.
- The suite includes all S1-S15 scenarios, duplicate customer/vendor/item/document number rejection, 50-record payment reconciliation, existing route render smoke, and the new UI inventory crawler.
- Crawler evidence on the latest stable run: 25 routes, 549–552 visible control instances, 75 desktop/tablet/mobile layout observations and screenshots, zero horizontal overflow observations, zero uncaught browser exceptions, zero failed requests. It detected zero native selects and zero controls marked with `role=combobox`, `aria-haspopup` or `data-dropdown-trigger`; other custom dropdowns may not expose those semantics.
- It found 0 native HTML `<select>` elements. Custom dropdown option behavior has not been exercised option by option.
- Duplicate and invalid-transition requests intentionally produce 400/409 server logs while their tests assert rejection and no duplicate mutation.
- Test DB cleanup script removed `.tmp/workflow-e2e-7228.sqlite` and rejected an attempt to clean `data/items.sqlite`; `data/items.sqlite` remained present.

The crawler initially failed once because Home content arrived after its fixed delay. It now waits up to two seconds for route content; the following full run passed.

## Current conclusion

The existing transactional API workflow suite is green, and the UI has passed route/render and responsive observation checks. The whole-site audit is not complete: per-control outcomes, broader propagation/accounting parity, missing Phase 1 modules, file operations, permissions, keyboard/deep links, 10,000-row performance and every list/form action still need evidence. Do not treat “23/23” as proof of full feature completion.


- Cleanup script tested with `--all`: it removed 84 temporary `workflow-e2e-<pid>.sqlite` files and their SQLite sidecars, and left `data/items.sqlite` present.

- After the crawler stabilization, two consecutive complete runs passed **23/23** each. Control counts varied slightly (549–552) with asynchronous page content; both runs still had 25 routes, 75 viewport checks/screenshots, 0 browser exceptions and 0 failed requests.

## Full interaction and file run — 2026-12-22

- Latest `node scripts/run_workflow_tests.cjs` completed **26/26 checks** using a fresh isolated SQLite database. It includes S1–S15, duplicate and invalid-transition guards, 50-record reconciliation, attachment flow, PDF/Gmail smoke, route smoke, responsive UI crawl and an interaction crawl.
- The latest UI crawl observed **25 routes, 553 visible controls, 75 viewport observations/screenshots, dashboard metric/API agreement, zero browser exceptions and zero failed requests**.
- The latest populated interaction crawler attempted **613 click actions** and exercised **3,639 native-select option values** after opening pages and menus. It observed 433 visible changes and 16 network-only outcomes. It recorded **155 no-observed-outcome cases**. These include selected views, import/export controls, row links and controls whose changes were not captured by the snapshot. They remain unresolved, not verified working controls and not proven defects. The run observed no browser exceptions or failed requests.
- An intermediate interaction-only run on a fresh, minimally populated DB used a 250 ms wait and found 177 unresolved actions. The final runner uses 100 ms waits and limits nested controls per modal to 12; the latest full run above is the current interaction evidence.
- The isolated attachment test verified upload/create, metadata and isolated storage, byte-identical download, delete, and 404 after deletion. It did not cover every module's upload component or invalid/oversized files.
- The common PDF check generated browser PDF bytes for Quotes, Sales Orders, Invoices, Purchase Orders and Bills and checked preview/PDF content plus a simulated Gmail draft. Other custom slips remain unverified; see `PRINT_EMAIL_AUDIT.md`.
- This is not proof that every control works: expected destinations, output contents, keyboard behavior, permissions, visual fidelity, PDF/print/email/report flows and complete propagation still need assertions.

## Remaining audit work

- Review the 155 no-observed-outcome records and replace heuristic outcomes with per-control expected assertions before declaring buttons/dropdowns complete.
- Verify import/export formats and contents, PDF preview/print/download/email equivalence, organization profile propagation, and dashboard/report totals beyond the current dashboard KPI check.
- Implement or explicitly scope out features marked Stub/Missing/Broken in `FEATURE_MATRIX.md`. Banking, Journal and Chart of Accounts propagation are not covered by S1–S15.
- Recent activity, Configure dashboard, several Settings actions, deep links/history, permissions and 10,000-row behavior remain open.

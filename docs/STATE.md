# Workflow State

Current task: full-feature audit from the user's supplied full audit prompt, 2026-12-22.

## Verified
- Stack: Node.js built-in HTTP server, `node:sqlite`, browser modules in `public/`, migrations in `migrations/`.
- Isolated runner: `node scripts/run_workflow_tests.cjs`; uses a fresh `.tmp/workflow-e2e-*.sqlite` and does not intentionally open `data/items.sqlite`.
- Two consecutive previous full runs passed 22/22 checks each, including S1-S15 API scenarios, duplicate rejection, randomized 50-record reconciliation and 25 navigation page render smoke.
- `docs/WORKFLOW_TEST_REPORT.md` records workflow coverage; `docs/FEATURE_MATRIX.md` and `docs/PROPAGATION_MATRIX.md` are audit matrices.
- Latest run completed 25/25 isolated checks, including attachment upload/download/delete, 25-route UI inventory, three viewport sizes, and interaction crawler. See latest run section in `docs/WORKFLOW_TEST_REPORT.md`.
- Dashboard receivable/payable/stock KPI values are API-backed and the crawler cross-checks them. Recent activity/dashboard configuration are not fully implemented.
- Interaction crawl attempted 1,056 controls and exercised 8,890 select option values, but 226 actions had no observable outcome; they remain unresolved.
- A separate 250 ms wait run on a minimally populated DB attempted 603 controls and exercised 1,824 option values; 177 outcomes remain unresolved. See `docs/WORKFLOW_TEST_REPORT.md` for separate run counts.

## Current audit gaps
- The crawler inventories controls and checks three viewport sizes, but does not exercise expected outcomes for every button/dropdown option.
- Cross-page/dashboard/GST/GL and location-level reconciliation is incomplete.
- Upload/import/export/print/email/share, responsive, permissions and 10,000-row paths are not fully exercised.
- Source inventory identifies Settings placeholder actions, missing Stock Summary/Transfer Orders/Sales Returns/e-Way Bills and unfinished GST prefill.
- Full audit is not complete; do not create `docs/ALL_DONE.flag`.

## Safe commands
- Full isolated workflow test: `node scripts/run_workflow_tests.cjs`
- Start app: `npm start` (default port 5000).
- Cleanup isolated test DBs only: `node scripts/cleanup_workflow_test_data.cjs --all` (or pass one exact test DB path)

## Resume order
1. Continue feature-by-feature Chrome interaction audit and capture expected/actual outcomes.
2. Fix concrete dead controls and missing Phase 1 routes, one vertical slice at a time.
3. Add propagation/reconciliation assertions for each fix and rerun the full isolated suite.
4. Complete file flows, responsive/navigation/keyboard/permissions/large-list coverage.
5. Update matrices and report only verified outcomes.




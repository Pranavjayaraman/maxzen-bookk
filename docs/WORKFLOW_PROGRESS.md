# Workflow Progress

Scope follows the user's latest full audit prompt. No module is marked complete from route rendering alone.

## 2026-12-22 audit resume
- [x] Existing isolated workflow test runner and fresh DB strategy reviewed.
- [x] Existing run evidence confirmed in `docs/WORKFLOW_TEST_REPORT.md`: two full runs, 22/22 each.
- [x] Initial `docs/FEATURE_MATRIX.md` and `docs/PROPAGATION_MATRIX.md` created/reconciled with actual evidence.
- [x] `docs/AUDIT_DECISIONS.md`, `docs/AUDIT_REPORT.md`, and 50-step `docs/LIVE_CHECKLIST.md` added.
- [x] Guarded test DB cleanup script added; only `.tmp/workflow-e2e-<pid>.sqlite` files accepted, including `--all` for that exact pattern.
- [x] Latest full suite passed 23/23 after crawler stabilization; result recorded in `docs/AUDIT_REPORT.md`.
- [x] Expanded browser audit: responsive route inventory plus interaction crawl; latest complete run passed 25/25. Full per-control expected-result checks remain open because 226 outcomes were not observable.
- [x] Added attachment upload/download/delete flow to the isolated test runner.
- [x] Home financial/stock KPI values are API-backed and matched their endpoint values in the UI crawl.
- [ ] Cross-page propagation and accounting reconciliation.
- [ ] Complete all file flows, responsive, keyboard, permissions and 10,000-row requirements.

## Known source findings
- Home KPI metrics are API-backed; recent activity and dashboard configuration remain incomplete.
- Several Settings actions only show placeholder toasts.
- Customer GST prefill does not fetch details.
- History/deep links and unknown route behavior need validation.
- Inventory adjustment remains a client-side stub; Transfer Orders, Stock Summary, Sales Returns and e-Way Bills are missing.
- UI interaction crawler attempted 1,056 actions but had 226 no-observed-outcome records. A click attempt is not proof the control works.

## Safety
- The live DB `data/items.sqlite` must remain untouched.
- All automated scenario records belong in a fresh `.tmp` SQLite DB and should use `[TEST]` labels where records have names.
- Do not claim audit completion or create `ALL_DONE.flag` until every matrix item has evidence.



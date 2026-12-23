# UAT state

Branch: `uat`; baseline tag: `pre-uat`. The UAT prompt is recorded at `docs/UAT_PROMPT.md`.

Current phase: Customer P1–P5 passed in a dedicated browser-driven test DB; next section is Inventory (Packages/Shipments). UAT-000, UAT-001 and UAT-004 are done; UAT-002 exact form/action mapping remains in progress. Do not use the normal port 5000 app for UAT mutations. `scripts/run_workflow_tests.cjs` starts a fresh SQLite database in `.tmp/` and was used as the isolated baseline runner. The application is a Node server with SQLite and browser JS; tests use Chrome/CDP. No Playwright dependency is declared, so the existing browser test tool is reused.

Entry prerequisites from the pasted prompt are not satisfied: `docs/ALL_DONE.flag` and `docs/ACCOUNTANT_DONE.flag` are absent. The master and accountant task files still list incomplete or blocked scope. This is recorded as a gating defect; the UAT inventory may proceed but UAT cannot be declared complete.

Five `[TEST]` Customers, five `[TEST]` Vendors and five `[TEST]` Items have been created through the UI in `.tmp/uat-demo-20261223-final.sqlite`. This DB is separate from the normal local DB. The script `node scripts/uat/customer_five_ui.cjs` refuses to reuse an existing DB by default; `UAT_RESUME=1` is required to resume. Integrity is `ok`, foreign-key check has zero rows. No real app DB has been accessed.

Latest baseline: `node scripts/run_workflow_tests.cjs` exit 0; 27/27 workflow checks; UI smoke passed 25 routes; UI crawl passed 25 routes with 581 controls, 75 viewport observations, zero exceptions/failed requests; interaction audit attempted 604 controls, zero exceptions/failed requests, 17 network-only, and 133 with no observed outcome. Isolated SQLite integrity check returned ok and no foreign key violations. This is regression baseline only, not UAT acceptance evidence. Negative workflow tests emit expected rejected-action stack traces to stderr; logging must be inspected as a health defect, not counted as user-flow failure.

Commands:
- Focused/full isolated workflow baseline: `node scripts/run_workflow_tests.cjs`
- Local UI: `npm start` on port 5000 (do not use for test data; use only to browse manually)
- UAT done flag must not be created before all requirements in the prompt have evidence.






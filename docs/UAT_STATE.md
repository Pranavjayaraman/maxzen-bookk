# UAT state

Branch: `uat`; baseline tag: `pre-uat`. The UAT prompt is recorded at `docs/UAT_PROMPT.md`.

Current phase: Step 0 inventory. Do not use the normal port 5000 app for UAT mutations. `scripts/run_workflow_tests.cjs` starts a fresh SQLite database in `.tmp/` and is the permitted isolated baseline runner. The application is a Node server with SQLite and browser JS; current tests use Chrome/CDP. No Playwright dependency is declared, so the existing browser test tool is reused.

Entry prerequisites from the pasted prompt are not satisfied: `docs/ALL_DONE.flag` and `docs/ACCOUNTANT_DONE.flag` are absent. The master and accountant task files still list incomplete or blocked scope. This is recorded as a gating defect; the UAT inventory may proceed but UAT cannot be declared complete.

No records have been created for UAT yet. Existing `.tmp/` test databases from earlier test runs are not the UAT dataset. No real app DB has been accessed. Keep every new dataset separate and tagged with `[TEST]`.

Commands:
- Focused/full isolated workflow baseline: `node scripts/run_workflow_tests.cjs`
- Local UI: `npm start` on port 5000 (do not use for test data; use only to browse manually)
- UAT done flag must not be created before all requirements in the prompt have evidence.

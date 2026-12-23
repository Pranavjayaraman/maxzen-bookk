# Accounts work resume state

The current scoped work implements account master rules and manual journal lifecycle safeguards. It does not implement automatic postings from invoices, bills, payments, inventory, GST or other source modules.

## Current verification

- `node --check banking-api.js`
- `node --check public/banking-full.js`
- `node --check scripts/accountant_core_check.cjs`
- One pre-final-migration-refactor full run passed `WORKFLOW_TESTS 27/27`. The final migration refactor passed the accountant-only runner; its subsequent full run passed all API/accountant checks and browser UI smoke/crawl, but the site-wide interaction stage stopped producing output and was interrupted. See `docs/ACC_TEST_REPORT.md` for the boundary.

All runner-created database content is isolated under `.tmp/workflow-e2e-*.sqlite`; no local user database was intentionally used for test writes.

## Scope gate

`docs/ALL_DONE.flag` is absent and `docs/STATE.md` lists remaining master audit gaps. Do not create this flag or claim the full accounting engine is complete. Resume next with automatic-posting architecture only after source lifecycle behavior is verified end to end.


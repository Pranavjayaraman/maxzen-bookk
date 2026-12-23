# Accounts test report

## Isolated checks

`scripts/accountant_core_check.cjs` verifies account list loading; account creation; duplicate name/code rejection; parent type-group validation; active-state changes; balanced and invalid journals; draft update/delete; published immutability; reversal links and swapped lines; zero net balance after reversal; system-account and linked-account deletion guards.

The script is registered in `scripts/run_workflow_tests.cjs`. The suite uses a fresh `.tmp/workflow-e2e-*.sqlite` database, separate from the user database.

## Full workflow suite

One complete run before the final migration-file refactor completed `WORKFLOW_TESTS 27/27 passed` on an isolated DB. It passed the existing S1–S15 lifecycle cases, duplicate and randomized reconciliation checks, attachments, PDF/email output smoke, accountant core checks, 25-page browser UI smoke, 25-route UI crawl and interaction audit (0 exceptions and 0 failed requests). After the final migration-file refactor, the accountant-only run passed and a second full run passed all API checks, accountant checks, browser UI smoke and 25-route UI crawl; its site-wide interaction audit stopped producing output, so it was interrupted after the crawl. The final full rerun is therefore not recorded as complete.

The broad interaction crawler attempted 493 controls across the site and exercised 3,970 native option values; it reported 0 exceptions and 0 failed requests, with 101 controls lacking an observed outcome. This is not proof every option on every page has a verified effect. A separate accountant-only API run after the final date/masking/parent validation additions passed.

## Limitations

These checks do not prove automatic accounting integration across source modules, financial statement correctness, or a second consecutive full accountant run.


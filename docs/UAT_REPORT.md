# UAT report

Status: Step 0 discovery in progress. No UI-created five-perspective records exist and no UAT task has passed yet.

## Entry check
- Branch `uat`: created from the current `combobox` branch state.
- Baseline tag `pre-uat`: created at the pre-UAT HEAD.
- `docs/ALL_DONE.flag`: absent.
- `docs/ACCOUNTANT_DONE.flag`: absent.
- Normal local server on port 5000: already running; not used for UAT mutations.
- Existing isolated database test runner: `scripts/run_workflow_tests.cjs` creates a separate SQLite file under `.tmp/`.

## Module discovery
The UI shell advertises Home, Items, Inventory (Packages, Shipments), Sales (Customers, Quotes, Retainer Invoices, Sales Orders, Invoices, Recurring Invoices, Delivery Challans, Payments Received, Credit Notes), Purchases (Vendors, Expenses, Recurring Expenses, Purchase Orders, Purchase Receives, Bills, Recurring Bills, Payments Made, Vendor Credits), Banking, Journal, Chart of Accounts, and Settings. Reports is shown as disabled/Soon. Login and role selection are not exposed in the inspected app shell. This does not verify every route's forms/actions; follow-up inventory remains required.

## Test baseline
Prior to the UAT prompt, the latest complete isolated workflow run passed 27/27 checks, the route smoke/crawl covered 25 routes, and focused shared-control checks passed. These are baseline regressions only; they do not count as UAT records or as the UAT's two complete passes.

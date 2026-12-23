# UAT report

Status: UAT in progress. Customer P1–P5 were created through the UI in a dedicated isolated database; other entity groups and cross-cutting requirements remain incomplete.

## Entry check
- Branch `uat`: created from the current `combobox` branch state.
- Baseline tag `pre-uat`: created at the pre-UAT HEAD.
- `docs/ALL_DONE.flag`: absent.
- `docs/ACCOUNTANT_DONE.flag`: absent.
- Normal local server on port 5000: already running; not used for UAT mutations.
- Existing isolated database test runner: `scripts/run_workflow_tests.cjs` creates a separate SQLite file under `.tmp/`.

## Module discovery
The UI shell advertises Home, Items, Inventory (Packages, Shipments), Sales (Customers, Quotes, Retainer Invoices, Sales Orders, Invoices, Recurring Invoices, Delivery Challans, Payments Received, Credit Notes), Purchases (Vendors, Expenses, Recurring Expenses, Purchase Orders, Purchase Receives, Bills, Recurring Bills, Payments Made, Vendor Credits), Banking, Journal, Chart of Accounts, and Settings. Reports is shown as disabled/Soon. Login and role selection are not exposed in the inspected app shell. This does not verify every route's forms/actions; follow-up inventory remains required.

The mapping of existing test evidence to every requested UAT section is in docs/UAT_COVERAGE_MAP.md. Existing API tests give useful lifecycle evidence but do not satisfy the required five UI-created perspectives for any entity.

## Test baseline
Latest `node scripts/run_workflow_tests.cjs`: PASS, 27/27 checks in a fresh `.tmp/` SQLite database. UI smoke passed 25 routes. UI crawl passed 25 routes, 581 visible controls, 75 viewport observations, 0 exceptions and 0 failed requests. UI interaction audit attempted 604 controls, with 0 exceptions/failed requests; 17 were network-only and 133 had no observed outcome. Negative workflow tests print expected rejected-action stack traces; investigate against the health requirement. A read-only SQLite check on the isolated workflow DB returned `integrity_check=ok` and no `foreign_key_check` rows. These are baseline regressions only; they do not count as UAT records or as either of the UAT's complete passes.



## Customers P1–P5

PASS for five created customer perspectives; see `docs/UAT_DATA_SHEET.md` and screenshots in `docs/uat_screens/`. The browser script used the real customer form and Save action; shared dropdowns were selected by keyboard. It reopened P1 in Edit and verified the persisted display name, GST treatment, and state label; marked P4 inactive; rejected a duplicate P5 display name; and verified exactly five matching records in UI state and the read-only API check. No browser exceptions. Isolated DB integrity `ok`, foreign-key violations `0`.

This is not a complete Customers UAT pass: all fields, every row/menu button, all file/import/export flows, every viewport and role behavior still need separate checks.

## Vendors P1–P5

PASS for five created vendor perspectives in the same isolated UAT DB. The browser drove the real form/save actions and shared dropdown keyboard selection; vendor P1 was reopened in Edit; P4 was marked inactive; P5 Unicode was saved; and duplicate display-name submission returned the conflict message without creating a sixth record. API/list verification found exactly five. Screenshots are in `docs/uat_screens/vendors_*.png`. No browser exceptions; DB integrity `ok`; FK violations `0`.

This is not a complete Vendor UAT pass: the all-fields/buttons, all file paths, all device widths and role tests have not been completed.

## Items P1–P5

PASS for five item records in the isolated UAT DB. UI Save created tracked normal goods, low-stock goods, a non-inventory service with HSN/SAC and 0% GST, an inactive item, and a Unicode/long-SKU/high-amount/0.01-stock item. Duplicate SKU submission was rejected and the DB/API count remained five. The service unit initially did not round-trip; it was corrected by selecting `pcs` in the shared dropdown during edit and verifying the saved DB value. Removed the extra Sales/Purchase Account search fields and verified their selects are the sole searchable control. Screenshots and test implementation are committed.

Full item action/import/export/image/viewport/role coverage remains incomplete.

## Latest full isolated regression rerun (2026-12-23)

- `node scripts/run_workflow_tests.cjs`: PASS, 27/27 checks, fresh SQLite DB.
- Lifecycle S1–S15 passed, including quote acceptance/expiry, SO purchasing shortfall, invoice reminders, expenses, PO receive/bill/payment, vendor credits, GST credit notes, void/reversal, package/shipment, delivery challan returns, recurring invoice catch-up and credit-note reconciliation.
- Duplicate-record checks, randomized 50-invoice settlement, accountant-core checks, attachment upload/download/delete, and PDF/email smoke passed.
- UI smoke: 25 routes rendered without JS exceptions. UI crawl: 25 routes, 551 visible controls, 75 viewport observations, 0 exceptions and 0 failed requests.
- UI interaction audit: 560 attempts; 395 visible controls; 18 network-only; 139 no observed outcome; 0 exceptions and 0 failed requests. Native dropdown options checked: 0. These findings mean the audit did not establish every action/dropdown outcome.
- Expected invalid-transition API requests still print error stack traces to stderr, although their expected 4xx outcomes pass assertions.

This rerun is broad regression evidence and is not a substitute for the requested 5 UI-created records per entity or the two complete fresh-database UAT passes. The detailed required-coverage gaps remain open.

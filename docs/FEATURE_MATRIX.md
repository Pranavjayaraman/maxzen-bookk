# Feature Matrix — Full Audit

Audit target: current local source tree on 2026-12-22. `Verified` means the exact interaction was exercised in Chrome or through its endpoint. `Partial` means the page loaded or a subset of its API workflow passed; it is not a claim that all controls work. `Broken`, `Stub`, and `Missing` are concrete source findings. Rows below are the Step 0 inventory baseline; detailed control rows are added as each route is crawled.

## Route and page inventory

| ID | Route / page | Current evidence / element inventory | Status | Last verified | Notes / next check |
|---|---|---|---|---|---|
| HOME | Home dashboard | KPI cards, stock glance, recent activity, Create Item, View Items/Inventory, Configure dashboard | Partial | 2026-12-22 | Receivable/payable/stock KPIs now fetch API values and match invoice/bill/item endpoints in Chrome. Configure dashboard is not wired; recent activity remains a placeholder plus local stock adjustments. |
| ITM | Items | list, view menu, search, row actions, new/edit modal/form, item detail/history, image/tax/unit/inventory controls | Partial | 2026-12-22 | API and duplicate SKU checks pass; no end-to-end click audit for every list/form option. |
| INV-ADJ | Inventory Adjustments | legacy `inventory` page function and New Adjustment modal with item/type/quantity/reason/reference/notes | Stub | 2026-12-22 | Not in sidebar; legacy state is client-side and does not use the SQL stock ledger. |
| TRANSFER | Transfer Orders | no sidebar entry or route implementation found | Missing | 2026-12-22 | Phase 1 per attached audit prompt. |
| LOC | Locations | API/lookup and SO location control exist; no sidebar page | Partial | 2026-12-22 | Add location management/list and location stock view. |
| STOCK | Stock Summary | no route/page found | Missing | 2026-12-22 | Phase 1 basic report. |
| CUS | Customers | list, search/view controls, create/edit, detail/tabs, GST prefill modal | Partial | 2026-12-22 | GST prefill validates format but source contains a TODO instead of fetching details. |
| QTE | Quotes | list/form/detail, status, email/PDF/conversion actions | Partial | 2026-12-22 | Quote lifecycle API scenarios pass; browser smoke only rendered route. |
| RET | Retainer Invoices | route/module, list/form/detail/actions | Partial | 2026-12-22 | API/UI action-by-action crawl outstanding. |
| SO | Sales Orders | list/form/detail/status, quote/PO/invoice conversion, package/shipment linkage | Partial | 2026-12-22 | Workflow API subsets pass; remaining UI action and propagation checks outstanding. |
| PKG | Packages | list/form/detail, package quantities, shipment relation | Partial | 2026-12-22 | API split-package/quantity tests pass; UI actions not crawled. |
| SHP | Shipments | list/form/detail, carrier/manual, status/cancel | Partial | 2026-12-22 | API status/stock tests pass; UI actions not crawled. |
| INV | Invoices | list/form/detail, line table, totals/GST, reminders, payments, PDF/email | Partial | 2026-12-22 | API payment, GST, void, reminder tests pass; every form/menu option not crawled. |
| DC | Delivery Challans | list/form/detail, delivered/returns, invoice links, templates | Partial | 2026-12-22 | API partial return/conversion/stock test passes; UI action coverage outstanding. |
| PAYR | Payments Received | list/form/detail, allocation/edit/delete, payment modes | Partial | 2026-12-22 | Payment allocation/reversal API tests pass; form and row-action coverage outstanding. |
| REM | Payment Reminders | invoice reminder sequence and history | Partial | 2026-12-22 | API order and stop-after-paid tests pass; no standalone sidebar page found. |
| SR | Sales Returns | no sidebar route or API found | Missing | 2026-12-22 | Phase 1 per attached audit prompt. |
| CN | Credit Notes | list/form/detail, item returns, apply/refund/void, GST/history | Partial | 2026-12-22 | API GST, stock and multi-apply/refund tests pass; UI action coverage outstanding. |
| EWB | e-Way Bills | no sidebar route or API found | Missing | 2026-12-22 | Phase 1 per attached audit prompt. |
| RI | Recurring Invoices | list/form/detail, recurrence, child invoices, import/export | Partial | 2026-12-22 | API catch-up, pause/resume and concurrent idempotency tests pass; UI interactions outstanding. |
| VEN | Vendors | list/form/detail, contacts/addresses/attachments | Partial | 2026-12-22 | API duplicate-name test passes; every form action not crawled. |
| EXP | Expenses | list/form/detail, billable-to-invoice, attachments/tax | Partial | 2026-12-22 | Billable conversion/reimbursement API test passes; UI actions outstanding. |
| REXP | Recurring Expenses | route/module/list/form/actions | Partial | 2026-12-22 | API and full UI action inventory outstanding. |
| PO | Purchase Orders | list/form/detail, receipts, conversion to bill, statuses, imports/exports | Partial | 2026-12-22 | API receipt/bill/pay and duplicate-link checks pass; UI action coverage outstanding. |
| PR | Purchase Receives | route exists in sidebar; detail/form flow | Partial | 2026-12-22 | Page renders; full endpoint and control audit outstanding. |
| BILL | Bills | list/form/detail, payments, credits, attachments, print/email | Partial | 2026-12-22 | API balance/stock/payment/void checks pass; UI action coverage outstanding. |
| RBILL | Recurring Bills | route/module/list/form/actions | Partial | 2026-12-22 | API and full UI action inventory outstanding. |
| PAYM | Payments Made | list/form/detail, bill allocations, refunds/modes | Partial | 2026-12-22 | API payment mode and bill reconciliation subsets pass; UI action coverage outstanding. |
| VC | Vendor Credits | list/form/detail, apply/refund/stock | Partial | 2026-12-22 | API apply/refund/stock test passes; UI action coverage outstanding. |
| BANK | Banking | overview/accounts, bank transactions, upload/reconcile/menu | Partial | 2026-12-22 | Navigation render only; full options and propagation are not tested. |
| JOURNAL | Journal | list/form/templates/attachments | Partial | 2026-12-22 | Navigation render only; accounting validation/permissions not tested. |
| COA | Chart of Accounts | list/search/filter, create/edit/archive/detail | Partial | 2026-12-22 | Navigation render only; account balances/ledger propagation not reconciled. |
| SETTINGS | Settings | organization, locations, number series, preferences, backup, PDF templates links | Broken | 2026-12-22 | Several controls in `app.js` only toast “will be available in the full setup”; no user/roles or backup service audited. |
| PDF | PDF Templates | settings-linked template list/editor/organization profile | Partial | 2026-12-22 | Navigation render only; print/download equivalence and all switches not verified. |
| REPORTS | Reports | disabled sidebar entry | Stub | 2026-12-22 | Basic reports are Phase 1 and are expected to work; current entry says “Soon”. |
| AUTH | Login/logout/profile/session | no authentication route/UI found; only production Basic Auth gate in server | Missing | 2026-12-22 | No in-app profile/logout/session-expiry workflow. |
| 404 | Unknown route/error page | server returns plain-text 404; no friendly app page | Broken | 2026-12-22 | Add friendly internal not-found handling. |

## Shared interactive controls inventory

| Control | Located in | Current status | Verified evidence | Next action |
|---|---|---|---|---|
| Sidebar navigation/group expand | `public/index.html`, `public/app.js` | Partial | 25 nav routes rendered in Chrome | Click each group, route, mobile menu, Back/Forward and deep-link behavior. |
| Quick Create (+) | top bar plus module-specific create links | Partial | No full menu click test | Enumerate menu entries, click every item and verify route/form or explicit disabled state. |
| Global search (`/`) | top bar | Partial | No query/result click test | Search each entity and verify result, Escape and no-result behavior. |
| List search | module list pages | Partial | No per-module query assertions beyond API tests | Query, clear, special chars and refresh persistence. |
| View dropdown / saved views | list modules, shared builder | Partial | Existing list controls visible; no full option matrix | Every option, favorite, New View form, save/edit/delete and URL persistence. |
| Sort / column chooser / resize | list modules | Partial | Not comprehensively crawled | Verify every sort, visible column, resize/reset and persistence. |
| Select-all / bulk actions | list modules | Partial | Not comprehensively crawled | Select partial/all, invoke each action, verify confirmations and per-row failures. |
| More Actions menus | list/detail modules | Partial | Not comprehensively crawled | Open and invoke every menu/submenu option. |
| Detail tabs / row actions | document modules | Partial | API workflows only | Every tab and row menu, linked-document navigation and refresh. |
| Form Save / Draft / Send / Cancel | document modules | Partial | API saves/statuses tested in scenarios | Invalid/valid submit, keyboard save, leave confirmation and close behavior. |
| Selectable dropdowns | shared and module forms | Partial | Some GST/payment options in API fixtures | Exercise every option, persistence and dependent calculation. |
| File upload / preview / delete | document modules/settings | Partial | No full upload fixture suite | Test normal, empty, wrong MIME, oversized, corrupt, traversal, download and delete. |
| PDF/Print/Download | printable modules | Partial | No comprehensive browser/PDF comparison | Verify every document type and print/download byte/layout consistency. |
| Email composer / Share | documents | Partial | No SMTP/outbox or token-link suite | Test no SMTP, successful/logged state, invalid recipient, token expiry/revoke. |
| Toast / validation / confirm dialogs | shared and modules | Partial | API errors cover selected guards | Verify feedback and focus/state after every invalid action. |
| Settings actions | `public/app.js` | Broken | Several `data-setting` handlers only show placeholder toast | Wire or visibly disable each item, then test setting effects. |
| Browser history/deep links | app shell | Broken | Navigation stores page in JS; no router/deep-link persistence identified | Implement and test route/hash state, Back/Forward, reload and friendly 404. |

## Source evidence / implementation locations

- Shell/sidebar: `public/index.html`, `public/app.js`; feature scripts loaded in `public/index.html` after the shell.
- Server router and auth gate: `server.js`.
- SQL migrations: `migrations/*.sql`.
- API endpoint prefix routing: `server.js`; detailed patterns in `docs/API_MODEL_INVENTORY.txt`.
- Existing isolated suite: `scripts/run_workflow_tests.cjs`; duplicate checks: `scripts/duplicate_records_check.cjs`; browser route smoke: `scripts/ui_smoke_check.cjs`.

## Latest automated audit observation — 2026-12-22

- `scripts/ui_crawl.cjs` visited 25 routes and inventoried 549 visible control instances.
- It checked 75 desktop/tablet/mobile viewport states and saved 75 screenshots under `.tmp/`.
- No horizontal overflow, uncaught browser exception or failed request was observed.
- No native `<select>`, `[role=combobox]`, `[aria-haspopup]` or `[data-dropdown-trigger]` control was detected. This does not imply there are no custom dropdowns; manually exercise their option lists and add their component selectors/semantics to the crawler.
- The control inventory is not an interaction outcome audit. Feature rows remain Partial/Stub/Missing until each expected behavior is asserted.

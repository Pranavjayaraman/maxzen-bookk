# UAT app inventory

Snapshot from the current source on 2026-12-23. This is structural discovery; it does not claim a complete control/action audit.

| UI route | Sidebar group | Create/edit/detail surfaces found by route/module naming | Current UAT coverage |
|---|---|---|---|
| home | Home | dashboard widgets and links | pending |
| items | Items | item list, add/edit, item detail, bulk/list actions | pending |
| packages | Inventory | package list/create/detail/status actions | pending |
| shipments | Inventory | shipment list/create/detail/status actions | pending |
| customers | Sales | list/create/edit/detail, contacts/addresses, payment terms | pending |
| quotes | Sales | list/create/edit/detail, send/accept/decline/convert | pending |
| retainer-invoices | Sales | list/create/edit/detail, apply/draw actions | pending |
| sales-orders | Sales | list/create/edit/detail, confirm/convert/package links | pending |
| invoices | Sales | list/create/edit/detail, send/payment/reminder/conversion | pending |
| recurring-invoices | Sales | profile list/form/detail, stop/resume/generation | pending |
| delivery-challans | Sales | list/form/detail, delivery/return/invoice links | pending |
| payments | Sales | received payment list/form/detail, allocation/refund actions | pending |
| credit-notes | Sales | list/form/detail, apply/refund/void | pending |
| vendors | Purchases | list/create/edit/detail, addresses/contact/terms | pending |
| expenses | Purchases | list/create/edit/detail, billable/invoice/reimbursement | pending |
| recurring-expenses | Purchases | profile list/form/detail, stop/resume | pending |
| purchase-orders | Purchases | list/create/edit/detail, issue/receive/convert | pending |
| purchase-receives | Purchases | receive list/form/detail | pending |
| bills | Purchases | list/create/edit/detail, payment/void | pending |
| recurring-bills | Purchases | profile list/form/detail, stop/resume/generation | pending |
| payments-made | Purchases | list/create/edit/detail, allocate/void | pending |
| vendor-credits | Purchases | list/create/edit/detail, apply/refund/void | pending |
| banking | More | bank account overview, transaction/reconciliation screens | pending |
| journal | Accounts | manual journal list/form/detail, publish/reverse/template actions | pending |
| chart-accounts | Accounts | account list/create/edit/detail and account actions | pending |
| settings (modal surfaces) | Top action | organisation, location, preferences, series, PDF templates | pending |

## Requested but absent / not established

- Inventory adjustment, stock transfer and standalone location routes are not in the current sidebar; app source includes legacy inventory adjustment UI, but prompt's expected route and full CRUD coverage are not established.
- Reports is displayed as disabled/Soon; no report route is exposed for Trial Balance, P&L, Balance Sheet, Cash Flow, GST, or receivables/payables.
- E-way Bills, recurring journals, journal bulk update, transaction lock and opening balances/budgets are not visible in the current navigation inspected. Treat as missing until a route/API/form is identified.
- No login or role selector is exposed by the app shell; role permissions cannot be accepted as tested merely by changing a UI label.
- Every identified route requires further source/API mapping for exact field inventories, list/detail actions and network semantics.

The UAT master context assumes more modules than the observed UI shell. This document records the actual inspected navigation, not the assumed features in the prompt.

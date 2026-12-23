# UAT task queue

Status: TODO / DOING / DONE / BLOCKED. No task is DONE until the UI actions and isolated DB results are recorded.

## Entry gate and safety
- [x] UAT-000 Copy original prompt and establish branch `uat` plus baseline tag `pre-uat`.
- [x] UAT-001 Verify isolated test DB runner and record baseline application/test results.
- [ ] UAT-002 Inventory each shipped module against requested entities and log missing screens/actions as defects (route inventory done; exact form/action matrix pending).
- [x] UAT-004 Map existing isolated test evidence to every requested section without treating it as UI acceptance.
- [ ] UAT-003 Provide role fixtures/login helper (Admin, Accountant, Staff, Viewer), or log unavailable role behavior.

## Five-perspective data tasks
Each listed entity has P1 Normal, P2 Stuck, P3 Tax/party variation, P4 Reverse/exception, P5 Boundary/stress tasks. The entity tasks are blocked until the matching UI flow is available and verified. All work must use a fresh isolated database.

| Entity | P1 | P2 | P3 | P4 | P5 | Status |
|---|---|---|---|---|---|---|
| Organisation / locations / users | UAT-MST-P1 | UAT-MST-P2 | UAT-MST-P3 | UAT-MST-P4 | UAT-MST-P5 | TODO |
| Customers | UAT-CUS-P1 | UAT-CUS-P2 | UAT-CUS-P3 | UAT-CUS-P4 | UAT-CUS-P5 | PARTIAL (five record scenarios pass; wider form/action kits pending) |
| Vendors | UAT-VEN-P1 | UAT-VEN-P2 | UAT-VEN-P3 | UAT-VEN-P4 | UAT-VEN-P5 | PARTIAL (five record scenarios pass; broader audit pending) |
| Items | UAT-ITM-P1 | UAT-ITM-P2 | UAT-ITM-P3 | UAT-ITM-P4 | UAT-ITM-P5 | PARTIAL (five record scenarios pass; broader audit pending) |
| Locations / stock adjustments / transfers | UAT-INV-P1 | UAT-INV-P2 | UAT-INV-P3 | UAT-INV-P4 | UAT-INV-P5 | TODO |
| Quotes | UAT-QTE-P1 | UAT-QTE-P2 | UAT-QTE-P3 | UAT-QTE-P4 | UAT-QTE-P5 | TODO |
| Sales Orders | UAT-SO-P1 | UAT-SO-P2 | UAT-SO-P3 | UAT-SO-P4 | UAT-SO-P5 | TODO |
| Packages | UAT-PKG-P1 | UAT-PKG-P2 | UAT-PKG-P3 | UAT-PKG-P4 | UAT-PKG-P5 | TODO |
| Shipments | UAT-SHP-P1 | UAT-SHP-P2 | UAT-SHP-P3 | UAT-SHP-P4 | UAT-SHP-P5 | TODO |
| Delivery Challans | UAT-DC-P1 | UAT-DC-P2 | UAT-DC-P3 | UAT-DC-P4 | UAT-DC-P5 | TODO |
| Invoices | UAT-INVCE-P1 | UAT-INVCE-P2 | UAT-INVCE-P3 | UAT-INVCE-P4 | UAT-INVCE-P5 | TODO |
| Recurring Invoices | UAT-RI-P1 | UAT-RI-P2 | UAT-RI-P3 | UAT-RI-P4 | UAT-RI-P5 | TODO |
| Payments Received / reminders | UAT-PAYR-P1 | UAT-PAYR-P2 | UAT-PAYR-P3 | UAT-PAYR-P4 | UAT-PAYR-P5 | TODO |
| Credit Notes / returns | UAT-CN-P1 | UAT-CN-P2 | UAT-CN-P3 | UAT-CN-P4 | UAT-CN-P5 | TODO |
| Retainer Invoices | UAT-RET-P1 | UAT-RET-P2 | UAT-RET-P3 | UAT-RET-P4 | UAT-RET-P5 | TODO |
| E-way Bills | UAT-EWB-P1 | UAT-EWB-P2 | UAT-EWB-P3 | UAT-EWB-P4 | UAT-EWB-P5 | TODO |
| Expenses | UAT-EXP-P1 | UAT-EXP-P2 | UAT-EXP-P3 | UAT-EXP-P4 | UAT-EXP-P5 | TODO |
| Recurring Expenses | UAT-RE-P1 | UAT-RE-P2 | UAT-RE-P3 | UAT-RE-P4 | UAT-RE-P5 | TODO |
| Purchase Orders | UAT-PO-P1 | UAT-PO-P2 | UAT-PO-P3 | UAT-PO-P4 | UAT-PO-P5 | TODO |
| Purchase Receives | UAT-PR-P1 | UAT-PR-P2 | UAT-PR-P3 | UAT-PR-P4 | UAT-PR-P5 | TODO |
| Bills | UAT-BILL-P1 | UAT-BILL-P2 | UAT-BILL-P3 | UAT-BILL-P4 | UAT-BILL-P5 | TODO |
| Recurring Bills | UAT-RB-P1 | UAT-RB-P2 | UAT-RB-P3 | UAT-RB-P4 | UAT-RB-P5 | TODO |
| Payments Made | UAT-PAYM-P1 | UAT-PAYM-P2 | UAT-PAYM-P3 | UAT-PAYM-P4 | UAT-PAYM-P5 | TODO |
| Vendor Credits | UAT-VC-P1 | UAT-VC-P2 | UAT-VC-P3 | UAT-VC-P4 | UAT-VC-P5 | TODO |
| Banking | UAT-BANK-P1 | UAT-BANK-P2 | UAT-BANK-P3 | UAT-BANK-P4 | UAT-BANK-P5 | TODO |
| Chart of Accounts | UAT-COA-P1 | UAT-COA-P2 | UAT-COA-P3 | UAT-COA-P4 | UAT-COA-P5 | TODO |
| Manual Journals / templates / recurring journals | UAT-JRN-P1 | UAT-JRN-P2 | UAT-JRN-P3 | UAT-JRN-P4 | UAT-JRN-P5 | TODO |
| Accounting lock / opening balance / budget / reports | UAT-ACC-P1 | UAT-ACC-P2 | UAT-ACC-P3 | UAT-ACC-P4 | UAT-ACC-P5 | TODO |

## Cross-cutting
- [ ] UAT-X-FIELD: field kit across all forms and APIs.
- [ ] UAT-X-BUTTON: button/menu kit across all visible states.
- [ ] UAT-X-ROLE: Admin/Accountant/Staff/Viewer permissions, UI and API.
- [ ] UAT-X-DEVICE: 1440/768/390 viewports and mobile create.
- [ ] UAT-X-FILE: uploads, downloads, PDFs, exports and imports.
- [ ] UAT-X-REPORT: dashboard and all available report reconciliations.
- [ ] UAT-X-RECON: stock, GST, AR/AP, accounting and link integrity.
- [ ] UAT-X-HEALTH: health, DB integrity, load/performance and soak.
- [ ] UAT-X-REPEAT-1: first complete fresh DB pass.
- [ ] UAT-X-REPEAT-2: consecutive complete fresh DB pass.
- [ ] UAT-X-RANDOM: randomized 50 records/entity plus 10,000-row performance pass.
- [ ] UAT-X-CLEANUP: test-data cleanup and reproducible demo seed.



### Customer five-perspective UI task results
- [x] UAT-CUS-P1 Registered Tamil Nadu customer created and round-tripped in Edit.
- [x] UAT-CUS-P2 Customer with blank email and Net 30 term created.
- [x] UAT-CUS-P3 Unregistered customer with inter-state place of supply and no GSTIN created.
- [x] UAT-CUS-P4 Customer marked inactive through detail UI and DB status verified.
- [x] UAT-CUS-P5 Tamil/Unicode/special-character name persisted; duplicate display-name attempt rejected without a sixth record.
- [ ] Customer-wide button/field/action, three-viewport, file, role and every-form UAT remains incomplete.

### Vendor five-perspective UI task results
- [x] UAT-VEN-P1 Registered Tamil Nadu vendor created and edit/reopen values checked.
- [x] UAT-VEN-P2 Vendor with blank email and Net 30 created.
- [x] UAT-VEN-P3 Unregistered inter-state vendor without GSTIN created.
- [x] UAT-VEN-P4 Vendor marked inactive through detail UI and DB status verified.
- [x] UAT-VEN-P5 Unicode/special-character name persisted; duplicate name blocked by API with five records remaining.
- [ ] Vendor-wide field/button/file/three-viewport/role audit remains pending.


### Item five-perspective UI task results
- [x] UAT-ITM-P1 Tracked goods, 18% GST, opening stock and prices saved.
- [x] UAT-ITM-P2 Low-stock tracked item saved and low-stock threshold verified.
- [x] UAT-ITM-P3 Service, SAC and 0% GST saved; blank unit found in first pass, corrected through edit UI and reverified.
- [x] UAT-ITM-P4 Item marked inactive through detail UI.
- [x] UAT-ITM-P5 Long SKU, Tamil/special-character name, 0.01 quantity and >₹10,00,000 prices saved.
- [x] Duplicate SKU submit rejected without a sixth UAT item.
- [x] Removed duplicate Sales/Purchase account search inputs; verified each account now uses one shared searchable select.
- [ ] Items-wide buttons/filters/import/export/image upload/all viewports/role permissions remain pending.

### Latest regression evidence
- [x] Fresh full suite 27/27 passed, including S1–S15 and accountant/PDF/email/file/duplicate/randomized checks.
- [x] UI smoke/crawl: 25 routes, 551 controls, 75 viewport observations, zero exceptions/failed requests.
- [ ] Interaction audit still has 139 controls with no observed outcome; zero native dropdown options were tested.
- [ ] Packages/Shipments have passing lifecycle API regression scenario S11, but their five UI-created perspective records and action audits are pending.

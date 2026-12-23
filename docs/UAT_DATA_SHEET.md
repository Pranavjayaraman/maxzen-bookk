# UAT data sheet

Test dataset: `.tmp/uat-demo-20261223-final.sqlite` (separate from the normal local database). Records were created through the Customers browser form and saved with `[TEST]` identifiers. No document transactions were created, so expected receivables, credits and GST transaction totals are zero.

| ID | Entity | Perspective | UI record key | Expected status and effects | Actual status and effects | Evidence |
|---|---|---|---|---|---|---|
| UAT-CUS-P1 | Customer | P1 registered Tamil Nadu | UT-CUS-001 · [TEST] Normal TN Traders | Active, Regular Registered, GSTIN `33ABCDE1234F1Z5`, place of supply Tamil Nadu, no transactions, balance ₹0.00 | Active; fields persisted; no transaction balance; reopened Edit shows selected Tamil Nadu and Regular Registered | `uat_screens/customers_1_p1_normal.png` |
| UAT-CUS-P2 | Customer | P2 terms / no email | UT-CUS-002 · [TEST] Net30 NoEmail | Active, blank email, Net 30 terms, no transactions, balance ₹0.00 | Active; email blank; Net 30 payment term persisted; no transactions | `uat_screens/customers_2_p2_net30.png` |
| UAT-CUS-P3 | Customer | P3 unregistered/inter-state | UT-CUS-003 · [TEST] Inter-state Consumer | Active, Unregistered Business, no GSTIN, Maharashtra supply state, no transactions | Active; Unregistered Business/Maharashtra persisted; no GSTIN | `uat_screens/customers_3_p3_interstate.png` |
| UAT-CUS-P4 | Customer | P4 reverse/status action | UT-CUS-004 · [TEST] Reverse Inactive | Create Active, then Mark as Inactive; no transactions and balance ₹0.00 | UI status action persisted `is_active=0`; record remains in dataset | `uat_screens/customers_4_p4_inactive.png` |
| UAT-CUS-P5 | Customer | P5 Unicode and duplicate boundary | UT-CUS-005 · [TEST] தமிழ் & Sons <Demo> | Unicode/special characters round-trip; attempt duplicate display name with a new number is rejected and creates no sixth customer | Unicode name persisted; duplicate shows “already exists”; 5 UAT customer rows in UI and API | `uat_screens/customers_5_p5_unicode.png` |

## Customer group verification

- Five distinct records are present in the isolated test DB and visible in the Customers UI.
- P1 was reopened in Edit and retained display name, GST treatment and selected state label.
- P4 was marked inactive from the detail page.
- Duplicate display-name attempt was rejected by the UI validation and did not create an extra row. Existing `duplicate_records_check.cjs` separately covers backend duplicate rejection.
- Browser exceptions: 0. SQLite integrity: `ok`; foreign-key violations: 0.
- Shared select options were selected with keyboard search/ArrowDown/Enter for GST treatment, state and payment terms.

Other entity perspectives remain to be run; do not use this section's success as whole-site UAT completion.

## Vendor records (P1–P5)

| ID | Entity | Perspective | UI record key | Expected status and effects | Actual status and effects | Evidence |
|---|---|---|---|---|---|---|
| UAT-VEN-P1 | Vendor | P1 registered Tamil Nadu | UT-VEN-001 · [TEST] Registered TN Supplier | Active regular GST vendor, Tamil Nadu source, GSTIN `33ABCDE1234F1Z5`, no bills/payables | Active; GST treatment/source/GSTIN persisted; no payable | `uat_screens/vendors_1_p1_normal.png` |
| UAT-VEN-P2 | Vendor | P2 Net 30 / no email | UT-VEN-002 · [TEST] Net30 Vendor | Active, no email, Net 30, no payable | Active; Net 30 persisted and email empty | `uat_screens/vendors_2_p2_net30.png` |
| UAT-VEN-P3 | Vendor | P3 unregistered inter-state | UT-VEN-003 · [TEST] Inter-state Vendor | Active, unregistered, no GSTIN, Maharashtra source | Active; Unregistered Business/Maharashtra persisted | `uat_screens/vendors_3_p3_interstate.png` |
| UAT-VEN-P4 | Vendor | P4 status exception | UT-VEN-004 · [TEST] Vendor Inactive | Create then mark inactive; no payable | Inactive state persisted from vendor detail UI | `uat_screens/vendors_4_p4_inactive.png` |
| UAT-VEN-P5 | Vendor | P5 Unicode and duplicate boundary | UT-VEN-005 · [TEST] தமிழ் & Sons <Test> | Unicode round-trip; duplicate display name must reject | Unicode stored; duplicate UI form submit displayed API conflict message and no sixth vendor was added | `uat_screens/vendors_5_p5_unicode.png` |

The vendor P1 was reopened in Edit and its name, GST treatment and selected state label matched the saved record. All five rows were checked in the list, API and isolated SQLite DB. Browser exceptions: 0; SQLite integrity: `ok`; FK violations: 0. This does not finish the wider Vendor form/button/device/file/role audit.

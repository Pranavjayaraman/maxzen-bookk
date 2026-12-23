# Live-Site Manual Checklist

Use a dedicated test organization/account and clearly tagged `[TEST]` records. Record the starting stock and balances before the run. Do not use this checklist against real financial records. Expected amounts below assume no tax/discount unless explicitly set.

## Master data and sales lifecycle

1. Create a `[TEST]` customer with a unique email and state; save and reopen. The saved values should match.
2. Create a tracked `[TEST]` item with opening stock **10**, rate **₹100**, and a unit. Item list and detail should both show stock 10.
3. Open the item location/stock history view. Opening stock should be represented once; ledger sum should equal 10.
4. Create a quote for the test customer, one item, quantity **2**, rate ₹100. Subtotal should be ₹200 (plus selected tax if any).
5. Save as draft, reopen, and confirm customer, item, quantity, rate and total persist.
6. Send the quote. It should move to Sent and history should record the action.
7. Accept the quote. Decline should no longer be available; conversion should be available once.
8. Convert to invoice. The invoice should link back to the quote and preserve line values.
9. Attempt conversion a second time. No second invoice should be created; clear duplicate feedback should appear.
10. Send/open the invoice. Stock should decrease by **2** once, leaving **8**; receivables should increase by invoice balance.
11. Reload item, invoice, customer and dashboard. Values should remain consistent without duplicates.
12. Record a payment for the exact invoice balance. Invoice should become Paid and customer receivables should reduce by the same amount.
13. Edit/delete the payment in the test environment. Invoice balance/status and receivables should reverse/recalculate correctly.

## Sales order, package and shipment

14. Create a Sales Order for a second test item/customer with quantity 3; save and confirm.
15. Confirming should affect committed/on-order values but not physical on-hand stock.
16. Create a package for quantity 2. Sales Order packed quantity should be 2 and remaining quantity 1.
17. Attempt to package more than the remaining quantity. It should be rejected with a visible explanation.
18. Create a shipment from the package. It should link to both package and Sales Order.
19. Mark shipped/delivered according to the available flow. Physical stock should post once only if that lifecycle setting says shipment consumes stock.
20. Reload Item, Sales Order, Package and Shipment. All links and quantities should agree.

## Purchase lifecycle

21. Create a `[TEST]` vendor and verify it appears in vendor pickers.
22. Create a Purchase Order for quantity 5. On-hand stock must not increase; quantity on order should increase by 5.
23. Receive quantity 3. On-hand stock should rise by 3 and remaining PO quantity should be 2.
24. Receive the remaining 2. PO received quantity should be 5 and remaining should be 0.
25. Convert/create a Bill from the PO. The bill should link back and not add the same stock twice.
26. Record a partial bill payment. Bill balance and vendor payable should reduce by exactly that amount.
27. Pay the remainder. Bill should become Paid and payable should return to the prior baseline.
28. Apply a Vendor Credit to a test bill. Credit remaining and bill balance should change by the applied amount.
29. Refund part of a Vendor Credit. Refund and remaining credit should agree; no duplicate refund should be possible.

## Expenses and stock

30. Create a test expense with receipt upload and tax/account details. It should appear in the list and detail.
31. Mark it billable and convert to an invoice. A second conversion attempt should be blocked.
32. Pay the linked invoice. The expense reimbursement state should update if supported by the app.
33. Create an inventory adjustment in an isolated test environment. On-hand and ledger should change by the same signed quantity exactly once.
34. Create a transfer between two test locations. Source decreases and destination increases equally; total stock remains unchanged.

## Files, settings and usability

35. Download an item CSV template; open it and confirm headers are present and UTF-8 readable.
36. Import one valid test row and one invalid row. Result should identify row-level errors and should not create the invalid row.
37. Export the filtered current view. Export should contain only the current filtered rows.
38. Upload a valid small image/PDF. Preview/download should work; remove it and confirm it disappears.
39. Try an empty, wrong-type and oversized upload. Each should show an error and leave data unchanged.
40. Preview, download and print one invoice. Logo, organization details, line values and totals should match in all outputs.
41. Open Send Email with a test address. With SMTP absent, expect “Sent (logged)” and an outbox entry, not a false claim of delivery.
42. Copy a Share link, open it in a private session, revoke it, and verify it no longer works.
43. Change a test number-series prefix and create a new document. Only the next number should use the new prefix.
44. Change a test default payment term and create a document. Due date should follow the selected term.
45. Use browser Back, Forward and refresh on a detail page. The same route/record should remain open.
46. Use `/` search, Escape, Tab and Ctrl+S. Search opens/results respond; Escape closes overlays; Ctrl+S saves only when valid.
47. Repeat key pages at desktop, tablet and mobile widths. No critical controls should be clipped or unreachable.
48. Check item stock ledger, customer balance and vendor balance against the document totals after the lifecycle.
49. Remove `[TEST]` records using the app's supported cleanup process in the test organization only.
50. Confirm the live organization and `data/items.sqlite` were not altered by the audit run.


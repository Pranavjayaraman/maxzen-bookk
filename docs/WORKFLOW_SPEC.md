# Workflow Spec — diagram-derived lifecycle map

This file records the exact transitions visible in the nine screenshots supplied on 2026-12-22. The longer lifecycle prompt remains the source for validations, side effects and missing branches; screenshot steps below are required visible UI stages. Where the prompt adds a branch not visible in a screenshot (expiry, packages/shipments, returns), preserve it and label it as a prompt-derived branch in implementation notes.

## Quote (Screenshot 2026-12-17 142546)

`Draft a Quote → Send to Customer → Accept → Convert to Invoice`

Alternative from Sent: `Decline`. Keep the prompt-required expiry/reopen branches. Conversion must be blocked after Declined/Expired and must link the quote and invoice both ways.

## Sales Order (142602)

Sources: `Customer Request` or `Accepted Estimate` → `Create Sales Order` → `Convert to Open` → `Confirm Sales Order`.

Low stock branch: `Confirm Sales Order → Convert Sales Order to Purchase Order → Receive Goods → Convert Sales Order to Invoice → Get Paid`.

## Invoice (142613)

`Draft → Sent → Unpaid`; from Unpaid: `Overdue`, `Partially Paid`, or `Paid`; `Overdue → Paid`; `Partially Paid → Paid`. Prompt additionally requires partial payment from overdue and status restoration if a payment is reduced/deleted.

## Customer Payment (142627)

Reminder sequence: `Initial Request → Reminder 1 → Reminder 2 → Reminder N`. The diagram connects this lifecycle to payment methods `PayPal`, `Credit Card`, `Bank`, and `Manual / Offline`, with the label `Paid through Client Portal`. Prompt additionally requires stop-after-paid, ordered reminder history and offline-safe manual/bank payments.

## Expense (142649)

`Expense Incurred → Record Expense`, then either `Billable → Convert to Invoice → Get Reimbursed` or `Non-Billable`. Prompt-required void behavior restores a converted expense to Unbilled.

## Purchase Order (142659)

`Raise Purchase Order → Convert to Open → Receive Goods → Convert to Bill → Record Payment`.

## Bill (142707)

`Purchase Items → Record Bill → Convert to Open`, then `Record Payment` or `Record Partial Payment`; payment lifecycle must allow partial then full settlement as required in the text prompt.

## Vendor Payment (142718)

`Bills → ACH Payment | Check | Manual / Offline`. Payment methods must allocate to bills and update payable balances consistently.

## Vendor Credit (142727)

`Product Returned / Cancelled → Credit Note Received → Record Vendor Credits → Mark as Open`, then either `Apply to Future Bills` or `Record Refund`.

## Additional prompt lifecycle (not pictured in supplied nine images)

Packages and Shipments remain required from the full prompt: confirmed Sales Order → partial packages → shipment → delivered; enforce quantity/stock guards and one stock-out posting. Delivery Challans and Credit Notes/Sales Returns also remain required because the full prompt explicitly specifies them.

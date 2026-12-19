# Payments Received — implementation prompt from `payment recived.mp4`

## Source review

The 195 MB recording was sampled every second from start to finish (186 image frames, about 3 minutes 6 seconds). The opening segment shows Sales > Payments Received through the Record Payment form and unpaid-invoice allocation. Later frames navigate to Upload Invoices, Recurring Invoice, New Invoice, and New Debit Note; those screens are unrelated to this request and must not cause changes to those modules.

Build only the Sales > Payments Received flow described below. Keep the existing Recurring Invoices page and its behavior unchanged.

## Received Payments list

- Page title/view selector: **All Received Payments**, with a dropdown arrow; a blue **+ New** button and **••• More Actions**.
- Empty state: **No payments received, yet**; “Payments will be added once your customers pay for their invoices.”; **GO TO UNPAID INVOICES**; **Import Payments** link.
- Show a **Life cycle of a Customer Payment** diagram: Initial Request → Reminder 1 → Reminder 2 → Reminder N, followed by payment channels **PayPal**, **Credit Card**, **Bank**, and **Manual / Offline**.
- Search payment number, customer, reference, and mode. Provide a sortable, resizable table with Date, Payment #, Customer Name, Invoice #, Mode, Amount, and unused/unapplied amount.
- More Actions contains **Sort by** Created Time, Last Modified Time, Date, Payment #, Customer Name, Mode, Amount, Unused Amount; **Import** > Import Payments / Import Applied Excess Payments; **Export**; **Manage Custom Fields**; **Online Payments**; **Reset Column Width**; **Refresh List**.
- Keep import/export local and usable with CSV. Online Payments may be an explicit Coming soon placeholder because the recording shows a menu entry but no payment gateway interaction.

## Record Payment screen

- Full-page editor titled **Record Payment**, close X, fixed footer with **Save as Draft**, **Save as Paid**, **Cancel**.
- **Customer Name*** searchable customer selector.
- **Amount Received*** numeric currency input.
- **Bank Charges (if any)** numeric currency input.
- **Payment Date*** date input.
- **Payment #*** with number-series settings gear.
- **Payment Mode** searchable selector that can accept a custom mode.
- **Deposit To*** account selector (cash/bank accounts).
- **Reference#** text input.
- **TDS Deducted?** radio choices **No** and **Yes, Income TDS**. When selected, show and store the TDS amount.
- **Unpaid Invoices** allocation section with **Filter by Date Range**, **Clear Applied Amount**, and columns **Date**, **Invoice Number**, **Invoice Amount**, **Amount Due**, **Payment Received On**, **Payment**. Show the explanatory no-unpaid-invoices row when appropriate.
- Support allocating a payment across multiple eligible invoices for the selected customer. Prevent allocation above invoice balances or above Amount Received. Update each invoice balance/status through the existing invoice allocation logic. Display **Total**, **Amount Received**, **Amount used for Payments**, and **Unused Amount** as amounts update.
- Validate required customer, amount, date, payment number, and deposit account. Draft saves must not change invoice balances; Save as Paid applies allocations.

## Data and integration

- Reuse the existing local SQLite `payments_received`, `payment_received_allocations`, `invoices`, `customers`, `accounts`, and `number_series` tables.
- Add only the columns needed for payment status, TDS choice/amount, and last-modified time through an additive migration. Preserve all existing payment rows.
- Register `/api/payments-received` through the existing purchases API and use its invoice balance allocation behavior.
- Add the Payments Received UI as its own module and connect the existing sidebar entry and plus action to it. Do not modify Recurring Invoices, Invoices, or other screens shown later in the video.

## Implementation guardrails

- Do not add packages or upgrade dependencies.
- Keep styling scoped to the Payments Received module and match the site's existing Zoho-inspired appearance.
- Do not invent payment gateways, import file types, or extra accounting fields absent from the recording. CSV is the supported local import/export format unless the current app already provides another format.

# Re-analysis: Accounts > Chart of Accounts

Source: `Screen Recording 2026-12-21 095523.mp4` (488.7 s). This is the Chart-only portion of the recording inventory. The source was previously extracted at 0.5 s intervals (978 ordered frames); the relevant account states span approximately 3:50–5:22. The Journal states are documented separately in `video_inventory_journal.md`. Transaction Locking appears much later in a settings context and is not part of Chart of Accounts.

## Observed screens and controls

| Approx. time | Screen/state | Visible behavior |
|---|---|---|
| 3:50–4:10 | Chart of Accounts grouped list | Account type groups; account search; “All Accounts”/account-type view dropdown; account name, type, code, balance, description and row action. No recording names copied. |
| 4:10–4:25 | More Actions/import/export | Import Chart of Accounts, Export Chart of Accounts and Refresh List. CSV import: Account Name and Account Type required; Account Code, Parent Account and Description optional. Export downloads CSV. |
| 4:25–4:43 | New Account | Account Type* dropdown (visible default Other Current Asset); Account Name*; “Make this a sub-account” checkbox and conditional Parent Account dropdown; Account Code; Description textarea, max 500 characters; Add to favorites checkbox; type info tooltip; Save, Cancel and top close. |
| 4:43–5:22 | Account detail/transactions | Account heading/balance/type, Edit/close, Overview/Transactions/Activity Log. Transactions show date, journal/reference, description, debit and credit. Empty-state exact text is not legible and is ASSUMED. |

Account type values present in the local implementation include Cash, Bank, Accounts Receivable, Other Current Asset, Fixed Asset, Other Asset, Accounts Payable, Credit Card, Other Current Liability, Long Term Liability, Equity, Income, Other Income, Expense, Cost Of Goods Sold and Other Expense. Options not individually legible in the video and tooltip text are ASSUMED.

## Chart-specific UI decision

Chart of Accounts is a separate destination under Accounts, with its own grouped account list, account views, import/export, New Account form and account detail. The shared in-page Journal/Chart tab strip has been removed so this module no longer looks nested inside Journal. Account detail tabs (Overview/Transactions/Activity Log) remain because they belong to the selected account.

## Verification still required

The current browser regression confirms route rendering without exceptions. It does not prove every account type option or every CSV import error case. Hidden dropdown options and unreadable video text remain ASSUMED as noted above.

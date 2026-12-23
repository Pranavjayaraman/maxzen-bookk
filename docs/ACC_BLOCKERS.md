# Accounts blockers

| Area | Blocker | Resolution condition |
| --- | --- | --- |
| Automatic posting engine | Master lifecycle audit has unresolved workflow, propagation, dashboard, import/export and other gaps. Posting against unverified document transitions risks duplicate or missing ledger entries. | Complete the master lifecycle audit and verify all source event/version/void/reversal semantics first. |
| Full accountant completion | Opening balances, accounting locks, source-linked ledger rows, GST/TDS/TCS postings and P&L/Balance Sheet/Cash Flow are outside the currently verified slice. | Implement and reconcile the above in isolated databases; two complete green suite runs. |


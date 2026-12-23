# Accounts module scoped specification

## Chart of Accounts

- Use supported asset, liability, equity, income and expense groups in the account type control.
- Account names are unique under their parent; optional account codes are globally unique, case-insensitively.
- A sub-account must have an active parent in the same accounting group.
- Accounts referenced by journals/documents cannot be deleted. System accounts are protected. Parent accounts with active children cannot be made inactive.
- Bank account number input is persisted as a masked last-four representation; never store the raw number in the account record.
- Balances include Published journals and the original side of Reversed journals; a linked reversal offsets the original.

## Manual Journals

- Draft entries may be edited or deleted.
- Publishing requires at least two lines, an active account on each line, non-negative amounts with at most two decimals, one debit/credit side per row, and equal positive debit/credit totals.
- Published journals are immutable. Correct them with a linked reversing journal dated on or after the source journal date.
- Reversals swap debit and credit on every source line and preserve account/contact associations.

## Explicitly deferred

Automatic source-document posting, control-account/subledger reconciliation, GST/TDS/TCS postings, opening balances, fiscal locking, and financial reports are not in this scoped implementation. The master workflow inventory is incomplete, so these cannot yet be claimed as correct.


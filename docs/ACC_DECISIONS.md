# Accounts implementation decisions

- Keep all test mutations on the isolated workflow test database; do not seed `[TEST]` records into the local app database.
- Use same-type-group nesting (for example, asset under asset) for account sub-accounts.
- Treat a published journal as immutable and use a linked reversal to correct it.
- A reversal affects Chart balances together with its source journal. The source status is retained as `Reversed` for traceability.
- Store only the masked last four digits for newly entered bank account numbers.
- Automatic postings and accounting reports remain deferred until the master workflow audit is complete; the prompt's gate `docs/ALL_DONE.flag` does not exist.


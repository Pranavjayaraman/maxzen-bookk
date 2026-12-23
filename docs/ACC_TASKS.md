# Accounts module task tracker

Scope in this work: Chart of Accounts and Manual Journals only. The master lifecycle audit is not complete (`docs/ALL_DONE.flag` is absent), so automatic posting integration into other business documents is explicitly blocked.

| ID | Task | Status |
| --- | --- | --- |
| ACC-COA-01 | Add safe account attributes and indexes through additive migrations | DONE |
| ACC-COA-02 | Validate account types, parent grouping, duplicate names and codes, active state and protected/dependent accounts | DONE |
| ACC-COA-03 | Align Chart of Accounts create/edit type options with supported account model | DONE |
| ACC-JRN-01 | Validate journal lines, decimal precision, active account use and balanced publish | DONE |
| ACC-JRN-02 | Keep published entries immutable and allow draft edit/delete | DONE |
| ACC-JRN-03 | Add linked reversing journal and include both sides in account balance | DONE |
| ACC-QA-01 | Add isolated API checks and run complete existing workflow suite | DONE |
| ACC-GL-01 | Automatic, atomic, idempotent posting for every source document lifecycle | BLOCKED — requires the unfinished master lifecycle audit and dedicated posting design |
| ACC-GL-02 | Opening balances, fiscal-year lock, GST/withholding posting and accounting reports | BLOCKED — not safely verifiable until ACC-GL-01 and master audit are complete |
| ACC-GL-03 | Two consecutive complete accountant-suite runs | BLOCKED — accountant prompt's full scope remains incomplete |


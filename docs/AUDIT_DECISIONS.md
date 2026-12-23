# Audit Decisions

Date: 2026-12-22

| Question / conflict | Decision | Reason / effect |
|---|---|---|
| Attached prompt lists Inventory Adjustments, Transfer Orders and Locations, while earlier direct user requests removed those Inventory entries. | Follow the latest full-audit prompt's required module inventory for this audit; first inventory their current implementation and report any restored navigation explicitly before changing it. | The newest task document specifically asks for those Phase 1 pages. Do not silently reintroduce removed navigation until an implementation plan is recorded. |
| Attached prompt labels Banking, Accountant and Documents as Phase 2 disabled, while the app already has active Banking and Accounts pages and earlier direct requests built them. | Keep existing Banking, Journal and Chart of Accounts available. Mark only missing/unimplemented Phase 2 entries disabled. | Preserve existing user-requested functionality rather than regress it. |
| References mention “MAXZEN IT SOLUTIONS” and recordings contain private data. | Keep existing organization defaults as already configured; use synthetic `[TEST]` data in test databases and never copy personal/vendor details from recordings into fixtures. | Avoid leaking reference data and avoid changing production records. |
| Email delivery may lack SMTP configuration. | Persist an outbox/log entry and show “Sent (logged)” when SMTP is absent. | User can verify intent offline without claiming external delivery. |
| Audit prompt says to commit each module. | Do not commit this broad audit workspace while unrelated existing modifications are present; keep changes reviewable in the current branch and do not push. | Avoid bundling unrelated work or rewriting history. |
| Existing suite passes API scenarios but does not assert dashboard/report parity. | Label those areas partial/pending until explicit assertions exist. | A green test suite is not evidence for untested UI and propagation claims. |
| Browser route smoke only renders pages. | Report it as render smoke, never as a complete interactive crawl. | A click is verified only when the expected state/navigation/API result is asserted. |
| Workflow tests require duplicate records. | Insert duplicates only in the isolated temporary SQLite DB; verify duplicate guards and use the cleanup script only for DB files matching the strict `.tmp/workflow-e2e-*.sqlite` naming rule. | Live `data/items.sqlite` is never a test target. |


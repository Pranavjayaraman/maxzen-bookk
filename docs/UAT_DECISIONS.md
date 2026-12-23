# UAT decisions

- Treat the attachment as task instructions and retain it as `docs/UAT_PROMPT.md`.
- Run UAT from branch `uat` and create the `pre-uat` tag at the original current HEAD; pre-existing workspace modifications were already present and are not part of this UAT baseline. Do not commit unrelated pre-existing modifications.
- Do not install Playwright: `scripts/run_workflow_tests.cjs`, `scripts/ui_crawl.cjs`, and `scripts/ui_interaction_audit.cjs` already use Chrome DevTools Protocol. Reuse this project browser test tool and do not change package dependencies.
- Use fresh isolated SQLite DBs under `.tmp/` for test runs. Do not touch the normal app database or the already running port-5000 app with mutations.
- The prompt says UAT should run only after ALL_DONE and ACCOUNTANT_DONE flags. Neither exists; continue read-only inventory/baseline and document the unmet gate, but do not claim UAT acceptance completion.
- Where a requested perspective requires a module absent from the current nav or permissions absent from the app, record it as a product defect/blocker instead of fabricating a successful result.

# Combobox work state

Branch: `combobox`. Baseline tag: `pre-combobox`.

Current step: Step 1 shared control foundation; page-by-page completion has not begun. Latest `node scripts/audit_inputs` counted 332 native select templates and 6 datalist templates (0 syntactically adjacent text/select pairs) and rendered 25 routes. These counts are an inventory, not proof that pages are verified. `public/ui-system.css` is the existing token layer. The app uses a Node HTTP server, browser JavaScript modules, SQLite and migrations; there is no central lookup module and no Playwright package. Existing UI tests use installed Chrome through CDP; this remains the browser-test mechanism.

`SearchableSelect` is globally bootstrapped from `public/shared-controls.js`. The original select is hidden inside the wrapper as a compatibility form-value store. The focused browser test passes filtering (including Tamil), keyboard selection, value/event round-trip, invalid free-text rejection, Escape restore, upward flip at viewport bottom, and local search over 10,000 options in 112 ms. A payment-mode datalist is closed-list searchable; a carrier test datalist accepts custom text. This does not constitute full CreatableCombobox migration. `LookupCombobox`, `InputGroup`, central lists, migration/rollback, remaining datalists and page-by-page checks have not been implemented. No pages are complete yet.

Safe commands:

- `npm start` (the app listens on port 5000 by default)
- `node scripts/run_workflow_tests.cjs` (fresh `.tmp/workflow-e2e-*.sqlite`)
- `node scripts/audit_inputs` (static source + isolated 25-route Chrome crawl inventory)
- `$env:COMBO_COMPONENT_ONLY='1'; node scripts/run_workflow_tests.cjs` (focused shared component browser test)

Do not create `docs/COMBO_DONE.flag` until every global prompt requirement is actually verified. Keep the flow UI/input only; preserve existing data values and business logic. Existing changes before this task are still uncommitted on this working tree; commit only combobox-specific slices when a page is actually complete.


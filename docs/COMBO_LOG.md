# Combobox work log

## Step 0 — baseline inventory

- Stack: Node HTTP server, browser JavaScript modules, SQLite. No frontend build step or central lookup registry.
- Existing shared visual tokens: `public/ui-system.css` (Inter, green/white palette, borders and focus states).
- Latest static audit: 332 native select templates, 6 datalist templates, 0 syntactically adjacent search-input/select pairs, across the source files scanned by `scripts/audit_inputs`. This adjacency detector is heuristic and cannot prove that all separate controls represent distinct values; page-level verification is still pending.
- Latest runtime crawl: 25 routes. Earlier runtime crawl found 228 visible controls and 0 visible native selects after enhancement, with no browser exceptions or failed requests in that route crawl. Re-run the full crawl after any page changes.
- Initial native select inventory is in `docs/COMBO_INPUT_INVENTORY.md`; classifications marked `review` are heuristic and require per-page confirmation.
- Existing separate search/select pair example: customer Payment Terms uses `[data-term-search]` beside `select[name=payment_term_id]`. Search is moved into the shared select control when that select is enhanced; verify this specific behavior on the Customer form.
- Datalists include customer display-name suggestions and journal account/contact suggestions. These are not yet migrated to LookupCombobox/CreatableCombobox.

## Step 1 — shared SearchableSelect foundation

- Added `public/shared-controls.js` and `public/shared-controls.css`, loaded once from `public/index.html` after module scripts so dynamically rendered selects are caught by MutationObserver.
- Each native select becomes one visible ARIA combobox/listbox. The original select remains hidden as the backing form control and dispatches the existing `input`/`change` events after selection; its values are not remapped.
- Menu uses a fixed portal layer, vertical placement, upward flip at viewport bottom, internal scroll, grouped options, case-insensitive filter, selected tick, no-match state, clear for optional fields, live result count, and keyboard navigation.
- Browser test in `scripts/shared_controls_browser_check.cjs` covers word filtering, ArrowDown/Enter selection, legacy FormData value, change event, rejection of unmatched required text, Escape restore and flip above the field at viewport bottom.
- Added a 10,000-option browser performance check; filtered selection rendered in under one second (most recent run: 108 ms).
- Passed the full isolated workflow suite (`WORKFLOW_TESTS 27/27`) and UI crawl while the shared component was loaded. The broad interaction audit saw 0 native dropdowns/option selections, 0 exceptions and 0 failed requests, with 163 controls having no observed effect; add component-specific expected-outcome checks page by page.
- Removed Customer Payment Terms' separate search field and option-hiding listener; its enhanced select is now the one type-and-select field.
- Removed Bills' duplicate `bill-picker` implementation and picker CSS. `bmEnhanceSelects` still removes its old line-row search inputs and delegates to the shared SearchableSelect; form values and existing selection events stay on the original selects.
- Removed the Purchase Orders vendor search input and line-item search input, along with their option-hiding listeners. The vendor and item controls now use the shared select field; the original item-change dependent rate/description handler remains.
- Browser opened the Purchase Order and Customer forms and asserted that those duplicate search fields are absent and the vendor/item/payment-term selects are enhanced.
- Latest isolated focused browser check passed: type filtering (including Tamil Nadu), ArrowDown/Enter, legacy form value and change event, required free-text rejection, Escape restore, bottom-of-viewport upward flip, and a 10,000-option search (112 ms). Payment mode is rendered as a closed searchable select; a carrier test datalist accepts and submits a custom value. Customer and Purchase Order duplicate search fields remain absent.
- A direct invocation of `scripts/shared_controls_browser_check.cjs` using its default `http://127.0.0.1:5000` target failed because shared controls were not loaded at that non-isolated target. Re-run via `$env:COMBO_COMPONENT_ONLY='1'; node scripts/run_workflow_tests.cjs` passed using a fresh isolated test server. This was a test-target issue, not a component failure.


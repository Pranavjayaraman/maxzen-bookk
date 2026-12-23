# COMBOBOX PROMPT: One input = one control. Merge every separate "text field + dropdown" into a single type-and-select field, page by page. NEVER STOP IN THE MIDDLE.

How to use: save as `docs/COMBO_PROMPT.md` and tell Codex: "Read docs/COMBO_PROMPT.md and execute it completely. If docs/COMBO_STATE.md exists, resume from it. Do not ask questions. Do not stop until docs/COMBO_DONE.flag exists."
Best run order: after the master workflow and accountant prompts (they add forms), before the UAT prompt (so UAT tests the final inputs).

---

## PROBLEM TO FIX

On many pages of the website, **one piece of data has two separate controls**: a text field for typing and a separate dropdown for choosing (or a typed field where a list should exist, or a native `<select>` that cannot be searched). Users must use two boxes for one value, values get typed inconsistently, and the same data is collected in different ways on different pages. Fix this everywhere: **each data item gets exactly one control that lets the user type to search and pick from the list**, behaving the same on every page.

Assumption (record in `docs/COMBO_DECISIONS.md`): "text field and dropdown separate for one input" means one value is split across two boxes. Where the second box is really a **unit/type attached to a number** (quantity + unit, discount + percent/amount, phone code + number), keep both parts but merge them into a single **input group** (one bordered control).

## MODE AND PERSISTENCE PROTOCOL

1. **Autonomous.** Do NOT ask for permission or clarification. Start now, continue until every page is done or your usage limit ends. If ambiguous, choose the most sensible option, apply it consistently, record it in `docs/COMBO_DECISIONS.md`.
2. **Never stop, never hand control back.** A turn ends only when `docs/COMBO_DONE.flag` exists (Step 6). No "should I continue?", no summaries of remaining work. After finishing a page, tick it, commit, and **immediately start the next page in the same turn**.
3. **Resume-safe.** Keep `docs/COMBO_PROGRESS.md` (every page and modal: Pending / In progress / Done / Verified), `docs/COMBO_STATE.md` (where you are, how to run app and tests), `docs/COMBO_LOG.md` (per page: inputs found, classification, changes, files, decisions), `docs/COMBO_BLOCKERS.md`. At the start of every run read them, run `git status` and `git log -5`, confirm the app runs, continue from the first unfinished page.
4. **Error protocol.** Any error (build break, failing test, browser crash, timeout, busy port, locked database, missing dependency, flaky wait): read it, find the root cause, fix, re-run. Install missing free dev dependencies. Retry up to **5 attempts with different approaches**, then log it in `docs/COMBO_BLOCKERS.md`, mark the page BLOCKED, move on, and sweep blocked items at the end (twice). Never delete or weaken tests, add `skip`, or hide errors.
5. **Safety.** `git tag pre-combobox`, work on branch `combobox`, commit after every page (`ui: combobox <page>`). Tests run on a separate test database (`APP_ENV=test`, rows tagged `[TEST]`). Never touch the real database, never force-push or rewrite history, never add paid services or commit secrets. **UI and input handling only:** do not change business logic (GST, stock, totals, status machines, accounting postings), API routes or database meaning. Data migrations (Step 2) must be non-destructive and reversible.
6. **Keep the existing design system:** light green + white theme, Inter font and type scale, design tokens, shared components, MAXZEN logo. The new component uses the same tokens and is the single place where dropdown behaviour lives.

## STEP 0: INVENTORY (no questions)

1. Detect the stack, run the app and tests, read the shared components and the central lookups module (states, tax types, payment modes, terms, units, statuses, and so on).
2. Write `scripts/audit_inputs` that scans the code **and** the running pages (Playwright) and reports: every native `<select>`, every `<datalist>`, every shared-dropdown usage, every pair of adjacent text input + select that belong to one value, every free-text input whose name matches a lookup (state, city, country, payment mode, payment terms, unit, tax, GST treatment, reason, carrier, category, account, location, salesperson, customer, vendor, item, status), and every line-item cell with a picker. Output a table: page, field label, current control(s), classification (A, B, C or D below), target component.
3. Build `docs/COMBO_PROGRESS.md` listing **every page, form, modal, drawer, filter bar, table toolbar and line-item row** that has such inputs (Home, Items, Inventory, all Sales and Purchases forms and filters, Accountant pages, Settings pages, Reports filters, login/profile). Then start Step 1.

## STEP 1: BUILD THE SHARED COMPONENTS FIRST (once, reused everywhere)

Classify every input into one of four kinds and give each kind one shared component:

**A. Closed list (value must come from a fixed list)**: state, place/source of supply, tax type/GST treatment, tax preference, GST rate, payment mode, payment terms, unit, item type, challan type, adjustment reason, salutation, country, currency, status filters. Component `SearchableSelect`: click or type to open, type to filter, pick one, free text not allowed (shows "No match" instead).

**B. Master-data lookup (value is a record)**: customer, vendor, item, account (chart of accounts), location, salesperson, user, bank/cash account, invoice/bill pickers for payments and credits. Component `LookupCombobox`: type to search **on the server** (debounced 250 to 300 ms, paginated or infinite scroll, works with 10,000+ records), shows primary text plus secondary info (customer: GSTIN and state; item: SKU, rate and stock on hand; account: code and type; vendor: GSTIN; invoice: number, customer, balance), a pinned **"+ New ..." option** that opens the existing quick-create form in a modal and selects the new record when saved, recent selections at the top, clear button for optional fields, disabled/read-only/error states.

**C. Open list with suggestions (free text allowed)**: carrier name, tracking text, reason/notes categories, expense description, city, bank name, shipping method, salesperson names not in master, custom reasons. Component `CreatableCombobox`: suggests previously used values (distinct values from the database, most used first), lets the user type a new value and accept it ("Use 'xyz'"), trims and normalises case/spacing, stores text.

**D. Value + attached option (one number with a unit or type)**: quantity + unit, discount value + (% or amount), phone country code + number, rate + tax-inclusive toggle, percentage + base, amount + currency, weight/dimension + unit. Component `InputGroup`: one bordered control, number/text on one side and the small select on the other side, shared focus ring, errors under the whole group, same height and font.

**Behaviour required of A, B and C (identical on every page):**
- **Opens vertically, directly below the field, same width as the field (menu may be wider only inside table cells, min-width about 320px, still left-aligned and vertical); flips upward when there is no room; never opens sideways or right-to-left; never clipped** by modals, tables or scroll containers (render in a portal/fixed layer and reposition on scroll and resize).
- Type to filter (case-insensitive, matches start of words and codes, e.g. "33" finds Tamil Nadu (33), "sivan" finds SIVAN TECHNOLOGIES), highlighted match, max height about 280px with inner scroll, light-green hover and selected item, selected item shown in the closed field, clear button where optional, placeholder, helper text, error and disabled states.
- **Keyboard and accessibility:** ARIA combobox pattern (`role=combobox`, `aria-expanded`, `aria-controls`, `aria-activedescendant`, listbox/option roles, label association), Up/Down/Home/End, Enter selects, Esc closes, Tab selects the highlighted item and moves on, type-ahead, screen-reader announcements for result count.
- **Touch and mobile:** large tap targets (32px+), no hover-only behaviour, menu usable at 390px width (full-width sheet is allowed on mobile, still vertical), virtual keyboard does not cover the list.
- Selected value persists after save, reload and when the form is reopened for edit (prefilled with label, not an id); validation messages (required, no match, duplicate) come from one place; works in filters and table toolbars too.
- Never reset other fields unexpectedly; dependent logic still fires on selection (customer sets place of supply, payment terms, addresses and GSTIN; item sets rate, HSN/SAC, GST rate, unit, stock hint; state change recalculates CGST/SGST vs IGST; payment terms set due date).
- Same component for create, edit, clone, convert and import preview screens.
- Component tests (unit and browser), plus a small "kitchen sink" page or story listing every variant (A, B, C, D; empty, loading, error, disabled, long text, Tamil text, 10,000 options).

Use the existing central lookups module for A-lists (extend it where lists are missing; no copies of lists inside pages). For B-lists add or reuse search endpoints with `q`, `page`, `per_page` and lightweight responses (id, label, secondary fields); keep them indexed and fast. Keep the API contract backward compatible: endpoints accept the new id/code and still accept legacy values.

## STEP 2: DATA MIGRATION FOR EXISTING VALUES (safe and reversible)

Where a field used to be free text and is now a closed list or a lookup, existing rows may contain variants ("tamilnadu", "TN", "Tamil nadu", "33"). Write an idempotent migration with a dry-run mode that:
- maps variants to the canonical lookup value (states to name+code, payment modes, terms, units, tax types, and similar);
- for lookups (account, location, salesperson), matches by name or code;
- keeps every unmappable value as a **custom value** (flagged, still displayed and editable, never deleted or blanked) and lists them in `docs/COMBO_MIGRATION_REPORT.md`;
- never changes monetary or tax amounts and never rewrites posted documents' snapshot values; historical documents keep what they stored and show it correctly in the new control.
Test the migration on a copy of seeded legacy-style data, then run it on the test database; provide a rollback script.

## STEP 3: PAGE-BY-PAGE LOOP (the main work; one page fully finished before the next)

For EACH page, form, modal, drawer, filter bar and line-item row in `docs/COMBO_PROGRESS.md`, in the order of the sidebar (Home, Items, Inventory, Sales in menu order, Purchases in menu order, Accountant, Settings, Reports, Login/Profile), do this loop completely:

1. **Analyse the page** (run it, screenshots at desktop 1440, tablet 768, mobile 390). List every input with its current control(s) and classification A/B/C/D in `docs/COMBO_LOG.md`. Look especially for: a text box plus a dropdown for the same value, a native `<select>`, a free-text box that should be a list, a picker inside a line-item table, duplicate fields (for example "State" typed on one page and chosen on another), and filter dropdowns that open differently.
2. **Replace** each one with the right shared component (A, B, C or D). Delete the old extra control, the old duplicate list and the old glue code. One data item, one control. Keep labels, required markers, error placement and tab order consistent with the design system.
3. **Wire the data:** bind to the lookups/endpoints, make selection fill the dependent fields, make save/edit/reload round-trip correctly, make the form payload backward compatible with the API.
4. **Verify the page** with Playwright: open each control with mouse and keyboard, filter by typing (including Tamil text), select, clear, choose "+ New" (where B), save, reload, reopen for edit, check prefilled values and dependent fields; check opening direction (vertical, flips at the bottom of the viewport and inside modals and table cells, never sideways, never clipped); check mobile width; check no console errors or failed requests; run existing tests for that page and fix regressions.
5. **Record and move on:** mark the page Done in `docs/COMBO_PROGRESS.md`, finish its section in `docs/COMBO_LOG.md`, commit `ui: combobox <page>`, and start the next page immediately.

Cover at least these field families wherever they occur (do not limit yourself to this list): customer, vendor, item (including every line-item row), account/paid-through/deposit-to/expense account/adjustment account, location (including from/to in transfers), state, place of supply, source of supply, billing/shipping state and country, GST treatment, tax preference, GST rate, payment terms, payment mode, unit, discount type, carrier, delivery method, reason fields, challan type, salesperson, user/role, report filters (account, contact, location, status, date presets), view/status dropdowns on every list, import column mapping, bulk update from/to account, recurring frequency.

## STEP 4: GLOBAL PASS

After all pages are Done:
1. Re-run `scripts/audit_inputs`. The result must show **zero** native `<select>` elements outside the shared component, zero `<datalist>`, zero text-plus-dropdown pairs for a single value, zero free-text inputs that should be lists, and zero duplicated option lists in pages. Fix anything left.
2. Re-check every page once more at the three sizes for opening direction, clipping, theme colours, fonts and alignment.
3. Run the whole test suite, the existing UI crawl/UAT tests if present, and a performance check (a lookup with 10,000 records searches within about one second and the menu scrolls smoothly).

## STEP 5: FIX-AND-RETEST LOOP

Run everything from a fresh test database; write results in `docs/COMBO_REPORT.md` (page-by-page result, defects, fixes); fix every defect at the root cause; re-run the **whole** suite from the start; repeat until **zero failures in two consecutive full runs**.

## STEP 6: DEFINITION OF DONE AND FINISH

Done only when all are true, with numbers in `docs/COMBO_REPORT.md`:
- Every page, modal and filter in the progress file is Done and verified; the audit script reports zero leftovers.
- Every input uses A, B, C or D; every dropdown opens vertically below its field (flipping up when needed), is never clipped, and supports typing, keyboard, touch and screen readers.
- Existing data migrated safely (report written, nothing lost); forms save and reload values correctly; dependent-field logic still works; API stays backward compatible.
- Tests pass in two consecutive full runs; no console errors or failed requests on the changed pages; business logic untouched.
- `docs/COMBO_BLOCKERS.md` is empty or lists only truly impossible items with reasons.

Finishing steps: update `docs/COMBO_STATE.md`; write `docs/COMBO_FINAL_SUMMARY.md` (components built, pages converted, fields converted per kind, migrations, defects fixed, decisions, exact commands for the app, tests, audit script and migration rollback); leave work committed on branch `combobox` (do not merge). As the very last action create `docs/COMBO_DONE.flag` with the date and final counts.

Until `docs/COMBO_DONE.flag` exists, keep working. Start now with Step 0. Do not ask me anything.
# UI/UX Fix Log

## Decisions

- Use the existing `public/maxzen-logo.png` as the brand reference because the suggested `assets/logo-original.jpg` was not supplied. Keep the existing logo pixels unchanged.
- Preserve all current routes, feature behavior, API calls, database behavior, and saved values. This pass is frontend-only.
- Keep each route's specialized document layout when needed, while consolidating shared visual controls only when inspection confirms a safe shared behavior.
- Do not claim a page is complete until its relevant desktop, tablet, and mobile states have been opened and checked.

## Inventory findings

- The project is a vanilla JS/HTML app on Node's built-in HTTP server, with route-specific modules under `public/`; no framework/build system was found.
- The shell currently uses a navy/blue/grey palette, `DM Sans` and `Manrope`, and CSS is split between a compressed shell stylesheet and per-module stylesheets.
- The local app was reachable at `http://127.0.0.1:5005` (HTTP 200) during inventory.
- 29 navigation pages plus shared shell, settings/PDF-template, custom-view, email and print surfaces are tracked in `docs/UI_FIX_PROGRESS.md`.

## Page findings and changes

### Shared shell and home dashboard — 2026-12-21

**Issues found:** The top bar used a generic Books mark and Demo company name instead of the provided Maxzen brand. Global shell tokens were navy/blue and typography mixed `DM Sans` and `Manrope`. Brand colors were hard-coded through shell aliases. Focus rings and browser-default checkbox sizing were inconsistent. Home dashboard layout remained within the viewport at the checked sizes.

**Fixes made:** Added `public/ui-system.css` with green/teal brand tokens and alias variables for existing shell colors, one Inter/system font stack, visible focus outlines, green active/hover states, and standardized radio/checkbox sizing. Replaced shell brand and organization initials with the existing Maxzen logo and descriptive alt text. Updated document title/theme color and favicon. Replaced the dashboard's Demo greeting with the company name. The shared palette now colors the home hero and stock bars green.

**Files touched:** `public/index.html`, `public/app.js`, `public/ui-system.css`.

**Verification:** Chrome screenshots were captured at 1440×1000, 768×1024, and 390×844; document width did not exceed viewport width. The home dashboard and quick-create item form were opened at mobile width. `node --check public/app.js` passed. The app endpoint returned HTTP 200. Full modal/button flows and module CSS overrides are still pending.

**Remaining shell follow-up:** Sidebar/menu keyboard operation, other quick-create entries, universal list dropdown behavior, and branding on PDF/email templates are not verified. The theme token layer is in place, but module-specific hard-coded colors have not yet all been migrated.

### Items list — 2026-12-21

**Issues found:** Item table headers used 9px text, values and linked item names 11px, and footer/count labels 10–11px, below the target scale. The list uses blue highlights inconsistent with the brand palette. Long linked names clipped without a title tooltip. The wide table does stay within its own scroll container on small viewports.

**Fixes made:** Applied readable 12px headers, 13px row/name text and 12px footer text; updated hover/link/sort colors to the green token palette; added accessible item name/title text and decorative-image alt text. Kept column widths and horizontal scrolling intact.

**Files touched:** `public/items-module.js`, `public/ui-system.css`.

**Verification:** Opened Items list in Chrome at 1440×1000, 768×1024 and 390×844. Page document width did not exceed the viewport; table overflow remains internal to the table. Items form, detail panel, view menu, column menu, import/export and row actions are not yet checked.

**Follow-up found during detail/form inspection:** `items-module.css` used generic `im-*` classes that collided with invoice form styles in `invoices-module.css`. In particular, invoice CSS set the Items form page to `height:100vh`, pushing its fixed Cancel/Save footer 58px below the mobile viewport. Namespaced the Items module's CSS classes to `items-*`, fixed the detail toolbar to wrap on phones, and constrained the item title. The form now fits the 390×844 viewport, the footer remains visible at y=784, and the X button returns to All Items. Item detail has no horizontal viewport overflow after the fix.

**Files touched:** `public/items-module.js`, `public/items-module.css`, `public/ui-system.css`.

**Additional UI text update:** Replaced the placeholder Demo organization label in the shell, home greeting and Settings display with MAXZEN IT SOLUTIONS. Settings' “Edit” buttons still only show a placeholder toast; these controls need backend/form follow-up and were left unchanged per the UI-only rule.

### Banking and Chart of Accounts responsive pass — 2026-12-21

**Issues found:** The Chart of Accounts view/action popovers carried the native `hidden` attribute, but a component `.bk-menu` display rule overrode the browser's hidden behavior. The filter menu was visible on initial load and expanded the page width. Banking tabs/actions and Chart of Accounts rows also exceeded the available tablet width; table columns wrapped into narrow stacks.

**Fixes made:** Added `[hidden] { display:none !important }` after module styles. Allowed Banking headers to wrap, constrained the tab strip, and gave Chart of Accounts rows a minimum readable width inside a horizontally scrollable panel.

**Files touched:** `public/ui-system.css`, `public/index.html` (ensured module styles load before the shared overrides).

**Verification:** Opened Banking and Chart of Accounts at 1440×1000, 768×1024 and 390×844. Neither page's document nor body width exceeded the viewport. Chart rows stay readable and scroll within their panel on tablet/mobile. Account edit/detail, banking dialogs and all menu actions remain pending.

### Bills and Purchase Orders mobile lists — 2026-12-21

**Issues found:** The Bills list action bar extended beyond the phone viewport, and the empty message was centered across a wide table so it could be off-screen. Purchase Orders had the same empty-state problem; its empty row retained the full wide-table minimum width. The Banking overview's mobile header title absorbed spare flex height and left a large gap before the actions.

**Fixes made:** Allowed Bills list actions to wrap, hid table headers only while each table is in its empty state, and shrink-wrapped those empty tables to the visible panel. Corrected Banking mobile header flex sizing. Reduced mobile Purchase Orders empty-state padding and kept its title/action buttons readable.

**Verification:** Captured and inspected mobile screenshots at 390×844 for Bills, Banking and Purchase Orders. All visible controls fit and empty messages appear within their panels; document/body widths remained 390px.

### Payment Received, Credit Notes and Shipments mobile follow-up — 2026-12-21

**Issues found:** Payments Received and Credit Notes empty states were still rendered inside wide, non-wrapping data tables, creating horizontal scrollbars and clipping the headline/call-to-action on phone width. The payment lifecycle labels also broke words awkwardly. Shipments retained blue primary buttons despite the shared green brand update. The Credit Notes empty state showed a Zoho Books label despite the instruction to keep Zoho branding out of the site.

**Fixes made:** Empty table states now render as full-width blocks on narrow screens, with readable responsive headings and wrapping descriptions. Payment lifecycle reminders switch to a two-column grid on small phones. Shipments primary actions and link accents use the shared green tokens. Replaced the Credit Notes Zoho-branded help placeholder with a neutral credit note guide label.

**Files touched:** `public/credit-notes-module.js`, `public/ui-system.css`.

**Verification:** Re-ran the 29-route viewport pass at 1440×1000, 768×1024 and 390×844; no document/body horizontal overflow was found. Re-opened the 390px Payments Received and Credit Notes empty states and confirmed the text and actions fit inside the panel. JavaScript syntax checks for all `public/*.js` and `server.js` passed. `http://127.0.0.1:5005` returned HTTP 200. This confirms layout and script syntax only; each page's full create/edit/detail/modal/action flows remain under audit.

## Working tree / commit note

The repository was already broadly modified and contained unrelated untracked modules and migrations when this audit resumed. I did not create per-page commits because that would risk committing unrelated work. The responsive fixes above are present in the working tree and can be reviewed in the listed files.

### Local route recovery and focused audit — 2026-12-22

The earlier browser pass was pointed at port 5005, but `npm start` runs this checkout on port 5000. Restarted the local server and reran the route smoke and 29-route viewport audit on port 5000. All navigable sidebar routes listed in the progress report rendered content. No document/body horizontal overflow was reported at desktop/tablet/mobile widths. Items list controls were enumerated and the New Item open/close check returned to the list. No functional flows are claimed complete from those smoke checks; detailed forms, detail screens, menus, dialogs, and button actions remain to be exercised section by section.

### Chart of Accounts dropdown orientation — 2026-12-22

**Issue:** The Chart of Accounts view dropdown needed a vertical option list; its mobile placement could also extend beyond the left viewport edge.

**Fix:** Made the view menu a vertical flex column, made each option occupy a separate full-width row, and anchored the menu to the Chart of Accounts header with right alignment on narrow screens.

**Verification:** Opened the dropdown at 390×844. The search box and each account-type option render one below another, the menu is fully inside the viewport (x=89 to 359), and document width remains 390px. Screenshot: `.tmp/chart-dropdown-mobile.png` (temporary, not tracked).

# Full Website UI/UX Audit Progress

Audit started 2026-12-21. Continue at the first `Pending` route. A route marked `In progress` has not passed the desktop/tablet/mobile checks yet.

## Step 0 — Inventory

- [x] Stack, styling and startup command identified.
- [x] Local app confirmed at `http://127.0.0.1:5005` (HTTP 200).
- [x] Main navigation route inventory recorded below.
- [ ] Per-page control inventory and three-size screenshot review.
- [ ] Modal/dialog inventory checked against each module.

**Stack:** plain HTML/CSS/JavaScript single-page shell, served by `server.js` using Node's built-in HTTP server; feature modules are separate browser JS/CSS files in `public/`. There is no framework or build/lint script. `npm start` runs `node server.js`. The primary shared shell styling is `public/styles.css`; most mature modules also have their own CSS. Browser navigation is driven by `data-page` values and the `page` state in `public/app.js`, with module scripts mounted into the shell. Several screens use other modules' component functions and shared `public/custom-view-builder.js` / `public/email-composer.js`.

## Page and screen checklist

Common audit per route: main/list screen, top actions and menus, search/filter/view controls, empty/loading/data states, create/edit form, detail/split view, row actions, confirmation dialogs, and responsive layout where the route supports them. Mark individual surfaces Done in the notes after opening and checking them.

| Route / area | Main implementation | Status | Summary |
|---|---|---:|---|
| App shell, sidebar, global search, quick create, account/avatar, mobile navigation | `public/index.html`, `public/app.js`, `public/styles.css`, `public/ui-system.css` | In progress | Brand and token updates done; navigation/input behavior still under audit |
| Home dashboard | `public/app.js`, `public/ui-system.css` | Done | Rebranded; desktop/tablet/mobile screenshots checked; no page-level horizontal overflow |
| Items | `public/items-module.js`, `public/items-module.css`, `public/ui-system.css` | In progress | List and detail checked; form footer collision fixed and close verified; other item menus/forms remain |
| Inventory Adjustments | `public/app.js` | Pending | Stock summary, adjustment form, history/list |
| Transfer Orders | `public/purchases.js` | Pending | List, create/edit, detail, actions |
| Locations | `public/purchases.js` | Pending | List/settings and editor |
| Shipments | `public/shipments-module.js` | Pending | List/views, create/edit, detail, menus |
| Packages | `public/packages-module.js` | Pending | List/views, create/edit, detail, menus |
| Customers | `public/customers-module.js` | Pending | List, views, add/edit, detail, imports/exports, dialogs |
| Quotes | `public/quotes-module.js` | Pending | List, form, detail, templates, email, import/export |
| Retainer Invoices | `public/retainer-invoices-module.js` | Pending | List/views, form, detail, actions |
| Sales Orders | `public/sales-orders-module.js` | Pending | List, form, detail, status and action menus |
| Invoices | `public/invoices-module.js` | Pending | List, form, detail, PDF/email, payments and menus |
| Recurring Invoices | `public/recurring-invoices-module.js` | Pending | List, profile form/detail, child invoices/actions |
| Delivery Challans | `public/delivery-challans-module.js`, `public/delivery-challan-enhancements.js` | Pending | List, form/detail, PDF/email, dialogs |
| Payments Received | `public/payments-received-module.js` | Pending | List, form/detail, allocation and menus |
| Credit Notes | `public/credit-notes-module.js` | Pending | List, form/detail, import/export and dialogs |
| Vendors | `public/vendors-module.js` | Pending | List, add/edit, detail, import/export, dialogs |
| Expenses | `public/expenses-module.js` | Pending | List, form/detail, receipt, import/export |
| Recurring Expenses | `public/recurring-expenses-purchases.js` | Pending | List, profile form/detail, menus |
| Purchase Orders | `public/purchase-orders-module.js`, `public/ui-system.css` | In progress | Mobile empty state and header corrected; list/form/detail actions pending |
| Purchase Receives | `public/purchases.js` | Pending | List, receive form/detail, actions |
| Bills | `public/bills-module.js`, `public/bills-enhancements.js`, `public/ui-system.css` | In progress | Mobile toolbar wrap and empty state checked/fixed; form/detail/actions pending |
| Recurring Bills | `public/recurring-bills-module.js`, `public/recurring-bills-video.js` | Pending | List/profile form/detail and actions |
| Payments Made | `public/payments-made-video.js` | Pending | List, form/detail and menus |
| Vendor Credits | `public/vendor-credits-video.js` | Pending | List, form/detail, menus/dialogs |
| Banking | `public/banking-module.js`, `public/banking-full.js`, `public/ui-system.css` | In progress | Desktop/tablet/mobile page widths checked; dropdown visibility and responsive tabs corrected; forms/details pending |
| Journal | `public/banking-module.js` | Pending | List, journal form/detail, templates and actions |
| Chart of Accounts | `public/banking-full.js`, `public/ui-system.css` | In progress | Default view menu and table overflow fixed; list checked at three widths; account editor/actions pending |
| Settings and organization profile | `public/app.js`, `public/pdf-templates-module.js` | Pending | Organization, locations, number series, settings dialogs |
| PDF Templates | `public/pdf-templates-module.js` | Pending | Template list, editor, logo/profile modal, preview |
| Shared custom view builder | `public/custom-view-builder.js` | Pending | Used by list pages across Sales/Purchases/Items |
| Shared email composer | `public/email-composer.js` | Pending | Used by document modules |
| PDF/print output | module template builders and `public/pdf-templates-module.js` | Pending | Quote, sales order, invoice, bill, credit/receipt, print/download |

## Repeated input/control inventory (candidate implementations to compare)

| Control | Initial locations found | Audit status |
|---|---|---:|
| Search box / global shortcut | Shell, item and all module list toolbars | Pending |
| View dropdown / New View builder | Items and Sales/Purchases module lists | Pending |
| Searchable/select dropdowns | Forms, filters, account/customer/vendor/item pickers, banking | Pending |
| Date and date-range fields | Sales/Purchases/Banking forms, filters, exports | Pending |
| Money, quantity, rate and percentage inputs | Items, document forms and totals | Pending |
| GST treatment, tax, state/place-of-supply selectors | Customers, vendors, item and document forms | Pending |
| Phone, email, address and GSTIN fields | Customer/vendor and organization forms | Pending |
| File/image upload | Items, customers, documents and templates | Pending |
| Line-item tables, totals and row menus | Quotes, orders, invoices, bills, credits, payments | Pending |
| Modal, drawer, close, confirmation, toast and validation banner | All modules | Pending |
| Empty/loading states and pagination | All list modules | Pending |
| PDF preview, print, download and email/share | Printable document modules | Pending |

## Resume notes

- Existing progress file did not exist before this inventory.
- The available brand asset is `public/maxzen-logo.png`; the attachment's suggested `assets/logo-original.jpg` is not present. This existing image shows the teal MAXZEN mark and will be sampled for palette decisions; original image remains untouched.
- Initial inspection shows mixed shell/module styles and a blue/navy shell palette. Detailed page findings and fixes belong in `docs/UI_FIX_LOG.md`.
- Shell/home dashboard screenshots have been checked at 1440×1000, 768×1024, and 390×844. Items list was opened at the same sizes; the wide table scrolls inside its own container. Continue with Items form/detail/menus.
- A Chrome route smoke pass opened all 29 sidebar pages and confirmed a populated heading/content surface on each (no uncaught browser exceptions observed). Settings is outside the nav and still needs a direct check. This is a route smoke pass, not a full page visual audit.
- A 29-route responsive viewport pass found a hidden Chart of Accounts view popover exposed by author CSS and Banking/Chart responsive overflow. Added a global `[hidden]` override and contained Banking tabs and Chart of Accounts rows; retested those two routes at desktop/tablet/mobile with no page-level horizontal overflow.
- Mobile Bills, Banking and Purchase Orders screenshots exposed clipped toolbar buttons, an overgrown Banking heading block and centered empty states outside the viewport. Toolbar wrapping, flex sizing and empty-table layouts were corrected and rechecked at 390×844 with no page-level horizontal overflow.

- Follow-up: The 29-route responsive pass was repeated at 1440×1000, 768×1024 and 390×844 after the latest fixes; no page-level horizontal overflow was found. Payments Received and Credit Notes mobile empty states were reworked to wrap correctly, and Shipments primary actions now use the green brand color. The full modules' forms, detail pages, menus and modal flows still need page-by-page review; do not treat this viewport pass as complete coverage.
- Commit note: the working tree already contained many unrelated modified and untracked module/API/migration files before this audit work. No audit commits were created, to avoid mixing the audit with those changes or bundling unrelated work. Review the working tree and commit the isolated UI changes after the larger in-progress changes are separated.

## Focused audit run — resumed 2026-12-22

- [x] Restarted the local app (`npm start`); this checkout listens on port **5000**. The prior audit scripts targeted 5005, which caused the false blank-browser result. Scripts were pointed at port 5000 for this run.
- [x] Opened the available sidebar routes in Chrome. Home, Items, Inventory Adjustments, Transfers, Locations, Shipments, Packages, Customers, Quotes, Retainer Invoices, Sales Orders, Invoices, Recurring Invoices, Delivery Challans, Payments Received, Credit Notes, Vendors, Expenses, Recurring Expenses, Purchase Orders, Purchase Receives, Bills, Recurring Bills, Payments Made, Vendor Credits, Banking, Journal and Chart of Accounts all rendered a populated surface. Settings is not a sidebar route and needs a separate direct check.
- [x] Repeated 1440×1000, 768×1024 and 390×844 viewport pass against port 5000; no document/body horizontal overflow was reported.
- [x] Opened Items list and inspected its visible view, more actions, New and Columns controls plus item links. New item open/close smoke check returned to Active Items.
- [ ] Continue detailed create/edit/detail/menu/modal checks for every page under Sales, Purchases, Items, Banking and Accounts. Route rendering and responsive width checks do not complete this work.
- [x] Chart of Accounts view dropdown changed to a vertical list and its mobile offscreen placement corrected; verified at 390×844 with no viewport overflow.

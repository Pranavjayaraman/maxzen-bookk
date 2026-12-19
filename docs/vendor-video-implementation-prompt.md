# Purchase → Vendors: video-derived implementation brief

## Scope

Use the supplied `Screen Recording 2026-12-19 071317.mp4` as a visual and interaction reference for the existing **Purchases → Vendors** area. Reproduce the vendor workflow and its fields, dropdown behavior, templates, and page connections in the current application style. Keep all work scoped to Vendors and reusable vendor-facing document settings. Do not redirect this request to Recurring Invoices or create unrelated modules.

## Screens and interactions observed in the recording

### Vendor list

- Provide an **All Vendors** view selector with the Active and Inactive views. The recorded view menu also demonstrates saved views: searchable list, favorite star per view, scrollable menu, and **New View**.
- The New View builder supports a view name, criteria rules, available/selected columns, and a visibility choice.
- List controls include vendor search, column chooser, clickable name links, checkboxes, select all, bulk status actions, and delete.
- Support sorting by vendor name/number, company, email/contact, outstanding payable, created time, and last modified time. Clicking the current sort toggles direction and shows an arrow.
- Allow column visibility and width adjustment; include **Reset Column Width**.
- More Actions includes Import Vendors, a sample template, Export Vendors, Export Current View, Preferences, Refresh List, and Reset Column Width.
- Include a useful empty state and a New Vendor action.

### New/Edit Vendor

- Use a full-page editor with a top close button and fixed Cancel/Save actions.
- The first section contains Business/Individual type, Primary Contact salutation/first/last name, Company Name, required Display Name, Email Address, required Vendor Number with number settings, work phone and mobile with country dialing code, and Language.
- **Other Details** contains GST Treatment (Registered Business - Regular, Registered Business - Composition, Unregistered Business, Consumer, Overseas, SEZ), GSTIN/UIN, Source of Supply (Indian states/territories), Tax Preference (Taxable/Tax Exempt), PAN, Currency, Accounts Payable, Opening Balance, Payment Terms, portal access, Documents, and expandable additional details such as Website and Fax.
- **Address** contains Billing and Shipping address cards: Attention, Country/Region, Street 1/2, City, State, PIN Code, Phone, Fax, and a Copy Billing Address action.
- **Contact Persons** is an editable multi-row grid with Salutation, First Name, Last Name, Email Address, Work Phone, Mobile, add-row and remove-row actions.
- **Custom Fields** and **Reporting Tags** are separate tabs; values must persist with the vendor.
- **Remarks** is for internal notes. The same area includes the vendor’s bank and TDS details.
- Validate the required display name and unique vendor identity/number. Preserve form values when changing tabs. Closing/canceling should return to the prior vendor list/detail context.

### Vendor detail

- Provide Edit, Clone, Mark Active/Inactive, Delete, and All Vendors navigation.
- Tabs include Overview, Transactions, Comments, Statement, and Activity/History.
- Overview presents vendor/contact, GST, currency/payment terms, bank/TDS, both addresses, contact persons, remarks, payable balance, unused credits, and opening balance.
- Transactions connect Bills, Purchase Orders, and Expenses to the selected vendor. Activity/History shows the action, details, and timestamp.

### Shared PDF templates shown in the recording

- The recording enters the shared PDF Templates settings and template editor. Preserve/reuse that existing template system for vendor-facing statements and purchasing documents; do not build a separate template engine inside Vendors.
- Template gallery includes search, status/default indicators, and create/edit actions. Editor sections include General (template name, paper size A5/A4/Letter, orientation, margins, payment stub, font/background), Header & Footer, Transaction Details, Table (labels/layout, visible columns, widths, labels, item name/description and custom fields), Total, and Other Details.
- Actions include Save, Refresh Preview, and Close. Changes to shared input controls should stay consistent with their existing use elsewhere in the app.

## Dropdown and input consistency

- Use searchable selects where a long list is shown (states, languages, currencies, payment terms, accounts). Keep the selected option visible and keyboard-operable.
- Use the same input heights, label placement, required marker, focus ring, button styles, close behavior, and validation presentation as the existing Customers module.
- Keep country dialing code paired with phone inputs and keep address-copy behavior field-for-field.
- Avoid inert controls: if an external integration such as GST lookup or document cloud storage is unavailable, state that clearly when invoked instead of implying data was fetched or attached.

## Connections and persistence

- Persist vendor records in the existing local SQLite database, including contacts, billing/shipping addresses, payment settings, bank/TDS details, custom fields, reporting tags, and vendor activity.
- Vendor selection in purchase documents must resolve to the same persisted vendor. Vendor detail transaction totals should reflect linked purchases.
- CSV import/export and sample templates must use the same field names and correctly report row errors.
- Do not modify existing Items, Customers, Quotes, Sales Orders, Invoices, or recurring invoice behavior as part of this Vendor implementation.

## Current implementation coverage

The implementation adds the SQLite-backed list, filters, saved-view filtering, search, sorting, column chooser, CSV import/export/template, bulk status/delete, multi-tab create/edit form, address/contact handling, bank/TDS/custom fields/reporting tags, vendor detail/transactions/history, Accounts Payable selection, locally stored vendor documents (10 MB each), and a vendor PDF template gallery/editor with preview, paper options, header/footer, table columns, totals, and defaults. Vendor template preferences are stored locally in this browser profile. GST portal prefill still needs an external provider and reports that clearly.

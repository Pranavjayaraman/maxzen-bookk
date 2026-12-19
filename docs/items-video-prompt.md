# Items form implementation prompt

Rebuild only the Items add/edit experience from `Screen Recording 2026-12-18 160430.mp4` in the existing local Books website. Keep its current app shell, navigation, typography, spacing style, SQL storage, and save/cancel behavior. The video is 1 minute 39 seconds; it shows the New Item screen, searchable unit/account/tax-preference dropdowns, unit configuration, account creation, default tax rates, inventory tracking, validation/save and the item list.

## Visible fields and behavior

- Full-page New Item/close screen with persistent Save and Cancel controls.
- Name (required); Goods/Service radio (Goods default); searchable Unit picker; SKU; HSN Code picker/search; required Tax Preference picker; multi-image drag/drop or browse with previews/removal.
- Unit choices use unit name and UQC code. The picker has search and Configure Units. Configure Units shows editable Unit and Unique Quantity Code (UQC) rows and allows adding/removing custom units. Seed the existing standard units; do not let users delete a unit that is in use.
- Tax Preference options: Taxable, Non-Taxable, Out of Scope, Non-GST Supply. Taxable items show Default Tax Rates: Intra State Tax Rate and Inter State Tax Rate, with rate/code choices and an edit control.
- Sales Information, checked by default: Selling Price in INR, Account (default Sales), Description. Account picker searches Income accounts, groups by account type, marks selected item, and offers New Account.
- Purchase Information, checked by default: Cost Price in INR, Account (default Cost of Goods Sold), Description, Preferred Vendor (not available until Vendors exists).
- New Account dialog: Account Type, Account Name, sub-account checkbox and parent, Account Code, Profit and Loss Segment, Description capped at 500 characters, account-type help, Save and Select/Cancel.
- Track Inventory, unchecked by default, with helper text. When checked, show Opening Stock, Opening Stock Rate per Unit, and Reorder Point.
- Save validation keeps entered values and displays a closable error list. Persist both local tax-rate selections while retaining the existing GST field for compatibility with the current item model.

## Out of scope

Do not add the other sidebar modules shown incidentally in the reference recording. Existing inventory pages, navigation, sales/purchase workflows, and unrelated modules stay unchanged.

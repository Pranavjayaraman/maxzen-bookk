# Items inventory fields prompt

Update only the Track Inventory section of the existing New/Edit Item page based on `Screen Recording 2026-12-18 161013.mp4` (sampled at one-second intervals across the 20-second recording). Keep the existing app shell and all other item fields and behavior.

When Track Inventory is checked, show the helper text already in the form and these controls in a two-column layout:

- Inventory Account (required searchable/dropdown account). Include Inventory Asset and Work In Progress.
- Inventory Valuation Method (required dropdown, default FIFO (First In, First Out)).
- Reorder Point (optional number).

Retain the existing Opening Stock and Opening Stock Rate per Unit controls. Disable all inventory-specific fields while tracking is off. Store the account and valuation method with each item in local SQLite. Keep existing tracked items and any current inventory workflows compatible.

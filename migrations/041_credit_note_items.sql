ALTER TABLE credit_notes ADD COLUMN cgst_amount REAL NOT NULL DEFAULT 0;
ALTER TABLE credit_notes ADD COLUMN sgst_amount REAL NOT NULL DEFAULT 0;
ALTER TABLE credit_notes ADD COLUMN igst_amount REAL NOT NULL DEFAULT 0;
CREATE TABLE IF NOT EXISTS credit_note_items (
  id INTEGER PRIMARY KEY,
  credit_note_id INTEGER NOT NULL REFERENCES credit_notes(id) ON DELETE CASCADE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  item_id INTEGER REFERENCES items(id),
  description TEXT NOT NULL DEFAULT '',
  hsn_sac TEXT NOT NULL DEFAULT '',
  quantity REAL NOT NULL CHECK(quantity > 0),
  unit TEXT NOT NULL DEFAULT '',
  rate REAL NOT NULL CHECK(rate >= 0),
  tax_rate REAL NOT NULL DEFAULT 0 CHECK(tax_rate >= 0),
  return_stock INTEGER NOT NULL DEFAULT 0,
  amount REAL NOT NULL DEFAULT 0
);

PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS item_tax_rates (
  item_id INTEGER PRIMARY KEY REFERENCES items(id) ON DELETE CASCADE,
  intra_state_name TEXT NOT NULL DEFAULT 'GST18',
  intra_state_rate REAL NOT NULL DEFAULT 18,
  inter_state_name TEXT NOT NULL DEFAULT 'IGST18',
  inter_state_rate REAL NOT NULL DEFAULT 18
);

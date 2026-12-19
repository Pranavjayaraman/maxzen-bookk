PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS item_inventory_settings (
  item_id INTEGER PRIMARY KEY REFERENCES items(id) ON DELETE CASCADE,
  inventory_account_id INTEGER REFERENCES accounts(id),
  valuation_method TEXT NOT NULL DEFAULT 'FIFO (First In, First Out)'
);
INSERT OR IGNORE INTO accounts(name,type,is_system)
VALUES ('Work In Progress','Other Current Asset',1);

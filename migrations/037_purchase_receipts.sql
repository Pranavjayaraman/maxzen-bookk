ALTER TABLE purchase_orders ADD COLUMN sales_order_id INTEGER REFERENCES sales_orders(id);
ALTER TABLE purchase_lines ADD COLUMN received_quantity REAL NOT NULL DEFAULT 0;
CREATE TABLE IF NOT EXISTS purchase_order_receipts (
  id INTEGER PRIMARY KEY,
  purchase_order_id INTEGER NOT NULL REFERENCES purchase_orders(id),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS purchase_order_receipt_lines (
  id INTEGER PRIMARY KEY,
  receipt_id INTEGER NOT NULL REFERENCES purchase_order_receipts(id) ON DELETE CASCADE,
  purchase_line_id INTEGER NOT NULL REFERENCES purchase_lines(id),
  item_id INTEGER REFERENCES items(id),
  quantity REAL NOT NULL CHECK(quantity > 0)
);

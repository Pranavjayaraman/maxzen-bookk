CREATE TABLE IF NOT EXISTS vendor_credit_refunds (
  id INTEGER PRIMARY KEY,
  credit_id INTEGER NOT NULL REFERENCES vendor_credits(id) ON DELETE CASCADE,
  refund_date TEXT NOT NULL,
  payment_mode TEXT NOT NULL DEFAULT '',
  account TEXT NOT NULL DEFAULT '',
  reference_number TEXT NOT NULL DEFAULT '',
  amount REAL NOT NULL CHECK(amount > 0),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

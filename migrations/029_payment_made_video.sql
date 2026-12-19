ALTER TABLE payments_made ADD COLUMN location_id INTEGER REFERENCES locations(id);
ALTER TABLE payments_made ADD COLUMN deposit_to TEXT NOT NULL DEFAULT '';
ALTER TABLE payments_made ADD COLUMN payment_type TEXT NOT NULL DEFAULT 'bill_payment';
CREATE TABLE IF NOT EXISTS payment_made_refunds (
  id INTEGER PRIMARY KEY,
  payment_id INTEGER NOT NULL REFERENCES payments_made(id) ON DELETE CASCADE,
  refund_date TEXT NOT NULL,
  payment_mode TEXT NOT NULL DEFAULT '',
  reference_number TEXT NOT NULL DEFAULT '',
  to_account TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  amount REAL NOT NULL CHECK(amount > 0),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

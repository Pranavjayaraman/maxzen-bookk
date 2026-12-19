CREATE TABLE IF NOT EXISTS payment_received_details (
  payment_id INTEGER PRIMARY KEY REFERENCES payments_received(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'paid' CHECK(status IN ('draft','paid')),
  tds_deducted INTEGER NOT NULL DEFAULT 0,
  tds_amount REAL NOT NULL DEFAULT 0,
  custom_fields_json TEXT NOT NULL DEFAULT '{}',
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS payment_received_modes (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL UNIQUE COLLATE NOCASE,
  is_custom INTEGER NOT NULL DEFAULT 0
);
INSERT OR IGNORE INTO payment_received_modes(name,is_custom) VALUES
 ('Cash',0),('Cheque',0),('Bank Transfer',0),('Credit Card',0),('PayPal',0),('Stripe',0),('Other',0);
CREATE TABLE IF NOT EXISTS payment_received_custom_fields (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL UNIQUE COLLATE NOCASE,
  field_type TEXT NOT NULL DEFAULT 'text' CHECK(field_type IN ('text','number','date','dropdown')),
  options_json TEXT NOT NULL DEFAULT '[]',
  is_required INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS customer_additional_addresses (
  id INTEGER PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  label TEXT NOT NULL DEFAULT 'Additional Address',
  attention TEXT,
  country TEXT NOT NULL DEFAULT 'India',
  street1 TEXT,
  street2 TEXT,
  city TEXT,
  state TEXT,
  pin_code TEXT,
  phone TEXT,
  fax TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS vendors (
  id INTEGER PRIMARY KEY,
  vendor_type TEXT NOT NULL DEFAULT 'Business',
  salutation TEXT,
  first_name TEXT,
  last_name TEXT,
  company_name TEXT,
  display_name TEXT NOT NULL UNIQUE COLLATE NOCASE,
  email TEXT,
  work_phone TEXT,
  mobile TEXT,
  currency TEXT NOT NULL DEFAULT 'INR',
  payment_term_id INTEGER REFERENCES payment_terms(id),
  pan TEXT,
  gst_treatment TEXT,
  gstin TEXT,
  source_of_supply TEXT,
  tax_preference TEXT,
  opening_balance REAL NOT NULL DEFAULT 0,
  is_active INTEGER NOT NULL DEFAULT 1,
  remarks TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS vendor_addresses (
  id INTEGER PRIMARY KEY,
  vendor_id INTEGER NOT NULL REFERENCES vendors(id) ON DELETE CASCADE,
  address_type TEXT NOT NULL CHECK(address_type IN ('billing','shipping')),
  attention TEXT,
  country TEXT DEFAULT 'India',
  street1 TEXT,
  street2 TEXT,
  city TEXT,
  state TEXT,
  pin_code TEXT,
  phone TEXT,
  UNIQUE(vendor_id,address_type)
);
CREATE TABLE IF NOT EXISTS vendor_contacts (
  id INTEGER PRIMARY KEY,
  vendor_id INTEGER NOT NULL REFERENCES vendors(id) ON DELETE CASCADE,
  salutation TEXT,
  first_name TEXT,
  last_name TEXT,
  email TEXT,
  work_phone TEXT,
  mobile TEXT
);
CREATE TABLE IF NOT EXISTS vendor_bank_details (
  id INTEGER PRIMARY KEY,
  vendor_id INTEGER NOT NULL UNIQUE REFERENCES vendors(id) ON DELETE CASCADE,
  account_holder TEXT,
  bank_name TEXT,
  account_number TEXT,
  ifsc TEXT,
  branch TEXT
);
CREATE TABLE IF NOT EXISTS vendor_tds_details (
  id INTEGER PRIMARY KEY,
  vendor_id INTEGER NOT NULL UNIQUE REFERENCES vendors(id) ON DELETE CASCADE,
  tds_applicable INTEGER NOT NULL DEFAULT 0,
  tax_id INTEGER,
  exemption_reason TEXT,
  exemption_limit REAL
);

CREATE TABLE IF NOT EXISTS purchase_orders (
  id INTEGER PRIMARY KEY,
  order_number TEXT NOT NULL UNIQUE COLLATE NOCASE,
  vendor_id INTEGER NOT NULL REFERENCES vendors(id),
  reference_number TEXT,
  order_date TEXT NOT NULL,
  expected_date TEXT,
  delivery_address TEXT,
  payment_term_id INTEGER REFERENCES payment_terms(id),
  salesperson_id INTEGER REFERENCES salespersons(id),
  subject TEXT,
  place_of_supply TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','issued','partially_billed','billed','closed','cancelled')),
  sub_total REAL NOT NULL DEFAULT 0,
  discount_percent REAL NOT NULL DEFAULT 0,
  discount_amount REAL NOT NULL DEFAULT 0,
  shipping_charges REAL NOT NULL DEFAULT 0,
  cgst_amount REAL NOT NULL DEFAULT 0,
  sgst_amount REAL NOT NULL DEFAULT 0,
  igst_amount REAL NOT NULL DEFAULT 0,
  total REAL NOT NULL DEFAULT 0,
  total_quantity REAL NOT NULL DEFAULT 0,
  customer_notes TEXT,
  terms_and_conditions TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS bills (
  id INTEGER PRIMARY KEY,
  bill_number TEXT NOT NULL UNIQUE COLLATE NOCASE,
  vendor_id INTEGER NOT NULL REFERENCES vendors(id),
  purchase_order_id INTEGER REFERENCES purchase_orders(id),
  recurring_id INTEGER,
  recurring_period TEXT,
  reference_number TEXT,
  bill_date TEXT NOT NULL,
  due_date TEXT NOT NULL,
  payment_term_id INTEGER REFERENCES payment_terms(id),
  salesperson_id INTEGER REFERENCES salespersons(id),
  subject TEXT,
  place_of_supply TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','open','overdue','partially_paid','paid','void')),
  sub_total REAL NOT NULL DEFAULT 0,
  discount_percent REAL NOT NULL DEFAULT 0,
  discount_amount REAL NOT NULL DEFAULT 0,
  cgst_amount REAL NOT NULL DEFAULT 0,
  sgst_amount REAL NOT NULL DEFAULT 0,
  igst_amount REAL NOT NULL DEFAULT 0,
  tds_amount REAL NOT NULL DEFAULT 0,
  adjustment_label TEXT NOT NULL DEFAULT 'Adjustment',
  adjustment_amount REAL NOT NULL DEFAULT 0,
  total REAL NOT NULL DEFAULT 0,
  balance_due REAL NOT NULL DEFAULT 0,
  total_quantity REAL NOT NULL DEFAULT 0,
  customer_notes TEXT,
  terms_and_conditions TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS purchase_expenses (
  id INTEGER PRIMARY KEY,
  expense_number TEXT NOT NULL UNIQUE COLLATE NOCASE,
  vendor_id INTEGER REFERENCES vendors(id),
  recurring_id INTEGER,
  recurring_period TEXT,
  expense_date TEXT NOT NULL,
  account_id INTEGER REFERENCES accounts(id),
  paid_through TEXT,
  payment_mode TEXT,
  reference_number TEXT,
  amount REAL NOT NULL DEFAULT 0,
  tax_rate REAL NOT NULL DEFAULT 0,
  tax_amount REAL NOT NULL DEFAULT 0,
  total REAL NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'recorded' CHECK(status IN ('draft','recorded','void')),
  customer_notes TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS payments_made (
  id INTEGER PRIMARY KEY,
  payment_number TEXT NOT NULL UNIQUE COLLATE NOCASE,
  vendor_id INTEGER NOT NULL REFERENCES vendors(id),
  payment_date TEXT NOT NULL,
  payment_mode TEXT NOT NULL,
  paid_through TEXT,
  reference_number TEXT,
  amount REAL NOT NULL DEFAULT 0,
  bank_charges REAL NOT NULL DEFAULT 0,
  notes TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS payment_made_allocations (
  id INTEGER PRIMARY KEY,
  payment_id INTEGER NOT NULL REFERENCES payments_made(id) ON DELETE CASCADE,
  bill_id INTEGER NOT NULL REFERENCES bills(id),
  amount REAL NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS payments_received (
  id INTEGER PRIMARY KEY,
  payment_number TEXT NOT NULL UNIQUE COLLATE NOCASE,
  customer_id INTEGER NOT NULL REFERENCES customers(id),
  payment_date TEXT NOT NULL,
  payment_mode TEXT NOT NULL,
  deposit_to TEXT,
  reference_number TEXT,
  amount REAL NOT NULL DEFAULT 0,
  bank_charges REAL NOT NULL DEFAULT 0,
  notes TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS payment_received_allocations (
  id INTEGER PRIMARY KEY,
  payment_id INTEGER NOT NULL REFERENCES payments_received(id) ON DELETE CASCADE,
  invoice_id INTEGER NOT NULL REFERENCES invoices(id),
  amount REAL NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS vendor_credits (
  id INTEGER PRIMARY KEY,
  credit_number TEXT NOT NULL UNIQUE COLLATE NOCASE,
  vendor_id INTEGER NOT NULL REFERENCES vendors(id),
  bill_id INTEGER REFERENCES bills(id),
  credit_date TEXT NOT NULL,
  reference_number TEXT,
  reason TEXT,
  status TEXT NOT NULL DEFAULT 'open' CHECK(status IN ('draft','open','applied','void')),
  sub_total REAL NOT NULL DEFAULT 0,
  cgst_amount REAL NOT NULL DEFAULT 0,
  sgst_amount REAL NOT NULL DEFAULT 0,
  igst_amount REAL NOT NULL DEFAULT 0,
  total REAL NOT NULL DEFAULT 0,
  balance REAL NOT NULL DEFAULT 0,
  notes TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS vendor_credit_items (
  id INTEGER PRIMARY KEY,
  credit_id INTEGER NOT NULL REFERENCES vendor_credits(id) ON DELETE CASCADE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  item_id INTEGER REFERENCES items(id),
  description TEXT,
  quantity REAL NOT NULL DEFAULT 1,
  rate REAL NOT NULL DEFAULT 0,
  tax_rate REAL NOT NULL DEFAULT 0,
  amount REAL NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS vendor_credit_applications (
  id INTEGER PRIMARY KEY,
  credit_id INTEGER NOT NULL REFERENCES vendor_credits(id) ON DELETE CASCADE,
  bill_id INTEGER NOT NULL REFERENCES bills(id),
  amount REAL NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS recurring_bills (
  id INTEGER PRIMARY KEY,
  profile_name TEXT NOT NULL,
  vendor_id INTEGER NOT NULL REFERENCES vendors(id),
  start_date TEXT NOT NULL,
  end_date TEXT,
  never_expires INTEGER NOT NULL DEFAULT 0,
  frequency TEXT NOT NULL DEFAULT 'Monthly',
  repeat_every INTEGER NOT NULL DEFAULT 1,
  payment_term_id INTEGER REFERENCES payment_terms(id),
  reference_number TEXT,
  amount REAL NOT NULL DEFAULT 0,
  template_json TEXT NOT NULL DEFAULT '{}',
  next_run_date TEXT,
  is_active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS recurring_expenses (
  id INTEGER PRIMARY KEY,
  profile_name TEXT NOT NULL,
  payee TEXT,
  vendor_id INTEGER REFERENCES vendors(id),
  expense_account_id INTEGER REFERENCES accounts(id),
  amount REAL NOT NULL DEFAULT 0,
  start_date TEXT NOT NULL,
  end_date TEXT,
  never_expires INTEGER NOT NULL DEFAULT 0,
  frequency TEXT NOT NULL DEFAULT 'Monthly',
  repeat_every INTEGER NOT NULL DEFAULT 1,
  payment_mode TEXT,
  paid_through TEXT,
  tax_rate REAL NOT NULL DEFAULT 0,
  notes TEXT,
  next_run_date TEXT,
  is_active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS purchase_lines (
  id INTEGER PRIMARY KEY,
  document_type TEXT NOT NULL,
  document_id INTEGER NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  row_type TEXT NOT NULL DEFAULT 'item' CHECK(row_type IN ('item','header')),
  item_id INTEGER REFERENCES items(id),
  header_text TEXT,
  description TEXT,
  hsn_sac TEXT,
  quantity REAL NOT NULL DEFAULT 1,
  unit TEXT,
  rate REAL NOT NULL DEFAULT 0,
  tax_rate REAL NOT NULL DEFAULT 0,
  amount REAL NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS purchase_attachments (
  id INTEGER PRIMARY KEY,
  document_type TEXT NOT NULL,
  document_id INTEGER NOT NULL,
  file_name TEXT NOT NULL,
  file_path TEXT NOT NULL,
  file_size INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS purchase_history (
  id INTEGER PRIMARY KEY,
  entity_type TEXT NOT NULL,
  entity_id INTEGER NOT NULL,
  action TEXT NOT NULL,
  details TEXT,
  changed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_vendors_name ON vendors(display_name COLLATE NOCASE);
CREATE INDEX IF NOT EXISTS idx_purchase_lines_doc ON purchase_lines(document_type,document_id,sort_order);
CREATE INDEX IF NOT EXISTS idx_purchase_history_entity ON purchase_history(entity_type,entity_id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_recurring_bill_run ON bills(recurring_id,recurring_period);
CREATE UNIQUE INDEX IF NOT EXISTS idx_recurring_expense_run ON purchase_expenses(recurring_id,recurring_period);
INSERT OR IGNORE INTO number_series(module,prefix,next_number,mode) VALUES
 ('vendors','VEN-',1,'auto'),('purchase_orders','PO-',1,'auto'),('bills','BILL-',1,'auto'),
 ('payments_made','PMT-',1,'auto'),('payments_received','RCPT-',1,'auto'),('expenses','EXP-',1,'auto'),('vendor_credits','VC-',1,'auto');
INSERT OR IGNORE INTO accounts(name,type,is_system) VALUES
 ('Cash','Cash',1),('Bank','Bank',1),('Petty Cash','Cash',1),('Opening Balance Adjustment','Equity',1);

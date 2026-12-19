CREATE TABLE IF NOT EXISTS tds_sections (
  id INTEGER PRIMARY KEY,
  section TEXT NOT NULL UNIQUE COLLATE NOCASE,
  description TEXT NOT NULL DEFAULT '',
  earlier_section TEXT
);

CREATE TABLE IF NOT EXISTS invoice_number_preferences (
  module TEXT PRIMARY KEY DEFAULT 'invoices',
  restart_each_fiscal_year INTEGER NOT NULL DEFAULT 0,
  fiscal_year TEXT
);
INSERT OR IGNORE INTO invoice_number_preferences(module,restart_each_fiscal_year) VALUES ('invoices',0);

CREATE TABLE IF NOT EXISTS invoices (
  id INTEGER PRIMARY KEY,
  invoice_number TEXT NOT NULL UNIQUE COLLATE NOCASE,
  order_number TEXT,
  sales_order_id INTEGER REFERENCES sales_orders(id),
  quote_id INTEGER REFERENCES quotes(id),
  customer_id INTEGER NOT NULL REFERENCES customers(id),
  location_id INTEGER REFERENCES locations(id),
  place_of_supply TEXT,
  invoice_date TEXT NOT NULL,
  payment_term_id INTEGER REFERENCES payment_terms(id),
  due_date TEXT NOT NULL,
  salesperson_id INTEGER REFERENCES salespersons(id),
  subject TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','sent','unpaid','overdue','partially_paid','paid','void')),
  sub_total REAL NOT NULL DEFAULT 0,
  discount_percent REAL NOT NULL DEFAULT 0,
  discount_amount REAL NOT NULL DEFAULT 0,
  tax_type TEXT CHECK(tax_type IN ('tds','tcs')),
  tax_id INTEGER,
  tds_tcs_amount REAL NOT NULL DEFAULT 0,
  cgst_amount REAL NOT NULL DEFAULT 0,
  sgst_amount REAL NOT NULL DEFAULT 0,
  igst_amount REAL NOT NULL DEFAULT 0,
  adjustment_label TEXT NOT NULL DEFAULT 'Adjustment',
  adjustment_amount REAL NOT NULL DEFAULT 0,
  total REAL NOT NULL DEFAULT 0,
  balance_due REAL NOT NULL DEFAULT 0,
  total_quantity REAL NOT NULL DEFAULT 0,
  customer_notes TEXT,
  terms_and_conditions TEXT,
  pdf_template TEXT NOT NULL DEFAULT 'Standard Template',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS invoice_items (
  id INTEGER PRIMARY KEY,
  invoice_id INTEGER NOT NULL REFERENCES invoices(id) ON DELETE CASCADE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  row_type TEXT NOT NULL DEFAULT 'item' CHECK(row_type IN ('item','header')),
  item_id INTEGER REFERENCES items(id),
  header_text TEXT,
  description TEXT,
  hsn_sac TEXT,
  quantity REAL NOT NULL DEFAULT 1,
  unit TEXT,
  rate REAL NOT NULL DEFAULT 0,
  tax_id INTEGER,
  tax_rate REAL NOT NULL DEFAULT 0,
  tax_exemption TEXT,
  amount REAL NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS invoice_attachments (
  id INTEGER PRIMARY KEY,
  invoice_id INTEGER NOT NULL REFERENCES invoices(id) ON DELETE CASCADE,
  file_name TEXT NOT NULL,
  file_path TEXT NOT NULL,
  file_size INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS invoice_history (
  id INTEGER PRIMARY KEY,
  invoice_id INTEGER NOT NULL REFERENCES invoices(id) ON DELETE CASCADE,
  action TEXT NOT NULL,
  changed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  details TEXT
);

CREATE TABLE IF NOT EXISTS invoice_comments (
  id INTEGER PRIMARY KEY,
  invoice_id INTEGER NOT NULL REFERENCES invoices(id) ON DELETE CASCADE,
  body TEXT NOT NULL,
  created_by TEXT NOT NULL DEFAULT 'Local user',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS stock_ledger (
  id INTEGER PRIMARY KEY,
  item_id INTEGER NOT NULL REFERENCES items(id),
  ref_type TEXT NOT NULL,
  ref_id INTEGER NOT NULL,
  qty_change REAL NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_invoices_customer ON invoices(customer_id);
CREATE INDEX IF NOT EXISTS idx_invoices_date ON invoices(invoice_date);
CREATE INDEX IF NOT EXISTS idx_invoices_order ON invoices(sales_order_id);
CREATE INDEX IF NOT EXISTS idx_invoice_items_invoice ON invoice_items(invoice_id,sort_order);
CREATE INDEX IF NOT EXISTS idx_stock_ledger_ref ON stock_ledger(ref_type,ref_id);


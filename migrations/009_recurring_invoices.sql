CREATE TABLE IF NOT EXISTS recurring_invoice_preferences (
  id INTEGER PRIMARY KEY CHECK(id=1),
  create_as_draft INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT OR IGNORE INTO recurring_invoice_preferences(id,create_as_draft) VALUES(1,1);

CREATE TABLE IF NOT EXISTS recurring_invoices (
  id INTEGER PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES customers(id),
  profile_name TEXT NOT NULL,
  order_number TEXT NOT NULL DEFAULT '',
  repeat_preset TEXT NOT NULL DEFAULT 'Week',
  frequency_count INTEGER NOT NULL DEFAULT 1 CHECK(frequency_count>0),
  frequency_unit TEXT NOT NULL DEFAULT 'week' CHECK(frequency_unit IN ('day','week','month','year')),
  start_on TEXT NOT NULL,
  ends_on TEXT,
  never_expires INTEGER NOT NULL DEFAULT 1,
  payment_term_id INTEGER REFERENCES payment_terms(id),
  salesperson_id INTEGER REFERENCES salespersons(id),
  project_name TEXT NOT NULL DEFAULT '',
  project_hours REAL NOT NULL DEFAULT 0,
  subject TEXT NOT NULL DEFAULT '',
  discount_percent REAL NOT NULL DEFAULT 0,
  tax_type TEXT NOT NULL DEFAULT 'tds' CHECK(tax_type IN ('tds','tcs')),
  tax_id INTEGER,
  adjustment_label TEXT NOT NULL DEFAULT 'Adjustment',
  adjustment_amount REAL NOT NULL DEFAULT 0,
  rounding_mode TEXT NOT NULL DEFAULT 'none' CHECK(rounding_mode IN ('none','whole','increment')),
  rounding_increment REAL NOT NULL DEFAULT 1,
  customer_notes TEXT NOT NULL DEFAULT 'Thanks for your business.',
  terms_and_conditions TEXT NOT NULL DEFAULT '',
  attachments_json TEXT NOT NULL DEFAULT '[]',
  pdf_template TEXT NOT NULL DEFAULT 'Standard Template',
  create_as_draft INTEGER NOT NULL DEFAULT 1,
  status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active','paused','expired')),
  sub_total REAL NOT NULL DEFAULT 0,
  total REAL NOT NULL DEFAULT 0,
  last_invoice_date TEXT,
  next_invoice_date TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS recurring_invoice_items (
  id INTEGER PRIMARY KEY,
  recurring_invoice_id INTEGER NOT NULL REFERENCES recurring_invoices(id) ON DELETE CASCADE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  row_type TEXT NOT NULL DEFAULT 'item' CHECK(row_type IN ('item','header')),
  item_id INTEGER REFERENCES items(id),
  header_text TEXT,
  description TEXT NOT NULL DEFAULT '',
  hsn_sac TEXT NOT NULL DEFAULT '',
  quantity REAL NOT NULL DEFAULT 1,
  unit TEXT NOT NULL DEFAULT '',
  rate REAL NOT NULL DEFAULT 0,
  tax_rate REAL NOT NULL DEFAULT 0,
  tax_exemption TEXT NOT NULL DEFAULT '',
  amount REAL NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS recurring_invoice_runs (
  id INTEGER PRIMARY KEY,
  recurring_invoice_id INTEGER NOT NULL REFERENCES recurring_invoices(id) ON DELETE CASCADE,
  scheduled_date TEXT NOT NULL,
  invoice_id INTEGER REFERENCES invoices(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(recurring_invoice_id,scheduled_date)
);

CREATE TABLE IF NOT EXISTS recurring_invoice_history (
  id INTEGER PRIMARY KEY,
  recurring_invoice_id INTEGER NOT NULL REFERENCES recurring_invoices(id) ON DELETE CASCADE,
  action TEXT NOT NULL,
  details TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_recurring_invoices_customer ON recurring_invoices(customer_id);
CREATE INDEX IF NOT EXISTS idx_recurring_invoices_next ON recurring_invoices(status,next_invoice_date);
CREATE INDEX IF NOT EXISTS idx_recurring_invoice_items_parent ON recurring_invoice_items(recurring_invoice_id,sort_order,id);
CREATE INDEX IF NOT EXISTS idx_recurring_invoice_runs_parent ON recurring_invoice_runs(recurring_invoice_id,scheduled_date);

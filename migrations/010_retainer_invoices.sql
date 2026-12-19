CREATE TABLE IF NOT EXISTS retainer_invoices (
  id INTEGER PRIMARY KEY,
  retainer_number TEXT NOT NULL UNIQUE COLLATE NOCASE,
  customer_id INTEGER NOT NULL REFERENCES customers(id),
  location_id INTEGER REFERENCES locations(id),
  reference_number TEXT NOT NULL DEFAULT '',
  retainer_date TEXT NOT NULL,
  project_name TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','sent','partially_used','used','void')),
  sub_total REAL NOT NULL DEFAULT 0,
  round_off REAL NOT NULL DEFAULT 0,
  total REAL NOT NULL DEFAULT 0,
  customer_notes TEXT NOT NULL DEFAULT '',
  terms_and_conditions TEXT NOT NULL DEFAULT '',
  pdf_template TEXT NOT NULL DEFAULT 'Standard Template',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS retainer_invoice_lines (
  id INTEGER PRIMARY KEY,
  retainer_id INTEGER NOT NULL REFERENCES retainer_invoices(id) ON DELETE CASCADE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  description TEXT NOT NULL DEFAULT '',
  amount REAL NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS retainer_invoice_applications (
  id INTEGER PRIMARY KEY,
  retainer_id INTEGER NOT NULL REFERENCES retainer_invoices(id) ON DELETE CASCADE,
  invoice_id INTEGER NOT NULL REFERENCES invoices(id),
  amount REAL NOT NULL CHECK(amount > 0),
  applied_on TEXT NOT NULL DEFAULT (date('now'))
);
CREATE TABLE IF NOT EXISTS retainer_invoice_history (
  id INTEGER PRIMARY KEY,
  retainer_id INTEGER NOT NULL REFERENCES retainer_invoices(id) ON DELETE CASCADE,
  action TEXT NOT NULL,
  details TEXT NOT NULL DEFAULT '',
  changed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS retainer_invoice_preferences (
  id INTEGER PRIMARY KEY CHECK(id=1),
  default_view TEXT NOT NULL DEFAULT 'All Retainer Invoices',
  manual_numbering INTEGER NOT NULL DEFAULT 0,
  number_prefix TEXT NOT NULL DEFAULT 'RET-',
  next_number INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT OR IGNORE INTO retainer_invoice_preferences(id) VALUES(1);
INSERT OR IGNORE INTO number_series(module,prefix,next_number,mode) VALUES('retainer_invoices','RET-',1,'auto');
CREATE INDEX IF NOT EXISTS idx_retainer_customer ON retainer_invoices(customer_id);
CREATE INDEX IF NOT EXISTS idx_retainer_status ON retainer_invoices(status);

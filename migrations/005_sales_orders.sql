CREATE TABLE IF NOT EXISTS locations (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL UNIQUE COLLATE NOCASE,
  state TEXT NOT NULL DEFAULT 'Tamil Nadu',
  is_default INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS delivery_methods (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL UNIQUE COLLATE NOCASE
);
CREATE TABLE IF NOT EXISTS custom_views (
  id INTEGER PRIMARY KEY,
  module TEXT NOT NULL,
  name TEXT NOT NULL,
  is_favorite INTEGER NOT NULL DEFAULT 0,
  criteria_json TEXT NOT NULL DEFAULT '[]',
  columns_json TEXT NOT NULL DEFAULT '[]',
  visibility TEXT NOT NULL DEFAULT 'only_me' CHECK(visibility IN ('only_me','selected','everyone')),
  created_by TEXT NOT NULL DEFAULT 'Local user',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(module,name)
);
CREATE TABLE IF NOT EXISTS sales_orders (
  id INTEGER PRIMARY KEY,
  sales_order_number TEXT NOT NULL UNIQUE COLLATE NOCASE,
  reference_number TEXT,
  customer_id INTEGER NOT NULL REFERENCES customers(id),
  location_id INTEGER NOT NULL REFERENCES locations(id),
  source_of_supply TEXT NOT NULL DEFAULT 'Tamil Nadu',
  place_of_supply TEXT,
  sales_order_date TEXT NOT NULL,
  expected_shipment_date TEXT,
  payment_term_id INTEGER REFERENCES payment_terms(id),
  delivery_method_id INTEGER REFERENCES delivery_methods(id),
  salesperson_id INTEGER REFERENCES salespersons(id),
  quote_id INTEGER REFERENCES quotes(id),
  status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','pending_approval','approved','confirmed','overdue','partially_invoiced','invoiced','closed','void','customer_viewed')),
  order_status TEXT NOT NULL DEFAULT 'Open',
  invoice_status TEXT NOT NULL DEFAULT 'Not Invoiced',
  shipment_status TEXT NOT NULL DEFAULT 'Not Shipped',
  warehouse_location_id INTEGER REFERENCES locations(id),
  selection_type TEXT NOT NULL DEFAULT 'Multiple Location',
  sub_total REAL NOT NULL DEFAULT 0,
  discount_percent REAL NOT NULL DEFAULT 0,
  discount_amount REAL NOT NULL DEFAULT 0,
  shipping_charges REAL NOT NULL DEFAULT 0,
  tax_type TEXT NOT NULL DEFAULT 'tds' CHECK(tax_type IN ('tds','tcs')),
  tax_id INTEGER,
  tds_tcs_amount REAL NOT NULL DEFAULT 0,
  cgst_amount REAL NOT NULL DEFAULT 0,
  sgst_amount REAL NOT NULL DEFAULT 0,
  igst_amount REAL NOT NULL DEFAULT 0,
  round_off_label TEXT NOT NULL DEFAULT 'ROUND OFF',
  round_off_amount REAL NOT NULL DEFAULT 0,
  total REAL NOT NULL DEFAULT 0,
  total_quantity REAL NOT NULL DEFAULT 0,
  customer_notes TEXT,
  terms_and_conditions TEXT,
  pdf_template TEXT NOT NULL DEFAULT 'Standard Template',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS sales_order_items (
  id INTEGER PRIMARY KEY,
  sales_order_id INTEGER NOT NULL REFERENCES sales_orders(id) ON DELETE CASCADE,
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
  amount REAL NOT NULL DEFAULT 0,
  committed_quantity REAL NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS sales_order_attachments (
  id INTEGER PRIMARY KEY,
  sales_order_id INTEGER NOT NULL REFERENCES sales_orders(id) ON DELETE CASCADE,
  file_name TEXT NOT NULL,
  file_path TEXT NOT NULL,
  file_size INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS sales_order_history (
  id INTEGER PRIMARY KEY,
  sales_order_id INTEGER NOT NULL REFERENCES sales_orders(id) ON DELETE CASCADE,
  action TEXT NOT NULL,
  changed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  details TEXT
);
CREATE TABLE IF NOT EXISTS sales_order_comments (
  id INTEGER PRIMARY KEY,
  sales_order_id INTEGER NOT NULL REFERENCES sales_orders(id) ON DELETE CASCADE,
  body TEXT NOT NULL,
  created_by TEXT NOT NULL DEFAULT 'Local user',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_sales_orders_customer ON sales_orders(customer_id);
CREATE INDEX IF NOT EXISTS idx_sales_orders_date ON sales_orders(sales_order_date);
CREATE INDEX IF NOT EXISTS idx_sales_order_items_order ON sales_order_items(sales_order_id,sort_order);
INSERT OR IGNORE INTO locations(name,state,is_default) VALUES ('Head Office','Tamil Nadu',1);
INSERT OR IGNORE INTO number_series(module,prefix,next_number,mode) VALUES ('sales_orders','SO-',1,'auto');

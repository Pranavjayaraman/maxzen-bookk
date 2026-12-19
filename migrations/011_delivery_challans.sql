CREATE TABLE IF NOT EXISTS delivery_challans (
  id INTEGER PRIMARY KEY,
  challan_number TEXT NOT NULL UNIQUE COLLATE NOCASE,
  customer_id INTEGER NOT NULL REFERENCES customers(id),
  reference_number TEXT NOT NULL DEFAULT '',
  challan_date TEXT NOT NULL,
  challan_type TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','open','delivered','returned','partially_invoiced','invoiced','for_invoicing')),
  goods_status TEXT NOT NULL DEFAULT 'not_delivered' CHECK(goods_status IN ('not_delivered','delivered','returned')),
  discount_percent REAL NOT NULL DEFAULT 0,
  adjustment_label TEXT NOT NULL DEFAULT 'Adjustment',
  adjustment_amount REAL NOT NULL DEFAULT 0,
  sub_total REAL NOT NULL DEFAULT 0,
  total REAL NOT NULL DEFAULT 0,
  customer_notes TEXT NOT NULL DEFAULT '',
  terms_and_conditions TEXT NOT NULL DEFAULT '',
  pdf_template TEXT NOT NULL DEFAULT 'Standard Template',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS delivery_challan_lines (
  id INTEGER PRIMARY KEY,
  challan_id INTEGER NOT NULL REFERENCES delivery_challans(id) ON DELETE CASCADE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  item_id INTEGER REFERENCES items(id),
  description TEXT NOT NULL DEFAULT '',
  quantity REAL NOT NULL DEFAULT 1,
  unit TEXT NOT NULL DEFAULT '',
  rate REAL NOT NULL DEFAULT 0,
  gst_rate REAL NOT NULL DEFAULT 0,
  hsn_sac TEXT NOT NULL DEFAULT '',
  amount REAL NOT NULL DEFAULT 0,
  quantity_invoiced REAL NOT NULL DEFAULT 0,
  quantity_returned REAL NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS delivery_challan_invoice_links (
  id INTEGER PRIMARY KEY,
  challan_id INTEGER NOT NULL REFERENCES delivery_challans(id) ON DELETE CASCADE,
  invoice_id INTEGER NOT NULL REFERENCES invoices(id),
  invoice_number TEXT NOT NULL,
  amount REAL NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS delivery_challan_attachments (
  id INTEGER PRIMARY KEY,
  challan_id INTEGER NOT NULL REFERENCES delivery_challans(id) ON DELETE CASCADE,
  file_name TEXT NOT NULL,
  file_path TEXT NOT NULL,
  mime_type TEXT NOT NULL DEFAULT 'application/octet-stream',
  file_size INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS delivery_challan_reporting_tags (
  id INTEGER PRIMARY KEY,
  challan_id INTEGER NOT NULL REFERENCES delivery_challans(id) ON DELETE CASCADE,
  tag TEXT NOT NULL,
  UNIQUE(challan_id,tag)
);
CREATE TABLE IF NOT EXISTS delivery_challan_history (
  id INTEGER PRIMARY KEY,
  challan_id INTEGER NOT NULL REFERENCES delivery_challans(id) ON DELETE CASCADE,
  action TEXT NOT NULL,
  details TEXT NOT NULL DEFAULT '',
  changed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS delivery_challan_preferences (
  id INTEGER PRIMARY KEY CHECK(id=1),
  manual_numbering INTEGER NOT NULL DEFAULT 0,
  number_prefix TEXT NOT NULL DEFAULT 'DC-',
  next_number INTEGER NOT NULL DEFAULT 1,
  default_pdf_template TEXT NOT NULL DEFAULT 'Standard Template'
);
INSERT OR IGNORE INTO delivery_challan_preferences(id) VALUES(1);
INSERT OR IGNORE INTO number_series(module,prefix,next_number,mode) VALUES('delivery_challans','DC-',1,'auto');
INSERT OR IGNORE INTO custom_views(module,name,is_favorite,criteria_json,columns_json,visibility) VALUES
 ('delivery-challans','All Delivery Challans',0,'[]','["challan_date","challan_number","customer_name","total"]','everyone'),
 ('delivery-challans','Draft',0,'[{"field":"status","operator":"equals","value":"draft"}]','["challan_date","challan_number","customer_name","total"]','everyone'),
 ('delivery-challans','Open',0,'[{"field":"status","operator":"equals","value":"open"}]','["challan_date","challan_number","customer_name","total"]','everyone'),
 ('delivery-challans','Delivered',0,'[{"field":"status","operator":"equals","value":"delivered"}]','["challan_date","challan_number","customer_name","total"]','everyone'),
 ('delivery-challans','Returned',0,'[{"field":"status","operator":"equals","value":"returned"}]','["challan_date","challan_number","customer_name","total"]','everyone'),
 ('delivery-challans','Partially Invoiced',0,'[{"field":"status","operator":"equals","value":"partially_invoiced"}]','["challan_date","challan_number","customer_name","total"]','everyone'),
 ('delivery-challans','Invoiced',0,'[{"field":"status","operator":"equals","value":"invoiced"}]','["challan_date","challan_number","customer_name","total"]','everyone'),
 ('delivery-challans','For Invoicing',0,'[{"field":"invoice_status","operator":"equals","value":"not_invoiced"}]','["challan_date","challan_number","customer_name","total"]','everyone');
CREATE INDEX IF NOT EXISTS idx_delivery_challan_customer ON delivery_challans(customer_id);
CREATE INDEX IF NOT EXISTS idx_delivery_challan_status ON delivery_challans(status);
CREATE INDEX IF NOT EXISTS idx_delivery_challan_lines_parent ON delivery_challan_lines(challan_id,sort_order);

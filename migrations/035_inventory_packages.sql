CREATE TABLE IF NOT EXISTS inventory_packages (
  id INTEGER PRIMARY KEY,
  package_number TEXT NOT NULL UNIQUE,
  customer_id INTEGER NOT NULL REFERENCES customers(id),
  sales_order_id INTEGER NOT NULL REFERENCES sales_orders(id),
  package_date TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Not Shipped' CHECK (status IN ('Not Shipped','Shipped','Delivered')),
  package_type TEXT NOT NULL DEFAULT '',
  length REAL NOT NULL DEFAULT 0,
  width REAL NOT NULL DEFAULT 0,
  height REAL NOT NULL DEFAULT 0,
  dimension_unit TEXT NOT NULL DEFAULT 'cm',
  weight REAL NOT NULL DEFAULT 0,
  weight_unit TEXT NOT NULL DEFAULT 'kg',
  carrier TEXT NOT NULL DEFAULT '',
  tracking_number TEXT NOT NULL DEFAULT '',
  tracking_url TEXT NOT NULL DEFAULT '',
  shipment_date TEXT NOT NULL DEFAULT '',
  shipping_charges REAL NOT NULL DEFAULT 0,
  shipment_status TEXT NOT NULL DEFAULT '',
  shipment_notes TEXT NOT NULL DEFAULT '',
  notes TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_inventory_packages_status_date
  ON inventory_packages(status, package_date DESC);
CREATE INDEX IF NOT EXISTS idx_inventory_packages_sales_order
  ON inventory_packages(sales_order_id);

CREATE TABLE IF NOT EXISTS inventory_package_shipment_history (
  id INTEGER PRIMARY KEY,
  package_id INTEGER NOT NULL REFERENCES inventory_packages(id) ON DELETE CASCADE,
  status TEXT NOT NULL,
  notes TEXT NOT NULL DEFAULT '',
  changed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_inventory_package_shipment_history_package
  ON inventory_package_shipment_history(package_id,changed_at DESC);

CREATE TABLE IF NOT EXISTS inventory_package_items (
  id INTEGER PRIMARY KEY,
  package_id INTEGER NOT NULL REFERENCES inventory_packages(id) ON DELETE CASCADE,
  sales_order_item_id INTEGER REFERENCES sales_order_items(id) ON DELETE SET NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  description TEXT NOT NULL DEFAULT '',
  hsn_sac TEXT NOT NULL DEFAULT '',
  quantity REAL NOT NULL DEFAULT 0 CHECK (quantity >= 0),
  unit TEXT NOT NULL DEFAULT ''
);

INSERT OR IGNORE INTO number_series(module,prefix,next_number,mode)
VALUES('inventory_packages','PKG-',1,'auto');

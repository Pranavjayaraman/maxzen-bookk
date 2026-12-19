ALTER TABLE purchase_orders ADD COLUMN location_id INTEGER REFERENCES locations(id);
ALTER TABLE purchase_orders ADD COLUMN shipment_preference TEXT NOT NULL DEFAULT '';
ALTER TABLE purchase_orders ADD COLUMN delivery_recipient_type TEXT NOT NULL DEFAULT 'location';
ALTER TABLE purchase_orders ADD COLUMN delivery_customer_id INTEGER REFERENCES customers(id);
ALTER TABLE purchase_orders ADD COLUMN delivery_gstin TEXT NOT NULL DEFAULT '';
ALTER TABLE purchase_orders ADD COLUMN delivery_unregistered INTEGER NOT NULL DEFAULT 0;
ALTER TABLE purchase_orders ADD COLUMN delivery_business_legal_name TEXT NOT NULL DEFAULT '';
ALTER TABLE purchase_orders ADD COLUMN delivery_business_trade_name TEXT NOT NULL DEFAULT '';
ALTER TABLE purchase_orders ADD COLUMN reverse_charge INTEGER NOT NULL DEFAULT 0;
ALTER TABLE purchase_orders ADD COLUMN selection_type TEXT NOT NULL DEFAULT 'single';
ALTER TABLE purchase_orders ADD COLUMN tax_application TEXT NOT NULL DEFAULT 'transaction';
ALTER TABLE purchase_orders ADD COLUMN tds_tax_id INTEGER;
ALTER TABLE purchase_orders ADD COLUMN tcs_tax_id INTEGER;
ALTER TABLE purchase_orders ADD COLUMN tds_amount REAL NOT NULL DEFAULT 0;
ALTER TABLE purchase_orders ADD COLUMN tcs_amount REAL NOT NULL DEFAULT 0;
ALTER TABLE purchase_orders ADD COLUMN adjustment_label TEXT NOT NULL DEFAULT 'Adjustment';
ALTER TABLE purchase_orders ADD COLUMN adjustment_amount REAL NOT NULL DEFAULT 0;
ALTER TABLE purchase_orders ADD COLUMN pdf_template TEXT NOT NULL DEFAULT 'Standard Template';
ALTER TABLE purchase_lines ADD COLUMN account_id INTEGER REFERENCES accounts(id);
CREATE TABLE IF NOT EXISTS purchase_order_comments (
  id INTEGER PRIMARY KEY,
  purchase_order_id INTEGER NOT NULL REFERENCES purchase_orders(id) ON DELETE CASCADE,
  created_by TEXT NOT NULL DEFAULT 'You',
  body TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

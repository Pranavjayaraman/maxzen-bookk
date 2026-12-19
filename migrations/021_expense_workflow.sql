ALTER TABLE purchase_expenses ADD COLUMN location_id INTEGER REFERENCES locations(id);
ALTER TABLE purchase_expenses ADD COLUMN currency TEXT NOT NULL DEFAULT 'INR';
ALTER TABLE purchase_expenses ADD COLUMN expense_type TEXT NOT NULL DEFAULT 'Goods';
ALTER TABLE purchase_expenses ADD COLUMN sac_code TEXT NOT NULL DEFAULT '';
ALTER TABLE purchase_expenses ADD COLUMN gst_treatment TEXT NOT NULL DEFAULT '';
ALTER TABLE purchase_expenses ADD COLUMN source_of_supply TEXT NOT NULL DEFAULT '';
ALTER TABLE purchase_expenses ADD COLUMN destination_of_supply TEXT NOT NULL DEFAULT '';
ALTER TABLE purchase_expenses ADD COLUMN reverse_charge INTEGER NOT NULL DEFAULT 0;
ALTER TABLE purchase_expenses ADD COLUMN tax_inclusive INTEGER NOT NULL DEFAULT 0;
ALTER TABLE purchase_expenses ADD COLUMN tax_name TEXT NOT NULL DEFAULT '';
ALTER TABLE purchase_expenses ADD COLUMN tax_type TEXT NOT NULL DEFAULT '';
ALTER TABLE purchase_expenses ADD COLUMN invoice_number TEXT NOT NULL DEFAULT '';
ALTER TABLE purchase_expenses ADD COLUMN customer_id INTEGER REFERENCES customers(id);
ALTER TABLE purchase_expenses ADD COLUMN billable INTEGER NOT NULL DEFAULT 0;
ALTER TABLE purchase_expenses ADD COLUMN custom_fields_json TEXT NOT NULL DEFAULT '{}';
ALTER TABLE purchase_expenses ADD COLUMN reporting_tags_json TEXT NOT NULL DEFAULT '{}';
ALTER TABLE purchase_expenses ADD COLUMN mileage_distance REAL NOT NULL DEFAULT 0;
ALTER TABLE purchase_expenses ADD COLUMN mileage_unit TEXT NOT NULL DEFAULT 'km';
ALTER TABLE purchase_expenses ADD COLUMN employee_name TEXT NOT NULL DEFAULT '';
ALTER TABLE purchase_expenses ADD COLUMN bank_categorized INTEGER NOT NULL DEFAULT 0;
CREATE TABLE IF NOT EXISTS purchase_expense_lines (
  id INTEGER PRIMARY KEY,
  expense_id INTEGER NOT NULL REFERENCES purchase_expenses(id) ON DELETE CASCADE,
  account_id INTEGER REFERENCES accounts(id),
  description TEXT NOT NULL DEFAULT '',
  amount REAL NOT NULL DEFAULT 0,
  tax_rate REAL NOT NULL DEFAULT 0,
  sort_order INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS purchase_expense_taxes (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL UNIQUE COLLATE NOCASE,
  rate REAL NOT NULL DEFAULT 0,
  tax_type TEXT NOT NULL CHECK(tax_type IN ('CGST','SGST','IGST','UTGST','Cess')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS purchase_expense_settings (
  id INTEGER PRIMARY KEY CHECK(id=1),
  default_location_id INTEGER REFERENCES locations(id),
  associate_employees INTEGER NOT NULL DEFAULT 0,
  mileage_category_id INTEGER REFERENCES accounts(id),
  mileage_unit TEXT NOT NULL DEFAULT 'km'
);
INSERT OR IGNORE INTO purchase_expense_settings(id) VALUES(1);
CREATE TABLE IF NOT EXISTS purchase_expense_mileage_rates (
  id INTEGER PRIMARY KEY,
  start_date TEXT,
  rate REAL NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS purchase_expense_custom_fields (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  field_type TEXT NOT NULL DEFAULT 'text',
  options_json TEXT NOT NULL DEFAULT '[]',
  is_required INTEGER NOT NULL DEFAULT 0
);

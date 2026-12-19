CREATE TABLE IF NOT EXISTS credit_notes (
 id INTEGER PRIMARY KEY,
 credit_note_number TEXT NOT NULL UNIQUE COLLATE NOCASE,
 customer_id INTEGER NOT NULL REFERENCES customers(id),
 invoice_id INTEGER REFERENCES invoices(id),
 credit_date TEXT NOT NULL,
 reference_number TEXT NOT NULL DEFAULT '',
 reason TEXT NOT NULL DEFAULT '',
 status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','locked','pending_approval','approved','open','closed','void')),
 amount REAL NOT NULL DEFAULT 0,
 remaining_credit REAL NOT NULL DEFAULT 0,
 notes TEXT NOT NULL DEFAULT '',
 custom_fields_json TEXT NOT NULL DEFAULT '{}',
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS credit_note_applications (
 id INTEGER PRIMARY KEY,
 credit_note_id INTEGER NOT NULL REFERENCES credit_notes(id) ON DELETE CASCADE,
 invoice_id INTEGER NOT NULL REFERENCES invoices(id),
 amount REAL NOT NULL CHECK(amount>0),
 applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS credit_note_refunds (
 id INTEGER PRIMARY KEY,
 credit_note_id INTEGER NOT NULL REFERENCES credit_notes(id) ON DELETE CASCADE,
 refund_date TEXT NOT NULL,
 refund_mode TEXT NOT NULL DEFAULT '',
 reference_number TEXT NOT NULL DEFAULT '',
 amount REAL NOT NULL CHECK(amount>0),
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS credit_note_history (
 id INTEGER PRIMARY KEY,
 credit_note_id INTEGER NOT NULL REFERENCES credit_notes(id) ON DELETE CASCADE,
 action TEXT NOT NULL,
 details TEXT NOT NULL DEFAULT '',
 changed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS credit_note_preferences (
 id INTEGER PRIMARY KEY CHECK(id=1),
 prefix TEXT NOT NULL DEFAULT 'CN-',
 next_number INTEGER NOT NULL DEFAULT 1,
 mode TEXT NOT NULL DEFAULT 'auto' CHECK(mode IN ('auto','manual'))
);
INSERT OR IGNORE INTO credit_note_preferences(id) VALUES(1);
INSERT OR IGNORE INTO number_series(module,prefix,next_number,mode) VALUES('credit_notes','CN-',1,'auto');
CREATE TABLE IF NOT EXISTS credit_note_custom_fields (
 id INTEGER PRIMARY KEY,
 name TEXT NOT NULL UNIQUE COLLATE NOCASE,
 field_type TEXT NOT NULL DEFAULT 'text' CHECK(field_type IN ('text','number','date','dropdown')),
 options_json TEXT NOT NULL DEFAULT '[]',
 is_required INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS credit_note_export_templates (
 id INTEGER PRIMARY KEY,
 name TEXT NOT NULL UNIQUE COLLATE NOCASE,
 module TEXT NOT NULL DEFAULT 'credit_notes',
 fields_json TEXT NOT NULL DEFAULT '[]',
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT OR IGNORE INTO custom_views(module,name,is_favorite,criteria_json,columns_json,visibility) VALUES
 ('credit-notes','All Credit Notes',0,'[]','["credit_date","credit_note_number","customer_name","invoice_number","reason","status","amount","remaining_credit"]','everyone'),
 ('credit-notes','Draft',0,'[{"field":"status","operator":"equals","value":"draft"}]','["credit_date","credit_note_number","customer_name","invoice_number","reason","status","amount","remaining_credit"]','everyone'),
 ('credit-notes','Locked',0,'[{"field":"status","operator":"equals","value":"locked"}]','["credit_date","credit_note_number","customer_name","invoice_number","reason","status","amount","remaining_credit"]','everyone'),
 ('credit-notes','Pending Approval',0,'[{"field":"status","operator":"equals","value":"pending_approval"}]','["credit_date","credit_note_number","customer_name","invoice_number","reason","status","amount","remaining_credit"]','everyone'),
 ('credit-notes','Approved',0,'[{"field":"status","operator":"equals","value":"approved"}]','["credit_date","credit_note_number","customer_name","invoice_number","reason","status","amount","remaining_credit"]','everyone'),
 ('credit-notes','Open',0,'[{"field":"status","operator":"equals","value":"open"}]','["credit_date","credit_note_number","customer_name","invoice_number","reason","status","amount","remaining_credit"]','everyone'),
 ('credit-notes','Closed',0,'[{"field":"status","operator":"equals","value":"closed"}]','["credit_date","credit_note_number","customer_name","invoice_number","reason","status","amount","remaining_credit"]','everyone'),
 ('credit-notes','Void',0,'[{"field":"status","operator":"equals","value":"void"}]','["credit_date","credit_note_number","customer_name","invoice_number","reason","status","amount","remaining_credit"]','everyone'),
 ('credit-notes','Invoice unassociated',0,'[{"field":"invoice_number","operator":"empty","value":""}]','["credit_date","credit_note_number","customer_name","invoice_number","reason","status","amount","remaining_credit"]','everyone');
CREATE INDEX IF NOT EXISTS idx_credit_notes_customer ON credit_notes(customer_id,credit_date);
CREATE INDEX IF NOT EXISTS idx_credit_notes_status ON credit_notes(status);
CREATE INDEX IF NOT EXISTS idx_credit_note_apps_invoice ON credit_note_applications(invoice_id);

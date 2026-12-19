CREATE TABLE IF NOT EXISTS pdf_templates (
  id INTEGER PRIMARY KEY,
  document_type TEXT NOT NULL,
  name TEXT NOT NULL,
  config_json TEXT NOT NULL DEFAULT '{}',
  is_default INTEGER NOT NULL DEFAULT 0,
  is_system INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(document_type,name)
);
CREATE TABLE IF NOT EXISTS organization_profile (
  id INTEGER PRIMARY KEY CHECK(id=1),
  name TEXT NOT NULL DEFAULT '',
  address TEXT NOT NULL DEFAULT '',
  gstin TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL DEFAULT '',
  phone TEXT NOT NULL DEFAULT '',
  industry TEXT NOT NULL DEFAULT '',
  logo TEXT NOT NULL DEFAULT ''
);
INSERT OR IGNORE INTO organization_profile(id) VALUES(1);
INSERT OR IGNORE INTO pdf_templates(document_type,name,config_json,is_default,is_system) VALUES
('quote','Standard Template','{"paper":"A4","orientation":"portrait","margin":18,"font":"Arial","font_size":10,"accent":"#2474d2"}',1,1),
('quote','Standard - India GST Style','{"paper":"A4","orientation":"portrait","margin":18,"font":"Arial","font_size":10,"accent":"#2474d2","gst":true}',0,1),
('quote','Spreadsheet Template','{"paper":"A4","orientation":"landscape","margin":12,"font":"Arial","font_size":9,"accent":"#2474d2","grid":true}',0,1),
('quote','Elite Template','{"paper":"A4","orientation":"portrait","margin":18,"font":"Georgia","font_size":11,"accent":"#304b78"}',0,1),
('sales_order','Standard Template','{"paper":"A4","orientation":"portrait","margin":18,"font":"Arial","font_size":10,"accent":"#2474d2"}',1,1),
('sales_order','Standard - India GST Style','{"paper":"A4","orientation":"portrait","margin":18,"font":"Arial","font_size":10,"accent":"#2474d2","gst":true}',0,1),
('sales_order','Spreadsheet Template','{"paper":"A4","orientation":"landscape","margin":12,"font":"Arial","font_size":9,"accent":"#2474d2","grid":true}',0,1),
('sales_order','Elite Template','{"paper":"A4","orientation":"portrait","margin":18,"font":"Georgia","font_size":11,"accent":"#304b78"}',0,1),
('invoice','Standard Template','{"paper":"A4","orientation":"portrait","margin":18,"font":"Arial","font_size":10,"accent":"#2474d2"}',1,1),
('invoice','Standard - India GST Style','{"paper":"A4","orientation":"portrait","margin":18,"font":"Arial","font_size":10,"accent":"#2474d2","gst":true}',0,1),
('invoice','Spreadsheet Template','{"paper":"A4","orientation":"landscape","margin":12,"font":"Arial","font_size":9,"accent":"#2474d2","grid":true}',0,1),
('invoice','Elite Template','{"paper":"A4","orientation":"portrait","margin":18,"font":"Georgia","font_size":11,"accent":"#304b78"}',0,1),
('purchase_order','Standard Template','{"paper":"A4","orientation":"portrait","margin":18,"font":"Arial","font_size":10,"accent":"#2474d2"}',1,1),
('purchase_order','Standard - India GST Style','{"paper":"A4","orientation":"portrait","margin":18,"font":"Arial","font_size":10,"accent":"#2474d2","gst":true}',0,1),
('purchase_order','Spreadsheet Template','{"paper":"A4","orientation":"landscape","margin":12,"font":"Arial","font_size":9,"accent":"#2474d2","grid":true}',0,1),
('purchase_order','Elite Template','{"paper":"A4","orientation":"portrait","margin":18,"font":"Georgia","font_size":11,"accent":"#304b78"}',0,1),
('customer_statement','Standard Template','{"paper":"A4","orientation":"portrait","margin":18,"font":"Arial","font_size":10,"accent":"#2474d2"}',1,1),
('customer_statement','Standard - India GST Style','{"paper":"A4","orientation":"portrait","margin":18,"font":"Arial","font_size":10,"accent":"#2474d2","gst":true}',0,1),
('customer_statement','Spreadsheet Template','{"paper":"A4","orientation":"landscape","margin":12,"font":"Arial","font_size":9,"accent":"#2474d2","grid":true}',0,1),
('customer_statement','Elite Template','{"paper":"A4","orientation":"portrait","margin":18,"font":"Georgia","font_size":11,"accent":"#304b78"}',0,1);

INSERT OR IGNORE INTO pdf_templates(document_type,name,config_json,is_default,is_system) VALUES
('bill','Standard Template','{"paper":"A4","orientation":"portrait","margin":18,"font":"Arial","font_size":10,"accent":"#2474d2"}',1,1),
('bill','Standard - India GST Style','{"paper":"A4","orientation":"portrait","margin":18,"font":"Arial","font_size":10,"accent":"#2474d2","gst":true}',0,1),
('bill','Spreadsheet Template','{"paper":"A4","orientation":"landscape","margin":12,"font":"Arial","font_size":9,"accent":"#2474d2","grid":true}',0,1),
('bill','Elite Template','{"paper":"A4","orientation":"portrait","margin":18,"font":"Georgia","font_size":11,"accent":"#304b78"}',0,1);

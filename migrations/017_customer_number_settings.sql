CREATE TABLE IF NOT EXISTS customer_number_settings (
  id INTEGER PRIMARY KEY CHECK (id=1),
  prefix TEXT NOT NULL DEFAULT 'CUS-',
  next_number INTEGER NOT NULL DEFAULT 1,
  mode TEXT NOT NULL DEFAULT 'auto'
);
INSERT OR IGNORE INTO customer_number_settings(id,prefix,next_number,mode) VALUES(1,'CUS-',1,'auto');

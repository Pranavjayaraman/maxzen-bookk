CREATE TABLE IF NOT EXISTS bank_statement_uploads (
  id INTEGER PRIMARY KEY,
  bank_account_id INTEGER REFERENCES bank_accounts(id) ON DELETE SET NULL,
  file_name TEXT NOT NULL,
  mime_type TEXT NOT NULL DEFAULT '',
  file_size INTEGER NOT NULL DEFAULT 0,
  file_data BLOB,
  uploaded_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  status TEXT NOT NULL DEFAULT 'Uploaded'
);
CREATE TABLE IF NOT EXISTS bank_transaction_rules (
  id INTEGER PRIMARY KEY,
  rule_name TEXT NOT NULL,
  apply_to TEXT NOT NULL DEFAULT 'Money In',
  match_type TEXT NOT NULL DEFAULT 'Any',
  conditions_json TEXT NOT NULL DEFAULT '[]',
  category TEXT NOT NULL DEFAULT '',
  account_id INTEGER REFERENCES accounts(id),
  description TEXT NOT NULL DEFAULT '',
  is_active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS banking_settings (setting_key TEXT PRIMARY KEY, setting_value TEXT NOT NULL DEFAULT '');
CREATE TABLE IF NOT EXISTS bank_transaction_attachments (id INTEGER PRIMARY KEY, bank_transaction_id INTEGER NOT NULL REFERENCES bank_transactions(id) ON DELETE CASCADE, file_name TEXT NOT NULL, mime_type TEXT NOT NULL DEFAULT '', file_size INTEGER NOT NULL DEFAULT 0, file_data BLOB, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);

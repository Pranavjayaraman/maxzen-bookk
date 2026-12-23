CREATE TABLE IF NOT EXISTS bank_accounts (
  id INTEGER PRIMARY KEY,
  bank_name TEXT NOT NULL,
  account_name TEXT NOT NULL,
  account_number TEXT NOT NULL DEFAULT '',
  account_type TEXT NOT NULL DEFAULT 'Current Account',
  currency TEXT NOT NULL DEFAULT 'INR',
  opening_balance REAL NOT NULL DEFAULT 0,
  opening_date TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  is_active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS bank_transactions (
  id INTEGER PRIMARY KEY,
  bank_account_id INTEGER NOT NULL REFERENCES bank_accounts(id) ON DELETE CASCADE,
  transaction_date TEXT NOT NULL,
  transaction_type TEXT NOT NULL,
  reference_number TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  amount REAL NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT OR IGNORE INTO bank_accounts(id,bank_name,account_name,account_number,account_type,currency,opening_balance,opening_date,description)
VALUES (1,'HDFC BANK','HDFC BANK','', 'Current Account','INR',1477944.28,'2026-04-01','Opening balance');
CREATE TABLE IF NOT EXISTS journal_entries(id INTEGER PRIMARY KEY,journal_number TEXT NOT NULL UNIQUE,entry_date TEXT NOT NULL,reference_number TEXT NOT NULL DEFAULT '',notes TEXT NOT NULL DEFAULT '',created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS journal_lines(id INTEGER PRIMARY KEY,journal_id INTEGER NOT NULL REFERENCES journal_entries(id) ON DELETE CASCADE,sort_order INTEGER NOT NULL,account_id INTEGER NOT NULL REFERENCES accounts(id),description TEXT NOT NULL DEFAULT '',debit REAL NOT NULL DEFAULT 0,credit REAL NOT NULL DEFAULT 0);

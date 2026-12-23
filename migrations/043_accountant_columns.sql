ALTER TABLE accounts ADD COLUMN is_active INTEGER NOT NULL DEFAULT 1;
ALTER TABLE accounts ADD COLUMN show_watchlist INTEGER NOT NULL DEFAULT 0;
ALTER TABLE accounts ADD COLUMN bank_name TEXT NOT NULL DEFAULT '';
ALTER TABLE accounts ADD COLUMN account_number_masked TEXT NOT NULL DEFAULT '';
ALTER TABLE accounts ADD COLUMN ifsc TEXT NOT NULL DEFAULT '';
ALTER TABLE accounts ADD COLUMN currency TEXT NOT NULL DEFAULT 'INR';
ALTER TABLE journal_entries ADD COLUMN reversal_of_journal_id INTEGER REFERENCES journal_entries(id);
ALTER TABLE journal_entries ADD COLUMN reversed_by_journal_id INTEGER REFERENCES journal_entries(id);

CREATE UNIQUE INDEX IF NOT EXISTS idx_accounts_code_nonempty ON accounts(code COLLATE NOCASE) WHERE code IS NOT NULL AND trim(code)<>'';
CREATE UNIQUE INDEX IF NOT EXISTS idx_journal_reversal_source ON journal_entries(reversal_of_journal_id) WHERE reversal_of_journal_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_journal_lines_account ON journal_lines(account_id,journal_id);
CREATE INDEX IF NOT EXISTS idx_journals_date_status ON journal_entries(entry_date,status,id);

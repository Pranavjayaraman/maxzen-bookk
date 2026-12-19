ALTER TABLE recurring_invoices ADD COLUMN ends_after_occurrences INTEGER NOT NULL DEFAULT 0;
ALTER TABLE recurring_invoices ADD COLUMN occurrences_created INTEGER NOT NULL DEFAULT 0;

ALTER TABLE purchase_expenses ADD COLUMN invoice_id INTEGER REFERENCES invoices(id);
ALTER TABLE purchase_expenses ADD COLUMN reimbursed INTEGER NOT NULL DEFAULT 0;

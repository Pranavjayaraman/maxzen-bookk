DELETE FROM accounts WHERE id NOT IN (SELECT MIN(id) FROM accounts GROUP BY name,type);
CREATE UNIQUE INDEX IF NOT EXISTS idx_accounts_name_type ON accounts(name,type);
INSERT OR IGNORE INTO units(code,name,is_custom) VALUES
('BOX','box',0),('CMS','cm',0),('DOZ','dz',0),('FTS','ft',0),('GMS','g',0),('INC','in',0),('KGS','kg',0),('KME','km',0),('LBS','lb',0),('MGS','mg',0),('MLT','ml',0),('MTR','m',0),('PCS','pcs',0);
INSERT OR IGNORE INTO accounts(name,type,is_system) VALUES
('Discount','Income',1),('General Income','Income',1),('Interest Income','Income',1),('Late Fee Income','Income',1),('Other Charges','Income',1),('Sales','Income',1),('Shipping Charge','Income',1),
('Advertising And Marketing','Expense',1),('Automobile Expense','Expense',1),('Bad Debt','Expense',1),('Bank Fees and Charges','Expense',1),('Consultant Expense','Expense',1),('Contract Assets','Expense',1),('Credit Card Charges','Expense',1),('Depreciation And Amortisation','Expense',1),('Telephone Expense','Expense',1),('Transportation Expense','Expense',1),('Travel Expense','Expense',1),('Uncategorized','Expense',1),
('Cost of Goods Sold','Cost Of Goods Sold',1),('Job Costing','Cost Of Goods Sold',1),('Inventory Asset','Other Current Asset',1),('Furniture and Equipment','Fixed Asset',1),('GST Payable','Other Current Liability',1);

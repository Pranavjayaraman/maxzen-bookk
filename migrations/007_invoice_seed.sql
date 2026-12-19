INSERT OR IGNORE INTO number_series(module,prefix,next_number,mode) VALUES ('invoices','INV-',1,'auto');
INSERT OR IGNORE INTO tds_sections(section,description,earlier_section) VALUES
('Section 392 - Non Union Employees','Payment to Government employees other than Union Government employees','192'),
('Section 393(1) Sl 6(iii) D(b) - Fees','Professional fees','194J(B)'),
('Section 393(1) Sl 7 - Dividend','Dividend','194'),
('Section 393(1) Sl 6(iii) D(a) - Technical Fees','Fees for technical services','194J(A)'),
('Section 393(1) Sl 1 - Contractors','Payments to contractors','194C'),
('Section 393(1) Sl 4 - Interest','Interest other than interest on securities','194A'),
('Section 393(1) Sl 5 - Commission','Commission or brokerage','194H');

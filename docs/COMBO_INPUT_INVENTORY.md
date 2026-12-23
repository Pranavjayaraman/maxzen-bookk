# Input source inventory

Generated 2026-12-22T16:21:34.916Z. Source and runtime counts are separated because template literals generate controls after navigation.

Source: 332 native select templates, 6 datalist templates, and 0 likely adjacent input/select pairs across 31 source files.
Runtime: 25 routes, 228 visible controls, 0 visible native selects.

| Page/file | Field label / name | Current control(s) | Classification | Target | Source line |
| --- | --- | --- | --- | --- | --- |
| app.js | ⌕ (typeFilter) | native select | A/D review | SearchableSelect | 21 |
| app.js | Item * (item) | native select | A/B review | SearchableSelect | 29 |
| app.js | acked().map(i=>` ${esc(i.name)} · ${Number(i.stock)} in stock `).join('')} Adjustment type (direction) | native select | A/D review | SearchableSelect | 29 |
| app.js | `).join('')} Adjustment type Quantity adjustment Set new quantity Quantity change * Reason (reason) | native select | A/B review | SearchableSelect | 29 |
| app.js | Item name * SKU Type (type) | native select | A/B review | SearchableSelect | 29 |
| app.js | Item name * SKU Type Goods Service Unit (unit) | native select | A/B review | SearchableSelect | 29 |
| app.js | Type Goods Service Unit pcs nos box kg set hrs HSN / SAC Selling price * ₹ GST rate (gst) | native select | A/B review | SearchableSelect | 29 |
| banking-full.js | Rule Name * Apply to (apply_to) | native select | A/D review | SearchableSelect | 11 |
| banking-full.js | Rule Name * Apply to Money In Money Out All Transactions Match conditions (match_type) | native select | A/D review | SearchableSelect | 11 |
| banking-full.js | Rule Name * Apply to Money In Money Out All Transactions Match conditions Any All Field (rule_field) | native select | A/D review | SearchableSelect | 11 |
| banking-full.js | actions Match conditions Any All Field Description Reference Number Payee Amount Condition (operator) | native select | A/D review | SearchableSelect | 11 |
| banking-full.js | r Payee Amount Condition Contains Does not contain Is Starts with Ends with Value Category (category) | native select | A/B review | SearchableSelect | 11 |
| banking-full.js | ts with Ends with Value Category ${bkCharts.map(a=>` ${bkEsc(a.name)} `).join('')} Account (account_id) | native select | A/B review | SearchableSelect | 11 |
| banking-full.js | account_id (account_id) | native select | A/B review | SearchableSelect | 12 |
| banking-full.js | Account Date * Payee / From Account Reference Number Payment Mode (payment_mode) | native select | A/B review | SearchableSelect | 14 |
| banking-full.js | m Account Reference Number Payment Mode Bank Transfer Cash Cheque UPI Credit Card Category (category) | native select | A/B review | SearchableSelect | 14 |
| banking-full.js | gory Select Category ${bkCharts.map(c=>` ${bkEsc(c.name)} `).join('')} Amount * ₹ Location (location) | native select | A/B review | SearchableSelect | 14 |
| banking-full.js | (unnamed) ((unnamed)) | native select | A/D review | SearchableSelect | 23 |
| banking-full.js | Deposit To * (deposit_to) | native select | A/D review | SearchableSelect | 25 |
| banking-full.js | osit To * ${options(banks,'Select bank account')} Deposit Date * Reference Number Location (location) | native select | A/B review | SearchableSelect | 25 |
| banking-full.js | k account')} Deposit Date * Reference Number Location Head Office Select Transactions Type (source_type) | native select | A/B review | SearchableSelect | 25 |
| banking-full.js | Bank Account (paid_through) | native select | A/B review | SearchableSelect | 32 |
| banking-full.js | Bank Account ${bankOptions} `,accountSelect=` ${'Expense Account'} (category) | native select | A/B review | SearchableSelect | 32 |
| banking-full.js | tOptions} `; let fields=''; if(type==='withdrawal'\|\|type==='bank_charge')fields=` Location (location) | native select | A/B review | SearchableSelect | 34 |
| banking-full.js | Cash Bank ${bankSelect} Vendor Reference Number TDS Treatment (tds_treatment) | native select | A/B review | SearchableSelect | 34 |
| banking-full.js | t=>` ${bkEsc(t.name)} (${bkEsc(t.section)}) — ${bkEsc(t.rate)}% `).join('')} GST Treatment (gst_treatment) | native select | A/B review | SearchableSelect | 34 |
| banking-full.js | No Yes Tax (tax) | native select | A/B review | SearchableSelect | 34 |
| banking-full.js | axable GST IGST Description Attachments `; else if(type==='transfer_out')fields=` Location (location) | native select | A/B review | SearchableSelect | 35 |
| banking-full.js | nts `; else if(type==='transfer_out')fields=` Location Head Office From Account To Account (payee) | native select | A/B review | SearchableSelect | 35 |
| banking-full.js | Amount * ₹ Reference Number Description Attachments `; else fields=` Location (location) | native select | A/B review | SearchableSelect | 36 |
| banking-full.js | ${type==='customer_payment'?'Received From':'Paid To'} Date * Amount * ₹ Payment Mode (payment_mode) | native select | A/B review | SearchableSelect | 36 |
| banking-full.js | Reference Number ${type==='customer_payment'?` TDS to deduct? No Yes TDS Nature (tds_nature) | native select | A/B review | SearchableSelect | 36 |
| banking-full.js | {bkEsc(t.name)} (${bkEsc(t.section)}) — ${bkEsc(t.rate)}% `).join('')} `:''} GST Treatment (gst_treatment) | native select | A/B review | SearchableSelect | 36 |
| banking-full.js | account_id (account_id) | native select | A/B review | SearchableSelect | 47 |
| banking-full.js | Location (location) | native select | A/B review | SearchableSelect | 48 |
| banking-full.js | Accrual and Cash Accrual Only Cash Only Currency (currency) | native select | A/B review | SearchableSelect | 48 |
| banking-full.js | Currency INR - Indian Rupee USD - US Dollar EUR - Euro GBP - Pound Sterling (bkJContactOptions) | datalist | B/C review | LookupCombobox / CreatableCombobox | 48 |
| banking-full.js | Credit Card Bank Name * Account Name * Account Number Account Type (account_type) | native select | A/B review | SearchableSelect | 66 |
| banking-full.js | ount Type Current Account Savings Account Cash Credit Overdraft Credit Card Other Currency (currency) | native select | A/B review | SearchableSelect | 66 |
| banking-full.js | Account Type * (type) | native select | A/B review | SearchableSelect | 69 |
| banking-full.js | Account Name * Make this a sub-account Parent Account (parent_id) | native select | A/B review | SearchableSelect | 69 |
| banking-full.js | Account Number IFSC Currency (currency) | native select | A/B review | SearchableSelect | 69 |
| banking-full.js | Account Type * (type) | native select | A/B review | SearchableSelect | 74 |
| banking-full.js | Account Name * Make this a sub-account Parent Account (parent_id) | native select | A/B review | SearchableSelect | 74 |
| banking-full.js | Account Code Bank Name Account Number IFSC Currency (currency) | native select | A/B review | SearchableSelect | 74 |
| banking-full.js | Rule Name * Apply to (apply_to) | native select | A/D review | SearchableSelect | 78 |
| banking-full.js | Rule Name * Apply to Money In Money Out All Transactions When a transaction matches (match_type) | native select | A/D review | SearchableSelect | 78 |
| banking-full.js | Money In Money Out All Transactions When a transaction matches Any All of these conditions ((unnamed)) | native select | A/D review | SearchableSelect | 78 |
| banking-full.js |  transaction matches Any All of these conditions Description Payee Reference Number Amount ((unnamed)) | native select | A/D review | SearchableSelect | 78 |
| banking-full.js | Category (category) | native select | A/B review | SearchableSelect | 78 |
| banking-full.js | Category ${bkCharts.map(a=>` ${bkEsc(a.name)} `).join('')} Account (account_id) | native select | A/B review | SearchableSelect | 78 |
| banking-full.js | (unnamed) ((unnamed)) | native select | A/D review | SearchableSelect | 78 |
| banking-full.js | (unnamed) ((unnamed)) | native select | A/D review | SearchableSelect | 78 |
| banking-full.js | Account Name * Account Code Currency (clearing_currency) | native select | A/B review | SearchableSelect | 79 |
| banking-full.js | Account Type * (type) | native select | A/B review | SearchableSelect | 92 |
| banking-full.js | Account Name * Make this a sub-account Parent Account (parent_id) | native select | A/B review | SearchableSelect | 92 |
| banking-full.js | Account Type * (type) | native select | A/B review | SearchableSelect | 94 |
| banking-full.js | Account Name * Make this a sub-account Parent Account (parent_id) | native select | A/B review | SearchableSelect | 94 |
| banking-full.js | Module ((unnamed)) | native select | A/D review | SearchableSelect | 99 |
| banking-full.js | Module Manual Journals Export Template (template) | native select | A/D review | SearchableSelect | 99 |
| banking-full.js | Module Manual Journals Export Template Default Export Template Date Format (date_format) | native select | A/D review | SearchableSelect | 99 |
| banking-full.js | mplate Default Export Template Date Format dd/MM/yyyy yyyy-MM-dd MM/dd/yyyy Decimal Format (decimal_format) | native select | A/D review | SearchableSelect | 99 |
| banking-full.js | Module ((unnamed)) | native select | A/D review | SearchableSelect | 103 |
| banking-full.js | Module Manual Journals File Format (file_format) | native select | A/D review | SearchableSelect | 103 |
| banking-full.js | ${f} ((unnamed)) | native select | A/D review | SearchableSelect | 103 |
| banking-module.js | Bank Name * Account Name * Account Number Account Type (account_type) | native select | A/B review | SearchableSelect | 8 |
| banking-module.js | t Number Account Type Current Account Savings Account Cash Credit Overdraft Other Currency (currency) | native select | A/B review | SearchableSelect | 8 |
| banking-module.js | Transaction Type * (transaction_type) | native select | A/D review | SearchableSelect | 10 |
| banking-module.js | Account Type * (type) | native select | A/B review | SearchableSelect | 18 |
| banking-module.js | ','Cash'].map(x=>` ${x} `).join('')} Account Name * Make this a sub-account Parent Account (parent_id) | native select | A/B review | SearchableSelect | 18 |
| banking-module.js | unt ${bkCharts.map(x=>` ${bkEsc(x.name)} `).join('')} Account Code Profit and Loss Segment (pl_segment) | native select | A/B review | SearchableSelect | 18 |
| banking-module.js | account_id (account_id) | native select | A/B review | SearchableSelect | 21 |
| banking-module.js | Module ((unnamed)) | native select | A/D review | SearchableSelect | 28 |
| banking-module.js | Module Manual Journals File Format (bkImportFormat) | native select | A/D review | SearchableSelect | 28 |
| banking-module.js | Module ((unnamed)) | native select | A/D review | SearchableSelect | 33 |
| banking-module.js | Module Manual Journals File Format (bkImportFormat) | native select | A/D review | SearchableSelect | 33 |
| bills-module.js | (unnamed) ((unnamed)) | native select | A/D review | SearchableSelect | 52 |
| bills-module.js | (unnamed) ((unnamed)) | native select | A/D review | SearchableSelect | 52 |
| bills-module.js | (unnamed) ((unnamed)) | native select | A/D review | SearchableSelect | 52 |
| bills-module.js | Eligible for ITC `:''} ((unnamed)) | native select | A/D review | SearchableSelect | 52 |
| bills-module.js | Vendor Name * (vendor_id) | native select | A/B review | SearchableSelect | 56 |
| bills-module.js | ndor Name * Search or select a vendor ${bmVendorOption(x.vendor_id)} ＋ New Vendor Location (location_id) | native select | A/B review | SearchableSelect | 56 |
| bills-module.js | Location Customer Change destination to deliver (delivery_customer_id) | native select | A/B review | SearchableSelect | 56 |
| bills-module.js | Bill# * Order Number (purchase_order_id) | native select | A/B review | SearchableSelect | 56 |
| bills-module.js | Reference Number Bill Date * Due Date Payment Terms (payment_term_id) | native select | A/B review | SearchableSelect | 56 |
| bills-module.js | Place of Supply Warehouse Location (warehouse_location_id) | native select | A/B review | SearchableSelect | 56 |
| bills-module.js | use Location Select Warehouse ${locs.map(l=>` ${bmEsc(l.name)} `).join('')} Selection Type (selection_type) | native select | A/B review | SearchableSelect | 56 |
| bills-module.js | Selection Type Multiple Location Single Location Tax Application (tax_application) | native select | A/B review | SearchableSelect | 56 |
| bills-module.js | Shipping Charges TDS TCS (bill_tax_id) | native select | A/B review | SearchableSelect | 56 |
| bills-module.js | Location (location_id) | native select | A/B review | SearchableSelect | 62 |
| bills-module.js |  bills directly from Zoho Books by integrating with one of our payment banks. Payment Mode (payment_mode) | native select | A/B review | SearchableSelect | 62 |
| bills-module.js | Payment Date Payment # Payment Made In (paid_through) | native select | A/D review | SearchableSelect | 62 |
| bills-module.js | e Payment # Payment Made In ${accounts.map(a=>` ${bmEsc(a.name)} `).join('')} Paid Through (paid_through_account) | native select | A/B review | SearchableSelect | 62 |
| bills-module.js | Select File ${bmImportData?` Map Columns ${bmImportFields.map(([k,label])=>` ${label} ((unnamed)) | native select | A/D review | SearchableSelect | 69 |
| bills-module.js | Saved Address (saved_address) | native select | A/D review | SearchableSelect | 75 |
| bills-module.js | Profile Name * Repeat Every Frequency (frequency) | native select | A/B review | SearchableSelect | 76 |
| credit-notes-module.js | Customer Name * (cnCustomer) | native select | A/B review | SearchableSelect | 20 |
| credit-notes-module.js | Credit Note# * ⚙ Credit Note Date * Reference# Invoice (cnInvoice) | native select | A/B review | SearchableSelect | 20 |
| credit-notes-module.js | c(i.invoice_number)} · ${cnMoney(i.balance_due)} due `).join('')} Credit Amount * ₹ Reason (cnReason) | native select | A/B review | SearchableSelect | 20 |
| credit-notes-module.js |  ${cnFields.map(f=>` ${cnEsc(f.name)}${f.is_required?' *':''}${f.field_type==='dropdown'?` ((unnamed)) | native select | A/D review | SearchableSelect | 20 |
| credit-notes-module.js | Invoice (cnApplyInvoice) | native select | A/B review | SearchableSelect | 25 |
| credit-notes-module.js | Refund Date Refund Mode (cnRefundMode) | native select | A/D review | SearchableSelect | 25 |
| credit-notes-module.js | Field Name Field Type (cnFieldType) | native select | A/D review | SearchableSelect | 29 |
| credit-notes-module.js | Module * (cnExportModule) | native select | A/D review | SearchableSelect | 33 |
| credit-notes-module.js |  ${modules.map(([k,v])=>` ${v} `).join('')} All records Specific Period to Export Template (cnTemplate) | native select | A/D review | SearchableSelect | 33 |
| credit-notes-module.js | {cnTemplates.map(t=>` ${cnEsc(t.name)} `).join('')} ＋ New Export Template Decimal Format * (cnDecimal) | native select | A/D review | SearchableSelect | 33 |
| credit-notes-module.js | (unnamed) ((unnamed)) | native select | A/D review | SearchableSelect | 35 |
| custom-view-builder.js | rion,index)=>` ${index+1} ${picker('field',index,criterion.field,fields,'Select a field')} ((unnamed)) | native select | A/D review | SearchableSelect | 11 |
| custom-view-builder.js | (unnamed) ((unnamed)) | native select | A/D review | SearchableSelect | 11 |
| customers-module.js | cmView (cmView) | native select | A/D review | SearchableSelect | 14 |
| customers-module.js | ction cmSelect(label,name,options,value='',search=false){return ` ${label}${search?` `:''} (${name}) | native select | A/D review | SearchableSelect | 25 |
| customers-module.js | Display Name * (cmNames) | datalist | C | LookupCombobox / CreatableCombobox | 27 |
| customers-module.js | Opening Balance INR ₹ Payment Terms (payment_term_id) | native select | A/B review | SearchableSelect | 27 |
| customers-module.js | ) ${cmValue(c,'remarks')} Cancel Save `;cmBindForm()} function cmContactRow(c={}){return ` ((unnamed)) | native select | A/B review | SearchableSelect | 28 |
| customers-module.js |  ${i+1} ${cmCriteriaDropdown('field',i,c.field,cmCustomerCriteriaFields,'Select a field')} ((unnamed)) | native select | A/B review | SearchableSelect | 64 |
| customers-module.js | (unnamed) ((unnamed)) | native select | A/D review | SearchableSelect | 64 |
| delivery-challan-enhancements.js | (path,label){return ` ${label} `} function dctSelect(path,label,options){return ` ${label} ((unnamed)) | native select | A/D review | SearchableSelect | 14 |
| delivery-challan-enhancements.js | Status: (dctStatus) | native select | A/B review | SearchableSelect | 16 |
| delivery-challan-enhancements.js | PDF Template (dctTemplateSelect) | native select | A/D review | SearchableSelect | 30 |
| delivery-challan-enhancements.js | ${label} ((unnamed)) | native select | A/D review | SearchableSelect | 34 |
| delivery-challan-enhancements.js | (unnamed) ((unnamed)) | native select | A/D review | SearchableSelect | 46 |
| delivery-challans-module.js | Choose Template (dcTemplate) | native select | A/D review | SearchableSelect | 41 |
| delivery-challans-module.js | lters help you view records that match selected criteria. ${dcCriteria.map((c,i)=>` ${i+1} ((unnamed)) | native select | A/D review | SearchableSelect | 50 |
| delivery-challans-module.js | ted criteria. ${dcCriteria.map((c,i)=>` ${i+1} ${dcFields.map(([k,n])=>` ${n} `).join('')} ((unnamed)) | native select | A/D review | SearchableSelect | 50 |
| email-composer.js | (unnamed) ((unnamed)) | native select | A/D review | SearchableSelect | 4 |
| email-composer.js | (unnamed) ((unnamed)) | native select | A/D review | SearchableSelect | 4 |
| expenses-module.js | alue='',required=false,search=false){return ` ${label}${required?' * ':''}${search?` `:''} (${name}) | native select | A/D review | SearchableSelect | 27 |
| expenses-module.js | Expense Account * (account_id) | native select | A/B review | SearchableSelect | 29 |
| expenses-module.js | dAccounts(['Expense','Cost Of Goods Sold'],e.account_id)} ⇄ Itemize ＋ New Account Amount * (currency) | native select | A/B review | SearchableSelect | 29 |
| expenses-module.js | Goods Services ${exInput('SAC','sac_code',e.sac_code\|\|'')} Vendor (vendor_id) | native select | A/B review | SearchableSelect | 29 |
| expenses-module.js | ${exEsc(c.name)}${c.is_required?' * ':''}${c.field_type==='dropdown'?` ((unnamed)) | native select | A/D review | SearchableSelect | 29 |
| expenses-module.js | (unnamed) ((unnamed)) | native select | A/D review | SearchableSelect | 30 |
| expenses-module.js | Account Type * (exAccountType) | native select | A/B review | SearchableSelect | 37 |
| expenses-module.js | pes.map(([v,n])=>` ${n} `).join('')} Account Name * Make this a sub-account Parent Account (exParent) | native select | A/B review | SearchableSelect | 37 |
| expenses-module.js |  ${exOpt(exBootstrap.accounts.map(a=>[a.id,a.name]))} Account Code Profit and Loss Segment (exPLSegment) | native select | A/B review | SearchableSelect | 37 |
| expenses-module.js | Tax Name * Rate (%) * Tax Type (exTaxType) | native select | A/B review | SearchableSelect | 39 |
| expenses-module.js | Profile Name * Repeat Every * (frequency) | native select | A/B review | SearchableSelect | 47 |
| expenses-module.js | epeat Every * ${['days','weeks','months','years'].map(v=>` ${v} `).join('')} Start On Ends (exRecurringEnd) | native select | A/D review | SearchableSelect | 47 |
| expenses-module.js | Export (exExportScope) | native select | A/D review | SearchableSelect | 49 |
| expenses-module.js | Export All Expenses Specific Period From To Export Template (exExportTemplate) | native select | A/D review | SearchableSelect | 49 |
| expenses-module.js | em('expenseExportTemplates')\|\|'[]')).map(t=>` ${exEsc(t.name)} `).join('')} Decimal Format (exDecimal) | native select | A/D review | SearchableSelect | 49 |
| expenses-module.js | xEsc(t.name)} `).join('')} Decimal Format 1234567.89 1,234,567.89 1.234.567,89 File Format (exExportFormat) | native select | A/D review | SearchableSelect | 49 |
| expenses-module.js | ${exEsc(h)} ((unnamed)) | native select | A/D review | SearchableSelect | 53 |
| expenses-module.js | Default Location (exPrefLocation) | native select | A/B review | SearchableSelect | 54 |
| expenses-module.js | ,x.name]),s.default_location_id)} Associate employees to expenses Default Mileage Category (exPrefMileage) | native select | A/B review | SearchableSelect | 54 |
| expenses-module.js | pt(exAccountChoices(['Expense','Cost Of Goods Sold']),s.mileage_category_id)} Default Unit (exPrefUnit) | native select | A/B review | SearchableSelect | 54 |
| expenses-module.js | Field Name * Field Type (exCustomType) | native select | A/D review | SearchableSelect | 55 |
| index.html | Item name * SKU Type (type) | native select | A/B review | SearchableSelect | 64 |
| index.html | Item name * SKU Type Goods Service Unit (unit) | native select | A/B review | SearchableSelect | 64 |
| index.html | Type Goods Service Unit pcs nos box kg set hrs HSN / SAC Selling price * ₹ GST rate (gst) | native select | A/B review | SearchableSelect | 64 |
| invoices-module.js | (unnamed) ((unnamed)) | native select | A/D review | SearchableSelect | 37 |
| invoices-module.js | (unnamed) ((unnamed)) | native select | A/D review | SearchableSelect | 37 |
| invoices-module.js | Customer Name * Advanced Customer Search Location (location_id) | native select | A/B review | SearchableSelect | 45 |
| invoices-module.js | Order Number Invoice Date * Terms (payment_term_id) | native select | A/B review | SearchableSelect | 45 |
| invoices-module.js | ${invTerms.map(t=>` ${invEsc(t.name)} `).join('')} ＋ New Payment Term Due Date Salesperson (salesperson_id) | native select | A/B review | SearchableSelect | 45 |
| invoices-module.js | (unnamed) ((unnamed)) | native select | A/D review | SearchableSelect | 45 |
| invoices-module.js | Discount % − ₹ 0.00 Withholding Tax TDS TCS (tax_id) | native select | A/B review | SearchableSelect | 45 |
| invoices-module.js | Tax Name* Rate (%)* ${isTds?` Applicable Income Tax Act (imTaxAct) | native select | A/B review | SearchableSelect | 60 |
| invoices-module.js | Rate Quantity GST Rate (imBulkTax) | native select | A/B review | SearchableSelect | 86 |
| invoices-module.js | Default Invoice View (imDefaultView) | native select | A/B review | SearchableSelect | 97 |
| items-module.js | Name * ☆ Mark as Favorite Define the criteria ( if any ) ${b.criteria.map((c,i)=>` ${i+1} ((unnamed)) | native select | A/D review | SearchableSelect | 18 |
| items-module.js | (unnamed) ((unnamed)) | native select | A/D review | SearchableSelect | 18 |
| items-module.js | Only Me 🔒 Only Selected Users &amp; Roles Everyone ${b.visibility==='selected'?` (imShareType) | native select | A/D review | SearchableSelect | 18 |
| items-module.js | Field to update ((unnamed)) | native select | A/D review | SearchableSelect | 25 |
| items-module.js | Name * Type Goods Service Unit (unit) | native select | A/B review | SearchableSelect | 31 |
| items-module.js | Tax Preference * (tax_preference) | native select | A/B review | SearchableSelect | 31 |
| items-module.js | Sales Information Selling Price * ₹ Account * (sales_account_id) | native select | A/B review | SearchableSelect | 31 |
| items-module.js | Purchase Information Cost Price * ₹ Account * (purchase_account_id) | native select | A/B review | SearchableSelect | 31 |
| items-module.js | ble inventory tracking once you've created transactions for this item. Inventory Account * (inventory_account_id) | native select | A/B review | SearchableSelect | 31 |
| items-module.js | oods'].includes(a.name)).map(a=>` ${esc(a.name)} `).join('')} Inventory Valuation Method * (inventory_valuation_method) | native select | A/D review | SearchableSelect | 31 |
| items-module.js | (unnamed) ((unnamed)) | native select | A/D review | SearchableSelect | 33 |
| items-module.js | Intra State Tax Rate (intra) | native select | A/B review | SearchableSelect | 34 |
| items-module.js | Intra State Tax Rate ${rates.map(n=>` GST${n} (${n}%) `).join('')} Inter State Tax Rate (inter) | native select | A/B review | SearchableSelect | 34 |
| items-module.js | Account Type * (type) | native select | A/B review | SearchableSelect | 34 |
| items-module.js | Account Name * Make this a sub-account Parent account (parent_id) | native select | A/B review | SearchableSelect | 34 |
| items-module.js | ent ${imAccounts.map(a=>` ${esc(a.name)} `).join('')} Account Code Profit and Loss Segment (pl_segment) | native select | A/B review | SearchableSelect | 34 |
| packages-module.js | Customer Name * (pkg-customer) | native select | A/B review | SearchableSelect | 15 |
| packages-module.js | Customer Name * Select a customer ${customerOptions} Sales Order * (pkg-order) | native select | A/B review | SearchableSelect | 15 |
| packages-module.js | Package Date * Package Type Length (dimension_unit) | native select | A/B review | SearchableSelect | 15 |
| packages-module.js | Width cm Height cm Weight (weight_unit) | native select | A/B review | SearchableSelect | 15 |
| packages-module.js | Status * (status) | native select | A/B review | SearchableSelect | 21 |
| packages-module.js | Module (pkg-export-module) | native select | A/D review | SearchableSelect | 24 |
| packages-module.js | Export All ${kind==='Export Shipments'?'Shipments':'Packages'} Current View Decimal Format (pkg-decimal) | native select | A/D review | SearchableSelect | 24 |
| packages-module.js |  Auto-generate Package Numbers (Package number in file will be ignored) Character Encoding ((unnamed)) | native select | A/D review | SearchableSelect | 27 |
| payments-made-video.js | Vendor Name * (vendor_id) | native select | A/B review | SearchableSelect | 8 |
| payments-made-video.js | dor Name * Select a vendor ${vendors.map(v=>` ${pmE(v.display_name)} `).join('')} Location (pmLocation) | native select | A/B review | SearchableSelect | 8 |
| payments-made-video.js | Payment Made * ₹ Payment Date * Payment Mode (pmMode) | native select | A/B review | SearchableSelect | 8 |
| payments-made-video.js | Mode ${pmModes.map(m=>` ${pmE(m.name)} `).join('')} Configure Payment Mode… Paid Through * (pmPaid) | native select | A/B review | SearchableSelect | 8 |
| payments-made-video.js | Deposit To (pmDeposit) | native select | A/D review | SearchableSelect | 8 |
| payments-made-video.js | Vendor Name Amount * ₹ Balance Refunded On * Payment Mode (pmRM) | native select | A/B review | SearchableSelect | 15 |
| payments-made-video.js | d On * Payment Mode ${pmModes.map(m=>` ${pmE(m.name)} `).join('')} Reference# To Account * (pmRT) | native select | A/B review | SearchableSelect | 15 |
| payments-made-video.js | Prefix Next Number Number mode (pmSeriesMode) | native select | A/D review | SearchableSelect | 25 |
| payments-received-module.js | Customer Name * (prCustomer) | native select | A/B review | SearchableSelect | 21 |
| payments-received-module.js | Payment Date * Payment # * ⚙ Payment Mode (prModes) | datalist | B/C review | LookupCombobox / CreatableCombobox | 21 |
| payments-received-module.js | Payment Mode ${prModes.map(m=>` `).join('')} Deposit To * (prDeposit) | native select | A/B review | SearchableSelect | 21 |
| payments-received-module.js | ustomFields.map(f=>` ${prEsc(f.name)}${f.is_required?' *':''}${f.field_type==='dropdown'?` ((unnamed)) | native select | A/D review | SearchableSelect | 21 |
| payments-received-module.js | Field Name Field Type (prFieldType) | native select | A/D review | SearchableSelect | 33 |
| pdf-templates-module.js | Document Type (ptType) | native select | A/D review | SearchableSelect | 9 |
| pdf-templates-module.js | Template Name Paper Size (paper) | native select | A/D review | SearchableSelect | 13 |
| pdf-templates-module.js | Template Name Paper Size A4 Letter Orientation (orientation) | native select | A/D review | SearchableSelect | 13 |
| pdf-templates-module.js | Template Name Paper Size A4 Letter Orientation Portrait Landscape Margins (mm) Font Family (font) | native select | A/D review | SearchableSelect | 13 |
| pdf-templates-module.js | Email Phone Company Logo JPG/JPEG/PNG/GIF/BMP · Max 1 MB Delete logo Select Industry (industry) | native select | A/D review | SearchableSelect | 16 |
| purchase-orders-module.js | Vendor Name * (vendor_id) | native select | A/B review | SearchableSelect | 21 |
| purchase-orders-module.js | Purchase Order# ⚙ Order Date * Expected Delivery Date Location (location_id) | native select | A/B review | SearchableSelect | 21 |
| purchase-orders-module.js | locations\|\|[]).map(v=>[v.id,v.name]),x.location_id,'Select location')} Shipment Preference (shipment_preference) | native select | A/B review | SearchableSelect | 21 |
| purchase-orders-module.js | t preference')} This transaction is applicable for reverse charge Reference# Payment Terms (payment_term_id) | native select | A/B review | SearchableSelect | 21 |
| purchase-orders-module.js | =>[v.id,v.name]),x.payment_term_id,'Select payment terms')} ＋ New Payment Term Salesperson (salesperson_id) | native select | A/B review | SearchableSelect | 21 |
| purchase-orders-module.js | .people\|\|[]).map(v=>[v.id,v.name]),x.salesperson_id,'Select salesperson')} Place of Supply (place_of_supply) | native select | A/B review | SearchableSelect | 21 |
| purchase-orders-module.js | Locations Customer (delivery_location_id) | native select | A/B review | SearchableSelect | 21 |
| purchase-orders-module.js | tomer ${poOption((b.locations\|\|[]).map(v=>[v.id,v.name]),x.location_id,'Select Location')} (delivery_customer_id) | native select | A/B review | SearchableSelect | 21 |
| purchase-orders-module.js | Business Legal Name Business Trade Name Subject ${poEsc(x.subject\|\|'')} Warehouse Location (warehouse_location) | native select | A/B review | SearchableSelect | 21 |
| purchase-orders-module.js | ption((b.locations\|\|[]).map(v=>[v.id,v.name]),x.location_id,"Head Office")} Selection Type (selection_type) | native select | A/B review | SearchableSelect | 21 |
| purchase-orders-module.js | multiple","Multiple Location"]],x.selection_type\|\|"single","Select Type")} Tax Application (tax_application) | native select | A/B review | SearchableSelect | 21 |
| purchase-orders-module.js | Shipping Charges (₹) Withholding Tax TDS TCS (tds_tax_id) | native select | A/B review | SearchableSelect | 21 |
| purchase-orders-module.js | TDS TCS ${poOption((b.tds\|\|[]).map(v=>[v.id,v.name]),x.tds_tax_id,'Select a Tax')} (tcs_tax_id) | native select | A/B review | SearchableSelect | 21 |
| purchase-orders-module.js | Account Type * (type) | native select | A/B review | SearchableSelect | 25 |
| purchase-orders-module.js |  the cost of goods or services sold. Account Name * Make this a sub-account Parent Account (parent_id) | native select | A/B review | SearchableSelect | 25 |
| purchase-orders-module.js | ccounts.filter(a=>a.type==='Cost Of Goods Sold'),'')} Account Code Profit and Loss Segment (pl_segment) | native select | A/B review | SearchableSelect | 25 |
| purchase-orders-module.js | (unnamed) ((unnamed)) | native select | A/D review | SearchableSelect | 26 |
| purchase-orders-module.js | (unnamed) ((unnamed)) | native select | A/D review | SearchableSelect | 26 |
| purchase-orders-module.js | (unnamed) ((unnamed)) | native select | A/D review | SearchableSelect | 26 |
| purchases.js | Display name * Company name Email Work phone GSTIN Source of supply * (state) | native select | A/B review | SearchableSelect | 47 |
| purchases.js | ala Karnataka Maharashtra Delhi Telangana `; else if(type==='payment-made')fields=` Bill * (billId) | native select | A/B review | SearchableSelect | 48 |
| purchases.js | Bill * ${billOptions()} Amount paid * Payment date * Payment mode (mode) | native select | A/B review | SearchableSelect | 48 |
| purchases.js | nsfer UPI Cash Cheque Card Reference # `; else if(type==='vendor-credit')fields=` Vendor * (vendorId) | native select | A/B review | SearchableSelect | 49 |
| purchases.js | rence # `; else if(type==='vendor-credit')fields=` Vendor * ${vendorOptions()} Linked bill (billId) | native select | A/B review | SearchableSelect | 49 |
| purchases.js | dor * ${vendorOptions()} Linked bill Unused credit ${billOptions()} Credit amount * Reason (reason) | native select | A/B review | SearchableSelect | 49 |
| purchases.js | goods Pricing correction Other Date `; else if(type==='expense')fields=` Expense account * (category) | native select | A/B review | SearchableSelect | 50 |
| purchases.js | =` Expense account * Office supplies Rent Electricity Travel Freight Other Amount * Vendor (vendorId) | native select | A/B review | SearchableSelect | 50 |
| purchases.js | Rent Electricity Travel Freight Other Amount * Vendor None ${vendorOptions()} Paid through (paidThrough) | native select | A/B review | SearchableSelect | 50 |
| purchases.js | Bank Transfer UPI Card Date * `; else if(type==='purchase-receive')fields=` Purchase Order (orderId) | native select | A/D review | SearchableSelect | 51 |
| purchases.js | purchase-receive')fields=` Purchase Order No linked purchase order ${poOptions()} Vendor * (vendorId) | native select | A/B review | SearchableSelect | 51 |
| purchases.js |  Purchase Order No linked purchase order ${poOptions()} Vendor * ${vendorOptions()} Item * (itemId) | native select | A/B review | SearchableSelect | 51 |
| purchases.js | m * ${purchaseItemOptions()} Quantity received * Received date * `; else fields=` Vendor * (vendorId) | native select | A/B review | SearchableSelect | 52 |
| purchases.js | =` Vendor * ${vendorOptions()} Date * ${type==='purchase-order'?` Expected delivery Status (status) | native select | A/B review | SearchableSelect | 52 |
| purchases.js | chase-order'?` Expected delivery Status Draft Issued `:''}${type==='bill'?` Purchase Order (orderId) | native select | A/B review | SearchableSelect | 52 |
| purchases.js |  Purchase Order No linked order ${poOptions()} Vendor bill reference Due date `:''} Item * (itemId) | native select | A/B review | SearchableSelect | 52 |
| quotes-module.js | (unnamed) ((unnamed)) | native select | A/D review | SearchableSelect | 28 |
| quotes-module.js | (unnamed) ((unnamed)) | native select | A/D review | SearchableSelect | 28 |
| quotes-module.js | (unnamed) ((unnamed)) | native select | A/D review | SearchableSelect | 28 |
| quotes-module.js | Quote# * ⚙ Reference# GST Treatment (gst_treatment) | native select | A/B review | SearchableSelect | 29 |
| quotes-module.js | Quote Date * Expiry Date Salesperson (salesperson_id) | native select | A/B review | SearchableSelect | 29 |
| quotes-module.js |  Salesperson ${qmOptionList(qmPeople,q.salesperson_id)} ＋ Manage Salespersons Project Name ((unnamed)) | native select | A/B review | SearchableSelect | 29 |
| quotes-module.js | TCS ⓘ (tcs_tax_id) | native select | A/B review | SearchableSelect | 29 |
| recurring-bills-module.js | rbFilter (rbFilter) | native select | A/D review | SearchableSelect | 8 |
| recurring-bills-module.js | Profile Name * Vendor Name * (vendor_id) | native select | A/B review | SearchableSelect | 11 |
| recurring-bills-module.js | Purchase Order Reference Repeat Every Frequency (frequency) | native select | A/B review | SearchableSelect | 11 |
| recurring-bills-module.js | kly','Monthly','Quarterly','Yearly'].map(v=>` ${v} `).join('')} Start Date * Payment Terms (payment_term_id) | native select | A/B review | SearchableSelect | 11 |
| recurring-bills-module.js | Never expires End Date Item (item_select) | native select | A/B review | SearchableSelect | 11 |
| recurring-bills-module.js | Description Quantity Rate (₹) GST Rate (tax_rate) | native select | A/B review | SearchableSelect | 11 |
| recurring-bills-video.js | Module ((unnamed)) | native select | A/D review | SearchableSelect | 16 |
| recurring-bills-video.js | All Recurring Bills Specific Period From To Export Template ((unnamed)) | native select | A/B review | SearchableSelect | 16 |
| recurring-bills-video.js | ll Recurring Bills Specific Period From To Export Template Default Template Decimal Format ((unnamed)) | native select | A/B review | SearchableSelect | 16 |
| recurring-bills-video.js |  File Maximum file size: 25 MB · CSV, TSV or XLS Download a sample file Character Encoding ((unnamed)) | native select | A/D review | SearchableSelect | 17 |
| recurring-bills-video.js | ${x} ((unnamed)) | native select | A/D review | SearchableSelect | 17 |
| recurring-bills-video.js |  File Maximum file size: 25 MB · CSV, TSV or XLS Download a sample file Character Encoding ((unnamed)) | native select | A/D review | SearchableSelect | 19 |
| recurring-bills-video.js |  Map each file column to the recurring bill field. ${fields.map((x,i)=>` ${x}${i<7?'*':''} ((unnamed)) | native select | A/B review | SearchableSelect | 19 |
| recurring-bills-video.js | Vendor Name * (vendor_id) | native select | A/B review | SearchableSelect | 22 |
| recurring-bills-video.js | rbBoot.vendors\|\|[]).map(v=>` ${rbVSafe(v.display_name)} `).join('')} ＋ New Vendor Location (location_id) | native select | A/B review | SearchableSelect | 22 |
| recurring-bills-video.js | Locations Customer Change destination to deliver (delivery_customer_id) | native select | A/B review | SearchableSelect | 22 |
| recurring-bills-video.js | Profile Name * Repeat Every * (repeat_label) | native select | A/D review | SearchableSelect | 22 |
| recurring-bills-video.js | Ends On Never Expires Payment Terms (payment_term_id) | native select | A/B review | SearchableSelect | 22 |
| recurring-bills-video.js | This transaction is applicable for reverse charge Warehouse Location (warehouse_location_id) | native select | A/B review | SearchableSelect | 22 |
| recurring-bills-video.js | e charge Warehouse Location ${locs.map(l=>` ${rbVSafe(l.name)} `).join('')} Selection Type (selection_type) | native select | A/B review | SearchableSelect | 22 |
| recurring-bills-video.js | Selection Type Multiple Location Single Location Tax Application (tax_application) | native select | A/B review | SearchableSelect | 22 |
| recurring-bills-video.js | Discount TDS (bill_tax_id) | native select | A/B review | SearchableSelect | 22 |
| recurring-expenses-purchases.js | ${label}${required?' * ':''}${search?` `:''} (${name}) | native select | A/D review | SearchableSelect | 33 |
| recurring-expenses-purchases.js | Repeat Every * (repeat_preset) | native select | A/D review | SearchableSelect | 37 |
| recurring-expenses-purchases.js | Repeat Every * ${rcFrequency.map(([v,l])=>` ${l} `).join('')} Every (frequency_custom) | native select | A/B review | SearchableSelect | 37 |
| recurring-expenses-purchases.js | Ends On Never Expires Expense Account * (expense_account_id) | native select | A/B review | SearchableSelect | 37 |
| recurring-expenses-purchases.js | Never Expires Expense Account * ${rcGroupedAccounts(x.expense_account_id,true)} Amount * (currency) | native select | A/B review | SearchableSelect | 37 |
| recurring-expenses-purchases.js | Goods Services ${rcInput('SAC','sac_code',x.sac_code\|\|'')} Vendor (vendor_id) | native select | A/B review | SearchableSelect | 37 |
| recurring-expenses-purchases.js | Tax Name * Rate (%) * Tax Type (rcTaxType) | native select | A/B review | SearchableSelect | 43 |
| recurring-expenses-purchases.js | (unnamed) ((unnamed)) | native select | A/D review | SearchableSelect | 49 |
| recurring-expenses-purchases.js | Export Scope (rcScope) | native select | A/D review | SearchableSelect | 51 |
| recurring-expenses-purchases.js | Export Scope All Recurring Expenses Specific Period From To Export Template (rcExportTemplate) | native select | A/D review | SearchableSelect | 51 |
| recurring-expenses-purchases.js | emplates.map(t=>[t.name,t.name]),templates[0].name)} ＋ New / Edit Templates Decimal Format (rcDecimal) | native select | A/D review | SearchableSelect | 51 |
| recurring-expenses-purchases.js | Character Encoding (rcEncoding) | native select | A/D review | SearchableSelect | 53 |
| recurring-expenses-purchases.js | ${rcEsc(h)} ((unnamed)) | native select | A/D review | SearchableSelect | 53 |
| recurring-invoices-module.js | (unnamed) ((unnamed)) | native select | A/D review | SearchableSelect | 30 |
| recurring-invoices-module.js | Profile Name * Order Number Repeat Every * (repeat_preset) | native select | A/D review | SearchableSelect | 31 |
| recurring-invoices-module.js | s.map(v=>` ${v} `).join('')} ${x.repeat_preset==='Custom'?` Repeat interval Frequency unit (frequency_unit) | native select | A/B review | SearchableSelect | 31 |
| recurring-invoices-module.js | ASSUMED: this option was requested but is not shown in the source recording. Payment Terms (payment_term_id) | native select | A/B review | SearchableSelect | 31 |
| recurring-invoices-module.js | nt Terms Select Payment Terms ${riTerms.map(t=>` ${riEsc(t.name)} `).join('')} Salesperson (salesperson_id) | native select | A/B review | SearchableSelect | 31 |
| recurring-invoices-module.js | Discount % ${riMoney(discount)} ${String(x.tax_type\|\|'tds').toUpperCase()} (tax_id) | native select | A/B review | SearchableSelect | 31 |
| recurring-invoices-module.js | ').toUpperCase()} Select a Tax ${taxes.map(t=>` ${riEsc(t.name)} · ${t.rate}% `).join('')} (tax_type) | native select | A/B review | SearchableSelect | 31 |
| recurring-invoices-module.js | Character Encoding (riEncoding) | native select | A/D review | SearchableSelect | 51 |
| recurring-invoices-module.js | ${riEsc(h\|\|`Column ${i+1}`)} ((unnamed)) | native select | A/D review | SearchableSelect | 51 |
| retainer-invoices-module.js | Location (location_id) | native select | A/B review | SearchableSelect | 25 |
| retainer-invoices-module.js | Reference# Retainer Invoice Date * Project Name (project_name) | native select | A/B review | SearchableSelect | 25 |
| retainer-invoices-module.js | Choose Template (retTemplateChoice) | native select | A/D review | SearchableSelect | 36 |
| retainer-invoices-module.js | Default View (retDefaultView) | native select | A/D review | SearchableSelect | 37 |
| retainer-invoices-module.js | Invoice (retApplyInvoice) | native select | A/B review | SearchableSelect | 40 |
| retainer-invoices-module.js | Character Encoding (retEncoding) | native select | A/D review | SearchableSelect | 50 |
| retainer-invoices-module.js | ${retEsc(h\|\|`Column ${i+1}`)} ((unnamed)) | native select | A/D review | SearchableSelect | 50 |
| sales-orders-module.js | Name* ★ Mark as Favorite Define the criteria (if any) ${v.criteria.map((c,i)=>` ((unnamed)) | native select | A/D review | SearchableSelect | 26 |
| sales-orders-module.js | (unnamed) ((unnamed)) | native select | A/D review | SearchableSelect | 26 |
| sales-orders-module.js | Location (location_id) | native select | A/B review | SearchableSelect | 33 |
| sales-orders-module.js | Sales Order Date * Expected Shipment Date Payment Terms (payment_term_id) | native select | A/B review | SearchableSelect | 33 |
| sales-orders-module.js | Delivery Method x.id===Number(current.delivery_method_id))?.name\|\|'')}"> (soMethods) | datalist | C | LookupCombobox / CreatableCombobox | 33 |
| sales-orders-module.js | Salesperson (salesperson_id) | native select | A/B review | SearchableSelect | 33 |
| sales-orders-module.js | Warehouse Location (warehouse_location_id) | native select | A/B review | SearchableSelect | 33 |
| sales-orders-module.js | Warehouse Location ${soLocationOptions(warehouse)} Selection Type (selection_type) | native select | A/B review | SearchableSelect | 33 |
| sales-orders-module.js | Shipping Charges ₹ 0.00 TDS TCS (tax_id) | native select | A/B review | SearchableSelect | 33 |
| sales-orders-module.js | (unnamed) ((unnamed)) | native select | A/D review | SearchableSelect | 35 |
| sales-orders-module.js | Tax Name* Rate (%)* ${tcs?' Nature of Collection ':' Applicable Income Tax Act (act) | native select | A/B review | SearchableSelect | 47 |
| sales.js | Display name * Company name Email Phone GSTIN Place of supply * (state) | native select | A/B review | SearchableSelect | 42 |
| sales.js | erala Karnataka Maharashtra Delhi Telangana `; else if(type==='payment')fields=` Invoice * (invoiceId) | native select | A/B review | SearchableSelect | 43 |
| sales.js | Invoice * ${invoiceOptions()} Amount received * Payment date * Payment mode (mode) | native select | A/B review | SearchableSelect | 43 |
| sales.js | Card Reference # `; else if(type==='sales-return'\|\|type==='credit-note')fields=` Invoice * (invoiceId) | native select | A/B review | SearchableSelect | 44 |
| sales.js | invoiceOptions()} ${type==='sales-return'?` Quantity returned * `:` Credit amount * Reason (reason) | native select | A/B review | SearchableSelect | 44 |
| sales.js |  amount * Reason Sales return Discount Damaged Other `} Date * `; else fields=` Customer * (customerId) | native select | A/B review | SearchableSelect | 45 |
| sales.js | lds=` Customer * ${customerOptions()} Date * ${type==='invoice'?` Convert from Sales Order (orderId) | native select | A/B review | SearchableSelect | 45 |
| sales.js | les Order No linked order ${orderOptions()} `:''}${type==='delivery-challan'?` Sales Order (orderId) | native select | A/D review | SearchableSelect | 45 |
| sales.js | '}${type==='delivery-challan'?` Sales Order No linked order ${orderOptions()} `:''} Item * (itemId) | native select | A/B review | SearchableSelect | 45 |
| sales.js | ${orderOptions()} `:''} Item * ${itemOptions()} Quantity * ${type==='sales-order'?` Status (status) | native select | A/B review | SearchableSelect | 45 |
| shipments-module.js | Customer Name (shp-customer) | native select | A/B review | SearchableSelect | 18 |
| shipments-module.js | Name Select Customer ${customers.map(c=>` ${e(c.display_name)} `).join('')} Sales Order# * (shp-order) | native select | A/B review | SearchableSelect | 18 |
| shipments-module.js | rs.map(c=>` ${e(c.display_name)} `).join('')} Sales Order# * Select Sales Order Package# * (package_id) | native select | A/D review | SearchableSelect | 18 |
| shipments-module.js | Ship Date * Carrier * (shp-carrier-list) | datalist | B/C review | LookupCombobox / CreatableCombobox | 18 |
| shipments-module.js | Prefix Next Number Number Mode (shp-mode) | native select | A/D review | SearchableSelect | 19 |
| shipments-module.js | Status (shp-status) | native select | A/B review | SearchableSelect | 22 |
| vendor-credits-video.js | Name * ☆ Mark as Favorite Define the criteria (if any) ${b.criteria.map((c,i)=>` ${i+1} ((unnamed)) | native select | A/D review | SearchableSelect | 10 |
| vendor-credits-video.js | iteria (if any) ${b.criteria.map((c,i)=>` ${i+1} ${fields.map(([k,n])=>` ${n} `).join('')} ((unnamed)) | native select | A/D review | SearchableSelect | 10 |
| vendor-credits-video.js | (unnamed) ((unnamed)) | native select | A/D review | SearchableSelect | 10 |
| vendor-credits-video.js | Vendor Name * (vendor_id) | native select | A/B review | SearchableSelect | 15 |
| vendor-credits-video.js | Vendor Credit# Credit Date * Reference# Reason (vcReason) | native select | A/B review | SearchableSelect | 15 |
| vendor-credits-video.js | aged goods','Overpayment','Price difference','Other'].map(v=>` ${v} `).join('')} Account * (vcAccount) | native select | A/B review | SearchableSelect | 15 |
| vendor-credits-video.js | (unnamed) ((unnamed)) | native select | A/D review | SearchableSelect | 16 |
| vendors-module.js | ed?' * ':''} `} function vmSelect(label,name,options,c={},valueKey=name){return ` ${label} (${name}) | native select | A/D review | SearchableSelect | 22 |
| vendors-module.js | (unnamed) ((unnamed)) | native select | A/D review | SearchableSelect | 24 |
| vendors-module.js | Display Name * (vmNames) | datalist | C | LookupCombobox / CreatableCombobox | 26 |
| vendors-module.js | Accounts Payable (payable_account_id) | native select | A/B review | SearchableSelect | 26 |
| vendors-module.js | Opening Balance INR ₹ Payment Terms (payment_term_id) | native select | A/B review | SearchableSelect | 26 |
| vendors-module.js | vmTemplateStatus (vmTemplateStatus) | native select | A/B review | SearchableSelect | 39 |
| vendors-module.js | Template Name * Paper Size ((unnamed)) | native select | A/D review | SearchableSelect | 41 |
| vendors-module.js | Template Name * Paper Size A4 A5 Letter Orientation ((unnamed)) | native select | A/D review | SearchableSelect | 41 |
| vendors-module.js | 'top','bottom','left','right'].map(k=>` Margin ${k} `).join('')} Include payment stub Font ((unnamed)) | native select | A/D review | SearchableSelect | 41 |

## Running page control inventory

| Page | Control label | Current control | Classification | Shared target |
| --- | --- | --- | --- | --- |
| home | View items
→ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| home | ＋  Create an item | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| home | Configure dashboard → | a | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| home | View all items → | a | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| home | View inventory → | a | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| items | Active Items
⌄ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| items | ••• | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| items | ＋ New | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| items | Search by name or SKU | input | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| items | ☷ Columns | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| items | ＋ New item | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| items | Reset column width | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| shipments | All Shipments ⌄ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| shipments | ＋ New | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| shipments | ⌄ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| shipments | ••• | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| shipments | Type: All　⌄ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| shipments | ＋ New Shipment | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| packages | ↻ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| packages | ••• More Actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| packages | ＋ New Package | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| packages | Search packages | input | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| packages | More Packages actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| packages | More Shipped Packages actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| packages | More Delivered Packages actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| customers | All Customers
⌄ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| customers | More actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| customers | ＋ New | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| customers | Search customers | input | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| customers | ☷ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| customers | ＋ New Customer | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| customers | Reset Column Width | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| quotes | All Quotes ⌄ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| quotes | ••• | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| quotes | ＋ New | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| quotes | CREATE NEW QUOTE | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| quotes | Import Quotes | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| retainer-invoices | All Retainer Invoices ⌄ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| retainer-invoices | Search Retainer Invoices | input | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| retainer-invoices | ＋ New | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| retainer-invoices | ••• | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| retainer-invoices | CREATE NEW RETAINER INVOICE | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| retainer-invoices | Import Retainer Invoices | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| sales-orders | All Sales Orders⌄ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| sales-orders | More actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| sales-orders | ＋ New | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| sales-orders | Search Sales Orders | input | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| sales-orders | Choose columns | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| sales-orders | ＋ New Sales Order | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| invoices | Unpaid Invoices⌄ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| invoices | More actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| invoices | ＋ New ⌄ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| invoices | Search invoices | input | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| invoices | Choose columns | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| invoices | ＋ New Invoice | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| invoices | Reset Column Width | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| recurring-invoices | All Recurring Invoices ⌄ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| recurring-invoices | ＋ New | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| recurring-invoices | ••• | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| recurring-invoices | Search recurring invoices | input | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| recurring-invoices | CREATE NEW RECURRING INVOICE | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| recurring-invoices | Import Recurring Invoices | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| delivery-challans | ••• | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| delivery-challans | ＋  New delivery challan | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| delivery-challans | Search delivery challans | input | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| delivery-challans | ↻ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| delivery-challans | ＋  Create delivery challan | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| delivery-challans | 1 | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| payments | All Received Payments
⌄ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| payments | ＋ New | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| payments | More actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| payments | Search payments | input | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| payments | GO TO UNPAID INVOICES | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| payments | Import Payments | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| credit-notes | All Credit Notes ⌄ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| credit-notes | ＋ New | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| credit-notes | ••• | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| credit-notes | Search Credit Notes | input | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| credit-notes | CREATE CREDIT NOTE | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| credit-notes | Import Credit Notes | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| vendors | Active Vendors
⌄ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| vendors | More actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| vendors | ＋ New | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| vendors | Search vendors | input | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| vendors | ☷ Columns | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| vendors | ↻ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| vendors | ＋ New Vendor | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| vendors | Reset Column Width | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| expenses | Receipts Inbox | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| expenses | All Expenses⌄ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| expenses | ＋ New | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| expenses | ••• | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| expenses | Search in Expenses | input | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| expenses | ☷ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| expenses | ↻ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| expenses | ＋ Record Expense | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| expenses | Reset Column Width | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| recurring-expenses | Active Profiles⌄ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| recurring-expenses | ＋ New | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| recurring-expenses | More actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| recurring-expenses | Search Recurring Expenses | input | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| recurring-expenses | ☷ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| recurring-expenses | ↻ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| recurring-expenses | NEW RECURRING EXPENSE | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| recurring-expenses | Import Recurring Expenses | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| purchase-orders | ＋ New | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| purchase-orders | ••• | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| purchase-orders | Search Purchase Orders | input | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| purchase-orders | ☷ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| purchase-orders | ↻ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| purchase-orders | ＋ New Purchase Order | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| purchase-receives | ••• | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| purchase-receives | ＋  New purchase receive | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| purchase-receives | Search purchase receives | input | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| purchase-receives | ↻ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| purchase-receives | ＋  Create purchase receive | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| purchase-receives | 1 | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| bills | All Bills⌄ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| bills | ▦ Bills Summary | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| bills | Hide Summary | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| bills | ••• More Actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| bills | ＋ New Bill | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| bills | Search bills | input | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| bills | ☷ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| bills | ↻ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| recurring-bills | All Recurring Bills⌃ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| recurring-bills | ＋ New | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| recurring-bills | ••• More Actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| recurring-bills | Search recurring bills | input | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| recurring-bills | ↻ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| recurring-bills | CREATE RECURRING BILL | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| recurring-bills | Import Recurring Bills | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| payments-made | All Payments⌄ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| payments-made | ＋ New | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| payments-made | ••• | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| payments-made | Search payments | input | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| payments-made | ☷ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| payments-made | ＋ New Payment | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| vendor-credits | All Vendor Credits⌄ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| vendor-credits | ＋ New | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| vendor-credits | ••• | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| vendor-credits | Search Vendor Credits | input | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| vendor-credits | ☷ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| vendor-credits | CREATE VENDOR CREDITS | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| vendor-credits | Import Vendor Credits | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| banking | Browse Transactions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| banking | ＋ Add Bank Account | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| banking | Banking Overview | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| banking | Bank Accounts | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| banking | Bank Statements | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| banking | Transaction Rules | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| banking | All Accounts　⌄ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| banking | View Bank Statements | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| banking | HDFC BANK | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| journal | ＋ New Journal | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| journal | ••• More Actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| journal | Journal | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| journal | Chart of Accounts | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| journal | All Journals　⌄ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| journal | Search journals | input | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | All Accounts　⌄ | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | ••• More Actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | ＋ New Account | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Journal | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Chart of Accounts | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | ⌕ Search accounts | input | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Accounts Receivable | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Account actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Bank | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Account actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Cash | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Account actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Petty Cash | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Account actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Cost of Goods Sold | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Account actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Job Costing | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Account actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Opening Balance Adjustment | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Account actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Advertising And Marketing | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Account actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Automobile Expense | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Account actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Bad Debt | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Account actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Bank Fees and Charges | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Account actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Consultant Expense | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Account actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Contract Assets | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Account actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Credit Card Charges | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Account actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Depreciation And Amortisation | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Account actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Telephone Expense | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Account actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Transportation Expense | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Account actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Travel Expense | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Account actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Uncategorized | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Account actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Furniture and Equipment | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Account actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Discount | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Account actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | General Income | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Account actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Interest Income | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Account actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Late Fee Income | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Account actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Other Charges | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Account actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Sales | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Account actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Shipping Charge | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Account actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Finished Goods | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Account actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Inventory Asset | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Account actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Work In Progress | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Account actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | GST Payable | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |
| chart-accounts | Account actions | button | runtime review | SearchableSelect / LookupCombobox / CreatableCombobox / InputGroup |

Native controls hidden inside a shared wrapper still preserve the existing form contract. They count as migrated only after keyboard, selection, validation, save/reload, viewport and clipping checks pass for that page.

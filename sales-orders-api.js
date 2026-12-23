const { databasePath } = require('./database-path');
const { storageDirectory } = require('./storage-path');
const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const fileDir = storageDirectory('sales-order-attachments');
fs.mkdirSync(fileDir, { recursive: true });
const db = new DatabaseSync(databasePath());
db.exec('PRAGMA foreign_keys=ON');
db.exec(fs.readFileSync(path.join(__dirname, 'migrations', '005_sales_orders.sql'), 'utf8'));
function ensureColumn(table, name, definition) {
  if (!db.prepare(`PRAGMA table_info(${table})`).all().some(column => column.name === name)) db.exec(`ALTER TABLE ${table} ADD COLUMN ${name} ${definition}`);
}
for (const [name, definition] of [['income_tax_act', 'TEXT'], ['start_date', 'TEXT'], ['end_date', 'TEXT'], ['is_higher_rate', 'INTEGER NOT NULL DEFAULT 0']]) ensureColumn('tds_taxes', name, definition);

const send = (res, status, data, headers = {}) => { res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', ...headers }); res.end(JSON.stringify(data)); };
const body = req => new Promise((resolve, reject) => { let raw = ''; req.on('data', chunk => raw += chunk); req.on('end', () => { try { resolve(raw ? JSON.parse(raw) : {}); } catch (error) { reject(error); } }); req.on('error', reject); });
const log = (id, action, details = '') => db.prepare('INSERT INTO sales_order_history(sales_order_id,action,details) VALUES(?,?,?)').run(id, action, details);
function full(order) {
  if (!order) return order;
  order.customer = db.prepare('SELECT * FROM customers WHERE id=?').get(order.customer_id);
  order.customer.billing_address = db.prepare("SELECT * FROM customer_addresses WHERE customer_id=? AND address_type='billing'").get(order.customer_id) || {};
  order.customer.shipping_address = db.prepare("SELECT * FROM customer_addresses WHERE customer_id=? AND address_type='shipping'").get(order.customer_id) || {};
  order.location = db.prepare('SELECT * FROM locations WHERE id=?').get(order.location_id);
  order.warehouse_location = order.warehouse_location_id ? db.prepare('SELECT * FROM locations WHERE id=?').get(order.warehouse_location_id) : null;
  order.payment_term = order.payment_term_id ? db.prepare('SELECT * FROM payment_terms WHERE id=?').get(order.payment_term_id) : null;
  order.delivery_method = order.delivery_method_id ? db.prepare('SELECT * FROM delivery_methods WHERE id=?').get(order.delivery_method_id) : null;
  order.salesperson = order.salesperson_id ? db.prepare('SELECT * FROM salespersons WHERE id=?').get(order.salesperson_id) : null;
  order.items = db.prepare('SELECT oi.*,i.name AS item_name,i.track_inventory,i.stock_on_hand FROM sales_order_items oi LEFT JOIN items i ON i.id=oi.item_id WHERE oi.sales_order_id=? ORDER BY oi.sort_order,oi.id').all(order.id);
  order.attachments = db.prepare('SELECT id,file_name,file_size FROM sales_order_attachments WHERE sales_order_id=? ORDER BY id').all(order.id).map(file => ({ ...file, url: `/api/sales-orders/${order.id}/attachments/${file.id}` }));
  order.history = db.prepare('SELECT action,changed_at,details FROM sales_order_history WHERE sales_order_id=? ORDER BY id DESC').all(order.id);
  order.comments = db.prepare('SELECT id,body,created_by,created_at FROM sales_order_comments WHERE sales_order_id=? ORDER BY id DESC').all(order.id);
  return order;
}
const allowedStatuses = new Set(['draft','pending_approval','approved','confirmed','overdue','partially_invoiced','invoiced','closed','void','customer_viewed']);
function makeNumber(input) {
  const series = db.prepare("SELECT * FROM number_series WHERE module='sales_orders'").get();
  if (series.mode === 'manual') {
    const number = String(input.sales_order_number || '').trim();
    if (!number) throw Object.assign(new Error('Enter a Sales Order number.'), { status: 400 });
    return number;
  }
  const number = `${series.prefix}${String(series.next_number).padStart(5, '0')}`;
  db.prepare("UPDATE number_series SET next_number=next_number+1 WHERE module='sales_orders'").run();
  return number;
}
function storeLines(orderId, lines, status) {
  db.prepare('DELETE FROM sales_order_items WHERE sales_order_id=?').run(orderId);
  const insert = db.prepare(`INSERT INTO sales_order_items(sales_order_id,sort_order,row_type,item_id,header_text,description,hsn_sac,quantity,unit,rate,tax_id,tax_rate,amount,committed_quantity) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)`);
  for (const [index, line] of lines.entries()) {
    if (line.row_type === 'header') { insert.run(orderId,index,'header',null,line.header_text || '', '', '',0,'',0,null,0,0,0); continue; }
    const quantity = Number(line.quantity), rate = Number(line.rate);
    if (!Number.isFinite(quantity) || quantity < 0 || !Number.isFinite(rate) || rate < 0) throw Object.assign(new Error(`Row ${index + 1}: quantity and rate must be zero or greater.`), { status: 400 });
    const itemId = Number(line.item_id) || null;
    if (!itemId && !String(line.description || '').trim()) throw Object.assign(new Error('Enter a valid item name or description.'), { status: 400 });
    const item = itemId ? db.prepare('SELECT unit,hsn_sac_code,track_inventory FROM items WHERE id=?').get(itemId) : null;
    if (itemId && !item) throw Object.assign(new Error(`Row ${index + 1}: item not found.`), { status: 400 });
    const amount = quantity * rate;
    const committed = status === 'confirmed' && item?.track_inventory ? quantity : 0;
    insert.run(orderId,index,'item',itemId,null,String(line.description || ''),String(line.hsn_sac || item?.hsn_sac_code || ''),quantity,String(line.unit || item?.unit || ''),rate,Number(line.tax_id) || null,Math.max(0,Number(line.tax_rate) || 0),amount,committed);
  }
}
const orderFields = ['reference_number','customer_id','location_id','source_of_supply','place_of_supply','sales_order_date','expected_shipment_date','payment_term_id','delivery_method_id','salesperson_id','quote_id','status','order_status','invoice_status','shipment_status','warehouse_location_id','selection_type','discount_percent','discount_amount','shipping_charges','tax_type','tax_id','tds_tcs_amount','cgst_amount','sgst_amount','igst_amount','round_off_label','round_off_amount','total','customer_notes','terms_and_conditions','pdf_template'];
function saveOrder(orderId, input, creating) {
  const errors = [];
  if (!Number(input.customer_id)) errors.push('Select a customer.');
  if (!String(input.sales_order_date || '').trim()) errors.push('Select a Sales Order Date.');
  if (input.expected_shipment_date && input.sales_order_date && input.expected_shipment_date < input.sales_order_date) errors.push('Expected Shipment Date cannot be before the Sales Order Date.');
  if (!Array.isArray(input.items) || !input.items.some(row => row.row_type !== 'header' && (Number(row.item_id) || String(row.description || '').trim()))) errors.push('Add at least one valid item row.');
  if (errors.length) throw Object.assign(new Error(errors.join('\n')), { status: 400, errors });
  const quoteId = Number(input.quote_id) || null;
  if (quoteId) {
    const quote = db.prepare('SELECT status,customer_id FROM quotes WHERE id=?').get(quoteId);
    if (!quote) throw Object.assign(new Error('Source Quote was not found.'), { status: 404 });
    if (Number(quote.customer_id) !== Number(input.customer_id)) throw Object.assign(new Error('The source Quote belongs to a different customer.'), { status: 400 });
    const currentQuoteId = orderId ? Number(db.prepare('SELECT quote_id FROM sales_orders WHERE id=?').get(orderId)?.quote_id || 0) : 0;
    if (quote.status !== 'accepted' && !(currentQuoteId === quoteId && quote.status === 'converted')) throw Object.assign(new Error('Accept the Quote before converting it to a Sales Order.'), { status: 409 });
    const existing = db.prepare('SELECT id FROM sales_orders WHERE quote_id=? AND id!=COALESCE(?,0)').get(quoteId, orderId || 0);
    if (existing) throw Object.assign(new Error('This Quote is already linked to a Sales Order.'), { status: 409 });
  }
  const methodName=String(input.delivery_method_name||'').trim();
  if(methodName&&!Number(input.delivery_method_id)){db.prepare('INSERT OR IGNORE INTO delivery_methods(name) VALUES(?)').run(methodName);input.delivery_method_id=db.prepare('SELECT id FROM delivery_methods WHERE name=? COLLATE NOCASE').get(methodName)?.id||null;}
  const status = allowedStatuses.has(input.status) ? input.status : 'draft';
  const lineSubtotal = (input.items || []).reduce((sum,row) => sum + (row.row_type === 'header' ? 0 : Math.max(0,Number(row.quantity)||0) * Math.max(0,Number(row.rate)||0)),0);
  const discount = Math.max(0,Number(input.discount_amount)||0);
  const shipping = Number(input.shipping_charges)||0;
  const gst = (Number(input.cgst_amount)||0)+(Number(input.sgst_amount)||0)+(Number(input.igst_amount)||0);
  const taxValue = Number(input.tds_tcs_amount)||0;
  const roundOff = Number(input.round_off_amount)||0;
  const total = Math.max(0,lineSubtotal-discount+shipping+gst+(input.tax_type==='tcs'?taxValue:-taxValue)+roundOff);
  const values = {
    ...input,
    sales_order_number: creating ? makeNumber(input) : String(input.sales_order_number || '').trim(),
    source_of_supply: String(input.source_of_supply || 'Tamil Nadu'),
    place_of_supply: String(input.place_of_supply || ''),
    status,
    sub_total: lineSubtotal,
    discount_percent: Number(input.discount_percent)||0,
    discount_amount: discount,
    shipping_charges: shipping,
    tax_type: input.tax_type === 'tcs' ? 'tcs' : 'tds',
    tds_tcs_amount: Math.max(0,taxValue),
    cgst_amount: Number(input.cgst_amount)||0,
    sgst_amount: Number(input.sgst_amount)||0,
    igst_amount: Number(input.igst_amount)||0,
    round_off_label: String(input.round_off_label || 'ROUND OFF'),
    round_off_amount: roundOff,
    total,
    total_quantity: (input.items || []).reduce((sum,row)=>sum+(row.row_type==='header'?0:Number(row.quantity)||0),0),
  };
  if (creating) {
    const columns = ['sales_order_number',...orderFields,'sub_total','total_quantity'];
    const result = db.prepare(`INSERT INTO sales_orders(${columns.join(',')}) VALUES(${columns.map(()=>'?').join(',')})`).run(...columns.map(key => ['customer_id','location_id','payment_term_id','delivery_method_id','salesperson_id','quote_id','warehouse_location_id','tax_id'].includes(key) ? (Number(values[key])||null) : values[key] ?? ''));
    orderId = Number(result.lastInsertRowid);
    log(orderId,'Created',`Created ${values.sales_order_number}`);
  } else {
    const columns = orderFields.filter(key=>key!=='sales_order_number');
    db.prepare(`UPDATE sales_orders SET ${columns.map(key=>`${key}=?`).join(',')},sub_total=?,total_quantity=?,updated_at=CURRENT_TIMESTAMP WHERE id=?`).run(...columns.map(key=>['customer_id','location_id','payment_term_id','delivery_method_id','salesperson_id','quote_id','warehouse_location_id','tax_id'].includes(key)?(Number(values[key])||null):values[key]??''),lineSubtotal,values.total_quantity,orderId);
    log(orderId,'Updated',`Updated ${values.sales_order_number}`);
  }
  storeLines(orderId,input.items || [],status);
  if (values.quote_id) db.prepare("UPDATE quotes SET status='converted',updated_at=CURRENT_TIMESTAMP WHERE id=?").run(Number(values.quote_id));
  return full(db.prepare('SELECT * FROM sales_orders WHERE id=?').get(orderId));
}

async function handleSalesOrdersApi(req,res) {
  try {
    const url = new URL(req.url,'http://localhost');
    const parts = url.pathname.split('/').filter(Boolean);
    const method = req.method;
    const resource = parts[1];
    if (resource === 'sales-order-settings') {
      if (method === 'GET') return send(res,200,db.prepare("SELECT * FROM number_series WHERE module='sales_orders'").get());
      if (method === 'PUT') { const x=await body(req); db.prepare("UPDATE number_series SET prefix=?,next_number=?,mode=? WHERE module='sales_orders'").run(String(x.prefix||'SO-'),Math.max(1,Number(x.next_number)||1),x.mode==='manual'?'manual':'auto'); return send(res,200,db.prepare("SELECT * FROM number_series WHERE module='sales_orders'").get()); }
    }
    if (resource === 'sales-order-taxes') {
      const kind=url.searchParams.get('kind')==='tcs'?'tcs':'tds',table=kind==='tcs'?'tcs_taxes':'tds_taxes';
      if(method==='GET')return send(res,200,db.prepare(`SELECT * FROM ${table} ORDER BY name`).all());
      if(method==='POST'){const x=await body(req);if(!String(x.name||'').trim()||x.rate===''||!Number.isFinite(Number(x.rate))||Number(x.rate)<0||(kind==='tds'&&!String(x.section||'').trim()))return send(res,400,{error:'Tax name, valid rate and section are required.'});let result;if(kind==='tcs')result=db.prepare('INSERT INTO tcs_taxes(name,rate,nature_of_collection) VALUES(?,?,?)').run(x.name.trim(),Number(x.rate),x.nature_of_collection||'');else result=db.prepare('INSERT INTO tds_taxes(name,rate,section,is_system,income_tax_act,is_higher_rate,start_date,end_date) VALUES(?,?,?,0,?,?,?,?)').run(x.name.trim(),Number(x.rate),x.section||'',x.income_tax_act||'',x.is_higher_rate?1:0,x.start_date||null,x.end_date||null);return send(res,201,db.prepare(`SELECT * FROM ${table} WHERE id=?`).get(Number(result.lastInsertRowid)));}
    }
    if (resource === 'locations') {
      if (method === 'GET') return send(res,200,db.prepare('SELECT * FROM locations ORDER BY is_default DESC,name').all());
      if (method === 'POST') { const x=await body(req); if(!String(x.name||'').trim()) return send(res,400,{error:'Location name is required'}); const r=db.prepare('INSERT INTO locations(name,state,is_default) VALUES(?,?,0)').run(x.name.trim(),x.state||'Tamil Nadu'); return send(res,201,db.prepare('SELECT * FROM locations WHERE id=?').get(Number(r.lastInsertRowid))); }
    }
    if (resource === 'delivery-methods') {
      if (method === 'GET') return send(res,200,db.prepare('SELECT * FROM delivery_methods ORDER BY name').all());
      if (method === 'POST') { const x=await body(req); if(!String(x.name||'').trim()) return send(res,400,{error:'Delivery method is required'}); const r=db.prepare('INSERT INTO delivery_methods(name) VALUES(?)').run(x.name.trim()); return send(res,201,db.prepare('SELECT * FROM delivery_methods WHERE id=?').get(Number(r.lastInsertRowid))); }
    }
    if (resource === 'sales-order-views') {
      if (method === 'GET') return send(res,200,db.prepare("SELECT * FROM custom_views WHERE module='sales_orders' ORDER BY is_favorite DESC,name COLLATE NOCASE").all().map(x=>({...x,criteria:JSON.parse(x.criteria_json),columns:JSON.parse(x.columns_json)})));
      if (method === 'POST') { const x=await body(req); if(!String(x.name||'').trim()) return send(res,400,{error:'View name is required'}); const result=db.prepare("INSERT INTO custom_views(module,name,is_favorite,criteria_json,columns_json,visibility) VALUES('sales_orders',?,?,?,?,?)").run(x.name.trim(),x.is_favorite?1:0,JSON.stringify(x.criteria||[]),JSON.stringify(x.columns||[]),['only_me','selected','everyone'].includes(x.visibility)?x.visibility:'only_me'); return send(res,201,db.prepare('SELECT * FROM custom_views WHERE id=?').get(Number(result.lastInsertRowid))); }
      if (parts[2] && method === 'PUT') { const x=await body(req); db.prepare("UPDATE custom_views SET name=?,is_favorite=?,criteria_json=?,columns_json=?,visibility=? WHERE id=? AND module='sales_orders'").run(String(x.name||'').trim(),x.is_favorite?1:0,JSON.stringify(x.criteria||[]),JSON.stringify(x.columns||[]),['only_me','selected','everyone'].includes(x.visibility)?x.visibility:'only_me',Number(parts[2])); return send(res,200,db.prepare('SELECT * FROM custom_views WHERE id=?').get(Number(parts[2]))); }
      if (parts[2] && method === 'DELETE') { db.prepare("DELETE FROM custom_views WHERE id=? AND module='sales_orders'").run(Number(parts[2])); return send(res,200,{ok:true}); }
    }
    if (resource === 'sales-orders' && parts[2] && parts[3] === 'attachments') {
      const orderId=Number(parts[2]);
      if (method==='POST' && parts.length===4) { const x=await body(req),bytes=Buffer.from(String(x.data||'').replace(/^data:[^;]+;base64,/,''),'base64'); if(!bytes.length)return send(res,400,{error:'Choose a file.'}); if(bytes.length>5*1024*1024)return send(res,413,{error:'Files must be 5 MB or smaller.'}); if(db.prepare('SELECT COUNT(*) AS n FROM sales_order_attachments WHERE sales_order_id=?').get(orderId).n>=10)return send(res,400,{error:'A Sales Order can have up to 10 files.'}); const fileName=path.basename(String(x.file_name||'attachment')),stored=`${orderId}-${Date.now()}-${Math.random().toString(36).slice(2)}${path.extname(fileName)}`; fs.writeFileSync(path.join(fileDir,stored),bytes); const result=db.prepare('INSERT INTO sales_order_attachments(sales_order_id,file_name,file_path,file_size) VALUES(?,?,?,?)').run(orderId,fileName,stored,bytes.length); log(orderId,'Attachment added',fileName); return send(res,201,{id:Number(result.lastInsertRowid),file_name:fileName,file_size:bytes.length,url:`/api/sales-orders/${orderId}/attachments/${result.lastInsertRowid}`}); }
      if (method==='GET' && parts[4]) { const file=db.prepare('SELECT * FROM sales_order_attachments WHERE id=? AND sales_order_id=?').get(Number(parts[4]),orderId); if(!file)return send(res,404,{error:'Attachment not found'}); const filepath=path.join(fileDir,file.file_path); if(!fs.existsSync(filepath))return send(res,404,{error:'Attachment file is missing'}); res.writeHead(200,{'Content-Type':'application/octet-stream','Content-Disposition':`attachment; filename="${path.basename(file.file_name)}"`}); return fs.createReadStream(filepath).pipe(res); }
      if (method==='DELETE' && parts[4]) { const file=db.prepare('SELECT * FROM sales_order_attachments WHERE id=? AND sales_order_id=?').get(Number(parts[4]),orderId); if(file){db.prepare('DELETE FROM sales_order_attachments WHERE id=?').run(file.id);try{fs.unlinkSync(path.join(fileDir,file.file_path))}catch{}log(orderId,'Attachment removed',file.file_name)} return send(res,200,{ok:true}); }
    }
    if (resource === 'sales-orders' && parts[2] && parts[3] === 'comments') {
      const orderId=Number(parts[2]); if(method==='POST'){const x=await body(req);if(!String(x.body||'').trim())return send(res,400,{error:'Comment cannot be empty.'});db.prepare('INSERT INTO sales_order_comments(sales_order_id,body) VALUES(?,?)').run(orderId,x.body.trim());log(orderId,'Comment added');return send(res,201,db.prepare('SELECT * FROM sales_order_comments WHERE id=last_insert_rowid()').get())}
    }
    if (resource === 'sales-orders' && !parts[2]) {
      if (method==='GET') { const q=url.searchParams.get('q')||'',status=url.searchParams.get('status')||''; const rows=db.prepare(`SELECT so.*,c.display_name AS customer_name,c.company_name,c.currency,so.total AS invoiced_amount,so.shipment_status AS shipped,l.name AS location_name,dm.name AS delivery_method_name,pt.name AS payment_term_name,sp.name AS salesperson_name,(SELECT COUNT(*) FROM sales_order_attachments a WHERE a.sales_order_id=so.id) AS attachment_count FROM sales_orders so JOIN customers c ON c.id=so.customer_id JOIN locations l ON l.id=so.location_id LEFT JOIN delivery_methods dm ON dm.id=so.delivery_method_id LEFT JOIN payment_terms pt ON pt.id=so.payment_term_id LEFT JOIN salespersons sp ON sp.id=so.salesperson_id WHERE (?='' OR so.status=?) AND (?='' OR so.sales_order_number LIKE ? OR so.reference_number LIKE ? OR c.display_name LIKE ?) ORDER BY so.created_at DESC,so.id DESC`).all(status,status,q,`%${q}%`,`%${q}%`,`%${q}%`); return send(res,200,rows); }
      if (method==='POST') { const x=await body(req); db.exec('BEGIN IMMEDIATE'); try{const saved=saveOrder(null,x,true);db.exec('COMMIT');return send(res,201,saved)}catch(error){db.exec('ROLLBACK');throw error} }
    }
    if (resource === 'sales-orders' && parts[2]) {
      const id=Number(parts[2]),old=db.prepare('SELECT * FROM sales_orders WHERE id=?').get(id); if(!old)return send(res,404,{error:'Sales Order not found.'});
      if (method==='GET') return send(res,200,full(old));
      if (method==='PUT') { const x=await body(req); db.exec('BEGIN IMMEDIATE'); try{x.sales_order_number=old.sales_order_number;const saved=saveOrder(id,x,false);db.exec('COMMIT');return send(res,200,saved)}catch(error){db.exec('ROLLBACK');throw error} }
      if (method==='PATCH') { const x=await body(req); if(x.action==='delete'){if(!['draft','void'].includes(old.status))return send(res,409,{error:'Only Draft or Void Sales Orders can be deleted.'});db.prepare('DELETE FROM sales_orders WHERE id=?').run(id);return send(res,200,{ok:true})} if(x.action==='status'){if(!allowedStatuses.has(x.status))return send(res,400,{error:'Invalid Sales Order status.'});const transitions={draft:['confirmed','pending_approval'],pending_approval:['approved','void'],approved:['confirmed','void'],confirmed:['closed','void'],partially_invoiced:['closed'],invoiced:['closed'],overdue:[],closed:[],void:[],customer_viewed:['confirmed']};if(!transitions[old.status]?.includes(x.status))return send(res,409,{error:`Cannot change Sales Order status from ${old.status} to ${x.status}.`});if(x.status==='void'){const billed=db.prepare("SELECT COUNT(*) n FROM invoices WHERE sales_order_id=? AND status NOT IN ('draft','void')").get(id).n;const shipped=db.prepare("SELECT COUNT(*) n FROM inventory_packages WHERE sales_order_id=? AND status IN ('Shipped','Delivered')").get(id).n;if(billed||shipped)return send(res,409,{error:'A Sales Order with invoiced or shipped quantities cannot be voided.'})}db.exec('BEGIN IMMEDIATE');try{db.prepare('UPDATE sales_orders SET status=?,order_status=?,updated_at=CURRENT_TIMESTAMP WHERE id=?').run(x.status,x.status==='void'?'Void':x.status==='confirmed'?'Confirmed':x.status==='closed'?'Closed':'Open',id);db.prepare("UPDATE sales_order_items SET committed_quantity=CASE WHEN ?='confirmed' AND item_id IN (SELECT id FROM items WHERE track_inventory=1) THEN quantity ELSE 0 END WHERE sales_order_id=?").run(x.status,id);log(id,`Marked ${x.status}`);db.exec('COMMIT');return send(res,200,full(db.prepare('SELECT * FROM sales_orders WHERE id=?').get(id)))}catch(error){db.exec('ROLLBACK');throw error}} if(x.action==='clone'){const copy=full(old);delete copy.id;copy.sales_order_number='';copy.status='draft';copy.quote_id=null;const result=saveOrder(null,{...copy,items:copy.items},true);return send(res,201,result)} }
    }
    return send(res,405,{error:'Method not allowed.'});
  } catch(error) {
    if (/UNIQUE constraint failed: sales_orders.sales_order_number/i.test(error.message)) return send(res,409,{error:'That Sales Order number already exists.'});
    if (/UNIQUE constraint failed: locations.name|UNIQUE constraint failed: delivery_methods.name/i.test(error.message)) return send(res,409,{error:'That name already exists.'});
    if (/UNIQUE constraint failed: custom_views.module, custom_views.name/i.test(error.message)) return send(res,409,{error:'A view with that name already exists.'});
    if (/UNIQUE constraint failed: tds_taxes.name|UNIQUE constraint failed: tcs_taxes.name/i.test(error.message)) return send(res,409,{error:'A tax with that name already exists.'});
    if (error instanceof SyntaxError) return send(res,400,{error:'Invalid JSON.'});
    if(error.errors)return send(res,error.status||400,{errors:error.errors});
    console.error(error); return send(res,error.status||500,{error:error.message||'Sales Orders database request failed.'});
  }
}
module.exports = { handleSalesOrdersApi };

const { databasePath } = require('./database-path');
const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const db = new DatabaseSync(databasePath());
db.exec('PRAGMA foreign_keys=ON');
db.exec(fs.readFileSync(path.join(__dirname, 'migrations', '035_inventory_packages.sql'), 'utf8'));
if (!db.prepare('PRAGMA table_info(inventory_packages)').all().some(x => x.name === 'tracking_url')) db.exec("ALTER TABLE inventory_packages ADD COLUMN tracking_url TEXT NOT NULL DEFAULT ''");
const send = (res, status, data) => { res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' }); res.end(JSON.stringify(data)); };
const body = req => new Promise((resolve, reject) => { let raw=''; req.on('data', c => raw += c); req.on('end', () => { try { resolve(raw ? JSON.parse(raw) : {}); } catch (e) { reject(e); } }); req.on('error', reject); });
const summarySql = `SELECT p.*,c.display_name AS customer_name,so.sales_order_number,
  COALESCE((SELECT SUM(pi.quantity) FROM inventory_package_items pi WHERE pi.package_id=p.id),0) AS total_quantity
  FROM inventory_packages p JOIN customers c ON c.id=p.customer_id JOIN sales_orders so ON so.id=p.sales_order_id`;
function makeShipmentNumber(){const series=db.prepare("SELECT * FROM number_series WHERE module='inventory_shipments'").get();if(!series)return '';const value=`${series.prefix}${String(series.next_number).padStart(4,'0')}`;if(series.mode==='auto')db.prepare("UPDATE number_series SET next_number=next_number+1 WHERE module='inventory_shipments'").run();return value}
function full(id) {
  const row = db.prepare(`${summarySql} WHERE p.id=?`).get(id);
  if (row) {
    row.items = db.prepare('SELECT * FROM inventory_package_items WHERE package_id=? ORDER BY sort_order,id').all(id);
    row.customer_address = db.prepare("SELECT street1,street2,city,state,pin_code,country FROM customer_addresses WHERE customer_id=? AND address_type='shipping'").get(row.customer_id) || {};
    row.customer_address = Object.values(row.customer_address).filter(Boolean).join(', ');
    row.shipment_history = db.prepare('SELECT status,notes,changed_at FROM inventory_package_shipment_history WHERE package_id=? ORDER BY id DESC').all(id);
  }
  return row;
}
function validateOrder(customerId, orderId, lines, excludePackageId=0) {
  const order = db.prepare('SELECT id,customer_id,status FROM sales_orders WHERE id=?').get(orderId);
  if (!order || order.customer_id !== customerId) throw Object.assign(new Error('Select a Sales Order for this customer.'), { status: 400 });
  if (order.status !== 'confirmed' && order.status !== 'partially_invoiced' && order.status !== 'invoiced') throw Object.assign(new Error('Packages can only be created from a Confirmed Sales Order.'), { status: 409 });
  if (!Array.isArray(lines) || !lines.length) throw Object.assign(new Error('Add at least one item to this package.'), { status: 400 });
  const existing = db.prepare(`SELECT pi.sales_order_item_id,SUM(pi.quantity) AS quantity FROM inventory_package_items pi
    JOIN inventory_packages p ON p.id=pi.package_id WHERE p.sales_order_id=? AND p.id!=COALESCE(?,0)
    GROUP BY pi.sales_order_item_id`).all(orderId, excludePackageId);
  const packed = new Map(existing.map(x => [x.sales_order_item_id, Number(x.quantity)]));
  const source = new Map(db.prepare('SELECT id,quantity FROM sales_order_items WHERE sales_order_id=? AND row_type=\'item\'').all(orderId).map(x => [x.id, Number(x.quantity)]));
  const requested=new Map();for (const line of lines) {const lineId=Number(line.sales_order_item_id),qty=Number(line.quantity);if(!source.has(lineId)||!Number.isFinite(qty)||qty<=0)throw Object.assign(new Error('Package quantities must be positive and match a Sales Order line.'),{status:400});requested.set(lineId,(requested.get(lineId)||0)+qty)}
  for(const [lineId,qty] of requested){if(qty>source.get(lineId)-(packed.get(lineId)||0)+1e-9)throw Object.assign(new Error('Package quantities cannot exceed the remaining Sales Order quantity.'),{status:400});const line=db.prepare('SELECT item_id FROM sales_order_items WHERE id=?').get(lineId);const item=line?.item_id?db.prepare('SELECT track_inventory,stock_on_hand FROM items WHERE id=?').get(line.item_id):null;if(item?.track_inventory&&qty>Number(item.stock_on_hand)+1e-9)throw Object.assign(new Error('Not enough stock is available at this location to pack that quantity.'),{status:409})}
}
function insertLines(packageId, orderId, lines) {
  const insert=db.prepare('INSERT INTO inventory_package_items(package_id,sales_order_item_id,sort_order,description,hsn_sac,quantity,unit) VALUES(?,?,?,?,?,?,?)');
  for(const [index,line] of lines.entries()) {
    const source=db.prepare('SELECT description,hsn_sac,unit FROM sales_order_items WHERE id=? AND sales_order_id=?').get(Number(line.sales_order_item_id),orderId);
    insert.run(packageId,Number(line.sales_order_item_id),index,String(line.description||source.description||''),String(line.hsn_sac||source.hsn_sac||''),Number(line.quantity),String(line.unit||source.unit||''));
  }
}
async function handleInventoryPackagesApi(req,res) {
  try {
    const url=new URL(req.url,'http://localhost'), parts=url.pathname.split('/').filter(Boolean), method=req.method;
    if(parts.length===2&&method==='GET') {
      let rows=db.prepare(`${summarySql} ORDER BY p.package_date DESC,p.id DESC`).all();
      const q=(url.searchParams.get('q')||'').toLowerCase(); if(q)rows=rows.filter(x=>`${x.package_number} ${x.customer_name} ${x.sales_order_number} ${x.carrier} ${x.tracking_number}`.toLowerCase().includes(q));
      return send(res,200,rows);
    }
    if(parts.length===2&&method==='POST') {
      const x=await body(req), customerId=Number(x.customer_id), orderId=Number(x.sales_order_id), lines=x.items;
      if(!customerId)throw Object.assign(new Error('Select a customer.'),{status:400});
      if(!/^\d{4}-\d{2}-\d{2}$/.test(String(x.package_date||'')))throw Object.assign(new Error('Select a valid Package Date.'),{status:400});
      validateOrder(customerId,orderId,lines);
      const series=db.prepare("SELECT * FROM number_series WHERE module='inventory_packages'").get();
      const number=String(x.package_number||`${series.prefix}${String(series.next_number).padStart(5,'0')}`).trim();
      db.exec('BEGIN IMMEDIATE');let packageId;
      try {
        const r=db.prepare(`INSERT INTO inventory_packages(package_number,customer_id,sales_order_id,package_date,status,package_type,length,width,height,dimension_unit,weight,weight_unit,notes)
          VALUES(?,?,?,?, 'Not Shipped',?,?,?,?,?,?,?,?)`).run(number,customerId,orderId,x.package_date,String(x.package_type||''),Math.max(0,Number(x.length)||0),Math.max(0,Number(x.width)||0),Math.max(0,Number(x.height)||0),String(x.dimension_unit||'cm'),Math.max(0,Number(x.weight)||0),String(x.weight_unit||'kg'),String(x.notes||''));
        packageId=Number(r.lastInsertRowid);insertLines(packageId,orderId,lines);
        if(series.mode==='auto')db.prepare("UPDATE number_series SET next_number=next_number+1 WHERE module='inventory_packages'").run();
        db.exec('COMMIT');
      } catch(error) { db.exec('ROLLBACK'); throw error; }
      return send(res,201,full(packageId));
    }
    const id=Number(parts[2]);
    if(!id)return send(res,404,{error:'Package not found.'});
    const current=full(id);if(!current)return send(res,404,{error:'Package not found.'});
    if(parts.length===3&&method==='GET')return send(res,200,current);
    if(parts.length===3&&method==='PUT') {
      if(current.status!=='Not Shipped'||current.shipment_order_number)throw Object.assign(new Error('Only packages that have not been shipped can be edited.'),{status:409});
      const x=await body(req);validateOrder(current.customer_id,current.sales_order_id,x.items,id);
      db.exec('BEGIN IMMEDIATE');
      try {
        db.prepare(`UPDATE inventory_packages SET package_date=?,package_type=?,length=?,width=?,height=?,dimension_unit=?,weight=?,weight_unit=?,notes=?,updated_at=CURRENT_TIMESTAMP WHERE id=?`).run(x.package_date,String(x.package_type||''),Math.max(0,Number(x.length)||0),Math.max(0,Number(x.width)||0),Math.max(0,Number(x.height)||0),String(x.dimension_unit||'cm'),Math.max(0,Number(x.weight)||0),String(x.weight_unit||'kg'),String(x.notes||''),id);
        db.prepare('DELETE FROM inventory_package_items WHERE package_id=?').run(id);insertLines(id,current.sales_order_id,x.items);
        db.exec('COMMIT');
      } catch(error) { db.exec('ROLLBACK'); throw error; }
      return send(res,200,full(id));
    }
    if(parts.length===4&&parts[3]==='ship'&&method==='POST') {
      if(current.status!=='Not Shipped'||current.shipment_order_number)throw Object.assign(new Error('This Package already has a shipment.'),{status:409});
      const x=await body(req);if(!String(x.carrier||'').trim())throw Object.assign(new Error('Enter a carrier.'),{status:400});
      const shipmentStatus=String(x.shipment_status||'Shipped'),isDelivered=shipmentStatus==='Delivered';
      if(!['Shipped','In Transit','Out For Delivery','Failed Delivery Attempt','Customs Clearance','Ready For Pickup','Delayed','Delivered','Delivered to PO','White Glove Delivery','Delivered from Pick Up Point'].includes(shipmentStatus))throw Object.assign(new Error('Choose a valid shipment status.'),{status:400});
      const shipmentNumber=current.shipment_order_number||makeShipmentNumber(),deliveredAt=isDelivered?`${String(x.shipment_date||current.package_date)}T${String(x.shipment_time||'09:00')}:00`:'';
      db.prepare(`UPDATE inventory_packages SET status=?,shipment_order_number=?,carrier=?,carrier_type='Manual',tracking_number=?,tracking_url=?,shipment_date=?,shipping_charges=?,shipment_status=?,shipment_notes=?,delivered_at=?,updated_at=CURRENT_TIMESTAMP WHERE id=?`).run(isDelivered?'Delivered':'Shipped',shipmentNumber,String(x.carrier),String(x.tracking_number||''),String(x.tracking_url||''),String(x.shipment_date||current.package_date),Math.max(0,Number(x.shipping_charges)||0),shipmentStatus,String(x.shipment_notes||''),deliveredAt,id);
      db.prepare('INSERT INTO inventory_package_shipment_history(package_id,status,notes,changed_at) VALUES(?,?,?,?)').run(id,shipmentStatus,String(x.shipment_notes||''),`${String(x.shipment_date||current.package_date)}T${String(x.shipment_time||'09:00')}:00`);
      return send(res,200,full(id));
    }
    if(parts.length===4&&parts[3]==='shipment-status'&&method==='PATCH') {
      if(current.status!=='Shipped'&&current.status!=='Delivered')throw Object.assign(new Error('Only shipped packages can change delivery status.'),{status:409});
      const x=await body(req), value=String(x.status||'');
      const delivered=value==='Delivered'||value==='Delivered to PO'||value==='White Glove Delivery'||value==='Delivered from Pick Up Point';
      const notes=String(x.notes||current.shipment_notes),changedAt=String(x.date||new Date().toISOString().slice(0,10))+`T${String(x.time||'09:00')}:00`;
      const shipmentNumber=current.shipment_order_number||makeShipmentNumber();
      db.prepare('UPDATE inventory_packages SET status=?,shipment_order_number=?,shipment_status=?,shipment_notes=?,delivered_at=?,updated_at=CURRENT_TIMESTAMP WHERE id=?').run(delivered?'Delivered':'Shipped',shipmentNumber,value,notes,delivered?changedAt:'',id);
      db.prepare('INSERT INTO inventory_package_shipment_history(package_id,status,notes,changed_at) VALUES(?,?,?,?)').run(id,value,notes,changedAt);
      return send(res,200,full(id));
    }
    if(parts.length===4&&parts[3]==='delete'&&method==='POST') { if(current.status!=='Not Shipped'||current.shipment_order_number)throw Object.assign(new Error('Only packages that have not been shipped can be deleted.'),{status:409});db.prepare('DELETE FROM inventory_packages WHERE id=?').run(id);return send(res,200,{ok:true}); }
    return send(res,405,{error:'Method not allowed.'});
  } catch(error) {
    if(error.code==='SQLITE_CONSTRAINT_UNIQUE')return send(res,409,{error:'That Package number already exists.'});
    console.error(error);return send(res,error.status||500,{error:error.status?error.message:'Package database request failed.'});
  }
}
module.exports={handleInventoryPackagesApi};

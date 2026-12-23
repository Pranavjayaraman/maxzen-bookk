const base=process.env.WORKFLOW_BASE_URL||'http://127.0.0.1:5001';
async function req(path,method='GET',body){const response=await fetch(base+path,{method,headers:{'content-type':'application/json'},...(body?{body:JSON.stringify(body)}:{})});return{status:response.status,data:await response.json()}}
function check(condition,message){if(!condition)throw Error(message)}
(async()=>{
 const tag=Date.now();
 const customer=await req('/api/customers','POST',{display_name:`[TEST] S1 customer ${tag}`,place_of_supply:'Tamil Nadu'});
 check(customer.status===201,`customer: ${JSON.stringify(customer)}`);
 const accounts=await req('/api/accounts');
 const inventoryAccount=accounts.data.find(a=>/inventory/i.test(a.name)&&/asset/i.test(a.type))||accounts.data.find(a=>/asset/i.test(a.type));
 check(inventoryAccount,`no inventory asset account: ${JSON.stringify(accounts.data)}`);
 const item=await req('/api/items','POST',{name:`[TEST] S1 item ${tag}`,selling_price:100,cost_price:50,track_inventory:true,inventory_account_id:inventoryAccount.id,opening_stock:10,gst_rate:0});
 check(item.status===201,`item: ${JSON.stringify(item)}`);
 const itemId=item.data.id, customerId=customer.data.id;
 const locations=await req('/api/locations');const locationId=locations.data.find(x=>x.is_default)?.id||locations.data[0]?.id;check(locationId,'no location available');
 async function readItem(){return (await req(`/api/items/${itemId}`)).data}
 async function verifyStock(expected,stage){const actual=Number((await readItem()).stock_on_hand);check(actual===expected,`${stage}: stock ${actual}, expected ${expected}`)}
 await verifyStock(10,'opening');
 let quote=await req('/api/quotes','POST',{customer_id:customerId,quote_date:'2026-12-22',expiry_date:'2027-01-22',status:'draft',items:[{item_id:itemId,description:item.data.name,quantity:4,rate:100,gst_rate:0}]});
 check(quote.status===201,`quote create ${JSON.stringify(quote)}`);check(quote.data.status==='draft','quote did not start draft');await verifyStock(10,'quote draft');
 let status=await req(`/api/quotes/${quote.data.id}`,'PATCH',{action:'status',status:'sent'});check(status.status===200&&status.data.status==='sent','quote send failed');await verifyStock(10,'quote sent');
 status=await req(`/api/quotes/${quote.data.id}`,'PATCH',{action:'status',status:'accepted'});check(status.status===200&&status.data.status==='accepted','quote accept failed');await verifyStock(10,'quote accepted');
 let draftOrder=await req('/api/sales-orders','POST',{customer_id:customerId,location_id:locationId,quote_id:quote.data.id,sales_order_date:'2026-12-22',status:'draft',items:[{item_id:itemId,description:item.data.name,quantity:4,rate:100,tax_rate:0}]});
 check(draftOrder.status===201,`quote to order ${JSON.stringify(draftOrder)}`);check(draftOrder.data.status==='draft','order not draft');check(draftOrder.data.quote_id===quote.data.id,'order source quote not linked');check((await req(`/api/quotes/${quote.data.id}`)).data.status==='converted','quote did not become converted');await verifyStock(10,'Sales Order draft');
 const duplicate=await req('/api/sales-orders','POST',{customer_id:customerId,location_id:locationId,quote_id:quote.data.id,sales_order_date:'2026-12-22',items:[{item_id:itemId,quantity:4,rate:100}]});check(duplicate.status===409,'duplicate quote-to-order was accepted');
 status=await req(`/api/sales-orders/${draftOrder.data.id}`,'PATCH',{action:'status',status:'confirmed'});check(status.status===200&&status.data.status==='confirmed','Sales Order confirmation failed');check(Number(status.data.items[0].committed_quantity)===4,'confirmed order did not commit 4 units');await verifyStock(10,'Sales Order confirmed');
 const inv=await req('/api/invoices','POST',{customer_id:customerId,sales_order_id:draftOrder.data.id,invoice_date:'2026-12-22',status:'draft',items:[{item_id:itemId,description:item.data.name,quantity:4,rate:100,tax_rate:0}]});check(inv.status===201,`invoice from order ${JSON.stringify(inv)}`);check(inv.data.status==='draft','invoice did not start draft');await verifyStock(10,'invoice draft');
 status=await req(`/api/invoices/${inv.data.id}`,'PATCH',{action:'status',status:'sent'});check(status.status===200&&status.data.status==='sent','invoice send failed');check(Number(status.data.balance_due)===400,'sent invoice balance incorrect');await verifyStock(6,'invoice sent');
 const part=await req('/api/payments-received','POST',{customer_id:customerId,payment_date:'2026-12-22',payment_mode:'Bank Transfer',deposit_to:'Bank',amount:150,allocations:[{invoice_id:inv.data.id,amount:150}]});check(part.status===201,`partial payment ${JSON.stringify(part)}`);let current=(await req(`/api/invoices/${inv.data.id}`)).data;check(current.status==='partially_paid'&&Number(current.balance_due)===250,'partial payment status/balance incorrect');await verifyStock(6,'partial payment');
 const full=await req('/api/payments-received','POST',{customer_id:customerId,payment_date:'2026-12-22',payment_mode:'Bank Transfer',deposit_to:'Bank',amount:250,allocations:[{invoice_id:inv.data.id,amount:250}]});check(full.status===201,`final payment ${JSON.stringify(full)}`);current=(await req(`/api/invoices/${inv.data.id}`)).data;check(current.status==='paid'&&Number(current.balance_due)===0,'final payment status/balance incorrect');await verifyStock(6,'paid invoice');
 console.log('PASS S1 Quote → Send → Accept → Sales Order → Confirm → Invoice → Send → partial payment → full payment; stock/status/balance asserted after every step');
})().catch(error=>{console.error(error);process.exitCode=1});


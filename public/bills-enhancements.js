/* Bill controls that build on the base Bill screen without changing other modules. */
const bmOriginalDrawForm=bmDrawForm;
const bmOriginalDrawDetail=bmDrawDetail;
const bmOriginalDrawPayment=bmDrawPayment;

function bmOutside(event){
  if(event.target.closest('.bill-menu-wrap,.bill-actions,.bill-menu'))return;
  if(bmOpenMenu){bmOpenMenu='';if(page==='bills'&&bmMode==='list')bmDrawList()}
}

function bmDrawCalendar(){
  bmMode='calendar';
  const year=bmCalendarDate.getFullYear(),month=bmCalendarDate.getMonth(),first=new Date(year,month,1),offset=(first.getDay()+6)%7,days=new Date(year,month+1,0).getDate(),today=new Date().toISOString().slice(0,10),byDay=new Map();
  for(const bill of bmRows){const date=String(bill.bill_date||'').slice(0,10);if(!date.startsWith(`${year}-${String(month+1).padStart(2,'0')}-`))continue;const day=Number(date.slice(8,10));if(!byDay.has(day))byDay.set(day,[]);byDay.get(day).push(bill)}
  const cells=Array.from({length:offset},()=>'<div class="bill-day bill-day-empty"></div>');
  for(let day=1;day<=days;day++){const date=`${year}-${String(month+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`,bills=byDay.get(day)||[];cells.push(`<div class="bill-day ${date===today?'today':''}"><span>${day}</span>${bills.map(b=>`<button class="bill-calendar-entry" data-bm-open="${b.id}">${bmEsc(b.bill_number)} · ${bmEsc(b.vendor?.display_name||'')}</button>`).join('')}</div>`)}
  document.getElementById('main').innerHTML=`<div class="bill-app"><div class="bill-head"><div><button class="button secondary" data-bm-calendar-list>← List View</button><h1 style="display:inline-block;margin-left:14px">Bills Summary</h1></div><div class="bill-actions"><button class="button secondary" data-bm-month="prev">‹</button><b>${bmCalendarDate.toLocaleDateString('en-US',{month:'long',year:'numeric'})}</b><button class="button secondary" data-bm-month="next">›</button><button class="button primary" data-bm-new>＋ New Bill</button></div></div><div class="bill-calendar"><div class="bill-month-grid">${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d=>`<div class="bill-day bill-weekday">${d}</div>`).join('')}${cells.join('')}</div></div></div>`;
  document.querySelector('[data-bm-calendar-list]').onclick=()=>{bmMode='list';bmDrawList()};
  document.querySelector('[data-bm-month="prev"]').onclick=()=>{bmCalendarDate=new Date(year,month-1,1);bmDrawCalendar()};
  document.querySelector('[data-bm-month="next"]').onclick=()=>{bmCalendarDate=new Date(year,month+1,1);bmDrawCalendar()};
  document.querySelector('[data-bm-new]').onclick=()=>bmNew();
  document.querySelectorAll('[data-bm-open]').forEach(button=>button.onclick=()=>bmOpen(Number(button.dataset.bmOpen)));
}

function bmEnhanceSelect(select){
  if(!select||select.dataset.bmSearchReady)return;
  const picker=document.createElement('div');picker.className='bill-picker';
  const trigger=document.createElement('button');trigger.type='button';trigger.className='bill-picker-trigger';trigger.setAttribute('aria-haspopup','listbox');trigger.setAttribute('aria-expanded','false');
  const menu=document.createElement('div');menu.className='bill-picker-menu';menu.hidden=true;
  const search=document.createElement('input');search.type='search';search.className='bill-picker-search';search.placeholder=select.matches('[name="vendor_id"]')?'Search vendors':select.matches('[data-bm-item]')?'Search items':select.matches('[data-bm-account]')?'Search accounts':select.matches('[data-bm-customer]')?'Search customers':'Search accounts';search.setAttribute('aria-label',search.placeholder);
  const options=document.createElement('div');options.className='bill-picker-options';options.setAttribute('role','listbox');menu.append(search,options);
  const empty=document.createElement('div');empty.className='bill-picker-empty';empty.textContent='NO RESULTS FOUND';empty.hidden=true;menu.append(empty);
  const placeholder=select.querySelector(':scope > option[value=""]')?.textContent||`Select ${search.placeholder.replace(/^Search /,'').replace(/s$/,'')}`;
  const sync=()=>{trigger.textContent=(select.selectedOptions[0]?.textContent||placeholder)+'⌄';trigger.classList.toggle('is-placeholder',!select.value);for(const b of options.querySelectorAll('[data-value]'))b.setAttribute('aria-selected',String(b.dataset.value===select.value))};
  const addOption=(option,groupName='')=>{const row=document.createElement('button');row.type='button';row.className='bill-picker-option';row.setAttribute('role','option');row.dataset.value=option.value;row.dataset.search=(groupName+' '+option.textContent).toLocaleLowerCase();row.textContent=option.textContent.trim();const tick=document.createElement('span');tick.className='bill-picker-tick';tick.textContent='✓';row.append(tick);row.onclick=()=>{select.value=option.value;select.dispatchEvent(new Event('change',{bubbles:true}));sync();close()};options.append(row)};
  for(const child of select.children){if(child.tagName==='OPTGROUP'){const heading=document.createElement('div');heading.className='bill-picker-group';heading.setAttribute('role','group');heading.textContent=child.label;options.append(heading);for(const option of child.children)addOption(option,child.label)}else if(child.tagName==='OPTION')addOption(child)}
  const filter=()=>{const q=search.value.trim().toLocaleLowerCase();let count=0;for(const option of options.querySelectorAll('.bill-picker-option')){option.hidden=!!q&&!option.dataset.search.includes(q);if(!option.hidden)count++}for(const heading of options.querySelectorAll('.bill-picker-group')){let sibling=heading.nextElementSibling,visible=false;while(sibling&&!sibling.classList.contains('bill-picker-group')){if(sibling.classList.contains('bill-picker-option')&&!sibling.hidden)visible=true;sibling=sibling.nextElementSibling}heading.hidden=!!q&&!visible}empty.hidden=count!==0};
  const close=()=>{menu.hidden=true;trigger.setAttribute('aria-expanded','false');window.removeEventListener('scroll',close,true);window.removeEventListener('resize',close);picker.append(menu);menu.style.cssText=''};
  menu._bmClose=close;
  trigger.onclick=()=>{const open=menu.hidden;document.querySelectorAll('.bill-picker-menu:not([hidden])').forEach(x=>x._bmClose?.());menu.hidden=!open;trigger.setAttribute('aria-expanded',String(open));if(open){const rect=trigger.getBoundingClientRect();menu.style.position='fixed';menu.style.left=`${Math.max(8,Math.min(rect.left,innerWidth-280))}px`;menu.style.top=`${Math.max(8,Math.min(rect.bottom+4,innerHeight-310))}px`;menu.style.width=`${Math.max(rect.width,240)}px`;menu.style.zIndex='150';document.body.append(menu);window.addEventListener('scroll',close,true);window.addEventListener('resize',close);search.value='';filter();search.focus()}};
  search.oninput=filter;search.onkeydown=e=>{if(e.key==='Escape'){close();trigger.focus()}if(e.key==='ArrowDown'){e.preventDefault();options.querySelector('.bill-picker-option:not([hidden])')?.focus()}};
  menu.onkeydown=e=>{if(e.key==='Escape'){close();trigger.focus()}};
  select.addEventListener('change',sync);select.dataset.bmSearchReady='true';select.classList.add('bill-picker-native');select.parentElement.insertBefore(picker,select);picker.append(trigger,menu,select);sync();
}

function bmEnhanceSelects(root=document){
  root.querySelectorAll('[data-bm-option-search]').forEach(input=>input.remove());
  root.querySelectorAll('.bill-form-page select[name="vendor_id"],.bill-form-page select[data-bm-item],.bill-form-page select[data-bm-account],.bill-form-page select[data-bm-customer],#bmPaymentForm select[name="paid_through"],#bmPaymentForm select[name="paid_through_account"]').forEach(bmEnhanceSelect);
}

if(!document.documentElement.dataset.bmPickerOutside){
  document.documentElement.dataset.bmPickerOutside='true';
  document.addEventListener('click',e=>{if(e.target.closest('.bill-picker')||e.target.closest('.bill-picker-menu'))return;document.querySelectorAll('.bill-picker-menu:not([hidden])').forEach(menu=>menu._bmClose?.())});
}

function bmBulkItems(){
  const items=bmBoot.items||[],cover=document.createElement('div');
  cover.className='bill-modal-cover';
  cover.innerHTML=`<section class="bill-modal bill-bulk-modal" role="dialog" aria-modal="true"><button class="bill-form-close" data-close aria-label="Close">×</button><h3>Add Items in Bulk</h3><input class="bill-search" data-search placeholder="Search items by name or SKU"><div class="bill-bulk-options">${items.map(item=>`<label data-item-row="${item.id}"><input type="checkbox" value="${item.id}"><span>${bmEsc(item.name)}<small>${bmEsc(item.sku||'')}</small></span></label>`).join('')||'<p>No items available.</p>'}</div><div class="bill-modal-actions"><button class="button secondary" data-close>Cancel</button><button class="button primary" data-apply>Add Selected Items</button></div></section>`;
  document.body.append(cover);
  cover.querySelectorAll('[data-close]').forEach(button=>button.onclick=()=>cover.remove());
  cover.querySelector('[data-search]').oninput=e=>{const q=e.target.value.toLocaleLowerCase();cover.querySelectorAll('[data-item-row]').forEach(row=>row.hidden=!row.textContent.toLocaleLowerCase().includes(q))};
  cover.querySelector('[data-apply]').onclick=()=>{
    const ids=[...cover.querySelectorAll('input[type="checkbox"]:checked')].map(input=>Number(input.value));
    if(!ids.length)return bmToast('Select at least one item.');
    const tbody=document.getElementById('bmLines');
    for(const id of ids){const item=items.find(row=>row.id===id);if(!item)continue;const line={item_id:id,quantity:1,rate:Number(item.cost_price)||0,tax_rate:Number(item.gst_rate)||0,description:item.purchase_description||'',hsn_sac:item.hsn_sac_code||'',account_id:null};bmLines.push(line);tbody.insertAdjacentHTML('beforeend',bmLineHtml(line,bmLines.length-1));const row=tbody.lastElementChild;const itemSelect=row.querySelector('[data-bm-item]');itemSelect.value=String(id);itemSelect.dispatchEvent(new Event('change',{bubbles:true}));row.querySelector('[data-bm-remove]').onclick=e=>{e.currentTarget.closest('tr').remove();bmCalc()};}
    bmEnhanceSelects(document);cover.remove();bmCalc();bmDirty=true;
  };
  cover.querySelector('[data-search]').focus();
}

bmDrawForm=function(){
  bmOriginalDrawForm();
  bmEnhanceSelects(document);
  const form=document.querySelector('.bill-form-page');
  const bulk=form?.querySelector('[data-bm-bulk]');if(bulk)bulk.onclick=bmBulkItems;
  if(form&&!form.dataset.bmObserve){
    form.dataset.bmObserve='true';
    new MutationObserver(records=>records.forEach(record=>record.addedNodes.forEach(node=>{if(node.nodeType===1)bmEnhanceSelects(node)}))).observe(form,{childList:true,subtree:true});
  }
};

bmDrawPayment=function(x){bmOriginalDrawPayment(x);bmEnhanceSelects(document)};

bmDrawDetail=function(){
  bmOriginalDrawDetail();
  const host=document.querySelector('.bill-document');
  if(!host||!bmSelected)return;
  if(typeof ptPrintDocument==='function'){
    host.innerHTML='<div class="bill-template-loading">Loading selected PDF template…</div>';
    ptPrintDocument('bill',bmSelected,true).then(root=>{host.replaceChildren(root)}).catch(error=>{host.textContent=`PDF preview unavailable: ${error.message}`});
  }
};

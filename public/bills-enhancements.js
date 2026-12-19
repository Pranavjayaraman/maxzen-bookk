/* Bill controls that build on the base Bill screen without changing other modules. */
const bmOriginalDrawForm=bmDrawForm;
const bmOriginalDrawDetail=bmDrawDetail;
const bmOriginalDrawPayment=bmDrawPayment;

function bmEnhanceSelect(select){
  if(!select||select.dataset.bmSearchReady)return;
  const input=document.createElement('input');
  input.type='search';
  input.className='bill-option-search';
  input.placeholder=select.matches('[name="vendor_id"]')?'Search vendors':select.matches('[data-bm-item]')?'Search items':select.matches('[data-bm-account]')?'Search accounts':select.matches('[data-bm-customer]')?'Search customers':'Search accounts';
  input.setAttribute('aria-label',input.placeholder);
  select.parentElement.insertBefore(input,select);
  select.dataset.bmSearchReady='true';
  input.addEventListener('input',()=>{
    const query=input.value.trim().toLocaleLowerCase();
    for(const group of select.querySelectorAll('optgroup')){
      let shown=0;
      for(const option of group.querySelectorAll('option')){option.hidden=!!query&&!option.textContent.toLocaleLowerCase().includes(query);if(!option.hidden)shown++}
      group.hidden=shown===0;
    }
    for(const option of select.querySelectorAll(':scope > option'))option.hidden=!!query&&!option.textContent.toLocaleLowerCase().includes(query);
  });
  input.addEventListener('keydown',e=>{if(e.key==='Escape'){input.value='';input.dispatchEvent(new Event('input'))}});
}

function bmEnhanceSelects(root=document){
  root.querySelectorAll('.bill-form-page select[name="vendor_id"],.bill-form-page select[data-bm-item],.bill-form-page select[data-bm-account],.bill-form-page select[data-bm-customer],#bmPaymentForm select[name="paid_through"],#bmPaymentForm select[name="paid_through_account"]').forEach(bmEnhanceSelect);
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
    for(const id of ids){const item=items.find(row=>row.id===id);if(!item)continue;const line={item_id:id,quantity:1,rate:Number(item.cost_price)||0,tax_rate:Number(item.gst_rate)||0,description:item.purchase_description||'',hsn_sac:item.hsn_sac_code||'',account_id:null};bmLines.push(line);tbody.insertAdjacentHTML('beforeend',bmLineHtml(line,bmLines.length-1));const row=tbody.lastElementChild;row.querySelector('[data-bm-item]').value=String(id);row.querySelector('[data-bm-remove]').onclick=e=>{e.currentTarget.closest('tr').remove();bmCalc()};}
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

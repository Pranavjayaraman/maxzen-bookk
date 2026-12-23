/* Shared input controls. Native selects remain as the form-value backing store. */
(function () {
  const enhanced = new WeakMap();
  let serial = 0;

  function labelFor(select) {
    const label = select.labels?.[0] || select.closest('label');
    return (select.getAttribute('aria-label') || label?.textContent || select.name || 'Choose an option').replace(/\s+/g, ' ').trim();
  }

  function enhanceSelect(select) {
    if (!(select instanceof HTMLSelectElement) || select.multiple || enhanced.has(select) || select.closest('[data-combo-internal]')) return;
    const wrapper = document.createElement('span');
    wrapper.className = 'shared-select';
    wrapper.dataset.sharedControl = 'SearchableSelect';
    wrapper.dataset.comboInternal = '';
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'shared-select-input';
    input.autocomplete = 'off';
    input.spellcheck = false;
    input.setAttribute('role', 'combobox');
    input.setAttribute('aria-autocomplete', 'list');
    input.setAttribute('aria-expanded', 'false');
    input.setAttribute('aria-label', labelFor(select));
    input.id = `shared-select-${++serial}`;
    const clear = document.createElement('button');
    clear.type = 'button'; clear.className = 'shared-select-clear'; clear.textContent = '×';
    clear.setAttribute('aria-label', `Clear ${labelFor(select)}`);
    const listId = `${input.id}-listbox`;
    input.setAttribute('aria-controls', listId);
    select.parentNode.insertBefore(wrapper, select);
    wrapper.append(input, clear, select);
    select.hidden = true;
    const menu = document.createElement('div');
    menu.className = 'shared-select-menu';
    menu.id = listId;
    menu.dataset.owner = input.id;
    menu.setAttribute('role', 'listbox');
    menu.hidden = true;
    const live = document.createElement('span');
    live.className = 'shared-select-live'; live.setAttribute('aria-live', 'polite');
    wrapper.append(live);
    document.body.append(menu);
    const state = { wrapper, input, clear, menu, live, items: [], active: -1, open: false, query: '', required: select.required };
    enhanced.set(select, state);

    function optionRows() {
      return [...select.options].map((option, index) => ({ value: option.value, label: option.textContent.trim(), group: option.parentElement instanceof HTMLOptGroupElement ? option.parentElement.label : '', disabled: option.disabled || option.parentElement?.disabled, selected: option.selected, index })).filter(x => x.value !== '' || x.label);
    }
    function sync() {
      input.disabled = select.disabled;
      input.required = state.required;
      select.required = false;
      input.readOnly = select.hasAttribute('readonly');
      input.classList.toggle('is-invalid', select.getAttribute('aria-invalid') === 'true');
      const current = select.selectedOptions?.[0];
      if (!state.open) input.value = current && current.value ? current.textContent.trim() : '';
      input.placeholder = select.dataset.comboPlaceholder || (select.options[0]?.value === '' ? select.options[0].textContent.trim() : 'Select or search');
      clear.hidden = !select.value || state.required || select.disabled;
      clear.disabled = select.disabled;
      if (state.open) renderOptions();
    }
    function position() {
      if (!state.open) return;
      const rect = input.getBoundingClientRect(), isCell = !!select.closest('td,th');
      const width = Math.max(rect.width, isCell ? 320 : rect.width);
      menu.style.width = `${Math.min(width, innerWidth - 16)}px`;
      menu.style.left = `${Math.max(8, Math.min(rect.left, innerWidth - Math.min(width, innerWidth - 16) - 8))}px`;
      const below = innerHeight - rect.bottom - 8, above = rect.top - 8;
      const maxHeight = Math.min(280, Math.max(100, Math.max(below, above)));
      const flip = below < Math.min(180, state.items.length * 38) && above > below;
      menu.style.maxHeight = `${maxHeight}px`;
      menu.style.top = flip ? `${Math.max(8, rect.top - Math.min(menu.offsetHeight || maxHeight, maxHeight) - 4)}px` : `${rect.bottom + 4}px`;
    }
    function renderOptions() {
      const q = state.query.trim().toLocaleLowerCase();
      const rows = optionRows().filter(x => !q || x.label.toLocaleLowerCase().includes(q) || x.value.toLocaleLowerCase().includes(q) || x.group.toLocaleLowerCase().includes(q));
      state.items = rows.slice(0, 200);
      state.active = state.items.findIndex(x => x.selected && !x.disabled);
      if (state.active < 0) state.active = state.items.findIndex(x => !x.disabled);
      menu.replaceChildren();
      if (!rows.length) {
        const empty = document.createElement('div'); empty.className = 'shared-select-empty'; empty.textContent = 'No match'; menu.append(empty);
      } else {
        for (const [visibleIndex, row] of state.items.entries()) {
          const button = document.createElement('button');
          button.type = 'button'; button.className = 'shared-select-option'; button.setAttribute('role', 'option');
          button.setAttribute('aria-selected', String(row.selected)); button.disabled = !!row.disabled;
          button.dataset.optionIndex = String(visibleIndex);
          if (row.group) { const group = document.createElement('small'); group.className = 'shared-select-group'; group.textContent = row.group; button.append(group); }
          const text = document.createElement('span'); text.textContent = row.label; button.append(text);
          if (row.selected) { const tick = document.createElement('span'); tick.className = 'shared-select-tick'; tick.setAttribute('aria-hidden', 'true'); tick.textContent = '✓'; button.append(tick); }
          button.addEventListener('mousedown', event => event.preventDefault());
          button.addEventListener('click', () => choose(visibleIndex));
          menu.append(button);
        }
        if (rows.length > state.items.length) { const hint = document.createElement('div'); hint.className = 'shared-select-empty'; hint.textContent = `Showing first ${state.items.length} of ${rows.length}; type to narrow`; menu.append(hint); }
      }
      state.live.textContent = `${rows.length} result${rows.length === 1 ? '' : 's'}`;
      paintActive(); position();
    }
    function paintActive() {
      [...menu.querySelectorAll('[role=option]')].forEach((item, index) => {
        item.classList.toggle('active', index === state.active);
        if (index === state.active) input.setAttribute('aria-activedescendant', `${input.id}-option-${index}`);
        item.id = `${input.id}-option-${index}`;
      });
      if (state.active >= 0) menu.querySelectorAll('[role=option]')[state.active]?.scrollIntoView({ block: 'nearest' });
    }
    function choose(index) {
      const row = state.items[index]; if (!row || row.disabled) return;
      select.value = row.value;
      select.dispatchEvent(new Event('input', { bubbles: true }));
      select.dispatchEvent(new Event('change', { bubbles: true }));
      input.setCustomValidity('');
      state.query = ''; close(); sync(); input.focus();
    }
    function open() {
      if (select.disabled || select.readOnly) return;
      state.open = true; input.setAttribute('aria-expanded', 'true'); menu.hidden = false;
      state.query = ''; input.value = select.selectedOptions?.[0]?.value ? select.selectedOptions[0].textContent.trim() : '';
      renderOptions();
    }
    function close() {
      state.open = false; state.query = ''; menu.hidden = true; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant');
      const current = select.selectedOptions?.[0]; input.value = current && current.value ? current.textContent.trim() : '';
      input.setCustomValidity('');
    }
    menu._close = close;
    menu._position = position;
    input.addEventListener('focus', open);
    input.addEventListener('click', () => { if (!state.open) open(); else { state.query = ''; input.value = ''; renderOptions(); } });
    input.addEventListener('input', () => { state.query = input.value; input.setCustomValidity(state.required && !state.items.some(x => x.label.toLocaleLowerCase() === state.query.trim().toLocaleLowerCase()) ? 'Choose a matching option from the list.' : ''); if (!state.open) open(); state.query = input.value; renderOptions(); });
    input.addEventListener('keydown', event => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); if (!state.open) open(); else { const direction = event.key === 'ArrowDown' ? 1 : -1; let next = state.active; for (let n = 0; n < state.items.length; n++) { next = (next + direction + state.items.length) % state.items.length; if (!state.items[next].disabled) break; } state.active = next; paintActive(); } }
      else if (event.key === 'Home' && state.open) { event.preventDefault(); state.active = state.items.findIndex(x => !x.disabled); paintActive(); }
      else if (event.key === 'End' && state.open) { event.preventDefault(); state.active = state.items.findLastIndex(x => !x.disabled); paintActive(); }
      else if (event.key === 'Enter' && state.open) { event.preventDefault(); choose(state.active); }
      else if (event.key === 'Tab' && state.open && state.active >= 0) choose(state.active);
      else if (event.key === 'Escape' && state.open) { event.preventDefault(); close(); sync(); }
    });
    clear.addEventListener('click', () => { if (select.disabled || state.required) return; select.value = ''; select.dispatchEvent(new Event('change', { bubbles: true })); sync(); input.focus(); });
    select.addEventListener('change', sync);
    const observer = new MutationObserver(sync); observer.observe(select, { childList: true, subtree: true, attributes: true, characterData: true });
    const form = select.form;
    form?.addEventListener('reset', () => queueMicrotask(() => { close(); sync(); }));
    sync();
  }

  function enhance(root = document) {
    if (root instanceof HTMLSelectElement) enhanceSelect(root);
    root.querySelectorAll?.('select').forEach(enhanceSelect);
    if (root instanceof HTMLInputElement) enhanceDatalist(root);
    root.querySelectorAll?.('input[list]').forEach(enhanceDatalist);
  }

  function enhanceDatalist(input) {
    if (!(input instanceof HTMLInputElement) || !input.getAttribute('list') || input.dataset.sharedCreatable) return;
    const list = document.getElementById(input.getAttribute('list'));
    if (!(list instanceof HTMLDataListElement)) return;
    if (list.id === 'prModes') {
      const select = document.createElement('select'); select.name = input.name; select.id = input.id; select.required = input.required; select.disabled = input.disabled;
      const options = [...list.options].map(option => ({ value: option.value, label: option.label || option.textContent.trim() }));
      const current = input.value.trim(); if (current && !options.some(option => option.value === current)) options.unshift({ value: current, label: current });
      if (!input.required && !current) select.add(new Option('Select Payment Mode', ''));
      for (const option of options) select.add(new Option(option.label, option.value, false, option.value === current));
      input.replaceWith(select); list.remove(); enhanceSelect(select); return;
    }
    input.dataset.sharedCreatable = 'true';
    const wrapper = document.createElement('span'); wrapper.className = 'shared-select'; wrapper.dataset.sharedControl = 'CreatableCombobox';
    const clear = document.createElement('button'); clear.type = 'button'; clear.className = 'shared-select-clear'; clear.textContent = '×'; clear.setAttribute('aria-label', `Clear ${input.getAttribute('aria-label') || input.name || 'value'}`);
    input.parentNode.insertBefore(wrapper, input); wrapper.append(input, clear, list); list.hidden = true; input.removeAttribute('list');
    if (!input.id) input.id = `shared-creatable-${++serial}`;
    const menu = document.createElement('div'); menu.className = 'shared-select-menu'; menu.id = `${input.id}-listbox`; menu.hidden = true; menu.setAttribute('role', 'listbox'); menu.dataset.owner = input.id; document.body.append(menu);
    input.setAttribute('role', 'combobox'); input.setAttribute('aria-autocomplete', 'list'); input.setAttribute('aria-expanded', 'false'); input.setAttribute('aria-controls', menu.id);
    const live = document.createElement('span'); live.className = 'shared-select-live'; live.setAttribute('aria-live', 'polite'); wrapper.append(live);
    const state = { rows: [], active: -1, query: '', open: false };
    function position() {
      if (!state.open) return; const rect = input.getBoundingClientRect(), width = Math.min(Math.max(rect.width, input.closest('td,th') ? 320 : rect.width), innerWidth - 16);
      menu.style.width = `${width}px`; menu.style.left = `${Math.max(8, Math.min(rect.left, innerWidth - width - 8))}px`;
      const below = innerHeight - rect.bottom - 8, above = rect.top - 8, maxHeight = Math.min(280, Math.max(100, Math.max(below, above))), flip = below < 180 && above > below;
      menu.style.maxHeight = `${maxHeight}px`; menu.style.top = flip ? `${Math.max(8, rect.top - Math.min(menu.offsetHeight || maxHeight, maxHeight) - 4)}px` : `${rect.bottom + 4}px`;
    }
    function render() {
      const query = state.query.trim().toLocaleLowerCase();
      const options = [...list.options].map(option => ({ value: option.value, label: option.label || option.textContent.trim() })).filter(row => row.label && (!query || row.label.toLocaleLowerCase().includes(query) || row.value.toLocaleLowerCase().includes(query)));
      const exact = options.some(row => row.value.toLocaleLowerCase() === query || row.label.toLocaleLowerCase() === query);
      const rows = options.slice(0, 200).map(row => ({ ...row, custom: false }));
      if (query && !exact) rows.unshift({ value: input.value.trim(), label: `Use “${input.value.trim()}”`, custom: true });
      state.rows = rows; state.active = rows.length ? 0 : -1; menu.replaceChildren();
      if (!rows.length) { const empty = document.createElement('div'); empty.className = 'shared-select-empty'; empty.textContent = 'No suggestions'; menu.append(empty); }
      for (const [index, row] of rows.entries()) {
        const button = document.createElement('button'); button.type = 'button'; button.className = 'shared-select-option'; button.setAttribute('role', 'option'); button.id = `${input.id}-option-${index}`; button.dataset.optionIndex = String(index); button.textContent = row.label;
        button.addEventListener('mousedown', event => event.preventDefault()); button.addEventListener('click', () => choose(index)); menu.append(button);
      }
      if (options.length > 200) { const hint = document.createElement('div'); hint.className = 'shared-select-empty'; hint.textContent = `Showing first 200 of ${options.length}; type to narrow`; menu.append(hint); }
      live.textContent = `${rows.length} suggestions${query && !exact ? ', plus use typed value' : ''}`;
      clear.hidden = !input.value || input.required || input.disabled; clear.disabled = input.disabled;
      if (state.active >= 0) { const active = menu.querySelectorAll('[role=option]')[state.active]; input.setAttribute('aria-activedescendant', active.id); active.classList.add('active'); }
      else input.removeAttribute('aria-activedescendant'); position();
    }
    function choose(index) { const row = state.rows[index]; if (!row) return; if (!row.custom) input.value = row.value; close(); input.dispatchEvent(new Event('input', { bubbles: true })); input.dispatchEvent(new Event('change', { bubbles: true })); input.focus(); }
    function open() { if (input.disabled || input.readOnly) return; state.open = true; state.query = input.value; input.setAttribute('aria-expanded', 'true'); menu.hidden = false; render(); }
    function close() { state.open = false; state.query = ''; menu.hidden = true; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); }
    menu._close = close; menu._position = position;
    input.addEventListener('focus', open); input.addEventListener('input', () => { state.query = input.value; if (!state.open) { state.open = true; menu.hidden = false; input.setAttribute('aria-expanded', 'true'); } render(); });
    clear.addEventListener('click', () => { if (input.required || input.disabled) return; input.value = ''; input.dispatchEvent(new Event('input', { bubbles: true })); input.dispatchEvent(new Event('change', { bubbles: true })); input.focus(); });
    input.addEventListener('keydown', event => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); if (!state.open) open(); else if (state.rows.length) { const step = event.key === 'ArrowDown' ? 1 : -1; state.active = (state.active + step + state.rows.length) % state.rows.length; renderActive(); } }
      else if (event.key === 'Home' && state.open && state.rows.length) { event.preventDefault(); state.active = 0; renderActive(); }
      else if (event.key === 'End' && state.open && state.rows.length) { event.preventDefault(); state.active = state.rows.length - 1; renderActive(); }
      else if (event.key === 'Enter' && state.open) { event.preventDefault(); if (state.active >= 0) choose(state.active); else { state.rows.unshift({ value: input.value.trim(), label: input.value.trim(), custom: true }); choose(0); } }
      else if (event.key === 'Escape' && state.open) { event.preventDefault(); close(); }
      else if (event.key === 'Tab' && state.open) close();
    });
    function renderActive() { [...menu.querySelectorAll('[role=option]')].forEach((row, index) => row.classList.toggle('active', index === state.active)); const row = menu.querySelectorAll('[role=option]')[state.active]; if (row) { input.setAttribute('aria-activedescendant', row.id); row.scrollIntoView({ block: 'nearest' }); } }
  }

  window.SharedInputControls = {
    SearchableSelect: { enhance: enhanceSelect },
    CreatableCombobox: { enhance: enhanceDatalist },
    InputGroup: { /* grouped numeric/unit controls are migrated page by page */ },
    enhance
  };
  document.addEventListener('DOMContentLoaded', () => enhance());
  new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(node => { if (node.nodeType === Node.ELEMENT_NODE) enhance(node); }))).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('pointerdown', event => {
    document.querySelectorAll('.shared-select-menu:not([hidden])').forEach(menu => { const wrapper = document.getElementById(menu.dataset.owner)?.closest('.shared-select'); if (!menu.contains(event.target) && !wrapper?.contains(event.target)) menu._close?.(); });
  });
  addEventListener('scroll', () => document.querySelectorAll('.shared-select-menu:not([hidden])').forEach(menu => menu._position?.()), true);
  addEventListener('resize', () => document.querySelectorAll('.shared-select-menu:not([hidden])').forEach(menu => menu._position?.()));
})();

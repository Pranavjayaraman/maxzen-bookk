# Combobox decisions

- A separate text field used only to search a native select is one logical field and becomes one searchable control. The saved form value remains the original select's value for backward compatibility.
- A number and its unit/type remain two values, represented by one bordered `InputGroup` where the controls currently sit together.
- Typeahead for truly open text (city, carrier, tracking text, notes category) stays free text through `CreatableCombobox`; it must not become a closed list.
- Existing lists are preserved until their options are moved to central lookups; historical values are not normalized implicitly.
- The project has no Playwright dependency. Existing browser audits use Chrome DevTools Protocol. The inventory tool will reuse installed Chrome without changing packages unless that proves insufficient.
- Existing unsaved changes were present before this task. `pre-combobox` points at the current HEAD and work is on branch `combobox`; prior changes remain in the working tree.


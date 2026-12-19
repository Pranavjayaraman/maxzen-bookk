# Recurring Invoices video inventory

Source: `recursive invoice.mp4`; 229 frames extracted at 0.5-second intervals and processed with OCR in frame order. No tenant names, contact details, or identifiers are reproduced here. The recording shows the Sales sidebar and Recurring Invoices list, list view and More Actions menus, followed by the beginning of the New Recurring Invoice form. It ends before the lower invoice-entry sections are visible, so those sections are not claimed as video-verified.

## Observed states and controls

- Frames 0–210: Sales navigation and Recurring Invoices landing/list. Page heading `All Recurring Invoices`; view control, search, More Actions, `New`, empty-state guidance, and reset-column-width action. More Actions shows Sort by, Import Recurring Invoices, Export, Preferences, Refresh List, Reset Column Width. Sort fields observed: Last Modified Time, Customer Name, Profile Name, Last Invoice Date, Next Invoice Date, Amount. List columns observed: Customer Name, Profile Name, Order Number, Repeat Every, Start On, Next Invoice Date, Last Invoice Date, Amount, Status, row action menu.
- Frames 225–228: `New Recurring Invoice` form top. Fields observed: Customer Name* (picker), Profile Name*, Order Number, Repeat Every* (default shown as Week), Start On (date), Ends On with `Never Expires` checkbox, Payment Terms (default shown as Due on Receipt), Salesperson, Associate Project(s), and PDF Template change link. The captured view is at the top of a vertically scrolling page; no claim is made that this is the complete form.
- The video does not visibly establish the form's complete frequency-option list, an occurrence-count end condition, invoice creation mode, item fields, lower totals, save controls, detail-page actions, or template layouts. The requested `End after occurrences` field is implemented as **ASSUMED** because it is not shown in the recording.

## Coverage checklist

| ID | Observed requirement |
|---|---|
| RI-L01 | List heading, search, view dropdown, New and More Actions |
| RI-L02 | Visible list columns and row action |
| RI-L03 | Sort options visible in the recording |
| RI-L04 | Import, Export, Preferences, Refresh and Reset Column Width actions |
| RI-F01 | New profile top fields and visible defaults |
| RI-F02 | The source ends before complete form fields; lower sections remain unverified. Occurrence limit is implemented as ASSUMED. |
| RI-D01 | The source does not show a recurring-profile detail page |
| RI-T01 | PDF Template change link is visible; template picker/editor is not opened |

## Limitations

Automated OCR processed every extracted frame (no failures); sequential screen-state review used the OCR output, which can miss low-contrast menu options. The video itself does not show the full recurring-invoice workflow, and this inventory does not fill gaps from Zoho memory.

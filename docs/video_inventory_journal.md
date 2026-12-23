# Re-analysis: Accounts > Journal

Source: `Screen Recording 2026-12-21 095523.mp4` (488.7 s). This is the Journal-only part of the recording inventory. The source was previously extracted at 0.5 s intervals (978 ordered frames); the Journal states span approximately 0:00–3:50. The subsequent Chart of Accounts states are documented separately in `video_inventory_chart_accounts.md`.

## Observed screens and controls

| Approx. time | Screen/state | Visible behavior |
|---|---|---|
| 0:00–0:05 | Manual Journals list | “All Manual Journals”, view picker, search, date/location/journal/reference/status/debit/credit/notes columns, row opens detail, `+ New Journal`. |
| 0:05–0:25 | View selection / New View | Searchable view list, favorite stars, “New View” opens the shared custom-view builder. Journal fields include date, location, journal number, reference, status, reverse date, reporting method, currency, description, debit, credit, notes. |
| 0:55–2:10 | More Actions / import and export | Import Journals, Export Journals, Refresh List. Import has module/file format/file chooser/header-row option/sample file/mapping/preview/Cancel/Import. Export has module/template/date format/decimal format/CSV-XLSX/Cancel/Export. Some option labels are not legible and remain ASSUMED. |
| 2:30–2:51 | New Journal form | Location dropdown; Date* and Reverse Journal Date date inputs; read-only Journal#; Description textarea; Reference Number; Reporting Method radio group (Accrual and Cash / Accrual Only / Cash Only); Currency dropdown. |
| 2:30–3:00 | Journal lines, template and footer | Account and Contact searchable inputs; line Description; Debit and Credit numeric INR fields; remove-row control; Add New Row; subtotal/total/difference; Notes; multi-file attachments; Choose Template side panel; New Template modal with required Template Name; Save and Publish, Save as Draft, Cancel, close. Create Recurring appears but recurring journals are outside this implementation. |
| 2:55–3:50 | Journal detail | Split list/detail layout, left search/list, Edit/Clone/more/close, Overview/Activity Log/PDF Preview. Journal metadata and Account/Description/Contact/Debit/Credit lines, balanced totals, notes; more menu exposes PDF/Print and Delete. Unreadable activity/PDF copy is ASSUMED. |

## Journal-specific UI decision

Journal is a standalone destination under Accounts. The shared in-page tab strip that linked Journal and Chart of Accounts has been removed from Journal list/detail surfaces. Users enter each module from its own sidebar item. Journal-specific status/view, import/export, detail tabs and form controls remain within Journal.

## Verification still required

The current browser regression confirms route rendering without exceptions. It does not prove every Journal dropdown option or import/export edge case. Exact hidden currency/location/account/contact options and unreadable copy remain ASSUMED as noted in the main video review.

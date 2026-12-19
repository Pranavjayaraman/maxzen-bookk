# Video source coverage

All source MP4s currently accessible from the referenced video folders were deduplicated by SHA-256. Each unique video was decoded at 2 frames per second (one frame per 0.5 seconds), and each extracted frame was processed by local OCR. The 32 unique videos produced 10,502 frames; OCR completed with zero failed frames. Duplicate filenames below refer to byte-identical recordings. Original files and extracted frames are excluded from Git.

| Unique source | Duration (s) | Frames | Duplicate filename(s) |
|---|---:|---:|---|
| Screen Recording 2026-12-19 085026.mp4 | 377.5 | 755 | — |
| invoice.mp4 | 180.5 | 361 | — |
| Screen Recording 2026-12-17 202518.mp4 | 41.9 | 84 | vendor credit.mp4 |
| Screen Recording 2026-12-17 144633.mp4 | 205.6 | 412 | payment recived.mp4 |
| recursive invoice.mp4 | 114.4 | 229 | — |
| Screen Recording 2026-12-19 083810.mp4 | 206.4 | 413 | — |
| Screen Recording 2026-12-17 151203.mp4 | 80.6 | 162 | delivery challan.mp4 |
| Screen Recording 2026-12-18 162108.mp4 | 64.8 | 130 | — |
| Screen Recording 2026-12-18 171049.mp4 | 76.8 | 154 | — |
| Screen Recording 2026-12-17 125253.mp4 | 95.8 | 192 | — |
| Screen Recording 2026-12-18 165634.mp4 | 38 | 76 | — |
| coustomer.mp4 | 328.9 | 658 | — |
| Screen Recording 2026-12-17 201841.mp4 | 186.1 | 373 | puchase order.mp4 |
| Screen Recording 2026-12-17 120011.mp4 | 95.5 | 191 | — |
| Screen Recording 2026-12-17 202406.mp4 | 78.6 | 158 | payment made.mp4 |
| Screen Recording 2026-12-18 161013.mp4 | 19.6 | 40 | — |
| Screen Recording 2026-12-17 140311.mp4 | 202.8 | 406 | sales oder.mp4 |
| Screen Recording 2026-12-17 201431.mp4 | 147.2 | 295 | recuring expences.mp4 |
| Screen Recording 2026-12-18 160430.mp4 | 108.7 | 218 | — |
| retainer inovice.mp4 | 41.1 | 83 | — |
| Screen Recording 2026-12-19 071317.mp4 | 785.4 | 1571 | — |
| Screen Recording 2026-12-17 202059.mp4 | 105.5 | 212 | bill.mp4 |
| Screen Recording 2026-12-17 112744.mp4 | 76.4 | 153 | — |
| Screen Recording 2026-12-19 123100.mp4 | 320.9 | 642 | — |
| Screen Recording 2026-12-17 122409.mp4 | 88.3 | 177 | — |
| Screen Recording 2026-12-17 202219.mp4 | 49.8 | 100 | recuring bill.mp4 |
| Screen Recording 2026-12-19 082139.mp4 | 328 | 656 | — |
| vendor.mp4 | 228.2 | 457 | — |
| Screen Recording 2026-12-18 123929.mp4 | 249 | 498 | — |
| expenses.mp4 | 273.8 | 548 | — |
| Screen Recording 2026-12-18 170634.mp4 | 30.3 | 61 | — |
| Screen Recording 2026-12-19 081418.mp4 | 23.4 | 47 | — |

## Review boundary

OCR is useful for visible labels and option text, but it is not equivalent to a person visually inspecting every pixel. Low-contrast text, icons without tooltips, and exact visual spacing may not be recoverable by OCR. The feature-specific inventories record what can be supported from the recordings and mark unseen states as unverified or assumed. No customer, vendor, organization, phone, email, or tax identifiers from source footage are reproduced.

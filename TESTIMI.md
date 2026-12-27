# QKUK browser checks

Tested on 26 December 2026 against the site built from `98b139b` with the changes on `feature/react-klinikat`. All entries below use fictional data. Both forms are browser-only simulations.

## Results

| Browser on Windows | 390 px | 768 px | 1280 px |
| --- | --- | --- | --- |
| Chrome 159.0.8154.113 | 6 pages passed | 6 pages passed | 6 pages passed |
| Opera GX 159.0.8154.108 | 6 pages passed | 6 pages passed | 6 pages passed |

The checks used automated browser interactions against the production preview. Both browsers use Chromium. Widths are browser viewport sizes, not physical device tests. The test supplied a local copy of jQuery 3.7.1 for the FAQ. Availability of the external CDN was not tested.

## Steps to reproduce

Follow the [build and preview instructions](react/README.md). Repeat each row at all three widths.

| Page | Action | Expected result | Observed in both browsers |
| --- | --- | --- | --- |
| All six pages | Tab into the menu, hover a link and check the five destinations | Visible focus and hover, one active page, no horizontal page scrolling | Passed. All five links had the expected paths on every page. |
| Ballina | Toggle the instructions twice, then click Gjej një klinikë | Instructions open and close, and Klinikat opens | Passed. The expanded state tracked the visible instructions. |
| Klinikat and React | Check the initial cards, then type `  PeDI  `, `pediat`, `KARD`, `logji` and `xyz` | The same names, count and empty state on both pages | Passed. Counts were 4, 2, 1, 1, 2 and 0. The first search showed Pediatri and Ortopedi. |
| Klinikat and React | Click Pastro and then Shiko mjekët | Focus returns to the empty input, four cards reappear and the link opens Mjekët | Passed. All photos loaded, each alt included its clinic name and all four links pointed to the doctors page. |
| Mjekët | Select every clinic, return to Të gjitha and scroll the table at 390 px | Only matching doctors appear. Monday counts update. The table scrolls inside its wrapper. | Passed. The full list contained six doctors and three Monday shifts. Shko te terminet opened Terminet. |
| Terminet | Submit an empty name, an invalid email, missing fields and a past date. Then select Pediatri, a future date and 09:00. Reset. | Focus moves to the first invalid control. A valid submission shows a simulation and disables the button briefly. | Passed. The button re-enabled after the delay at 1280 px. Reset cleared the result and name. |
| Kontakti | Test an invalid email and missing subject and message. Complete and reset the form. Toggle both FAQ answers. | Invalid fields receive focus. Valid data shows a demo message. Both answers open and close. | Passed. Reset removed the message and both FAQ buttons worked. |

## Layout checks and corrections

- At 320, 600, 601, 640, 641, 900, 901, 960 and 961 px, the home and clinic grids also passed the column and overflow checks in both browsers.
- The home grid uses one column through 600 px, two through 900 px and three above. Both clinic grids use one through 640 px, two through 960 px and four above.
- Closed two CSS blocks and removed a stray word left in the clinic stylesheet. These errors prevented the card rules from applying.
- Loaded the shared responsive stylesheet on Mjekët, Terminet and Kontakti. Corrected the active link and duplicate closing body tag on Terminet.
- Kept the form buttons in place on hover. A click at 390 px had failed because the moving button repeatedly lost hover. The same test passed after the fix.

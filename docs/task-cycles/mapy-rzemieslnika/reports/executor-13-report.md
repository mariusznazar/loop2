# Slice 13: the orders played in the built game

**Status:** done with concerns. The window of the end of Zbocze is crushed on the phone (below); it was not mended.

**Files changed:** none. **Commits:** none (HEAD stays `5d35d263`). The header labels need no mend, so `src/browser/run-screen.css` and `tests/view/order-header.test.mjs` did not change.

## The concern: the end window of Zbocze on the phone

Zbocze now opens six maps (two before this task), so the window of its end holds eight buttons. In the phone layout they wrap into seven rows and stay fixed at the bottom (D-368), and the scrolling part between the title and the buttons is what remains:

| Page area | Height of the scrolling part |
|---|---|
| 360 × 640 | 24 px |
| 360 × 740 | 29 px (the dialog 520 px, the buttons 409 px) |
| 390 × 844 | 133 px |
| 1280 × 720 | fine, the buttons take two rows |

At 360 px the streak line is cut through, and the chronicle paragraph and „Nie zadziałały ani razu” are read through a slit. `phone-measure.js` reports `div.end-window-body … takes touch over 96 x 29.4, at least 48 x 48` (D-396). Screenshot: `![The end window of Zbocze on the phone](https://github.com/mariusznazar/screenshots/blob/27ade073fb6687b5eee29842bda6378b2aec7789/loop2/mapy-rzemieslnika/slice13-okno-konca-zbocza-telefon.png?raw=true)`

**Why not mended.** The plan says the two files of my *Change* change only for a cut or overlapping header label. The mend also needs a choice of how the buttons behave, and `loop2-play` asks a scenario in `tests/browser/` for a defect that only a browser shows, which is outside my *Change*.

**Proposal, tried live in the browser and not committed:** in the phone block of the end window in `src/browser/run-screen.css`, `.end-window-buttons { max-height: 30svh; overflow-y: auto; }`. At 360 × 740 the scrolling part grows from 29 to 269 px; the buttons take 169 px and scroll (content 408 px). They stay fixed at the bottom, as D-368 says. Cost: a second scroll in the window, and the last opened maps are reached by scrolling it. Not measured at 360 × 640 with the rule, and not tried with the „Restart” warnings in the window. Left as is, a player on a phone gets an almost unreadable report on the first completion of Zbocze.

**Probe:** `executor-13-probe-compose.mjs` (writes `slope-near.json`, a copy is `executor-13-probe-slope-near.json`; run from the worktree's root after `npm run build` with an output directory), then `executor-13-probe-end-window-open.js` and `executor-13-probe-end-window.js` by `playwright-cli run-code --filename`, in a phone session with that state sent as `loop2-play`, "Compose a game state", gives.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/order-header.test.mjs` | 0 | 4 pass |
| `npm test -- tests/view/order-page.test.mjs` | 0 | 7 pass |
| `foundation_check.py` | not run | no test changed |

## The walk

Windows 11, the Chromium of Playwright CLI 0.1.22 without a window, `npm run local` at `https://127.0.0.1:57819`; computer 1280 × 720, phone 360 × 740 with touch (390 px by resizing). The team was composed: the mage „Ala” and the craftsman „Kowal”. Runs were played by the built simulation up to a few minutes before the moment to see, sent by the save request, and finished in the browser. The mage with ready pieces and the craftsman with the „Wyrzuć” rule had their run edited (program or backpack) before sending.

What the user gets: four order maps with a page, a list row, a header counter, warnings and a completion each.

| Case | By what | Verdict |
|---|---|---|
| Rows of „Co daje” and „Postęp”: „4 h · 4 × Toporek do zrobienia”, „4 h · komplet do zrobienia”, 8 × Sznur, 5 × Nóż z kła | both tabs, computer and phone | right |
| Pages: a bar for each ordered item, „Na tę mapę nie wniesiesz: …” in „Odbiera” | the four pages, both layouts | right |
| The card: the mage's warning („Mag nie robi toporków…”, sznurów, ubrań z włókna, noży z kła), none for the craftsman; the list's sentence where the plan names a listed item; both in `warning`; the mage is not refused | the cards, both layouts | right |
| Listed materials stay behind; the cap and the hatchet worn go in | „Wejdzie”, the backpack of the run, Postać | right |
| The sentence beside „Restart” (on the phone under „⋯”) | a run on rumowisko, both layouts | right |
| „Zmiana zeruje passę i licznik zamówienia.” | the rule panel, both layouts | right |
| Header „Zrobione tutaj: toporek 3/4”, „sznur 7/8”, „komplet 2/3”, „nóż z kła 0/5” | runs on the four maps | right |
| A craftsman who makes the pieces solves each of the four maps; the window's title is the completion text | the last minutes of four runs | right |
| A mage with four ready hatchets: streak 252/240, counter 0/4, not solved | a run on rumowisko | right |
| A made hatchet thrown away: 3/4, streak 245/240, not solved | a run on rumowisko | right |
| Then the program changed („+ grupa”): counter 0/4, three hatchets still in the backpack | the same run | right |
| Comparison of 7a970dd2 with 7abc3c23 on Las: header, rule panel, page with the card, „Co daje”, „Postęp” | the two builds, both layouts, the same composed state | no difference: lines and boxes equal; pictures of page and lists equal byte for byte; of header and panel, no pixel differs beyond a sum of 30 |
| The two labels of the header on „Zbocze — przełęcz” at 360 and 390 px | DOM rectangles and a screenshot | right: each label stands on one line, none cut, none over another text, at „0/240, komplet 0/3” and at „1200/240, komplet 2/3”. The break the task expects did not occur |
| Phone: nothing scrolls to the side but the region strips, no text over its frame, touch areas | `phone-measure.js` on the header run, Mapy, the two tabs, rumowisko's page | right once the tutorial hints are closed (with one open it lists rule rows under it) |
| The window of the end of Zbocze with six opened maps | both layouts | computer right; **phone fell wrong, not mended** (above) |
| Left by Slices 7 and 9: fight and frequent wolf on wilczy trop, campfire and frost on przełęcz, „Oceń na 12 ziarnach” (6 of 12 on polana), „Puść w pętlę” on polana | the browser, computer | right |
| Side observation | the screens | nothing else seen |

**Not checked, and why**

- A piece broken by use (acceptance criterion 2 names breaking or throwing): only throwing was walked.
- Night: no order map stands at night.
- The graphics renderer of the scene was not read, so I give no verdict on the look of the scene; Slice 7 judged it on a card.
- Page measures by `phone-measure.js` of the other three map pages: only their width was read (360 of 360).
- Acceptance criteria 5 and 6 (numbers of wyręb II and wataha II, tables of the request) are nothing a screen of this walk shows.
- The console was not saved at the end of the check. Its two entries seen were the expected 401 before sign-in and one `saved-game-rescue` caused by an early composed state of mine that the game refused.

**Errors outside the task's scope:** none seen.

## Screenshots for the request

On the branch `loop2/mapy-rzemieslnika` of `mariusznazar/screenshots`, commit `27ade073fb6687b5eee29842bda6378b2aec7789`, made-up characters only. The end window's link is above.

- `![Las — polana](https://github.com/mariusznazar/screenshots/blob/27ade073fb6687b5eee29842bda6378b2aec7789/loop2/mapy-rzemieslnika/slice13-mapa-polana.png?raw=true)`
- `![Zbocze — rumowisko](https://github.com/mariusznazar/screenshots/blob/27ade073fb6687b5eee29842bda6378b2aec7789/loop2/mapy-rzemieslnika/slice13-mapa-rumowisko.png?raw=true)`
- `![Zbocze — przełęcz](https://github.com/mariusznazar/screenshots/blob/27ade073fb6687b5eee29842bda6378b2aec7789/loop2/mapy-rzemieslnika/slice13-mapa-przelecz.png?raw=true)`
- `![Las — wilczy trop](https://github.com/mariusznazar/screenshots/blob/27ade073fb6687b5eee29842bda6378b2aec7789/loop2/mapy-rzemieslnika/slice13-mapa-wilczy-trop.png?raw=true)`
- `![The header of an order on the computer](https://github.com/mariusznazar/screenshots/blob/27ade073fb6687b5eee29842bda6378b2aec7789/loop2/mapy-rzemieslnika/slice13-naglowek-zamowienia.png?raw=true)`

## Own-work check

The requirement most likely not met: the screens hold with the real order data on the phone, where the new maps add the most. Check: the end window of Zbocze measured at four page areas. It showed the fault above.

## Other places that state what changed

`none`, since the slice altered nothing a file states. Named only: `tests/view/order-header.test.mjs:5-6` still says no map of the data holds an order; the slice did not change the file.

## Choices

- The end window reported and not mended. Rejected: the CSS rule above with a browser scenario. Cost if wrong: one more dispatch.
- The completions were walked from composed states a few minutes before the end, not played from minute 0. Cost if wrong: a fault that shows only over a long run in the browser is missed.

## Reaches beyond the dispatch

- `task.md` whole; `reconcile-report.md` lines 1-150; the walk parts of the reports of executors 7, 9, 10, 11 and 12, to learn what was left to this slice.
- `foundations/decisions.md` D-368, to judge the end window.
- `src/browser/sim/game.ts`, `saved-game.ts`, `data/actions.ts`, `data/gear.ts`, `tests/sim/reference-programs.mjs`, `order-data.test.mjs`, `understanding-fixture.mjs`, `balance/engine.mjs`, `run-screen.css`: to compose the states and to place the fault.

## Unread material

none

## Searches not found or unclear

- The plan's sentence „only then do those two files change” and its „A fault outside the files named here goes into the report” do not say what to do with a fault of the end window, whose style is in a file of the *Change*.
- The task says two header labels break into two lines on „Zbocze — przełęcz”; no break was seen.

## Working copies

All under `.runs/executor-13/`: worktrees `before` (7a970dd2) and `after` (7abc3c23) with their `npm ci`, a clone of the screenshots repository, scripts, composed states and screenshots. The worktrees were removed with `git worktree remove --force` and pruned, then the directory was removed whole. `.playwright-cli/` in the worktree's root was removed. The three local starts were stopped. For one diagnosis I changed a line of the built `dist/browser/sim/saved-game.js` and restored it; `npm test` rebuilt `dist/` afterwards. The probe files named above stay in `reports/`.

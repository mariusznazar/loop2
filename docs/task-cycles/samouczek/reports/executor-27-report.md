Status: done

# Executor 27 — the first step of Mapy and its „Dalej”

## Commits
- `47f83922` feat: the catalogue of Mapy marks its first region for the first step of the tutorial, and „Dalej” of that step opens the page of the first map that waits, or of the first map of the catalogue where none waits.

## Files changed
- `src/browser/view/region-strips.tsx` (+12 / -3): the first region's `<section class="region">` carries `data-tutorial="mapsRegionStrip"` (`TUTORIAL_MARKS.element`), the others carry none; header comment extended.
- `src/browser/view/tutorial-layer.tsx` (+43 / -1): at „Dalej” of the standing step whose element is `mapsRegionStrip` the layer tells the tracker first (`hints.press`), then writes the address of the page (`openFirstMap`: first circle in catalogue order whose state is waiting, else the first circle of the catalogue, from `stripLines(...)`, so no map is named in code). „Pomiń” and every other button are untouched.
- `tests/view/tutorial-maps-catalogue.test.mjs` (new, 6 cases, +~245).

## Checks (command, exit code)
- Written first, before the code: `npm test -- tests/view/tutorial-maps-catalogue.test.mjs` exit 1, 5 fail 1 pass (the mark absent: `expected 1, got 0`; the step did not stand, so `Dalej` was not found). The one passing case is the circle's `href` kept during the step (a guard of D-330, the behaviour existed).
- After the code: same command exit 0, 6 pass.
- `npm test -- tests/view/region-strips.test.mjs` exit 0 (26 pass); `tests/view/maps-screen.test.mjs` exit 0 (5); `tests/view/screen-focus.test.mjs` exit 0 (2); `tests/view/account-screen.test.mjs` exit 0 (135); also `tutorial-layer` (12), `tutorial-paths` (10), `maps-scroll` (3), `map-page` (13): all exit 0.
- `npm test -- tests/quality/test_function_and_file_size.py` exit 0.
- `npx eslint` on the three files exit 0; `npx prettier --check` clean.
- `python -B .the-way/elements/common/foundation_check.py`: 2 errors, exactly the two lines of `guidelines/styleguide-browser-view.md` (1498, 1524) that name D-517 (slice 39 fixes them); nothing else.
- Full gate: not run (by the handoff). No failing test, so no base measure was needed.

## Own-work check
Requirement most likely unmet: D-521 / row 2 — „Dalej” opens the first map in catalogue order that *waits*, not the first map, not a solved one, and Skraj lasu where none waits; „Pomiń” leaves the player on the catalogue. Check: cases 2-4 of the test with three states — new game (page of Skraj lasu, `#/mapy/forestEdge`), Skraj lasu solved (`#/mapy/forest`, so a solved map is not chosen while another waits), all maps solved (`#/mapy/forestEdge`), „Pomiń” (address unchanged, `shown` holds `mapsSteps`, no frame, catalogue still drawn). Also checked that the tracker goes on to step 2 „Cel mapy” („2 z 3”) once its element is marked, which proves „Dalej” is `next` and not `skip`. Row 25 (no character at the camp, the steps wait): case 6.
Mutations in my head: always `circles[0]` fails the Las case; no navigation fails cases 2-3; navigating before `press` is not caught by a test (jsdom gives no synchronous hashchange), I chose the order for a real address adapter and it is unprotected; a mark on every region fails case 1; a mark on the strip alone without the heading is not distinguished (case 1 asserts the mark holds both).

## Walk (walkthrough.md, ui_check.md)
Alters what a user sees, so walked. Where: Windows 11, Chromium through Playwright CLI 0.1.22, `npm run local` at `https://127.0.0.1:64771` (stopped after), account `agent27@example.test` made through the login card, Ala created through the card. Computer 1280 × 720 no touch; phone 360 × 740 with touch (`.playwright/cli.phone.config.json`, taps).

| Case | By what | Verdict |
|---|---|---|
| First visit of Mapy after „Załóż” and „Pomiń” of the steps of Siedziba: step „Samouczek · 1 z 3 · Krainy i mapy” stands, the region Las with its heading and strip lit (mark 16,184 1248×242), the next regions under the dimming, frame at the bottom left | browser computer, page read + screenshot | pass |
| „Dalej” opens `#/mapy/forestEdge` (new game), the page of Skraj lasu is drawn | browser computer (click), browser phone (tap) | pass |
| Steps 2 and 3 stand on that page | - | not checked: their marks (`mapGoal`, `mapSendCard`) belong to the later slices; after „Dalej” no step stands (frame count 0) as expected, and the tracker's step 2 is proved by the case of my test with a stand-in mark |
| „Pomiń” on step 1: stays on `#/mapy`, no frame, the catalogue drawn; a later entry to Mapy does not bring it back | browser computer | pass |
| Phone 360 px: step 1 over the first region, Skraj lasu circle lit, the frame under the strip, „Pomiń” and „Dalej” in reach | browser phone, screenshot | pass |
| Phone measure: `scrollsToTheSide` false, `controlsSmallerThan48` empty; `contentWiderThanItsBox` and `outsideTheWindow` hold only the known 4 px of the tab bar and its parents (page 348 > 344) and the strips that scroll in their own frame | skill measure, phone | pass (nothing but the documented lists) |
| Hints brought back (Konto → „Pokaż podpowiedzi od nowa”), then Mapy: step 1 stands again | browser phone | pass |
| Side observation | - | the menu „Konto” stays open after „Pokaż podpowiedzi od nowa” and intercepts a tap on „Mapy” until Escape (the design of D-285, not this slice). After „Dalej” the page of the map has no step until its marks exist (slice for steps 2-3). |

What I did not check: Firefox and Edge (D-396); the circle click while the step stands (the step is modal over the page, D-529: not this slice); „Dalej” with a solved Skraj lasu and with every map solved in the browser (needs a composed game state; covered by the test on the real screen and layer); steps 2 and 3 on the page (later slice).

### Differences from the mockup `mapy.html` (lines 343-353)
- The mockup lights `realm-Las`, the whole region (heading and strip); I mark the region's section, the same. The mockup's „Dalej” goes to its next popup on the same page; here it opens the page of a map (D-521, the decision's own difference).
- The text of the step is the game's data (longer than the mockup's: it adds the sentence on the circle and „Dalej”); the heading is „Samouczek · 1 z 3” as in the mockup.
- The mockup scrolls the lit element to the centre (`scrollIntoView({block:'center'})`); the game's frame is the shared control's and stands under the lit region at the left (the layer's position rule), the page did not scroll.
- The mockup's popup is centred over the page; the game's step stands near its element (shared control).
- The dimming is the shared control's.

### Screenshots (public repo `github.com/mariusznazar/screenshots`, branch `loop2/samouczek`, commit `0132a341b13637223f2470c143aa778a7da727bf`; looked at both before the push; only the made-up account, which does not show in either)
- 1280 × 720: ![step 1 of Mapy, computer](https://github.com/mariusznazar/screenshots/blob/0132a341b13637223f2470c143aa778a7da727bf/loop2/samouczek/slice27-desk-step1.png?raw=true)
- 360 × 740 touch: ![step 1 of Mapy, phone](https://github.com/mariusznazar/screenshots/blob/0132a341b13637223f2470c143aa778a7da727bf/loop2/samouczek/slice27-ph-step1.png?raw=true)

I saved no console of the walk; no error showed in the page reads.

## Choices
- The mark stands on the first region's whole `<section>` (heading, counter, bar, strip with circles), not on the strip frame alone: the mockup lights the whole `realm`, and the handoff's "strip of the first region with its circles" is held (the strip and its circles are inside). Rejected: the `.region-frame` alone — a lit strip without its region name. Cost if wrong: one attribute to move.
- „Dalej” goes by writing `location.hash` through the layer's own `gameElement.ownerDocument.defaultView`, as a link does, so the registry takes it as a move within the screen Mapy (not an entry, D-520/D-521). Rejected: a new `show` option of the layer, which `game-view.ts` (not in my *Change*) would have to pass. Cost: the layer reaches the address itself; a registry that stops reading `hashchange` would break it (the circle links would break too).
- The tracker goes on (`hints.press`) before the address is written, so the next step finds its progress at the page. Rejected: address first — an adapter that fires `hashchange` synchronously could end the step's holder before the press. Unprotected by a test (above).
- The choice of the page is computed with `stripLines(solvedMaps, "computer")` (the layout does not change the order or the states), first waiting circle over all regions in data order, else the first circle. Rejected: a new function in `strip-lines.ts` (not in my *Change*).

## Other places that state what changed
Searched (git-listed files outside `.the-way`, `rg -U`) for `mapsRegionStrip`, „first step of Mapy” with any whitespace, `region-strips`: `hints.ts` and `tests/sim/hints.test.mjs` hold the element's name only; `tutorial-reach.ts` line 12 already speaks of the first step of Mapy lighting the region; the other hits are the files of the screen that import `region-strips` and need no change. Changed: the header comments of `region-strips.tsx` and `tutorial-layer.tsx`. Nothing else states the old thing. No code was taken over.

## Reaches beyond the handoff
- `src/browser/sim/data/hints.ts:240-305` and `src/browser/view/tutorial-tracker.ts` (whole), to know the step's element, its buttons and how the tracker goes on; `src/browser/view/screen-address.ts`, `game-view.ts:200-348` (registry and address), `maps-entry.ts`, `tests/view/tutorial-headquarters.test.mjs`, `tutorial-paths.test.mjs`, `map-page.test.mjs` (harness patterns); D-520 and D-521 from `foundations/decisions.md`. `executor-26-report.md` walk section as the handoff named.

## Unread material
- `guidelines/styleguide-browser-view.md`: read lines 1039-1070 and 1487-1647 only; not read: 1-1038, 1071-1486, 1648-1747. The change adds one attribute and no style.
- `.runs/task-cycles/samouczek/task-frozen.md:45-45` (To do, item 4): not read (the handoff copies the slice and rows 1-2; I worked from them).
- `foundations/decisions.md:11497-11514` D-330: read lines 11497-11516 (the entry's heading, body and the start of its verification), not the rest of the entry; D-521's text states D-330 is untouched.
- `executor-24-report.md`: not read (I read `executor-26-report.md` for the manner of walking).
- Foundation entries, rows 25 and 26: read as copied into the handoff (rows 1 and 2 of *Settlements to record*); no other file.
- `.claude/skills/loop2-play/SKILL.md`: read 1-280 and 487-538; not read 281-486 and 539-623 (console, chronicle, MCP).

## Searches not found or unclear
- `none` for what the slice needed. One observation: the handoff names `foundation rows 25, 26`, while the copied rows are numbered 1 and 2 (the plan's numbering differs from the task's rows); I took the copied text.

## Working copies
`.runs/screenshots` (clone), `.playwright-cli/` and `.runs/executor-27-*.log` stood in the worktree; all removed. The local start stopped (`npm run local:stop`: 1 stopped), the browser closed. `.runs/executor-27/` was never needed.

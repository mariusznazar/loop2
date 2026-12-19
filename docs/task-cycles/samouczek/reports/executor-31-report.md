Executor of slice 31 (the later steps at the band of a discovery and at the chill) — report

**Status:** done with concerns (concerns: two observations of the walk and one difference between the slice's "stands at once" and a *complies* line of D-528, below; none blocks the slice).

## Commits
- `ef3c62bf` feat: the band of a discovery and the card of temperature carry the marks of the steps of a discovery, the campfire and the chill … (3 files, +387 −2).

Files: `src/browser/view/discovery-band.tsx` (+10 −2: `data-tutorial="discoveryBand"` on the band's element, through a constant typed `HintElement`), `src/browser/view/body-row-cells.tsx` (+6: the temperature cell's parts carry `data-tutorial="temperatureCell"` through the `data` of `CellParts`), `tests/view/tutorial-band-chill.test.mjs` (new, 8 cases, 371 lines). Everything else the slice asks for (the one-at-a-time order, Escape, the reach, the zone kept clear, the restore at once) was already in the tracker, the layer and the shared step of earlier slices; this slice supplies the two marks and the tests over the real screen that hold the whole path.

## Checks (command, exit code)
All run from the worktree; each `npm test -- <file>` takes one file (D-77). No full gate was run.
- `npm test -- tests/view/tutorial-band-chill.test.mjs` — first run, before the code, exit 1: 7 of 8 failing at assertions for the missing marks (steps `expected [{"heading":"Podpowiedź","title":"Odkrycie"}], got []`, "expected a true value, got false" for the restore and Escape cases); the case "a map run with no discovery marks no band" passes vacuously before the code (it asserts an absence); the menu case first failed at the page's own layout (the menu „⋯” stands in the phone layout only; I gave the harness a `phone` option and a page layout, my case's fault, not the code's). After the code, exit 0, 8 pass.
- exit 0: `tests/view/discovery-band.test.mjs` (9 pass), `tests/view/body-row-cells.test.mjs` (9), `tests/view/screen-focus.test.mjs` (2), `tests/view/account-screen.test.mjs` (135), `tests/view/run-screen.test.mjs` (25), `tests/view/world-area.test.mjs` (20), `tests/view/run-screen-phone.test.mjs` (11), `tests/view/body-row-explanation.test.mjs` (6), `tests/view/tutorial-first-run-steps.test.mjs` (5), `tests/view/tutorial-layer.test.mjs` (12).
- `npm test -- tests/invariants/test_browser_view_token_values.py` exit 0 (4 OK); `npm test -- tests/quality/test_function_and_file_size.py` exit 0 (2 OK).
- `npx eslint` on the three changed files: no output; `npx prettier --check` on them: clean.
- `python -B .the-way/elements/common/foundation_check.py` exit 1 with exactly the two allowed lines `guidelines/styleguide-browser-view.md:1498` and `:1524` ("`D-517` is withdrawn; name its successor"). The five `// decision:` lines of my test (D-526 ×2, D-529 ×2, D-528, D-482) add no error; each quotes a binding sentence word for word, read whole from `foundations/decisions.md`.
- Failing tests on the base: none that failed after the change and had to be run on the base.
- Not run: the full gate; `check_instructions.py` (not named by the slice).

## Own-work check
Requirement most likely not met: "its frame never lies on the header of the screen of a map run, so „Pauza” and „Wznów” stay uncovered … everything in reach", and "at the band that names the campfire the steps … one after the other". Checks: the case of the zone (the header is the one element carrying `data-tutorial-clear`, it holds „Wznów”, the step is no dialog and „Wznów” still answers under it), the case of the campfire (discovery, then campfire, one `.tutorial-step` at a time, the campfire not counted while waiting), and the walk's measurements of rectangles in a real browser (overlap of the frame with the header, the „Pauza”/„Wznów” button, the menu bar and the lit element: 0 px² in every step, both layouts).

## Walk of the running product (`walkthrough.md`, `ui_check.md`)
The change alters what the screen of a map run shows (two marks, so two steps now stand), so the walk applies. Where checked: Windows 11, Chromium through Playwright CLI 0.1.22, `npm run local` over HTTPS at a local address; desktop at a page area 1280 × 720 with a mouse, phone at 360 × 740 with touch (`.playwright/cli.phone.config.json`, taps). Game states were composed with the loop2-play way (a one-off script: character „Ala”, the hints of the first visits and the first map run counted as shown, a map run on Skraj lasu advanced to minute 84, where the game stops at the first chill: the band of a discovery stands and the body is at 34,98 °C; the second state has the body at 36,5 °C and the discovery naming „Ognisko”), sent with `PUT /api/saved-game` to a made-up account at `example.test`. The script was in `.runs/executor-31/` and is removed.

| Case | By what | Verdict |
|---|---|---|
| Discovery then chill (state 1): step „Podpowiedź · Odkrycie” stands at the band with „Rozumiem” alone; after it „Podpowiedź · Postać marznie” stands at the temperature card; one step at a time | DOM read + screenshot, both layouts | pass |
| Band naming the campfire (state 2): „Odkrycie” then „Ognisko”, at the band | DOM read + screenshot, both layouts | pass |
| The frame covers neither its lit element, nor the header, nor „Pauza”/„Wznów”, nor the menu bar; no side scroll | `getBoundingClientRect` overlaps at every step (0 px² each), `scrollWidth > clientWidth` false | pass, both layouts; see observation 1 |
| Escape presses „Rozumiem” (desktop: campfire step; phone: the discovery of the restored state) | keyboard Escape in the browser, DOM read | pass |
| Phone, menu „⋯” opened by a tap, then Escape twice at the campfire step: first closes the menu and leaves the step (1), second closes the step (0) | tap + keyboard in the browser | pass |
| „Pokaż podpowiedzi od nowa” with the band still standing: the step „Odkrycie” stands at once, with the menu „Konto” still open and also after it closes | menu clicks in the browser (desktop with mouse, phone with taps), DOM read | pass, but see difference 2 |
| Side observation | see below | — |

Screenshots (every step in both layouts, made-up account only, no address visible), commit `1cefc57cb8abdbac03b140b627d33f32d5860c39` of `github.com/mariusznazar/screenshots`, branch `loop2/samouczek`, directory `loop2/samouczek/`, files `w31-<desktop|phone>-<nn>-<name>.png`: `01-discovery`, `02-chill`, `03-discovery-names-campfire`, `04-campfire`, `05-restored-discovery`. Link form: `https://github.com/mariusznazar/screenshots/blob/1cefc57cb8abdbac03b140b627d33f32d5860c39/loop2/samouczek/w31-desktop-01-discovery.png?raw=true` (replace the name). The record keeps no image.

What I did not check: the mockup side by side as images (I compared in words with `samouczek.html` lines 314 and 326–342); 1100 px; Firefox/Edge; the step at a fast pace; the steps „Niezapisane zmiany” and „Pomarańczowy pasek” and the second place of the campfire in the editing (other slices); a map run that ends while a step stands (the tracker's cases).

### Differences from the mockup (named, each)
1. The mockup's step of the chill lights the whole body row (`body`); the slice and the task (item 8) light the card of temperature (`temperatureCell`), so the step lights only that card.
2. Titles and texts follow the task's table, not the mockup (`„Ala marznie”` → „Postać marznie”; „Grzeje ją ogień” → „Grzeje ją na przykład ogień”).
3. The mockup draws its frame inside its scrolling app (`position:absolute`); the real one is fixed to the window, from an earlier slice. The mockup has no step for a discovery or the campfire (nothing to compare).

### Difference between the slice and a decision, and observations (not corrected)
1. Observation: at the chill step the page scrolls its element toward the middle (earlier slice), so the header with „Pauza”/„Wznów” leaves the window (header top −163 px on desktop, −42 px on the phone) while stays in reach one scroll away and uncovered; the frame never lies on it. If "uncovered" is meant as "in view", that is the shared step's scroll, not this slice's.
2. Difference: D-528's *complies* line says the step of a discovery stands "once the menu „Konto” closes", while the slice's goal says "stands at once". Today the menu bar never reports `accountMenu: true` to the tracker (`rg accountMenu src` finds only the tracker; `tests/view/tutorial-paths.test.mjs` and `tutorial-tracker.test.mjs` report it by hand), so the step stands at once under the open menu, which is in reach, since a step of a later moment is not modal. The report belongs to the menu bar's slice (`src/browser/view/menu-bar.tsx`, outside my *Change*); I touched nothing there.
3. Observation: on the phone the frame of the chill step stands under the temperature card over the second row of the body cells („Zdrowie”, „Energia natury”), and on the phone the frame of the chill step lies over the band of the discovery (60 200 px²) while that band stays; neither is the lit element, so neither breaks the requirement.

## Choices (way rejected, cost if wrong)
- The temperature card is marked through the existing `data` of `CellParts` (`data-tutorial`), in `cellParts`, for the cell with the id `temperature`. Rejected: a wrapper element in the body row (slice 30 met the same and had to drop it, since the row's structure is asserted); cost if wrong: one entry to remove.
- One commit for marks and test (the test was seen failing first).
- The test harness (store, run screen, layer, `doing`, `refused`, `PANEL_CONTROLS`, `onScreen`) repeats about 90 lines of `tests/view/tutorial-first-run-steps.test.mjs` (slice 30). Merging them needs a helper file outside my *Change* list; named below, not merged. `onScreen` here differs by the `phone` option and the page layout.
- No move of code ahead of a size threshold was needed (the size test passes).

## Reaches beyond the handoff
- `foundations/decisions.md` D-526, D-528, D-529 and D-482 read whole in their ranges, to quote them; D-482's *Verification* line for the chill read for the case. The handoff names D-482 and others as "numbers the foundation step wrote", D-526/D-528/D-529 among them.
- Read for the marks and cases: `src/browser/view/tutorial-layer.tsx`, `tutorial-tracker.ts`, `tutorial-moments.ts`, `controls/tutorial-reach.ts`, parts of `controls/react-tutorial-step.tsx`, `run-header.tsx`, `run-screen.tsx`, `world-area.tsx`, `src/browser/sim/data/hints.ts`, `sim/hints.ts`, the tests `tutorial-first-run-steps`, `tutorial-moments`, `tutorial-step-reach`, `run-screen-phone` (parts), `discovery-band` (parts), and `.claude/skills/loop2-play/compose-state.mjs`.

## Other places that state what changed
- Searched (all tracked files outside `.the-way`, `rg -U`): `temperatureCell`, `discoveryBand`. Found: only the data (`hints.ts`), the tracker, the moments, the layer and their tests, the two sources I changed and my test; none states that the band or the card carries no mark.
- Named, not changed: `src/browser/view/body-row-cells.tsx` module comment lines 8–9 ("What the screen gives it for the place under the cells, its hints (D-482) …") and the dead `underCells` prop, still exercised by `tests/view/body-row-explanation.test.mjs:75` — already named by slice 30; `src/browser/view/now-rows.tsx` dead `underNow` — slice 30.
- Code taken over: the test harness above is a repeat of `tests/view/tutorial-first-run-steps.test.mjs:32–138` (outside my *Change*). Repeat named, not merged; a shared helper (for example `tests/view/run-screen-tutorial.mjs`) would hold `onScreen`, `doing`, `refused`, `PANEL_CONTROLS`. No drift except the `phone` option.

## Unread material
- `guidelines/styleguide-browser-view.md` (173 KB): not read whole; I read nothing of it in this slice beyond what the foundation check enforces. The sections on hints, the screen of a map run and the shared controls' states were not opened; the walk and the tests found nothing contradicting them. A rule there may still apply.
- `guidelines/testing.md` (108 KB) and `guidelines/coding-browser-module.md` (32 KB): not read whole; I followed the patterns of the neighbouring tests (D-264, D-268, D-88, expected values written out) and the headers of those tests. `guidelines/coding.md` and `src/browser/AGENTS.md`: read whole.
- `.claude/skills/loop2-play/SKILL.md`: lines 1–290 and 400–545 read; 290–400 (console, chronicle) not.
- The task `task-frozen.md`: lines 28–127 read; the rest not. `samouczek.html`: lines 314 and 326–345 and a grep of the moments, not the whole file.
- Foundation "rows 33, 37, 44" of the handoff: no file or table is named for the rows; I took them as D-526 (one at a time), D-528 (a moment that lasts) and D-529 (Escape), read whole.

## Searches not found or unclear
- "Foundation entries, rows 33, 37, 44" under *Read* names no file; unclear which entries are meant (I read D-526, D-528, D-529).
- Rows 9, 13 and 21 of *Settlements to record* copied in the handoff match D-526, D-528 and D-529.

## Working copies
- `.runs/executor-31/` (compose script, state JSONs, send and measure scripts, the log of `npm run local`) and `.runs/executor-31-out.txt`: removed. `.runs/screenshots/` (the clone for the push): removed. `.playwright-cli/` of the worktree: emptied. The local game start: stopped (`npm run local:stop`, "Local starts stopped: 1"). The Playwright CLI session: closed. Nothing stands outside the worktree except the pushed screenshots.

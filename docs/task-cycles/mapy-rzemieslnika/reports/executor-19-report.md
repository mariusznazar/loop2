# Slice 19: the window of the end on the phone with many opened maps

**Status:** done with concerns (the three under "Concerns").

**Commits:** `54254243` (fix), `f2ced827` (test), branch `task/mapy-rzemieslnika`, not pushed.

**Files (added / removed):**
- `src/browser/run-screen.css` 29 / 1
- `src/browser/view/end-window.tsx` 18 / 11
- `tests/browser/end-window.test.mjs` 139 / 0 (new)
- `guidelines/styleguide-browser-view.md` 1 / 0

**What a player sees:** in the phone layout, with three or more „Otwarte: …” buttons, they scroll in a box of their own, two rows and half of the third (140 px). „Restart” with its warnings and „Zakończ” stand above the box. With one or two buttons, and on the computer, the window is as before.

## Concerns

1. **The threshold is three, so a map that opens three changes too.** `forest`, `forestDeep` and `forestPack` were read from the data: `forestDeep` and `forestPack` open three, `forest` two. On `forestDeep` at 360 × 740 the third button is now cut in half and the report is 192 px high; at 360 × 640 it is 92 px. The window of these maps without the box was not measured. Rejected: a threshold of four. Cost if wrong: one selector and one test case.
2. **A warning beside „Restart” leaves 70 px of report at 360 × 640**, in the window of `slopeScree` completed with a trip plan that names listed items (one „Otwarte” button, 170 px at 740). This is not caused by many buttons and I did not change it. No map that opens three or more has a `carryIn` or `keepsOut`, so a warning and the scrolling box cannot meet today.
3. **D-368 and D-370 say the buttons stay fixed at the bottom** (`foundations/decisions.md`, the last paragraph of D-368 and the body of D-370). The box stays fixed there, its content scrolls, and no *violates* example is met. Neither entry mentions a list that scrolls in itself. Whether to add a sentence is for the foundation step; I did not edit them.

## Adaptations of the plan

- `end-window.tsx` is not in the slice's *Change*. The advisor's point (1), „Restart” and „Zakończ” outside the scrolling area, needs a wrapper element around the „Otwarte” buttons. The wrapper is `display: contents` everywhere but the phone box.
- „at most about 30 %” of the screen: the box is a fixed 140 px (19 % of 740, 22 % of 640), so that half a button shows at both heights. Rejected: `30svh`, which cuts the button at an arbitrary place; 3.5 rows (192 px), which left about 73 px of report at 640.
- Point (2) of the advisor: the cut button only; no count of the opened maps.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/browser/end-window.test.mjs`, before the CSS (wrapper as `display: contents`) | 1 | the two phone cases fail: report 29.4 px at 740, 24 px at 640 |
| the same, after the CSS | 0 | pass |
| the same, with `:has(> :nth-child(3))` removed from the selector | 1 | the one-button case fails, `599 !== 543` |
| the same, final | 0 | 4 pass |
| `npm test -- tests/view/end-window-lines.test.mjs` | 0 | final |
| `npm test -- tests/view/end-window.test.mjs` | 0 | final |
| `npm test -- tests/view/end-window-game.test.mjs`, `entry-warnings`, `run-screen-phone-look`, `run-controls-look` | 0 | run before the last edit (a CSS comment and the browser test) |
| `npm test -- tests/browser/screen-layout.test.mjs` | 0 | 28 pass |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 | final |
| `npm test -- tests/invariants/test_browser_view_focus_outline.py` | 0 | |
| `npm test -- tests/quality/test_quality_invariants.py` | 1, then 0 | first run: Prettier layout of the new test file; fixed, final run 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | final |
| `npm test -- tests/quality/test_node_test_selection.py`, `test_source_tool_scope.py` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors, final |

The full gate was not run.

## Own-work check

The requirement most likely not met: a window with few buttons does not change on the phone. No test held it, so I added the case with one opened map and saw it fail with the selector broken (table above). The walk shows two buttons (`forest`) still standing without a box.

## The walk

Windows 11, the Chromium of Playwright CLI 0.1.22 without a window, `npm run local` at `https://127.0.0.1:61575`; phone 360 × 740 and 360 × 640 with touch, computer 1280 × 720. Made-up account at `example.test`. States: the team of `tests/browser/known-game.mjs` with a completion set on a sent run (`executor-19-probe-states.mjs` beside this report), and Zbocze played by the simulation to four minutes before its end (the probe of slice 13, hints marked shown) and finished in the browser.

| Case | By what | Verdict |
|---|---|---|
| Zbocze completed in the browser, eight buttons, 740 and 640 | run screen, DOM boxes | right: report 225 and 125 px; box 140 px; third „Otwarte” cut in half |
| „Restart” and „Zakończ” in sight outside the box | DOM boxes | right |
| A finger's swipe reaches the last button | touch events on the box | right: `scrollTop` 97, 194, 196 of 196; the window behind did not move the address |
| A tap on the last button opens its map | tap | right: `#/mapy/forestWolfTrail` (Playwright scrolled it into view) |
| Each button reached by keyboard, the focused one inside the box | the browser test, Tab | right |
| Nothing sideways, no text over a frame, touch areas at least 48 px | `phone-measure.js`, Zbocze at 740 and 640, the warning window at 640 | right, all lists empty |
| One opened map (`forestEdge`), 740 and 640 | DOM boxes, screenshot | right: one row with „Restart” and „Zakończ”; report 365 and 265 px |
| Two opened maps (`forest`) | DOM boxes | right: no box; report 253 and 153 px |
| Three opened maps (`forestDeep`) | DOM boxes | box applies; see concern 1 |
| Warning beside „Restart” (`slopeScree`) | DOM boxes | warning stands above „Zakończ”; report 170 and 70 px, see concern 2 |
| Computer: Zbocze, `forest`, `forestEdge` | DOM boxes, screenshot | right: no box, all buttons in sight, two rows on Zbocze |
| Side observation | screenshots | after the box is scrolled, the gap between „Zakończ” and the cut button above is 4 px instead of 8, the room left for the focus ring; nothing else seen |

**Not checked:** a real phone; Firefox and Edge (`:has` is used); a completion reached by playing a map from minute 0. The console had no errors at the end of the phone session and of the computer session; no console file was saved under `.runs/checks/`. No requirement is left to a later slice. Errors outside the task's scope: none seen.

## Screenshots for the request

Branch `loop2/mapy-rzemieslnika` of `mariusznazar/screenshots`, commit `507b5648f83806fce36535a402948b347d63c2aa`.

- `![The end window of Zbocze on the phone](https://github.com/mariusznazar/screenshots/blob/507b5648f83806fce36535a402948b347d63c2aa/loop2/mapy-rzemieslnika/slice19-okno-konca-zbocza-telefon.png?raw=true)`
- `![The end window of a map that opens one map](https://github.com/mariusznazar/screenshots/blob/507b5648f83806fce36535a402948b347d63c2aa/loop2/mapy-rzemieslnika/slice19-okno-konca-jedna-mapa-telefon.png?raw=true)`

## Other places that state what changed

Searched for "do not scroll", "stay fixed", "stay in sight", "buttons stay" and the Polish wording about the buttons.
- Changed: the header comment and the comment of `EndWindowButtons` in `end-window.tsx`; the header comment of the window in `run-screen.css`; a new line in the styleguide, "The screen of a map run".
- Named only, outside my *Change*: `foundations/decisions.md` D-368 and D-370 (concern 3).
- No repeat of code was taken over.

## Unread material

`foundations/part_map.md`: the `browser-view` entry and the head of `build-tools` only. `guidelines/styleguide-browser-view.md`: the sections the *Read* names, not the whole file. Everything else named was read.

## Reaches beyond the dispatch

`task.md` whole; `end-window.tsx`, `end-window-lines.ts` (`wayOnButtons`), `saved-game.ts` (the reading of a completion), `tests/browser/` (helpers and `screen-layout.test.mjs`), `phone-measure.js`, `.the-way/task-cycle/change/ui_check.md`, the probe of slice 13; D-370 beside D-368.

## Searches not found or unclear

„with few buttons” in the advisor's point (3) gives no number; see concern 1.

## Working copies

All under `.runs/executor-19/` (scripts, states, screenshots, a clone of the screenshots repository) and loose `.runs/executor-19-*.txt` logs; `.playwright-cli/` in the worktree's root. All removed by full path; no git worktree was made. The local start was stopped. `.runs/local-start/` is left as the tool leaves it.

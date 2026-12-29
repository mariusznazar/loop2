# Author report: the large map in a window

**Status:** done with concerns (the two concerns stand under "Problems as observed").

## Files and commits

Commit: `54455f7043d2b99f951883e9f00c5e13859ed943` "feat: :sparkles: open the drawing of the map large in a window", on `task/powiekszenie-rysunku-mapy`, not pushed.

| File | Added | Removed |
|---|---|---|
| src/browser/view/map-card.tsx (new) | 165 | 0 |
| src/browser/view/world-area.tsx | 23 | 17 |
| src/browser/view/run-screen.tsx | 21 | 0 |
| src/browser/view/run-entry.ts | 3 | 1 |
| src/browser/view/over-screen.tsx (comment) | 2 | 2 |
| src/browser/run-screen.css | 68 | 1 |
| src/browser/over-screen.css (comment) | 2 | 2 |
| tests/view/map-window.test.mjs (new) | 361 | 0 |
| tests/view/world-area.test.mjs | 3 | 3 |
| tests/view/world-goods-look.test.mjs | 3 | 1 |
| tests/view/world-goods.test.mjs | 1 | 1 |
| foundations/decisions.md | 24 | 0 |
| guidelines/styleguide-browser-view.md | 7 | 5 |

## Foundation entries

- **D-1100** (new decision), rows 1-3.
  - EN: On a computer a small "Powiększ" button by the drawing of the map opens it large in a window over the screen while the run goes on; a phone has neither, the drawing takes the width of its card; the end-of-run window closes the map window and a discovery does not.
  - PL: Na komputerze mały przycisk „Powiększ” przy rysunku mapy otwiera dużą mapę w oknie, a wyprawa toczy się dalej; na telefonie nie ma przycisku ani okna, rysunek bierze szerokość swojej karty; okno końca zamyka okno mapy, odkrycie nie.
- **Styleguide, rule "A block over the screen closes where the click lands"**, row 4. D-1100 added to its Decision list.
  - EN: The window of the large map is one of the blocks that a click outside closes, and that click acts where it lands.
  - PL: Okno dużej mapy należy do bloków, które zamyka kliknięcie poza nimi, a to kliknięcie działa tam, gdzie trafiło.
- **Styleguide, rule on control heights**, the cycle's.
  - EN: The small button also stands as "Powiększ" in the heading row of the map drawing.
  - PL: Mały przycisk stoi też jako „Powiększ” w wierszu nagłówka „Rysunek mapy”.
- **Styleguide, "The screen of a map run"**, the cycle's: a new rule, `map-card.tsx` in the file list, D-1100 in the Decision list.
  - EN: The map window looks like "Autorzy grafiki", has no fixed side, and the tile line keeps its room while empty.
  - PL: Okno mapy wygląda jak „Autorzy grafiki”, nie ma stałego boku, a linia kafelka trzyma miejsce także pusta.

## Checks

The test file was written before the code but was first run after it, so no failing run came before the implementation. That the tests catch their breaks was shown by probes on the compiled `map-card.js` (the built file was restored after each), each run as `node --test tests/view/map-window.test.mjs`:

| Break | Result |
|---|---|
| mark of the tile under the cursor not cleared at close | 6 failed |
| the end-of-run window not closing the map window | 1 failed |
| no reset of the open state at all | 2 failed |
| `leave()` doing nothing | 2 failed |
| focus not moved to the screen at the phone layout | 1 failed |

| Command | Exit |
|---|---|
| `npm ci` (shared queue) | 0 |
| `npm run build` | 0 |
| `node --test --test-concurrency=2 "tests/view/*.test.mjs"`, first run | 3 tests failed (old card structure, see below) |
| the same with `"tests/quality/*.test.mjs"`, after the test changes: 4532 passed, 0 failed | 0 |
| `python -B -m unittest` (queue): test_styleguide_length, test_guideline_tables, test_function_and_file_size | passed; the run exited 1 because two other modules failed to import without `PYTHONPATH` |
| `PYTHONPATH=tests/quality python -B -m unittest test_source_tool_scope test_quality_invariants` (queue), 12 tests OK | 0 |
| after the last source edit (a redundant render condition removed): map-window, world-*, run-screen* tests, 127 passed; `prettier --check src tests`; `foundation_check.py` 0 errors | 0 |
| `check_instructions.py`: 0 error, 0 warn | 0 |
| `eslint src/browser tests/view` (before the last edit) | 0 |
| `node tests/quality/eslint-size-rules.mjs`: nothing over a threshold | 0 |

Not run: the full gate (`npm test`), by the handoff; `tests/browser/` and the Python tests of the gate not named above, left to CI on the request.

Changed existing tests, cause: requirement 1 puts the button in the heading row, so the heading and the button share a row element.
- `world-area.test.mjs` (three lists) and `world-goods.test.mjs` (one list): `part-name` of the drawing card is now `world-map-heading`.
- `world-goods-look.test.mjs`: for that one name the step of the scale under it is read on the row, not on the `h3`.

## Own-work check

The requirement I judged most likely unmet: requirement 7, the phone drawing and the tile line standing whole under the sticky tab bar (jsdom lays nothing out). Check: in the browser, tap a tile, scroll the drawing under the bar, read the bottom of the line against the window height. It showed the line on screen at 360 x 740, 360 x 640, 740 x 360 and 1279 x 720.

## Walk through the running product

The change alters what a player sees. Where: Windows 11, the Chromium of Playwright CLI, headless, `npm run local` at `https://127.0.0.1:60229`, a made-up account, composed game states on the 6 x 6 map "Las — matecznik".

| Case | By what | Verdict |
|---|---|---|
| "Powiększ" at the right of the heading | screen at 1280 x 720 | passed |
| window, heading, whole drawing and line with no scroll, focus on the window | measured: window 648 x 576, drawing 549 x 464, scroll 0, tile 85 px wide | passed |
| drawing grows with the browser window | 1280 x 560: 403 x 340; 1920 x 1080: 879 x 742; 2560 x 1300: 1081 x 912; scroll 0 each | passed |
| hover marks both drawings and the table row, line shows the numbers | page state | passed |
| Escape, "✕", second press (keyboard) close it, focus on "Powiększ", no mark left | page state | passed |
| click outside closes and acts ("Wznów" resumed the run) | page state, clock | passed |
| drawing in the window follows the running map run | equal to the small drawing 2.5 s later | passed |
| browser "back" and a menu link close it; it does not come back | page state, `goBack`/`goForward` | passed |
| discovery leaves it open | run until the first discovery | passed |
| death closes it, focus on the end window, "Powiększ" works after | page state | passed |
| phone layout: no button, no window; focus on the screen after the resize; no window back at 1280 | resize to 1100 x 800 and back | passed |
| phone drawing stretched, line under the tab bar on screen | 360 x 740 with touch: drawing 318 x 270, tile 48 px | passed |
| `phone-measure.js` on the tab "Plecak" at 360 px | no side scroll, no text over a frame, no small touch area | passed |
| side observation | console: 0 messages at the end of the computer session | see "Problems as observed" |

Not checked: a tap on a tile inside the window with touch in the computer layout (jsdom test only); a real phone; Firefox and Safari; a tile line that wraps to two lines in the window; a modal tutorial hint arriving while the window stands; the console of the phone session.

Fell wrong and corrected during the walk: nothing.

## Screenshots

- Computer window, 1280 x 720, a 6 x 6 map: https://github.com/mariusznazar/screenshots/blob/6b2b4cd7e698c816ab703fa72c0813fd9a7928b4/loop2/powiekszenie-rysunku-mapy/computer-window.png?raw=true
- Phone drawing, 360 px: https://github.com/mariusznazar/screenshots/blob/6b2b4cd7e698c816ab703fa72c0813fd9a7928b4/loop2/powiekszenie-rysunku-mapy/phone-drawing.png?raw=true

## Reaches beyond the dispatch

Comment-only edits in `over-screen.tsx`, `over-screen.css` and `run-entry.ts`, so that they name the new window. Nothing else.

## Working copies

All removed: `.runs/author/` (logs, probe scripts, a copy of the built `map-card.js`, the screenshots clone), `.playwright-cli/`, `.runs/checks/powiekszenie-console.txt`. The local start is stopped. `node_modules/`, `dist/` and the database under `.runs/local-start/` stay in the worktree as build and start products.

## Other places that state what changed

Searched: "Autorzy grafiki" (as the list of users of the shared block), "186", "shrinks", "drawing of the map", "rysunek mapy", "Powiększ", "mały przycisk".

- Changed: the header comment of `over-screen.tsx` and `over-screen.css`; the comment over `.world-goods` in `run-screen.css`; the module comment of `world-area.tsx`; the type comment of `RunScreen.leave` and the comment at `leave()` in `run-entry.ts`; the three places of the styleguide above.
- Named only, still true: D-515 and D-311 (what the tab "Plecak" and the screen hold); D-19 (the same interactions in both drawings); the comment in `styles.css` over `.terrain-drawing`; `loop2-play/SKILL.md` naming "Autorzy grafiki" as a browser test.

## Unread material

none

## Searches not found or unclear

none

## Choices

| Choice | Rejected | Cost if wrong |
|---|---|---|
| Open state lives in the card component; the screen says "left" through a ref (`RunScreen.leave()`), D-407: state of one screen lives in its component | the state in `run-screen-state.ts` | moving one flag and adding two controls |
| Window `min(90vh, 100vw - 16px)` x `80vh`, the SVG fits inside it | a fixed width; a width computed from each map's proportions | some empty room at the sides (about 33 px each at 1280 x 720) |
| The tile line in the window keeps one line of room while empty | the line appearing only on hover | none found; without it the drawing rescales under the cursor |
| Phone height limit `100svh - 8rem` | measuring the tab bar in script | a much taller tab bar would push the line off screen |
| At a turn to the phone layout the focus goes to the screen | leaving it on the page | none; the styleguide forbids focus falling to the page |
| "Powiększ" carries `aria-expanded`, as the resurrection plaque does | no state for the screen reader | one attribute |
| Only a mark made in the window is cleared at its close | clearing any hovered tile | a mark from elsewhere would vanish |
| Button rejections of the task (magnifier, new icon) recorded in D-1100 | leaving them out as not from rows 1-3 | two clauses to delete |

## Problems as observed

1. **A tutorial hint of a later moment lies over the map window.** With the window open, the hints "Niezapisane zmiany", "Postać marznie" and "Odkrycie" appeared, dimmed the window with the rest of the page and stood over part of it. Pressing "Rozumiem" also closes the map window, since it is a click outside it. In a new game discoveries are frequent, so a new player meets this. I changed nothing: the task and row 4 ask for close-on-click-outside, and the hints are D-529's. Seen in the screenshots of the walk, Chromium 1280 x 720.
2. **The icons of the enlarged drawings are no whole multiple of 16 px on screen.** The window scales the drawing about 2 times and the phone card about 1.14 times, while D-512 speaks of whole multiples so that a drawing stays sharp. The multiple holds in the drawing's own units, and the small drawing already shrinks in its column today. They looked sharp in both screenshots. No relation to D-512 is recorded.

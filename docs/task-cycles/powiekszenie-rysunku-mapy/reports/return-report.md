# Return report: the large map in a window

**Status:** done

## Files and commits

`b53c93dee2efe307dbc40573f0bbd90a71549617` docs: match the comments, tests and D-1100 to the large window of the map (on `e5605d8d4`).

| File | + | - | What |
|---|---|---|---|
| `foundations/decisions.md` | 2 | 1 | D-1100 *Verification* names one more unchecked part: a click outside acts where it lands |
| `src/browser/run-screen.css` | 2 | 2 | the header comment names the window of the large map |
| `src/browser/view/run-screen.tsx` | 3 | 3 | comments: two drawings share the marked tile, and a tap on either is the drawing's |
| `src/browser/view/terrain-drawing.tsx` | 1 | 1 | comment: the same |
| `tests/view/map-window.test.mjs` | 7 | 0 | two `decision:` lines of D-1100 on each of the first two cases; an assertion that the line of the window follows the map run |
| `tests/view/world-goods-look.test.mjs` | 1 | 1 | test name: the shrinking of the drawing is "on a computer" |

## Return step: where each settlement went

| Settlement | Place |
|---|---|
| rows 1, 2, 3 | D-1100 in `foundations/decisions.md`, section "Screen of a map run and the end-of-run window" |
| row 4 | `guidelines/styleguide-browser-view.md`, rule "A block over the screen closes where the click lands" |

No further settlement, choice, environment fact, glossary term or invariant found. The part map needs no change: `src/browser/view/map-card.tsx` falls under `src/browser/view/**` of `browser-view`.

**Mark of D-1100: `the cycle's`.** The author report gives it rows 1-3 and no mark. It holds more than the rows give (the pair of examples, the ways of closing, the leaving of the screen, the turn of the layout, the height of the phone drawing), and its pair stays for parts no test holds, so by `foundation_step.md` it is put before the human.

- EN: On a computer a small "Powiększ" button by the drawing of the map opens it large in a window over the screen while the run goes on; a phone has neither, the drawing takes the width of its card; the end-of-run window closes the map window and a discovery does not.
- PL: Na komputerze mały przycisk „Powiększ” przy rysunku mapy otwiera dużą mapę w oknie, a wyprawa toczy się dalej; na telefonie nie ma przycisku ani okna, rysunek bierze szerokość swojej karty; okno końca zamyka okno mapy, odkrycie nie.
- The added pair, word for word:
  - complies: at a page area of 1280 × 720 px the window of a map of 6 × 6 tiles showing the whole drawing and the line of the tile under the cursor with nothing to scroll, and at a page area 360 px wide the drawing as wide as the content of its card
  - violates: the window pausing the map run; the drawing in the window kept at its own size or at a fixed one; on a phone held upright a drawing so high that the line of a tapped tile is off the screen

## Parts and their checks:

D-1100, the only binding text the change writes. "map-window" is `tests/view/map-window.test.mjs`.

| Part | Invariant or test |
|---|---|
| "Powiększ" in the computer layout opens a window with the heading, the drawing of the same map and the line, on the screen of a map run | map-window: "„Powiększ” opens a window with the drawing of the same map, which takes the focus" and "a tile hovered or tapped in the window is marked on both drawings..." |
| the drawing and the line in the window follow the map run | map-window: "„Powiększ” opens a window..." |
| one marked tile with the small drawing and the table, hovered and tapped | map-window: "a tile hovered or tapped in the window..." |
| the window closes by „✕”, Escape, a second press, a click outside, leaving the screen | map-window: "the window closes by {way} and leaves no tile marked" (five cases); "in the game the window goes when the address leads to another screen..." |
| it closes at the turn to the phone layout | map-window: "the phone layout has no button and no window...", "a layout the screen draws first still closes the window for good" |
| it closes as the end-of-run window opens | map-window: "the end-of-run window closes the window of the map..." |
| only „Powiększ” opens it again; a closed window leaves no mark | map-window: "after leaving the screen only „Powiększ” opens the window again", the phone, layout and end-of-run cases, the five closing cases |
| in the phone layout no button and no window | map-window: "the phone layout has no button and no window..." |
| place and look of the button and of the window, the button small | unchecked |
| sizes of the window and of the drawings in both layouts, no fixed side, no scroll at 1280 × 720, the phone height | unchecked |
| the map run goes on at its pace with the window open | unchecked |
| a discovery leaves it open | unchecked |
| a click outside acts where it lands | unchecked |

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm run build` | 0 | |
| `node --test --test-concurrency=2 tests/view/{map-window,world-goods-look,world-goods,world-area}.test.mjs` | 0 | 45 pass |
| `npx --no-install prettier --check src tests` | 0 | clean |
| `npx --no-install eslint` on the four changed code and test files | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |
| `heavy.py -- python -B -m unittest test_function_and_file_size` (with `PYTHONPATH=tests/quality`) | 0 | 2 pass |
| `heavy.py -- node --test "tests/quality/*.test.mjs"` | 0 | matched no file, 0 tests; not a check |

Not run: the full `npm test` and `tests/browser` (the computer's rules leave the full gate to CI), the rest of `tests/view` (this step changes comments, a test name, one assertion and lines in the four files above), the rest of `tests/quality`.

## Own-work check

The requirement: what the foundation, comments, test names and guidelines state matches the code. The check: D-1100 read sentence by sentence against the cases of map-window, and the multi-line search below. It showed one unchecked part not named (now named) and the comments and test name above (now corrected).

## Walk

This step alters no behaviour a user sees: it changes comments, tests and one *Verification* line.

## Reaches beyond the dispatch

Read `task-cycle/skill/request_template.md` around the word *Return step*, to see what the request takes from this report; D-311, D-368, D-396, D-512 and D-19, and D-529 and D-40 by sentence, to compare them with the window.

## Working copies

`.runs/author/` of the worktree (three edit scripts and the logs of build and tests): removed by its full path before this return.

## Other places that state what changed

Searched by `rg -U` over the files git lists, without `.the-way`: `marked\s+tile`, `anywhere\s+but\s+on`, `rysun\w*\s+mapy`, `under\s+the\s+drawing`, `card\s+of\s+the\s+drawing`, `drawing\s+takes\s+the\s+width`, `drawing ... (shrinks|stands in a card)`; and by the new names (`Powiększ`, `map-window`, `MapCard`, `large map`) in `foundations`, `guidelines`, `.claude`, `README.md`, `tests/browser`, `scripts`.

- Changed: the header comment of `src/browser/run-screen.css`; the two comments of `src/browser/view/run-screen.tsx`; the comment of `src/browser/view/terrain-drawing.tsx`; the test name in `tests/view/world-goods-look.test.mjs`.
- Left, still true: "the line under the drawing" and "the area under the drawing" (D-19, D-311, comments, tests, `README.md:105`); the single drawing of D-19 and D-512, whose sentences hold for the large one too.

## Unread material

`task-cycle/change/SKILL.md`: sections 1 and 6 read in this step, not the whole file again. `task.md`: from *Settlements to record* to its end read again in this step.

## Searches not found or unclear

none

done with concerns

# Report of the executor of slice 7 — the block over the screen, a shared part of the view

Slice base `f5e8375d`, branch `task/siedziba-i-postac`. The concerns are listed under "Concerns": two choices the
plan leaves open that the orchestrator should see, and the checks that stay with later slices.

## Commits

- `74ab80d9` test: the 25 cases of `tests/view/over-screen.test.mjs`, with empty stubs of `over-screen.tsx` and
  `over-screen.css` and the `<link>` in `index.html`, so that the cases reach their assertions.
- `139dd57f` test: whole sentences of D-503, D-396 and D-499 in the `decision:` lines (the foundation check wants a
  quotation to begin a sentence), the focus helper of a block that takes the focus, whitespace of the
  stylesheet's values collapsed.
- `adb1a374` feat: `src/browser/view/over-screen.tsx`, `src/browser/over-screen.css`, ten tokens in
  `src/browser/tokens.css`.

Files changed against the base (added lines): `src/browser/view/over-screen.tsx` 273, `src/browser/over-screen.css` 127,
`src/browser/tokens.css` 12, `src/browser/index.html` 1, `tests/view/over-screen.test.mjs` 887. Nothing removed.

## What the part is (the interface the later slices take)

`OverScreen({ opener, label, onClose, place, sheetOnPhone, closeButton, takesFocus, className, children })`, plus
`phoneLayout()`, `windowPlace(input)`, `PHONE_BELOW`.

- `opener` — a `RefObject` to the control that opened the block; the window stands beside it, the focus goes back to it.
- `place` — `"beside-anchor"` (default, 300 px window) or `"middle"` (credits' window; Slice 9 gives its width, radius and
  padding through `className`).
- `sheetOnPhone` — in the phone layout the block is a sheet over a layer (details of an item, credits); left out, it
  stays a window in both layouts (the explanation of the plaque, Slice 10).
- `closeButton` — „✕” (`ReactButton`, variant `close`, label „Zamknij”) in the upper right corner, outside the scrolling
  part. A screen that uses it must leave room for it at the right of its first line (the part does not pad the content).
- `takesFocus` — the block takes the focus at its opening (credits' window and sheet); left out, the focus stays on the opener.
- The block is drawn into `document.body` by a portal, so its place is a place of the page; the screen unmounts it when `onClose` is called.
- How a screen must treat clicks (read this in Slices 10 and 12): the part listens in the capture phase of the
  document, so a click on another control that opens its own block closes the first one before the other acts. A click on
  `opener` is never taken for a click outside: the opener itself toggles, keeps open (tile of the chest: set its details,
  never toggle) or moves. A control that must leave the block open needs nothing else.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/over-screen.test.mjs` (final, at `adb1a374`) | 0 (25 cases pass) |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 |
| `npm test -- tests/invariants/test_design_token_sources.py` | 0 |
| `npm test -- tests/invariants/test_browser_view_focus_outline.py` | 0 |
| `node node_modules/prettier/bin/prettier.cjs --check` on the five changed files | 0 |
| `node node_modules/eslint/bin/eslint.js src/browser/view/over-screen.tsx tests/view/over-screen.test.mjs` | 0 |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 1, 48 errors, none in a file of this slice (see below) |

`npm ci`: not needed, `node_modules` stood in the worktree. The product's full gate (`npm test` with no file): not run, as the cycle holds it back.

### The failing run first (slice.md: result on the base)

The test file does not exist on the base `f5e8375d`, so there is no base result for it. The cases were written
first against empty stubs (`OverScreen` drawing nothing, `windowPlace` returning the scroll, `phoneLayout` returning false):
`npm test -- tests/view/over-screen.test.mjs` exit 1, 25 of 25 failed, each on an assertion (for example
`expected {"left":100,"top":364}, got {"left":0,"top":0}`, `expected true, got false` for the layout at 1279 px,
`expected "var(--panel)", got null` for the stylesheet). The output is in
`.runs/task-cycles/siedziba-i-postac/reports/executor-7-red-run.txt`. After the code: 21 passed, 4 failed, three of the four
for faults of my own cases (the helper `draw` took the focus back from a block that takes it; a flattened-rules helper; the
newline in a wrapped `padding` value), fixed in `139dd57f` (test-only), then 25 of 25.

### The three invariants' tests seen failing (break, run, restore)

Not changed by this slice, but shown failing on a deliberate break of the new files and restored before the commit:
- `test_browser_view_token_values.py`: `.over-screen-close { padding: 7px; }` appended to `over-screen.css` — exit 1,
  `src/browser/over-screen.css: line 129: padding: the length 7px`; restored, exit 0.
- `test_design_token_sources.py`: the `Source:` comment taken off `--sheet-handle-radius` — exit 1,
  `the declaration '--sheet-handle-radius' has no comment after its `;` on that line`; restored, exit 0.
- `test_browser_view_focus_outline.py`: `.over-screen-close:focus-visible { outline: none; }` appended — exit 1; restored, exit 0.

### Foundation check (not a pass)

`foundation_check.py` exits 1 with 48 errors. After my fixes none names `over-screen.test.mjs`, `over-screen.tsx`,
`over-screen.css`, `tokens.css` or `index.html`. The 48 stand in other slices' files (`tests/view/headquarters-screen.test.mjs` 16,
`character-screen.test.mjs` 12, `account-screen.test.mjs` 4, `character-gear-pick.test.mjs` 4, and others) and one in
`foundations/invariants.md:1218` (`loop2-container-sprites`: its sentence is changed, no file citing it changed). They
are quotations of changed entries in tests that later slices move; none comes from this change. Full output:
`.runs/task-cycles/siedziba-i-postac/reports/executor-7-foundation-check.txt`. Not run on the base separately.

## Own-work check (WAY-164)

Requirement of my slice most likely not met: that a click outside "acts where it landed" without breaking the cases the
task puts next to it — a click on another tile opens its details at once, a second click on the open tile leaves them
open, a second click on the plaque closes — and that the opening click does not close the block it opens.
These depend on the order of two listeners, so I wrote cases for them (`a click on another opener shows its block at once…`,
`a click inside the block, and a click on its opener, leave the closing…`) and then mutated the code:
- the document listener in the bubble phase instead of the capture phase: 2 cases fail;
- the opener not excluded from "outside": the opener-toggle case fails;
- the threshold `<= 1280` instead of `< 1280`: 2 cases fail;
- room below taken as holding with `>` instead of `>=`: the placement case fails;
- the scroll of the sheet's own content no longer excluded: the scroll case fails.
Each mutation restored and the final run is 25 of 25 (exit 0).

## Reaches beyond the handoff

- `guidelines/styleguide-browser-view.md` ranges: the plan's ranges for "Skrzynka", the body row and "Menu bar" had moved
  (the foundation step added text); I found the sections by heading (`The section „Skrzynka” of Siedziba` at 2810–2935, the
  menu at 1205–1287, `A change is checked in both layouts` at 955) and read them whole. No other reach.
- `D-396`, `D-499`, `D-503` — each read whole from the log; D-503 and D-499 are named by *Foundation entries* / the plan's *Read*,
  D-503 (row 2 of the handoff table) is in the handoff, so this is no reach.

## Choices (way rejected, cost if wrong)

1. **The time of the slide: 200 ms, `ease-out`**, in `@media (prefers-reduced-motion: no-preference)` with the source in the comment
   beside it ("the agent's choice, which the task leaves to it"). The task asks for the time in the rule and its source in a
   comment but gives no value, and the mockup draws no motion. Rejected: 150 ms of the collapser (a turn of a chevron, not a
   panel moving its own height). Cost if wrong: one number in one rule. **Name it in the request as a value the agent chose**
   (styleguide, "Every value with its source").
2. **The gap of 8 px is a constant in TypeScript** (`GAP = 8` in `over-screen.tsx`, commented as the step `--space-s`), because
   the choice between "below" and "above" needs the number in the arithmetic of the place. Rejected: reading the gap from the
   computed style of the block (`margin` from `--space-s`) — jsdom does not resolve `var()`, so the case of the place would
   need the whole token file loaded and the arithmetic would depend on a parsed string. Cost if wrong: the token and the
   constant can drift apart if `--space-s` ever changes; a change of the step would have to touch the constant too. The
   token-values invariant does not see it (it reads string literals).
3. **Layout read from `window.innerWidth < 1280`** (exported `PHONE_BELOW`, `phoneLayout()`), which is the width a
   `@media (width < 1280px)` block reads; the resize listener compares the layout at the opening with the one now.
   Rejected: `matchMedia`, which jsdom lacks, so every case would stub it, and `document.documentElement.clientWidth`, which
   is smaller than the media query's width where a scrollbar stands. The page area for the "no further right than the area allows"
   is `document.documentElement.clientWidth`.
4. **Focus after a close that is no act on the block** (page scroll, change of layout): the focus is given to the opener only
   where it stood on the block or on nothing; else it stays. The task names the focus after „✕”, Escape, the layer and a click
   outside only. Cost if wrong: one rule in `closeKeepingFocus`.
5. **Portal into `document.body`** with `position: absolute` in the coordinates of the page (scroll added) for the window beside
   its anchor, so it "moves with its anchor" without a positioned ancestor to look for. Rejected: rendering inline next to the
   anchor — the containing block would depend on the screen that uses the part. Cost: the tab order puts the window at the end
   of the page; the screens that need it next to its opener would have to move the focus into it (`takesFocus`).
6. **Class names**: `over-screen`, `over-screen-window|sheet|middle`, `over-screen-layer|content|close`; every selector of
   the part stands alone in its rule (no selector lists), so the cases read it.
7. Tokens added (all with source `siedziba.html`, line given in each): `--over-window-width` 300 px, `--over-window-padding-block` 14 px,
   `--over-window-padding-inline` 16 px, `--radius-sheet` 16 px, `--sheet-padding-top` 20 px, `--sheet-padding-inline` 16 px,
   `--sheet-padding-bottom` 24 px, `--sheet-handle-width` 40 px, `--sheet-handle-height` 4 px, `--sheet-handle-radius` 2 px. The
   window's radius is the existing `--radius-block` (8 px), the gap and the handle's margins are steps of the spacing scale, the
   handle's colour is `control-border`. Two pairs carry the same number under different names (`--over-window-padding-inline` and
   `--sheet-padding-inline`, 16 px); kept apart because they are different places, as the file does elsewhere.

## Concerns (why "done with concerns")

- **Not checked in a real browser, and not meant to be in this slice.** No screen uses the part yet (handoff: Walk: none), so
  the real focus after a click outside, the real hit of the layer, the position of the window above and below its anchor in
  a real window, the slide and the 80 % height with a scrolling content were not looked at; jsdom has no layout. The checks of
  both layouts (`loop2-play`, Chromium at 1280 × 720 and at 360 wide) belong to Slices 9, 10 and 12, the first that draw the part.
- The `„✕”` is absolute in the corner and the part does not pad the content, so a screen with text at the top right must leave
  room for it (named in "What the part is").
- Two things in the plan's text I could not match to the code: the plan says the layer is under the sheet "over the whole
  visible screen"; I draw it `position: fixed` over the window of the browser, not over the scrolled page, which is what "visible" gives.

## Walk

None: nothing a user sees changes in this slice (no screen draws the part). The requirements left to later slices: the walk of the
window and the sheet (Slices 9, 10, 12).

## Reach of other places — "Other places that state what changed"

Searched (from the root, over the files git lists, without `.the-way`, whitespace-tolerant): the other places that list the game's
stylesheets (`knowledge-screen.css`), the tokens of the item tile (`item-tile-size`), and the words "block over the screen". Found:
- the `<link>` list lives in `src/browser/index.html` only (changed); `tests/view/game-stylesheets.mjs` reads it from there, so nothing else lists the sheets;
- `guidelines/styleguide-browser-view.md:2819-2825` already names `over-screen.tsx` and `over-screen.css` (written by the foundation step);
- `guidelines/coding-browser-module.md`, table *Files of this kind*: lists the files of `src/browser/view/`, and `over-screen.tsx` has no row.
  The rule of that file says a file added after the last audit of the table has no row and is no exemplar, so I left it; outside my *Change* in any case.
- the comment of `.button.close` in `src/browser/styles.css` (around line 1076) speaks of "the other blocks" — still true, nothing to change.

## Unread material

None. The plan's ranges of the styleguide had moved; I read the sections whole by heading (see "Reaches"). `foundations/decisions.md` D-285,
D-396, D-408, D-421, D-40, D-499, D-503 read whole; `guidelines/testing.md` read whole in two pages; the mockup `siedziba.html` lines 125-149 and 295-350 read.
Not read: `task.md` outside the ranges the handoff names (as `slice.md` has it).

## Searches not found or unclear

- The plan's range "`guidelines/styleguide-browser-view.md:2643-2680` The section „Skrzynka” of Siedziba" now points into "The picture band of
  Siedziba" (the foundation step moved the text); the section stands at 2810–2935. Found by heading.
- "the layout read as the part reads it" (the plan): the part had no existing reader of the layout in TypeScript (only the
  `matchMedia` of the reduced-motion setting in `game-view.ts`), so the reading is new (choice 3). The task's text does not say which function reads it.

## Working copies

`.runs/executor-7/` held probe scripts, saved test outputs and copies of good files for the mutation runs. Removed in full
(`rm -rf .runs/executor-7`). Kept in `reports/`: `executor-7-red-run.txt` and `executor-7-foundation-check.txt`. The tree is clean.

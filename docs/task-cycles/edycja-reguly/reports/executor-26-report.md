# Executor report — slice 26, task "edycja-reguly"

**Status:** done with concerns

The concerns are: (1) one of the two drag cases of `tests/view/program-panel.test.mjs` the handoff asked me to make pass still fails, at a click on „+ grupa”, which no part of my *Goal* names (details under "Checks"); (2) the choice of writing the pointer's place in px from TypeScript and the dims in `%` (choices 3 and 4 below), which a reviewer may read against `src/browser/AGENTS.md`.

## Commits

- `cfe2ef0e` feat: drag a rule by its whole row and a group by its whole header on the pointer events, with no library …
- `ef3103d5` fix: lift the dragged row in a layer of the list under the line „tu wyląduje” … (a fault the walk found, see "Walk")

## Files changed (base `81c4bdcb` → `ef3103d5`)

| File | Added | Removed |
|---|---|---|
| `src/browser/view/rule-drag.ts` | 405 | 173 |
| `src/browser/view/rule-row.tsx` | 45 | 91 |
| `src/browser/view/rule-list.tsx` | 34 | 33 |
| `src/browser/program-panel.css` | 91 | 15 |
| `tests/view/program-panel.test.mjs` | 1 | 0 |

What the code does now:

- `rule-drag.ts` — `useRuleDrag` follows a press of a row or header (`press`, on `onPointerDown`) through listeners on the document: mouse and pen drag past 5 px, touch after a 400 ms hold (global `setTimeout`), a finger moving more than 8 px before the hold ends the press; `pointercancel` and Escape end it with no move. Places are measured live from the rows: before each other rule and at the end of each group (under its last other row, or under its header where none is drawn, so folded and empty groups too); for a group, before each other group and after the last. The nearest place in height wins wherever the pointer is. A copy of the row or header (`cloneNode`, with `data-rule`, `data-group`, `tabindex`, `aria-current` removed, `inert`, `aria-hidden`) lifts at the pointer in an empty layer the list draws; the page scrolls by `scrollingElement.scrollTop` on animation frames while the copy is within 48 px of a window edge, `ceil(16 × depth / 48)` px a frame, 16 at most. A `touchmove` listener (`passive: false`) stands on the list from mount and cancels moves while a drag stands. The click after a drag is swallowed in the list's capture phase when it lands in the dragged row; the context menu is prevented during a press.
- `rule-row.tsx` — the handle `⋮⋮` and all handlers of the browser's drag are gone; rows and headers take `onPointerDown`; „⠿” (`Grip`, `aria-hidden`) stands before the number in rows and headers; the dragged row gets `lifted`, a dragged group's section gets `lifted`. `DropLine` left this file.
- `rule-list.tsx` — draws one `DropLine` (absolute, `top` from the drag), the empty `rule-drag-layer`, `onClickCapture`/`onContextMenu` of the drag; the list no longer passes `panelHost` to the drag.
- `program-panel.css` — rows and headers: `cursor: grab`, `user-select: none`, `-webkit-touch-callout: none`, `touch-action: pan-y pinch-zoom`; `.rule-grip` hidden, visible under the pointer, and in the phone block always at `opacity: 60%`; `.lifted` at `opacity: 35%`; `.rule-drag-lift` (fixed, `panel`, `accent` frame, left edge at `--bar-width`, `--radius-control`, `rotate: -1deg`, z-index 3); `.rule-list { position: relative }`; `.drop-line` absolute over the rows, z-index 4, its label at the right on `panel`; `.rule-dragging` cursor; comments updated; `.drag-handle` removed.
- `tests/view/program-panel.test.mjs` — `box` gives `configurable: true` (see "Changed test").

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/rule-drag.test.mjs` (base `81c4bdcb`) | 1 | 9 pass, 46 fail (by design, Slice 22) |
| `npm test -- tests/view/rule-drag.test.mjs` (first run after the code) | 1 | 15 pass, 40 fail: `event.target instanceof Node` threw, `Node` is no global of the test page; changed to `Element` |
| `npm test -- tests/view/rule-drag.test.mjs` (final, after `ef3103d5`'s change) | 0 | 55 pass |
| `npm test -- tests/view/rule-editing.test.mjs` (final) | 0 | 19 pass (base: 19 pass) |
| `npm test -- tests/view/rule-signs.test.mjs` (final) | 0 | 6 pass (base: 6 pass) |
| `npm test -- tests/invariants/test_browser_view_framework.py` | 0 | 9 tests OK |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | OK; no function or file of the *Change* named |
| `npx eslint src/browser/view/rule-drag.ts src/browser/view/rule-row.tsx src/browser/view/rule-list.tsx` | 0 | |
| `npx prettier --check src/browser/view/rule-drag.ts src/browser/view/rule-row.tsx src/browser/view/rule-list.tsx src/browser/program-panel.css` (and the changed test) | 0 | |
| `npm test -- tests/invariants/test_browser_view_token_values.py` (own addition: the `%` dims and the TS px) | 0 | 4 tests OK |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 38 errors, none in a file I changed (e.g. `tests/view/repair-pick.test.mjs`, `tests/view/spells-pick.test.mjs` against D-290) |
| `npm test -- tests/view/program-panel.test.mjs` (base) | 1 | 37 pass, 25 fail, both drag cases among them |
| `npm test -- tests/view/program-panel.test.mjs` (final) | 1 | 38 pass, 24 fail; the same 24 fail on the base. „the drag of a whole row of a saved program …” now passes. „the drag of a whole row or header of the copy reaches editCopy …” passes both rule drags and fails at `click(buttonNamed(game.root, "+ grupa"))`: the list still reads „+ dodaj grupę” |

Probe (reverted before commit, kept in `reports/executor-26-walk/probe-grupa-program-panel.txt`): with the label of the list's button changed to „+ grupa” for one run, `npm test -- tests/view/program-panel.test.mjs` exited 0, all 62 cases, both drag cases among them. So the 24 cases that fail on the base and after my change fail on „+ grupa” (D-304), which my *Goal* does not name; I did not make that rename.

Tests of the code I touched, run after a build with `node scripts/test-node-file.mjs`, failing sets compared with the base (my five files checked out from `HEAD` for the base run, then put back): `account-screen` 5, `condition-lines` 4, `hints-program-panel` 1, `rule-legend` 4, `rule-plaques-look` 1, `rule-plaques` 1, `rule-editor` 18 failures — each the same set on the base, none new; `end-question`, `end-window-game`, `hint-frame`, `hints-run-screen`, `item-verb-panel`, `program-editor`, `program-list`, `rule-editing-place`, `rule-panel-descriptions`, `rule-pick-view`, `run-screen-phone-acts`, `run-screen-phone-look`, `run-screen-phone`, `run-screen`, `uncaught-failure` all pass.

Not run: the full gate `npm test` (held back by the cycle, as the handoff says).

No check ran longer than 15 minutes.

### Changed test

`tests/view/program-panel.test.mjs`, function `box`: `Object.defineProperty(element, "getBoundingClientRect", { configurable: true, value: … })`. Cause, on the side of the test: its own comment says „A case lays out again after each redraw of the list”, but a row React keeps across the redraw already holds the non-configurable property from the first `layOut`, so the second `dragWhole` threw `TypeError: Cannot redefine property: getBoundingClientRect` before any assertion. No expectation changed.

## Own-work check

- Requirement most likely unmet: „once the drag starts the page does not scroll under the finger” — jsdom cannot show it, and with `touch-action: pan-y` a browser would pan and send `pointercancel`. Check: in Chromium at 360 × 740 with touch, a hold of 550 ms on rule 4 at `scrollY` 300, then the finger moved 155 px up in 8 touch moves (`reports/executor-26-walk/touch-drag2.js`). Result: `scrollY` 300 before and during the move, the line followed, and the release moved the rule (`1:3 | 2:4,5 | 3:1,2` → `1:3,4 | 2:5 | 3:1,2`), so no `pointercancel` came.
- The hold time in the browser: no lift at 250 ms, lift and dimmed place at 550 ms (same file, `at250` / `afterHold`).
- Mutations in my head: the thresholds (5/6 px, 8/9 px, 399/400 ms), Escape, `pointercancel`, the places, the end of an empty and of a folded group and the click after a drag are caught by `tests/view/rule-drag.test.mjs`. Not caught by any test (browser checks under D-88, done in the walk): the scroll zone and step, the lift, the `lifted` dim, the `touchmove` cancel, the context menu, „⠿” visibility.

## Walk

Way: `npm run local` (https://127.0.0.1:61068), Playwright CLI 0.1.22 sessions `ex26` (Chromium, 1280 × 720, no touch) and `ex26p` (`.playwright/cli.phone.config.json`, 360 × 740, touch; touch drags by CDP `Input.dispatchTouchEvent`), account `agent26@example.test`, a program of three groups built through „+ reguła” and „+ dodaj grupę”. Scripts and their outputs: `.runs/task-cycles/edycja-reguly/reports/executor-26-walk/`.

| Case | By what | Verdict |
|---|---|---|
| „⠿” under the pointer only, at 1280 | browser, Programy, computed `visibility` of the hovered and another row (`mouse-drag.js`) | pass: `visible` / `hidden` |
| a mouse press moved 3 px starts nothing | browser, 1280 (`mouse-drag.js`, `after3px`) | pass: no copy, no line |
| a mouse drag of rule 1 into the empty group 3, far below the window | browser, 1280 (`mouse-drag.js`) | pass: lift `fixed`, on `panel` in `accent`, `-1deg`, `inert`, no `data-rule`; place at opacity 0.35; line „tu wyląduje” at the bottom of the header of group 3; `rule-dragging` on the body, grabbing cursor; order `1:1,2,3 | 2:4,5 | 3:` → `1:2,3 | 2:4,5 | 3:1`; no editing opened; focus on row 1 |
| a mouse drag between groups, then Escape | browser, 1280 (`mouse-shot.js`) | first run fell wrong (below); after `ef3103d5` pass: line at the top of rule 3 with its words in sight over the lifted copy; Escape takes copy, line and dim away, a later move draws no line, the release opens nothing, order unchanged |
| the page scrolls at the edges, faster the deeper, 16 px a frame at most, and the rule lands far from its place | browser, 1280 (`edge-scroll.js`, `edge-frames.js`) | pass: steps a frame 5, 11, 16, 16 for the copy 25, 7, −17, −59 px from the bottom edge (the rotated box measured); scrolls up at the top edge to 0; no scroll outside the zone; rule 2 dropped at the end of group 3 after the scroll |
| a finger hold of 0.4 s starts the drag; the page stays still under the finger; the rule moves between groups | browser, 360 touch, Programy (`touch-drag2.js`) | pass (see own-work check) |
| a swipe with no hold scrolls and drags nothing | browser, 360 touch (`touch-drag.js`, case B) | pass: `scrollY` 142 → 273, no copy, order unchanged |
| a hold with no movement moves nothing and opens nothing | browser, 360 touch (`touch-drag.js`, case C) | pass: copy and line during the hold, nothing after, no editing |
| a tap opens the editing | browser, 360 touch (`touch-drag.js`, case D) | pass |
| the page scrolls at the bottom edge under a finger drag, and the rule lands there | browser, 360 touch (`touch-drag2.js`, `edge`) | pass: `scrollY` 300 → 530, rule 3 at the end of group 3 |
| an empty group takes a rule by touch; a group drags by its header, which lifts alone while the whole group dims | browser, 360 touch (`touch-group.js`) | pass: rule 4 into the emptied group 2; the copy is the header with no row; the section at 0.35; group 3 dropped first, `3,1,2`; no editing |
| „⠿” always, dimmed, in the phone layout | browser, 360 (`eval` of computed style) | pass: `visible 0.6` |
| the drag on the screen of a map run at 360, where `.run-program-place` isolates the program | browser, 360 touch, „Program” tab (`run-touch.js`, `run-touch2.js`) | pass: copy over the rows, place dimmed, line and words over the copy; a finger above the window scrolled the page up 256 px and the rule landed at the start of the first group |
| nothing scrolls to the side, no text over its frame, controls of 48 px | browser, 360, `phone-measure.js` of loop2-play on the screen of a map run and on Programy at rest (`measure-run.txt`, `measure-programs.txt`) | pass for my parts: `scrollsToTheSide` false; the lists hold the collapsers „Zwiń grupę” (40 × 40, content 43 > box 38), „Plan wyprawy” 40 × 40, and on the map run the boxes 4 px wider of the bar of tabs, which the skill names as no fault; none of these is a part this slice draws |
| side observation | — | below |

What fell wrong and was corrected: at 1280 the lifted copy, then appended to the page's body at z-index 4, covered the words „tu wyląduje” at the right end of the line (screenshot of that first run was overwritten by the rerun of the same script; the probe is `mouse-shot.js`, output `mouse-shot.out`). Corrected in `ef3103d5`: the copy stands in an empty `rule-drag-layer` of the list at z-index 3, the line at 4; the rerun (`mouse-shot2.out`, screenshot below) shows the words over the copy. No jsdom test catches it: it is a matter of stacking in a real layout (D-88).

Screenshots, in `github.com/mariusznazar/screenshots`, branch `loop2/edycja-reguly`, commit `518657a8c6ccb3194e56731cd5545b62688839f1`:

- `![A rule dragged with the mouse at 1280 px: the lifted row over the list, its place dimmed, the line „tu wyląduje” above it](https://github.com/mariusznazar/screenshots/blob/518657a8c6ccb3194e56731cd5545b62688839f1/loop2/edycja-reguly/slice26-drag-mouse-1280.png?raw=true)`
- `![A rule dragged by a finger at 360 px on Programy, „⠿” dimmed at every row](https://github.com/mariusznazar/screenshots/blob/518657a8c6ccb3194e56731cd5545b62688839f1/loop2/edycja-reguly/slice26-drag-touch-360-programy.png?raw=true)`
- `![A rule dragged by a finger at 360 px on the screen of a map run](https://github.com/mariusznazar/screenshots/blob/518657a8c6ccb3194e56731cd5545b62688839f1/loop2/edycja-reguly/slice26-drag-touch-360-run.png?raw=true)`

Console: saved to `.runs/checks/executor-26-phone-console.txt` and `.runs/checks/executor-26-console-files.txt` (both sessions); only the 401 of `/api/account` before sign-in, no `uncaught` line.

What I did not check: a pen in a real browser (jsdom case only); Firefox, Edge and a real Android phone (D-396: by hand); the long-press menu of a real Android browser (CDP touch brings none); the drag with a keyboard (no requirement); the drag of a folded group and into a folded group in the browser (jsdom cases only); the 8 px / 9 px threshold of a finger against Chrome's own touch slop in a real browser (jsdom cases only).

Requirements left to later slices: the arrows of rows and headers stay (Slice 27, as my *Goal* says); „Przytrzymaj regułę, żeby ją przenieść.” over the list in the phone layout (task point 10, failing cases in `tests/view/rule-editor.test.mjs` on the base and after) is not in my *Goal*; „+ grupa” (D-304).

Side observations, outside the task's scope or of other slices: on the screen of a map run at 360 two hint frames of the tutorial stand over the top of the list while the list stands, and the line „tu wyląduje” is drawn over them (z-index 4 against their 1 and 2); a drag of group 3 to the top made the hint of the order of the rules appear — a hint moment of the move, not this slice's code.

## Choices made (with the way rejected and its cost if wrong)

1. The line stands also at the dragged item's own place, where a drop changes nothing (task point 10: „stoi zawsze przy najbliższym w pionie miejscu”). Rejected: no line there, as the old code did. Cost if wrong: one line in `showLine`'s caller.
2. Places as the mockup measures them (`program.html` lines 330–332): the dragged row is no place, the end of a group is under its last other row or under its header. The test file's comment words the end as "the lower edge of the last row of a group"; the two differ only at the item's own place. Cost if wrong: none to the player.
3. The lifted copy is a `cloneNode` of the row in a layer React draws empty, positioned by `style.setProperty("left"|"top"|"width", \`${n}px\`)`. Rejected: rendering the copy in React (a redraw of the list at each move) and a token in `px` (none exists; `tokens.css` is outside my *Change*). `src/browser/AGENTS.md` says no length in px "in a TypeScript string"; D-43 and the invariant `browser-view-token-values` count px only in styles, and `scene.tsx` already writes `${shift}px` for measured geometry. Cost if a reviewer holds AGENTS.md: moving the three writes to unit-less custom properties needs a length token in `tokens.css`.
4. The dims are written as `opacity: 35%` and `60%`, the mockup's `.35` and `.6` (`program.html` lines 151–152), with no token: D-43 exempts a percent, the invariant passes it, and `tokens.css` is outside my *Change*. Cost if a reviewer reads it as an opacity token by another name: two tokens with sources in `tokens.css`.
5. No shadow on the lifted copy, where the mockup draws one (line 153): no block over the screen but the end window casts one, and no token holds such a shadow. Cost: one token and one line if the human wants the mockup's look.
6. `touch-action: pan-y pinch-zoom` where the mockup has `pan-y`, so a page zoom still starts on a row. Cost: none known.
7. Escape during a drag is consumed (`preventDefault`, `stopPropagation`, capture listener) so it reaches nothing under the pointer (plan choice: Escape ends with no move).
8. The click a browser sends after a drag is swallowed only where it lands in the dragged row or header; a click elsewhere opens nothing anyway, and a later keyboard click is not eaten.
9. The hold waits 400 ms (D-288, the tests), where the mockup waits 420 ms (line 309).
10. The scroll moves `document.scrollingElement`, since the program column has no scroller of its own on either screen (checked: `run-screen.css`, `styles.css`); jsdom implements no `scrollBy`.
11. `cursor: grab` on rows and headers, as the mockup draws (line 147), in place of `pointer`.

Adaptations of `slice.md` section 4: none; `useRuleDrag` dropped its `panelHost` input, which the pointer drag does not need (small).

## Reaches beyond the dispatch

- The task's mockup `program.html` (the author's notes, `…/makiety_interfejsu/program.html`, sha256 4fd99217d6ed as the task gives), lines 140–160 and 300–352: for the drag's look and numbers the task cites by line. Why: the values of the dims, the lift and the line.
- `guidelines/testing.md` whole: to change a test (AGENTS.md).
- `src/browser/run-screen.css` lines 445–470 and 2415–2435, `src/browser/styles.css` 135–145, 1540–1548: the stacking of the program column, after the walk's fault.
- `src/browser/view/program-editor.ts` `dropRule` / `dropGroup`, `tests/view/page-document.mjs` 1–150, `tests/view/program-panel.test.mjs` 895–1044, `tests/quality/eslint-size-rules.mjs`, the docstring of `tests/invariants/test_browser_view_token_values.py`, `grep` of `src/browser/tokens.css`: to know what the tests send and what the checks read.

## Working copies

- `.runs/executor-26/` in the worktree (base and run logs, copies of my five files for the base run, walk scripts and screenshots, the clone of `mariusznazar/screenshots`): removed. What the report needs is kept in `.runs/task-cycles/edycja-reguly/reports/executor-26-walk/` (scripts, outputs, the probe of „+ grupa”).
- `.playwright-cli/` (the tool's console and snapshot files): console files copied to `.runs/checks/executor-26-console-files.txt`, then the directory removed.
- `.runs/checks/executor-26-*.txt`: stay until the end of the cycle, as `.claude/skills/loop2-play/SKILL.md` gives.
- `.runs/local-start/`: the start's own directory, not a copy of mine; the start was stopped (`npm run local:stop`, 1 stopped).
- No git worktree was made.

## Other places that state what changed

Searched (over `git ls-files` less `.the-way` and `foundations/decisions.md`, `rg -U -i`): `uchwyt`, `drag-handle`, `browser's own drag`, `own drag`, `its handle`, `the handle`, `⋮⋮`, `onDragStart`, `dataTransfer`, `Przeciągnij regułę`, `drop line`, `linia upuszczenia`.

Changed, in my *Change*: the comments of `rule-list.tsx` (head, `panel` prop), `rule-row.tsx` (head, `clickedBody`, `RowText`, `GroupHeader`, `GroupSection`), `program-panel.css` (the rule list's comment, the rows, the phone block, the drop line).

Named only, outside my *Change*:

- `guidelines/styleguide-browser-view.md:483` — „W nagłówku grupy reguł zwijak stoi pierwszy, przed uchwytem” (no handle now; „⠿” stands there).
- `guidelines/styleguide-browser-view.md:985` — *Good* of "Everything is done by touch": „uchwyt dla myszy obok”.
- `guidelines/styleguide-browser-view.md:996–999` — reguły i grupy „przesuwają się strzałkami … a uchwyt z linią „tu wyląduje” jest dla myszy komputera (D-288)”: the drag now is the whole line, by touch too.
- `guidelines/styleguide-browser-view.md:1500–1509` ("Program editor") — names no rule of the drag; task point 16 rewrites the section.
- `guidelines/coding-browser-module.md` table "Files of this kind" — no rows for `rule-drag.ts` and `rule-row.tsx` (task point 17).
- `tests/view/rule-editor.test.mjs:834` — reads `button, .drag-handle` in a header; `.drag-handle` no longer exists, so the selector reads only the buttons (the case passes and fails as on the base).

Code taken over: none; `droppedProgram`, `afterDrop` and `orderOf` stayed in `rule-drag.ts` as they were; no other place clones a row.

## Unread material

none

## Searches not found or unclear

- `src/browser/AGENTS.md` forbids a length in px "in a TypeScript string", while D-43 (as the styleguide's "No value in place of a design token" sets it out) and the invariant `browser-view-token-values` count px only in styles and read only colours in TypeScript; unclear whether the pointer's place written from TypeScript breaks the rule. I followed `src/browser/view/scene.tsx:197`.
- The handoff says I make the two drag cases of `tests/view/program-panel.test.mjs` pass; one of them needs „+ grupa” (D-304), which no part of my *Goal* names and which 24 cases of that file need.
- The mockup holds the finger 420 ms (`program.html` line 309) where D-288 and the tests say 0.4 s; I took 0.4 s.

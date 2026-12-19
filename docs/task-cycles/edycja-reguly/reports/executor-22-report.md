# Executor 22 — report (slice 22, tests first: rows as sentences and the drag of the whole line)

**Status:** done with concerns (the concerns are in "Questions and concerns").

**Commit:** `75df41c8` on `task/edycja-reguly` (one commit, by path).

## Files changed

| File | Change |
|---|---|
| `tests/view/rule-drag.test.mjs` | new, +911 lines — 55 cases of the drag of a whole row or header on pointer events |
| `tests/view/rule-legend.test.mjs` | new, +220 lines — 6 cases of the legend of the colours of the rules |
| `tests/view/rule-editor.test.mjs` | rewritten, +1197 / −… (net 1197 lines changed, whole commit +1505 / −915) — 51 cases now |
| `tests/view/group-arrows.test.mjs` | deleted (−92) |

In `rule-editor.test.mjs` the cases that went: the arrows of rows and headers (disabled ends, names, moves across the edge of a group, the hint of an arrow move), „Usuń” and „✕” in a row and a header, the cover case of the row's buttons and gaps, the square-button case, the handle and the browser's own drag with its drop line (all of it moved, rewritten to pointer events, to `rule-drag.test.mjs`), the cases of the focus after an arrow, „Usuń” and „✕” (the deletion of a rule and of a group stands in the editing, whose cases are `tests/view/rule-editing.test.mjs`). Rewritten: the heading, click-opens, click-anywhere (now the whole line), Enter/Space, „+ reguła”/„+ grupa”, the actions-of-a-section and small-button case, the collapser case (the only button of a header), the focus after an added rule or group. New: the line over the list on both screens in both layouts, the hint of the phone, the row as number / sentence / action / plaques over time and count, the condition of several as one sentence in row and header in both layouts, no button in rows and only the collapser in headers in both layouts and no arrow/„Usuń”/„✕” text, no key moves a rule or group, no row stands as „open”, „+ grupa” at the foot of the list.

## Checks (command → exit code)

| Check | Result |
|---|---|
| `npm test -- tests/view/rule-drag.test.mjs` | exit 1 — 55 cases, 9 pass, 46 fail |
| `npm test -- tests/view/rule-legend.test.mjs` | exit 1 — 6 cases, 2 pass, 4 fail |
| `npm test -- tests/view/rule-editor.test.mjs` | exit 1 — 51 cases, 33 pass, 18 fail |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, 38 errors, none in a file of this slice (see below) |
| `npx prettier --check tests/view/rule-editor.test.mjs tests/view/rule-drag.test.mjs tests/view/rule-legend.test.mjs` | exit 0 |
| `npx eslint` on the same three files | exit 0 |
| `node tests/quality/eslint-size-rules.mjs` filtered to the three files | no line (no function over 200 lines) |

The logs of the last runs are in `.runs/executor-22-final-rule-{drag,legend,editor}.log` and `.runs/executor-22-fc.log` (ignored by git).

**Why each failing case fails (read from the logs, not assumed).** Every failing case ends on an assertion about what Slices 26 and 27 make, none on a missing module or a crash:
- `rule-drag` (46): no drag on pointer events exists, so the expected commit is `[]` (`expected [[[2],[3,1]]], got []`) or no `.drop-line` stands (`expected 1, got 0`); the old handle still stands (`expected null, got <span class="drag-handle">`); a hold with no movement still opens the editing on the trailing click; the `Escape`/`pointercancel` cases fail at their precondition (no drag stands).
- `rule-legend` (4): `the legend stands: expected a true value, got undefined`, and `expected 1, got 0` for the cases that turn it off and on and go through the editing.
- `rule-editor` (18): the heading reads „sprawdzane od góry” (`expected "sprawdzany od góry — …", got "sprawdzane od góry"`), the row holds `["button square","button square","button destructive small"]`, the header holds the handle and the arrows, no „+ grupa”, no hold line at 360 px, the row still opens as `.open`, `.rule-action` stands before `.rule-plaques`, a condition of several reads `Patyki(Sytość poniżej 30 %lubTemperatura…` (lines, not a sentence).
- Passing today and left as guards (regression, not the new behaviour): mouse press of 0, 3 and 5 px opens the editing once; a header press opens; the collapser folds and opens nothing; a touch tap before 0.4 s opens and starts no drag; a swipe, a finger that moves 9 px, and a cancelled hold start nothing; the „zwiń wszystkie” cases; the editing cases (unchanged); in `rule-legend`, Programy holds no legend (2 cases).

No test was run on the slice's base for the "fails on the base too" measure: the slice adds and rewrites tests, and the failures above are all in cases this slice wrote for later slices.

## The own-work check (section 3)

Requirement most likely unmet: *the row lands where the line stands, also far from the list, at the place nearest in height, and a rule group left empty takes a rule at the edge of the program* (To do 10; D-297). A wrong set of slots in my own cases would let Slice 26 pass on a false geometry. Check: I derived every landing by hand from the layout of the `layOut` helper (list at 100, header 40, row 50, line of an empty group 30, actions 40; the places for a rule are the top of a row of another rule, the lower edge of the last row, the lower edge of the header of a group with no row; for a group, the top of another group and the lower edge of the last of them) and wrote the numbers beside the cases (comment at the head of `rule-drag.test.mjs`, and the table of `[height, landed]`). The last-row slot is the one the mockup computes (`makieta` lines 325–345); where an implementation took the places from another edge of the same gapless layout they coincide. What it showed: with the rule dragged excluded, "before the next row" at its own place and "end of its group" at its own place are both a no-change, so the own-place cases assert no commit, not a line. Not run against any implementation (none exists); a prototype of the slot logic was not written, so the geometry is checked by hand only.

## Walk

None (the handoff says the slice has none; no behaviour a user sees changes — only tests).

## Choices (with the way rejected and its cost if wrong)

1. **Pointer events are sent at the pressed element, and bubble.** Press, moves, release and cancel are dispatched on the element pressed (`PointerEvent`, jsdom 30 has it), where an element-level handler, a handler with pointer capture (jsdom has none) and a `window`/`document` handler all receive them. Rejected: dispatching moves on `document` (an element-level or captured handler would miss them). Cost if wrong: Slice 26 may want the moves elsewhere; the helper is one function (`pointer`).
2. **The hold runs on Node's mocked `setTimeout`** (`mock.timers`, as `descriptions-game.test.mjs` does), which catches a bare `setTimeout` of the global, not `window.setTimeout` of jsdom. Rejected: waiting 450 ms in real time (slower, the repo's testing guideline prefers explicit time). Cost if wrong: an implementation that uses `window.setTimeout` or `requestAnimationFrame` for the hold fails the hold cases; Slice 26 must use the global `setTimeout`, and I name this in the file's header.
3. **A trailing `click` follows each release** (after a drag, after a hold, after a tap), as a browser sends it; cases that must open nothing include it. Rejected: no click (would not catch a handler that opens on the click after a drag). Cost: a browser that sends no click after a long press makes the check stricter than needed; harmless, an implementation can always ignore that click.
4. **The line is observed by count and text (`.drop-line` once, „tu wyląduje”) and its place by where the row lands, not by its DOM neighbours.** Rejected: the old assertions on `nextElementSibling` (an in-flow line; the mockup draws it absolutely and Slice 26 may too). Cost if wrong: a line drawn at the wrong place that still lands right passes; this is the browser walk's of Slice 26.
5. **Legend markup contract** `.rule-legend` / `.rule-legend-item` / `.rule-legend-swatch`, and the four words of the mockup line 227 (the task, To do 11, names them as the source of the words). Rejected: asserting only "four children" (would pass a legend of any words); asserting colours (the stylesheet's, D-88).
6. **The legend, the hint of the phone and the line over the list are read through the program panel** (`createProgramPanel` with a real `openDescriptionsSetting` over a storage of the case), the list's own props not being known to me for mode, setting and layout; the layout is `window.innerWidth` 1280 or 360 (`phoneLayout()`), which is `< 1280`. jsdom's default width is 1024, so a case that does not set it already stands in the phone layout.
7. **No case for the grip „⠿”, the lift of the dragged row, the dimming of its place, the scroll at 48 px / 16 px a frame, `touch-action`/page scroll under a finger, nor for the colour of the legend:** jsdom lays out nothing and scrolls nothing, these are Slice 26's walk (D-88). The Goal of this slice does not list them either.

## Questions and concerns

1. **Conflict with `tests/view/condition-lines.test.mjs` (Slice 13), not in my Change.** Its case "the number of a rule stands before its lines, its time and count together after its action on the action's line" asserts `.rule-meta` (time and count) inside the last `.rule-line`, after `.rule-action`, with exactly `[rule-time, rule-count]` as children. The slice's Goal and the mockup put the plaques, time and count in a column on the right. I wrote my row case so that both can hold (only the DOM order number → condition → action → plaques → time → count; plaques inside or beside `.rule-meta` are both possible when plaques are absent from `.rule-meta`'s children in that case), but if Slice 27 builds a right-hand column outside `.rule-line`, that Slice 13 case fails. Recommend the orchestrator asks Slice 23 or 27 to settle it; I did not touch it.
2. **`tests/view/rule-signs.test.mjs:258-271`** (not in my Change) reads `.rule-list-row.open` among the order of the rules of the stylesheet; Slice 27 removes that state (my case "never as open"), so that case will have to change then.
3. **Unspecified timing:** the foundation says „0.4 s”; the cases pin the start at exactly 400 ms (not at 399) and a move of 8 px keeps the hold, 9 px ends it, 5 px opens and 6 px drags, from the task's To do 10 (mockup lines 315). If Slice 26 prefers the mockup's 420 ms, a decision of the task would have to say so.
4. **A reach beyond my handoff** (below).

## Reaches beyond the dispatch

- `.runs/task-cycles/edycja-reguly/plan.md` — searched Slice numbers with `grep -n` and read lines 291–325 (Slices 25, 26, 27) to learn which module and which markup the later slices touch (the rows move to `rule-row.tsx` in Slice 25; the legend lives in `RuleListView`). Why: the tests must mount the component those slices change, and the handoff does not give their interfaces. The handoff says the plan is not mine unless named; I should have asked first. The selectors I invented (`.rule-legend*`, `.rule-plaques` order) come from this and from `tests/view/condition-lines.test.mjs` and `tests/view/rule-plaques.test.mjs`.
- `the mockup of the program editor, kept outside the repository` lines 50–82, 140–170, 205–235, 275–360 (the mockup the task names, outside the worktree, read-only) for the legend words, the `5 px` / `8 px` / `420 ms` logic and the slots of the drop line.
- `foundations/decisions.md`: D-308, D-396, D-296 and D-274 (the handoff names the task's quotation of them, not a range): searched each heading and read the binding sentences, to write the `decision:` lines; D-295 and D-348 (existing lines kept) were not reread whole.
- Also read `tests/view/condition-lines.test.mjs:1-330`, `tests/view/rule-plaques.test.mjs:1-140`, `tests/view/rule-signs.test.mjs:1-60`, `tests/view/descriptions-game.test.mjs:1-135`, `src/browser/view/rule-list.tsx` (markup, lines 395–520 and 660–780) and `src/browser/view/descriptions-setting.ts:1-60`, `src/browser/view/over-screen.tsx:35-60` for the structure and the layout test.

## Other places that state what changed

Searched: `git ls-files -z -- ':!.the-way' | xargs -0 rg -n "group-arrows"` — no hit. `rg "tests/view/rule-drag|tests/view/rule-legend"` — only my own header comment in `rule-editor.test.mjs`. Not searched in other words (the slice changes tests only, nothing a file states as a count, name or path except the deleted file and the two new ones). Named, not changed (outside my Change):
- `tests/view/program-editor.test.mjs` imports `groupArrows`/`moveGroup` from `dist/browser/view/program-editor.js`? — not checked; Slice 28/29 own it (the plan says `program-editor.test.mjs` fails until Slice 29).
- `tests/view/condition-lines.test.mjs` (the conflict above).
- `tests/view/rule-signs.test.mjs:258-271` (the `.open` rule).
- `guidelines/testing.md` / part map list no test file by name for these three, so nothing to change there (searched `rg "rule-editor.test|group-arrows"` in `guidelines/` and `foundations/`: no hit).

Code taken over from code that exists: the helpers `drawnIn`, `mount`, `twoGroups`, `threeGroups`, `giveBox`-like boxes are copies in `rule-drag.test.mjs` of the same helpers in `rule-editor.test.mjs` (about 60 lines: `rule`, `twoGroups`, `threeGroups`, `mount`, `rowOf`, `sectionOf`, `headerOf`, `collapserOf`, `idsOf`), and `sentWith`/`storageOf`-style fixtures in `rule-legend.test.mjs` repeat those of `tests/view/rule-plaques.test.mjs` and `tests/view/descriptions-setting.test.mjs`. Not merged: a shared helper module would be a new file outside this slice's *Change*; the testing guidelines ask for each case to hold its own data, and the files already repeat these fixtures across `tests/view/`. Named for the orchestrator to decide.

## Defects and drift met

`foundation_check.py` fails with 38 errors in files this slice does not change (`guidelines/styleguide-browser-view.md` 7, `tests/sim/condition-marks.test.mjs` 5, `tests/view/item-at-least-editor.test.mjs` 2, `pressure-pick.test.mjs` 1, `program-editor.test.mjs` 19, `repair-pick.test.mjs` 2, `spells-pick.test.mjs` 2): a quotation that stands in no binding sentence. They are later slices'; one was mine to fix and I did (`rule-editor.test.mjs`, the count case, now quotes the new D-93 line).

## Unread material

- `guidelines/styleguide-browser-view.md` (1745 lines): **not read** (only the file's existence and size). The slice changes tests only; the handoff names it. It would matter for the stylesheet colours of the legend, which no case reads.
- `guidelines/coding.md`: read lines 1–290 (kinds of code, linter, formatter, comments, the size rule) and the size rule; the rest (≈140 lines of other rules of server and balance code) not read.
- `guidelines/testing.md`: read whole.
- Foundation entries: D-288, D-93, D-486, D-297, D-304, D-516, D-517 read whole; D-308 read to its Verification and the first Rationale lines; D-396 and D-274 read their binding paragraphs and the first lines of Verification; D-296 whole.
- `.runs/task-cycles/edycja-reguly/task-frozen.md:75-90`, `:123`, `:266-268`, `:279`, `:312-313`: read (lines 70–129 and 260–317).
- `tests/view/rule-editor.test.mjs:1-160`: read whole file (2017 lines) before changing it.
- `src/browser/view/rule-drag.ts`: read whole (267 lines).

## Searches not found or unclear

- No sentence of the foundation holds „Przytrzymaj regułę, żeby ją przenieść.”; the hint case has no `decision:` line (the task, To do 10, is its only source).
- The words of the four states of the legend: D-486 names the colours and not the words; the words are the mockup's (task To do 11 says "słowa z linii 227"); no foundation entry fixes them, so the legend case reads the mockup's words as the task requires.
- The numbers 5 px, 8 px and 0.4 s: 0.4 s is in D-288; 5 and 8 px are in the task only (To do 10, mockup line 315), not in a decision.
- `foundation_check.py` exit 1 on the base too (the 38 errors above stand in files outside this slice); I did not run it on the base to measure, I read its list by file.
- Where Slice 26 puts the listeners of move/up/cancel and Escape (window, document or the row) is not stated anywhere; my cases dispatch at the pressed element and rely on bubbling.

## Working copies

None remained: the fragments and the build script of the rewrite stood in `.runs/executor-22/` and a copy of the base file at `.runs/executor-22-rule-editor-base.mjs`; both removed. The run logs `.runs/executor-22-*.log` (ignored by git) stay.

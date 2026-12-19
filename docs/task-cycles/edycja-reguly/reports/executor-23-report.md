# Executor 23 — report (slice 23, tests first: rows and drag in the tests of the program panel)

**Status:** done with concerns (see "Questions and concerns").

**Commit:** `a52bee30` on `task/edycja-reguly` (one commit, by path).

## Files changed

| File | Change |
|---|---|
| `tests/view/program-panel.test.mjs` | 19 uses of „+ dodaj grupę” read „+ grupa”; the two cases of „↓” and the handle's HTML5 drag (D-348 hint) rewritten to two cases of the drag of a whole row or header on pointer events (`dragWhole`, `layOut`, `pointer` helpers); the case of „Nowy program” gets a D-304 `decision:` line and a check that no „+ dodaj grupę” button stands |
| `tests/view/rule-plaques.test.mjs` | the case "plaques stand in the sentence … before the line of its action" rewritten to "plaques stand at the right of their row, over its time and its count, in a column that is no part of the sentence"; header comment |
| `tests/view/rule-plaques-look.test.mjs` | the two-column-sentence case (`carries-plaques`) rewritten to the right column of a row |

(Total +206 / −94 lines.) Cases that read „sprawdzane od góry”: none in `program-panel.test.mjs` (its D-93 quotations already carry the new sentence); the line over the list is Slice 22's `rule-editor.test.mjs`.

## Checks (command → exit code)

| Check | Result |
|---|---|
| `npm test -- tests/view/program-panel.test.mjs` | exit 1 — 62 cases, 37 pass, 25 fail |
| `npm test -- tests/view/rule-plaques.test.mjs` | exit 1 — 8 cases, 7 pass, 1 fail |
| `npm test -- tests/view/rule-plaques-look.test.mjs` | exit 1 — 7 cases, 6 pass, 1 fail |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, 38 errors, none in a file of this slice (they stand in `guidelines/styleguide-browser-view.md`, `tests/sim/condition-marks.test.mjs`, `tests/view/item-at-least-editor|pressure-pick|program-editor|repair-pick|spells-pick.test.mjs`: later slices'); the new D-304, D-288, D-348 lines raise none |
| `npx prettier --check` on the three files | exit 0 |
| `npx eslint` on the three files | exit 0 |

Logs: `.runs/executor-23/{program-panel,rule-plaques,rule-plaques-look,fc}.log` (ignored by git).

**Why each failing case fails (read from the logs).**
- `rule-plaques` (1): `the right of the row stands as its column: expected a true value, got null` (no `.rule-side`).
- `rule-plaques-look` (1): `expected {wrap:"nowrap",display:"flex",direction:"column",align:"flex-end"}, got {wrap:"wrap",display:null,direction:null,align:null}`.
- `program-panel` (25): the two drag cases end on `expected ["editCopy"], got undefined` / `expected ["editProgram",1], got undefined` (no drag on pointer events exists yet). The other 23 fail at `what the case clicks stands: expected a true value, got undefined` — the list holds no „+ grupa” yet (it still reads „+ dodaj grupę”, `rule-list.tsx:971`), in the cases that press it or that reach their state through it.

**Concern on the set of failing cases:** the Checks say the failures stand "only in the cases of the rows, the line over the list, „+ grupa” and the drag". 21 of the 23 „+ grupa” cases are cases of the copy's section (`editedCopyGame`, „Zapisz w programie”, „Porzuć zmiany”, name field, the switch button, the word „kopia”, Programy beside a map run, `showProgram`) that use the button only to make an unsaved change. They go red until Slice 27 for that setup alone and prove nothing of their own behaviour meanwhile. I followed the Goal („press „+ dodaj grupę” read „+ grupa””) and did not change the setup. Rejected: making the change with another act (e.g. „+ reguła”) — it would leave the Goal's reading unproved in those cases and change what they set up; cost if the orchestrator wants it: one `editedCopyGame` and a few call sites.

No test was run on the slice's base for the "fails on the base too" measure: every failure above is in a case this slice wrote or re-read for Slice 26/27 (the base passes the 23 setup cases only with the old button text).

## Own-work check (section 3)

Requirement most likely unmet: *a rule or a group moves by a drag of its whole row or header, lands where the nearest place of the list is, and the move reaches the edit with the hint of what moved; a saved program's edit carries no hint* (D-288, D-297, D-348). A wrong landing in my own cases would let Slice 26 pass on a false geometry. Check: I derived each landing by hand from the layout of `layOut` (list at 100, header 40, row 50, line of an empty group 30, actions 40): group 1 header 100–140, rows 140–190 and 190–240, actions 240–280; group 2 header 280–320. Rule 1 from the first row to far below lands at the end of its group (`[2,1]`); then rule 1, second, dragged far above lands before the first row (`[1,2]`), the places of the rule itself being no-change; the header of group 2 (centre 300), dragged far above, lands at the top of group 1 (`[2,1]`). Same numbers as `tests/view/rule-drag.test.mjs`. What it showed: the three outcomes have a unique nearest place each. Not run against any implementation (none exists).

## Walk

None (the handoff says the slice has none; only tests change).

## Choices (way rejected, cost if wrong)

1. **The column at the right of a row is `.rule-side`** and holds `.rule-plaques` (where the row carries one), then `.rule-time`, then `.rule-count`, beside the sentence and not inside `.rule-sentence`. No foundation sentence or the task gives a class name; the task (To do 9) and the mockup (`program.html` line 77, `.meta`) give the place. Rejected: reusing `.rule-meta` as the column (it is the pair time+count in the line of the action, and `condition-lines.test.mjs` pins it so); asserting only document order (would pass the old place of the plaques). Cost if wrong: Slice 27 names the column otherwise → rename in two cases.
2. **Look case pins `flex-wrap: nowrap` of `li.rule-list-row` and, for `.rule-side`, `display: flex`, `flex-direction: column`, `align-items: flex-end`, in both layouts** — from the mockup `.meta` (line 77: `display:flex; flex-direction:column; align-items:flex-end`) and the old case's purpose (a row that wraps must not drop the column under the sentence). Rejected: pinning `flex`/`flex-shrink` of the column (jsdom may not expand the `flex` shorthand; an implementation could write `flex: none`); pinning grid tracks (the row is flex today). Cost: an implementation that keeps the row wrapping and puts the column out of flow another way fails the case.
3. **Pointer drag helper repeated** (`box`, `layOut`, `pointer`, ~60 lines) from `tests/view/rule-drag.test.mjs`, as Slice 22 repeated those of `rule-editor`. Not merged: a shared module is a new file outside the *Change*; the testing guideline asks each case to hold its own data.
4. **D-348 cases now drag the whole row/header**, with the trailing click after the release and an assertion that no editing opened. The „↓” steps and the HTML5 `dragstart`/`drop` are gone (D-297: no arrow). The hint assertions (`{kind:"rule",ruleId:1}`, `{kind:"group",groupId:2}`, `undefined` for a saved program) are unchanged.

## Questions and concerns

1. **Conflict with `tests/view/condition-lines.test.mjs:277-308` (Slice 13, not in my Change)**: it asserts `.rule-meta` (time and count) inside the last `.rule-line`, after `.rule-action`. With the column `.rule-side` (time and count beside the sentence, not in its lines) that case fails when Slice 27 moves them. It also fails nowhere today. It needs a rewrite in Slice 27 or by the orchestrator naming a slice for it. (This is Slice 22's concern 1, now settled on the side of the column.)
2. `tests/view/rule-signs.test.mjs:258-271` (`.rule-list-row.open`) — Slice 22's concern 2, still open, not touched.
3. `tests/view/rule-plaques.test.mjs` also stood changed on disk after my `prettier --write` (the tool said so); the content is prettier's reflow of my edit.

## Reaches beyond the dispatch

- `.runs/task-cycles/edycja-reguly/reports/executor-22-report.md` — read whole, to reuse its helpers and learn its open concerns (the handoff names Slice 22 as a dependency but not its report).
- `tests/view/rule-drag.test.mjs:1-330`, `tests/view/rule-editor.test.mjs:225-305`, `tests/view/condition-lines.test.mjs:270-320`: for the helpers, the row's markup contract and the Slice 13 conflict.
- `the mockup of the program editor, kept outside the repository` lines 40–82 and 225–234 (outside the worktree, read-only): the right column `.meta`.
- `src/browser/program-panel.css:296-306, 385-530` and `src/browser/view/rule-list.tsx` (grep only): the current class names and rules, to know what the new cases fail on.
- `foundations/decisions.md`: D-297 and D-304 (whole, by range) and a grep of D-334/D-335 and D-93/D-288 for any sentence on the place of the plaques (none).

## Other places that state what changed

Searched `git ls-files -z -- ':!.the-way' | xargs -0 rg -n -U "dodaj\s+grupę|carries-plaques"`. Changed in my files: all of `tests/view/program-panel.test.mjs`. Named, outside my *Change* (not changed):
- `tests/view/account-screen.test.mjs:2481, 2496, 4919, 4940, 5087, 5107, 5130, 5138, 5280` press „+ dodaj grupę”; `tests/view/rule-editing.test.mjs:639, 655` (title and press); `tests/view/rule-editor.test.mjs:735-740` (an intentional negative: Slice 22's); `guidelines/styleguide-browser-view.md:1113` (list of actions of a section); `src/browser/view/rule-list.tsx:971`, `src/browser/view/rule-editing.tsx:170`, `src/browser/program-panel.css:466-481` (`.carries-plaques`, `.rule-plaques` grid) — product code, Slice 27's.
- Code taken over: the `box`/`layOut`/`pointer` helpers (choice 3) repeat those of `tests/view/rule-drag.test.mjs`; not merged for the reason there.

## Unread material

- `guidelines/styleguide-browser-view.md` (1745 lines): **not read** (only the grep of the line 1113 hit). The slice changes tests only; it matters for the stylesheet colours, which no case reads.
- `guidelines/coding.md`: **not read** (432 lines); only `guidelines/testing.md` read whole (the rules of testing were what the slice applies).
- Foundation entries: D-297 and D-304 read whole; D-288 and D-93 read through the sentences the cases quote (by grep of the lines and the quoted passages), not whole; D-334/D-335 read in part (first sentences and the passages on the plaques); D-516, D-517 not read (they concern the list of a condition and the hints while the editing stands, not this slice's cases).
- `.runs/task-cycles/edycja-reguly/task-frozen.md`: lines 60–99 read (the passage named, 75–88, included); the rest not read.
- `tests/view/program-panel.test.mjs`: read whole before changing.

## Searches not found or unclear

- No foundation sentence says where the plaques stand in a row (D-334/D-335 say which row carries them); the right column and its order come from the task (To do 9) and the mockup alone, so the two placement cases carry no `decision:` line.
- No name for the right column of a row is given anywhere; `.rule-side` is my choice (choice 1).
- Whether the 21 setup cases of the copy should wait on „+ grupa” (see the concern under Checks) is not settled by the Goal's wording.

## Working copies

`.runs/executor-23/` under the worktree holds only the logs of the runs (ignored by git); no worktree, clone or script was made.

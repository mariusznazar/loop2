# Executor report — slice 28 of the task katalog-przedmiotow

**Status:** done

**Worktree:** `the task's worktree`, branch `task/katalog-przedmiotow`. Base `758fde21`.

## Files changed and commits

- Commit `588701a0` — `test: :white_check_mark: the pick of „Załóż” lists every item that fits a place, in the order of the data, those that slices 14, 17 and 21 added included (slice 28, D-363, D-458)`
- `tests/view/gear-rule-panel.test.mjs`: 11 lines added, 1 removed. The literal expected list in the case „„Załóż” takes its item from a pick of the items that fit a place, each with no price and no time” grows from the four names of the old data (Patyk, Tłuk, Opatrunek, Okład z ziół) to the thirteen items whose data row has `fits`, in data order: Patyk, Tłuk, Opatrunek, Okład z ziół, Kamienny nóż, Włócznia, Nóż z kła, Czapka z włókna, Kaftan z włókna, Nogawice z włókna, Kaftan ze skóry, Kaftan z futra, Tarcza ze skóry. The data order was read from `src/browser/sim/data/items.ts` (rows with `fits`, in file order). The other assertions of the case (aria-pressed of the first two cells, no reason, no time on each cell) are unchanged.
- `tests/view/item-verb-panel.test.mjs` and `tests/view/character-gear-pick.test.mjs`: pass on the base and need nothing; left unchanged (see the checks below).

## Checks (command — exit code — result)

Base = the slice's base `758fde21`, which is the worktree's HEAD before my commit, so the base run is the run before my edit; no separate copy was needed.

1. `npm test -- tests/view/item-verb-panel.test.mjs` — exit 0 — 6 pass, 0 fail (base; file not changed).
2. `npm test -- tests/view/gear-rule-panel.test.mjs` — **base: exit 1** — 3 pass, 1 fail: „„Załóż” takes its item from a pick of the items that fit a place, each with no price and no time”; the failure is an assertion (`expected ["Patyk","Tłuk","Opatrunek","Okład z ziół"], got [... 13 names ...]`), i.e. the expected reason, the test reached its assertion, so it counts as the test first seen failing. **After my change: exit 0** — 4 pass, 0 fail.
3. `npm test -- tests/view/character-gear-pick.test.mjs` — exit 0 — 12 pass, 0 fail (base; file not changed).
4. `npm test -- tests/view/pressure-pick.test.mjs` — exit 0 — 7 pass, 0 fail (base; not in my Change, no edit).
5. `npm test -- tests/view/repair-pick.test.mjs` — **base: exit 1** — 4 pass, 1 fail: „„Uderz” has no price at its cell, and its targets are „Patyk” and „Tłuk”, each with no price”, an assertion failure on the base. Not in my Change; the handoff places repair-pick in slice 33. Left unfixed, named here. Not re-run after my change because my change does not touch it.
6. `python -B .the-way/elements/common/foundation_check.py` — exit 0 — "0 errors" (run after my edit, before the commit; no foundation file changed).
7. `npx prettier --check tests/view/gear-rule-panel.test.mjs` — exit 0 — "All matched files use Prettier code style!"

Not run: the full gate `npm test` with no file (forbidden by the handoff; waits for a start signal from outside the cycle). No invariant test was written or changed.

## Own-work check (section 3)

- Requirement that my work most likely does not meet: the pick of „Załóż” must list every data item that fits a place, in data order, including the items that slices 14, 17 and 21 added (slice 28 Goal).
- Check: the literal 13-name list of the case, run with `npm test -- tests/view/gear-rule-panel.test.mjs`. Before the edit it failed on the base (see 2); after the edit it passes (exit 0).
- Mutations the case catches by reasoning: dropping any item from the pick (the list length or a name differs), reordering the pick (order differs), a new cell with a reason or a time (the loop over all cells fails).
- Also confirmed: the new cells carry no price and no time, consistent with D-363 at the „Załóż” cell (the case's own loop checked this across all 13 cells, and the run passed).

## Walk

None: the change alters no behaviour a user sees (a test file only), so `walkthrough.md` and `ui_check.md` did not apply and I did not read them.

## Reaches beyond the dispatch

- `src/browser/sim/data/items.ts` — read by grep and a range to get the data order of the items with `fits` (the rows at lines ~167–469). Why: the expected list needs the data's order and fit rule, not the view's.
- `tests/view/character-gear-pick.test.mjs` lines 120–150 and 165–200 — read beyond the dispatched 1–80 to see whether its list assertions hold full data lists (they do not; they use hand-built chests). Why: to decide whether it needs an edit.
- `tests/view/item-verb-panel.test.mjs` — only grep of its `deepEqual` lines, not read whole. Why: it passes on the base, so I did not need to read it further.
- `foundations/decisions.md` D-363, D-458, D-293 — not read; they appear only in the test comments I kept as they were.
- `guidelines/styleguide-browser-view.md` — see Unread material.

## Working copies

- No worktree, clone or script copy was made.
- Log files I wrote under `.runs/` for the check outputs (`executor-28-base-ivp.log`, `executor-28-base-grp.log`, `executor-28-base-cgp.log`, `executor-28-base-pp.log`, `executor-28-base-rp.log`, `executor-28-after-grp.log`, `executor-28-foundation.log`) were removed after the results were copied here. Nothing of mine remains in `.runs/` other than this report.

## Other places that state what changed

- Search: the expected list of „Załóż” targets, searched by its name strings (`Okład z ziół`, `Opatrunek`) across the repository excluding `node_modules`, `.runs`, `.git` and `dist`.
- Found and **not changed** (outside my Change; in slice 33 per the handoff):
  - `tests/view/gear-editor.test.mjs` line 149 — `["Patyk", "Tłuk", "Opatrunek", "Okład z ziół"]`, the same four-item list as the one I extended; it now lacks the nine items added by slices 14, 17 and 21. Likely the same failure class; not run by me.
  - `tests/view/program-editor.test.mjs` lines 1445, 1529, 1749 — mention `Okład z ziół` with other data (a pick entry and label strings). I saw these only in grep output; I did not read them in context.
- Found in the code but not a stated list: `src/browser/view/program-editor.ts` and `dist/browser/view/program-editor.js` mention `Opatrunek` as text; not inspected further.
- My change alters nothing a file in the product states; the only state it changes is the test expectation itself.

## Unread material

- `guidelines/styleguide-browser-view.md` — read lines 1–1529 (through the end of the „The window of a rule and of a rule group” section). **Not read:** lines 1529–2285: „The scene of a map run”, „The body row of a map run”, „The picture band of Siedziba”, „The section „Drużyna” of Siedziba”, „The section „Skrzynka” of Siedziba”, „The chronicle of a map run”, „The end-of-run window”, „The list of accounts”, „Examples”, and „Where in code”. Why it does not matter here: these rules concern the scene, the body row, Siedziba and the end window, none of which my test file touches.
- `guidelines/coding.md` — read whole.
- `guidelines/testing.md` — read whole (lines 1–510, in parts).
- `foundations/part_map.md` lines 3–32 — read.
- `foundations/decisions.md` lines 13542–13555 (D-459), 10514–10555 (D-290), 12836–12882 (D-318) — read whole.
- `tests/view/character-gear-pick.test.mjs` — read lines 1–80 as dispatched, plus 120–150 and 165–200 (reach, see above); the rest not read; it passes on the base.
- `tests/view/item-verb-panel.test.mjs` — not read whole (see reaches); it passes on the base.
- `.runs/task-cycles/katalog-przedmiotow/task.md` — not opened; the handoff carries lines 30–40 word for word, which I used.

## Searches not found or unclear

- none. (A search for `Okład z ziół` under `src/` found nothing because `items.ts` stores names in lower case and the view capitalises them; the data was found under `items.ts` with `name:` lines, so the search succeeded by a different form.)

## Choices made

- Kept the literal list, not a list computed from the data: the testing guidelines want expected values written out, not produced by code under test (`guidelines/testing.md`, „Where the expected value comes from”). The rejected alternative was to read the fitting items from the data in the test; it would make the expectation depend on the code's own filter.
- Extended the one case, not the whole file: the other three cases in `gear-rule-panel.test.mjs` already passed, and I did not change their assertions.

## Problems observed

- `tests/view/repair-pick.test.mjs` fails on the base (see check 5); it belongs to slice 33 per the handoff; the cause (no price at the „Uderz” cell) is as the test reports; I did not verify the cause further.
- The same four-item pick list sits in `tests/view/gear-editor.test.mjs` line 149 (see Other places); a follow-up slice should extend it the same way, with the same data order.

# Executor report — slice 7, task edycja-reguly

**Status:** done with concerns (two choices below need the orchestrator's word; neither blocks the slice)

**Commit:** `30bd6379` on `task/edycja-reguly` — `feat: :sparkles: build the picks of the rule panel as data in a file of their own, ...`

**Files changed (both new):**
- `src/browser/view/rule-picks.ts` — +~190 lines (new)
- `tests/view/rule-picks.test.mjs` — +~230 lines (new)

## Checks (command — exit code)

1. `npm test -- tests/view/rule-picks.test.mjs`, written first, before the module existed with a stub file that returns placeholder values (so the tests reach their assertions): **exit 1**, 10 of 10 tests failed on assertions (log: `.runs/` scratchpad, not kept in the worktree).
2. Same command after the implementation, first run: **exit 1**, 5 failing. Causes were in my test, not the module: four tests called `send` on „Las” without the map Skraj lasu solved (fixed by `withEdgeSolved`), and one assertion expected `null` for the time of „Zbierz”, which the data gives as `10 min` (removed).
3. Same command after those two test fixes: **exit 0**, 10 pass, 0 fail (final).
4. `npm test -- tests/quality/test_function_and_file_size.py` — **exit 0** (2 tests OK); no failure names either new file.
5. `npx eslint src/browser/view/rule-picks.ts tests/view/rule-picks.test.mjs` — **exit 0**.
6. `npx prettier --check src/browser/view/rule-picks.ts tests/view/rule-picks.test.mjs` — first **exit 1** (style), fixed with `npx prettier --write` on the two new files; then **exit 0**.
7. `python -B .the-way/elements/common/foundation_check.py` — **exit 1** overall with 198 errors, all in files I do not change (e.g. `tests/view/rule-window.test.mjs`, `tests/view/spells-pick.test.mjs`, `foundations/invariants.md:1488`). None names `rule-picks.ts` or `rule-picks.test.mjs`: each citation in my test (`D-290`, `D-306`) is a verbatim sentence start of the entry. The failures in other files are later slices' per the handoff.
8. Not run: the full `npm test` (held back by the cycle, per the handoff).

## Own-work check (section 3)

- Requirement most likely unmet: that notes appear only in a map run, only at the listed targets, and that Uderz, Napraw, Odnów, Ucisk and Wytwórz get none; and that greyed targets carry no note.
- Check: tests „outside a map run no target of an action carries a note”, „a target of a striking action or a crafting action carries no note in a map run” and „in a map run a target taken from the backpack ...” (drop, tend). Run: passes (see check 3).
- Not checked by a test: the time at the targets of „Zjedz” (only „Wytwórz” is asserted, via the recipe of the item rope, 10 min). The code path is the same as for „Wytwórz”, so I did not add a test.

## What the module does

- `conditionPickGroups(state, held)` — the four named groups (Ciało, Plecak, Teren, Inne) from `conditionPick` (unchanged in `program-editor.ts`), regrouped by `CONDITIONS[kind].group`; the group of the held condition is `shown`.
- `actionPickGroups(state, held)` — the six named groups (Ruch … Czary) from `actionPick`, regrouped by `ACTIONS[kind].group`; each cell carries its time from `actionTime` (D-293); the price is already in the label (D-363).
- `actionTargetStep(state, held)` — step „2”: `{ takesTarget: true, question, cells }` from `ACTIONS[kind].question` and `actionTargetPick`, or `{ takesTarget: false, sentence: "Ta czynność nie potrzebuje celu." }`. Each target cell carries its time (`itemTargetTime`, which is non-null only for „Wytwórz” and „Zjedz”) and its note (D-306): „leży na tej mapie” at Idź, Zbierz, Obchód and Wyczuj; „{n} w plecaku” or „brak w plecaku — reguła poczeka” at Wyrzuć, Zapal, Zasil, Zjedz, Opatrz and Załóż (explicit list `TAKE_FROM_BACKPACK`); none otherwise, outside a run, and at greyed cells.
- `actionOfKind(state, kind)` — the action a pick sets: first pickable resource (`offeredResources`) or item (`knownTargets`), or `{ kind }` for a kind with no target; `null` when a target kind has none pickable.

## Choices made (with the way rejected and its cost)

1. **Groups with no cell are returned too.** The six action groups and four condition groups are always all present (names always in a row, as D-290 describes). Rejected: drop an empty group as `sectionsOf` does. Cost if wrong: a group name with nothing under it in a fresh game, one line of the drawing to change.
2. **First resource that can be picked follows `offeredResources`** (order of the maps' resource lists, as the caller `rule-panel.tsx` passes today to `withActionKind`), not the order of `RESOURCES`. The slice's Goal says „w kolejności danych”; I read „data” as the map lists, which is what today's code does. Rejected: `RESOURCES` order. Cost if wrong: the first resource of a new pick differs for a kind that takes a resource, e.g. Idź in a map run; no player-visible change in this slice because nothing wires the module yet.
3. **Reuse, no copy.** The module imports `conditionPick`, `actionPick`, `actionTargetPick`, `actionTime`, `offeredResources` from `program-editor.ts` and `knownTargets`, `itemTargetTime` from `item-target-pick.ts`. Nothing of `program-editor.ts` is changed. The only new logic is `targetNote` and the list `TAKE_FROM_BACKPACK`. When Slice 28 removes the old pick functions, the reuse moves into this file: that is the slice's own plan, not a repeat I created now.

## Questions

None that block. Choices 1 and 2 above are the two I would ask the orchestrator to confirm before the slice's review.

## Other places that state what changed

- Search: `rule-picks` across the repository (`git ls-files` and ripgrep, excluding `.the-way`): only the two new files. The change adds a file and states no count, name, list or path elsewhere. Result: **none** other changed.
- Code taken over: none. Reused functions are imported, not copied; the note logic is new code.
- Foundation: no entry changed by this slice.

## Unread material

- `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md`: not read. The slice has no walk (handoff: "Walk: none"), and the change draws no screen, so `SKILL.md` § 3 does not send me to `ui_check.md`.
- `project-level/technology/reserved_choices.md`: not read. The slice needs no language, framework, library or store that the task does not settle.
- `foundations/decisions.md` D-293, D-363, D-289, D-486 (the slice's Goal cites them): not read. I relied on the existing functions that already carry them (`actionTime`, `itemTargetTime`, `actionPrice`, `resourcePick`'s reason), and cited only D-290 and D-306, which I read.
- `src/browser/view/program-editor.ts` lines 60–150 and 200–380 and 764–end: not read (not named by the handoff's Read; I used only the exports I call).
- Everything the handoff names was read: the frozen task ranges, D-290 (11008–11048), D-306 (11122–11140), `src/browser/AGENTS.md`, the three guideline files whole, `styleguide-browser-view.md` whole, `program-editor.ts` 150–200 and 415–764, `item-target-pick.ts`, `slice.md`, `SKILL.md`, the handoff.

## Searches not found or unclear

- The Goal's phrase „w kolejności danych” for the first resource target: unclear (see choice 2).
- `program-editor.ts` has no exported `ActionKind` type; I used `Action["kind"]`, which the other view modules also use. No search result needed.

## Reaches beyond the dispatch

- `src/browser/view/rule-panel.tsx` lines 170–190 and 260–275 (how the panel draws time and calls `withActionKind`), to confirm what D-293 and the first-target rule look like in code today.
- `src/browser/view/rule-sentence.ts`, `src/browser/sim/action-targets.ts`, `src/browser/sim/program.ts` 300–335 (`actionPrice`, `conditionHolds`), `src/browser/sim/game.ts` (`newGame`, `createCharacter`, `send`), `tests/sim/understanding-fixture.mjs`, `tests/view/item-at-least-editor.test.mjs` (header and citation format), `src/browser/sim/data/items.ts` (rows of the target properties, to write the expected values by hand).
- Instruction rules read on hook demand: `scripts.md` and `git.md` (personal rules).

## Working copies

None. I made no worktree, clone, copy or prepared input. The only files outside the repository are test-output logs in the session scratchpad.

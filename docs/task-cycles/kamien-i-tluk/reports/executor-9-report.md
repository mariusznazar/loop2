# Executor report - Slice 9 (make-change, a slice)

**Status:** done with concerns

**Slice:** 9 - The view's tests name the strike as the game names it now (part 2)
**Base:** 22c41642 (branch task/kamien-i-tluk, head at dispatch)
**Commit:** 1403ea2b `test: :white_check_mark: the rule panel, the tabs area, the item pick and the gear pick name the strike as Uderz ...`

**Check result (one line):** the four slice files pass (rule-editor 82/82, tabs-area 14/14, item-verb-panel 6/6, gear-rule-panel 4/4); eslint and prettier --check pass on the four files; nothing failed in the slice's checks; the full gate `npm test` was not run (it is the cycle's or CI's).

## Files changed

| File | Added | Removed |
|---|---|---|
| `tests/view/rule-editor.test.mjs` | 2 | 2 |
| `tests/view/tabs-area.test.mjs` | 3 | 2 |
| `tests/view/item-verb-panel.test.mjs` | 16 | 3 |
| `tests/view/gear-rule-panel.test.mjs` | 2 | 1 |

Total: 4 files, 23 insertions, 8 deletions (as `git show --stat 1403ea2b`).

## Failing tests on the base (22c41642), measured per test

Run with `npm test -- <file>` on the base, before any edit. Logs were in my working copy, since removed.

- `tests/view/rule-editor.test.mjs`: 2 failing of 82.
  - line 1720 "the actions of the pick in the five named groups..." - the group list still says „Uderz — patyk”.
  - line 1767 "the price stands in the name of each action cell..." - looks for the cell „Uderz — patyk” (`a strike leaves the stick`).
- `tests/view/tabs-area.test.mjs`: 2 failing of 14.
  - line 415 "the paragraph of the last encounter..." - the fixture at line 70 uses `strikeWithStick`; TypeError in `dist/browser/view/combat-line.js:79` (reading `status` of undefined).
  - "an entry recorded above the rows drawn draws its own row alone" - same fixture and same TypeError.
- `tests/view/item-verb-panel.test.mjs`: 1 failing of 6 - line 318 "a pick of „Wytwórz” moves on to the field of its target..." - expected bandage, got rope.
- `tests/view/gear-rule-panel.test.mjs`: 1 failing of 4 - line 161 „Załóż” takes its item from a pick... - expected `["Patyk","Opatrunek"]`, got `["Patyk","Tłuk","Opatrunek"]`.

## What changed, and the cause of each expectation change

1. `rule-editor.test.mjs`: the strike's cell and row name become `Uderz` (line 1737 and line 1784). Cause: D-290 as now written, and the data's name of the action (`ACTIONS.strike.label` = "Uderz"). Same way as Slice 8.
2. `tabs-area.test.mjs`: fixture `strikeWithStick` becomes `{ kind: "strike", item: "stick" }` (line 70), as Slice 8 did in `body-blow.test.mjs`. Also `WOLF_AFTER_TEXT` changes from "Mag uderza patykiem: wilk 18/24" to "Mag uderza: wilk 18/24" (see concern 2).
3. `item-verb-panel.test.mjs`: the pick of „Wytwórz” now yields the **rope** as its default target, because the verb takes the first target the pick offers in the data's order (`withActionKind` in `src/browser/view/program-editor.ts:463-491` takes `itemTargets(kind).find(...)`; the rope precedes the bandage in the data). The test was restructured, not only its expected value:
   - it asserts the commit is `{kind:"craft", item:"rope"}` (new constant `CRAFT_ROPE`);
   - it asserts focus moved to the first cell of the target pick (new helper `pickOfField`, same as in `gear-rule-panel.test.mjs`);
   - it then presses the bandage cell, asserts the commit `CRAFT_BANDAGE` (`editor.commits[1]`), and keeps the old checks on the bandage cell (pressed, time, held commits nothing, now `commits.length` 2).
   - Prettier then reflowed one assertion (only formatting).
4. `gear-rule-panel.test.mjs`: the pick of „Załóż” holds the club as well (`["Patyk","Tłuk","Opatrunek"]`), with the same comment as Slice 8's `gear-editor.test.mjs` (D-458, the data's row).

## Own-work check (section 3)

- Requirement: the four view tests describe the strike as the game now gives it (action „Uderz”, target the stick, cell and row „Uderz”, „Wytwórz” offering the data's targets, „Załóż” offering the club), and do not weaken any assertion.
- Check: re-ran each of the four files after the edits; each passes. Also ran eslint and prettier on the four files.
- Result: all pass. I did not run a mutation check; the tests changed only expectations and fixtures, and no new test was added.
- Each expectation change above is an expectation that the data or the decisions changed, not a loosened assertion. The item-verb-panel change is the largest; the reason is in concern 1.

## Choices made

- In `item-verb-panel.test.mjs` I kept the test's purpose (the bandage is picked through the pick of its target) and asserted the rope as the default instead of changing the default in code. Rejected: changing `withActionKind` so the default is the bandage (product code outside this slice, and it would invent a default the foundation does not give); deleting the test's bandage steps (would drop its check of the pick's focus and time).
- `tabs-area.test.mjs` paragraph wording: I took the current data's status („Uderza”) instead of restoring the old „uderza patykiem” (rejected: changing `ACTIONS.strike.status` or `combat-line.ts`, which is product code outside a test slice).

## Concerns

1. **Default target of „Wytwórz”.** The default of a verb picked in the rule panel is now the rope. This follows the code's existing rule and D-313 ("the first target the rule panel offers"), not a new decision. Still, the orchestrator should know that the first target of the pick changed with the data, and that `item-verb-panel.test.mjs` no longer expects the bandage as the default.
2. **Paragraph wording of the strike (question for the orchestrator).** With the strike now a single action, the chronicle paragraph reads "Mag uderza: wilk 18/24" and names no weapon. The former text named the stick ("Mag uderza patykiem"). Neither the task nor the foundation I read states the paragraph's wording for the strike with a weapon. Question: should the paragraph name the weapon ("Mag uderza tłukiem" / "Mag uderza patykiem"), or is "Mag uderza" the intended wording? My recommendation: keep "Mag uderza" (it follows the data as written; naming the weapon would need a rule for the form of each weapon name, which no decision gives), and let a decision say it if the human wants the weapon named.
3. **Neighbouring tests outside this slice fail on the base and are unchanged by me.** Not in the slice's Change; not fixed:
   - `tests/view/combat-line.test.mjs` "a resolved encounter lists both actions and ends with its result" - TypeError `combat-line.js:79` reading `status`; its line 47 still expects "Mag uderza patykiem".
   - `tests/view/gear-words.test.mjs` "a strike that refilled the empty main hand reads its refill as an element before the strike" and "the chronicle writes the refill of an empty main hand as a line of its own..." - TypeError at `combat-line.js:20` (`refillWords`, reading `combat`); its line 138 still expects "Mag uderza patykiem".
   These two files likely belong to a later slice of the plan; I did not measure them against a slice's Checks.

## Reach beyond the handoff

- Read in the product, to explain the failures: `src/browser/view/combat-line.ts:48-100` (the strike text), `src/browser/view/program-editor.ts:463-491` (`withActionKind`, default target), `src/browser/view/rule-panel.tsx:266-305` (`changedProgram`), `src/browser/view/item-target-pick.ts` (head, the pick's data).
- Read in the foundation, by search or passage: D-313 (`foundations/decisions.md:8160-8185`, default target of the band's button), D-306 (`foundations/decisions.md`, rule window fields), D-443, D-457, D-458 (heads and verification, by awk). Task passages: `task-frozen.md` items 4-9 by grep (lines 32-37, 214-216, 258-269 as the search showed).
- Guidelines: `guidelines/testing.md`, whole (read in 3 offsets). `guidelines/coding.md`, whole. Styleguide: see Unread material.
- `tests/view/combat-line.test.mjs` and `tests/view/gear-words.test.mjs`, run only to record their state on the base.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1-1452 (roles, rules, program editor 1292-1377, the window of a rule 1378-1451), and 1903-1931 (the chronicle). **Not read:** lines 1452-1902 (the scene of a map run, the body row, Siedziba and its section, the chronicle's neighbours) and 1932-2118 (the end-of-run window, the list of accounts, mockups, plan of a change, Where in code). These screens are not touched by this slice, and the slice's changes are test expectations only; I did not read them whole, as the method asks.
- `foundations/decisions.md` D-290: read whole (lines 10174-10207).
- `task-frozen.md` item 5 (line 33): read through the handoff's copy, not reopened.
- `tests/view/rule-editor.test.mjs:1720-1795`: read whole.
- `src/browser/AGENTS.md` and the product `AGENTS.md`: their content was in the session's instructions; not reopened.

## Searches not found or unclear

- A foundation passage that states the chronicle wording of the strike with a weapon (`Mag uderza patykiem` or similar): searched `foundations/*.md` and `.runs/task-cycles/kamien-i-tluk/task-frozen.md` for "patykiem", "Mag uderza" and "uderza:" - not found. The only occurrences are in the test files named above.
- A foundation rule that states which target a verb takes by default in the rule panel: searched for "domyśln", "pierwszy cel", "first target", "default target" in `foundations/decisions.md` - only D-313 (for the band button) was found; no entry for the rule panel's verb pick.

## Working copies

- `.runs/executor-9/` held the base run logs, the after-edit logs, and one copy of `item-verb-panel.test.mjs` before prettier. Removed with `rm -rf`; a check afterwards shows the directory is gone.
- No worktree was made.

## Questions

1. (Concern 2) Should the chronicle paragraph name the weapon? Recommendation: no change now; "Mag uderza" follows the data as written.
2. (Concern 3) Are `combat-line.test.mjs` and `gear-words.test.mjs` in a later slice? If not, the orchestrator must add them to a slice; both fail on the base.

## Pushes

None. The branch was committed, not pushed.

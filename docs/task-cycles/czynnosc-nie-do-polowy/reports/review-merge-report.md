FAIL c19b10fa155af36b4f31b83419e738110eb641ab

Review of the merge of `origin/main` (`76717179d`) into the task (`8efc3ff6e`). Merge base `090605bd1`.
Blocking 1, Minor 1, out of scope 0.

## Important (blocking)

### I-1. The made-up action rows of the guard test are no longer valid rows, so its compiler errors can hide a silent place

- **Place:** `tests/invariants/test_new_mechanic_entries.py`, `ACTION_ROW` (lines 42-45, `icon: "sun", iconTitle: "Sun icon"`).
- **What is wrong:** main (PR 297) removed `iconTitle` from `ActionDef` and added the required field `plate` (`src/browser/sim/data/actions.ts`). The test's six made-up rows still hold `iconTitle` and lack `plate`. Git merged both sides with no conflict, and the test stays green.
- **Why it matters:** the test counts any compiler error inside a listed function as "the compiler asks for an entry here". With invalid rows, each statement `const x: ActionDef = ACTIONS[kind]` over all actions is now an error by itself, whatever the function does with a new action. That spelling is in use in five functions today. A listed place that uses it and gains a branch for the rest passes the test. Catching that branch is the only purpose of the test (settlement 1, D-1070, invariant `new-mechanic-entries`). The file's own text, that the kinds have "their rows in `data/`, which every action and condition has", is false after the merge as well.
- **Evidence** (`reports/review-merge-probe.py`, run from the worktree's root):
  - The merged test's rows give 26 errors, complete rows give 15. The 11 extra: 6 on the rows in `data/actions.ts`, and 5 in functions where nothing is missing: `pricedInEnergy`, `programActionDef`, `cooksDish`, `startsInCombat`, `putsIn`.
  - `takenBy` given `default: return [];` and `const { needsInBackpack }: ActionDef = ACTIONS[action.kind];` before its `switch`, as `putsIn` reads its row: the test as merged PASSES. With complete rows it FAILS on `waited-things.ts`, `takenBy`, as it should.
  - The same `default` with today's cast is caught with both kinds of rows.
- **State today:** no listed place is hidden now. All 15 are reported with complete rows too, so the game's rules are not wrong. The guard is what broke.
- **Fix:** in `ACTION_ROW` drop `iconTitle`, add a `plate` (such as `plate: "fire"`), and name an icon that exists, since `sun` is gone from `assets/icons/`. To keep the next required field from doing the same unseen, also assert that the compiler reports no error in the files that receive the made-up rows and shapes (`data/actions.ts`, `data/conditions.ts`, `data/camp-programs.ts`, `types.ts`). With complete rows there is none in `data/actions.ts` today.

## Minor

### M-1. A control names an icon the game no longer has

- **Place:** `tests/sim/content-identifiers.test.mjs`, the control "the scan flags a view file naming a creature, not an icon named after one", its last line with `"wolf-head"`.
- Main renamed the creatures' icons to `wolf`, `bear` and `fox`, the identifiers themselves. An icon named after a creature is now flagged in a view file, so the title says the opposite of what holds. The assertion is still right as a compound that is not flagged. Main dropped the same claim about `wood-stick` from this file's header. Say "not a compound that holds its name".

## What holds together

- The merge equals git's automatic merge but for the one conflict in `cooking.ts`. Its resolution keeps our `CookingAction` and `cooksDish` with main's name „Ugotuj w garnku”. The old name stands nowhere in `src`, `tests`, `balance`, `guidelines`, `foundations`, `scripts`, `.claude` or `README.md`.
- Main brought no new kind of action, condition, creature or item. Its changes to actions are icons, `plate` and one label. The list of 15 places in `guidelines/coding-simulation-module.md` stays complete for them, and each place exists.
- `plate` is a required field, so the guideline's list of fields a row may leave out stays true.
- Main's change of cooling lies in `body.ts` and the data. No place, table or comment of the task states an ambient temperature or a cooling number.
- `actionPrice` is imported from `action-price.js` everywhere, in the files main changed too.
- `saved-game.ts` (trust boundary): main did not touch it. Its moves are read from `minutes: null` through `movesCharacter`, and main changed no `minutes`.
- The rule on new mechanics joins main's sentence on `simulation-import-cycles` with our list, with no contradiction. The identifiers D-1060 (main) and D-1070 (ours) do not collide, and no decision or invariant is doubled.

## Declined to judge

- none

## Checks

- `python -B .runs/task-cycles/czynnosc-nie-do-polowy/reports/review-merge-probe.py`: exit 0, results in I-1.
- `node --test tests/sim/content-identifiers.test.mjs`: 7 pass, on the `dist` already in the worktree, not rebuilt by me.
- `npx eslint --max-warnings 0 src/browser/sim/cooking.ts` and `npx prettier --check` on that file and `guidelines/coding-simulation-module.md`: clean.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- By reading: `git merge-tree` against the result; the diffs of both parents from the base.
- Not run: the full suite (CI runs it), and the 216 tests and type checks the handoff lists, taken from the handoff.
- No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `tests/invariants/loop2_invariant_support.py` (`TreeCopy`), to run the test's own copy in my directory.
- `cycle.md`, its events and choices, to see what was settled about the merge.

## Working copies

- Temporary copies of the tree under `.runs/review-merge/`, made and removed by the probe; the directory is removed too. The probe itself stays in `reports/`.

## Unread material

- `git diff 090605bd1 origin/main -- foundations guidelines`: the foundation part was read as the start of its changed lines, and only its first part, not whole; D-1070 and D-1060 were read whole, D-291 and D-1029 were not. Of the guidelines, read as changed lines: `coding.md`, `coding-simulation-module.md`, `coding-content-data.md`, `coding-python-script.md`, `testing.md`; not the styleguide, `coding-node-script.md` or the rest of `coding-browser-module.md`. No guideline file was read whole.
- Main's changes in `src/browser/view` were searched for imports and reads of `ACTIONS`, not read whole.

## Searches not found or unclear

- none

# Report: executor of Slice 10

**Status:** done

## Commit and files
`6c76f3bc` feat: add „Czujność”, which opens the condition „Napaść możliwa za mniej niż” (D-119, D-120, D-772). Not pushed.

| File | + | - |
|---|---|---|
| src/browser/sim/data/branch-effects.ts | 4 | 1 |
| src/browser/sim/data/branches-without-number.ts | 8 | 0 |
| src/browser/sim/data/skills.ts | 2 | 1 |
| src/browser/sim/program.ts | 11 | 2 |
| src/browser/sim/skills.ts | 34 | 8 |
| src/browser/sim/understanding.ts | 61 | 19 |
| tests/sim/branch-condition.test.mjs | 197 | 0 |

`src/browser/sim/data/conditions.ts`, named in the Change, needed no edit: Slice 9 already gave the condition its revelation.

## Checks
- Test first: `node --test tests/sim/branch-condition.test.mjs` with the data rows in and no behaviour: 6 of 8 failed on assertions (rule taken without the branch, no reason, condition not revealed). After the code: 8 pass, exit 0 (also after Prettier).
- `npm run build`: exit 0.
- `node --test --test-concurrency=2` of the five files of *Checks*: 110 pass, 0 fail.
- `npm run typecheck`: 0 errors.
- `python -B tests/quality/test_function_and_file_size.py` (through the queue): 2 tests OK.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `npx prettier --check` and `npx eslint` on the changed files: exit 0 (Prettier first flagged the new test; fixed with `--write`).
- Extra batch through the queue (23 files of tests/sim, 14 of tests/view, those that touch repertoire, discovery, skills, saved game, rule picks): 589 pass, 55 fail of 644. The failing files run on the base 5a12b1aa (406 tests, 58 fail): every one of the 55 names fails on the base too, none is new. Compared by test name, not by failure message. 3 tests that fail on the base pass now (the three tests that list the condition picks: the condition is no longer offered without the branch).
- Not run: the whole gate (handoff), StrykerJS (the reviewer's), a `progression` measurement (human's signal).

The 55 are in: combat-discovery, completed-understanding, data, deeper-branches, discovery, former-names, saved-game (30), skills, tiers, tree-entry, program-editor, rule-pick-view, rule-picks. They are the announced reds of the *Goal*; `skills.test.mjs` also lists the old `dodging` thresholds, and `former-names.test.mjs` needs `vigilance` in its register (with the other new ids of this task).

## Own-work check
Requirement most likely missed: the order of the reasons when the condition and the action are refused for different causes (D-310). Check: the test "the reason of the branch stands after the archetype and before the suppression of the action" (condition not bought beside a suppressed „Kopnij” gives „gałąź niewykupiona”; bought gives „wygaszone na tej mapie”; an action of the craftsman gives „robi to rzemieślnik”). It failed before the code and passes.

## Walk
Running game (`npm run local` through `tests/browser/local-game.mjs`), headless Chromium of playwright-core, computer layout 1280x720, Windows 11, state sent with the save request. One browser, closed; over 6 GB free at each start.

| Case | By what | Verdict |
|---|---|---|
| Without the branch, the rule with the condition reads „gałąź niewykupiona” and the next rule is the one carried on | run screen, forestDeep, paused at minute 0 | passed (reason at rule 1.1; rule 1.2 ran at start) |
| Without the branch, the editing of the rule marks ✗ although an attack is possible | rule editing, mark's accessible name „niespełniony teraz” | passed |
| With the branch the rule wins and the mark is ✓ | same, second account: „✓ wygrywa”, „spełniony teraz” | passed |
| „Czujność” stands in „Unik przed ciosem”, from level 4, price 3, no „teraz → po kupnie” | character screen, tab Umiejętności | passed |
| It is bought with „Kup” for the 3 points | same screen: rank filled, „Kup” off, „Cofnij” on | passed |
| Side observation | all screens above | nothing beyond the task |

What I did not check: the phone layout; a rule group and a joined condition on screen (tests hold them); a map that suppresses „Unik” (no map of the data does); the first attack in the running game (tests hold the revelation). Left to Slice 16: the pick of the condition. Until it, a character without the branch does not see the condition in the pick at all (unless the rule already holds it, then its cell is greyed with no reason), and outside a map run nobody sees it there.

Screenshots were inspected and removed with the working copy; none was published, as none is shown to the human here.

## Choices
- Effect kind `{ kind: "condition", condition }`, beside `action`; rejected a flag on the condition's data row (two places would say who opens what).
- `branchActionAvailable` and the new `branchConditionAvailable` share `openingsBought` in `skills.ts`; rejected a second copy. It walks `BRANCHES` with no list made, as `skillBonus` does.
- The ✗ comes from `joinedConditionMark`, not from `conditionHolds`, which stays a reading of the world (the Slice 9 tests call it with no branch). The mark asks `skillsOn`, so a suppressing map gives ✗ too.
- Reasons: `outsideReason` takes the action's reason unless it is only the suppression; then a condition's „gałąź niewykupiona” comes first. A gone part and „jeszcze nieodkryte” are unchanged.

## Other places that state what changed
Searched (rg, multiline) for „conditions and items” / „never filtered” / „whatever the predispositions” / „opens a condition” / „otwiera warunek”, the old thresholds `4, 15, 35, 65`, „Unik przed ciosem”, and the callers of `branchActionAvailable`, `conditionInRepertoire`, `repertoireOf`.
- Changed: the comments of `repertoireOf`, `outsideReason`, `JoinedMark`.
- Named only, outside my Change:
  - `foundations/decisions.md` about line 9162 (D-120, *Verification*): „conditions and items never filtered” — a condition of a branch is now filtered.
  - `foundations/decisions.md`: the *Verification* of D-120 („which no test holds yet”), and of D-119, D-300, D-310 where they leave the condition of a branch to an agent's comparison — `tests/sim/branch-condition.test.mjs` now holds parts of it (D-120, D-195, D-310, D-772 quoted).
  - `tests/sim/repertoire.test.mjs:157`: title „conditions and items stay” (still passes).
  - `tests/sim/skills.test.mjs` about line 131: thresholds of `dodging`.

## Reaches beyond the dispatch
- D-771, D-774 passages came with the range of the new entries; glossary entry `repertoire` (checked that it still holds).
- `attack-cooldown.ts`, `attack-possible.test.mjs`, `completed-understanding.ts` (a carried game brings the condition with a held tree: yes), `game.ts` `programOf`, `view/rule-picks.ts` `conditionCells` (what the pick shows until Slice 16), `former-names.test.mjs`, `tests/browser/` helpers for the walk.

## Working copies
- `.runs/executor-10/base` (worktree of 5a12b1aa): removed with `git worktree remove --force`, pruned.
- `.runs/executor-10/` (walk script, screenshots, logs) and `.runs/executor-10-*.{log,names,txt}`: removed.

## Unread material
`foundations/decisions.md` D-126 and the rest read; D-289 (named in *Foundation entries* row 21) not read, it is not in my *Read*. `task.md` only through the passages copied.

## Searches not found or unclear
none

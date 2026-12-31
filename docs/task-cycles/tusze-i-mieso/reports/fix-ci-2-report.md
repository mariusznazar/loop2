# Fix of the red run of all the tests (run 2)

**Status:** done

**Commit:** ab27a0f58 `test: :white_check_mark: bring nine tests up to the carcasses, the meat and „Opraw”` (not pushed).

## Findings: all nine fixed, each a test stating the state before the task; no product code changed

| # | Test | Why it failed | Fix |
|---|---|---|---|
| 1 | `tests/view/map-lines.test.mjs` | „Las — rozstaje” also keeps out the carcasses, meat and dried meat (task points 2 and 6) | the whole sentence in both assertions names them |
| 2 | `tests/sim/simulation-inputs.test.mjs` | the hand-built `combatProgram` had no `tripPlan`, a required field of `Program`; `finishMinute` now reads `program.tripPlan.bring` | the fixture gets an empty `tripPlan` |
| 3 | `tests/sim/places.test.mjs` | `lootBeaten` takes the list „Wynieś” as a new argument | passes `[]`; expected loot unchanged |
| 4 | `tests/view/rule-pick-view.test.mjs` | „Opraw” stands in „Żywność” after „Ugotuj w garnku” (task point 3, D-290) | added at that place |
| 5 | `tests/view/drawings-list.test.mjs` | the dressing has its own movement (task point 11) | „Opraw” added as the last row |
| 6 | `tests/sim/strong-back.test.mjs` | as 3 | as 3 |
| 7 | `tests/sim/program-functions.test.mjs` | dried meat is eaten and made by „Wytwórz” (task point 4) | `driedMeat` beside `driedBerry` |
| 8 | `tests/sim/gear-combat.test.mjs` | the hand-built backpack had no `wolfCarcass` key, which the wolf's row now reads, hence `NaN` | the fixture and the expected backpack hold `wolfCarcass: 0`; the comment says why no carcass comes |
| 9 | `tests/sim/gear-combat-wear.test.mjs` | as 8 | `wolfCarcass: 0` in `NO_PIECES` |

No assertion was weakened.

**On d12a995ba:** none of the nine is named as failing there. This rests on the causes above, each brought by the task; the tests were not run on d12a995ba.

## Checks

- `npm test -- <file>` for each of the nine, one file a run. First round: eight exit 0; `tests/view/map-lines.test.mjs` exit 1 (27 tests, 1 fail), because its second assertion, of `capLines`, held the old sentence too. After that edit it was run again: exit 0, 27 of 27.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- ESLint on the nine files: exit 0. Prettier `--check`: all pass.
- Full gate: not run, as the handoff says.

**Own-work check:** the requirement most at risk was that a carcass comes only where the list „Wynieś” names it, since the updated expectations of 3, 6, 8 and 9 rest on an empty list. Tests 8 and 9 assert `wolfCarcass: 0` after a beaten wolf and pass.

## Other items

- **Working copies:** `.runs/fix-ci-2/` in the task's worktree held the edit scripts and a test log; removed.
- **Reach beyond the dispatch:** `src/browser/sim/loot.ts`, `run.ts` and `types.ts` (signatures and the `Program` type), and the line of D-290 in `foundations/decisions.md` that places „Opraw”.
- **Other places that state what changed:** none; only test expectations and fixtures changed.
- **Defects left uncorrected:** none met.
- **Unread material:** the changed test files were read in the passages the change touches, not whole; `plan.md` was not read.
- **Searches not found or unclear:** none.
- **Choices:** 3 and 6 pass an empty list rather than making `bring` optional in `lootBeaten`; an optional argument would let a caller drop the list „Wynieś” with no type error.

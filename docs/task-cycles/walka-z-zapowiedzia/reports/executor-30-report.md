# Report: executor-30 (Slice 30)

**Status:** done

## Files and commit

Commit `fd634f00a` — `test: :white_check_mark: tell the new conditions in the tests of the pick of a rule`. No product code changed.

- `tests/view/program-editor.test.mjs`
- `tests/view/rule-pick-view.test.mjs`
- `tests/view/rule-picks.test.mjs`

`git diff --stat` before the commit: 52 insertions, 7 deletions in the three files (program-editor 32 changed lines, rule-pick-view 23, rule-picks 4).

What changed: „Wytrzymałość” after „Energia natury” and „Przeciwnik szykuje” after „Zdrowie przeciwnika” in the lists of kinds and cells; rows for both in the test of group conditions (values 50 and move `blow`); the three picks „zwykły cios”, „mocny cios”, „obronę” asserted through `conditionTargetPick` and in the panel; `kickPaw` / „Kopnij w łapę” removed from the lists; the stale D-290 quotation updated and quotations of D-290 and D-1242 added.

In these three files „Kopnij w łapę” stood only as a list entry, never as a stand-in for an action of a branch, so no other action had to take its place.

## Checks

| Command | Exit | Result |
| --- | --- | --- |
| `python -B .the-way/elements/common/foundation_check.py` (base) | 1 | 3 errors: `program-editor.test.mjs:1271` (D-290), `tests/sim/saved-game-spells.test.mjs:932` (D-140), `tests/view/spell-trees.test.mjs:125` (D-379) |
| `python .runs/heavy/heavy.py -- npm run build` | 0 | |
| `... heavy.py -- node --test --test-concurrency=2 <the three files>` (base, seen failing) | 1 | 95 tests, 88 pass, 7 fail |
| same command after the change | 0 | 95 pass, 0 fail |
| `python -B .the-way/elements/common/foundation_check.py` (after) | 1 | the two errors outside this slice remain: `saved-game-spells.test.mjs:932`, `spell-trees.test.mjs:125`; both stood on the base. I did not check that a later slice owns those two files |
| `npx prettier --write <the three files>` | 0 | |
| `npx eslint <the three files>` | 0 | |

The 7 failures on the base: `program-editor.test.mjs:849`, `:1167`, `:1267`; `rule-pick-view.test.mjs:254`, `:514`; `rule-picks.test.mjs:60`, `:112`.

The new assertions of the three picks of „Przeciwnik szykuje” were not seen failing: the product already holds that behaviour, and I did not break it on purpose.

The free memory was not read by my own command before the build and the tests; both went through `heavy.py`, which reported `start after 0 s`.

The full suite was not run.

## Own-work check

Requirement most likely unmet: the tests "list the picks „zwykły cios”, „mocny cios” and „obronę”". The listed cases had no pick of a move at all, so updating the failing lists alone would have left this out. Added one assertion in `program-editor.test.mjs` and one in `rule-pick-view.test.mjs`; both pass. `opponent-prepares-pick.test.mjs` already covers the signs and the marked cell, which I did not repeat.

## Walk

The change alters no behaviour a user sees: it changes tests only.

## Choices

- The builder test „every program the editor builds passes setProgram” gets the new condition kinds but does not switch the move of „Przeciwnik szykuje” (it keeps the default). Rejected: a loop over the three moves, which the Goal does not ask for; `opponent-prepares-pick.test.mjs` passes a pick of a move through `setProgram`. Cost if wrong: the builder does not exercise the other two moves.

## Reaches beyond the dispatch

To learn the data and picks as they stand: `src/browser/sim/data/conditions.ts` (whole), `actions.ts` (parts, by search), `creatures.ts` (`MOVE_KINDS`), `src/browser/view/rule-picks.ts`, `condition-edits.ts` (`withConditionKind`), `tests/view/opponent-prepares-pick.test.mjs`, decisions D-290, D-1242 (rows 8 and 23) and D-1262 (searched with D-1242, not needed).

## Other places that state what changed

Searched `kickPaw` and „Kopnij w łapę” in `tests/view`, `tests/browser`, `tests/balance`, `src/browser`, `balance`, `guidelines`, the glossary. Outside my *Change*, named only, not run:

- `tests/view/branch-fight-movements.test.mjs:13`, `:18`, `:31`
- `tests/view/branch-picks.test.mjs:80`
- `tests/view/drawings-list.test.mjs:355`, `:431`

`src/browser/sim/data/former-names.ts` names `kickPaw` as a former name, which is correct.

## Working copies

`.runs/executor-30/` (the edit script and the output of the runs) and `.runs/executor-30-fc.txt`, a first output of the foundation check: both removed.

## Unread material

none

## Searches not found or unclear

none

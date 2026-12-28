# Executor report, slice 9: the five actions and the two conditions are declared

## Status

done with concerns

The declaration is made and committed. The concerns: seven test files outside *Change* had to be updated, because
they passed on the base and failed after this change and the *Goal* did not announce them; and the version of the
saved game collides with `main` (see "Problems").

## Commits and files

Base cf0dc399.

- 7f06a890 feat: declare the five actions and the two conditions of the furnace
- d1e23ff2 test: name „Przekuj” among the actions of the crafting group
- 52b8a13e test: hold the furnace's actions in the saved document and in the lists of actions

| File | + | - |
|---|---|---|
| src/browser/sim/data/actions.ts | 70 | 3 |
| src/browser/sim/data/conditions.ts | 34 | 2 |
| src/browser/sim/data/items.ts | 13 | 2 |
| src/browser/sim/program-check.ts | 13 | 2 |
| src/browser/sim/program.ts | 12 | 0 |
| src/browser/sim/rule-conditions.ts | 1 | 0 |
| src/browser/sim/types.ts | 12 | 0 |
| src/browser/view/rule-fault-words.ts | 7 | 0 |
| tests/sim/actions.test.mjs (outside Change) | 1 | 1 |
| tests/sim/item-sources.test.mjs (outside Change) | 1 | 0 |
| tests/sim/saved-game-fixture.mjs (outside Change) | 10 | 0 |
| tests/sim/sword.test.mjs (outside Change) | 2 | 0 |
| tests/view/icons.test.mjs (outside Change) | 7 | 6 |
| tests/view/repair-pick.test.mjs (outside Change) | 7 | 1 |
| tests/view/scene-picture.test.mjs (outside Change) | 3 | 1 |

Causes of the changed expectations, each on the side of the data or the requirement:

- actions.test, repair-pick.test: „Przekuj” stands in „Wytwarzanie” (slice Goal, task item 11, D-290).
- item-sources.test: `reforge` gives pieces back, so it says "returns" (D-995).
- sword.test: the sword holds `reforge` with 3 ores (D-995, quoted in the test).
- saved-game-fixture: the record of a manual map run has a key per ordinary action, so the five new kinds, each 0.
  This turned 38 failing tests of saved-game*, carried-fields and enchanted-piece green.
- icons.test: the five actions reuse icons the game has, so their names join the credit lines of those icons.
- scene-picture.test: „Dołóż do pieca” and „Przekuj” name an item, so the test gives each one.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm run build` | 0 | |
| `npm test -- tests/sim/actions.test.mjs` | 0 | 35/35 (failed on one test before d1e23ff2) |
| `npm test -- tests/sim/conditions.test.mjs` | 0 | 17/17 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |
| `node tests/quality/eslint-size-rules.mjs` | 0 | 0 over a threshold |
| `npx eslint` on the changed sim, view and test files; `npx prettier --check tests/sim tests/view src` | 0 | |
| `node --test` over tests/sim, tests/view, tests/balance, tests/*.test.mjs (before 52b8a13e) | non-zero | 8135/8211, 76 failing |
| the same kind of run over saved-game*, carried-fields, enchanted-piece, item-sources, sword, icons, repair-pick, scene-picture (with 52b8a13e) | 0 | 362/362 |
| `node --test` over tests/sim/carried*.test.mjs and furnace.test.mjs (with 52b8a13e) | 0 | 224/224 |
| `node --test --test-concurrency=1 "tests/browser/*.test.mjs"` | 0 | 45/45 |

The whole batch was not run again after 52b8a13e. Of its 76 failures, 44 are in the files rerun green. The other 32:

- **Announced as left failing** (22 tests, pass or not run on the base, see below): data.test (6, passes on the base),
  former-names (1), program-closed-lists (1), rule-pick-data (3), until slice 10; action-coverage (1),
  doing-movements (1), until slice 21; program-editor (3), rule-pick-view (4), rule-picks (2), until slice 25.
  The base run covered data.test of these; the announced others were not run on the base.
- **Failing on the base too** (10 tests, same names in a run of cf0dc399): ready-hands (2), action-targets (1, the two
  verb pairs with the bandage), repertoire (1, Wytwórz and Opatrz with the bandage), fight-coverage (2),
  held-things (1), weapon-hand (3). Not touched.

Announced files that did not fail: condition-directions, rule-conditions, action-suggestion, rule-fault-words,
condition-lines.

Not run: `tests/quality`, `tests/invariants`, `tests/deploy`, `tests/agent_workflow` (Python), the full gate.

## Own-work check

The requirement most likely unmet: "the program check reads and refuses all seven as their neighbours of the campfire"
and what the two conditions read, since no test of this slice holds them. A one-off probe on the built code checked
that `checkAction` rebuilds each of the five actions from its own fields and refuses a wrong or missing target;
that `checkJoinedCondition` takes 0 and 120 and refuses -1, 121, 1.5, a text and null; that `furnaceLeftBelow` reads
the minutes from a far tile and 0 without a furnace and at embers; that `awayFromFurnace` reads the tile in both
directions; and that `actionRefusal` answers „nie ma tu pieca” for all five even with a burning furnace on the tile.
It passed. No finding, so the probe was not kept; slice 10 writes the tests.

## Walk

None. No map of the data has a furnace yet, so no event reveals any of the seven and a user sees no change.

## Reaches beyond the dispatch

- task.md lines 30-48 (read around items 3 and 11); decisions D-425, D-995 and the passage on the order of refusals.
- plan.md: a search for the names of the failing test files, the section of slice 10, to learn whether a later slice
  owns them. It owns none of the seven files changed here (slice 19 lists icons.test for the drawings).
- saved-game.ts, run-record.ts, rule-faults.ts, furnace.ts, revelations.ts, action-targets.ts, scene-picture.ts,
  program-check.ts, and the changed test files; testing.md whole.

## Working copies

`.runs/executor-9/` held a worktree of cf0dc399 (`base`, with its own `npm ci` and build), logs and the probe.
The worktree was removed with `git worktree remove --force` and `git worktree prune`, then the directory was removed.

## Other places that state what changed:

None of them changed here.

- `src/browser/sim/saved-game.ts`, `MOVES` (about line 390): lacks `walkToFurnace`; slice 11 holds the file.
- `src/browser/sim/rule-faults.ts`, `putsIn`, case "returns": reads `def.returns` only, so it says false for
  `reforge`, which gives back through the item's `reforge.returns`. Harmless while `reforge` never starts; slice 16
  (or whichever makes it start) has to read it.
- `actionPrice` (program.ts) gives no price to the furnace's actions yet (D-363's price lines).
- `tests/sim/saved-game-fixture.mjs`, comment over `SEEN`: its counts of the lists ("23 actions, 11 conditions")
  were already out of date before this slice.

## Unread material:

None of what the section's *Read* names. `cycle.md` was not read.

## Searches not found or unclear:

None.

## Choices

- The item's property is `reforge: { returns: { item, count } }`. Rejected: a flat `{ item, count }`. Cost if wrong:
  a rename in one data row and its readers.
- `reforge` says `addsToBackpack: "returns"`. Rejected: "none". Cost if wrong: one value and one line of
  item-sources.test.
- `reforge` stands after „Załataj”, last in „Wytwarzanie”; the two conditions stand after the campfire's in „Teren”.
- The statuses, questions and descriptions of the five actions and two conditions are my wording; the human has not
  seen them. Cost if wrong: texts in the data only.
- `rekindleFurnace` and `reforge` carry the event of the first lighting until slice 13, as the plan says (D-998 ties
  them to the tree).

## Problems

- **Version of the saved game.** `main` has moved ahead (PR #281, e1f5b9c9) and already holds
  `SAVED_GAME_VERSION = 35`; this branch uses 35 too (6f82141d, slice 4). The merge of `main` has to raise this
  branch's version (likely 36) with its carried documents. This slice raises nothing itself: its new kinds change the
  keys of `minutesByAction`, which the branch's unreleased version covers.

## Repeats

None.

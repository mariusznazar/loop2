# Author report: porzadek-po-mapie-z-miesem

## Status

Done. The whole change is committed on `task/porzadek-po-mapie-z-miesem` (base `3e171456c`), not pushed. The tree is clean. The `sweep` comparison is left to the orchestrator and CI has not run.

## Commits

1. `58beeb8ac` refactor(sim): :recycle: say in the lists of those fed alone what they eat
2. `f3aea818f` refactor(sim): :recycle: move who could never feed those fed into the rules
3. `13f3d5f40` refactor(sim): :recycle: name the kind of effect of a dish and answer each kind where they differ

Only the final tree was built and tested. Commits 1 and 2 were not checked on their own.

## Files changed (added/removed lines, whole range)

| File | + | - |
| --- | --- | --- |
| src/browser/sim/action-targets.ts | 12 | 4 |
| src/browser/sim/cooking.ts | 45 | 31 |
| src/browser/sim/data/actions.ts | 5 | 5 |
| src/browser/sim/data/item-rows-dishes.ts | 15 | 5 |
| src/browser/sim/data/item-rows-meat.ts | 0 | 1 |
| src/browser/sim/data/items.ts | 23 | 29 |
| src/browser/sim/dressing.ts | 11 | 1 |
| src/browser/sim/fed.ts | 23 | 2 |
| src/browser/view/body-row.ts | 63 | 81 |
| src/browser/view/knowledge-facts.ts | 13 | 31 |
| src/browser/view/send-lines.ts | 7 | 37 |
| tests/invariants/loop2_invariant_support.py | 35 | 0 |
| tests/invariants/test_new_mechanic_entries.py | 7 | 36 |
| tests/quality/test_dish_effect_types.py (new) | 70 | 0 |
| tests/sim/action-targets.test.mjs | 31 | 0 |
| tests/sim/dishes-data.test.mjs | 14 | 4 |
| tests/sim/fed.test.mjs | 21 | 0 |
| tests/sim/mushrooms-with-berries.test.mjs | 6 | 1 |

No foundation entry was carried by the task and none was written.

## What was done

1. Dish effects. A dish now has one `effect` with `kind` and `minutes` (`DishEffect` in items.ts). `byDishEffect` in cooking.ts asks for an answer for every kind, and the knowledge card (`dishParts`), the cell a working dish stands under (`standsUnder`) and the explanation sentence (`dishSentence`) use it. A `strengthens` dish may name only `strike`, `throwWeapon` or `kick`.
2. What those fed eat. The `animalFood` mark and the `secondProperty` field are gone. The feed action's target rule says `fedLists`, and what stands on a fed group's list is a target.
3. Rules out of the screen. `fromCarcass` is in dressing.ts and `couldEverFeed` in fed.ts. send-lines.ts only calls them.

## Checks

| Command | Result |
| --- | --- |
| `git -C .the-way rev-parse HEAD` | `05c7b2724b8d246d007518ad38d3e955c977fef8`, equal to the gitlink |
| `npm.cmd ci` (shared queue) | exit 0 |
| `npm.cmd run build` (queue), first run | exit 1: `ItemRow` referring to `ActionId` made a type circle |
| `npm.cmd run build` (queue), after making `DishEffect` generic over the verb | exit 0 |
| `prettier --check` on the changed files | pass |
| `node --test --test-concurrency=2`, 56 files of tests/sim and tests/view that concern the change (queue) | exit 0, 642 of 642 pass |
| same, second batch: tests/sim/simulation-inputs and the maps, send card, character entry, waiting and camp files of tests/view | exit 0, 102 of 102 pass |
| `python -B tests/quality/test_dish_effect_types.py` | exit 0, 2 tests |
| `python -B tests/invariants/test_new_mechanic_entries.py` | exit 0, 1 test |
| `python -B tests/invariants/test_simulation_isolation.py` | exit 0, 6 tests |
| `python -B tests/invariants/test_simulation_type_check.py` | exit 0, 4 tests |
| `python -B tests/quality/test_quality_invariants.py` | exit 0, 8 tests |
| `python -B tests/quality/test_function_and_file_size.py` | exit 0, 2 tests |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 error, 0 warn, 154 info |
| `node .runs/author/same-words.mjs` (base `3e171456c` built from `git archive`, against the change) | 296 entries equal |

The last check compares, for base and change: base values and origins of every item, targets of every action kind, the "cannot make" sentence for every archetype and map, and the dish lines and explanations of the body row for every dish and for none, in cold surroundings. The script is kept beside this report as `author-same-words.mjs`; its import paths are relative to the removed `.runs/author/`.

The new tests were written after the code, so each was shown to fail by breaking the code:

- The `onFedList` condition set to false in `dist/browser/sim/action-targets.js`: `node --test tests/sim/action-targets.test.mjs` exit 1 (25 pass, the 2 new tests fail). Restored: exit 0.
- The keys of `ByDishEffect` made optional in cooking.ts: the new-kind type test exit 1, failing for all 3 places. Restored with `git checkout -- src/browser/sim/cooking.ts` (from the index).

Not broken on purpose: the two new tests of `fromCarcass` and `couldEverFeed` in tests/sim/fed.test.mjs, and the spell test of test_dish_effect_types.py (the kind test and the spell test are separate, and only the first was run against a break).

## Not run

- The full gate (`npm test`): CI on the request runs it, as the limits of this session say.
- A browser walk: the change alters no behaviour a user sees in the running product. The words and the targets are the same, which the comparison above shows.

No command ran longer than 15 minutes.

## Left to the orchestrator

The `sweep` comparison before and after the change (the acceptance criterion on identical results), as in `.claude/skills/loop2-balance/SKILL.md`, section "A rebuild of the simulation": every reference program on its map, seeds 1–500, same flags, base `3e171456c` against the head, result files compared byte for byte. The flags come from `REFERENCE_PROGRAM_MAPS` and `NEEDS`, and three programs need a `measuredBy` overlay. The change touches no code of enchanted things, so no `--full` measurement.

## Own-work check

The requirement most at risk was "the same words for every dish, character and map, and the same feed targets", since three screen places and the target rule were rewritten. The comparison against the built base covers it. "More than one kind may stand under one body value" holds by construction: `standsUnder` is keyed by kind, so a new kind may answer a cell another already uses.

## Choices

- `kind` and `minutes` both sit in the `effect` object. Rejected: `minutes` beside `effect`.
- A table by kind (`byDishEffect`) rather than a `switch`, which stays silent about a missing case where the function returns `string | null`. Cost: one type cast inside it.
- `StrengthenedAction` is a hand-written union in items.ts. Rejected: deriving it from the action rows. Cost: if combat starts adding dish damage to another action, the union must be extended.
- `fedLists` is a field of the feed action's target rule, read from data in action-targets.ts. Rejected: a function in fed.ts, which risks an import cycle (D-1040). The general target rule still has a second source of targets, though no longer a second item property.
- `couldEverFeed` is in fed.ts. Rejected: understanding.ts beside `couldEverMake`, a file of about 1050 lines.
- The type test is in tests/quality. Rejected: tests/invariants, where each test names an invariant and the part map lists the files.
- The compiler helpers moved from test_new_mechanic_entries.py into loop2_invariant_support.py rather than being copied.
- `dishSlowing`, `dishHaste` and `dishDamage` in the rules stay questions about one kind each; the task names the three screen places.
- The zero-percent guards of the explanation sentence were dropped; the data never holds 0.

## Reaches beyond the dispatch

tests/invariants/test_new_mechanic_entries.py and loop2_invariant_support.py (changed; the task's context names the former as the example to follow), the first lines of tests/quality/test_invariant_support.py (import pattern), the section "A rebuild of the simulation" of the balance skill, the build-tools and agent-workflow parts of foundations/part_map.md, D-425 (size limits), a search of the glossary, the head of the shared queue's heavy.py, and the rules files a hook asked to be read (scripts.md, git.md).

## Other places that state what changed

Searched tracked files outside `.the-way` for `animalFood`, `secondProperty`, "second property", `cannotFeed`, `dishStrengthening`, `dishMinutes(`, `DishEffect`, "food of animals" and `dish.slows|hastens|strengthens`: only hits in the new code. Searched Polish and English phrases about the second mark and the three effects outside foundations and assets: only unrelated hits. The glossary has no dish entry. The balance instrument reads only `dish.of`, which is unchanged. Nothing else to change.

## Unread material

None of the named material. `guidelines/styleguide-browser-view.md` was read whole only after the change was made and committed; nothing in it calls for a change, since no word, token or look changed.

## Searches not found or unclear

None.

## Values not passing reckoning

None.

## Working copies

- `.runs/author/` in the worktree (the base build from `git archive` in `.runs/author/base`, scripts and logs): removed. It was not a git worktree.
- `.runs/base` is a git worktree at `3e171456c` that I did not make. I left it in place.
- `node_modules` and `dist` at the root of the worktree are the product's own and stay; `dist` is the build of the change.

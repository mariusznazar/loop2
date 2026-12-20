FAIL 23cf7cb0ccdee7fa67487a87d02c8899f60fcc95

# Review 1 — Slice 1 (the counts of Wiedza in the game state and the saved game of version 24)

Range `00b5a86b..23cf7cb0` (commits `f5225cf9`, `23cf7cb0`); `git rev-parse HEAD` in the worktree is `23cf7cb0`, the head given. `.the-way` stands at `fad4c659`, the commit the gitlink records.

## Findings

### Important

**I1. The new simulation test is not registered with the mutation runner, so the gate's test `tests/quality/test_mutation_test_selection.py` fails.**
- Place: `stryker.config.json` (`tap.testFiles`), with the new file `tests/sim/knowledge-seen.test.mjs`.
- What is wrong: the slice adds `tests/sim/knowledge-seen.test.mjs` but does not list it in `stryker.config.json`. The invariant `mutation-test-selection` (`foundations/invariants.md:618`: "The StrykerJS configuration lists every `tests/sim/*.test.mjs` file except `rules.test.mjs`.") and the rule "Test files in the gate" of `guidelines/testing.md` require that listing.
- Why it matters: the one command fails on a test that the slice does not name among the failures it leaves on purpose. The slice names only `previous-programs`, `saved-game-pieces` and `saved-game-spells`, and Slice 2 fixes only those. The plan never mentions `stryker.config.json`, so no later slice fixes this. While the file is unregistered, a mutation run of `knowledge-seen.ts` runs none of its own tests.
- Evidence: `npm test -- tests/quality/test_mutation_test_selection.py` at the head fails with `AssertionError: Items in the second set but not the first: 'tests/sim/knowledge-seen.test.mjs'`.
- Fix: add `"tests/sim/knowledge-seen.test.mjs"` to `tap.testFiles` in alphabetical order (after `judging.test.mjs`).
- Contradiction: yes — invariant `mutation-test-selection`.

**I2. The tests of `enterKnowledge` show growth in only one list on its own (the items). Dropping the growth check of trees, actions, conditions or creatures passes every test.**
- Place: `src/browser/sim/knowledge-seen.ts:25-29` (the `grown` disjunction) and `tests/sim/knowledge-seen.test.mjs`. The case "an entering that finds one list grown sets every count to the length of its list and changes nothing it was given" grows only `items`. The case "an entering sets the counts of all five lists at once …" grows all five together, so any one of the five checks is enough to pass it.
- What is wrong: D-531 (`foundations/decisions.md:5008`) requires the entering to set the counts wherever any kind has grown. Its *Rationale* names the case of one kind alone: "an entering after a new condition alone changes the game state and saves it though nothing on the screen is new". Its *Verification* names the test "an entering of the screen Wiedza setting each count to the number of things of its kind". For four of the five kinds, no test fails if that kind's growth is ignored. The most likely regression — someone drops `conditions` from the check because the screen does not show conditions — would go unseen. The counts would then stay behind, and a condition discovered later would never make the entering save.
- Why it matters: by the rule "Mutation testing" of `guidelines/testing.md`, each surviving mutant that is a real gap in required behaviour needs an assertion. These are real gaps, not equivalent mutants. The executor's own mutation check ("setting only the grown counts: caught by the five-lists test") does not cover this mutation.
- Evidence: StrykerJS on `src/browser/sim/knowledge-seen.ts` (run in a worktree of the head, with `knowledge-seen.test.mjs` added to the runner's list) left 8 survivors, all in the `grown` expression. `counts.trees > seen.trees` → `false`, `counts.actions > seen.actions` → `false`, `counts.conditions > seen.conditions` → `false` and `counts.creatures > seen.creatures` → `false` each survived, as did the `||` → `&&` variants among the first three. Score 71.43 % for the file: 20 killed, 8 survived. The lines of `saved-game.ts` (1843–1864) scored 100 %, 7 of 7 killed.
- Fix: run the "one list grown" case once for each of the five lists (for example a table over `trees`, `actions`, `conditions`, `items`, `creatures`). Each run grows that one list and asserts a new state with every count at its length.
- Contradiction: no


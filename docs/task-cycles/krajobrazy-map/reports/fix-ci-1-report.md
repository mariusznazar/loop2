# Report — fix of the red CI run, task krajobrazy-map

**Status:** done

## Files and commit
- `stryker.config.json` (+1 / -0): `tests/sim/map-landscapes.test.mjs` added to `tap.testFiles`, after `map-card.test.mjs`.
- Commit `25f78247` `test: :white_check_mark: list the landscape test among the files of the mutation tests`, on top of `164f7f8e`. Not pushed.

## Findings
- **`test_every_simulation_test_except_source_rules_is_listed` (mutation-test-selection): fixed.** The test below failed before the edit and passes after it.

## Checks
| Command | Exit | Note |
|---|---|---|
| `python -B -m unittest tests/quality/test_mutation_test_selection.py` (before) | 1 | `tests/sim/map-landscapes.test.mjs` missing from the list |
| same command (after) | 0 | 1 test OK |
| `npm test -- tests/sim/map-landscapes.test.mjs` | 0 | builds, 9/9 pass |
| `node --test --test-concurrency=3 tests/sim/map-landscapes.test.mjs` (on the built code) | 0 | 9/9 pass, the file runs by itself |
| `node node_modules/prettier/bin/prettier.cjs --check stryker.config.json` | 0 | |

Not run: `npm test` whole (CI on the request is the gate) and StrykerJS (the handoff excludes the whole list; so the file was not run under Stryker's sandbox).

**Own-work check:** the requirement is that the file the mutation tests now list also runs alone on the built code; the `node --test` run above shows 9/9.

**Reach beyond the dispatch:** `guidelines/testing.md`, `guidelines/coding.md` (read whole, required by AGENTS.md before a change to tests or product configuration) and the git rules of the user's instructions (before the commit).

**Working copies:** none.

**Other places that state what changed:** searched tracked files outside `.the-way` for `map-card.test` (a neighbour in the list): only `stryker.config.json`. No other place lists these files.

**Defects left uncorrected:** none.

**Unread material:** none.

**Searches not found or unclear:** the handoff names the method `.the-way/task-cycle/make-change/SKILL.md`, which does not exist; the method is `.the-way/task-cycle/change/SKILL.md` with `fix.md`, which I read.

**Choices:** none beyond the position in the list (alphabetical, as its neighbours).

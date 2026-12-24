PASS 25f7824711a3582f727950d55ebbc17dd2c8c7e2

Range reviewed: 164f7f8e..25f78247 (one line added to `stryker.config.json`).

## Findings
None: 0 blocking, 0 Minor, 0 out of scope.

## Findings file
- `test_every_simulation_test_except_source_rules_is_listed` (mutation-test-selection): **fixed**. `tests/sim/map-landscapes.test.mjs` stands at `stryker.config.json:113`, the test passes on the head, and the test itself is unchanged.

## Declined to judge
None.

## Checks
- `python -B -m unittest tests/quality/test_mutation_test_selection.py`: exit 0, 1 test OK.
- `node --test tests/sim/map-landscapes.test.mjs`: exit 0, 9/9 pass, on the `dist/` already in the worktree (not rebuilt by me). Its product imports are from `dist/browser/sim/`.
- Search of tracked files for `map-run-layout.test` (a neighbour in the list) and `map-landscapes.test`: no other list of these files; `guidelines/testing.md:325` states the rule without naming files.
- Not run: `npm test` whole and StrykerJS (excluded by the handoff), so the file is unverified inside Stryker's sandbox. CI has not been seen on this head.

## Reach beyond the dispatch
- `guidelines/testing.md`, lines 315-345: what it says of the list in `stryker.config.json`.

## Working copies
None.

## Unread material
None of the dispatch. `guidelines/testing.md` was read only in the lines above, not whole; `guidelines/coding.md` was not read.

## Searches not found or unclear
None.

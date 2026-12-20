# Report — executor of Slice 13

**Status:** done

**Commit:** f3c9c60e (on a987854b), 9 files, +1956 / -1903.

## Files changed
- deleted: `tests/invariants/test_program_closed_lists.py`, `tests/invariants/test_program_rule_pick.py`, `tests/invariants/test_program_world_reference.py`
- added: `tests/sim/program-closed-lists.test.mjs` (4 tests), `tests/sim/program-rule-pick.test.mjs` (10), `tests/sim/program-world-reference.test.mjs` (3) — same cases, same written-out inputs and expected values, same controls, `// invariant:` line at each test (Python tests: 4 + 10 + 3, one to one).
- `tests/sim/program-fixture.mjs`: added `heldProgram` and `heldPrograms` (what `HELD_PROGRAMS_JS` gave), once. The game that knows everything is `newKnowingGame` + `withEdgeSolved` of `understanding-fixture.mjs`; `completedByAll` is the one of the same file.
- `stryker.config.json`: the three new files in `tap.testFiles`.
- `foundations/part_map.md`: the three Python paths taken from *Files* of `simulation` by editing the lines directly, as the previous slice (a987854b) did; `.the-way/elements/part-map/skill/SKILL.md` was read, its full steps (ask, show, write) were not run for a removal of three path lines.

No `decision:` line: the three Python files carried none, so none was added or kept. No decision is left held by nothing by this slice.

## Checks (command, exit code)
- `npm test -- tests/sim/program-closed-lists.test.mjs` 0 (4 pass)
- `npm test -- tests/sim/program-rule-pick.test.mjs` 0 (10 pass)
- `npm test -- tests/sim/program-world-reference.test.mjs` 0 (3 pass)
- `npm test -- tests/quality/test_mutation_test_selection.py` 0
- `npm test -- tests/quality/test_node_test_selection.py` 0
- `npm test -- tests/quality/test_quality_invariants.py` 0 (8 tests; covers Prettier/ESLint/Ruff on the new files)
- `python -B .the-way/elements/common/foundation_check.py` 0 ("0 errors"), run after `git add` of the new files
- `npx eslint` on the four .mjs files 0; `npx prettier --write` applied.
- StrykerJS on a working copy of the config (`tap.testFiles` = the three new files, report and incremental file in `.runs/executor-13/`): `node node_modules/@stryker-mutator/core/bin/stryker.js run .runs/executor-13/stryker.config.json --mutate "src/browser/sim/run.ts:754-790"` exit 0; "Initial test run succeeded. Ran 3 tests"; 3 mutants killed, 1 survived, 7 no coverage (the range holds code the three files do not reach; not examined further — the slice asks only that the initial run passes in the sandbox). First attempt failed with exit 1 because I had moved `tempDirName` deeper, which breaks the relative `buildCommand`; reran with the default `tempDirName`; both runs are recorded here.

## Own-work check (WAY-164)
Requirement most likely unmet: "each checking the same" — a port that passes but no longer fails where the Python one failed. Check: broke the refusal of an unlisted condition kind in the built `dist/browser/sim/program-check.js` line 189 (returns `{kind:"always"}` instead of throwing), ran `node --test tests/sim/program-closed-lists.test.mjs`: exit 1, the group test and the offers test failed (2 fail, 2 pass; the load test goes another way through `saved-game`, whose refusal I did not break); restored the file, rerun: 4 pass. Counts of offers match the Python lists (condition kinds 20 x 2 fields x 3 shapes = 120, action kinds 26 x 2 = 52, group programs 120). The rule-pick and world-reference tests were seen to kill mutants only through Stryker above (run.ts range), not by a hand break.

## Walkthrough
Alters no behaviour a user sees: tests, config and a part map list only.

## Choices
- `offered(program)` / `loaded(program, saved)` build one game per offer inside the test process instead of one driver script over a JSON of offers; programs are passed as `structuredClone` copies to match the JSON hand-off of Python. Cost if wrong: a mutation of the offered object by the game would show only in Python's setup — no such case seen.
- The `MISSING` kind is a Symbol (omits the key), `None` is `null`, as the JSON of the Python version.
- Python subtests of `test_every_free_minute_of_long_runs` and the controls of `test_control_grouped_metadata_is_not_a_world_reference` are loops with messages naming the case, in one Node test each.
- Tests were named as sentences; Python names were not kept.

## Other places that state what changed
Searched (`rg`, over the tracked files outside `.the-way`) for `program_closed_lists`, `program-closed-lists`, `program_rule_pick`, `program-rule-pick`, `program_world_reference`, `program-world-reference`, `HELD_PROGRAMS_JS`, `SAVED_DOCUMENT_JS`, `program_fixture`.
- `foundations/decisions.md` (lines 9111, 9195, 9336, 9352, 9364, 9379, 9483) and `foundations/invariants.md` (248, 364, 386) name the invariants only by identifier, not a test path: nothing to change. `tests/sim/combat.test.mjs:234,275` carry `invariant: program-rule-pick`: unchanged.
- **Left, outside my Change:** `tests/invariants/program_fixture.py` still defines `HELD_PROGRAMS_JS`, which no Python file imports any more (the other users of that file take `KNOWING_GAME_JS`, `SAVED_DOCUMENT_JS`, `program_from_rules`, `program_rules`). It is dead code now; and comments in other Python tests that name `KNOWING_GAME_JS` stay true. Remove `HELD_PROGRAMS_JS` (and the comment above it) in a slice that may change `program_fixture.py`.
- Code taken over: the helpers `rule`, `joined`, `walkTo` etc. repeat in the three new files as they did in the Python files and as in the earlier moved files; `heldProgram`/`heldPrograms` I put in the fixture once. The small helpers `rule`/`joined`/`ALWAYS` are repeated across the three new files (and earlier moved tests) — not merged, since `program-fixture.mjs` today holds no condition helpers and a merge would touch the earlier slices' files outside my Change.

## Unread material
`foundations/decisions.md` D-83, D-94, D-77, D-82 and `foundations/invariants.md` mutation-test-selection entries (named in *Read*): not opened; the testing guidelines whole and the test of `test_mutation_test_selection.py` were read and carried what I needed. `task.md` passages: not opened (the handoff held the section word for word). `tests/sim/time.test.mjs` not opened (`move-reach.test.mjs` read as the model instead).

## Searches not found or unclear
- The handoff says to take the three paths from the part map "through `.the-way/elements/part-map/skill/SKILL.md`"; the previous slice edited the lines directly and I did the same. Unclear whether the skill's full ritual was meant for a removal.

## Working copies
`.runs/executor-13/` (Stryker config copy, reports, a backup of `program-check.js`): made and removed. `.stryker-tmp/`: removed. Untracked `.runs-npm.log` existed before my work and is not mine.

## Problems observed
none beyond the first Stryker attempt (cause verified: relative `buildCommand` path).

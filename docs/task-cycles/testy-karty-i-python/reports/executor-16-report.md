# Report — executor of Slice 16

**Status:** done

**Commit:** see `git log -1` on task/testy-karty-i-python (one commit on base be88ebcc): tests/sim/simulation-inputs.test.mjs +659, tests/invariants/test_simulation_inputs.py -596 (deleted), stryker.config.json +1, foundations/part_map.md -1, tests/sim/catch-up.test.mjs 2 lines, tests/sim/loop.test.mjs 1 line.

## What was made
- The Node program of the Python test is now the Node test, with the same inputs, the same deep-snapshot checker, the same table of functions, the same controls and the same assertions. Two tests, each with `// invariant: simulation-inputs`. It imports the built modules from `dist/browser/sim/` by a path from `import.meta.url`; no copy of the tree and no file written.
- Programs: `programWithRules` / `programFromRules` of `tests/sim/program-fixture.mjs`. Game: `withEdgeSolved(newKnowingGame())` of `tests/sim/understanding-fixture.mjs` (the Python `KNOWING_GAME_JS` had Skraj lasu solved; the Node fixture needs `withEdgeSolved` for that). The first run failed with "map forest is not available" before that fix.
- No `decision:` line existed in the Python file and none was added; no decision is left held by nothing.
- Part map: the path left the *Files* of `simulation` by a line removal, the same as the precedent commit be88ebcc (the skill's `write.md` gives no other step for a removed path).
- `stryker.config.json`: new file joins `tap.testFiles`, alphabetical.
- Comments of catch-up/loop now name `tests/sim/simulation-inputs.test.mjs`, and catch-up names `tests/sim/minute-span-split.test.mjs`.

## Checks (command, exit code)
- `npm test -- tests/sim/simulation-inputs.test.mjs` 0 (2 pass)
- `npm test -- tests/sim/catch-up.test.mjs` 0
- `npm test -- tests/sim/loop.test.mjs` 0
- `npm test -- tests/quality/test_mutation_test_selection.py` 0
- `npm test -- tests/quality/test_node_test_selection.py` 0
- `npm test -- tests/quality/test_quality_invariants.py` 0
- `python -B .the-way/elements/common/foundation_check.py` 0 ("0 errors")
- StrykerJS on a copy of the config in `.runs/executor-16/` (reports there; only the new file in `tap.testFiles`), `node node_modules/@stryker-mutator/core/bin/stryker.js run .runs/executor-16/stryker.config.json --mutate "src/browser/sim/game.ts:651-659"` exit 0; "Initial test run succeeded. Ran 1 tests in 21 seconds". (All 14 mutants survived — expected, the test checks only that inputs stay unchanged; the check asked for was the initial run.)
- `git ls-files -z -- ':!.the-way' tests/sim | xargs -0 rg -n 'test_simulation_inputs\.py|test_minute_span_split\.py'` no match.
- `npx prettier --check` of the three tests: clean.

## Own-work check (WAY-164)
Requirement most likely missed: the new test must fail when a function changes its input (the old test did). Check: patched `dist/browser/sim/game.js` `setPaused` to write `state.paused = paused`, ran `node --test tests/sim/simulation-inputs.test.mjs`: test "no exported function changes its arguments" failed with "an exported function of the simulation changed a value passed to it" (exit non-zero); control test passed. Restored dist from backup; rerun passed (`npm test -- tests/sim/simulation-inputs.test.mjs` exit 0 with a fresh build). Failing-first of the new file: the first run failed on the missing solved map (fixture), described above.

## Behaviour a user sees
None changed: tests and configuration only.

## Other places that state what changed
Searched the whole repo (minus `.the-way`) for `test_simulation_inputs` / `simulation_inputs`: only the part map line (changed) and the two tests/sim comments (changed). `foundations/invariants.md` simulation-inputs has method `test` and names no file; `guidelines/coding-*.md` name only the invariant. Nothing else. `tests/invariants/program_fixture.py` (`KNOWING_GAME_JS`, `program_from_rules`) stays: still used by other Python tests; not checked further.
Repeats: the checker/driver code was taken over from the Python file and removed there; no second copy remains.

## Unread material
`guidelines/testing.md` and `guidelines/coding.md`: first part only (testing.md read to its start, output truncated; coding.md first 300 lines not seen, truncated by the tool). Foundation entries D-83, D-94, D-77, D-82, invariants.md mutation-test-selection, the task.md ranges, `.the-way/elements/part-map/skill/decide_entry.md`/`first_map.md`: not read; I read `SKILL.md` and `write.md` of the part-map skill. `tests/quality/test_mutation_test_selection.py` source not read (run only).

## Searches not found or unclear
none

## Reaches beyond the dispatch
none.

## Working copies
`.runs/executor-16/` (Stryker config, logs, backup of dist game.js) removed.

# Report — executor of Slice 15

**Status:** done

## Commit

- be88ebcc — test: :recycle: move the 3 Python tests of the action in progress, the split of a span of minutes and the pace of a map run ... (committed by explicit paths)

## Files changed

- `tests/sim/action-in-progress.test.mjs` (new, 2 tests)
- `tests/sim/minute-span-split.test.mjs` (new, 9 tests)
- `tests/sim/player-map-run-pace.test.mjs` (new, 12 tests)
- `tests/invariants/test_action_in_progress.py`, `tests/invariants/test_minute_span_split.py`, `tests/invariants/test_player_map_run_pace.py` (deleted)
- `stryker.config.json` (+3 lines: the three new files in `tap.testFiles`, in alphabetical places)
- `foundations/part_map.md` (-3 lines: the three Python paths left the *Files* of `simulation`; removed the way slices 11-14 did)
- `tests/sim/program-fixture.mjs`: not changed; no helper was needed by two or more of the moved tests that the fixtures did not already give (`programFromRules`, `fewerSticksThan`, `newKnowingGame`, `withEdgeSolved`).

## Checks (command, exit code)

- `npm test -- tests/sim/action-in-progress.test.mjs` — 0 (2 pass)
- `npm test -- tests/sim/minute-span-split.test.mjs` — 0 (9 pass; also after Prettier)
- `npm test -- tests/sim/player-map-run-pace.test.mjs` — 0 (12 pass; also after Prettier)
- `npm test -- tests/quality/test_mutation_test_selection.py` — 0
- `npm test -- tests/quality/test_node_test_selection.py` — 0
- `npm test -- tests/quality/test_quality_invariants.py` — first run 1 (Prettier: 2 of my new files not formatted); fixed with `npx prettier --write` on the three files, rerun 0
- `npx eslint` on the three new files — 0
- `python -B .the-way/elements/common/foundation_check.py` — 0 ("0 errors"), run before and after the commit
- StrykerJS on a working copy of `stryker.config.json` in `.runs/executor-15/` (`tap.testFiles` = the three new files, reports there): `node node_modules/@stryker-mutator/core/bin/stryker.js run .runs/executor-15/stryker.config.json --mutate "src/browser/sim/game.ts:840-851"` — 0; the initial test run passed, the new files ran in the sandbox; 25 mutants, 22 killed, 3 survived (about 30 s). The survivors: `realMs * gameMinutesPerRealSecond` to `realMs / gameMinutesPerRealSecond` (game.ts:841; equivalent while the balance value is 1 — a guess, not verified) and two `run?.` to `run.` (game.ts:846-847; equivalent, `run` is present there).

No check ran longer than 15 minutes. No failing test needed a measure on the base.

## Own-work check (WAY-164)

- Requirement most likely not met: "the same cases and controls, the same inputs and expected values written out" — a port could silently drop a control or a split, or make a comparison vacuous.
- Check: the three tests' mutation run above (22 of 25 mutants of the pace and span code in `game.ts:840-851` killed by the new files alone, which shows the ported comparisons fail when the code breaks); a count of tests against the Python ones (action-in-progress 2/2, minute-span-split 9/9, player-map-run-pace 12/12); every control test kept, including "the comparison flags breaks"; every table row copied with its expected minute, pause, carry, discovery, pace, completion and death. All pass.
- Not independently re-run: each invariant's test "seen failing" with the command — the tests are ports of existing invariant tests; the Stryker kills above stand for it.

## Choices

- Tables of the pace test keep the Python tuple shape as arrays, with `null` for Python's `None` (no map run / paused not checked).
- `KNOWING_CONTROL` was started in Python from `START[:3] + [ ["send", SENT, T] ]`, which equals `START`; written as `START`.
- Python `subTest` loops became plain loops with the case named in the assertion message, so the first failing case stops the test (Python continued). Cost if wrong: one failing case hides later ones in the same run.
- The state is copied with `JSON.parse(JSON.stringify(...))` in the span-split test to match the original JSON records; `structuredClone` elsewhere.
- `decision:` lines: the Python files carried exactly one, `D-20 "The program chooses again at the next free game minute"` at the first test of action-in-progress. It stays: a break of the program choosing before the next free game minute fails that test, so the test holds the sentence. No other test of the three carried a `decision:` line, and none was added. No decision is left without a holder by this slice (D-20 is held also by `tests/sim/actions.test.mjs`, `flow.test.mjs`, `time.test.mjs`).
- Leading doc comments rewritten from docstring form to `//` form, with the reading of the sentence kept; only the lines about the built copy and the Node driver script were rewritten to say the modules are imported.

## Reaches beyond the dispatch

none. (I read D-83's use only through the handoff text; I did not open `foundations/decisions.md` for D-94, D-77, D-82 or the invariants of mutation-test-selection and the three invariants beyond the lines I printed with `sed`: `foundations/invariants.md:185-215` and `:545-560`.)

## Other places that state what changed

- Searched: `git ls-files -z -- ':!.the-way' | xargs -0 rg -n "test_action_in_progress|test_minute_span_split|test_player_map_run_pace|action_in_progress|minute_span_split|player_map_run_pace"` — one hit left: `tests/sim/catch-up.test.mjs:38` names `tests/invariants/test_minute_span_split.py`; outside my *Change*, Slice 16 brings it to the new file (named, not changed). `foundations/part_map.md` changed (lines removed).
- Code taken over: the Python `rule()` / `program_from_rules` helpers became `programFromRules` of `tests/sim/program-fixture.mjs` and `fewerSticksThan`, both existing; the Python `KNOWING_GAME_JS` became `newKnowingGame`/`withEdgeSolved` of `understanding-fixture.mjs`. `ACCEPTANCE` of the span-split test repeats the program of `tests/sim/acceptance.test.mjs` (its header says so); I did not check it for drift against that file and did not merge it (it is not in my *Change*; whether it is the same program is a guess). `tests/invariants/program_fixture.py` and `KNOWING_GAME_JS` are still used by other Python tests, so they stay.

## Unread material

- `foundations/decisions.md` D-83, D-94, D-77, D-82 entries, `foundations/invariants.md` mutation-test-selection (`:618-626`), `tests/quality/test_mutation_test_selection.py`, `tests/sim/time.test.mjs:1-60` (read only the first 30 lines), `.the-way/task-cycle/change/slice.md` (read the first 55 lines, which hold its whole content that applies), `.the-way/elements/part-map/skill/*` beyond SKILL.md, `decide_entry.md` and `write.md`. `guidelines/testing.md` and `guidelines/coding.md` read whole. `src/browser/AGENTS.md` not read (slice does not touch `src/browser/`).

## Searches not found or unclear

- none

## Working copies

- `.runs/executor-15/` (the Stryker working copy and its reports) — removed before return.
- Untracked `.runs-npm.log` at the repo root existed before my work (it is in the initial git status); left as is.

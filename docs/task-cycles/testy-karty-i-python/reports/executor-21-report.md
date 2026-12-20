# Report — Slice 21

**Status:** done

Commit: d72f7872 on task/testy-karty-i-python.

## Files changed
- src/browser/sim/run.ts: new exported type `MapRunOptions`; `newMapRun(map, seed, program, ids, options = {})` destructures with today's defaults.
- src/browser/sim/game.ts, src/browser/sim/judging.ts, src/browser/sim/loop.ts, balance/engine.mjs: callers pass the object.
- guidelines/coding-simulation-module.md: row for `src/browser/sim/run-end.ts` (copy, as its neighbours), before `run-record.ts`.

## Checks (command, exit code)
All `npm test -- <file>`, all exit 0: tests/sim/flow.test.mjs, tests/sim/loop.test.mjs, tests/sim/time.test.mjs, tests/balance/engine.test.mjs, tests/balance/loop.test.mjs, tests/invariants/test_simulation_type_check.py, tests/quality/test_function_and_file_size.py, tests/quality/test_quality_invariants.py.
`npx prettier --check` on the five code files: pass. No full gate run. No test failed, so no base measure was needed.

## Own-work check (WAY-164)
Requirement: a backpack can no longer stand in the place of the wear by position, and callers' behaviour is unchanged. Check: the four callers pass every field by name from the same sources as before (compared against the old positional order); the loop, flow, time and balance tests that run through these callers pass. Tests that still call with more than four positional arguments are left to Slices 22-24, as the Goal says; not run.

## Other places that state what changed
Searched `newMapRun` over git-tracked files outside `.the-way`: the remaining hits are the changed callers, a comment at balance/engine.mjs:3 and guidelines/coding-balance-instrument.md:37 (name the function only, not its signature), and tests (Slices 22-24, or four-argument callers). Nothing else states the signature. Nothing changed beyond the Change list.

## Walkthrough
Alters no behaviour a user sees: a refactor of an argument list.

## Choices
Defaults kept in a destructuring in the function body. Cost if wrong: none.

## Unread material
D-437, D-425, invariant simulation-inputs and guidelines/coding-balance-instrument.md were not opened: the change adds no state mutation, and the size and quality checks pass. coding.md, testing.md, coding-simulation-module.md, SKILL.md and slice.md were read whole.

## Searches not found or unclear
none

## Working copies
none made; check logs written under .runs/ were removed.

## Reaches beyond the dispatch
none

# Report — executor of Slice 20

**Status:** done

**Commit:** 409a2d6c (base 8e40eaf4)

## Files changed
- `src/browser/sim/run-end.ts` — new, 6 lines: `mapRunEnded`, imports a type alone.
- `src/browser/sim/run.ts` — +2 −8: imports `mapRunEnded` from `run-end.js` and re-exports it (importers stay); the "written out twice" comment is gone; the `if (mapRunEnded(run)) return ...` line of `stepMinute` is gone.
- `src/browser/sim/skills.ts` — +2 −7: `purchaseOpen` calls `mapRunEnded`; the last sentence of its comment is gone.
- `src/browser/sim/game.ts` — +9 −... : new `requireSafeMoment(moment, name?)`; `momentAfter`, `newGame`, `settleDeath`, `settleCompletion`, `withSaveTime` call it; each message is the one thrown before (prefix `name: `, none for `momentAfter`).
- `balance/engine.mjs` — comment of `runOnce` says "of the explicit `seed`" (rewrapped).

## Checks (command, exit code)
All run as `npm test -- <file>`, exit 0: tests/sim/skills.test.mjs, completion, death, time, flow, rules (.test.mjs), tests/balance/engine.test.mjs, tests/invariants/test_simulation_isolation.py, test_simulation_type_check.py, tests/quality/test_function_and_file_size.py, tests/quality/test_quality_invariants.py. The `rg` for "a new kind of end goes into both" over `git ls-files -z -- ':!.the-way' src` printed no match. Also `python -B .the-way/elements/common/foundation_check.py`: 0 errors. Prettier run on the five files. No check failed; no test needed a measure on the base.

## Own-work check (WAY-164)
Requirement most likely missed: "none changing what the game computes" — the refused-moment texts and the ended-run behaviour. Check: the existing tests of time/death/completion/flow/skills (which assert the RangeError cases and the purchases) pass; the removed line in `stepMinute` is covered because `minuteBeforePick` returns `{run, events: [], picks:false}` and `finishMinute` returns `{run, events: []}` for an ended run, so `stepMinute` gives the same `{run, events: []}`. Passed.

## Choices
- `requireSafeMoment` takes an optional name prefix so `momentAfter` keeps its prefix-less text; rejected: five separate helpers.
- `mapRunEnded` keeps `MapRun` as its parameter type, as before.

## Other places that state what changed
- Searched: "a new kind of end goes into both" (no match left); `mapRunEnded` importers (all import from `run.js`/`game.js`, unchanged); `purchaseOpen`; paths `sim/run.ts`, `sim/skills.ts` in foundations/guidelines.
- Named, not changed (outside my Change): `guidelines/coding-simulation-module.md` table "Files of this kind" (lines 28-60) lists every file of `src/browser/sim/` and has no row for the new `src/browser/sim/run-end.ts`; a row (`copy`) is probably due, by the orchestrator's decision. Foundation check passes without it.

## Walkthrough
Alters no behaviour a user sees: a move of one function, a shared guard with unchanged texts, a dropped redundant check and comments.

## Reaches beyond the dispatch
none besides `guidelines/coding-simulation-module.md` read for the table above.

## Working copies
`.runs/executor-20/` held only test logs; removed.

## Unread material
`foundations/decisions.md` D-425 and D-393, `foundations/invariants.md` simulation-isolation and simulation-inputs, `guidelines/coding-simulation-module.md` and `guidelines/coding-balance-instrument.md` (read only the file table and a seed grep), `src/browser/AGENTS.md`, task.md passages: not read whole; D-437 read whole. Covered by the isolation/type-check/size tests passing.

## Searches not found or unclear
none

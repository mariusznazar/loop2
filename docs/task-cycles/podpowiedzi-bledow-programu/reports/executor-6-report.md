# Report: executor of slice 6, `podpowiedzi-bledow-programu`

- **Status:** done

## Files and commits

Commit `d3f87836` (feat: count the 15 seconds of a rule's fault in a manual map run and keep or remove its mark).

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/fault-marks.ts` (new) | 303 | 0 |
| `src/browser/sim/game.ts` | 35 | 14 |
| `src/browser/sim/first-rule.ts` | 22 | 15 |
| `src/browser/sim/programs.ts` | 16 | 9 |
| `src/browser/sim/skills.ts` | 5 | 4 |
| `src/browser/sim/reset-scope.ts` | 3 | 0 |
| `guidelines/coding-simulation-module.md` | 1 | 0 |
| `tests/sim/fault-marks.test.mjs` (new) | 217 | 0 |
| `tests/sim/fault-marks-kept.test.mjs` (new) | 314 | 0 |
| `tests/sim/fault-marks-fixture.mjs` (new, outside *Change*) | 108 | 0 |

## Interface for the next slices

- `standingMarks(state, shown)` in `src/browser/sim/fault-marks.ts`; `shown: MarkedProgram` is `{ kind: "copy" } | { kind: "saved"; programId }`, the shape of the view's `ShownProgram`. It returns `Record<RuleId, RuleFault of rule-faults.ts>`: the entries at 15 000 ms, each with the fault the present program gives (the numbers included). Empty beside any program other than the one the counts stand beside.
- The other exports (`faultSearch`, `faultsAfterMinute`, `faultsAtRunEnd`, `startedFaults`, `rejudgedFaults`, `rejudgedAfterBranch`, `noFaults`) are the steps the game's acts call.

## Checks

Test first: `node --test --test-concurrency=3 tests/sim/fault-marks.test.mjs tests/sim/fault-marks-kept.test.mjs` against a stub `standingMarks` and no wiring: exit 1, 33 tests, 27 failed.

While making them pass:

- The same command failed with 13, then 3, then 1 failures, from wrong inputs in my new tests (a „Wędruj” rule that is itself covered; a satiety threshold of 200; a campfire that needs a revealed tile; a hand-made completion the load refused for streak, minute and `minutesByAction`) and from edits not yet applied. Inputs were corrected; no expected fault or count was changed to fit the code, except `neededBy` which follows the threshold fixture moved from the campfire to „Mam co najmniej”.
- The first run of the slice's first check group: exit 1, 216 tests, 1 failed, `take-back.test.mjs` „a take-back in a paused map run is taken…”: `judgedNow` read the copy of a hand-made map run without one. Fault of my change; fixed with `rejudgedAfterBranch` (a purchase in a going map run judges nothing). Rerun: exit 0, 216 of 216.
- Mutation by hand: the Understanding comparison removed from the memo of `faultSearch`, `node --test tests/sim/fault-marks.test.mjs` exit 1 (the case „a rule the Understanding comes to hold…”), restored.

Final, on `d3f87836`:

- `npm run build`: exit 0
- the first check group of the section (10 files): exit 0, 217 of 217
- the second check group (7 files): exit 0, 163 of 163
- `npx eslint` on the changed source and tests, `npx prettier --check` on `src/browser/sim`, the new tests and the guideline: exit 0
- `python -B tests/quality/test_function_and_file_size.py`: exit 0
- `python -B tests/invariants/test_simulation_isolation.py`: exit 0
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors

Not run: `progression` (the orchestrator runs it, by the handoff's change); `npm test` (cycle's limits); StrykerJS (the reviewer's). No command ran longer than 15 minutes.

Deviation from the handoff's limits: the test batches and `tests/quality/test_function_and_file_size.py` were not run through the queue `heavy.py`, and part of them ran in the foreground (at most 3 test processes).

## Sweep before and after

Command, three times each, before on the base `f346280b` and after on `d3f87836`:

`node balance/cli.mjs sweep --map forestEdge --program forestDecent --seeds 1-3000 --out <file>` (after `npm run build`)

- Before: 63.2 s, 62.9 s, 57.0 s. After: 46.8 s, 44.0 s, 43.0 s.
- Outputs identical (same SHA-256): `reports/executor-6-sweep-before.txt`, `reports/executor-6-sweep-after.txt`.
- **The sweep does not run the changed code**: `balance/engine.mjs` calls `stepMinute`, not `advanceMinutes`. The difference in time is the load of the computer and says nothing of this slice.

Two measures that do run it:

- `reports/executor-6-probe.mjs` (ran from `.runs/executor-6/`, imports are relative to there): every reference program, 3 seeds, 600 calls of `advanceMinutes(state, 1)` each. Before: 11.4, 12.1, 12.9 s. After: 10.9, 10.4, 9.4 s. The state without `ruleFaults` hashes the same before and after (`d2e9811f…`).
- `node balance/cli.mjs campaign --player edge-daily-decent`: before 157 s, after 130 s, outputs identical (SHA-256 `9282264c…`).

## Own-work check

- Requirement most likely missed: „The work of a game minute stays small”. The probe above on the first complete version (before the commit): 54.3, 58.7, 57.5 s against 11–13 s, about five times slower for spans of one minute, which is how the page passes time. Cause, measured: `reachOf` costs about 0.57 ms and `ruleFaults` 0.2 ms, once per span. Corrected by keeping the last search of each program (see *Choices*); after it 10.9, 12.8, 11.7 s.
- Second: „every state these functions make is loaded by the strict load”. `reports/executor-6-fuzz.mjs`: 400 random sequences of the game's acts, 20 102 states, 3 870 with entries, 1 494 with a standing mark; each loaded and no entry belonged to a started rule; 0 failures.

## Walk

None. The slice writes entries into the game state and its save, and no screen reads them before Slice 9. The walk of To do 3 and 5 is left to Slice 9, as the section's *Goal* says.

## Choices

- **Memo of the span's search** (`searches`, a `WeakMap` by program object, keyed also by the Understanding, the skills of the run, the map and the character), as `run-readouts.ts` keeps its forecasts. Rejected: a search per span, about five times slower. Cost if wrong: a stale search where a program object were changed in place, which the simulation does not do.
- **The span's search holds the faults of an empty backpack and empty gear**, which silence nothing, so it is a superset of the faults of every minute; `faultInSight` judges each with the real ones. Rejected: the faults of the backpack at the span's start, which would miss a fault that appears within the span.
- **A switch of program begins a contradiction at the switch** (D-305 „from the change that made them so”); covered and threshold faults begin at the next minute, as after any change. Rejected: nothing until the next minute; „Zakończ” in a pause right after the switch would then leave no mark. Cost if wrong: one line in `switchProgram`'s path.
- **The minute that ends the map run begins no entry**, it only stands the begun ones.
- **A reset that removes the characters clears the entries** even where the counts stay: the outing would name a character gone, which the load refuses.
- **`standingMarks` leaves out an entry whose present program gives no fault** with the backpack of the moment.
- **The counts are now counted at each game minute** in `passMinutes`, not once at the span's end, so that a start removes its entry in its own minute; the results are the same (probe, campaign).
- **`withFirstRuleWritten` judges the entries itself**, for `writeFirstRule` (`tutorial.ts`, outside my *Change*). Within a span the minute's step judges them again with the present run.
- **A fixture file** `tests/sim/fault-marks-fixture.mjs` for the two test files, rather than the same helpers twice.

## Concerns for the reviewer

- **Import cycles:** `fault-marks.ts` imports `programs.ts` (`programById`, `sameData`), which imports it; `skills.ts` likewise through `rule-faults.ts`. Only functions cross them; each built module of `sim/` and `sim/data/` was imported alone without error.

## Other places that state what changed

- The list of simulation files in `guidelines/coding-simulation-module.md`: row added (in *Change*).
- Docstrings of `end`, `Span.state`, `deleteProgram`, `switchProgram`, `withFirstRuleWritten`: updated (in *Change*).
- **Repeat, named only:** the number 15 000 stands as `FAULT_WAIT_MS` in `src/browser/sim/saved-game.ts:508` (Slice 4, outside my *Change*) and in `src/browser/sim/fault-marks.ts`. Merging it means exporting one and importing it in the other.
- Searched `src/browser`, `scripts`, `balance` for `outing: null`, `15_000`, `15000`, and `guidelines/*.md` for `ruleFaults`: nothing else (`account-api.ts` `defaultTimeoutMs` is another 15 000).

## Reaches beyond the dispatch

- `task.md`: read whole, though *Read* names ranges.
- `guidelines/testing.md`: read whole, lines 156-283 beyond the ranges.
- `.the-way/task-cycle/change/slice.md`, `walkthrough.md`: named by the method.
- `foundations/decisions.md` D-305 whole (the sentences of the `decision:` lines), D-425 (size thresholds).
- `src/browser/sim/run-end.ts`, `rule-conditions.ts`, `tutorial.ts`, `judging.ts`, ranges of `saved-game.ts` and `loop.ts`: the signatures and the load's rules the module meets.
- `src/browser/view/program-panel.tsx` (`shownContent`) and `src/browser/AGENTS.md`: the shape of the view's reading.
- `balance/engine.mjs`, the head of the balance skill: which commands run `advanceMinutes`.
- Tests `rule-faults`, `completion`, `reset-scope`, `take-back`, `tutorial`, the fixtures `understanding-fixture.mjs`, `program-fixture.mjs`, `tests/quality/eslint-size-rules.mjs`: shapes of existing tests.

## Working copies

No worktree or clone. `.runs/executor-6/` (logs, edit scripts, probes, the campaign outputs) is removed; the sweep outputs, the probe and the fuzz script are kept in `reports/`. One stray copy of a built file was written to `/tmp/dc.bak` while debugging, against the rule, and removed. A line added to `dist/browser/sim/saved-game.js` while debugging was overwritten by the later builds.

## Unread material

- `src/browser/sim/types.ts`: read in part (lines 750-845).
- `tests/sim/program-counts.test.mjs`: read in part (lines 1-150).
- Everything else named: whole or the named ranges.

## Searches not found or unclear

none

## Merge of the waiting time (sent back by the orchestrator)

Commit `f9ca5330` (refactor: share the waiting time of a fault's mark between the game and the load), after `d3f87836`. No behaviour change. It settles the repeat named above under *Other places that state what changed*: `FAULT_WAIT_MS` is exported by `src/browser/sim/fault-marks.ts` and imported by `src/browser/sim/saved-game.ts`, which is **changed outside my *Change*, at the orchestrator's request**.

- `npm run build`: exit 0
- `node --test --test-concurrency=3 tests/sim/saved-game.test.mjs tests/sim/fault-marks.test.mjs tests/sim/fault-marks-kept.test.mjs`: exit 0, 119 of 119
- `python -B tests/invariants/test_simulation_isolation.py`: exit 0
- `npx prettier --check` and `npx eslint` on the two files: exit 0
- `saved-game.js` and `fault-marks.js` each imported alone: no error

`.runs/executor-6/`, made again for these checks, is removed.

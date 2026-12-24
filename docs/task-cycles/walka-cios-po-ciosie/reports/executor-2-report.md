# Report - executor of slice 2

**Status:** done with concerns. The one concern: the size test fails on `src/browser/sim/data/maps.ts`, on the base too.

## Change and commit

Commit `a63fefae` on `task/walka-cios-po-ciosie`.

- `src/browser/sim/run-readouts.ts` (+20 -1): `encounterTurns` answers `{ kind: "notYet" }`, passing no minute, where `resolveMinute - minute > BALANCE.combatMinutes`; the answer is remembered per state object in a `WeakMap`.
- `tests/sim/encounter-turns.test.mjs` (+34): three new cases.

`saved-game.ts`, the rules of a fight, the draw and the form of the save are unchanged.

## Checks

Failing run first, on the build of the base (`8c810904`, source unchanged):

- `node --test --test-concurrency=2 --test-name-pattern="farther away|counted once" tests/sim/encounter-turns.test.mjs` - exit 1; both fail by assertion (`turns` given where `notYet` expected; two different result objects).
- The third case, the loaded save with the fight ending at `Number.MAX_SAFE_INTEGER`, was left out of the failing run on purpose: the base code would pass minutes without end and no test timeout can stop a synchronous loop. Its break is covered by the six-minute case, seen failing.

After the change:

- `npm run typecheck` (background, outside the queue, 6 GB free) - exit 0.
- `npm run build` (the same way) - exit 0. The base build before the change ran through the queue: `heavy.py -- npm run build`, exit 0.
- `node --test --test-concurrency=2 tests/sim/encounter-turns.test.mjs tests/sim/encounters.test.mjs tests/sim/saved-game.test.mjs` - exit 0, 126 of 126.
- `heavy.py -- npm test -- tests/invariants/test_simulation_isolation.py` - exit 0.
- `heavy.py -- npm test -- tests/quality/test_function_and_file_size.py` - **exit 1**: `src/browser/sim/data/maps.ts:992: File has too many lines (807). Maximum allowed is 800.` The only file or function it names.
- The same command on a copy of the base commit `8c810904` - fails with the same line (`FAILED (failures=1)`). Not this slice's fault; `maps.ts` is outside my *Change* and was not touched.
- `python -B .the-way/elements/common/foundation_check.py` - exit 0, 0 errors.
- Full gate `npm test` without a file: not run, as the handoff says (CI on the request).

Slice 1's test files, run apart after the build:

- `node --test --test-concurrency=2 tests/view/scene-picture.test.mjs tests/view/scene-timeline-effects.test.mjs tests/view/scene-marks.test.mjs tests/view/scene-host.test.mjs tests/view/scene-figure.test.mjs` - exit 0, 214 of 214.

No check command ran longer than 15 minutes.

## Measurement (spec, choice 9)

One count of the turns of an attack in „Las — głębiej" with a one-rule program (kick): median 1.3 to 1.4 ms over 200 counts in Node, first call 7 to 9 ms (cold code). Two runs on this computer. A repeated ask for the same state object is a map lookup. Script: `reports/executor-2-measure.mjs`, run as `node docs/task-cycles/walka-cios-po-ciosie/reports/executor-2-measure.mjs` from the worktree root.

## Own-work check

Requirement most likely unmet: "any other answer passes at most that many minutes", that is, the loop `while (passed.run!.activeCombat)` always ends. A hand-changed save may hold a `resolveMinute` at or before the current minute (`attack()` in `saved-game.ts` asks only `resolveMinute >= attackMinute`), and a run that ended with `activeCombat` still set would loop for ever. Checked by reading `minuteBeforePick` and `finishMinute` in `run.ts`: a minute of a fight passes no body step, so no death of needs; a past or due end resolves in the first minute passed; a death in the turns and a completion both clear `activeCombat`. So the loop passes at most `max(1, resolveMinute - minute)` minutes, at most 5. No failure found; this was a reading, not a run.

## Walk through the product

The slice alters no behaviour a user sees: nothing outside the tests calls `encounterTurns` yet (Slice 24 makes the scene ask).

## Choices

- Kind name `notYet`. Rejected: folding it into `noEncounter`, which would tell a later reader that no fight is under way. Cost if wrong: a rename, no reader yet.
- Memory in a `WeakMap` keyed by the state, the counting moved to `countTurns`. The callers of one state get one shared object; a caller that changed it in place would change the answer for the others (the same holds for `nowAndNext`).
- The bound compares `resolveMinute - minute` alone; an end already past is left as before (resolves in one minute).
- No `decision:` or `invariant:` line on the new tests: the bound stands in the spec, I found no recorded decision holding it, and the cases are no refusal of the load.

## Reaches beyond the dispatch

- `src/browser/AGENTS.md`: the repository's instructions ask for it when working there.
- `src/browser/sim/run.ts` (`minuteBeforePick`, `finishMinute`), `game.ts` (`advanceMinutes`), `saved-game.ts` (`attack`), `run-end.ts`, `data/balance.ts`: to check that the passing ends.
- A search of `foundations/decisions.md` for a decision on the bound: none found.

## Working copies

- `.runs/executor-2/base`, a worktree of `8c810904` for the size test on the base: removed with `git worktree remove --force` and `git worktree prune`.
- `.runs/executor-2/` (the edit script, the first measuring script and the check logs): removed.
- Kept: `reports/executor-2-measure.mjs`.

## Other places that state what changed

Searched `encounterTurns|EncounterTurns|mapSolvedFirst|noEncounter` outside `.the-way`, `.runs` and `dist`: only `run-readouts.ts` (changed, its type comment included) and `tests/sim/encounter-turns.test.mjs`. D-532 speaks of "the turns of a fight a function of the simulation computed", which still holds. No other place found. No code was taken over, so no repeat.

**Unread material:** none.

**Searches not found or unclear:** none.

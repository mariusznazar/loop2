PASS a63fefaef7dd05cce48f6ba7b3b12a5466ec1d6e

# Review of slice 2, range 8c810904..a63fefae

## Findings

Critical: none. Important: none.

**Minor 1 - the rule of the answer *not yet* stands in no foundation entry.** `tests/sim/encounter-turns.test.mjs:268` ("no turns are counted yet for a fight that ends farther away than a fight lasts"). `guidelines/testing.md`, "Where the expected value comes from", asks that a requirement a test needs enter the foundation first. The length, five minutes, is in D-141, and a hang is a failure that needs no source, so the bound itself is grounded. The answer of a kind of its own beyond it comes only from the spec (choice 9), and D-830 says without exception that the function gives the turns at the attack. Consequence: after the cycle a reader finds no entry for why such a fight gets no turns. No code is wrong. Evidence: a search of `foundations/` for `encounterTurns`, "farther away" and "far minute", and the reading of D-141 and D-830.

Out of scope: none.

## What was verified

- Goal of the slice: an end more than `BALANCE.combatMinutes` away gives `notYet` and passes no minute; exactly five minutes away still gives the turns; the answer is remembered for the state object; `saved-game.ts`, the rules of a fight, the draw and the form of the save are untouched (the diff holds two files).
- "Tury liczą się od nowa, gdy zmieni się coś": the memory is keyed by the state object, a change makes a new one, and the existing case of a changed program passes.
- The loop always ends: by reading `minuteBeforePick` and `finishMinute` (`run.ts`), `advanceMinutes` (`game.ts`) and `plainMapRun` and `attack` (`saved-game.ts`), and by the probe below. The load refuses an attack going on beside an ended map run or an activity; a due or past end resolves in the first minute. This confirms by a run what the executor had only read.
- Crafted input at the trust boundary: the probe below, with no exception, no hang and the state unchanged in every case.
- Tests: each new behaviour breaks a test when removed (mutations below). No code made for a test's input. No invariant test changed. No reserved choice. Comments and structure follow the coding guidelines and the pattern of `nowAndNext` in the same file.
- The author's own-work check names the weakest requirement rightly. Its judgment that no user-visible behaviour changes holds: `src/` has no caller of `encounterTurns`. No screenshots in the range.
- Search for other places repeated (`encounterTurns` in `src`, `tests`, `foundations`, `guidelines`): only the two changed files.

## Declined to judge

- The size test's failure on `src/browser/sim/data/maps.ts`: on the base too, outside this slice, as the handoff says.
- How the scene draws `notYet`: Slice 24.

## Checks

- `node reports/review-slice-2-probe.mjs`, run from a copy of `dist/` and `tests/sim/` with the file in `tests/sim/` (its imports are relative to that place) - exit 0. End 5 minutes ahead: turns; 6 ahead: notYet; at `Number.MAX_SAFE_INTEGER`: notYet; an old attack with a far end: notYet; end now, end long past, minute and end both at the maximum, minute 3 below it: turns; minute 6 below it: notYet; health 0 and the maximum of beaten attacks: turns. Each in under 11 ms.
- `node --test --test-concurrency=2` on `encounter-turns`, `encounters` and `saved-game` tests, in the copy - 126 of 126 pass (142 s).
- Mutations of the built `run-readouts.js` in the copy, against `encounter-turns.test.mjs`: `>` to `>=`: 7 cases fail; bound one minute wider: 1 fails, the six-minute case; the memory not written: 1 fails, the counted-once case.
- `npx --no-install prettier --check` and `npx --no-install eslint` on the two changed files - exit 0 and exit 0.
- The build tested was the worktree's `dist/`, written after the source of the head and holding the change; I did not rebuild.
- `npm run typecheck` - exit 0. `foundation_check.py` - exit 0, 0 errors. `heavy.py -- npm test -- tests/invariants/test_simulation_isolation.py` - exit 0, 6 of 6.
- Not run by me, taken from the executor's report: `npm run build` and the size test, whose known failure is on the base. Not run by anyone: the full gate, left to CI.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/sim/run.ts`, `game.ts` (`advanceMinutes`), `run-end.ts`, `saved-game.ts` (the map run and the attack): whether the passing of minutes ends.
- `foundations/decisions.md` D-830 (whole), D-831 (as far as its paragraph on reduced motion): whether the foundation holds the rule of *not yet*.
- `src/browser/AGENTS.md`: the repository's instructions ask for it.

## Working copies

- `.runs/review-slice-2/` (copies of `dist/` and `tests/sim/`, the mutated file): removed. Kept: `reports/review-slice-2-probe.mjs`.

## Unread material

None.

## Searches not found or unclear

- A foundation entry for the bound of the count or the answer *not yet*: not found (Minor 1).
- The handoff's section "The executor's selection" is empty; I took the plan's *Read* list as the selection.

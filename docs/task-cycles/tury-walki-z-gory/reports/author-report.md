# Author report — tury-walki-z-gory

**Status:** done

## Change

Commit `20ffda4f` (`feat: give the turns of the attack under way from the simulation`):

- `src/browser/sim/run-readouts.ts` (+29 / -4): new type `EncounterTurns` and function `encounterTurns(state)`; the file header now names the turns.
- `tests/sim/encounter-turns.test.mjs` (+255 / -0): new, 10 cases.

`combat.ts`, `resolveCombat`, `CombatExchange` and `types.ts` are unchanged. No existing simulation function is moved or restructured. No foundation entry is written or changed.

`encounterTurns(state)` returns one of:

- `{ kind: "turns", result: CombatResult }` — `result` holds the exchanges, `characterFirst` (the order within a turn), the outcome and what the fight leaves;
- `{ kind: "mapSolvedFirst" }` — the map is solved in an earlier minute of the attack;
- `{ kind: "noEncounter" }` — no attack is under way, or there is no map run.

It passes the game's own minutes with `advanceMinutes`, one at a time, until the attack is over, and reads `lastCombat.result`.

## Choices

- File: `run-readouts.ts`, beside the read-ahead of „Potem”. Rejected: a new simulation file (a new row in the table of `coding-simulation-module.md` for about 25 lines). Cost if wrong: one move and its imports.
- Shape: a union with `kind`, as `NextLine` has. Rejected: `CombatResult | null` plus a second signal (two "no turns" answers would be told apart by convention). Cost if wrong: the callers of task 6.
- The result is the whole `CombatResult`, not a narrowed copy. Rejected: a type with exchanges, order and outcome only (a second shape to keep in step with the concurrent change of combat). Cost if wrong: task 6 narrows it.
- No remembered answer; task 6 decides when to ask. Rejected: a `WeakMap` by state like `nowAndNext` (no caller yet, and the state changes every game minute). Cost if wrong: task 6 adds the memory; the time of one call is not measured.
- One minute per `advanceMinutes` call. Rejected: one call for the remaining minutes (a discovery stops the span short; the discovery case fails on it, see below).
- The guard `mapRunEnded(run)` answers `noEncounter`. The game never leaves an ended map run with an attack under way; without the guard such a loaded state would loop for ever. No test holds the guard, since its removal would hang a test, not fail it.
- Not handled, observed by reading `saved-game.ts`: the load admits any `resolveMinute` at or after `attackMinute`, so a hand-edited save with a very large one would make `encounterTurns` pass that many minutes in one call. The game itself only writes `attackMinute + 5`. Rejected: a cap on the loop (it would give a wrong answer for such a state). Cost if wrong: a frozen page for a player who edited their own save.

## Checks

Failing run first (function returning `noEncounter`):

- `npm test -- tests/sim/encounter-turns.test.mjs` — exit 1, 9 of 10 failed on assertions, the "no attack under way" case passed.

After the implementation:

- the same command — exit 1, 9 of 10 passed; the resource case failed its precondition. Cause, verified in `program.ts` (`stockHere`): the condition reads 0 on a tile not revealed. The test's tiles are now revealed. No assertion was weakened.
- the same command — exit 0, 10 of 10; repeated after the last edit, exit 0.
- the same command with the loop replaced for a moment by one `advanceMinutes` call for the remaining minutes — exit 1 (the discovery case), as intended; the source was restored.
- `npm run build` — exit 0.
- `npx eslint` and `npx prettier --check` on both files — exit 0.
- `node --test tests/sim/<name>.test.mjs` for `simulation-inputs`, `simulation-randomness`, `purity`, `rules`, `content-identifiers`, `encounters`, `rule-signs`, `tutorial` — each exit 0.
- `npm test -- tests/invariants/test_simulation_isolation.py` — exit 0.
- `npm test -- tests/quality/test_function_and_file_size.py` — exit 0.
- `npm test -- tests/quality/test_quality_invariants.py` — exit 0 (8 tests, 158 s).
- `python -B .the-way/elements/common/foundation_check.py` — exit 1 (3 quotations in the new test did not begin a sentence of D-71 or D-131), then exit 1 (2 quotations of D-71 carried a wrong word), then exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0.

Not run: the full gate `npm test` (CI runs it on the request); `progression` (no existing function restructured, and the handoff forbids it); StrykerJS (the reviewer's run).

## Own-work check

Requirement most likely unmet: the function gives the turns of the whole fight from any of its minutes, although the game loop stops at a discovery. Check: the discovery case, and the one-call mutation above. The case passes on the code and fails on the mutation.

## Walk

The change alters no behaviour a user sees: no screen calls the function.

## Reach beyond the dispatch

- `game.ts`, `run.ts`, `combat.ts`, `world.ts`, `solving.ts`, parts of `understanding.ts`, `programs.ts`, `saved-game.ts`, `program.ts` and the data of creatures, maps, conditions and revelations: to call the game's code and to set up the test states.
- `tests/sim/encounters.test.mjs`, `combat.test.mjs`, the fixtures and the headers of `simulation-inputs` and `simulation-randomness`: the existing way to stage an attack.
- The glossary entry "combat turn": for the name.

## Working copies

`.runs/author/` of the worktree held run logs and a backup of `run-readouts.ts` for the mutation (made in the worktree's own file and restored). The directory is removed.

## Other places that state what changed

Searched the tracked files outside `.the-way` for `run-readouts`, "the signs of the copy" and "read ahead". Changed: the header of `run-readouts.ts`. The row of `run-readouts.ts` in `guidelines/coding-simulation-module.md` and the header of `src/browser/sim/now-next.ts` stay true. No code was taken over.

## Unread material

- D-335: not read; the existing `nextLine` in `run-readouts.ts` showed enough.

## Searches not found or unclear

none

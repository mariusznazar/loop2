# Report: executor of slice 1

**Status:** done

## Commit and files

Commit `3bad38d6` `feat: :sparkles: tell the gear each turn of a fight leaves`, on `task/ubrania-na-postaci`.

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/combat.ts` | 35 | 4 |
| `src/browser/sim/game.ts` | 15 | 3 |
| `src/browser/sim/run-readouts.ts` | 12 | 7 |
| `src/browser/sim/run.ts` | 19 | 8 |
| `tests/sim/encounter-gear.test.mjs` (new) | 237 | 0 |
| `tests/sim/encounter-turns.test.mjs` (outside *Change*) | 6 | 2 |

## Interface for later slices

- `combat.ts`: `export type TurnGear = { creature: Gear; character: Gear }`, the whole gear after each side's part of a turn; a side that did not act holds the gear as it stood. Which entry comes first in a turn follows `result.characterFirst`.
- `combat.ts`: `resolveTurns(run, creatureId, program): { result, gearAfterTurns: TurnGear[] }`. `resolveCombat` keeps its signature and returns `resolveTurns(...).result`.
- `finishMinute` and `advanceMinutes` return `gearAfterTurns` only where a fight was resolved (in a longer span, that of the last one).
- `encounterTurns` of kind `turns`: `{ kind, result, gearAfterTurns }`, one entry for each exchange.

## Checks

Failing run of the new test, on `src/browser/sim` of the slice's base (`git checkout HEAD~1 -- src/browser/sim`, restored and rebuilt after): `npm test -- tests/sim/encounter-gear.test.mjs` exit 1, 6 fail, 1 pass. The one passing is the guard that saved game, events and records stay as before, which the base satisfies too. A first run before the code was written showed the same assertion failures; its exit code was hidden by a pipe.

| Command | Exit |
|---|---|
| `npm test -- tests/sim/encounter-gear.test.mjs` (7 pass) | 0 |
| `npm test -- tests/sim/encounter-turns.test.mjs` (13) | 0 |
| `npm test -- tests/sim/shield.test.mjs` (13) | 0 |
| `npm test -- tests/sim/gear-combat.test.mjs` (10) | 0 |
| `npm test -- tests/sim/gear-combat-wear.test.mjs` (10) | 0 |
| `npm test -- tests/sim/simulation-inputs.test.mjs` (2) | 0 |
| `npm test -- tests/sim/saved-game.test.mjs` (88) | 0 |
| `npm run typecheck` | 0 |
| `python .../heavy.py -- node --test --test-concurrency=2 "tests/sim/*.test.mjs" "tests/view/scene*.test.mjs" "tests/view/combat*.test.mjs"` (3672 pass, about 5 min) | 0 |
| `npx eslint` and `npx prettier --check` on the six files | 0 |
| `node tests/quality/eslint-size-rules.mjs` (0 over a threshold) | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 |

Not run: the full gate (limits of this computer), the balance measurement (the plan leaves it to the orchestrator), StrykerJS (the reviewer's), `check_instructions.py` (no instruction file changed).

`guidelines/coding-simulation-module.md` asks a simulation change that must not alter gameplay to prove it by identical `progression --full` results. No rule, number or draw changed, and the measurement was not run.

## Own-work check

Requirement most likely to be missed: the gear is told at the right side of the right turn, not only by the end of the fight. Check: the tests of „Załóż” (creature first) and of a shield broken with the character acting first assert both sides of the turn, and a swap of the two states in either full turn fails one of them. Both pass. One assertion was added after the first green run: a later minute of the same span keeps the field.

No walk: nothing a user sees changes, as the slice says.

## Choices

- A new export `resolveTurns` with `resolveCombat` as its wrapper. Rejected: an out-parameter (changes an argument, `simulation-inputs`) and a field of `CombatResult` (would enter the saved game). Cost if wrong: one function name.
- The whole `Gear` is told, not only the five places shown: which places show is the view's matter. Cost if wrong: two unused fields and the pockets in an answer nobody stores.
- `stepMinute` does not hand the field on: the passing that `encounterTurns` uses is `advanceMinutes`. `passRealTime` keeps its type; where it returns the span's result as it is, the field is present at run time and nothing reads it.
- Changed existing test `tests/sim/encounter-turns.test.mjs`: its helper `played` compares the whole answer of `encounterTurns`, which the task now has give the gear too (spec, decision 5a; slice *Goal*). It takes `gearAfterTurns` from the game's own `advanceMinutes`; no check is weakened. The plan's *Change* does not list this file though its *Checks* run it.

## Reaches beyond the dispatch

- `task.md` whole and `spec.md` whole: read at the start, more than `slice.md` allows a slice; the passages beyond the section changed nothing.
- `src/browser/AGENTS.md`: `AGENTS.md` asks it for work there.
- `tests/sim/simulation-inputs.test.mjs` (head, table, calls): whether a new export needs a row; it does not.
- `tests/sim/rozblysk.test.mjs` (head), `understanding-fixture.mjs` (head), `items.ts`, `combat-spells.ts`, `pieces.ts`, `program.ts`, `worn.ts` passages: fixtures of the new test.
- D-425 in `foundations/decisions.md`: size of `run.ts` and `game.ts`.

## Working copies

`.runs/executor-1/` held an edit script and check logs; removed.

**Other places that state what changed:** searched `encounterTurns`, `resolveCombat`, `finishMinute` in the Markdown files outside `.runs` and `.the-way` (no hit), and callers and whole-result comparisons in `src`, `tests`, `balance`. Changed: the doc comments of `EncounterTurns`, `finishMinute`, `resolveTurns`, and `played` in `tests/sim/encounter-turns.test.mjs` (outside *Change*). No code taken over. The sentence of D-830 quoted in that test stays true.

**Unread material:** none.

**Searches not found or unclear:** none.

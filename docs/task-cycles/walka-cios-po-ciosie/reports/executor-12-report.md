# Report - executor of slice 12 (what a turn shows)

**Status:** done

## Files and commits

- `src/browser/view/scene-turn-looks.ts` (new, +182)
- `tests/view/scene-turn-looks.test.mjs` (new, +331)
- `guidelines/coding-browser-module.md` (+1, the row of the new file)
- `0074862e` feat: :sparkles: tell what the scene shows of each turn of a fight
- `f87a661c` refactor: :recycle: count a lost turn against the stun by the stun alone

## Interface for Slice 13 and Slice 15

- `turnLooks(result)` takes `exchanges`, `characterFirst` and `outcome` of a `CombatResult` and returns one `TurnLook` per turn: `{ steps, outcome }`; `outcome` is null in every turn but the last.
- `sameTurnLook(one, other)`.
- Steps: `creature` (`action`: strike, dodge, lost; `tookHealth`; `answer`: hitTaken, hitHeldOff, readiness, stands), `character` (`action`: ActionId; `thing`; `tookHealth`; `broke`; `answer`: hurt, balanceLost, losingTurn, stands), `fall`. Every step holds its own `signs` (stun, burn, slow, in that order).
- The fall step holds the signs that stand, so a creature the fire beat falls with its flames. The signs end with the fight, so the drawing must show none of them on the last image after the fall.

## Checks

Final runs, on `f87a661c`:

| Command | Exit |
|---|---|
| `npm run build` | 0 |
| `npm run typecheck` | 0 |
| `node --test --test-concurrency=2 tests/view/scene-turn-looks.test.mjs` (17 pass, 0 fail) | 0 |
| `python the shared queue script of the main checkout -- npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (0 errors) | 0 |
| probe `executor-12-probe.mjs` (see own-work check) | 0 |

`npx eslint` on the two new files: exit 0 (on the test file before the refactor, which did not change it).

Order of work and earlier runs:

- The implementation was written before the failing run was recorded. The stub (empty `turnLooks`, `sameTurnLook` returning false) was then put back for one run: `npm run build` exit 0, the test exit 1 (1 pass, 16 fail, assertion failures). The test that passed is the one that expects turns not to look the same.
- First run with the implementation: exit 1, 15 pass, 2 fail. Both were errors of the test, not of the code: one compared a turn that is not the last with the last turn (their outcomes differ), and one expected a burn sign from a burn record with no cast of „Żar” before it. Both inputs were rewritten; the expected behaviour did not change. Rerun: exit 0.
- Before that, one test of my own gave an input the simulation cannot produce (a slowing that takes a turn under a stun); it was replaced, before any run, by the real sequence in which both take the turn.

Not run: the full `npm test` (by rule); `tests/invariants/test_simulation_isolation.py` (nothing written under `src/browser/sim/`); a browser (nothing calls the file, no screen changes).

No check command ran longer than 15 minutes.

## Own-work check

Most likely unmet: the signs are counted from the turns, and records written by hand can differ from what a fight really gives. A probe resolved 6000 fights (random programs, wolf, bear and fox, half of them with the character first) and compared, on each creature step, `stun` with "the turn is lost and slowing did not take it", `burn` with the burn record and `slow` with the slow record. 0 mismatches. Probe: `executor-12-probe.mjs` beside this report; run it from a directory two levels below the repository root (it imports `../../dist` and `../../tests`), after `npm run build`.

## Walk

The change alters no behaviour a user sees: nothing calls the new file.

## Choices

- **Signs per step, not per turn.** Rejected: one set per turn - it could not say that a sign starts at the spell within its turn. Cost if wrong: the drawing takes the signs of the last step.
- **The other side's answer is a field of the step**, so the table of steps is settled and tested here. Rejected: the drawing derives it. Cost if wrong: one unused field.
- **The character's `stands` against `readiness`:** at a dodge or lost turn of the creature it is `readiness` where the character has an action in the turn and `stands` where it has none.
- **The creature's answer at a same-turn stun with the character first** is `stands` on the spell's step; the lost turn shows from the next step, the creature's. "from the spell on" could also mean during the spell's own step; the drawing of Slice 15 can read the `stun` sign on that step. Cost if wrong: one condition in `characterStep`.
- **The thing is that of an action of combat only** (`combatItem`), so „Załóż” holds none and two turns that put on different things look the same (spec: „Załóż” looks the same for every thing).
- **The stun's length is counted from the data of the action** (`leaves.turns`), since no record says when it ends. A turn lost while no stun is left is the slowing's: the simulation lets slowing take a turn of its own only with no stun, so the record's `slow.takesTurn` needs no separate reading. Rejected: also testing `takesTurn` - a condition no real fight reaches.
- **Equality** is that of the JSON text of two looks, whose keys are built in one order. Rejected: a field-by-field comparison, which a new field could slip past.

## Reaches beyond the dispatch

- `src/browser/sim/combat.ts`, `src/browser/sim/combat-spells.ts` (whole): the order of a turn and how the stun, the burn and the slowing are counted.
- `src/browser/sim/program.ts`, `combatItem`: the thing an action uses.
- `src/browser/sim/data/movements-fight.ts`, its first 80 lines; `foundations/part_map.md`, the entry of `browser-view`; `src/browser/view/scene-fight.ts`, `scene-actions.ts` in part: the shape of the neighbouring view files.
- `tests/sim/effect-spells.test.mjs`, first lines: the fixture for the probe.
- `foundations/decisions.md` D-140, D-147, D-582 at the handoff's ranges, D-830 and D-833 by heading; D-831 and D-832 appeared in the same range of D-830 and D-833 and were read.

## Working copies

`.runs/executor-12/` (a copy of the implementation during the failing run, logs, the probe): removed by its full path. The probe is kept as `reports/executor-12-probe.mjs`.

## Other places that state what changed

none. The change adds a file; the one list of the view's files is the table of `guidelines/coding-browser-module.md`, which got the row. The part map covers it by `src/browser/view/**`.

## Unread material

- `guidelines/styleguide-browser-view.md`: not named by the handoff or the plan, though `AGENTS.md` asks for it before a file of `browser-view` changes. Only its headings were read: the new file draws nothing and holds no text, colour or size.
- `src/browser/sim/data/actions.ts`: lines 1-130 read and, past the named range, the entries of the fight's actions. Everything else the slice names was read at its range or whole.

## Searches not found or unclear

- The slice's words and the handoff differ on how `npm run build` and `npm run typecheck` run (shared queue against background outside it); the handoff's words were followed.
- The plan's *Read* cites the spec's table, which gives the character's answer "stands ready" at a dodge or lost turn of the creature, while the list below it says a character with no action does not play readiness. Read together as the choice above; no word says which answer it has then.
- The spec does not say whether the signs stand during the fall itself; D-833 says they go with the end of the fight. Decided as in "Interface".

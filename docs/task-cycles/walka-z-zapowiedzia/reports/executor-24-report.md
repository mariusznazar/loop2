# executor-24 — Slice 24, the clock on the screen waits for the turns

**Status:** done with concerns

## Commit and files

`393b2ab62` feat: slow the clock of a map run while the turns of a fight need more time

| File | Added | Removed |
|---|---|---|
| `src/browser/view/clock.ts` | 196 | 3 |
| `src/browser/view/scene-memory.ts` | 63 | 15 |
| `src/browser/view/scene-readings.ts` | 2 | 1 |
| `src/browser/view/state-store.ts` | 24 | 2 |
| `tests/view/fight-clock.test.mjs` (new) | 220 | 0 |
| `tests/view/scene-memory-fight.test.mjs` | 59 | 20 |

What it does:
- The store keeps one value per fight (turns' looks and `TurnShown`) beside the game state; it is not saved. The clock advances it and slows `passRealTime` by `clockRate`; camp and loops still go by the real date.
- An attack inside one reading splits that reading, so the time after the attack passes at the fight's rate.
- The scene gets the value through `shownTurnOf(state)` and moves its plan to it where the two differ by more than 50 ms.
- A page with no scene slows the same, since none of the slowing lives in the scene.

## Concerns

1. At 16x a turn lasts 62.5 ms, under the 160 ms below which the scene passes it over, but it still counts in the time the fight needs (`needMs` of Slice 23, and the Goal's "1000 ms for each turn still to be shown, divided by the pace"). So at 16x the clock slows for turns that are not drawn. I followed the Goal.
2. Two repeats with `scene-fight-plan.ts`, which is outside my *Change* (see "Other places").
3. The changed screen behaviour was not looked at in a browser (see "Walk and screenshot").

## Checks

| Command | Exit | Result |
|---|---|---|
| `node --test tests/view/fight-clock.test.mjs` on the base build, before the change | 1 | failed on the missing export `shownTurnOf` |
| the same, with a one-line stub `shownTurnOf` appended to `dist/browser/view/state-store.js` (rebuilt afterwards) | 1 | 1 pass, 8 fail: 4 on wrong values (e.g. 93700 ≠ 91500), 4 on a missing value (TypeError). The passing one, turns needing less than is left, is base behaviour |
| base version of `scene-memory-fight.test.mjs` on the base build (temporary copy `tests/view/zz-base-tmp.test.mjs`, removed) | 1 | 9 pass, 7 fail: failing on the base, left by Slice 23; repaired here |
| `heavy.py -- npm run build` | 0 | passed |
| `heavy.py -- node --test --test-concurrency=2` over the seven files of *Checks* | 0 | 140 pass, 0 fail (after the last edit) |
| `heavy.py -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` | 0 | 2 tests OK (before a last comment-only reflow in `clock.ts`) |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 8 errors, all quotations in test files I did not change (`saved-game-spells`, `chronicle-game`, `gear-words`, `program-editor`, `scene-timeline-fight`, `spell-trees`, `tabs-area` x2); ran before the comment-only reflow |
| `npx eslint` and `npx prettier --check` on the changed files | 0 | passed |

Not run: the full gate, and view tests outside *Checks* (among them the other users of the store and of the scene host, such as `scene-host-fight.test.mjs`, a Slice 25 file). Free memory before the first build: 17.7 GB.

The changed expectations in `scene-memory-fight.test.mjs` have their cause in the requirement: a turn is now one side's action of 1000 ms (D-830), so an exchange is two turns. The flash cases take the spell from `turns[0]`, which holds one step.

## Own-work check

Requirement most likely unmet: "all agree at every moment, also after a change of the program, a change of the pace and a load".
Check: a throwaway script drove the clock and the scene's memory together through an attack, pace 2, a pause with a program change, the resume, pace 1 and the end of the fight, comparing the plan's position with the store's value at each reading. The largest difference was under 0.05 ms, both with and without the value given to the scene; the fight ended at minute 96 (attack at 91). Loads and returns to the screen are held by tests in `fight-clock.test.mjs` and `scene-memory-fight.test.mjs`.

## Walk and screenshot

The walk is left to Slice 25 as the Goal says: the whole of item 15 of the second description in the running game (turns at 1 s, the slowed clock, the change of the program, the load). No screenshot taken: a still picture does not show the pace of the clock, and the walk of Slice 25 is where the running game is opened.

## Choices (way rejected; cost if wrong)

- The following of a fight stands in `clock.ts` (rejected: a new file, outside *Change*; `state-store.ts`, which would make an import cycle). Cost: `clock.ts` holds two concerns; a later move.
- The scene reads the value through `shownTurnOf(state)`, a `WeakMap` keyed by the state, and `scene-readings.ts` imports `state-store.ts` (rejected: passing it through `run-screen.tsx` and `scene-host.ts`, outside *Change*). Cost: a state no store holds falls back to the part of the fight passed.
- The scene moves its finished plan to the value, with a 50 ms tolerance (rejected: giving `planFight`/`planFightAnew` the turn, outside *Change*).
- `GameStore.fight` is optional, the clock keeping its own box without it (rejected: required, which breaks the holders in `clock.test.mjs`).
- A hidden tab slows its fights too: the rule is the clock's, not the drawing's.
- At a discovery in the attack's minute the value starts at turn 0 with no run-in, as the scene's plan does.

## Reaches beyond the dispatch

- `scene-fight-plan.ts` whole, and `fight-time.ts`: the plan the clock must agree with.
- `run-readouts.ts` (`encounterTurns`), exports of `scene-turn-looks.ts` and `scene-fight-steps.ts`, `standingOf` in `scene-picture.ts`, `setProgram` in `game.ts`: what the value is made from.
- Fixtures `tests/sim/attack-fixture.mjs`, `scene-timeline-fixture.mjs`, parts of `clock.test.mjs`, `state-store.test.mjs`, `encounter-turns.test.mjs`: to set up a real fight.
- D-831 (binding sentences), and by a grep passages near D-141 and D-1240 to D-1262.
- `eslint-size-rules.mjs` and D-425: the size limits.
- `slice.md`, `ui_check.md`, `walkthrough.md`: the method.

## Working copies

`.runs/executor-24/` (probe scripts and edit scripts): removed. `tests/view/zz-base-tmp.test.mjs` (the base copy of one test file, outside my directory because of its relative imports): removed.

## Other places that state what changed

Searched tracked files for "passes slower", "clock of a map run", "clock slows", "zegar ... zwalnia", `turnLooks(` and `shownTurnOf`. D-21 and D-830 already state the slowing. I updated the header of `state-store.ts` and the doc of `startClock`. `tests/view/tutorial-layer.test.mjs:429,448` and `tutorial-layer.tsx:235` speak of drawing the clock, which this does not change.

Repeats, named and not merged, both in `src/browser/view/scene-fight-plan.ts`, outside my *Change*:
- `firstChanged` (about line 478) and `firstChanged` in `clock.ts`: the first turn whose look differs, one over planned turns, one over looks.
- The `fightUnderWay`, `attackStop` and `attack` branches of `planFight` (about lines 361-377) and `firstShown` in `clock.ts`: the turn a fight is first at, one with the whole-time formula. Difference: `planFight` uses all the minutes when a fight has no turns; `firstShown` always caps at `BALANCE.combatMinutes`, which changes nothing with no turns. Both could go if `planFight` took the `TurnShown`.

Merged: the real time left of a fight and the looks of its turns, formerly inside `fightRead` of `scene-memory.ts`, are now `fightLeftMs` and `fightLooks`.

## Unread material

none

## Searches not found or unclear

none

## Problems observed

- `tests/view/scene-memory-fight.test.mjs` failed 7 of 16 on the base of this slice.

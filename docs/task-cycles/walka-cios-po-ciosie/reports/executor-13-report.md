# Report - executor of slice 13

**Status:** done with concerns

## Commit and files

Commit 8bbb2bf3.

| File | Added | Removed |
|---|---|---|
| `src/browser/view/scene-fight-plan.ts` (new) | 267 | 0 |
| `tests/view/scene-fight-plan.test.mjs` (new, 22 tests) | 356 | 0 |
| `guidelines/coding-browser-module.md` (the row of the new file) | 1 | 0 |
| `src/browser/sim/data/fight-effects.ts` (the comment of `startsAtMs` alone; outside the *Change*, see Adaptations) | 4 | 1 |

## What the next slices take

- `planFight({ turns, leftMs, minutes, pace }, now, madeAt)` makes the plan. `madeAt` is `attack`, `attackStop` or `fightUnderWay` (no plan kept); the caller tells which. `turns` is empty both where the map is solved first and for *not yet*.
- `fightAt(plan, at, reducedMotion)` looks an instant up: `runIn`, `stands`, `threat`, `wait` (before the steps of a lost turn) or `step`.
- `ms` of a step counts in the step's own length. It goes straight to `movementImage(movement, ms)` with no given time, and `startsAtMs` is compared with it directly, so everything in a shortened turn takes one share.
- `losingMs` counts in the length of the lost step and already repeats.

## Concern outside the Change: „Szron” that takes the turn it is cast in

`src/browser/view/scene-turn-looks.ts`, `characterStep`: `takesThisTurn` holds for a stun alone. With „Rozbłysk”, „Szron” takes the very turn it is cast in too (`src/browser/sim/combat-spells.ts`, `raisedBy`: `takesNext: true`), but its look says `losingTurn`. The plan reads this from the look, so before the spell the creature already loses its turn, against D-831 and the spec ("the action that stuns or slows may come in the same turn; the lost turn then begins with that action, and before it the creature stands still").

Shown by the probe, 200 ms into such a turn: „Zawierucha” gives `losingMs: null`, „Szron” gives `losingMs: 200`.

Proposed correction: let `takesThisTurn` hold for `slow` as well, with a test in `tests/view/scene-turn-looks.test.mjs`. The plan then needs no change. Left as it is, the creature shows the loss before its cause in that one case.

## Checks

`heavy` stands for `python the shared queue script of the main checkout --`. "Final" is a run on the committed code.

| Command | Exit |
|---|---|
| `node --test --test-concurrency=2 tests/view/scene-fight-plan.test.mjs`, functions empty: 21 of 21 fail on assertions | 1 |
| the same after the code was written: 21 pass | 0 |
| the same with a test added for a turn of no whole length: 1 of 22 fails, a threat at the edge of a turn | 1 |
| the same, final: 22 pass | 0 |
| `node --test --test-concurrency=2 tests/view/fight-effects.test.mjs tests/view/scene-turn-looks.test.mjs`, final | 0 |
| `npm run typecheck`, final | 0 |
| `npm run build`, final | 0 |
| `heavy npm test -- tests/quality/test_function_and_file_size.py`, final | 0 |
| `heavy npm test -- tests/quality/test_quality_invariants.py`, final | 0 |
| `heavy npm test -- tests/invariants/test_simulation_isolation.py`; run before the last correction of the plan, the file of the simulation unchanged since | 0 |
| `python -B .the-way/elements/common/foundation_check.py`, final: 0 errors | 0 |

Typecheck and build ran outside the queue, as the handoff gives, but in the foreground and not in the background; they were short, and more than 6 GB was free. Not run: the full `npm test`, since CI is the gate, and a browser, since nothing on the screen changes. No check ran longer than 15 minutes.

## Own-work check

The requirement most likely missed: a shorter turn has no threat and nothing plays twice, at every pace and number of turns, also where the times are no whole numbers. The probe `executor-13-probe.mjs` beside this report asks for the edges of every turn and step for 1-40 turns, five paces, three carries and the three ways a plan is made. To run it again, copy it to a directory directly under `.runs/`, since it imports `../../dist`, and build first.

- First run: 2421 of 1315058 instants wrong, a threat for one instant at the beginning of a shortened turn, from a rounding. A test was added, seen failing, and the code corrected.
- Second run: 0 of 1314356 wrong.

## Walk

None: nothing uses the plan yet, so the change alters no behaviour a user sees.

## Choices

- **Reduced motion is asked at the look-up, not at the making of the plan**, as in the rest of the timeline. Each step keeps `stillEnds`, so slice 14 can move the stills that remain. Rejected: a plan for each setting, which would need a new plan where the setting changes. If wrong: one parameter moves.
- **At the exact beginning of the turns both sides stand**, so the stop at the attack's discovery shows no threat with no rule of its own. If wrong: one comparison.
- **The run-in is cut to the time the scene has** where less than the run-in is left; all turns are then passed over. If wrong: one line.
- **The least 200 ms hold for the attack and for its stop**, not for a fight met under way, which goes by the game's own minutes. If wrong: one line.
- **The bound of five minutes holds for the division among turns.** Where there are no turns the threat counts from the attack itself, so a fight of a changed save far from its end threatens instead of standing still. If wrong: one line.
- **The loss keeps its own rhythm and is cut by the end of the turn**; a turn shorter than one movement of it plays all of it. Rejected: fitting whole repeats, which no text asks for. If wrong: `losingAt` alone changes.
- **`wait` and the lost step each count from their own beginning**, so the slow rocking of the readiness can start again once in a lost turn. If unwanted, the reader of the plan counts it from the turn's beginning.
- **The look is trusted for a loss in the same turn:** a character's step answered by `stands` before the lost step is the spell that takes the turn. This is where the concern above comes in.

## Adaptations

- The *Goal* says that the text of `startsAtMs` does not tell that it shrinks, but its file is not in the *Change*. I changed that comment alone and ran the isolation test for it.

## Reaches beyond the dispatch

- `src/browser/view/scene-memory.ts`, `scene-timeline.ts`, `scene-fight.ts` and part of `scene-picture.ts`: how readings, times and reduced motion reach the scene.
- `src/browser/sim/run-readouts.ts` (`encounterTurns`): what *not yet* is.
- `src/browser/sim/combat-spells.ts` and `src/browser/sim/data/actions.ts`, in part: which spells take the turn they are cast in.
- `src/browser/sim/data/fight-effects.ts` whole and `movements-fight.ts` in part: `startsAtMs` and the readiness.
- `spec.md:1-80`: choice 2, what the steps of a turn are.

## Working copies

`.runs/executor-13/` (logs, small scripts, a copy of the new file): removed. The probe is kept beside this report.

## Other places that state what changed

Searched `startsAtMs` in src, tests, guidelines and foundations, and `scene-turn-looks` for the places that list a file of the view. Found only the table of `guidelines/coding-browser-module.md`, changed; `foundations/part_map.md` covers the new file by `src/browser/view/**`.

Repeated code: none taken over. The 300 ms of the run-in also stand as `EFFECT_MS` in `src/browser/view/scene-timeline.ts`, there for every short effect and not divided by the pace; left apart.

## Unread material

- `guidelines/testing.md`: read lines 1-155, 284-438, the recipes of a unit test and an integration test, "Not tested on purpose" and "Examples". Not read: "Trust boundaries" (lines 156-283) and the recipes of the smoke test and the browser test.
- `guidelines/coding-browser-module.md`: of the table of files only the rows of the scene and the first ones; the rest read.
- `guidelines/styleguide-browser-view.md`, which `AGENTS.md` names before any change of the part `browser-view`: only its list of headings. The handoff does not name it, and the change draws nothing.

## Searches not found or unclear

none

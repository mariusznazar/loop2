# Executor report, slice 25: the scuffle leaves the timeline and the stage

## Status

Done. One commit, `805ae614` (`refactor: :recycle: take the scuffle out of the timeline and the stage`). Tree clean after it.

## Changed (added / removed lines)

- `src/browser/view/scene-timeline.ts` 30 / 78: the loop of bites, the cloud, the old run-in and the fall (`creatureDown`) and walk-out (`creatureOut`) after a fight are gone. `standingCreature` draws the creature on its idle sheet where no plan of a fight is kept (death, solving before the fight is resolved). `creatureStands` stays.
- `src/browser/view/stage-things.ts` 2 / 2: header comment without the cloud.
- `tests/view/scene-timeline-effects.test.mjs` 75 / 156: tests of the cloud, the bite loop, the fall and the old departure removed; run-in, side, turning, pause, order and reduced-arrival tests read with turns.
- `tests/view/scene-marks.test.mjs` 1 / 8: the cloud test removed; the wolf test reads with turns.
- `tests/view/drawings-unit.test.mjs` 1 / 0: the usual `view` in the expected value (red before the edit: exit 1).

The wolf's test under reduced motion in the effects file was removed with the old form. What it held that stays is held by `scene-timeline-fight.test.mjs:262` (the wolf at its place from the attack) and `scene-fight-end.test.mjs:163` (a departing wolf stands still for 300 ms).

## Choices

- `creatureOut` went together with `creatureDown`. It was the departure of a fight without turns, which the game never reaches, and it always ran to the right edge, against D-316. Rejected: keeping it. Cost if wrong: a departure with no plan shows nothing instead of a run.

## Checks

| Command | Exit |
|---|---|
| `npm run typecheck` | 0 |
| `npm run build` | 0 |
| `node --test --test-concurrency=2` on scene-timeline-effects, scene-marks, scene-timeline, scene-timeline-fight, scene-fight-end, scene-host, drawings-unit (184 tests, 0 fail) | 0 |
| `heavy.py -- node --test --test-concurrency=2 "tests/view/scene-*.test.mjs" tests/view/drawings-unit.test.mjs` (746 tests, 0 fail) | 0 |
| `heavy.py -- npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (0 errors) | 0 |
| `npx prettier --check` and `npx eslint` on the five files | 0 |

After the run of 746 tests no file changed. Not run: the full gate `npm test` (forbidden by the handoff), so the rest of `tests/quality` and of the suite is unchecked. There is no CI result.

## Own-work check

The requirement most likely unmet: nothing of the old effect is left after a fight and the comments speak of no cloud. A one-off script read a fight ended without turns (`creatureDefeated`, `creatureDeparted`): no wolf and no dust at 1000, 1150, 1400 ms (exit 0). A grep of the two source files for cloud, scuffle, bite and the removed effect kinds leaves the cloud of dust of a miss, `bite.width` of the met figure's place and `creatureIn`.

## Walk

The change alters what a user sees. Built game of `scripts/local-start.mjs`, one headless Chromium, 1280x720, motion not reduced, the page clock stepped by 100 ms, Windows 11. States made by the simulation and put through the API.

| Case | By what | Verdict |
|---|---|---|
| A fight: the wolf runs in from the right and stands beside the mage, no cloud, no loop of bites | run screen, "Wznów", 24 frames of 100 ms | passed: run-in in the frames 1100 to 1300 ms, then the threatening stance, the mage turned to it, no cloud |
| The rest of a fight: no cloud, no fall of a creature after it | run screen, frames about 1.4 s apart | passed for what the frames caught: the wolf beside the mage, then gone, no cloud; frames this far apart cannot show an effect of 300 ms |
| A failed gathering shows the dust | run screen, a minute with a miss, 24 frames of 100 ms | passed: the brown dust at the sticks at 1000 and 1100 ms |
| side observation | the same | nothing that bears on the change; no error of the page |

What I did not check: a creature attacking from the left, a departure running or blown off, a death or a solving in a fight, reduced motion and the phone layout (tests only); the bear and the fox.

## Other places that state what changed (outside my *Change*, not edited)

- User-visible: the credit is named "Kurz i obłok walki" (`src/browser/view/credits.ts:53`, held by `tests/view/icons.test.mjs:353` and `:537`), and the comment at `credits.ts:48-49` names the scuffle.
- `README.md:32`: "the cloud of dust of a miss and of a scuffle".
- `guidelines/styleguide-browser-view.md:1865` (the cloud of the scuffle in the order of layers) and `:1874` (the cloud is the file of the dust).
- `src/browser/sim/data/scene.ts:200-224` (slice 26's numbers), `src/browser/drawings/drawings-list.ts:447` (the dust's place named after the cloud).
- `src/browser/view/scene-fight.ts`: `scuffleCloud` is now read by no source file, and `scuffling`, `cloud`, `creatureDown`, `creatureOut` are left; comment at `scene-picture.ts:70`; `tests/view/scene-picture.test.mjs` still tests them. For slice 26.

## Reaches beyond the dispatch

- Files read beyond the handoff's list: `scene-fight.ts`, `scene-fight-shown.ts`, `scene-memory.ts`, `scene-gathering.ts`, parts of `scene-readings.ts`, of the simulation and of the browser tests' fixtures (to know what is left unread and to make the states of the walk), `scene-fight-end.test.mjs`, parts of other scene tests, lines of `loop2-scene-art/SKILL.md` about the dust, the whole `guidelines/styleguide-browser-view.md`.
- Two hooks served rule files of the computer (`scripts.md`, `git.md`); both were followed.

## Working copies

Scripts, logs, two sheets of frames and the commit message stood under `.runs/executor-25/`, which is removed. The walk's local game was stopped and its `.runs/local-start` directory removed by the script. No `.playwright-cli` directory was made.

## Unread material

None of what the handoff named.

## Searches not found or unclear

- The walk's first search for a failed gathering and for a fight found none until the states were built with a character that has the skills and a tile with sticks; no search of the code was left open.

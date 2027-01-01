# Report — slice 18 (executor)

**Status:** done with concerns

## Concerns

1. `restartMissing` of `src/browser/view/run-header.tsx:112` throws on a shown journey: it reads `run.mapId`, which a journey does not have (`MAPS[undefined]`). The window therefore uses the new `journeyRestartMissing(state, journey)` of `src/browser/view/end-window-lines.ts` for a journey. The header of the journey's screen (Slice 22) has to use it too.
2. `journeyRestartMissing` repeats, outside my *Change*, the holder rule of a restart and the measure of the backpack height at the camp (see "Other places").
3. No screenshot and no walk: the handoff gives no browser and the walk is Slice 25's.

## What Slice 22 takes over

- Pass `openJourney` in the controls of the window (`EndWindowControls`, optional until then).
- The header button that opens the window again: `endName(run)` of `end-window-lines.ts` gives „Koniec podróży” / „Koniec przejścia”.
- „Restart” of the journey's header: `journeyRestartMissing`.

## Files and commit

Commit `ee9ff9ab8` (`feat: :sparkles: show the window at the end of a journey`), branch `task/pierwsza-podroz-s18`.

| File | Added | Removed |
| --- | --- | --- |
| `src/browser/view/end-window-lines.ts` | 102 | 23 |
| `src/browser/view/end-window.tsx` | 56 | 27 |
| `src/browser/view/journey-words.ts` (new) | 17 | 0 |
| `tests/view/journey-end-window.test.mjs` (new) | 250 | 0 |

## Checks

- Test first: `npm test -- tests/view/journey-end-window.test.mjs` before the window changed: 4 of 6 failed (return: `Cannot read properties of undefined (reading 'completionText')`; death and „Restart”: `... (reading 'solving')`; the journey button absent). The output was piped, so the exit code was not captured. The two that passed: the words helper, whose file I had already written, and the negative cases of the button, which hold with no button at all.
- The same command after the code: exit 1, one failure, a fault of my test (a wrong identifier of a map, `forestCrossing` for `forestCrossroads`, and two maps missing from the expected list; the expected list now holds the four maps whose `opensAfter` is the opening map). After the correction: exit 0, 6/6.
- Last runs, on the committed text: `npm test --` `tests/view/journey-end-window.test.mjs` exit 0 (6/6), `end-window.test.mjs` exit 0 (18/18), `end-window-lines.test.mjs` exit 0 (12/12), `end-window-game.test.mjs` exit 0 (28/28).
- `tests/view/fed-end-window.test.mjs` exit 0 (4/4), run before the last rewrap of comments.
- `node tests/quality/eslint-size-rules.mjs`: 0 over a threshold. `npx eslint` on the four files: exit 0 (before the rewrap of comments). `npx prettier --check src/browser/view`: clean.
- `python -B .the-way/elements/common/foundation_check.py` after `git add`: 0 errors. `.the-way` of this worktree stands on the pinned commit.
- Not run: the whole `npm test`, `tests/quality`, CI (the handoff's limits).

## Own-work check

Requirement most likely missed: „Otwarte: podróż →” stands only after the solving that opened the journeys. The test "no button to the journeys after another solving, a later solving of the map, a death, or without its control" and the test of the solving run it; both pass.

## Walk and screen

The change alters what a user sees. The slice's section leaves the walk to Slice 25, so no case was drawn or run. Left to Slice 25: all of To do 10 as the window shows it (title, words over it, farthest tile, place of death, „Do skrzynki”, the sentence of the resurrection, „Podróż i teren”, „Restart” and „Zakończ”) and of To do 1 the button „Otwarte: podróż →”. Screenshot: unchecked (no browser for this slice). The phone layout of the ways box with the extra button is unchecked; the rule of three or more counts the buttons of the box, the new one included.

## Choices

- **The solving that opened the journeys** is a completion of `JOURNEY.openedBy` in a map run with `solvedMapRun` false. Rejected: the discovery of that minute naming „Idź — obóz” — after a reset of „Mapy” alone the action stays known, so a solving that reopens the journeys would show no button. Cost if wrong: the button stands or is missing after such a solving.
- **„Restart” of a journey tells what is missing** (D-179), though the slice's Goal does not say it: the function of the header throws on a journey. Rejected: passing `null`, which leaves „Restart” active and doing nothing when the set is short. It sits in `end-window-lines.ts`, the one file of my *Change* that the header can import without a cycle.
- **The lines of the way** („Pustkowie, …”, „Najdalej …”) take the existing class `end-window-cost` (`text-secondary`). Rejected: a class of their own, which needs `run-screen.css`, outside my *Change*. Cost if wrong: a rename.
- **„odsłonięto {n}” of a journey** counts every revealed tile of the world, the camp's included, as the count of a map includes its entrance.
- **No warnings of an entry** beside „Restart” of a journey (To do 2 of the task: none on the screen of a journey).

## Reaches beyond the dispatch

- Simulation modules, read for the data a journey holds: `outing.ts`, `journey.ts`, `journey-opening.ts`, `journey-world.ts`, `journey-tiles.ts`, `surroundings.ts`, `data/lands.ts`, passages of `types.ts`, `game.ts`, `gear.ts`, `trip.ts`, `now-next.ts` (`RETURNED_TO_CAMP`).
- View modules: `trip-lines.ts`, `discovery-band-text.ts`, `counted-name.ts`, `waiting-lines.ts`, passages of `run-header.tsx`, `run-screen.css`.
- Tests and fixtures as patterns: `end-window.test.mjs`, `end-window-lines.test.mjs`, `journey-terrain.test.mjs`, `tests/sim/journey-fixture.mjs`; `tests/quality/eslint-size-rules.mjs`.
- Lines of the plan found by search, to learn what Slice 22 takes over: the Goals of Slices 12, 17, 19, 22, 23 and the *Change*, *Checks* and dependencies of Slice 22; single lines of the task found by search for „Restart” and „okno”.

## Working copies

None made; `.runs/executor-18/` was not created. The logs of five test runs went to the session's scratch directory, against the handoff's paragraph on where files of a check lie; they are removed.

**Other places that state what changed:** searched with `git ls-files | xargs rg` and `git grep` for `Wyprawa i teren`, `Koniec przejścia`, `end-of-run window … map run`, `EndWindowControls`, `tripRows`, `wayOnButtons`, `restartMissing`, `missingSetSentence`, `Otwarte: {`.
- Changed: the head comments of `end-window.tsx` and `end-window-lines.ts`.
- Named, outside my *Change*: `src/browser/run-screen.css:546-552` (comment: the window stands over the screen of a map run, „Koniec przejścia” at the top); `src/browser/view/run-screen.tsx:17` (comment: the window over the screen of an ended map run); `src/browser/view/run-header.tsx:325` (the button „Koniec przejścia”, Slice 22); `guidelines/styleguide-browser-view.md:974` („Koniec przejścia” as a group heading) and `:1321-1364` (the section of the screen of a map run, which says nothing of a journey).
- Repeats of code, named and not merged: `journeyRestartMissing` (`end-window-lines.ts`) against `restartJourney`/`departed` of `src/browser/sim/journey.ts` (whose traits and skills the new journey takes; height at the camp) and `teamAndHolderAtRestart` of `src/browser/sim/game.ts:473` (the same rule for a map run, typed `GameMapRun`); its sentence „Brakuje do kompletu: …” against `missingSetSentence` of `src/browser/view/waiting-lines.ts:50`, which takes a map only. One difference: after a death that took everything, `restartJourney` takes the character's traits with its skills, `teamAndHolderAtRestart` keeps the run's traits; I followed the journey. A merge would be a function of the simulation in `journey.ts` that answers what a restart misses.

**Unread material:** none. The styleguide was read whole in parts; the decisions D-368 and D-53 at the handoff's ranges.

**Searches not found or unclear:**
- The plan and the task name no state that tells that a solving opened the journeys (see "Choices").
- No slice's Goal that I read says what „Restart” of a journey shows when the program waits for its whole set, and `restartMissing` of the header throws on a journey.

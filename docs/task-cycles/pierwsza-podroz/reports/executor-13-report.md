# Slice 13 — The scene is kept and drawn for a journey

**Status:** done

## Commits and files

Commit `981bbb375` (`feat: :sparkles: keep and draw the scene of a journey`) on the slice's branch, base `41ecb9f1f`. Not pushed.

| File | Added | Removed |
|---|---|---|
| `src/browser/view/scene-host.ts` | 16 | 12 |
| `src/browser/view/scene-memory.ts` | 57 | 18 |
| `src/browser/view/scene-readings.ts` (outside the plan's *Change*) | 5 | 6 |
| `src/browser/view/scene-view.tsx` | 16 | 15 |
| `tests/view/journey-scene-host.test.mjs` (new) | 211 | 0 |

## Checks

- Test written first: `npm test -- tests/view/journey-scene-host.test.mjs`, exit 1 on the base code. All 5 cases failed: 4 because a journey was never drawn, 1 because the badge's bar did not start anew.
- After the code, the same command: exit 1 once, 4 of 5 passed. The failing case had a wrong assertion of mine (`deepEqual` of stage parts, which hold a `Map`). I replaced it with a check of the count and layout of the released stage. The next run: exit 0, 5 of 5.
- Last run, after every edit, each `npm test -- tests/view/<name>.test.mjs`, exit 0: `journey-scene-host` 5/5, `scene-host` 62/62, `scene-memory` 13/13, `scene-view` 10/10, `scene-memory-fight` 19/19, `journey-scene` 6/6, `scene-host-fight` 10/10, `scene-host-failures` 36/36.
- `npm run typecheck`, exit 0. `npx prettier --check` and `npx eslint` on the changed files, exit 0. `node tests/quality/eslint-size-rules.mjs`: 0 functions and files over a threshold.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- Not run: the whole `npm test`, the whole `tests/view` and `tests/quality` (the handoff's limits; CI runs them). No mutation run (`simulation` rules unchanged).

## Own-work check

- Requirement most likely unmet: "Another character's map run seen after the journey never shows what the memory held of the journey", in particular when a reading with no run lies between them (journey ended with „Zakończ”).
- Check: the third case of the new test, with and without a run-less reading between the journey and the map run; the mage must stand at the map run's place at once. Passed in both variants.

## Walk and screenshot

- No walk and no screenshot: no screen of the running game hands the scene a journey yet (`src/browser/view` holds no call of `journeyShown`), and a map run behaves as before. Nothing a user sees changes with this slice alone.
- Left to Slice 25: the walk of To do 6 as far as this slice covers it (landscape by the land of the tile, immediate change at the border, end of the scene on return and on death), a start and a „Restart”, and another character's map run seen after a journey.

## Choices (way rejected, cost if wrong)

- **`scene-readings.ts` changed though the plan's *Change* does not list it.** The decision to begin the memory anew is taken there (it checked `mapRunStarted`), so without it a journey's start would not begin the scene anew as a map run's does. Small mismatch, adapted. Rejected: leave it and rely on `advanceMemory` alone, which would keep the round, the view and the moment of the run before. Cost if wrong: a conflict with a slice running beside that edits the file.
- **New field `SceneMemory.journeySeed` and function `memoryAnew`.** A reading whose journey seed differs from the last run read (journey to map run, map run to journey, journey to another journey) begins the memory as a first draw, keeping the last fight's plan for the flash limit. A run-less reading keeps the seed. Map run to map run is untouched. Rejected: compare character ids (would change behaviour on maps, and misses a restarted journey); forget the memory on a run-less reading (misses a direct switch). Cost if wrong: a walk or effect starts anew where it should go on.
- **Fight code reads the run with `mapRun`, `lyingOf` gets `shownRun`.** A journey has no fight, so no signature changes and `fight-followed.ts` stays as it is. Rejected: widen `atEndOf`, `fightRead`, `planMadeAt` and `planAfter` to `ShownRun`, as the slice's *Goal* words it ("a parameter that takes a map run takes a `ShownRun`"), which also needs `fightLooks` and `fightLeftMs` in `fight-followed.ts`, outside *Change*. Cost if wrong: a later task that gives journeys fights has to widen them.
- **`startsRun` exported by `scene-memory.ts`** and used by `scene-view.tsx`, so that the three places that ask whether a run has started share one answer. Rejected: a second copy of the event test in each.

## Observed, not changed

- A moment that begins in the same reading as a step into a land whose pictures are not loaded yet is not played: the host ends it at once and shows its last image when the pictures come. This follows from D-322 "at once where it cannot play" and from the host's order in `read` and `conditionChanged` (`src/browser/view/scene-host.ts`). It can concern a discovery on the first tile of a new land. Read from the code, not reproduced. Loading the pictures of all three lands at a journey's start would avoid it; the task does not ask for it.
- The still picture shown while the new landscape loads comes from the screen's `stillPicture` prop, not from the scene; which picture a journey gets belongs to the slice that builds the journey's screen.

## Other places that state what changed

Searched `map run` and `mapRunStarted` (with any whitespace) in the changed files, `src/browser/view`, `foundations/part_map.md`, and "scene of a map run" in `src`, `guidelines`, `tests`.

- Changed: the header and field comments of `scene-memory.ts`, `scene-host.ts` and `scene-view.tsx` that said "map run" where a journey now counts too.
- Named only, outside my *Change*:
  - `src/browser/view/scene-fight.ts:144,159` (`creatureEffect`) and `src/browser/view/scene-gathering.ts:80,95` check `mapRunStarted` only. Their one caller, `effectsAfter`, does not call them after any run start, so behaviour is right.
  - `src/browser/view/scene-timeline.ts:341` passes `memory.lastState.run` to `lyingOf` without `shownRun`; right at run time, typed as a map run.
  - Headers saying "the scene of a map run": `src/browser/view/stage.ts:2`, `scene-timeline.ts:2`, `scene-thing.ts:2`, `scene-gathering.ts:2`, `scene-fight-shown.ts:2`.
  - `src/browser/view/program-panel.tsx:265,316`, `chronicle.ts:234` and `run-screen-state.ts:222` react to `mapRunStarted` only; they are not the scene and belong to the slices of the journey's screen.
- Repeats of code taken over: none.

## Reaches beyond the dispatch

- `src/browser/sim/outing.ts`, `scene-readings.ts`, `scene-picture.ts`, `scene-moments.ts`, `fight-followed.ts`, `journey.ts` (start, restart and end events) and parts of `scene-timeline.ts`, `scene-fight.ts` and `types.ts`: to see what the scene's code reads of a journey.
- `tests/view/scene-host.test.mjs`, `scene-surroundings-fixture.mjs`, `scene-view-fixture.mjs`, `scene-timeline-fixture.mjs`, `journey-scene.test.mjs`, `tests/sim/journey-fixture.mjs`: to build the new test.
- D-425 in `foundations/decisions.md` and `tests/quality/eslint-size-rules.mjs`: `scene-memory.ts` is over 800 lines with comments, under the threshold without them.

## Working copies

None of the repository. A helper directory `.runs/slice-13/.runs/executor-13/` held two edit scripts and test logs; removed. One earlier call with a script in the worktree root was stopped by a hook before it ran, so nothing was written there.

## Unread material

D-314, D-622 and D-322 were not read as entries (not named by the dispatch). `scene-memory.ts` was read whole, which covers the plan's ranges.

## Searches not found or unclear

none

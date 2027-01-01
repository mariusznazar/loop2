# Report — slice 2 (executor)

**Status:** done with concerns (one file changed outside the slice's *Change*, and one point a later slice has to pick up; both under *Concerns*)

## Commit and files

`dba94ba70f3ecb75998e7eeca625a25e3ddff7e0` on `task/pierwsza-podroz-s2`, on the base `cfd1bea36`. Not pushed.

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/outing.ts` (new) | 117 | 0 |
| `src/browser/sim/types.ts` | 3 | 0 |
| `src/browser/sim/journey.ts` | 10 | 48 |
| `src/browser/sim/run-readouts.ts` | 31 | 19 |
| `src/browser/sim/now-next.ts` | 17 | 11 |
| `src/browser/sim/function-acts.ts` | 38 | 25 |
| `src/browser/sim/programs.ts` | 15 | 23 |
| `src/browser/sim/program-check.ts` (outside *Change*) | 7 | 4 |
| `tests/sim/outing.test.mjs` (new, 21 tests) | 506 | 0 |

## What later slices build on

- `outing.ts`: `shownRun(state)`, `mapRun(state)`, `journeyShown(state)` (the same object for the same state, null without a journey), `inJourney(state, act)`. Also exported, for the simulation: `journeyIn(shown)` gives the journey back from a shown state, `besideJourney(before, passed)` gives the whole game without its journey.
- `GameState.run` keeps the type `GameMapRun | null`, so a shown state does not keep to its own type: **`state.run.mapId` and `state.run.tiles` compile on a shown state and are `undefined` at run time.** Code that may get a shown state reads `shownRun(state)` and tells the two by `"world" in run`.
- The shown state does not hold the field `journey` nor the map run of the other character. It answers only what concerns the journey and its character (`isAtCamp` of the other character would be wrong on it).
- `inJourney` takes acts on the run and its copy. Time, `restartJourney`, `endJourney`, deletions and edits on Programy go on the whole state. An act that leaves no journey, such as `end`, throws.
- `RETURNED_TO_CAMP` in `now-next.ts` holds „Postać wróciła do obozu”, for the chronicle's entry (settlement 17).
- `advanceJourney` returns `gearAfterTurns` too, as `advanceMinutes` does.

## Concerns

1. **`src/browser/sim/program-check.ts` is outside the slice's *Change*.** `allowedResources(run)` read `MAPS[run.mapId]`, so every edit of a journey's copy through `setProgram`, `editFunctionInCopy` or `makeFunctionInCopy` threw a TypeError. On a journey it now gives the resources of any map, as without a run; for a map run and for null the result is as before. The file is on the trust boundary of `saved-game-reader`; the readers of saves call it with null alone, which is unchanged. I took it for a small mismatch, since the *Goal* cannot be met without it and the change is one condition. Other slices that run beside this one may have the file too.
2. **The sentence of „Usuń” for an ended journey.** Where an ended journey alone holds a function, `deleteRefusal` gives `{ kind: "endedRun", journey: true }`. `src/browser/view/function-list.tsx:137` does not read the new field yet, so the player would read „używa jej zakończone przejście”, which names the wrong thing. The words for a journey belong to a later slice of the view.

## Checks

| Command | Exit code |
|---|---|
| `npm test -- tests/sim/outing.test.mjs`, with `outing.ts` made and the other files not yet adapted | 1 (16 of 19 failed) |
| `npm test -- tests/sim/outing.test.mjs`, finished | 0 (21 passed) |
| `npm test -- tests/sim/journey-beside.test.mjs` | 0 (12) |
| `npm test -- tests/sim/function-acts.test.mjs` | 0 (22) |
| `npm test -- tests/sim/rule-signs.test.mjs` | 0 (66) |
| `npm test -- tests/invariants/test_simulation_type_check.py` | 0 (4 tests, 28 s) |
| `npm test -- tests/sim/journey-run.test.mjs` (own-work check, see below) | 0 (21) |
| `npm test -- tests/sim/import-cycles.test.mjs` (own-work check, see below) | 0 (3) |
| ESLint on the changed files | 0 |
| `node tests/quality/eslint-size-rules.mjs` | 0 (nothing over a threshold) |
| `npm run typecheck`, before the last two fixes of types in `function-acts.ts` | errors TS2345, TS18047, TS18049 |
| `npm run typecheck`, finished | no error |

Of the 16 failures of the first run, many were not yet assertions failing for the expected reason: a TypeError from `allowedResources` (the gap of concern 1) and mistakes in my test data (a temperature outside 30 to 37, a program that used a function before the game held it). I therefore broke the finished code on purpose, one place at a time, and ran `tests/sim/outing.test.mjs` each time. Each run ended with exit code 1, and the code was restored:

| Break | Test that failed (one of them) |
|---|---|
| a journey tells of a lost streak | an edit of a function in the journey's copy acts there alone |
| a save's changed functions ignored at the counts after „Zakończ” | the counts beside a program after „Zakończ” |
| „Potem” passes the minutes of a map run | „Potem” of a journey does not betray its return |
| the name of a deleted program not told apart | deleted programs … count apart |
| a deleted function left in the journey's copy | the deletion of a function nothing uses |
| the carried real time of the map run lost | an act in a journey goes only on a journey |
| no remembered shown state | a journey stands in the place of the map run |

Not run: the whole `npm test`, whole directories of tests and `tests/quality` (limits of the handoff); `foundation_check.py` (no foundation file and no `decision:` line changed); the mutation tool (the reviewer's). `sweep` was not run: the changed event of a lost streak is the only code of a map run that was rewritten, and the tests of both causes hold it.

No check ran longer than 15 minutes and no long measurement is left to the orchestrator.

## Own-work check

- The requirement most likely unmet: `inJourney` gives back a whole game, with no field of the shown state left in the wrong place. The check is the test „the game after the acts of a journey is saved and loads back with them”: an edit of a function, a save as a new program and a pause in the journey beside a map run, then the real save and load. It passed.
- `advanceJourney` now goes through `journeyShown` and `besideJourney`, so `journey-run.test.mjs` was run, and the new imports could close a cycle, so `import-cycles.test.mjs` was run. Both passed.

## Walk

The change alters no behaviour a user sees yet: no screen reads `outing.ts`, and the game has no way to set off on a journey. The plan leaves the walks to Slice 25.

## Choices

- `GameState.run` keeps its type and `journeyShown` casts the journey. Rejected: widening the type to `ShownRun | null`, which makes the compiler point at every place, but breaks files of the view that belong to other slices. Cost if wrong: a place that reads `mapId` on a shown state fails at run time and not at the type check.
- `lentTo` and `givenBack` of `journey.ts` went away in favour of `journeyShown` and `besideJourney`, so that the minutes and the acts of a journey share one way in and out. During the minutes `state.run` is now the journey and no longer null. Rejected: two pairs of functions doing the same.
- `besideJourney` brings the counts after „Zakończ” to the functions as the save leaves them; before, only the first chill could change a program there, and no function.
- `deleteRefusal` tells a deleted program by its name, so that a map run and a journey of two different deleted programs count as two. Rejected: one shared null, which counted them as one.
- An optional field in `DeleteRefusal`, rejected: a third `kind`, which would break the type check of `function-list.tsx`, a file of the view.
- The streak and the other counts of solving of a journey are set to zero at a change of its program as in a map run, without the event. Nothing on a journey depends on them.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-131, D-164, D-171, D-990, D-1144, for the rules of the copy, its saves, its resources and the deletion of a function.
- `src/browser/sim/`: `fault-marks.ts`, `run-end.ts`, `gone-parts.ts`, `journey-tiles.ts`, `function-copy.ts`, `function-uses.ts`, `program-check.ts` (passages), `first-rule.ts`, `first-tools.ts`, `loop-state.ts`, `made-here.ts`, `fed.ts`, `surroundings.ts`, `rule-faults.ts`, `understanding.ts` (passages), to see what reads the run of a state.
- `src/browser/view/function-list.tsx` and `now-lines.ts` (passages), the readers of the changed types.

## Working copies

- `.runs/slice-2/.runs/executor-2/` (edit scripts and outputs of the tests): removed.
- `.runs/slice-2/node_modules`, a junction to the `node_modules` of the task worktree, made because the build needs it there (see *Problems*): the link removed, its target checked to be whole.

**Other places that state what changed:** searched over the files git lists for `givenBack`, `lentTo`, `lends it`, `Postać wróciła`, `deleteRefusal`, `endedRun`. Changed: the comments in the files of *Change*. Only named, all outside my *Change*:

- `guidelines/coding-simulation-module.md`, table *Files of this kind*: has no row for `src/browser/sim/outing.ts` (status `copy`).
- `src/browser/view/function-list.tsx:137`: concern 2.
- `foundations/decisions.md`, D-1144 and D-990: speak of a map run alone. D-1144 says nothing of a journey that holds a function, and D-990 nothing of the resources a journey's copy may name.
- `src/browser/sim/game.ts:782`: says the state stands „as `journey.ts` lends it”. Still true, since `journey.ts` hands it over, though `outing.ts` now makes it.

Code taken over: the two literals of the event `streakLost` in `programs.ts` were merged into one function there. No other repeat was added.

**Unread material:** `src/browser/sim/types.ts`, lines 1 to 699, read only in its first lines (the change is one type after line 951). `src/browser/sim/program-check.ts`, read by passages around the change and its callers.

**Searches not found or unclear:**

- The handoff says Node finds the `node_modules` of the task worktree above the slice's. The build does not: `scripts/build.mjs:13` takes the compiler from `node_modules` of its own root, so `npm test -- <file>` stops with MODULE_NOT_FOUND in a slice's worktree.

## Problems

- `npm test` in a slice's worktree, as the point above gives. I got round it with a junction. Whoever makes one removes it with `cmd /c rmdir` before the worktree is removed, since a recursive removal may go through the link into the shared `node_modules` (a guess, not tried).

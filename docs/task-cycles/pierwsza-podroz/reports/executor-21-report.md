# Report — slice 21, the clock and the saving of a journey

**Status:** done

**Commit:** 80a58a084f9fef13a60df8195ed07be4f6fa46a5 on the branch of `.runs/slice-21`, base 680ec3bee.

| File | + | − |
| --- | --- | --- |
| `src/browser/view/clock.ts` | 58 | 24 |
| `src/browser/view/game-saver.ts` (comments only) | 4 | 4 |
| `src/browser/view/journey-store.ts` (new) | 123 | 0 |
| `src/browser/view/state-store.ts` | 98 | 29 |
| `tests/view/journey-clock.test.mjs` (new) | 236 | 0 |
| `tests/view/journey-saving.test.mjs` (new) | 138 | 0 |
| `tests/view/store-fixture.mjs` (new, outside *Change*) | 63 | 0 |

## What the next slices get

- `store.startJourney({ characterId, programId? })` starts a journey. It passes only once its screen has called `store.journey.entered()`.
- `store.journey` is the store of the screen: `get` (the shown state; with no journey, a state whose `run` is null, never another character's map run), `act`, `halted`, `hints`, `shows`, `entered`, `left`, `setPace` (calls `setJourneyPace`), `restart`, `end`.
- `store.journey.left()` itself pauses a journey that goes on and saves it. If an entry's own `leave()` pauses first, `left()` finds it paused and does nothing more.
- `store.journey.act` takes results made from the shown state. `endJourney` and `restartJourney` work on the whole state, so they go through `end()` and `restart()`, not through its `take`.
- `store.outing()` gives the store of the outing whose screen shows: the journey's, or the whole game's.
- `Taken` has `endedJourney` beside `endedRun`; `endedRun` stays the map run's alone.
- The tracker's `get` and `act` follow `store.outing()`, so on the screen of a journey it reads the shown journey, which `mapRun` and `shownRun` tell apart. `tutorial-tracker.ts` is not changed.

## Checks

| Command | Exit | Result |
| --- | --- | --- |
| `npm test -- tests/view/journey-clock.test.mjs` | 0 | 12 pass |
| `npm test -- tests/view/journey-saving.test.mjs` | 0 | 6 pass |
| `npm test -- tests/view/clock.test.mjs` | 0 | 28 pass |
| `npm test -- tests/view/fight-clock.test.mjs` | 0 | 9 pass |
| `npm test -- tests/view/state-store.test.mjs` | 0 | 15 pass |
| `npm test -- tests/view/game-saver.test.mjs` | 0 | 45 pass |
| `npm test -- tests/view/tutorial-tracker.test.mjs` (not in *Checks*) | 0 | 16 pass |
| `npm test -- tests/view/run-screen-state.test.mjs` (not in *Checks*) | 0 | 18 pass |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `npx tsc -p tsconfig.browser.json --noEmit` | 0 | |
| ESLint on the changed files | 0 | the first run found 3 `unbound-method` errors, corrected |
| `node tests/quality/eslint-size-rules.mjs` | 0 | nothing over a threshold |
| Prettier on the changed files | 0 | |

The tests were written after the code. Their first run failed for a mistake in the tests (an action kind `wait` that a program cannot hold), not for the code; the fixture was corrected, no assertion was weakened.

**Tests seen failing.** Each break below was made in the worktree, run with `npm test -- <file>`, exited 1 on an assertion, and was restored. Script and output: `reports/executor-21-breaks.py`, `reports/executor-21-breaks.log`. Two earlier runs of that script also exited 1, but without reaching a test, because it was started without npm (`KeyError: 'npm_execpath'`); they prove nothing and are not counted.

| Break | Caught by |
| --- | --- |
| the journey passes whatever screen shows | `journey-clock`, 3 cases |
| the death is not settled at the reading | `journey-clock` |
| the fight does not slow the journey | `journey-clock` |
| leaving the screen does not pause | `journey-clock` |
| the end of a journey is not saved | `journey-saving` |
| the 30-second rhythm reads the map run | `journey-saving`, 2 cases |
| the tracker reads the map run | `journey-clock` |
| the journey's switch changes the pace of the maps | `journey-saving` |

Not run: the whole `npm test`, `tests/sim`, `tests/view` and `tests/quality`, which the handoff leaves to CI.

**Own-work check.** The requirement most at risk was that the hints go on across the end of a journey: a hint that stood counts as shown in the very result that removes the journey, where `inJourney` throws. The last case of `journey-clock` walks this: the hint counts, the journey stays gone and the map run is the same object. A second risk, that the loops stop under the screen of a journey, has its own case.

## Walk

None made. No screen calls `startJourney` or `entered()` yet, so the player sees no change. To do 12 and the part of To do 4 on the pace and the first start are left to Slice 25, as the *Goal* says.

## Choices

- **One outing per reading.** The clock passes and settles the journey while its screen shows, otherwise the map run. Rejected: passing both in one result, which two chronicles could not tell apart. Cost if wrong: a loaded, unsettled death of the outing not shown would wait until its screen shows; the store itself never holds one.
- **The map run has no "its screen shows" flag.** It passes as today wherever the journey's screen does not show; leaving Przejście pauses it. Rejected: a second flag, which would change `run-entry.ts` and the existing tests.
- **`left()` pauses by itself**, so no caller can leave a journey running. Cost: Slice 22 may hold the same pause in the shared entry, which is harmless.
- **The start goes through `act`**, not through a method of the clock as a send does: one reading, one result, one save.
- **`tests/view/store-fixture.mjs`** is a file the plan does not list; it keeps both new test files from holding a copy of the same helper.
- No decision number was used.

## For other slices

Read in the code, not seen failing:

1. **Slice 22:** `onTaken` of `game-view.ts` gives `registry.drawResult` the events of every result, and the entry of Przejście passes them to its screen whenever a map run stands. Events of a journey, such as `characterDied`, will reach the hidden screen of another character's map run, so each entry has to leave aside the results of the other outing.
2. **Slice 22:** `RunScreenState.taken` reads `endedRun` and `result.state`. For a journey it needs `endedJourney` and the shown state.
3. **Slice 23:** the tracker sets its memory of the first map run (`firstRun`) to false when the outing it reads does not go on, and in `runStopped()`, which the store now calls at `journeyEnded` too. A journey that ends therefore forgets a first map run left standing, possible only after the hints are brought back. The tracker should clear it for a map run alone.
4. **Fights:** `tests/sim/journey-run.test.mjs` says nobody attacks on a journey yet, so the slow-down is tested with a fight put into the state by hand.

## Other places that state what changed

Searched the files git lists, without `.the-way`, for `every 30 real`, `co 30 sekund`, `state-store`, `endedRun` and the *Verification* sentences on journeys. The Markdown search read one line at a time, so a phrase broken across lines may be missed. All found are outside *Change* and only named:

- `foundations/decisions.md:4205` (D-207): "No invariant and no test checks the moments of saving in a journey." No longer true.
- `foundations/decisions.md:13726` (D-283): "No invariant and no test checks that leaving the screen of a journey pauses it." No longer true.
- `foundations/decisions.md:6483` (D-130): "No invariant and no test checks the switch of the pace of a journey or where its pace is kept." The second half is no longer true; the switch itself comes in Slice 22.
- `guidelines/coding-browser-module.md`, *Files of this kind*: no row for `journey-store.ts`. The guideline allows a file without one.

**Repeated code, named and not merged:** `onStore` in `tests/view/state-store.test.mjs` and in `tests/view/fight-clock.test.mjs` repeats the setup of `tests/view/store-fixture.mjs`. They differ: the first counts intervals and date reads and holds the date still, the second never answers a save. Both files are outside *Change*.

## Reading

- **Reaches beyond the handoff:** `outing.ts`, `fight-followed.ts`, `fight-time.ts`, `tutorial-tracker.ts`, `tutorial-moments.ts`, `run-entry.ts`, `run-screen-state.ts`, `game-view.ts`, `chronicle.ts` (part), `program-panel-acts.ts`, `sim/tutorial.ts`, the journey fixtures and tests, to fit the store to its readers; the plan's Slices 22 to 25, to see what they need from it.
- **Unread material:** `guidelines/styleguide-browser-view.md` was not read whole: its start, its list of headings and the sections *Hints of the tutorial* and *The screen of a map run*, the last two only just before the commit. The slice changes no look.
- **Searches not found or unclear:** none.

## Working copies

`.runs/slice-21/.runs/executor-21/` held an edit script, the script of the breaks and logs of the checks. The script and log of the breaks were copied to `reports/`, and the directory was removed. No worktree was made.

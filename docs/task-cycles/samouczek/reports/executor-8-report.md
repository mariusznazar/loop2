# Report: executor of slice 8, task samouczek

## Status

done

## Commits and files

Commit `0a0e347a3958a682967442d6b1fdee4da63edee0` on `task/samouczek`, base `a04ff6e0e9e5fbde14ddfae2859e54ba76dc8c76`.

| File | Added | Removed | In my *Change* |
|---|---|---|---|
| `src/browser/view/hint-moments.ts` (new) | 94 | 0 | yes |
| `src/browser/view/hint-tracker.ts` (new) | 217 | 0 | yes |
| `src/browser/view/state-store.ts` | 31 | 7 | yes |
| `tests/view/state-store.test.mjs` | 112 | 5 | no, added by me (adaptation below) |
| `tests/view/hint-tracker.test.mjs` | 76 | 1 | no, added by me (adaptation below) |

## Checks

First runs of the tests of slice 7, with empty stubs of the two modules in place so that the cases reached their assertions:

- `npm test -- tests/view/hint-moments.test.mjs`: exit 1 (assertions, `false !== true`).
- `npm test -- tests/view/hint-tracker.test.mjs`: exit 1 (assertions).

Runs on the committed code (the last run of each; the three hint and store files were run again after the last edit of the test headers):

- `npm test -- tests/view/hint-moments.test.mjs`: exit 0.
- `npm test -- tests/view/hint-tracker.test.mjs`: exit 0 (31 cases at the run after my cases were added).
- `npm test -- tests/view/state-store.test.mjs`: exit 0 (17 cases).
- `npm test -- tests/view/uncaught-failure.test.mjs`: exit 0 (19 cases).
- `npm test -- tests/view/game-saver.test.mjs`: exit 0 (25 cases).
- `npm test -- tests/invariants/test_content_identifiers.py`: exit 0.
- `npm test -- tests/invariants/test_cross_part_imports.py`: exit 0.
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0.
- `npx eslint` on the five changed files: exit 0. `npx prettier --check` on them: exit 0. `npm run typecheck`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 3 errors, none in a file I changed: `tests/view/body-row.test.mjs:553` (quotation in no binding sentence of D-337), `tests/view/hint-frame.test.mjs:156` (quotation does not begin a sentence of D-288), `tests/view/shared-controls.test.mjs:899` (D-337). The same run on a working copy of the base `a04ff6e0`: exit 1, the same 3 errors. It is not in my *Checks*.
- Not run: the whole gate and `npm test` with no file (handoff).

No invariant test was written or changed.

The cases I added were written after the code. Each store case and three of the tracker cases were seen failing by breaking the code for a moment, with `npm test -- <the test file>` exit 1 each time; output in `.runs/task-cycles/samouczek/reports/executor-8-mutations.txt`:

- store: no `observe()` after a reading; no `observe()` after an act; no `sent()`; no `runStopped()`; `runStopped()` moved after the screens draw.
- tracker: the window always taking hint 7; the window never taking over from the band; „✕” forgetting a begun moment.

The tracker cases "hint 7, begun in a window before its band…", "hint 8 … program deleted" and "hint 1 that never stood begins at a card also after a character has entered a map" passed at their first run and were not seen failing.

## Own-work check

Requirement: a hint whose moment is ended by a reading of the clock counts as shown once, through `act`, and a save carries it (To do 3; D-207), although `observe()` then runs inside the clock's `flush` and `apply` and the mark flushes the clock again from inside it (the note of the orchestrator).

Reading of `clock.ts`: `flush` and `catchUp` set `previous` and the loop clock before they call `apply`, so a nested `flush` passes only the time since, and no minute twice.

Probe `.runs/task-cycles/samouczek/reports/executor-8-probe.test.mjs` (stood in `.runs/executor-8/`, its imports are relative to that depth): the real store with a browser clock that moves 0.01 ms at every read, so every nested reading changes the state. `npm run build`, then `node --test .runs/executor-8/probe.test.mjs`: exit 0, output in `executor-8-probe.log`.

- Chill rule written at a tick: shown `noRule`, one result that changed the hints, one save, one game minute passed.
- Death at a tick with `streak` and `chill` stood: both marked in one result; two saves, the first at the end of the run without marks, the second with both.
- Moment ended by the reading that `saveNow` itself makes: marked once; two saves, both holding the mark (the first is read after the mark, and the mark's own moment, coming during that request, sends once more).

## Walk

No walk: the change alters no behaviour a user sees yet. No screen calls `standing`, `stood`, `closed`, `began` or `ended`, so no hint can come due, and the store's `observe`, `sent` and `runStopped` count nothing. Left to later slices: what To do 3 asks (Slice 10, per my *Goal*), and the drawing and walking of To do 4's returns and the window of a rule by the slices that draw them (the orchestrator names Slice 12 for the window).

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The tracker has one member beyond the shapes of slice 7's tests, `runStopped()`; the store calls it for a result with the event `mapRunEnded`, before `onTaken`, and the following `observe()` counts. | `observe()` telling a „Restart” from the state alone: the new run keeps map, character, seed and copy, so at minute 0 nothing tells them apart. `observe(events)` after the draw: a frame of the new run, drawn before it, would count at once. | one more member on the tracker; the screens do not call it |
| Several hints due at once are marked in one act, so one result and one moment of saving. | one act for each | none seen |
| After an act of the player the store calls `observe()` after the act's own moment of saving. An act that ends a hint's moment therefore sends two saves, the second, after the first's answer, carrying the mark. | `observe()` before the act's moment: the first save holds both, and the second repeats it | one more request than needed if one save were wanted |
| A count under way takes in what a nested result brings due (a guard in the tracker). | each nested `observe()` starting its own act from inside the act of the mark | nesting of acts with every reading |
| `hint-moments.ts` exports `momentHolds` and `onceBegun`; both, and the tracker, tell hints apart by the kind of their moment and by `secondPlace` in `HINTS`, naming no hint. | lists of hint identifiers in the tracker | none seen |
| The tracker brings its memory to the state when it is made, so a moment of hint 3 or 5 has begun in a loaded game before any result. | beginning only at `observe()` and `standing()` | a loaded copy dropping below two rules before the first draw would lose hint 5's moment |
| A moment at the second place lasts until `ended(id)`, also after „✕”, as the orchestrator gave for hints 3 and 5. A pick while the band's moment lasts is remembered as the later one. | „✕” ending the window's moment | after the hints come back, hint 7 stands at once in a window still open |

## Adaptations

- Tests outside my *Change*: five store cases in `tests/view/state-store.test.mjs` (the wiring, which no case of slice 7 held: the stand-in of its tracker cases is not the store), with a `drawn` option in its `onStore`; six tracker cases in `tests/view/hint-tracker.test.mjs` for edges the orchestrator answered and no case held. In both files the head comment is brought up to what the file now covers.

## For later slices (observed in the code, no run behind it)

- `closed`, `ended` and `sent` can call the store's `act` at once, so a screen calls them from an event handler, not while it draws. `standing` and `stood` change no game state.
- The tracker holds one window moment for each hint, not one for each window. The screen of a map run and Programy have a program panel each; if both can hold an open window, the screen that wires `ended(id)` has to call it only for the window whose pick began the moment.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md` (the method) and `walkthrough.md` (my *Goal* leaves a walk to a later slice).
- `tests/view/hint-moments.test.mjs`, `tests/view/hint-tracker.test.mjs`, `tests/view/state-store.test.mjs`, the start of `tests/view/uncaught-failure.test.mjs` and part of it around its page helpers, `tests/invariants/test_content_identifiers.py`: the checks.
- `src/browser/sim/data/hints.ts`, `src/browser/sim/hints.ts`: named by the *Goal* and the tests.
- `src/browser/view/clock.ts`, the first 200 lines of `game-saver.ts`: the note on the nested reading.
- `src/browser/sim/game.ts` (`send`, `restart`, `end`, `setPaused`, `nowAndNext`, the emitters of `mapRunEnded`), types in `types.ts` (`Understanding`, `CampfireId`, `GameMapRun`), `sim/data/balance.ts` and `body-row.ts` for the threshold of the chill, the head of `sim/data/campfire.ts`.
- The callers of the store's `act` (`program-panel-acts.ts`, `programs-entry.ts`, `programs-pull.ts`, `run-entry.ts`, `maps-entry.ts`, grep of the Siedziba and Postać entries), because a mark now flushes the clock from inside an act: the bodies I read compute each result from `get()` right before its `take`.
- `run-screen-state.ts` (`taken`), `game-view.ts`, `discovery-band.tsx`, `discovery-band-text.ts`: where results of the store go.
- D-425 in `foundations/decisions.md` and `tests/quality/eslint-size-rules.mjs`: the thresholds of size.

## Working copies

- `.runs/executor-8/` (logs, edit scripts, stubs' red runs, the probe, copies kept while breaking the code): removed. The probe, its log and the mutation output are kept in `reports/` beside this report.
- `.runs/executor-8/base`, a worktree of `a04ff6e0` with `.the-way` initialized, for the foundation check on the base: removed with `git worktree remove --force` and `git worktree prune`.

## Other places that state what changed

Searched the repository without `.the-way`, `.runs`, `dist`, `node_modules` for `store of the game state|clock and the saver|zegar i zapisującego|magazyn stanu gry (`state-store`.

- Changed: the head comment of `src/browser/view/state-store.ts`; the head comment of `tests/view/state-store.test.mjs` (outside my *Change*), and in `tests/view/hint-tracker.test.mjs` (outside my *Change*) the note on what its stand-in of the store leaves out.
- Only named, outside my *Change*: `src/browser/view/game-view.ts:154` and the lines after it, the comment on `createGameView`, which says what the store does and does not name the tracker; `guidelines/coding-browser-module.md:383-390`, which says the store holds the clock and the saver — still true, the tracker not named.
- Left as they are: the sentence of D-409 and the cases quoting it, about the reading of the clock before an act; `state-store.ts` "Stops the clock and the saver." on `dispose`, true since the tracker holds no timer.

## Unread material

none

## Searches not found or unclear

none

## Problems as observed

- The foundation check fails on the slice's base with the 3 errors listed under *Checks*; I did not look into their cause.

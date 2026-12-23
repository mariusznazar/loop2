# Report — executor of slice 25

- **Status:** done
- **Commit:** `5480ca63` feat: :sparkles: save the present game and hold it still for a swap of games (not pushed)

## Files (added / removed)

| File | + | - |
|---|---|---|
| `src/browser/view/clock.ts` | 8 | 4 |
| `src/browser/view/game-saver.ts` | 90 | 51 |
| `src/browser/view/game-view.ts` | 16 | 5 |
| `src/browser/view/programs-entry.ts` | 2 | 1 |
| `src/browser/view/programs-reset.ts` | 12 | 2 |
| `src/browser/view/state-store.ts` | 17 | 3 |
| `tests/view/standing-still.test.mjs` (new) | 246 | 0 |

## What the next slice calls

- `GameView.saveAndStandStill(): Promise<LogoutSave>` and `GameView.goOn(): void` (also on `StateStore` and `GameSaver`; the saver also has `standing()`).
- On `saved` the game stands until `goOn()`. On every other kind it has already gone on. For `conflict`, `outdated` and `signed-out` the saver also calls the page's `onConflict` / `onOutdated` / `onSignedOut`; during a reset the page holds these (`whenNotBusy`), so the act must run the held one.
- The revision of the saved state is read by `view.keep().revision` (the answer itself is `{ kind }`, as for the logout); `keep()` makes no reading while the game stands, so it gives the state held.
- `onReset` is now `(scope: ResetScope) => void`; the control passes the whole game (`WHOLE_GAME` in `programs-reset.ts`). `app.ts` is unchanged.

## Checks

| Command | Exit | Note |
|---|---|---|
| `npm test -- tests/view/standing-still.test.mjs` (written first, with `saveAndStandStill` as a stub of the logout save and `goOn` empty) | 1 | 0 of 6 passed; five on the expected assertion. The hint case stopped on its precondition; after adding `store.hints.sent()` it stopped on an assertion (`expected a true value, got false`) |
| same, during the work | 1 | two failures, then one: errors of the test's expected values, not of the code (see below) |
| `npm test -- tests/view/standing-still.test.mjs` | 0 | 6/6 |
| `npm test -- tests/view/game-saver.test.mjs` | 0 | 31/31 |
| `npm test -- tests/view/state-store.test.mjs` | 0 | 13/13 |
| `npm test -- tests/view/clock.test.mjs` | 0 | 27/27 |
| `npm test -- tests/view/previous-save.test.mjs` | 0 | 24/24 |
| `npm run typecheck` | 0 | |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | |
| `npx prettier --check` (changed files), `npx eslint` (changed files) | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | non-zero, 30 errors | no line names a file of this slice or D-207; not measured on the slice's base |

Not run: the whole gate and the `progression` measurement (not this slice's).

Errors of the test corrected before it passed: the saving call itself makes one reading before it sends, so the reading counts are 1 above the first draft; a passing map run stops at game minute 84, so the held time in the first case is 80 s (60 s, then 20 s after the answer), not 120 s.

No invariant test was added or changed. The `decision:` line quotes D-207.

## Own-work check

Requirement most likely unmet: "no save on hiding the page, no 30-second check". Through the store these cannot be caught, since the state cannot change while it stands, so the guard in `check()` is unobservable there. A one-off probe on `createGameSaver` with a `read` that gives a changed state after the answer: hidden page, 60 s of timers and `moment()` sent nothing (`standing: sent 1`), and after `goOn()` a hidden page sent (`after goOn: sent 2`). Exit 0. No test in the repository holds the `check()` guard alone.

## Walk

None: the slice alters no behaviour a user sees. Nothing calls `saveAndStandStill` yet, and the reset control behaves as before.

## Choices

- Standing still is one flag of the saver, set after the reading of the last request and before it leaves; the clock and the store read it. Rejected: three flags kept in step; cost if wrong: the clock now takes a third argument `stands`.
- The tracker of the hints is given `halted: () => halted || saver.standing()`, so a hint due to count stays due and counts at the next result. Without it the counting loop clears the hint while the store refuses the mark, and the mark is lost. Rejected: a change of `tutorial-tracker.ts`, outside the *Change*.
- A failed swap after a failed logout shows „Gra spróbuje ponownie.”, not the logout's sentence.
- A conflict, outdated page or ended session during a swap both resolves the promise and calls the page's callback, after the game has been let go on.
- `saveBeforeLogout` and a second `saveAndStandStill` on a standing saver send nothing and answer `failed`.
- A saved swap drops a moment asked for while its state was read, since that state holds it.
- `restoreHints` of the game view is not guarded: while standing, the store takes no result, but the tracker's own memory still changes. The page's control of a later slice is what keeps commands out. Cost if wrong: after a failed swap the player presses „Pokaż podpowiedzi od nowa” again.

## Reach beyond the dispatch

- `src/browser/view/tutorial-tracker.ts` (the counting loop and `restore`): to see what a refused result does to it.
- `src/browser/view/page-game-acts.ts` (`logOut`, `resetGame`), `tests/view/state-store.test.mjs`, `tests/view/page-document.mjs`, `tests/view/game-saver.test.mjs` (first part): callers and the test harness.

## Working copies

`.runs/executor-25/` held three edit scripts and the probe; all removed with the directory. No worktree or clone was made.

## Other places that state what changed

Searched with `rg -U` over git's files (tests and `dist` apart for reading): `onReset`, `LogoutSave`, `startClock(store`, `finishLogout`, `saveBeforeLogout` with `keep`, "save before logout".

- `guidelines/coding-browser-module.md` lines 414-420 (outside my *Change*, only named): it lists the methods of saving of `createGameView` as `saveNow`, `saveBeforeLogout`, `keep`; `saveAndStandStill` and `goOn` now stand beside them.
- Repeat, only named: `tests/view/standing-still.test.mjs` copies `passing()` and `turns()` from `tests/view/state-store.test.mjs` (outside my *Change*). Its `onStore` is similar to that file's and deliberately different (answers held by the case, page callbacks counted).

## Unread material

- `guidelines/styleguide-browser-view.md`: lines 1-500 of 1764; no screen or style is changed.
- `.runs/task-cycles/zapisy-miedzy-wersjami/task.md`: not read; the slice and the copied passages of the spec carried what was needed.

## Searches not found or unclear

none

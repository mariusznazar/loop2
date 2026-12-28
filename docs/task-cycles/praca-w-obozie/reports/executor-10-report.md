# Executor report: slice 10 — The open game saves the work of the camp every 5 minutes

**Status:** done

## Commits and files

- 2f107a3c feat: save the work of the camp of the open game every 5 minutes (6 files, +370 -37)
- 672c4c2e test: say when real time outside a map run makes no new state (one comment of `clock.test.mjs`)
- e43c3543 docs: name the camp's rhythm where the saver says when the game saves (the doc of `runPasses` in `src/browser/view/game-saver.ts`, a comment alone, changed outside *Change* because the orchestrator sent me back to it; after it typecheck, prettier on the file, the size run and the foundation check exit 0; no test run again)

Files: `src/browser/view/state-store.ts`, `src/browser/view/clock.ts` (comments only), `tests/view/camp-saving.test.mjs` (new), `tests/view/clock.test.mjs`, and two outside *Change* (see Reaches): `tests/view/page-saved-game.test.mjs`, `tests/view/page-screens-by-address.test.mjs`. `game-saver.ts` changes in one comment alone (e43c3543, outside *Change*).

## Checks

- Test first: `node scripts/test-node-file.mjs tests/view/camp-saving.test.mjs` on the unchanged code, exit 1 (5 pass, 2 fail with "expected 1, got 0": the 5-minute save and the date turned back). The other cases of that run guard against saving too often.
- Breaks, each built and run on `camp-saving.test.mjs`, all exit 1, code restored and rebuilt: no comparison of the camp; the sent state not recorded; no guard for the saver's own reading; no rebase of a date turned back; no save at a reading that changed nothing; a due save not counted; a run end and the camp as two moments.
- After the change, `node scripts/test-node-file.mjs tests/view/<name>.test.mjs` (the runner `npm test -- <file>` uses, after `npm run build`), all exit 0: camp-saving 8, clock 28, state-store 14, game-saver 44, standing-still 6, page-earning-loops 7, page-saved-game 19, page-screens-by-address 23.
- All of `tests/view/*.test.mjs` (`node --test --test-concurrency=6`, through the queue): 4270 tests, 4268 pass, 2 fail, exit 1. Both failures were in `page-screens-by-address.test.mjs`, mended afterwards; that file then passed 23 of 23. The full set was not run again after that mend; the only later changes are in the test files listed above.
- `python -B .the-way/elements/common/foundation_check.py`: first run exit 1 (a `decision:` quotation of mine did not begin a sentence of D-207), fixed, then exit 0.
- `npm run typecheck` exit 0; eslint and prettier on the changed files exit 0; `tests/quality/eslint-size-rules.mjs` reports 0 over a threshold.
- Not run: the full gate (the handoff forbids it on this computer). No Stryker: no file of `simulation` changed.

## Own-work check

Requirement most likely missed: one request, not two, when the saver's own reading of the clock finds the camp due (`saver.moment()` inside `read()` would queue a second save). Check: the case "a save that itself reads the clock when the camp is due is one request, and counts for the camp"; it passes, and fails with the guard removed.

## Walk

The change alters nothing a user sees: it only adds save requests; the plan gives no walk.

## Tests that failed on the base

Base a357f94b, built in a worktree under `.runs/executor-10/`:
- `page-saved-game.test.mjs`: 2 of 19 fail on the base too ("Pokaż podpowiedzi od nowa…" and "each act of the player that changes the game state is saved at once…"). Cause, checked by comparing the documents: the catch-up at load passes one minute at the camp, so the sent game holds `camp.characters.1`. Red since time passes at the camp with no loop, so mended as the *Goal* asks: the expected state is the loaded one after `catchUp`.
- `page-screens-by-address.test.mjs`: 23 of 23 pass on the base. The two failures are this slice's new rule: the cases jump the date by an hour and more with a character at the camp, so D-207 now asks for one save. The expectation changed for that requirement: no save in the ticks before the jump, one `saveGame` after it where someone is at the camp, none on the two screens where the only character is in the manual run. Titles, comments and `decision:` lines follow.
- `clock.test.mjs`: the two cases that were red since slice 8 are mended to D-242. The started earning loop takes its first minute at the loop clock's next whole minute (no longer "a full first minute"); the catch-up leaving the very state is now for an empty team or a never saved game, with a new case for the camp's minutes with no loop.

## Parts *Verification* calls unchecked that a test now holds

- D-207: "the save every 5 real minutes of the work at the camp" — `camp-saving.test.mjs`. Its other unchecked part about several earning loops ending in one reading is not claimed: my run-end case has one loop.
- D-242: "the loop clock runs with no earning loop" — the first case of `camp-saving.test.mjs` and the new catch-up case of `clock.test.mjs`.

No entry was changed; both *Verification* sections now say less than the tests hold.

## Choices

- **What the camp is compared with.** The *Goal* says "no longer the one of its last such save". I compare with the state of the last save request of any kind (recorded in the saver's `read()`, which every request passes through), and count the 5 minutes from the last save this rhythm counted, or the start, as the *Goal* says. Rejected: comparing with the camp of the rhythm's own last save — it would send again what an act already sent, which D-207's *violates* names. Rejected: restarting the 5 minutes at every save — departs from "since that save". Cost if wrong: a camp save may follow an act's save closely.
- **What counts as the camp's work:** `camp`, `team.chest`, `team.chestPieces`, `team.characters`, compared as JSON once the 5 minutes have passed (identity changes at every passed minute). Rejected: `camp` alone — an action that repeats could move the chest or practice and leave the camp's entries equal. While due time has passed and nothing changed, the comparison runs at each reading (every 200 ms).
- **A date turned back** restarts the count from the date read. Not in the *Goal*; without it the rhythm would wait until the date passed the old save. Rejected: leaving it.
- **The saver's own reading** that finds the camp due counts it as saved by that request and asks for no second one.
- **A run end in the same reading** is one `saver.moment()`, and counts for the camp.
- An act whose reading finds the camp due sends two requests (the reading's state, then the act's), as a run end found by an act's reading does today.
- An empty team needs no special case: nothing passes, so nothing differs.

## Reaches beyond the dispatch

- `page-saved-game.test.mjs`, `page-screens-by-address.test.mjs` (and `page-setup.mjs` read for `saveOf`, `submission`, `SAVED_MS`): view tests red for the new rule, as above.
- `src/browser/sim/camp-state.ts`, `camp-minutes.ts`, `loop.ts`, `types.ts`, `body.ts`: what a passed minute changes, to write the comparison and the cases.
- `foundations/decisions.md:898-912` D-425 and `tests/quality/eslint-size-rules.mjs`: the size thresholds.
- `.runs/task-cycles/praca-w-obozie/task.md:50-61`, a few lines around line 56.

## Working copies

`.runs/executor-10/`: a base worktree with a junction `node_modules` (removed first, then the worktree with `git worktree remove`), logs and small scripts. All removed; the directory no longer exists.

## Other places that state what changed

Searched phrases about earning loops passing and saving ("loops are saved", "loops save", "minutes of the earning loops", "moment of saving") over `src`, `tests`, `scripts`, `foundations`, `guidelines`, `.claude`.
- Changed: the header of `state-store.ts`; three comments of `clock.ts`; comments and titles of `clock.test.mjs` and `page-screens-by-address.test.mjs`.
- Changed outside *Change*, on the orchestrator's message: the doc of `runPasses`, `src/browser/view/game-saver.ts:49-52`, which now names the camp's rhythm too.
- Only named: `state-store.ts:263` speaks of the earning loops alone and stays true.
- Repeats: the harness `onStore` of `camp-saving.test.mjs` is a smaller variant of the one in `state-store.test.mjs:92-190` (here the date moves; there the browser clock moves). Not merged: `state-store.test.mjs` is outside *Change*.

## Unread material

- `guidelines/styleguide-browser-view.md`: lines 1-852 read; 853-1366 (the rest, past the read limit) not read. The change draws nothing.
- Everything else the dispatch names was read as named; `tests/view/state-store.test.mjs` to line 200.

## Searches not found or unclear

- The *Goal*'s "no longer the one of its last such save" against D-207's "nothing changed since the save last sent": resolved as in Choices.

## Problems observed

- None beyond the above.

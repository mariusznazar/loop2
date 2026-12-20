PASS 77afec050aeb70e213cd9bad13727aa8b688e637

# Review - Slice 19 (review-change): the page marks the save after a refused load

Range: `a6f5a050188ecb255337da3bbc898d7fa23cf8cb..77afec05` (one commit, `77afec05`). `git rev-parse HEAD` in the reviewed worktree gave `77afec050aeb70e213cd9bad13727aa8b688e637`, the head given. Judged against the amended goal of Slice 19 as the executor's handoff carries it (`.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-19-handoff.md:18-46`), the task's To do point 1 (`task.md:29`) and Context line (`task.md:81`), D-206 and D-211 read whole, and the guidelines `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-browser-module.md` and `src/browser/AGENTS.md`, each read whole.

Counts: blocking 0, Minor 2, out of scope 0.

## Findings

### Critical

none

### Important

none

### Minor

**M-1 - `tests/view/refused-load-mark.test.mjs:151` - the doc comment of `marked` describes another thing than the function.**
The comment reads "The submission of a save, with the mark only where the case expects it.", but `marked(page, index)` returns whether the save request at `index` carries `afterRefusedLoad: true` - a boolean, not a submission, and nothing in it depends on what the case expects. A reader of a failing case reads the helper wrong from its comment. The rule *Comments* of `guidelines/coding.md` covers tests too ("Reguła obejmuje cały kod, także testy i skrypty"). A one-line fix: "Whether the save request sent `index`-th carries the mark of the first save after a refused load."

**M-2 - `src/browser/view/app.ts:206` - the new comment says what the line does, not why.**
"The first save after a refused load is marked (D-206), also one a kept state (D-211) carries." restates the expression under it (`start.refused !== null || start.afterRefusedLoad === true`); the reason - the server moves the refused save to the previous save only for a marked save - stands only at `app.ts:238-239`. *Comments* of `guidelines/coding.md`: "Komentarz mówi, dlaczego kod jest taki, jaki jest, a nie co robi." The second clause ("also one a kept state carries") is also hard to parse: it means the mark that a kept state still carries. No behaviour depends on it; polish only.

## Against the task and the amended goal

- `showGame` passes `afterRefusedLoad: start.refused !== null || start.afterRefusedLoad === true` to `createGameView` (`app.ts:207`). Every refused load reaches `showGame` with `start.refused` set by `startFrom` (`app.ts:84-98`): the saved game state the server sent (`loadGame`), the one loaded after a conflict (`reloadAfterConflict` -> `loadGame`), and the kept state (`enter`). So the three reasons of D-206 and both sources (server, page memory) are marked, as Choice 2 and To do point 1 require.
- The kept-state chain (amended goal, Slice 17 I-1): `expire` stores `state.view.keep()` (`app.ts:267`), whose `afterRefusedLoad` is `saver.marked()` (`state-store.ts:237`), true until a save is answered `saved` (`game-saver.ts:125, 237`); `enter` now passes `kept.afterRefusedLoad` through `GameStart` (`app.ts:293-305`). A kept document always loads (it is written by the current game), so without this line the mark would be lost - which is exactly what the mutation check below shows the new case catching. The comments at `state-store.ts:26-30` and `game-view.ts:91-94` now agree with the page.
- The comment on D-96 (`app.ts:238-239`) now says the replacing save is marked so the server moves the refused one to the previous save, with D-206 beside it, as the goal asks.
- The test file holds every case the goal lists: the save at once after a refused load as `version`, `archetype` and `shape` (each precondition checked with the product's `loadSavedGame` at module level, lines 74-76, 83); its retry after a failure; a refused load after a conflict; the kept state after a 401 sent marked after a sign-in to the same account (first save answered no session, no save stored, sign-in, next save marked - lines 223-237); and the save after a successful load with no mark field at all (`Object.hasOwn`, lines 240-258).
- Nothing the task did not ask for: the player sees nothing new (no notice, no class, no text changed), so no walk is due (WAY-406) and the styleguide is not reached.

## The two edits beyond the Change list

- `src/browser/view/page-game-acts.ts:28-38`, optional `afterRefusedLoad` on `GameStart`: sound. It is the narrowest way to carry the kept mark to `showGame` without widening `calls.showGame`; the other constructors of a `GameStart` (`startFrom`, the no-save branch of `loadGame`, `resetGame` at `page-game-acts.ts:190-193`) leave it out, which means unmarked, correct for a fresh game and for a reset (D-402 moves the save itself). `showGame` reads it with `=== true`, so an absent field is no mark. Its doc comment states the contract (why a kept state carries it).
- `tests/view/account-screen.test.mjs:1979-1984, 3657, 3782`: two expectations changed from `submission(...)` to `markedSubmission(...)` in "a refused save starts a new game ..." (the loop over version, archetype and shape) and the refused branch of "a conflict drops the game ...". The cause is the requirement (D-206, quoted on a `decision:` line beside the helper; task To do point 1), not a failing test: those saves are the first after a refused load, which D-206 now requires marked. The comparison stays a whole `deepEqual` of the request, so it now also fails on a missing or extra mark; nothing is weakened. This satisfies *Changing an existing test* of `guidelines/testing.md`. The other saves of those tests (after a successful load) still expect the unmarked `submission`, so the "none after it" half stays guarded there.

## Trust boundary

The change adds no reading of an outside document. The mark comes from `startFrom`'s own `refused` (the loader's refusal reason) and from `KeptGame.afterRefusedLoad`, a boolean the saver computes; nothing a saved document can hold reaches the new expression, and nothing new can throw (`kept` is read after the `memory.kept?.accountId === named.id` guard, and its fields are typed required). The load's refusal of crafted input is unchanged by this slice.

## Against the guidelines

- `guidelines/coding-browser-module.md`: `app.ts` stays within *Nowy ekran i moduły w DOM* (no DOM built), and the example *Gra na stronie i odpowiedzi serwera* (the page builds a new game on a refusal, keeps the state after a 401 for the same account) still describes the code; no rule of the file is reached otherwise (no Hook, Effect, control, screen).
- `guidelines/coding.md`: Linter, Formatter and Size pass (checks below); Comments - M-1, M-2.
- `guidelines/testing.md`: the file imports `./page-document.mjs` first and takes `assert` from it (*Tests on a document imitation*); level and seam as the plan set (page through `startApp`, client held by the case); expected values from D-206/D-211, quoted on `decision:` lines; data by identifier, shared documents not modified after construction.
- `src/browser/AGENTS.md`: no colour, length or font added.

## Checks run

All in a detached worktree of `77afec05` at `.runs/review-slice-19/head` (with a junction to the reviewed worktree's `node_modules`), except the foundation check.

| Check | Command | Exit | Result |
|---|---|---|---|
| New file at head | `npm test -- tests/view/refused-load-mark.test.mjs` | 0 | 7 pass |
| Mutation 1: `enter` drops the kept mark (`{ ...start }` in place of `{ ...start, afterRefusedLoad: kept.afterRefusedLoad }`) | same command | 1 | 1 fail: "the kept state after a 401 is sent with the mark after a sign-in to the same account" - the amended chain is truly held by that case |
| Mutation 2: `enter` marks every kept state (`afterRefusedLoad: true`) | `npm test -- tests/view/refused-load-mark.test.mjs`; `npm test -- tests/view/account-screen.test.mjs` | 0; 1 | new file all pass; account-screen 4 fail (the D-211 kept-state cases and two logout cases) - over-marking is caught by the existing page tests |
| Handoff check | `npm test -- tests/view/account-screen.test.mjs` (unmutated) | 0 | 135 pass |
| Format | `npx prettier --check` on the four touched files | 0 | all formatted |
| Lint | `npx eslint` on the four touched files | 0 | clean |
| Typecheck | `npm run typecheck` | 0 | clean |
| Size rule (D-425) | `node tests/quality/eslint-size-rules.mjs` | 0 | "0 functions and files over a threshold in 617 files" |
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` (in the reviewed worktree, read-only) | 0 | `0 errors` |

Not run: the full gate (`npm test` without a file), held back by the cycle and not this review's. The executor's red run (`.runs/executor-19/red-run.txt`) was removed before this review, so the "written first and seen failing" claim is unverified from its log; the two mutation runs above show the new cases fail when the page's marking breaks. No command ran longer than 15 minutes (the longest, account-screen under mutation 2, about 35 s).

## Declined to judge

- That no save after the one answered `saved` carries the mark (D-206 "no save after it marked") at page level: the saver holds it (`game-saver.ts:237`, Slice 17's tests), and the slice's section does not ask the page file for it.
- `guidelines/styleguide-browser-view.md`: the change touches nothing visual, so no rule of it is reached.

## Reaches beyond the dispatch

- `src/browser/view/game-saver.ts:100-249` and `src/browser/view/state-store.ts:20-249`: to confirm what `keep()` carries and when the saver clears the mark, which the kept-state path relies on.
- `tests/quality/eslint-size-rules.mjs` (head): to learn the thresholds of D-425 (200 lines per function, 800 per file).
- `.the-way/task-cycle/remarks_check.py` (grep only): the shape of the section headings this report needs.

## Working copies

- `.runs/review-slice-19/head` - a detached git worktree of `77afec05`, with a junction `node_modules` to the reviewed worktree's `node_modules`. The junction was removed as a link alone (the reviewed `node_modules` checked intact afterwards), the worktree removed with `git worktree remove --force`, and the directory `.runs/review-slice-19` removed. No remainder. The reviewed worktree's files, index and branch were not changed (`git status --short` empty after).

## Unread material

- `guidelines/styleguide-browser-view.md`: not read; the change touches nothing visual (as the dispatch allows).
- `.runs/task-cycles/odrzucony-zapis-bez-utraty/plan.md` beyond Slice 19's section as the executor's handoff copies it: not read.
- `foundations/` row 7 read as D-206 whole and D-211 whole; `reports/foundation-report.md` not opened.
- `tests/view/account-screen.test.mjs`: read only at the changed lines and the two changed tests (lines 1970-1990, 3610-3785), not whole (7037 lines).

## Searches not found or unclear

none

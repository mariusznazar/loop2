Status: done

# Report — Slice 19 (make-change): the page marks the save after a refused load

Worktree: `the ignored working directory of the main checkout worktrees/odrzucony-zapis-bez-utraty`, branch `task/odrzucony-zapis-bez-utraty`. Slice base `a6f5a050188ecb255337da3bbc898d7fa23cf8cb`.

## Commits and files changed

One commit: `77afec05` feat: :sparkles: mark the first save after a refused load on the page, also a save of a game built from a kept state whose mark waits, and test the chain at page level. Author `mariusznn@gmail.com` (the address `git log` shows for this repo's remote).

| File | Added | Removed |
|---|---|---|
| `src/browser/view/app.ts` | 13 | 2 |
| `src/browser/view/page-game-acts.ts` | 6 | 1 |
| `tests/view/account-screen.test.mjs` | 9 | 2 |
| `tests/view/refused-load-mark.test.mjs` (new) | 258 | 0 |

What changed:
- `showGame` passes `afterRefusedLoad: start.refused !== null || start.afterRefusedLoad === true` to `createGameView`.
- `enter` (the kept-state path) reads the kept state's `afterRefusedLoad` and gives it to `showGame` through `GameStart`, so a kept state whose saver mark is still pending builds a marked game.
- The comment at `app.ts` after `showGame`'s `place` change now says the replacing save is marked, so the server moves the refused save to the previous save (D-206).

## Test first

`tests/view/refused-load-mark.test.mjs` was written first, against the unchanged page. Run before the code (`.runs/executor-19/red-run.txt`): `npm test -- tests/view/refused-load-mark.test.mjs`, exit 1, pass 1, fail 6. The six failures were all "the save carries the mark: expected true, got false" (or the same for retry, conflict and kept state), i.e. the assertion failed for the expected reason. The one case that passed already is the guard "the save after a load that succeeded carries no mark", which the base code satisfies by construction; it is a regression guard, not a seen failure.

After the change (`.runs/executor-19/green-run2.txt`): `npm test -- tests/view/refused-load-mark.test.mjs`, exit 0, pass 7, fail 0.

The file's cases: a save sent at once after a refused load of version, of an archetype absent from the data and of a bad shape (each precondition checked with the product's `loadSavedGame` first); the retry after a failed save carries the mark; a save after a conflict followed by a refused load carries the mark; the kept state after a 401 carries the mark after a sign-in to the same account (the Slice 17 I-1 chain); the save after a successful load carries no mark field.

## Checks run

| Check | Command | Exit | Result |
|---|---|---|---|
| New file, red | `npm test -- tests/view/refused-load-mark.test.mjs` (before the change) | 1 | 6 failing for the mark, as above |
| New file, green | same command, after the change | 0 | 7 pass |
| Handoff check | `npm test -- tests/view/account-screen.test.mjs` | 0 (after the expectation update) | 135 pass. Before the expectation update it was exit 1 with 2 failures (`.runs/executor-19/account-screen-run.txt`), see below |
| Adjacent page tests | `npm test -- tests/view/owner-panel.test.mjs`, `npm test -- tests/view/previous-save.test.mjs` | 0, 0 | 4 pass; 46 pass |
| Formatting | `npx prettier --check` on the four touched files | 0 | all formatted (prettier --write was applied to `app.ts` and the new test first; the diff stayed to my lines) |
| Lint | `npx eslint` on the four touched files | 0 | clean (one unused constant in the new test was removed) |
| Typecheck | `npm run typecheck` (`node scripts/build.mjs --check`) | 0 | clean |
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` (new test staged) | 0 | `0 errors` |

Not run: the full gate `npm test` without a file (not this slice's; held back by the cycle). Not run: `tests/view/game-saver.test.mjs` and `tests/view/state-store.test.mjs` (not in my Change and not affected by my edits; the page change only passes existing options). Walk: none, as the handoff says (WAY-406); `ui_check.md` not applicable, since no screen changes.

## account-screen expectation update (a choice, named)

Two cases of `tests/view/account-screen.test.mjs` asserted the save body of a refused save without the mark: "a refused save starts a new game with its one-time sentence above it ..." (the loop over the refused saves) and "a conflict drops the game ... a refused one there starts anew". The task expressly changes that behaviour (the mark on the first save after a refused load, D-206), so I changed the expected value there, to a new helper `markedSubmission` (`submission` plus `afterRefusedLoad: true`), with a `decision: D-206` line quoting the decision text that `game-saver.test.mjs` already quotes. The cause is the requirement, not a weakened assertion; the other cases in the file are untouched.

## Choices made

- The mark travels to `showGame` through an optional `afterRefusedLoad` field on `GameStart` (`page-game-acts.ts`, which the Change did not list). Rejected: a fifth parameter on `showGame`, which would also reach `calls.showGame` in `page-game-acts.ts` and its callers. Cost of my choice: the optional field is one more property a `GameStart` may carry; `resetGame` and the other constructors leave it out, which means no mark, as intended (a new game after a reset has no refused load).
- The test helper `startedPage` is a copy of the one in `tests/view/owner-panel.test.mjs` plus a log of every call (`named` reads the log, not the still-waiting calls); owner-panel's helper is not exported and I did not change it.

## Other places that state what changed

Search: `rg -n afterRefusedLoad src tests` (identifier of the mark). Hits in `src/browser/view/game-saver.ts`, `state-store.ts`, `game-view.ts`, `account-api.ts` and the tests of slices 17 and 18 already state the saver-side behaviour; none states that the page leaves the mark off. Changed by me: the comment after `showGame`'s `place` change in `app.ts` (D-96 line). The comment of `startFrom`, `enter` and the module comment of `startApp` say nothing about the mark and still hold (a save answered with no session keeps the game state in the page, D-211). No other place in the repo, outside `src/browser/view` and tests, mentions the page's mark.

Foundation entries: none written by me; `foundations/decisions.md` D-206 already carries the paragraph (commit `872fcaaf`).

## Defects left uncorrected

none

## Unread material

- `guidelines/styleguide-browser-view.md` (1762 lines), named by my handoff: not read at all; only `src/browser/AGENTS.md` and the design-token rule of `src/browser/AGENTS.md`-linked text were read. My change adds no colour, length or font in a stylesheet, so that rule does not bind it; the styleguide rules on code structure were not checked.
- `guidelines/coding-browser-module.md` (462 lines), named by my handoff: not read at all.
- `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md` lines 29 and 81: not opened; the handoff's copies of the section and the Choice text were used.
- Slice 5 reports (`executor-5-*.md`), Slice 17 and 18 reports, and `reviews/review-slice-17-report.md`: not read; my Change does not read the load's refusals beyond what `app.ts` already does.
- Foundation rows: only the D-206 entry in `reports/foundation-report.md` (item 7) was read; the decision text was taken from the existing test quote, not reread whole in `foundations/decisions.md`.

## Searches not found or unclear

- The handoff's "Foundation entries, row 7" text quoted in `tests/view/game-saver.test.mjs` is the same D-206 wording I used for `decision:` lines; I did not confirm verbatim equality by a foundation search beyond the foundation check passing (exit 0).
- Whether `whenNotBusy` defers the conflict reload while a save is pending: I did not read `page-game-acts.ts` whole; the conflict case passes, so it does not defer in that case.

## Working copies

No worktree or clone was made. The run logs are in `.runs/executor-19/` inside this worktree (ignored by `.gitignore`); they are removed below.

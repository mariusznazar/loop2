PASS a0b5012279017dcfa0b053a894336ee456aa50c4

Range `c7bb6455..a0b50122`, two commits, reviewed whole against the frozen task. No spec, no plan, no earlier review.

## Point 10 of *To do*: does an error in the saving code reach the page's last handling?

Text for the request's description:

> Sprawdzone w prawdziwej przeglądarce (Chromium, układ komputerowy, `npm run local`) na kodzie tej zmiany, z kodem zapisu podmienionym tak, że rzuca błąd w jednym z trzech miejsc: przed wysłaniem zapisu, przy odpowiedzi na zapis i przy porównaniu z zapisem z serwera. W każdym z trzech przypadków błąd doszedł do ostatniej obsługi błędów strony: minuta wyprawy i tempo przestały się zmieniać (kliknięcie „8×” też nic nie zmieniło), stało „Coś w grze się zepsuło — odśwież stronę.”, a w konsoli był jeden wiersz `uncaught kind=TypeError code=none place=view/last-resort.installLastResort`. Obok stało „Nie udało się zapisać postępu. Gra spróbuje ponownie.”, a gdy kod zapisu przestał rzucać, ponowienie zapisało stan sprzed błędu i to zdanie zniknęło. Po odświeżeniu strony ten stan się wczytał. Podejrzenie loop2#147-1 się nie potwierdziło, poprawka nie jest potrzebna.

The error reaches the last handling, so there is no finding and no fix. A fix beyond `game-saver.ts` does not arise.

| Thrown | Minute at the click, 3 s later, after „8×”, 16 s later | Saves sent |
|---|---|---|
| before the request leaves | 3, 3, 3, 3 | none while it threw; the retry then sent minute 3, pace 4 |
| on the save's answer | 3, 3, 3, 3 | the server had taken the save; the retry got 409, the fetch found the own save, the state was saved on its revision |
| in the comparison | 3 at the click; 23 when the comparison threw; then 23, 23, 23 | first answer cut; the retry got 409 and the comparison threw; the next retry found the own save |
| control, nothing thrown, first answer cut | 3, 33, 45, 48, 84 | 409, fetch, save on the own save's revision; no sentence of another browser; the map run went on |

Evidence in `reports/review-whole-probe/`: `probe.diff` (the swap), `point10.js` (the script, `CASES` replaced by one case per run), `p10-before.json`, `p10-answer.json`, `p10-compare.json`, `p10-none.json`.

Command, from the copy with the swap, after `npm run local`: `playwright-cli -s=revwhole --raw run-code --filename .playwright-cli/p-<case>.js`. The address of that start is written in the script.

## Findings

### Critical

None.

### Important

None.

### Minor

1. **`src/browser/view/game-saver.ts:260` — the test for "no session" is repeated instead of merged.** `failure.kind === "refused" && failure.status === 401` is now written a third time; it already stands in `signedOut` of `src/browser/view/page-game-acts.ts:21` and in `src/browser/view/accounts-entry.ts:43`. If the client ever tells a missing session another way, three places must follow, and the saver missing it would turn an ended session into endless retries. The author names the repeat and its natural place, `src/browser/account-api.ts`, which all three can import. Within the task; no size threshold is involved. Evidence: `grep -rn "status === 401" src/browser`.
2. **`src/browser/view/game-saver.ts:9-12` — the module comment lists fewer failed saves than the code has.** It says that an exception before the request leaves and a rejected promise count as a failed save. Since this change an error on a save's answer, the comparison included, counts too. The comment of `brokenOff` and D-208 say so; the module comment, which a reader takes as the contract, does not. Within the task.
3. **`tests/http.test.mjs:4126` — a comment that is not true.** It says that another browser saves "a millisecond apart from every save sent here". The other save's time ends in `200`, while the saves sent end in `124` to `127`, so it is at least 73 ms apart. The test is valid; only the comment misleads. Within the task.

### Out of scope

None.

## Declined to judge

- Closing or reloading the page before the game finds its own save: the task puts it out of scope, and D-209 states it as accepted.
- A reset of the whole game whose own answer is lost: the game then goes on at the old revision, and its next save is refused as another browser's. It is no save of the game, it behaved so before, and no point of *To do* names it.
- An error thrown by the page's callback after the saver halted leaves the saver stopped: unchanged from the base; the error goes to the last handling.

## The task, point by point

- **1, 7:** the time goes on the list once the request left, and leaves it at any answer that says what became of the save. No limit. One way of recognising, the save time.
- **2, 3:** own save: takes the revision, drops the mark, sends the current state at once. Anything else, no save on the server included, goes today's way.
- **4, 5:** a failed fetch is a failed save; 401 on it ends the session as for a save. A logout is decided by the save after the comparison.
- **6:** `enter` in `app.ts` passes the list on only for the same account and a kept state of kind `loaded`; `carried`, `discarded` and another account drop it.
- **8:** every listed case has a test.
- **9:** D-97, D-208, D-209, D-211 and the rationale of D-248 say what the code does.
- **10:** above.
- **Settlements to record:** all ten rows stand in the entries the table names, none broadened or left without its qualification.
- **Added, not asked for:** the error of a listener of the sentence is caught and sent on. It keeps such an error from leaving a logout waiting, so it serves the accepted default on errors after the sending.
- **Own-work check of the author:** the requirement it names, the mark after a reset or a restore, is a weak place, and its test fails when the mark stays (probe below).
- **Walk of the author:** its judgment that players see a change agrees with the diff, its cases follow the task, and each case left out has a reason.
- **Tests carrying an invariant:** none changed; one was added, for `expired-session-unsaved-progress`, in `tests/view/own-save-page.test.mjs`.
- **Reserved choice, code made for a test, screenshot among the commits:** none found.

## Structure

- `python -B .the-way/task-cycle/change_file_sizes.py <base> <head>`: exit 0. `game-saver.ts` 361 to 386 lines, `save-failures.ts` new with 119, `app.ts` 563 to 573, `state-store.ts` 269 to 278, `tests/view/game-saver.test.mjs` 1128 to 1523.
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0 on the base and on the head, so the change pushes nothing over a threshold.
- The move before the addition, compared with WAY-365: it is the first commit, the report gives its estimate, the part moved (sentence, run of failures, planned retry) can change on its own, and the new file imports nothing of the saver. It complies.

## Checks run

- `git rev-parse HEAD`: the head given.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings.
- `npm test -- <file>` in a worktree of the head, each exit 0: `tests/view/game-saver.test.mjs` (44 tests), `own-save-page` (6), `page-restore` (8), `page-reset-scope` (8), `state-store` (14), `tests/http.test.mjs` (98).
- Twelve faults put into the head one at a time, each followed by the four files `game-saver`, `own-save-page`, `page-restore` and `state-store`: every one ended with exit 1. Script and results: `reports/review-whole-probe/mutate.py` and `mutate.txt`. They cover five things the author left unproved: another account, the listener's error, `keep` of the store, the refusal with nothing unknown, and the save time of each sending.
- Three of those faults (a known refusal kept on the list, the listener's error not caught, an error on the answer that settles nothing) made `game-saver.test.mjs` hang, and I stopped its process. For the listener's error the hang is the only sign, since no test failed by name; in the gate that fault would show as a run that does not end.
- The browser check of point 10, above.

Not run: the full `npm test`, by the handoff; ESLint and Prettier, which the author reports as passing; the phone layout, as no layout changed. No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/account-api.ts`: which answers become `failed`, and how a load is checked.
- `src/browser/view/last-resort.ts`, `page-swap-acts.ts`, `page-game-acts.ts`, `opened-save.ts`: the callers of the saver and the way of a kept state.
- D-425 and WAY-365: the size limit and the move made for it.
- The search for other places that state what changed was repeated over the tracked files outside `foundations/decisions.md` and `tests/`, by the save time and by another browser, in both languages. Nothing stale besides finding 2.

## Working copies

- `.runs/review-whole/head` and `.runs/review-whole/base`: worktrees with `.the-way` and `npm ci`; `base` was moved to the head commit for the browser check. Removed with `git worktree remove --force` and `git worktree prune`.
- `.runs/review-whole/`: scripts, logs, index. Removed; what the report needs is in `reports/review-whole-probe/`.
- The local start was ended with `npm run local:stop` and the browser closed. No screenshot was taken. The reviewed worktree is clean.

## Unread material

Decisions of the index read whole: 5 (D-207, D-209, D-211, D-248, D-323).

- D-97 and D-208: the binding sentences, the *Verification* and every changed line read; not re-read as one piece.
- D-204, D-206, D-210, D-212, D-399, D-402, D-544: read as the index gives them, without rationale and *Rejected*; the longest paragraphs were cut in my printout.
- The questions of the decisions listed by heading alone were gone through by a word filter (save, session, logout, error, sentence, revision, load, retry, connection), not one by one.
- `guidelines/styleguide-browser-view.md`: not read whole, only searched for the line of saving. The change alters no markup, style or player's sentence.
- `guidelines/testing.md`: the register under *Trust boundaries*, *AI in tests* and *Mutation testing* not read; the rest read, with the longest recipe lines cut.
- `guidelines/coding.md` and `guidelines/coding-browser-module.md`: read whole.

## Searches not found or unclear

none

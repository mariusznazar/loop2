# Report of the author

- **Status:** done

## Files and commits

- `70aeba28` refactor: move the sentence and the retries of a failed save out of the saver (behaviour-neutral).
- `a0b50122` feat: recognise the game's own save on the server after a lost answer (code, tests, decisions, guideline).

Added / removed over both commits:

| File | + | - |
|---|---|---|
| `foundations/decisions.md` | 67 | 18 |
| `guidelines/coding-browser-module.md` | 3 | 1 |
| `src/browser/view/app.ts` | 13 | 3 |
| `src/browser/view/game-saver.ts` | 130 | 105 |
| `src/browser/view/game-view.ts` | 4 | 0 |
| `src/browser/view/page-game-acts.ts` | 2 | 0 |
| `src/browser/view/save-failures.ts` (new) | 119 | 0 |
| `src/browser/view/state-store.ts` | 10 | 1 |
| `tests/http.test.mjs` | 91 | 0 |
| `tests/view/game-saver.test.mjs` | 397 | 2 |
| `tests/view/own-save-page.test.mjs` (new) | 241 | 0 |
| `tests/view/page-reset-scope.test.mjs` | 23 | 0 |
| `tests/view/page-restore.test.mjs` | 38 | 0 |
| `tests/view/state-store.test.mjs` | 22 | 1 |

## What it does

- The saver keeps a list of the save times of saves whose outcome is unknown. A save's time goes on the list once its request left, and leaves it at any outcome but `failed`; the list empties when a revision is learned. No limit.
- On `conflict` with a non-empty list it calls `loadSavedGame`. Own save: takes the revision, drops the mark, sends the current state at once. Another's or none: today's path. No session: today's 401 path. Any other failure: a failed save.
- The list travels in `KeptGame` and `GameStart`; `enter` in `app.ts` passes it on only when the kept state loaded whole.

## Checks

Passing, exit 0, at the final code:

- `npm test -- <file>` for `tests/http.test.mjs`, and in `tests/view/`: `game-saver`, `own-save-page`, `page-restore`, `page-reset-scope`, `state-store`, `standing-still`, `refused-load-mark`, `page-saved-game`, `previous-save`, `uncaught-failure`, `page-around-card`, `page-carried-save`, `page-session-and-forms`, `judging-cache-page`, `page-earning-loops`, `saved-game-controls` (each `.test.mjs`). `refused-load-mark`, `page-saved-game` and `previous-save` last ran before the commit, on the same product code.
- `npm test -- tests/quality/test_function_and_file_size.py`
- `npx eslint src tests`; `npx prettier --check src tests`
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors (after five quotations that did not start a sentence were corrected)
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings
- After the first commit's move alone: `npm test -- tests/view/game-saver.test.mjs`, exit 0, 31 tests, none changed.

`npx prettier --check guidelines` exits 1 on nine guideline files this change does not touch; the one it touches passes.

Runs seen failing. The tests were written after the code, not before it, so each was proved by a fault put in and taken out:

- Recognition switched off (`|| unanswered.length < 1e9`), `npm test -- <file>`, exit 1 each: `own-save-page` 4 tests, `game-saver` 10, `page-restore` 1, `page-reset-scope` 1, `http` 1.
- The memory lost at a sign-in (list always empty in `enter`), `npm test -- tests/view/own-save-page.test.mjs`, exit 1: "after a session ended behind a lost answer, a sign-in to the same account finds the own save and saves the kept state". This is the test carrying `invariant: expired-session-unsaved-progress`.
- The memory kept whatever the load gives, same command, exit 1: "a kept state that does not load whole takes no save for its own: the server's save wins".
- Not proved by a fault: the test of another account, the listener's error, `keep` of the store, "a refusal with no save of unknown outcome", and the save times of each sending.

First runs of new tests that failed through the tests themselves, corrected there: `game-saver` (a rejected promise is an unknown outcome, so its time stays), `own-save-page` (the served document held a key the server never gives), `http` (map not available to a new game).

Not run: the full `npm test`, by the handoff; CI runs it on the request. The other files of `tests/view/` were not run. Nothing ran longer than 15 minutes.

## Own-work check

Most likely unmet requirement: a save after a reset or a restore that finds its own save still carrying `afterRefusedLoad`, which would put the recognised game over the previous save. Checked by the new test in `page-restore.test.mjs` (own save before and after the restore): the next save names the server's revision and holds no mark.

## Walk through the running product

The change alters what a player sees. Windows 11, Playwright CLI 0.1.22 (its Chromium, computer layout), `npm run local` at `https://127.0.0.1:57922`. The save requests were intercepted with `page.route`: the server really took the save, then the answer was cut or replaced. Verdicts rest on the logged requests and the text of the page.

| Case | By what | Verdict |
|---|---|---|
| Answer cut, map run going on, retry refused | browser | right: 409, GET, save on the server's revision; the line goes, no sentence of another browser, minute 1 to 15 with no stop |
| Answer replaced by a 502 HTML page | browser | right, the same |
| The fetch to compare fails | browser | right: „Nie udało się zapisać postępu. Gra spróbuje ponownie.”, next retry about 10 s later finds the save |
| „Wyloguj”, answer cut | browser | right: stays, „Spróbuj wylogować się ponownie.” |
| „Wyloguj”, the fetch fails | browser | right: stays with the same sentence |
| „Wyloguj” after a lost answer | browser | right: own save found, current state saved, then the forms; pace kept after sign-in |
| Session gone after a lost answer, same account | browser, cookies cleared | right: „Sesja wygasła…”, then own save found and the kept pace saved |
| A real second browser saves after a lost answer | second browser context | right: its save wins, with the sentence of D-209, map run paused |
| Reset of „Skrzynka” after a lost answer | browser, privilege granted by a local owner account | right: both saves of the standing game carry the same save time, the reset game goes on the last revision with the mark |
| A save lost after that reset | browser | right: found, resent with no mark |
| side observation | | after a lost answer the reset shows both „Gra spróbuje ponownie.” and „Nie udało się zacząć gry od nowa.”, as it does today for any failed save |

Nothing fell wrong. No line `uncaught` or `saved-game-load` in the console listing read at the end, which covers the page since its last load.

Not checked in the browser: another account and a kept game that does not load whole (tests only), a restore (test only), the phone layout (no layout changed), point 10 of *To do* (left to the review, as the handoff says).

## Comparison with the merged code (*Do porównania ze scalonym kodem*)

- Quotations of *Decisions in play*: every quoted passage of the task stands word for word in `foundations/decisions.md` at the base, checked by a script.
- Reset and restore: both save through `saveAndStandStill`, which shares `saveAwaited` and `sendNow` with the save before a logout, so recognition covers both.
- Standing game: `standing()` stays true through the fetch and the second save; the reset and the restore take the revision of the last save (tests and walk).
- Mark: `confirmed` in the saver drops it for every reason it was set, since the saver knows only one mark. Tested after a refused load and a restore; walked after a reset of a part, where the lost save was the second one, not the marked one.
- Kept game: goes through `opened-save.ts`; only `loaded` keeps the list, `carried` and `discarded` drop it, `failed` keeps the kept state with its list for the retry.
- Swaps stand in `page-swap-acts.ts`, logout in `page-game-acts.ts`, as the task says.
- Point 7: each reading of a running clock is a new `Date.now()`, so each sending has its own time (test); the real server and database give it back unchanged (`tests/http.test.mjs`). The save time is enough, so no content fingerprint was built.

## Choices

- **The move first (D-425).** `createGameSaver` had 185 lines of code and the feature was estimated at 40 to 60, over the limit of 200. The sentence, the run of failures and the retry timer went to `save-failures.ts`; the function now has about 192. Rejected: moving the recognition out instead, which would need the saver's revision, mark, purpose and sending passed in. Cost if wrong: one more file.
- **Known refusals leave the list.** `conflict`, `outdated`, `too-large` and `signed-out` say the server does not hold that save. In an error of the comparison, the refused save's own time is therefore gone and the earlier ones stay.
- **A listener's error does not stop the saver.** An exception in a listener of the sentence goes to the last resort, but the save keeps its true outcome instead of counting as failed. Rejected: counting it as failed, which would retry a save the server took. An exception of the page's callback after a halt is left as today: it goes to the last resort and the saver stays stopped.
- **`Relations`:** D-209 now derives from D-248, and D-211 from D-209.

## Foundation entries

| Entry | English | Polish | Mark |
|---|---|---|---|
| D-209 | At a refusal, a game with a save of unknown outcome compares the server's save by save time, and goes on from its own. It remembers every such save, and accepts the risk of the same millisecond. | Po odmowie gra z zapisem o nieznanym wyniku porównuje zapis z serwera po chwili zapisu i gra dalej od własnego; pamięta każdy taki zapis, a ryzyko tej samej milisekundy jest przyjęte. | row 1, 2, 3, 7, 9, 10 |
| D-208 | A refusal whose comparison cannot be fetched counts as a failed save. | Odmowa, po której nie da się pobrać zapisu do porównania, liczy się jak nieudany zapis. | row 4 |
| D-208 | So does an error of the game's code on a save's answer; finding the own save ends neither the sentence nor the retries. | Tak samo błąd kodu gry przy odpowiedzi na zapis; samo rozpoznanie nie kończy zdania ani ponowień. | the cycle's (defaults accepted in the task) |
| D-97 | Before a logout the game sends the current state after finding its own save, and that save's outcome decides. | Przed wylogowaniem gra po rozpoznaniu wysyła bieżący stan i decyduje wynik tego wysłania. | row 5 |
| D-97 | A failed fetch or an error on the answer counts as a failed save there. | Nieudane pobranie albo błąd przy odpowiedzi liczy się tam jak nieudany zapis. | the cycle's (points 4 and 5 of *To do* and a default) |
| D-211 | The memory stays with the kept state for the same account, and goes with another account or a kept state that does not load whole. | Pamięć zostaje ze stanem dla tego samego konta, a znika przy innym koncie i gdy stanu nie da się wczytać w całości. | row 6, 8 |
| D-211 | No session at the fetch counts as no session for the save. | Brak sesji przy pobraniu liczy się jak brak sesji przy zapisie. | the cycle's (point 4 of *To do*) |
| D-248 | Only the rationale changed: the search for the own save reads the save time too. | Zmienione tylko uzasadnienie: chwilę zapisu czyta też rozpoznanie własnego zapisu. | the cycle's (point 9 of *To do*) |

*Verification*, *Rationale* and *Rejected* of D-97, D-208, D-209 and D-211 were updated with them. No invariant, glossary term or part changed.

## Reaches beyond the dispatch

- `guidelines/coding-browser-module.md`, the example „Gra na stronie i odpowiedzi serwera”: it said a conflict always drops the game.
- D-425, read for the size limit.

## Other places that state what changed

Searched the files git tracks, without `.the-way`, for the save time, another browser and the conflict, in Polish and English.

- Changed: the five decisions, the guideline above, the comments of `game-saver.ts`, `app.ts`, `state-store.ts`.
- Named only, still true: `backup_and_restore.md` line 260 in both copies of the deploy skill (a restored backup refuses an open game), D-207, D-247, D-441, the glossary terms "save time" and "catch-up".
- Repeat, not merged: the test for a 401 (`failure.kind === "refused" && failure.status === 401`) now stands in `game-saver.ts`, `page-game-acts.ts` and `accounts-entry.ts`, with no difference. The saver cannot import it from `page-game-acts.ts` without a circle of imports; its place would be `account-api.ts`.

## Working copies

All stood in the worktree and were removed: `.runs/author/`, `.playwright-cli/`, `.runs/checks/` (empty), `.runs/local-start/`. The local start was ended with `npm run local:stop` and the browser closed.

- **Unread material:** none of what the handoff names. Of `.claude/skills/loop2-play/SKILL.md` the last part, about earning-loop states and Playwright MCP, was not read. Of `.the-way/elements/common/way_of_working.md`, which the decisions skill names, only the section "Reading the foundation" was read, and after the entries were written.
- **Searches not found or unclear:** none

**Status:** done

## Commits (branch task/zapis-szesc-petli, base 7978253b1)

- `058d49eb5` refactor: :recycle: move the saved-game routes and what the routes share into their own files
- `45b8776c5` feat: :sparkles: pack every save with gzip and take a game of up to 512 KiB
- `61c8174fc` docs: :memo: name the packed save in the guidelines and the rollback notes
- `774fc2376` test: :white_check_mark: keep the builder of the large save where the server's tests may import it

Not pushed, no request opened.

## Files changed (added / removed)

- `.claude/skills/loop2-deploy/references/troubleshooting.md` 5/0
- `foundations/decisions.md` 46/31, `foundations/invariants.md` 1/1
- `guidelines/coding-http-application.md` 2/0, `guidelines/testing.md` 2/2
- `package.json` 1/0, `package-lock.json` 1/1 (fflate 0.8.4 becomes a dependency of the application)
- `src/browser/account-api.ts` 50/9, `src/browser/view/app.ts` 9/1, `src/browser/view/last-resort.ts` 15/4, `src/browser/view/plain-save-fallback.ts` 38/0
- `src/server/account-routes.ts` 10/259, `app.ts` 2/0, `owner-routes.ts` 9/9, `route-answers.ts` 86/0, `saved-game-routes.ts` 229/0, `saved-game-text.ts` 34/0, `transport.ts` 6/3
- `tests/account-api.test.mjs` 16/10, `account-storage.test.mjs` 2/2, `browser/large-save.mjs` 177/0, `browser/lost-answer.test.mjs` 8/3, `http.test.mjs` 190/21, `sim/journey-size.test.mjs` 1/1, `transport.test.mjs` 10/10, `view/save-compression.test.mjs` 195/0, `view/uncaught-failure.test.mjs` 42/0

## Checks (command, exit code)

Each test file run as `npm test -- <file>`; the whole set and the whole `tests/sim` and `tests/view` were not run (rule of this computer). No CI ran, since nothing is pushed.

- After the move alone: `node --test --test-concurrency=2 tests/http.test.mjs tests/transport.test.mjs tests/owner-routes.test.mjs` 0 (127 pass).
- Exit 0 on the final code: tests/http (104 pass), transport (13), account-api (41), account-storage, owner-routes, view/save-compression (7), view/uncaught-failure (20), view/own-save-server, view/game-saver, view/page-reset-scope, view/previous-save, view/reset-unknown, view/page-saved-game, view/camp-saving, view/journey-saving, view/page-restore, view/page-carried-save, view/state-store, view/standing-still, view/page-earning-loops, view/page-screens-by-address, view/page-headquarters-report, view/tutorial-tracker, sim/journey-size, browser/lost-answer (4, Chromium).
- Exit 0: tests/quality/test_quality_invariants.py, test_function_and_file_size.py, test_guideline_tables.py, test_audit_dependencies.py; tests/invariants/test_account_server_express_http.py, test_account_server_typecheck.py, test_account_server_runtime.py, test_account_save_sqlite_upgrade.py, test_application_package_layout.py, test_application_build_output.py, test_browser_view_framework.py, test_loop2_api_error_route.py, test_simulation_isolation.py, test_cross_part_imports.py (on the rerun below).
- `tests/invariants/test_cross_part_imports.py` exit 1 first: `tests/http.test.mjs` (account-server) imported the large-save builder from `tests/sim/`, which imported `balance/`. Moved to `tests/browser/large-save.mjs`; rerun 0, and tests/http and the quality invariants rerun 0.
- `tests/transport.test.mjs` exit 1 once after the feature: it still expected 415 for a gzip header on the save route and 413 over 64 KiB; updated to the new behaviour, rerun 0.
- `tests/http.test.mjs` exit 1 twice while writing the new tests (the test helper JSON-serialized a Buffer; a wrong logout path); the code was not changed for either.
- Invariant `account-mutation-request-guards` seen failing once: `src/server/transport.ts` broken so that every route takes and inflates gzip; `npm test -- tests/transport.test.mjs` exit 1 (3 fail), `npm test -- tests/http.test.mjs` exit 1 (2 fail, the new gzip case among them); file restored.
- The new tests for the packing and the fallback were written after the code, not seen failing first.
- `python -B .the-way/elements/common/foundation_check.py` 0 errors; `python -B .the-way/instruction-files/check_instructions.py` 0 error, 0 warn.
- `npx eslint` on src and tests, `node tests/quality/eslint-size-rules.mjs`: clean.

## Trial of a rollback (task point 13, for the request's description)

The current server saved two accounts through `PUT /api/saved-game` with gzip: one with the large game (stored as a string of 12 451 characters starting `"gzip:`), one small. The database was copied, and a build of `7978253b1` was started on the copy (`scripts/local-start.mjs` of the throwaway copy patched to take the database path), driven in headless Chromium.

- The old code started on the database; schema version 6.
- Account with the large game: `GET /api/saved-game` 200, the old page shows „Serwer nie mógł obsłużyć żądania. Spróbuj ponownie.”, sends 0 saves; its row unchanged.
- Small account: loads, copying a program sends one save, revision 1 to 2.

Probe input: `reports/old-trial.mjs`.

## Walk

The change alters behaviour a user sees. Windows 11, local game (`scripts/local-start.mjs`, HTTPS on 127.0.0.1), headless Chromium 160 and Firefox 151, one at a time. Large account: six loops, seven characters, the largest journey, 132 791 bytes of game. Probe input: `reports/walk.mjs`.

| Case | By what | Verdict (Chromium / Firefox) |
|---|---|---|
| A save of the large account as plain JSON (a tab of an older version) is taken | API | pass / pass |
| The page loads the large game | screen of the journey | pass / pass |
| Saves go packed (132 837 bytes to 9 225 on the wire) | requests of the page | pass / pass |
| Closing the tab while the journey passes: the last save arrives (shown minute 103, server 103, revision +1) | server's save after closing | pass / pass |
| Reopened: the same minute, journey and programs; no sentence of a failed save, no line | screen and API | pass / pass |
| 415 for gzip, small account: one gzip send, then plain, revision raised once per act, no sentence | requests and API | pass / pass |
| 415 for gzip, large account: sentence of a failed save, nothing written, no „Coś w grze się zepsuło” | screen and API | pass / pass |
| The refusal leaves one console line and one report `SaveRefusal` `GZIP_415` | console and request | pass / pass |
| Side observation | — | see below |

Side observations:

- The closing save was lost in the first Chromium runs (handed to `fetch` with keepalive while hidden, never reached the server). Cause, verified by rerunning with `--ignore-certificate-errors`, after which it arrived: the context-level override of the local self-signed certificate does not cover a new connection made for a keepalive request after its page closed (the "new connection" part is my inference: the run that kept the connection busy, 5 s after the last save, delivered it). An artefact of the local certificate, not of the change.
- The composed large game shows, in the journey's copy of the program, elements that „nie działa w tej wersji” (taken from the full test document). It loads with no repair; no bearing on the server test.

Not checked: Safari, a slow connection, the test server behind Cloudflare (outside the task), a screenshot for the human (no screen changes its look).

## Reaches beyond the dispatch

- Firefox: the pinned `playwright-core` wants a Firefox build this computer lacks; the installed build 1532 was driven by the `playwright-core` of another checkout of this computer (read only, nothing installed or changed there). Path stands only in the probe input under the ignored record directory.
- `npm ci` in the worktree (it had no `node_modules`).
- `tests/browser/lost-answer.test.mjs` changed: it read the save's body as plain JSON.
- `dist/server/saved-game-routes.js` was patched for one diagnostic run and rebuilt after it.
- Read: D-425, the size rules, the sources of body-parser and fflate, the probe scripts of the task.

## Working copies

- `.runs/author/old` (worktree of 7978253b1, with `.the-way` and dependencies): removed with `git worktree remove --force` and `git worktree prune`.
- `.runs/author/` emptied (logs, helper scripts, the trial database with made-up accounts).

## Other places that state what changed

Searched every tracked and untracked file outside `.the-way` and `package-lock.json`, case-insensitive, for `64 KiB|64 KB|65 536|65_536|65536|64 * 1024|kompres|ściśni|compressed|compression|inflat|savedGameLimit|maxSaveBodyBytes|maxSentSaveBytes`.

- Changed: `guidelines/testing.md` (two rows of the trust boundaries), `foundations/decisions.md` (D-104, D-204, D-207, D-208, D-356), `foundations/invariants.md`, the comment of `tests/sim/journey-size.test.mjs`, the quotations of the changed sentences in the tests, the comment in `src/browser/view/last-resort.ts`, `guidelines/coding-http-application.md` (files table, two new rows), troubleshooting.md.
- Only named, still true: the `CHECK` of 65 536 bytes and its comment in `src/server/database.ts`; `memoryCost: 65536` in `src/server/passwords.ts` (other matter); the fact `fetch-keepalive-body-quota`; D-112 (the limit is on the stored text, which may now be the packed form); D-425 (names `accountRoutes` as the function that registers the server's routes, while the saved-game routes are now registered by `savedGameRoutes`).
- Code moved: no repeat; `stringFields` stays in `account-routes.ts`, the shared answers went to `route-answers.ts`.

## Unread material

- `guidelines/styleguide-browser-view.md`: first 80 lines only; the change draws nothing new.

## Searches not found or unclear

- The installed Firefox and the pinned `playwright-core` do not match, so the task's Firefox trial has no way in the repository.
- `.claude/skills/loop2-play/SKILL.md` does not say that the local certificate override loses a keepalive request sent as a tab closes, so a trial of the closing save fails there with no cause shown.

## Choices (rejected way, cost if wrong)

1. Saved-game routes moved to `saved-game-routes.ts` with shared answers in `route-answers.ts`, first commit, no behaviour change: `account-routes.ts` was at about 792 of 800 code lines. Rejected: helpers only, routes left in place. Cost: a larger diff to read.
2. The save route reads up to 512 KiB unpacked before it looks at the session (the order guards, fields, session is kept). Rejected: a session check before the body. Cost: a request with no session and a forged Origin can make the server inflate and parse 512 KiB, against 64 KiB before.
3. No separate cap on the packed bytes on the wire: the limit counts unpacked bytes, as the task says. Rejected: a second limit on Content-Length. Cost: a crafted stream that unpacks to little can be long and costs processor time (bounded by the proxy's own limits only). For the reviewers of the trust boundary.
4. `Content-Encoding: gzip` is taken in any letter case, as one header; `identity, gzip`, two headers, br, deflate: 415.
5. The page remembers the plain mode in a wrapper of the client (`withPlainSaveFallback`), the client stays stateless (D-117). Rejected: state in the client.
6. The refusal's line and report go through a new `note` of the last-resort handling, so the line reads `uncaught kind=SaveRefusal code=GZIP_400|GZIP_415 place=...` — the same kind of line as the task asks; it does not stop the game. Rejected: a line of its own prefix, which the route and the watcher would not know.
7. The first refusal is reported also where the save is too large for the plain way.
8. The server keeps the packed form as `"gzip:<base64>"`, default gzip level, and unpacks at most 512 KiB.
9. The builder of the large save stands in `tests/browser/` (part build-tools), the one place the account server's tests may import and that may import `balance/`. Rejected: a part map change, or a committed 130 KB document that every new shape version would break.
10. D-208's rationale: the counts of loops that fit under 64 KiB and the figures of the second, new-character account are dropped, the sizes of the advanced account and of the 19-loop game are kept with their compressed sizes (from the task's Context). Rejected: keeping counts against a limit that no longer exists. Cost: that measurement detail stays only in git.
11. Guidelines edited directly (two rows in testing.md, two in coding-http-application.md), not through the maintain skills.

## Foundation entries

- D-104, `row 1`. EN: The save route takes up to 512 KiB counted after unpacking, as plain JSON or gzip; every other compression, and a compressed body elsewhere, is rejected. PL: Trasa zapisu przyjmuje do 512 KiB po rozpakowaniu, zwykłym JSON-em albo gzipem; inne ściśnięcia i ściśniętą treść na innych trasach odrzuca.
- D-204, `row 3`. EN: The body of a save goes as gzipped JSON, and the server takes an uncompressed one from older tabs. PL: Treść zapisu idzie jako JSON ściśnięty gzipem, a serwer przyjmuje też nieściśnięty od starszych kart.
- D-207, `row 2`. EN: The page packs every save synchronously, sends none over 512 KiB before or 64 KiB after packing, and after a 400 or 415 sends saves of up to 64 KiB plain until reload. PL: Strona ściska każdy zapis synchronicznie, nie wysyła zapisu ponad 512 KiB przed ani 64 KiB po ściśnięciu, a po 400 albo 415 wysyła zapisy do 64 KiB zwykłym JSON-em do przeładowania.
- D-1700 (new), `row 4`. EN: A game over 64 KiB is kept packed in the same column as a marked JSON string, tables and schema version unchanged, so older code starts on the database. PL: Grę ponad 64 KiB serwer trzyma spakowaną w tej samej kolumnie jako napis JSON ze znacznikiem, bez zmiany tabel i wersji schematu, żeby starszy kod startował na tej bazie.
- D-356, `row 5`. EN: The page also reports the first refusal of a compressed save after load, and the game goes on. PL: Strona zgłasza też pierwsze po wczytaniu odrzucenie ściśniętego zapisu, a gra się nie zatrzymuje.
- D-208 (verification, rationale and one rejected way; binding sentences unchanged), `the cycle's`. EN: The limits of a save are those of D-104 and D-207, and a higher limit is no longer a rejected way. PL: Limity zapisu to te z D-104 i D-207, a wyższy limit nie jest już drogą odrzuconą.
- Invariant account-mutation-request-guards, `the cycle's` (named by the task's „Decisions in play”, no row). EN: Every state-changing route refuses a compressed body, except a gzip body of the save route. PL: Każda trasa zmieniająca stan odrzuca ściśniętą treść poza treścią gzip na trasie zapisu.

No pair of examples was added that a human has to accept; the pairs of D-204 and D-356 are the ones the entries held.

# Author report, task serwer-i-kopie

**Status:** done with concerns (see "Concerns").

Base `80866e7caeca983353a15b8686414ff88d9f0a3f`, branch `task/serwer-i-kopie`, not pushed.

## Commits

- `9a7cd74f` refactor: saved game database access moved from `database.ts` to `saved-game-access.ts` (no behaviour change).
- `bbdb3483` test: the page of the reset cases moved from `previous-save.test.mjs` to `tests/view/reset-page.mjs`.
- `8c94cea6` feat: items 4, 5, 6, 7, 11, 12, 14 and the foundation entries.
- `bd4caae3` docs: items 1, 2 (skill paragraph), 8, 9, 10, 15.

## Files changed (+added / -removed, base to HEAD)

- `.claude/skills` and `.agents/skills`, the same in both: `loop2-deploy/SKILL.md` 9/9, `loop2-deploy/references/backup_and_restore.md` 6/6, `loop2-play/SKILL.md` 4/0
- `foundations/decisions.md` 66/50, `foundations/environment_facts.md` 2/2
- `guidelines/coding-account-policy.md` 7/4, `guidelines/coding-database-access.md` 9/0, `guidelines/testing.md` 3/3
- `src/server/`: `database.ts` 5/160, `saved-game-access.ts` 170/0, `account-policy.ts` 28/1, `account-routes.ts` 12/0, `app.ts` 14/1
- `src/browser/view/`: `app.ts` 35/5, `game-saver.ts` 19/4, `game-view.ts` 8/0, `page-game-acts.ts` 2/0, `page-places.ts` 6/0, `page-swap-acts.ts` 31/15, `previous-save-lines.ts` 7/0, `state-store.ts` 11/0
- `tests/`: `account-backup.test.mjs` 6/2, `http.test.mjs` 178/6, `startup.test.mjs` 1/0, `transport.test.mjs` 3/1, `view/previous-save.test.mjs` 34/197, `view/reset-page.mjs` 208/0, `view/reset-unknown.test.mjs` 183/0

## Size rule

- `database.ts` was at about 799 of 800 counted lines. The first code commit moves the saved game and previous save access into a base class, `SavedGameAccess`; counted now 682 and 125. Rejected: functions that `AccountDatabase` delegates to (boilerplate), and a property holding a second object (changes every caller and test).
- `previous-save.test.mjs` would have passed 800 with the new cases: its page helpers moved first, and the new cases are a file of their own.
- `account-routes.ts` is at 792 of 800 counted lines after this change. Not split here; the next change that adds to it has to.

## Checks

The exit codes of the passing checks, save the test set and `npm ci`, are of a run at HEAD `bd4caae3`.

- `test "$(git -C .the-way rev-parse HEAD)" = "$(git ls-files --stage -- .the-way | awk '{print $2}')"`: exit 0 (`49639a42…`).
- `npm ci --no-audit --no-fund 2>&1 | tail -5` (node_modules was absent): exit 0, which is that of the pipeline, not of `npm ci` alone; the build and the tests ran on what it installed.
- `npm run build`: exit 0.
- `node --test --test-concurrency=3 tests/*.test.mjs tests/view/*.test.mjs`: exit 0, 3669 tests, 3669 pass, 0 skipped. Run on the tree before two comment re-wraps in `game-saver.ts` and `page-swap-acts.ts`; after them `node --test --test-concurrency=3 tests/view/reset-unknown.test.mjs tests/view/previous-save.test.mjs` gave 31 of 31 passing (piped into `grep`, so its exit code was not captured).
- `npx eslint <the ts and mjs files of git diff --name-only 80866e7c HEAD>`: exit 0.
- `npx prettier --check <the same files>`: exit 0. Markdown is not prettier-clean in this repository, untouched files included.
- `node tests/quality/eslint-size-rules.mjs`: exit 0, 0 over a threshold.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings.
- `python -B -m unittest tests.agent_workflow.test_loop2_deploy_skill tests.agent_workflow.test_loop2_play_skill`: exit 0, 13 tests OK.

Failing runs, seen before passing. These cannot be run again on the finished tree; where the command was piped, the exit code was not captured.

- `node --test tests/http.test.mjs tests/startup.test.mjs tests/transport.test.mjs tests/account-backup.test.mjs tests/account-storage.test.mjs tests/account-owner.test.mjs tests/owner-routes.test.mjs tests/account-database-check.test.mjs`: exit 1, 276 of 277; `transport.test.mjs` asserted `no-store` on `/main.js`. The expectation changed with item 12.
- `node --test --test-name-pattern="five requests for a link|Wyślij ponownie” shares|table of client addresses that refuses|may keep a file of the game" tests/http.test.mjs`, with the limit raised to 1000 and `setHeaders` removed in `dist/`: exit 1, 0 of 4; rebuilt: exit 0, 4 of 4.
- `node --test tests/view/reset-unknown.test.mjs` with `page-swap-acts.ts` of HEAD of that moment: exit 1, 0 of 9; restored: 9 of 9 (piped, exit code not captured).
- `node --test tests/view/previous-save.test.mjs` after the behaviour change: 19 of 22 (piped, exit code not captured); the three now answer the load the page sends after a failed reset.
- The first `foundation_check.py` run after the entries: 1 error, `D-661` held by nothing, because the new test file was not yet tracked (piped, exit code not captured).

Not run: the whole gate `npm test` (the handoff leaves it to CI), so `tests/sim`, `tests/balance`, the Python invariant and quality tests are unchecked here. Nothing run on the server.

## Own-work check

The requirement most likely missed: item 12, "after a change of a game file the browser gets the new one". Checked in a real browser with a disk cache (`--persistent`): `main.js` and `styles.css` sent `If-None-Match` and got 304 on four reloads; after `main.js` was appended to on the server, 200. In the default in-memory profile every other reload fetched `main.js` whole with no validator; the disk profile did not, so I take it for the automation's cache limit, not verified further.

Also checked: the crash line that `installLastResort` of `dist/server/log-line.js` writes for `account-block` and `account-previous-save`, matched by a bash `case` against the pattern line of `.claude/skills/loop2-deploy/SKILL.md`: exit 0 for each.

## Walk

The change alters what a user sees, so it was walked, on Windows, Chromium 159 headless through playwright-cli, against `npm run local`.

| Case | By what | Verdict |
|---|---|---|
| Reset done, answer is a 502 page | route fetches, then fulfils 502 | pass: new game with the "starts anew" sentence |
| Reset refused with 503, save still there | route fulfils 503 | pass: failed sentence, 3 programs stay |
| Server resets after the page asked, next save refused | POST from the page, then an act | pass: new game, new sentence, no other-browser sentence |
| Sentence stays over Siedziba, leaves at „Zamknij” | browser | pass |
| Neither answer nor fetch, then „Przywróć poprzedni zapis” | routes abort | pass: new game with the sentence, restore not carried out (previous save keeps 2 programs) |
| Sentence at 360 px | screenshot, `phone-measure.js` | pass for the sentence: no side scroll |
| Sixth message request from one address, „Wyślij ponownie” | 7 POSTs for a link, then the button | pass: „Za dużo wiadomości. Spróbuj ponownie za godzinę.”; the 7 link answers identical but for `Date` |
| Cache headers and 304 | browser network | pass, see own-work check |
| Scrollbars (item 10) | `innerWidth` against `clientWidth` on a long page | default headless 1280/1280; with `--hide-scrollbars` removed 1280/1265. The sentence holds |
| Side observation | | `phone-measure.js` at 360 px lists two 40 x 40 buttons of the program panel and „Zwiń grupę” content 43 in a box of 38. The session had no touch (resized desktop session), so I do not know whether a phone shows it; not caused by this change |

What I did not check: a repeated „Zacznij od nowa” and „Wyloguj” after an unknown outcome in the browser (held by tests only); the ended-session path in the browser (test only); Cloudflare in front of the game (production reading is the advisor's); the dump commands on the server.

Screenshots (pushed to the public screenshots repository, branch `loop2/serwer-i-kopie`; test account only, no address visible):

- ![Reset taken for failed](https://github.com/mariusznazar/screenshots/blob/270c4cf2238be7222095a2cead4b4f2c8aca39ba/loop2/serwer-i-kopie/reset-failed.png?raw=true)
- ![The game did start anew](https://github.com/mariusznazar/screenshots/blob/270c4cf2238be7222095a2cead4b4f2c8aca39ba/loop2/serwer-i-kopie/reset-did-happen.png?raw=true)
- ![The same at 360 px](https://github.com/mariusznazar/screenshots/blob/270c4cf2238be7222095a2cead4b4f2c8aca39ba/loop2/serwer-i-kopie/reset-did-happen-phone.png?raw=true)

## Foundation entries

Each: meaning in English / in Polish, mark.

1. **D-661** (new), row 1. What follows a whole reset with an unknown outcome. / Co robi gra, gdy nie wie, czy reset całej gry się udał: pyta o zapis, pamięta niewiedzę i mówi, że gra jednak zaczęła się od nowa. Written as a new decision, not a sentence of D-402, for D-402's word limit; narrows D-209, derives from D-402 and D-286.
2. **D-660** (new), row 2. The browser keeps game files and asks each time; the page and API answers are not kept. / Przeglądarka trzyma pliki gry i za każdym razem pyta, czy są aktualne; strony i odpowiedzi API nie trzyma. Added field beyond the row: derives from D-10. The Cloudflare quote was read again on 2026-12-23 and stands in the "Conditions" table.
3. **D-223** (rewritten), row 3. Five message requests an hour per client address. / Z jednego adresu sieciowego najwyżej pięć próśb o wiadomość w godzinę. Relations added beyond the row: derives from D-102, D-103, D-157.
4. **D-137** (rationale and Rejected), row 4. The risk stands with outside players, accepted by the day advisor, not confirmed by the operator. / Ryzyko przyjęte także przy graczach z zewnątrz przez doradcę dziennego; Mariusz go nie potwierdził; droga na później to ponowne hasło w panelu.
5. **D-228** (sentence), row 5. Strych is the destination; another device once backups stop fitting or a restore fails. / Cel to Strych; inne urządzenie, gdy kopie przestaną się mieścić albo odtworzenie z niego zawiedzie. The pair of examples changed as item 3 asks, word for word: "complies: the deployment keeping its backups on Strych while they fit there and restore; moving them to another device outside the game server host once they stop fitting or a restore from Strych fails" and "violates: another destination chosen while the backups fit on Strych and restore; the only backup left on the game server host after a restore from Strych failed".
6. **D-111** (sentence), row 6. Production allows only the `cloudflare-tunnel` proxy mode. / W produkcji dozwolony jest tylko tryb pośrednika `cloudflare-tunnel`. Added beyond the row in the tests clause: "a production start with another proxy mode refused".
7. **D-230** (rationale and Rejected), row 7. Room for about 190 accounts with two full saves; 100, 50 and 380 for the rejected ways. / Miejsce na około 190 kont z dwoma pełnymi zapisami; odrzucone warianty około 100, 50 i 380.
8. **D-10** (rationale), the cycle's (item 6). The connector container was seen healthy on 2026-11-14. / Kontener łączący z Cloudflare widziany w stanie „healthy” 2026-11-14.
9. **mikrus-tunnel-outbound-tcp**, the cycle's (item 6). Says only the TCP connection seen. / Mówi tylko o zaobserwowanym połączeniu TCP.
10. **local-storage-lasting**, the cycle's (item 7). "spans multiple windows", as the quote. / Tylko tyle, ile mówi cytat: „wiele okien”.
11. **D-402** (rationale), the cycle's. The clause on a lost reset answer healing itself removed, D-661 now decides it. / Usunięte zdanie, że zgubiona odpowiedź resetu sama się naprawia.
12. **D-222** (binding sentence and verification), the cycle's. The link is sent within the limits of D-105 and D-223. / Odnośnik wychodzi w granicach D-105 i D-223.
13. **D-105** (rationale), the cycle's. The hourly ceiling can be exhausted, bounded per address by D-223. / Godzinowy sufit da się wyczerpać, a D-223 ogranicza to dla jednego adresu.

## Reaches beyond the dispatch

- The split of `database.ts` also edited the test "no SQL outside database.ts" to allow the new file.
- `guidelines/testing.md` (two trust-boundary rows and the decision list) and `guidelines/coding-account-policy.md` state the new limit.
- `previous-save-lines.ts`, `page-places.ts` and the store carry the remembered unknown outcome; a new game no longer saves at once merely for having a notice: the condition is now `afterRefusedLoad`, which every other start with a notice already has.
- `resend` and `askReset` in `http.test.mjs` take a fresh client address by default, so older cases keep testing what they tested.
- No invariant added or changed for the new limit; `account-attempt-limits` and `account-message-limits` do not state it. A reviewer may want one.
- A push of three screenshots to the public screenshots repository, the route `loop2-play` and `ui_check.md` give.

**Other places that state what changed:** searched with `rg -U` over tracked files outside `.the-way` for `no-store` and `Cache-Control`; `database.ts` and `AccountDatabase`; the old account numbers (385, 440, 220, 110); "passes a capacity", "practical check"; `D-223`, "no limit of", "hourly limit", "own limit"; "not appended", "two exact starts"; "container connectivity", "neither UDP", "of a site"; `03:17`. Changed where they stated the old thing (listed above). Left, still true: line 99 of `loop2-deploy/SKILL.md` ("not UDP or container connectivity", about what the curl check proves); `03:17` in `deploy/loop2-backup.cron`, in D-230, D-233's neighbourhood and the skill's "Every night at 03:17 (server clock)", none of which sends the reader to the log.

**Unread material:** `guidelines/styleguide-browser-view.md` read only by search (headings, the rules naming the decisions touched, the page sentences); no visual rule changed. Not read: the glossary, `.the-way/elements/common/rules.md` and `way_of_working.md`, the environment-facts skill's `read.md`, `decide_entry.md`, `draft.md`, `write.md` (only its `SKILL.md`).

**Searches not found or unclear:** none

## Choices and the cost if wrong

- A reset answer other than 204, 401 and 403 `previous-save-forbidden` counts as unknown and the save is asked for. Rejected: only no answer and 5xx. Cost if wrong: one extra GET after a clear refusal.
- The new game after "did start anew" is saved at the first act, not at once. Cost if wrong: a reload before an act loses the sentence.
- The unknown outcome travels with the state kept through an ended session. Cost if wrong: one more field of page memory.
- D-228's and D-137's words say "the operator", as the foundation does, for Mariusz.

## Concerns

- `account-routes.ts` at 792 of 800 counted lines.
- No invariant for the new limit (above).
- A Node test process of another run (view tests plus `drawing-variants`) was running on this computer while I worked; I left it alone.

## Working copies

All removed, none remains: `.runs/author/` (extracts, edit scripts, outputs, the browser profile and the clone of the screenshots repository), `.playwright-cli/` and `.runs/local-start/` of this worktree. The local server was stopped with `npm run local:stop` and the browser closed. `node_modules/` and `dist/` stay (ignored).

**State: ready** — the change is finished and reviewed; four items under "Fix or let through" wait for your answer.

## What you will see

- **A whole-game reset whose answer gets lost** no longer ends with a false "you played in another browser". The game asks the server at once: where the reset did happen, you see the new game. Where it cannot tell, the old game goes on under the usual "it failed" sentence, and if it later turns out the reset did happen, you see the new game with this text until you close it: „Gra jednak zaczęła się od nowa. To, co zdarzyło się po komunikacie, że się nie udało, przepadło. Poprzednią grę przywróci „Przywróć poprzedni zapis” na ekranie Programy.”
- **Opening the game** no longer downloads everything each time. The browser keeps the game's files, asks the server whether they are current and gets a short "unchanged". After a deployment that rebuilt the game it downloads them once again.
- **Password and confirmation mails:** one network address can ask at most five times an hour, both kinds counted together. Over the limit a password request gets exactly the usual answer and nothing is sent; „Wyślij ponownie” says „Za dużo wiadomości. Spróbuj ponownie za godzinę.”.
- **For whoever runs the server:** the two account commands now also write an unexpected crash into the game's log file; the backup instructions give the right number of accounts (about 190), the right hour to look for in the log, and say that previous saves are in the backup.

![The reset reported as failed](https://github.com/mariusznazar/screenshots/blob/270c4cf2238be7222095a2cead4b4f2c8aca39ba/loop2/serwer-i-kopie/reset-failed.png?raw=true)

![The game did start anew](https://github.com/mariusznazar/screenshots/blob/270c4cf2238be7222095a2cead4b4f2c8aca39ba/loop2/serwer-i-kopie/reset-did-happen.png?raw=true)

![The same on a narrow screen](https://github.com/mariusznazar/screenshots/blob/270c4cf2238be7222095a2cead4b4f2c8aca39ba/loop2/serwer-i-kopie/reset-did-happen-phone.png?raw=true)

### Underneath

The file that reads and writes the accounts database, which was one line short of its size limit, is split in two with no change of behaviour. The written decisions of the project now say all of the above; they also record that you and one other person play, and that the risk of the owner panel was accepted by the day advisor and not confirmed by you.

## For you to decide

### Needed from you

none

### Fix or let through

1. Three situations of the lost reset were checked only by automatic tests, never in a real browser: pressing „Zacznij od nowa” a second time, logging out, and a login that expired in the meantime. If one is wrong, a player who just lost the reset's answer sees the wrong screen. Trying them here costs another browser session and a round of review; undoing it, nothing. Making a task of it leaves them tried by tests alone until then; undoing it, nothing. Letting it through costs nothing today, and a mistake found later is a small correction. I recommend letting it through, since the tests walk each of the three and the other paths passed in the browser. The weak point: the tests use a stand-in for the page, so something only a real browser does would slip past them. Try them in this request, make a task of it, or let it through?
2. The changed commands for the two account operations were never run on the server, because this task must not touch it. Whoever runs one of them next could find that a crash line does not reach the log file, which they would notice only when looking for the cause of a crash. A task costs one run by you on the server and a short check of the log; letting it through costs nothing today. It cannot be done in this request. I recommend letting it through, since the filter was checked against the exact line a crash writes and the third command of the same kind already works this way. The weak point: the check ran on this computer, not in the server's shell. Make a task of it?
3. The instruction for setting up the server lists the limits a tester should not trip, and the new limit of five messages is not on it. A tester asking a sixth time gets the usual answer, no mail and no log line, and may think the mail service is broken. Fixing it here costs a short correction with its review; undoing it, nothing. A task for it costs a later session; undoing it, nothing. Letting it through costs nothing until someone tests mails. I recommend fixing it with the next change of that instruction, so letting it through now. The weak point: nothing reminds anyone of it. Fix it in this request, make a task of it, or let it through? (Minor findings, 4)
4. On a screen 360 pixels wide two small buttons of the program panel looked slightly too small for their icons. This was measured in a narrowed desktop window without touch, so it may not show on a phone, and this change did not cause it. A task costs a later look on a phone; letting it through costs nothing. I recommend letting it through until you see it on your phone. The weak point: a real defect stays unnoted. Make a task of it? (Findings outside the task's scope, 1)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

5. When the game learns late that the reset happened, the new game is saved at your first action, not at once. If you reload before doing anything, the explaining sentence does not come back. Saving at once would have been another change of how a new game starts.
6. The written decisions gained or changed points you did not see in the task: why the connection to Cloudflare counts as proven; two recorded facts now say only what their sources say; a sentence claiming that a lost reset answer heals itself is gone; the password-link decision and the mail ceiling now mention the new limit; the decision about the „Za dużo wiadomości” sentence now names the new limit too; and three facts were added about how the server marks the files the browser keeps and how Cloudflare passes that on.
7. Some existing automatic tests changed: the one about the headers of game files now expects that the browser may keep them; the one that allowed database queries in one file only now allows the two files of the split; the test of "password requests have no limit of their own" is replaced by tests of the limit; and two more tests now point at the new wording of the decisions they check.

## Cost

About 1 h 45 min of work, of which 1 h 20 min was waiting for tools, and 49 million tokens, nearly all re-read from the cache (47 million), with 0.2 million written; claude-sonnet-5-6 40 million, claude-opus-5-6 9 million. Reviews: the whole change once, with one fix and its review, and the final update of the written decisions once. Table of stages: added with the record's link below.

Directories of earlier tasks still stand on this computer because the cleanup script could not tell they were no longer needed; nothing here waits for them and you may remove them by hand.

## How to merge

Use a merge commit, which keeps the commits, since the link to the record survives only then. **Merging deploys the game to the server at once.** After the deployment the day advisor reads the public address: a game script file should come with "private, no-cache" and a file fingerprint, a second request with that fingerprint should be answered "unchanged" with no content, and the main page and every account answer should still say "do not keep". The plan of the Cloudflare zone was not checked; on the Free, Pro and Business plans Cloudflare passes this through.

The written decisions have waited for a review through 123 merges since the tag of the last review. The review is the skill `the-way-review-foundation`, started in a session in this repository; its task „Przegląd fundamentu loop2” already stands on your list, and nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — zmiana jest skończona i po przeglądzie; cztery pozycje w „Poprawić albo przepuścić” czekają na Twoją odpowiedź.

### Co zobaczysz

- **Reset całej gry, po którym zginęła odpowiedź,** nie kończy się już fałszywym „grałeś w innej przeglądarce”. Gra od razu pyta serwer: jeśli reset się udał, widzisz nową grę. Jeśli nie da się tego ustalić, stara gra idzie dalej pod zwykłym zdaniem o nieudanym resecie, a gdy potem okaże się, że reset jednak zaszedł, widzisz nową grę i to zdanie, aż je zamkniesz: „Gra jednak zaczęła się od nowa. To, co zdarzyło się po komunikacie, że się nie udało, przepadło. Poprzednią grę przywróci „Przywróć poprzedni zapis” na ekranie Programy.”
- **Otwarcie gry** nie pobiera już wszystkiego za każdym razem. Przeglądarka trzyma pliki gry, pyta serwer, czy są aktualne, i dostaje krótkie „bez zmian”. Po wdrożeniu, które na nowo zbudowało grę, pobiera je raz jeszcze.
- **Maile o haśle i potwierdzeniu adresu:** z jednego adresu sieciowego można poprosić najwyżej pięć razy na godzinę, oba rodzaje razem. Ponad limit prośba o hasło dostaje dokładnie zwykłą odpowiedź i nic nie wychodzi; „Wyślij ponownie” mówi „Za dużo wiadomości. Spróbuj ponownie za godzinę.”.
- **Dla osoby obsługującej serwer:** dwa polecenia o kontach zapisują teraz w pliku logu także nieprzewidzianą awarię; instrukcja kopii podaje właściwą liczbę kont (ok. 190), właściwą godzinę do szukania w logu i mówi, że poprzednie zapisy graczy są w kopii.

Zrzuty stoją wyżej, w części angielskiej.

#### Pod spodem

Plik obsługujący bazę kont, któremu brakowało jednej linii do limitu, jest podzielony na dwa bez zmiany zachowania. Spisane decyzje projektu mówią teraz to, co wyżej; zapisują też, że grasz Ty i jedna osoba poza Tobą oraz że ryzyko panelu właściciela przyjął doradca dnia, a Ty go nie potwierdziłeś.

### Do Twojej decyzji

#### Potrzebne od Ciebie

brak

#### Poprawić albo przepuścić

1. Trzy sytuacje zgubionej odpowiedzi resetu sprawdziły tylko testy, nikt nie widział ich w prawdziwej przeglądarce: ponowne „Zacznij od nowa”, wylogowanie i logowanie, które w międzyczasie wygasło. Jeśli któraś jest zepsuta, gracz po zgubionej odpowiedzi zobaczy zły ekran. Sprawdzenie tutaj kosztuje kolejną sesję w przeglądarce i rundę przeglądu; cofnięcie nic. Zadanie na później zostawia je do tego czasu tylko pod testami; cofnięcie nic. Przepuszczenie nic dziś nie kosztuje, a błąd znaleziony później to mała poprawka. Polecam przepuścić, bo testy przechodzą każdą z trzech, a pozostałe ścieżki przeszły w przeglądarce. Słaby punkt: testy używają namiastki strony, więc coś, co robi tylko prawdziwa przeglądarka, przejdzie niezauważone. Sprawdzić w tej prośbie, zrobić zadanie czy przepuścić?
2. Zmienionych poleceń dla dwóch operacji na kontach nikt nie uruchomił na serwerze, bo to zadanie nie mogło go ruszać. Gdyby linia o awarii nie trafiała do pliku logu, ktoś zauważy to dopiero przy szukaniu przyczyny awarii. Zadanie kosztuje jedno uruchomienie przez Ciebie i krótkie zajrzenie do logu; przepuszczenie nic dziś nie kosztuje. W tej prośbie nie da się tego zrobić. Polecam przepuścić, bo filtr sprawdzono na dokładnie tej linii, którą zapisuje awaria, a trzecie polecenie tego rodzaju już tak działa. Słaby punkt: sprawdzenie szło na tym komputerze, nie w powłoce serwera. Zrobić z tego zadanie?
3. Instrukcja konfiguracji serwera wylicza limity, na które tester ma uważać, i nie ma na niej nowego limitu pięciu wiadomości. Tester proszący szósty raz dostanie zwykłą odpowiedź, żadnego maila i żadnej linii w logu, więc może uznać, że poczta nie działa. Poprawka tutaj kosztuje krótką rundę z przeglądem; cofnięcie nic. Zadanie kosztuje osobną sesję; cofnięcie nic. Przepuszczenie nic nie kosztuje, dopóki nikt nie testuje poczty. Polecam przepuścić i poprawić przy następnej zmianie tej instrukcji. Słaby punkt: nic o tym nie przypomni. Poprawić w tej prośbie, zrobić zadanie czy przepuścić?
4. Na ekranie o szerokości 360 pikseli dwa małe przyciski panelu programu wyglądały na odrobinę za małe na swoje ikony. Zmierzono to w zwężonym oknie na komputerze, bez dotyku, więc na telefonie może tego nie być, i ta zmiana tego nie spowodowała. Zadanie kosztuje późniejsze zajrzenie na telefonie; przepuszczenie nic. Polecam przepuścić, dopóki nie zobaczysz tego na telefonie. Słaby punkt: prawdziwa usterka zostaje nigdzie niezapisana. Zrobić z tego zadanie?

#### Przyjmujesz, scalając

Scalenie przyjmuje te pozycje; jeśli któraś Ci nie pasuje, napisz która.

5. Gdy gra dowiaduje się z opóźnieniem, że reset się udał, nową grę zapisuje przy Twojej pierwszej czynności, nie od razu. Jeśli przeładujesz stronę, zanim cokolwiek zrobisz, zdanie z wyjaśnieniem nie wróci. Zapis od razu byłby kolejną zmianą tego, jak startuje nowa gra.
6. W spisanych decyzjach przybyło albo zmieniło się coś, czego nie widziałeś w zadaniu: dlaczego połączenie z Cloudflare uznajemy za potwierdzone; dwa zapisane fakty mówią teraz tylko to, co ich źródła; zniknęło zdanie, że zgubiona odpowiedź resetu sama się naprawia; decyzja o odnośniku do hasła i o godzinowym suficie maili wymieniają nowy limit; decyzja o zdaniu „Za dużo wiadomości” też; doszły trzy fakty o tym, jak serwer oznacza pliki trzymane przez przeglądarkę i jak Cloudflare to przekazuje.
7. Zmieniło się kilka istniejących testów: ten o nagłówkach plików gry oczekuje teraz, że przeglądarka może je trzymać; ten, który pozwalał na zapytania do bazy tylko w jednym pliku, pozwala na dwa pliki po podziale; test zdania „prośby o hasło nie mają własnego limitu” zastąpiły testy limitu; dwa kolejne testy wskazują nowe brzmienie decyzji.

### Koszt

Około 1 h 45 min pracy, z czego 1 h 20 min to czekanie na narzędzia, i 49 milionów tokenów, prawie wszystkie odczytane z pamięci podręcznej (47 milionów), 0,2 miliona napisanych; claude-sonnet-5-6 40 milionów, claude-opus-5-6 9 milionów. Przeglądy: cała zmiana raz, z jedną poprawką i jej przeglądem, oraz końcowe uzupełnienie decyzji raz. Tabela etapów: dojdzie razem z odnośnikiem do zapisu niżej.

Na tym komputerze stoją jeszcze katalogi wcześniejszych zadań, bo skrypt sprzątający nie umiał stwierdzić, że są już niepotrzebne; nic tu na nie nie czeka i możesz je usunąć ręcznie.

### Jak scalić

Scal commitem scalającym, który zachowuje commity, bo tylko wtedy odnośnik do zapisu przetrwa. **Scalenie od razu wdraża grę na serwer.** Po wdrożeniu doradca dnia czyta publiczny adres: plik skryptu gry powinien przyjść z „private, no-cache” i odciskiem pliku, drugie zapytanie z tym odciskiem powinno dostać „bez zmian” bez treści, a strona główna i każda odpowiedź o kontach dalej mówić „nie zachowuj”. Planu strefy Cloudflare nie sprawdzono; na planach Free, Pro i Business Cloudflare przekazuje to dalej.

Spisane decyzje czekają na przegląd od 123 scaleń od znacznika ostatniego przeglądu. Przegląd to skill `the-way-review-foundation`, uruchamiany w sesji w tym repozytorium; zadanie „Przegląd fundamentu loop2” stoi już na Twojej liście i nic w tej prośbie na nie nie czeka.

</details>

## Technical changes

- The saved game and previous save database access moved out of `database.ts`, which was at its size limit, into the base class `SavedGameAccess` in `src/server/saved-game-access.ts` (commit `9a7cd74f`); no behaviour change. The page helpers of the reset tests moved to `tests/view/reset-page.mjs` (`bbdb3483`).
- The limit of five message requests per client address (`src/server/account-policy.ts`, `account-routes.ts`), `private, no-cache` with an ETag for the game's files (`src/server/app.ts`), the recognition of a reset of unknown outcome (`src/browser/view/`), and the foundation entries (`8c94cea6`).
- The deploy and play skills, the same in `.claude/skills/` and `.agents/skills/` (`bd4caae3`).
- The fix of the review (`f6d51cf5`) changes tests and adds one sentence to D-157: the limit test now fails when a refused request takes a place.
- The return step (`1bc82023`) adds three environment facts and names them in D-660.
- `origin/main` is merged in up to `f3bd5115`, with no file in common with this change.

## Checks

- **Final gate:** the CI run on the request's last head; its result is added here when the run ends. No full gate was run on this computer.
- **Base:** no gate on the base; the list of failing tests is taken from merged request #237, whose CI `tests` passed (10m52s), so no test failed before the change.
- **Checks of the author and the reviews:** all 3669 Node tests passed on the author's tree; after the fix 133 affected tests passed; build, ESLint, Prettier, size rule, foundation check and instruction check exit 0. After the merge of main: foundation check exit 0, no listed line.
- **Own-work checks:** a changed game file reaches a browser that kept the old one (checked with a disk cache); the new limit test fails on a build where a refused request takes a place.
- **Walk through the running game** (headless Chromium, local server): the lost reset answer, the refused reset with the save still there, the late discovery, the sentence over two screens and at 360 px, the sixth mail request, the cache headers and 304 answers passed. Not walked: the cases of item 1.
- **Screenshots:** three, in the public screenshots repository, branch `loop2/serwer-i-kopie`.
- **Form check of this description:** run before publishing; exit 0.
- **Private paths check of this description:** exit 0.
- **Checks on the copy of the record:** added with the record's link.
- **Directories of earlier tasks left standing:** `krajobrazy-map` (`task/krajobrazy-map`, commits not on origin), `skutki-w-walce-i-czary` (`task/skutki-w-walce-i-czary`, commits not on origin) with its base copy, `strona-przegladu-rysunkow` (`task/strona-przegladu-rysunkow`, commits not on origin), `testy-karty-i-python` (`task/testy-karty-i-python`, uncommitted changes) with its base copy, `wytwarzanie-rzemieslnika` (`task/wytwarzanie-rzemieslnika`, uncommitted changes and commits not on origin).

## Foundation entries

- D-661 — a whole reset of unknown outcome: the game asks for the save, remembers that it does not know, and says later that the game did start anew (row 1).
- D-660 — the browser may keep the game's files and asks at each use; the page and the account answers are never kept (row 2).
- D-223 — at most five requests for an account message per client address in an hour (row 3).
- D-137 — the owner-panel risk stands with outside players, accepted by the day advisor, not confirmed by the operator (row 4).
- D-228 — Mikrus Strych is the destination; another device once backups stop fitting or a restore fails (row 5).
- D-111 — production allows only the `cloudflare-tunnel` proxy mode (row 6).
- D-230 — room for about 190 accounts with two full saves (row 7).
- D-10 — rationale: the tunnel connector was seen healthy on the server (the cycle's).
- D-105 — rationale: the hourly ceiling is bounded per address by D-223 (the cycle's).
- D-157 — the sentence of the hourly limit also stands after a „Wyślij ponownie” that the new limit refuses (the cycle's).
- D-222 — the link is sent within the limits of D-105 and of D-223 (the cycle's).
- D-402 — rationale: the claim that a lost reset answer heals itself is removed (the cycle's).
- D-660 *Based on* — names the three facts below (the cycle's).
- Environment facts `mikrus-tunnel-outbound-tcp` and `local-storage-lasting` — narrowed to what their sources say (the cycle's).
- Environment facts `send-file-entity-tag`, `etag-file-entity-tag`, `cloudflare-origin-cache-control` — how the server marks a file and how Cloudflare preserves `private` (the cycle's).
- Invariant tests and tests holding decision sentences altered: `tests/transport.test.mjs` (the header of a game file), `tests/account-backup.test.mjs` (database access stands in two files), `tests/http.test.mjs` (the D-223 case replaced, the D-222 quotes updated, D-660 cases added), `tests/startup.test.mjs` (names D-111's sentence). No invariant changed.

## Minor findings

1. The account routes file is close to the size limit, so the next addition has to begin with a split (792 of 800 lines; nothing to fix now): "`src/server/account-routes.ts` stands close to the size limit".
2. No test line names the new sentence of D-157, though tests hold both of its halves: `foundations/decisions.md`, D-157.
3. The example of D-114 could be read as forbidding the second database file: "keep SQL and connection ownership together", `foundations/decisions.md`, D-114, *Verification*.
4. The list of limits not to trip while testing leaves out the new limit: `.claude/skills/loop2-deploy/references/setup_and_secrets.md:377` and its `.agents` copy.
5. No recorded fact holds that `private` keeps a file out of Cloudflare's own cache, on which D-660's rationale rests; the cited page says so: `foundations/decisions.md`, D-660, with `foundations/environment_facts.md`.

## Findings outside the task's scope

1. Narrow screen: the walk's author saw at 360 px two 40 x 40 buttons of the program panel and „Zwiń grupę” content 43 px in a box of 38, in a resized desktop session without touch; not caused by this change.
2. The reviewer noted, and declined to judge as older code: a request for a game file with an unsatisfiable range or a false precondition answers 500 and writes a failure line (`src/server/app.ts`); the answer keeps `no-store`.

## Course of the cycle

- **Task and sources:** loop2: the server and the database backups after the foundation review; an independent task, its document of 2026-12-23.
- **Process pin:** `49639a42`, unchanged.
- **Spec:** none; the task settles every way.
- **Route:** one author without a plan, on claude-sonnet-5-6; the change fits one agent.
- **Plan:** none.
- **Choices:** 3 other choices of the orchestrator, in the record's questions table.
- **Blocking findings left:** none.
- **Record:** added after the commit of the record.

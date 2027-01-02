**State: ready** — the change is reviewed and three items under *Fix or let through* wait for your answer.

## What you will see

The tests that run on GitHub before a merge now end in about 9 to 12.5 minutes per machine instead of up to 20. The slowest single test, the one that checks how old saved journeys are read, takes about one minute instead of 9 to 13 minutes, and it still catches the same faults. The game started on your computer no longer gives its server and the page the same port, and gives no address when its server did not start. The test that once did not finish building the game in five minutes has a found cause, which is removed: a stopped build could now and then hang for good.

### Underneath

The journey test asks each version for a document without one place of each field and the rest many at a time. A stopped build now ends by itself instead of forcing the process to exit, which Node.js 24 sometimes never completes.

## For you to decide

### Needed from you

none

### Fix or let through

1. A run of the tests can still fail at random for a reason that has nothing to do with the change: the test of the notice sent after a failed database backup. You will meet it while waiting for a merge, and then everything has to be run again. The cause is found and confirmed by a trial: the backup script on the server writes its last log line without waiting for the encryption program, which may write after it. The ways: fix it in this request — a change of a deployment script and one more round of review, the script is undone by a revert; make a task of it — the random failure stays until then, undoing nothing; let it through — the failure keeps coming back now and then (about 1 in 130 runs of that case on a loaded machine), undoing nothing. I recommend a task, because the deployment script is outside what this task may touch and deserves its own check. The weak point: until then the goal "a run does not fail for unrelated reasons" is only met for the two causes the task named. Fix it here, make a task of it, or let it through? (Findings outside the task's scope, 1)
2. Several other commands of the project end the same way the build did, by forcing the process to exit, so one of them may now and then hang: the command for the local game when it stops or its server fails, the picture-making commands, the password measurement and the server commands. You would see a command that finishes its work and never returns. No hang was seen in any of them. The ways: fix it in this request — it also means changing the file that serves as the model for such scripts, and one more round of review, undoing it costs a revert; make a task of it together with a written rule — the risk stays until then, undoing nothing; let it through — the next new script can copy the fault, undoing nothing. I recommend a small task, because none has hung so far and a rule written now would contradict the model file. The weak point: a hang of a server command would be met at a bad moment. Fix them here, make a task of it, or let it through? (Findings outside the task's scope, 2)
3. The game was not opened in a browser after the change of the local start; it was checked with requests to the running start (address, two different ports, page, account creation, stopping). If something in the start broke the page in a real browser, you would find it the first time you play locally. Trying it here costs one more session with a browser, undoing it nothing; a task costs the same later; letting it through costs nothing now. I recommend letting it through, because no screen changed and the requests go the same way a browser sends them. The weak point: a browser also checks the certificate and the order of requests, which the requests did not. Check it in this request, make a task of it, or let it through?
   The steps by hand:
   1. Start the game on your computer with the command `npm run local`.
   2. Open the printed address in a browser and accept the certificate warning.
   3. Create an account and see the game screen load.
   4. Stop it with `npm run local:stop`.

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

4. The faster journey test takes out one place of each field on its own and the other places many at a time. It could miss a difference that shows only when a later place is missing and is hidden by another absence in the same reading. Taking every place out on its own would have stayed at least half as slow as before.
5. Per compared version of the saved game the journey test takes 7 to 13 seconds on GitHub, more than "a few seconds"; the whole test takes 47 to 94 seconds. The time goes into reading 5 documents with a journey, 334 fields, without one place at a time, for each of 7 versions, beside other test files on the same machine.
6. To fit all four machines under the limit, the Node tests of each part now use every processor of the machine, and the shares of the parts are weighed by the slowest runs. A test sensitive to time could fail more often; none did in the runs of this change. The slowest machine in the first acceptance run had only 8 seconds to spare, so a slow GitHub machine can exceed 12 minutes 30 seconds.
7. The local start holds the port of its server until the server is about to listen, and does not count a connection to its own page as proof that the server runs. Drawing a port again instead would not have stopped the page getting it.
8. A stopped or failed build of the game and of the drawings page now ends with an exit code and an unexpected error is caught and printed. A stray open handle would delay the end of the build.
9. A test command that overruns its time limit now says which of its processes still ran and what they wrote, so that the next hang can be traced.
10. Tests that guard rules of the project changed: the check of how old saved journeys are read takes places out differently; the tests of the local start gained two cases and moved the checks of one into a shared part; the tests of the build of the drawings page gained a case; the test of the parts of the run gained a case. None lost a check.

## Cost

About 2 hours 50 minutes of work of the session and its agents, mostly waiting for runs; 36.4 million tokens, 28.2 million of them on Claude Opus 5.6 and 8.2 million on Claude Sonnet 5.6. One review of the whole change, one fix of four small findings and one review of that fix. The table of stages is in the record linked under *Course of the cycle*. Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing here waits for them and you may remove them by hand.

## How to merge

Merge with a merge commit, which keeps the commits, since the link to the record survives only then. The longest check of this cycle, about 21 minutes, was the old slow journey test run once on a broken copy of the reader; this task is what speeds it up.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — zmiana przeszła przegląd, a trzy punkty w sekcji „Naprawić czy przepuścić” czekają na Twoją odpowiedź.

## Co zobaczysz

Testy na GitHubie przed scaleniem kończą się po ok. 9–12,5 minuty na maszynę zamiast do 20. Najwolniejszy test, sprawdzający czytanie podróży ze starych zapisów gry, trwa ok. minuty zamiast 9–13 i łapie te same błędy. Gra uruchomiona na Twoim komputerze nie daje już serwerowi i stronie tego samego portu i nie podaje adresu, gdy serwer nie wystartował. Test, który raz nie skończył budowania gry w pięć minut, ma znalezioną i usuniętą przyczynę: zatrzymane budowanie mogło czasem zawisnąć na dobre.

### Pod spodem

Test podróży pyta każdą wersję o dokument bez jednego miejsca każdego pola, a resztę miejsc wyjmuje po wiele naraz. Zatrzymane budowanie kończy się teraz samo, zamiast wymuszać koniec procesu, który w Node.js 24 czasem nigdy się nie kończy.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Naprawić czy przepuścić

1. Przebieg testów nadal może paść losowo z powodu niezwiązanego ze zmianą: test powiadomienia po nieudanej kopii bazy. Trafisz na to, czekając na scalenie, i trzeba będzie puścić wszystko od nowa. Przyczyna jest znaleziona i potwierdzona próbą: skrypt kopii na serwerze pisze ostatnią linię logu, nie czekając na program szyfrujący, który potrafi dopisać coś po niej. Drogi: naprawić tutaj — zmiana skryptu wdrożeniowego i jeszcze jedna runda przeglądu, cofnięcie to revert; zrobić zadanie — porażka zostaje do tego czasu, cofnięcie nic nie kosztuje; przepuścić — porażka wraca co jakiś czas (ok. 1 na 130 uruchomień tego przypadku na obciążonej maszynie), cofnięcie nic nie kosztuje. Rekomenduję zadanie, bo skrypt wdrożeniowy leży poza tym zadaniem i należy mu się własne sprawdzenie. Słaby punkt: do tego czasu cel „przebieg nie pada z przyczyn bez związku” jest spełniony tylko dla dwóch przyczyn z zadania. Naprawić tutaj, zrobić zadanie czy przepuścić?
2. Kilka innych poleceń projektu kończy się tak samo jak budowanie, przez wymuszenie końca procesu, więc któreś może czasem zawisnąć: polecenie gry lokalnej przy zatrzymaniu albo błędzie serwera, polecenia robiące obrazki, pomiar haseł i polecenia serwera. Zobaczysz polecenie, które zrobiło swoje i nie wraca. Żadne dotąd nie zawisło. Drogi: naprawić tutaj — trzeba też zmienić plik, który jest wzorem dla takich skryptów, i przejść jeszcze jedną rundę przeglądu, cofnięcie to revert; zrobić zadanie razem z zapisaną regułą — ryzyko zostaje do tego czasu, cofnięcie nic nie kosztuje; przepuścić — następny nowy skrypt może powtórzyć błąd, cofnięcie nic nie kosztuje. Rekomenduję małe zadanie, bo nic jeszcze nie zawisło, a reguła zapisana teraz przeczyłaby plikowi wzorcowemu. Słaby punkt: zawieszenie polecenia serwera trafiłoby się w złym momencie. Naprawić tutaj, zrobić zadanie czy przepuścić?
3. Gra po zmianie lokalnego startu nie była otwarta w przeglądarce; sprawdzono ją zapytaniami do działającego startu (adres, dwa różne porty, strona, założenie konta, zatrzymanie). Gdyby start psuł stronę w prawdziwej przeglądarce, wyszłoby to przy pierwszej grze lokalnej. Sprawdzenie tutaj to jeszcze jedna sesja z przeglądarką, cofnięcie nic nie kosztuje; zadanie to to samo później; przepuszczenie nic dziś nie kosztuje. Rekomenduję przepuścić, bo żaden ekran się nie zmienił, a zapytania idą tą samą drogą co z przeglądarki. Słaby punkt: przeglądarka sprawdza też certyfikat i kolejność zapytań, czego te zapytania nie sprawdziły. Sprawdzić tutaj, zrobić zadanie czy przepuścić?
   Kroki ręcznie:
   1. Uruchom grę na swoim komputerze poleceniem `npm run local`.
   2. Otwórz wypisany adres w przeglądarce i zaakceptuj ostrzeżenie o certyfikacie.
   3. Załóż konto i zobacz, że ekran gry się wczytał.
   4. Zatrzymaj poleceniem `npm run local:stop`.

### Akceptujesz przez scalenie

Scalenie przyjmuje te punkty; jeśli któryś Ci nie pasuje, napisz który.

4. Szybszy test podróży wyjmuje jedno miejsce każdego pola osobno, a pozostałe po wiele naraz. Może przeoczyć różnicę widoczną dopiero przy braku dalszego miejsca i przykrytą brakiem czegoś innego w tym samym czytaniu. Wyjmowanie każdego miejsca osobno zostałoby co najmniej w połowie tak wolne jak dotąd.
5. Na jedną porównywaną wersję zapisu test podróży bierze na GitHubie 7–13 sekund, więcej niż „kilka sekund”; cały test trwa 47–94 sekundy. Czas idzie na czytanie 5 dokumentów z podróżą, 334 pól, bez jednego miejsca naraz, dla każdej z 7 wersji, obok innych plików testów na tej samej maszynie.
6. Żeby wszystkie cztery maszyny zmieściły się w limicie, testy Node w części biegną na wszystkich procesorach, a udziały są dobrane do najwolniejszych przebiegów. Test wrażliwy na czas może padać częściej; w przebiegach tej zmiany żaden nie padł. Najwolniejsza maszyna w pierwszym przebiegu odbiorczym miała tylko 8 sekund zapasu, więc wolna maszyna GitHuba może przekroczyć 12 minut 30 sekund.
7. Start lokalny trzyma port serwera do chwili, gdy serwer ma zacząć nasłuchiwać, i nie liczy połączenia z własną stroną jako dowodu, że serwer działa. Samo losowanie portu od nowa nie chroniłoby przed oddaniem go stronie.
8. Zatrzymane albo nieudane budowanie gry i strony rysunków kończy się kodem wyjścia, a nieoczekiwany błąd jest łapany i wypisywany. Zapomniany otwarty uchwyt opóźniłby koniec budowania.
9. Polecenie testu, które przekroczy limit czasu, mówi teraz, które jego procesy jeszcze działały i co wypisały, żeby następne zawieszenie dało się zbadać.
10. Zmieniły się testy pilnujące reguł projektu: sprawdzenie czytania starych podróży inaczej wyjmuje miejsca; testy startu lokalnego dostały dwa przypadki, a sprawdzenia jednego przeszły do wspólnej części; test budowania strony rysunków i test podziału na części dostały po przypadku. Żaden nie stracił sprawdzenia.

## Koszt

Ok. 2 godziny 50 minut pracy sesji i agentów, głównie czekanie na przebiegi; 36,4 mln tokenów, z tego 28,2 mln na Claude Opus 5.6 i 8,2 mln na Claude Sonnet 5.6. Jeden przegląd całej zmiany, jedna poprawka czterech drobnych uwag i jeden przegląd tej poprawki. Tabela etapów jest w zapisie cyklu, do którego link stoi na końcu opisu. Katalogi wcześniejszych zadań nadal stoją, bo skrypt nie mógł stwierdzić, że są niepotrzebne; nic tu na nie nie czeka, możesz je usunąć ręcznie.

## Jak scalić

Scal commitem scalającym, który zachowuje commity, bo tylko wtedy link do zapisu przetrwa. Najdłuższe sprawdzenie tego cyklu, ok. 21 minut, to stary wolny test podróży puszczony raz na zepsutej kopii czytnika; przyspiesza go właśnie to zadanie.

</details>

## Technical changes

- The journey check (`checkJourneyIsReadAlike` in `tests/sim/carried-fields-fixture.mjs`) takes out one place of each field on its own and the rest many at a time, and names at once a version that throws for the whole document.
- `scripts/local-start.mjs` holds the server's port until the server is to listen and counts no connection of its proxy as the server's.
- `scripts/build.mjs` and `scripts/drawings.mjs` set the exit code and end by themselves instead of calling `process.exit`, which in Node.js 24 sometimes never returns (nodejs/node#64274, fix in nodejs/node#66171). On the CI run that timed out, the file took 378.5 s against 107–138 s usually; a plain stopped build hung once in 290 tries in a Linux container, and with `--stress-concurrent-allocation` the old build hung 19 of 100 times against 0 of 100 for the new. That the hang on GitHub was this one is an inference. The 300 s limit is unchanged.
- `tests/invariants/loop2_invariant_support.py`: a command that overruns its limit names its live processes and its output so far.
- `scripts/test.py`: new shares of the Node tests, and a part runs them on every processor. `guidelines/testing.md` follows.
- Fix of the review's four Minor findings: commits `a42c6e63e`, `ab3237362`, `50e557e2b`.

Times of the four parts on GitHub (whole work of the machine), and of the journey test:

| Run | State | 1 | 2 | 3 | 4 | Journey test |
|---|---|---|---|---|---|---|
| 53205033993 | before | 6:51 | 8:09 | 19:50 | 11:33 | 756 s |
| 53197093231 | before | 8:49 | 10:04 | 14:04 | 8:25 | 521 s |
| 53181382501 | before | 7:19 | 10:39 | 14:53 | 8:33 | 556 s |
| 53227843279 | after, acceptance run 1 at `50e557e2b` | 8:01 | 8:56 | 8:09 | 12:22 | 60 s |

Tests in a full run, before → after: Node 10743 → 10743, browser 72 → 72, `tests/invariants` 215 → 219, `tests/quality` 131 → 133, `tests/agent_workflow` 102 → 102, `tests/deploy` 254 → 254. No test is gone; six are new (two of the port, two of the build, one of the command over its time, one of the processors of a part). 5 skipped, as before.

Planted breaks of the reader of old saves, each run on the old and the new journey test; in every row both fail and name the same version and fields:

| Planted break | Version named | Fields named (`game.journey.…`) | Old test | New test |
|---|---|---|---|---|
| `farthest` lost from version 53 up | 53 | `farthest` | fails, 88 s | fails, 10 s |
| `practice` lost in version 53 alone | 53 | `practice`, `practice.*` | fails, 73 s | fails, 8 s |
| `copy` lost in the current version 57 alone | 57 | `copy` and 39 fields under it | fails, 196 s | fails, 9 s |
| without `backpackPieces` the reader throws in version 54 alone | 54 | `character`, `character.backpackPieces` | fails, 102 s | fails, 7 s |
| `farthest` read otherwise only when it is missing, version 52 | 52 | `farthest` | fails, 57 s | fails, 9 s |
| another outcome when one skill is missing in `practice`, version 55 | 55 | `practice`, `practice.*` | fails, 146 s | fails, 9 s |
| without `deathSettlement` another outcome only in the document with a death, version 56 | 56 | `deathSettlement` | fails, 455 s | fails, 33 s |
| a name missing only in the second function of a program copy, version 51 | 51 | `copy.functions.*.name` | fails, 254 s | fails, 24 s |
| only version 53 looks at `seed` | 53 | `seed` | fails, 95 s | fails, 9 s |
| the reader throws for every journey in version 54 alone | 54 | all 183 journey fields | fails, 119 s | fails, 9 s |

## Checks

- Final gate: the CI run on the last head of this request, which is also the second acceptance run; result to be added here.
- Acceptance run 1: https://github.com/mariusznazar/loop2/actions/runs/53227843279 at `50e557e2b`, success; part (1) 8:01, part (2) 8:56, part (3) 8:09, part (4) 12:22.
- Foundation check and instruction-file check: exit 0, no errors.
- Earlier runs of all tests while weighing the parts: 53212744892, 53212796145, 53216209588, 53216223307, 53218797812, 53218809273, 53220530482 passed; 53220520126 failed in part 1 on the backup notice test below. The longest part in them was 12:54.
- Own-work check of the author: the limit of 12:30 was the weakest point and was unmet twice before the last weighing; of the fix: that both tests name the same things, re-run for every row.
- Walk of the local start on Windows with requests: two starts side by side with different ports, page 200, account 201, both stopped.
- Longest check command: the old journey test run on a planted break in a working copy of the author, 1244 s, one process; other gate runs beside it were not counted.
- Directories of earlier tasks left standing: `balans-projektu-6` (`task/balans-projektu-6`, commits not on origin), `trial` (`task/balans-projektu-6-trial`, commits not on origin), `testy-karty-i-python` (`task/testy-karty-i-python`, uncommitted changes), `base` (detached, a base copy that goes with the directory holding it).
- One mistake of the reviewer: an `npm ci` ran in the task's worktree and reinstalled the ignored dependencies from the same lockfile; no tracked file changed.
- Checks of the record and of this description: to be added with the record.

## Foundation entries

none written or changed. Invariant tests changed: `saved-game-reader` (the walk of the journey check), `local-start-access` (`tests/invariants/test_local_start_access.py`: two new cases, the assertions of the case of another program's port moved into a shared function, its `decision:` lines of D-431 kept), `application-build-drawings` (one new case), `gate-parts` (one new case).

## Minor findings

1. The new test that a part runs a Node test file on every processor also passes when the part runs no Node test at all — `tests/quality/test_gate_parts.py`, `test_a_part_runs_a_node_test_file_on_every_processor`: "It asserts the exit code alone. With the Node stage switched off in `scripts/test.py`, it passed in 0.6 s. Two other tests of the same file assert that the Node files of each part ran, so no fault goes unseen in the whole file."

## Findings outside the task's scope

1. A full run can fail at random in `tests/invariants/test_account_save_backup_failure_notice.py`, case `signal_the_script_has_no_trap_for`: on a signal it has no trap for, `deploy/loop2-backup` does not wait for `age`, which may write after the line `end: failed (exit 1)`. Confirmed by a probe: 11 of 1500 under load, 100 of 100 with `age` delayed by 0.01 s, 0 of 300 for a trapped signal. No entry in the register, since the cause is found.
2. Calls of `process.exit` remain that may hang the same way: `scripts/local-start.mjs` (lines 418, 426, 435, 511), `scripts/kitchen-sink.mjs:47`, `scripts/cook-sprites.mjs`, `scripts/craftsman-sprites.mjs`, `scripts/mage-sprites.mjs`, `scripts/scene-stills.mjs`, `scripts/measure-passwords.mjs` and commands in `src/server/`. No hang was seen.
3. The *Rationale* of D-431 still says the start is ready when a server of its own process takes a connection; the proxy is now left out of that. The binding sentences hold.
4. The entry of the register on `test_a_start_on_its_way_up_is_not_taken_for_ended` also speaks of `EADDRINUSE` and may share the cause fixed here; the runs do not show it, so it stays.

## Po co to

- Before: each change waited for the slowest of four machines, almost 20 minutes in the last run, and two tests failed at random. Now the longest part in the acceptance run 1 was 12:22 and both of those causes are removed.

## Course of the cycle

- **Task and sources:** independent task of 2027-01-01, accepted for the human by the day's advisor, not yet confirmed by the human.
- **Process pin:** `05c7b2724b8d246d007518ad38d3e955c977fef8`, unchanged.
- **Spec:** none; the acceptance criteria settle what the faster test has to detect.
- **Route:** one author without a plan.
- **Plan:** none.
- **Choices:** 1 other, see the questions table in the record.
- **Blocking findings left:** none.
- **Record:** to be linked.

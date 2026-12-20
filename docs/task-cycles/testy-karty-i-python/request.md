**State: ready** — corrected for your remarks; nothing below waits for your answer.

## What you will see

Nothing changes in the game: no screen, no sentence and no behaviour of the server is different for a player or for the operator. The change is in how the tests and the code around them are kept.

- The two copies of the tests of the login card are gone: ten tests that tested the card through the whole page and again on its own now exist once, on the card. A check that only the page copy held moved into the card test first.
- The one huge file of tests of the account screen (127 tests, 7000 lines) is split into nine files named after what they test, with the page set-up written once in a shared helper. No test was lost (127 before, 127 after).
- 23 tests that used to be Python programs writing a small Node program are now ordinary Node tests of the same things, so the mutation testing tool can see them. One Python test stays on purpose.
- The three operator commands of the server share one module instead of three copies of one program; the sentences they print and the exit codes they end with are the same as before (checked on 220 crafted inputs against the old commands). The account routes share one session check and one empty-body check (275 crafted requests answered the same as before).
- Small cleanups from the audit of the code: one place for the end-of-run test, one guard for safe integers, one object of options for starting a map run, a few comments corrected, and the rules for where a step of the tutorial stands were written down in the styleguide.
- Your computer's local run of the tests got shorter: the full run takes 19 minutes instead of 26 (details under *Cost*). The cause of the slowness on your computer was found in the repository itself, not in the computer's settings.

### Underneath

The test files are re-organised and the Python tests of the built game moved to Node; one helper that kills the processes left by a test no longer asks Windows for them after every command, which was most of the difference to the cloud run.

## For you to decide

### Needed from you

none

### Fix or let through

none

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

1. This correction answered your remarks on the request, and the cycle judged that the task did not require what the remarks changed (it only fixed comments and measured two tests the task did not ask about).
2. The mutation testing tool was not run over the moved tests and the changed simulation files; as you said, it goes into the queued task that splits the two large simulation files (the first thing it does is run the tool over them and the moved tests, and it strengthens a test that lets a mutant through); this request makes no task and runs nothing for it.
3. The two measurements you asked for show that the change made neither worse: the saved-game state test, run alone, peaks at 191 to 192 MiB on the base and on the finished tree (3 runs each, 77 of 77 tests pass in each), so the reading of about 2 GiB in the full stage is not repeated by the file alone and cannot be tied to this change; the container test took 15.4 s on the base and 103.9 s on the finished tree in the first run of each, and 7.9 s and 5.8 s in the second, so the slow reading was a first run on a cold image cache. Nothing was fixed for either.
4. The inexact comments, the test name and the comment of the routes test were corrected (details under *Minor findings* and *Technical changes*); three small things stay as they were and are listed.
5. The full local run of 19 minutes is let through, as you said; no task is made.
6. The rule about the tutorial step was written as a new decision recovered from the code: where the frame of a step stands (under its element, above it or beside it, 12 px from the element, 8 px from the window's edge, never over the zones kept clear, stuck to the bottom on a phone) and how the page scrolls to bring both into the window. The reason for the 12 px and the 8 px is not written anywhere in the repository (the code points to a design mockup outside it), so the decision records the reason as unknown. Tests now hold each of its six sentences.
7. The decision on the memory limit of the tests on the browser imitation no longer speaks of "forty files": there were 111 such files on the base and 121 now, and the limit that kills a file's process at 2 GiB is what holds the memory, not a count. The reworded examples of it stand under *Foundation entries*; the largest real file fell from 1279 to 644 MiB with the split.
8. The decision on where tests stand now says that a test of the built game is a Node test and that Python stays for tests of files, configuration, git, processes and containers and for the one test of isolation.
9. A new rule of the coding guidelines: a new operator command takes the shared module for argument reading, exit codes and the database file check. It cites the three decisions on the operator commands where the guidelines' template would write "none"; I cited them since they bind the same sentences and exit codes.
10. I used the same model as mine for the slices the plan marked as cheaper, since no cheaper model seemed fit for moving 150 000-token files; the reviews and the checks judged the work, and nothing went wrong that a cheaper model would have prevented or caused.
11. The test of repeatability now runs the second simulation in a separate Node process (as the Python test did), without writing a program to a file.
12. 23 tests of invariants changed their language, from Python to Node, with the same cases and the same markers of the invariants they hold; one control of the icons credits test ("a document stood while the section rendered") was dropped because the new file always has a document.

## Cost

Working time of this cycle with the correction: 5 h 20 min (3 h 3 min without waiting for tools), 31 slices of code and tests, 4 foundation entries, 8 reviews and 3 rounds of fixes plus one correction; 292 million tokens in all, of which 164 million on the model of the orchestrator's size and 128 million on the stronger one (full table of stages in the record). Review rounds: slice 25 and the correction passed; slice 26, the whole change and the return step each failed once and passed after one fix.

Time of the full local run on this computer, before and after (each on this computer, nothing else running): before 1542 s (26 min), after 1156 s (19 min); the invariant tests alone 1219 s before, 602 s after in the full run (824 s before the last fix of the cause); the Node test stage 191 s and 5420 tests before, 205 s and 5517 tests after.

## How to merge

Merge it with a merge commit, not a squash, since the link to the record of the cycle works only while its commits stay. The foundation of this repository has waited for a review through 112 merges since the last one (the threshold is 60); the review is the skill that reviews the foundation, started in a session of this repository, and it already stands in your backlog as "Przegląd fundamentu loop2". Nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — poprawione według Twoich uwag; nic poniżej nie czeka na Twoją odpowiedź.

## Co zobaczysz

W grze nic się nie zmienia: ekran, napisy i zachowanie serwera są takie same dla gracza i dla operatora. Zmiana dotyczy tego, jak są ułożone testy i kod wokół nich.

- Zdublowane testy karty logowania zniknęły: dziesięć testów, które sprawdzały kartę przez całą stronę i jeszcze raz osobno, jest teraz raz, na karcie. Sprawdzenie, które miała tylko kopia strony, przeniosłem najpierw do testu karty.
- Jeden ogromny plik testów ekranu konta (127 testów, 7000 linii) jest podzielony na dziewięć plików nazwanych tym, co testują, a przygotowanie strony stoi raz we wspólnym module. Żaden test nie zginął (127 przed, 127 po).
- 23 testy, które były programami w Pythonie piszącymi mały program Node, są teraz zwykłymi testami Node tych samych rzeczy, więc narzędzie do testów mutacyjnych je widzi. Jeden test w Pythonie zostaje celowo.
- Trzy polecenia operatora serwera mają wspólny moduł zamiast trzech kopii jednego programu; zdania, które piszą, i kody wyjścia są takie same jak przedtem (sprawdzone na 220 spreparowanych wejściach względem starych poleceń). Trasy konta mają jedno sprawdzenie sesji i jedno sprawdzenie pustej treści (275 spreparowanych żądań dało te same odpowiedzi).
- Drobne porządki z audytu: jedno miejsce testu końca wyprawy, jeden strażnik bezpiecznej liczby całkowitej, jeden obiekt opcji do startu przebiegu wyprawy, kilka poprawionych komentarzy, a reguły miejsca kroku samouczka zapisane w przewodniku stylu.
- Lokalny przebieg testów na Twoim komputerze jest krótszy: pełny przebieg trwa 19 minut zamiast 26 (szczegóły w *Koszcie*). Przyczyna wolnego przebiegu na Twoim komputerze leżała w samym repozytorium, nie w ustawieniach komputera.

### Pod spodem

Pliki testów są przestawione, a testy Pythona na zbudowanej grze przeniesione do Node; jedna funkcja pomocnicza, która zabija procesy zostawione przez test, nie pyta już Windowsa o nie po każdym poleceniu, co było większością różnicy względem uruchomienia w chmurze.

## Do rozstrzygnięcia

### Potrzebne od Ciebie

brak

### Popraw albo przepuść

brak

### Akceptujesz przez scalenie

Scalenie przyjmuje te punkty; jeśli któryś Ci nie odpowiada, powiedz który.

1. Ta poprawka odpowiedziała na Twoje uwagi do requestu, a cykl uznał, że zadanie nie wymagało tego, co uwagi zmieniły (poprawiła tylko komentarze i zmierzyła dwa testy, o które zadanie nie prosiło).
2. Narzędzie do testów mutacyjnych nie przebiegło po przeniesionych testach ani po zmienionych plikach symulacji; jak napisałeś, trafia do zadania w kolejce, które dzieli dwa duże pliki symulacji (pierwsze, co robi, to uruchomienie narzędzia po nich i po przeniesionych testach, a test, który przepuszcza mutanta, wzmacnia); ten request nie robi z tego zadania i niczego dla niego nie uruchamia.
3. Dwa pomiary, o które prosiłeś, pokazują, że zmiana żadnego nie pogorszyła: test stanu zapisanej gry uruchomiony sam ma szczyt 191 do 192 MiB na bazie i na końcowym drzewie (po 3 przebiegi, w każdym 77 z 77 testów przechodzi), więc odczyt około 2 GiB w pełnym etapie nie powtarza się dla samego pliku i nie da się go przypisać tej zmianie; test kontenerów trwał 15,4 s na bazie i 103,9 s na końcowym drzewie w pierwszym przebiegu każdego, a 7,9 s i 5,8 s w drugim, więc wolny odczyt to pierwszy bieg na zimnym cache'u obrazu. Żadnego z nich nie naprawiałem.
4. Nieścisłe komentarze, nazwa testu i komentarz testu tras zostały poprawione (szczegóły w *Minor findings* i *Technical changes*); trzy drobiazgi zostają jak były i są wypisane.
5. Pełny lokalny przebieg 19 minut zostaje przepuszczony, jak napisałeś; zadania nie robię.
6. Regułę o kroku samouczka zapisałem jako nową decyzję odtworzoną z kodu: gdzie stoi ramka kroku (pod elementem, nad nim lub obok, 12 px od elementu, 8 px od krawędzi okna, nigdy nad strefami, które mają zostać wolne, przyklejona do dołu na telefonie) i jak strona przewija, żeby zmieścić oba. Powodu 12 px i 8 px nie ma nigdzie w repozytorium (kod wskazuje makietę spoza niego), więc decyzja zapisuje powód jako nieznany. Testy trzymają teraz każde z jej sześciu zdań.
7. Decyzja o limicie pamięci testów na imitacji przeglądarki nie mówi już o „czterdziestu plikach”: takich plików było 111 na bazie i jest 121 teraz, a pamięć trzyma limit zabijający proces pliku przy 2 GiB, nie liczba plików. Przeformułowane przykłady stoją w *Foundation entries*; największy prawdziwy plik spadł z 1279 do 644 MiB dzięki podziałowi.
8. Decyzja o tym, gdzie stoją testy, mówi teraz, że test zbudowanej gry jest testem Node, a Python zostaje dla testów plików, konfiguracji, gita, procesów i kontenerów oraz dla jednego testu izolacji.
9. Nowa reguła wytycznych kodu: nowe polecenie operatora korzysta ze wspólnego modułu do czytania argumentów, kodów wyjścia i sprawdzenia pliku bazy. Reguła cytuje trzy decyzje o poleceniach operatora tam, gdzie szablon wytycznych wpisałby „brak”; zacytowałem je, bo wiążą te same zdania i kody wyjścia.
10. Dla slice'ów, które plan oznaczył jako tańsze, użyłem modelu o tej samej wielkości co mój, bo żaden tańszy nie wydawał się odpowiedni do przenoszenia plików po 150 000 tokenów; przeglądy i sprawdzenia oceniały pracę i nic nie poszło źle w sposób, któremu tańszy model by zapobiegł albo który by spowodował.
11. Test powtarzalności uruchamia drugą symulację w osobnym procesie Node (jak test w Pythonie), bez zapisywania programu do pliku.
12. 23 testy niezmienników zmieniły język, z Pythona na Node, z tymi samymi przypadkami i tymi samymi znacznikami niezmienników, które trzymają; jedna kontrola testu licencji ikon („dokument stał, gdy sekcja się rysowała”) została usunięta, bo nowy plik zawsze ma dokument.

## Koszt

Czas pracy cyklu z poprawką: 5 h 20 min (3 h 3 min bez czekania na narzędzia), 31 slice'ów kodu i testów, 4 wpisy fundamentu, 8 przeglądów i 3 rundy poprawek oraz jedna korekta; 292 miliony tokenów, w tym 164 miliony na modelu wielkości orkiestratora i 128 milionów na mocniejszym (pełna tabela etapów w rekordzie). Rundy przeglądu: slice 25 i korekta przeszły; slice 26, cała zmiana i krok zwrotny nie przeszły raz i przeszły po jednej poprawce.

Czas pełnego lokalnego przebiegu na tym komputerze, przed i po (na tym samym komputerze, bez innych przebiegów): przed 1542 s (26 min), po 1156 s (19 min); same testy niezmienników 1219 s przed, 602 s po w pełnym przebiegu (824 s przed ostatnią poprawką przyczyny); etap testów Node 191 s i 5420 testów przed, 205 s i 5517 testów po.

## Jak scalić

Scal commitem scalającym, nie squashem, bo link do rekordu cyklu działa tylko dopóki commity zostają. Fundament tego repozytorium czeka na przegląd od 112 scaleń od ostatniego (próg to 60); przegląd to skill przeglądu fundamentu uruchamiany w sesji tego repozytorium i stoi już w Twoim backlogu jako „Przegląd fundamentu loop2”. Nic w tym requeście na niego nie czeka.

</details>

## Technical changes

The change moves and splits tests, moves code into shared modules, and writes four entries of the foundation. 118 files changed by the commits `5e34af60` to `0dec33fc` (plus the record's pair of commits) on top of `b6e03ef6`.

- Points 1 to 3 (slices 1 to 10): `ee8e94f8` removes the ten page tests that duplicated card tests (two small page tests added for checks only the page can show: a refused login builds no game, and the page sends the token it read from the address); `4964fcf5` and later commits move the sections of `tests/view/account-screen.test.mjs` into `tests/view/login-card.test.mjs`, `page-session-and-forms`, `page-emailed-links`, `page-around-card`, `page-saved-game`, `page-earning-loops`, `page-headquarters-report`, `page-screens-by-address` and `page-programs` (the last is the renamed old file), with the shared set-up in `tests/view/page-setup.mjs`. `decision:` lines were kept only at tests that hold the sentence (point 6).
- Point 4 (slices 11 to 19, plus the fixes): the 23 Python tests became `tests/sim/*.test.mjs` (20 files) and `tests/view/terrain-drawing-numbers.test.mjs`, `tests/view/icon-credits.test.mjs`; `tests/sim/source-text.mjs` holds the one comment splitter; each new `tests/sim` file is in `tap.testFiles` of `stryker.config.json`; the 23 Python files and their lines in the part map are gone; `tests/invariants/program_fixture.py` keeps only what the isolation test imports.
- Points 7 and 8 (slice 25, `b65a3d9e`): `src/server/operator-command.ts`; point 9 and 10 (slice 26, `53280645`, `e1611e9c`): `src/server/account-routes.ts`.
- Points 11 to 15 (slices 20 to 24): `src/browser/sim/run-end.ts`, one safe-integer guard in `game.ts`, `newMapRun` with an options object (`run.ts`, `game.ts`, `judging.ts`, `loop.ts`, `balance/engine.mjs`) and the tests that call it, the comment in `balance/engine.mjs`.
- Point 16 (slice 27, `9eb99c56`): the scan of `tests/invariants/test_simulation_isolation.py` reads a field of a type after `;` as a field, with a control case; `HintMoment` in `src/browser/sim/data/hints.ts` has `screen` back after `kind`.
- Point 17 (slice 28, `3b86445f`): the rule "Hints of the tutorial" of `guidelines/styleguide-browser-view.md` gives the place of a step by the new decision (174 073 bytes, not above the 174 079 of the base; the size limit the task names was not found in any file, so the base size was used), and `tests/view/tutorial-step.test.mjs` and `tests/view/tutorial-step-place.test.mjs` name no mockup as source; two tests were added by the return step's fix for the fallback scroll and for the rule of half the window.
- Point 18 (slice 29, `683e0404`): `guidelines/testing.md` and the part map say where the tests of the built game stand.
- Point 5 (slice 30, `18942b7f`, slice 31, `1f546bc5`): `kill_tree` in `tests/invariants/loop2_invariant_support.py` skips the PowerShell query of descendants on Windows for a process that has already exited and has no running child (the cause: every command of a test started PowerShell, 0.77 s a time; `test_application_build_output.py` 228 s to 50 s, `test_simulation_isolation.py` 19.7 s to 6.8 s); two Windows-only tests in `tests/quality/test_invariant_support.py` hold it. The cause is not outside the repository; the Defender exclusions could not be read without administrator rights.
- Fix of the whole-change review (`1ea6fbe0` to `acf19245`): all 15 findings. Fix of the return step's review (`57e6ef3d`, `0dec33fc`).
- Correction 1 for your remarks (`af9746ed` to `e229236d`, 6 commits, `reports/correction-1-report.md`): the coding rule says the shared operator module exports `stop()` and the one code `exitNoAccount`; D-268's rationale no longer says the limit fired in no run (apart from the on-purpose case); the comments of the tutorial step's later-moment rule, the name of its test and the quotes of the older test say what the code and the cases do; `tests/view/login-card-focus.test.mjs` takes `forms` from `tests/view/page-setup.mjs`; `tests/balance/campaign.test.mjs` is listed as an integration test in `guidelines/testing.md`; the comments of the routes test in `tests/transport.test.mjs` no longer say "eight other routes". No product code logic changed.

## Checks

1. The final gate: the CI run on the last head pushed (written in after the correction's run); the run on the head before the correction, 153b9a6f (https://github.com/mariusznazar/loop2/actions/runs/50656774215), gave check `tests`, conclusion success, 8 min 30 s (2026-12-20 17:28:18 to 17:36:48 UTC). The local full run of item 1's earlier version was on the tree 0dec33fc and was not repeated for the correction, which changed comments, one test's helper import and guideline text; the affected test files were run one by one by the correction's author and reviewer. The tests also ran on this computer on the finished tree 0dec33fc through `python -B .the-way/task-cycle/gate_times.py --output .runs/task-cycles/testy-karty-i-python/gate_times.md -- npm test`: exit 0, 1156 s (19 min; tests/invariants 602 s, tests/deploy 944 s, tests/quality 207 s, tests/agent_workflow 46 s), 0 other gate runs beside it; the gate includes `foundation_check.py` (0 errors) and `check_instructions.py` (0 errors, 0 warnings); 5517 Node tests passed.
2. Failing on the base: none (taken from CI run 50614485730 of the merged request 227 on its last head 13080be4, success); the gate on the base was not run for that, but was run as the measurement in item 3.
3. Measurement of the base b6e03ef6 (checkout `.runs/base`, same computer, nothing else running): `gate_times.py ... -- npm test` exit 0, 1542 s (26 min; invariants 1318 s, deploy 893 s, quality 240 s, agent_workflow 53 s); `python -B .the-way/gate/run_tests.py --slowest 1000 tests/invariants` exit 0, 1219 s, 282 tests; per-file times (sums of test times) of the base: `test_local_start_access.py` 260 s, `test_application_build_output.py` 235 s, `test_walk_feasibility.py` 109 s, `test_saved_program_edit.py` 56 s, `test_map_run_layout.py` 53 s, `test_walk_target.py` 51 s, `test_account_save_backup_failure_notice.py` 47 s; the same command on the tree after slice 29 (683e0404, before the fix of the cause): exit 0, 824 s, 180 tests (`test_local_start_access.py` 254 s, `test_application_build_output.py` 227 s, `test_loop2_container_icons.py` 116 s); after the fix of the cause the full run gives invariants 602 s (item 1). Cause of the difference to CI (7 to 9 min): `kill_tree` on Windows (see Technical changes), measured by the executor of slice 30 with step timings (`reports/executor-30-report.md`): copying the working tree 1.1 s and the build 3.4 to 3.7 s in the temporary folder as well as inside the repository, so no cause outside the repository is named; Defender: real-time protection is on, the exclusions cannot be read without administrator rights; if you want to settle it after the merge, as administrator: `Get-MpPreference | Select-Object -ExpandProperty ExclusionPath`; then `New-MpPerformanceRecording -RecordTo .runs\defender.etl`, in another window `npm test -- tests/invariants/test_local_start_access.py`, Enter in the first, `Get-MpPerformanceReport -Path .runs\defender.etl -TopProcesses 10 -TopFiles 10 -TopExtensions 10`; only if the report puts the copies in the temporary folder or `node.exe` at the top, `Add-MpPreference -ExclusionPath "%TEMP%\loop2-invariant-*"` and measure again with the same test (compare with 245.7 s); this changes the computer's security and you weigh it yourself. Nothing was changed on the computer.
4. Peak memory of the Node test stage (point 19), the method: a script samples the working sets of the node processes of `node --test` over the four Node globs of the gate every 0.5 s (`.runs/measure/peak-memory.ps1`; the results are copied into `reports/*node-memory*.txt` of the record): base (111 files that import the browser imitation `tests/view/page-document.mjs`; the task counted 105 at an older commit): the stage 191 s and 5420 tests passed, peak of the summed working sets 5517 MiB and 5863 MiB in two runs; largest file 1279 MiB (`tests/view/account-screen.test.mjs`); head (121 files): the stage 205 to 230 s and 5515 and 5517 tests passed, peak sum 5666, 5437 and 5222 MiB in three runs, largest file on an imitation 644 MiB (`shared-controls`), then 566 (`page-screens-by-address`) and 506 (`page-saved-game`); the harness test `tests/view/page-document.test.mjs` grows to the limit on purpose (1686 MiB on the base, 1831 on the head); `tests/sim/saved-game.test.mjs` (no imitation, no limit) was read at 1959 MiB in one head run of the whole stage and under 400 MiB in another. Measured for correction 1 on the base and on the finished tree e229236d, the file run alone, one at a time with nothing else running (`reports/correction-1-measurements.txt`): largest process 191, 191, 192 MiB on the base and 191, 190, 192 MiB on the finished tree, sum 233 to 236 MiB, 60 to 63 s, 77 of 77 tests pass in each of the six runs; the reading of the whole stage is not repeated by the file alone and cannot be tied to this change. The container test `tests/invariants/test_loop2_container_icons.py` run alone through `npm test --`: base 15.4 s then 7.9 s, finished tree 103.9 s then 5.8 s (the unittest times; OK in all four): the 116 s of the earlier measurement was the first run of that tree's own image on a cold cache. Nothing was fixed for either. The wording of the memory decision follows the stage numbers.
5. Failed and passed again: none by the rule of flaky tests. The first runs of `tests/quality/test_quality_invariants.py` failed on a file formatting (Prettier) in slice 15 and on an unused helper in slice 19, and passed after the author fixed the file.
6. Not run: StrykerJS on the whole configuration (see item 1 of *Fix or let through*): the executors of slices 11 to 18 ran it on a working copy of the configuration listing only their new files (initial test run exit 0; 9 of 9 mutants killed in slice 12, 15 of 26 in slice 14, 22 of 25 in slice 15, 4 of 5 in slice 17, 12 of 12 on the repeatability test after the fix), and the review of the whole change ran none.
7. Own-work checks: each executor's report holds its own; the reviewers repeated breakages of the code under the changed tests (the reports of the reviews). Walk through the running product: not applicable, no screen changed.
8. Form check of this description: `python -B .the-way/task-cycle/request_check.py .runs/task-cycles/testy-karty-i-python/request.md --task .runs/task-cycles/testy-karty-i-python/task.md`, exit 0 (3 runs); private-paths check on the description: `python -B .the-way/task-cycle/private_paths_check.py .runs/task-cycles/testy-karty-i-python/request.md`, exit 0 (2 runs). On the copy of the record `docs/task-cycles/testy-karty-i-python`: private-paths check exit 0 (after 5 runs; first 74 places listed and rewritten, then 8, then 0), image check exit 0 (1 run), remarks check `python -B .the-way/task-cycle/remarks_check.py` exit 0 (34 items, all in the remarks, 1 run), check of the form of the rounds `python -B .the-way/task-cycle/record_form_check.py` exit 0 (1 run); the same remarks and rounds checks on the original: exit 0 (2 runs each).
9. Working copies left: none. Directories of earlier tasks kept: none. Local measurement checkout `.runs/base` and `.runs/measure` stay in the ignored working directory of the task (they hold the logs of the measurements) and go with the task's directory.

## Foundation entries

- D-83 (row 1; changed): a test that runs the built game is a Node test (`*.test.mjs`); Python stays for tests of files, configuration, git, processes and containers and for the one test of isolation of the simulation; the option of moving the tests for uniformity is no longer rejected for the tests of the built game, because mutation testing does not see Python tests.
- The rule "A command of the operator on the server" of `guidelines/coding.md` (row 2): a new operator command takes the reading of arguments, the exit codes and the check of the database file from `src/server/operator-command.ts` instead of copying them; its *Decision* reads `none` with the reason in a sentence.
- D-268 (row 3; changed; the cycle's, because its pair of examples was reworded): the limit of memory of the tests on the browser imitation is held by the kill at 2 GiB on the process of each file, not by a count of files; a file killed though none of its cases runs away, or memory running away in a test on no imitation, reopens how the limit is held. The pair of examples, word for word: "complies: a throwaway file outside `tests/` that imports `tests/view/memory-limit.mjs` first and starts the limit before it loads jsdom; new test files on a document imitation added in any number while the process of each stays under the limit; how the limit is held taken up again once the limit kills a test file on an imitation though none of its cases runs away" and "violates: a helper under `tests/` that works on jsdom's elements and takes `assert` from `node:assert` without importing the harness; a file outside `tests/` that loads jsdom with no limit, or starts the limit after it has loaded jsdom; a test file on a document imitation that the limit kills though none of its cases runs away, or a test on none whose memory runs away, met with the limit left held as it is and how it is held not reopened".
- D-536 (new; the cycle's; recovered from the code of the tutorial step): where the frame of a step stands beside its element and how the page scrolls to bring both into the window; six sentences, each held by tests that carry `decision: D-536` (the decision's pair of examples was replaced by its `tests:` clause); the reason for 12 px and 8 px is recorded as unknown.
- D-501 and D-482 (*Verification*, `tests:` clauses corrected so that they no longer claim what D-536 holds; no binding sentence changed; the cycle's).
- Invariant tests altered: the 23 invariant tests listed in point 4 of the task changed language, each keeping its `invariant:` line (e.g. `map-run-layout`, `map-run-tiles`, `map-run-repeatability`, `content-identifiers`, `simulation-inputs`, the walk and program invariants); no invariant sentence changed, no Violated mark set or cleared, no surface changed. The foundation check lists no corrected invariant sentence.
- Part map: the paths of the 23 deleted Python tests are removed from the files of `simulation` and `browser-view`.

## Minor findings

The Minor findings that stand after the correction (the five of the earlier list and the comment of the routes test were corrected by it, and each Minor finding of the review of the whole change was fixed); the words are those of the correction's report (`reports/correction-1-report.md`):

1. `tests/view/tutorial-step.test.mjs:844` still quotes the clause about an element taller than the window, which its case does not cover; the quote cannot be cut, since a quote must run unbroken from the start of the sentence, and the clause its case covers comes after that one.
2. `tests/view/login-card-focus.test.mjs` still has its own copies of other helpers that `tests/view/page-setup.mjs` exports; swapping `onPage` would change the screen layout the tests of that file run in.
3. `src/server/account-backup.ts:44-46` keeps its own copy of the exit-code numbers of the shared module of the operator's commands (the backup returns its code only after its cleanup, so it cannot use the shared `stop()`).

## Findings outside the task's scope

none; the two findings the earlier version listed here (the memory peak of the saved-game state test and the time of the container test) were measured on the base and on the finished tree and are not caused by this change (*Checks*, 4).

## Course of the cycle

- **Task and sources:** the task "porządki z audytu, grupa B" (independent), refined 2026-12-20; sources: the base b6e03ef6 of `main`, the audit of the code quality of 2026-12-13.
- **Process pin:** `fad4c659650a3cfa7fe161de0a5dcd2e400fcc6f`, not moved.
- **Spec:** none (the entries and ways were settled by the rows of the task; the one new decision, on the tutorial step, was recovered from code as the task's question carried to the cycle asks).
- **Route:** planned slices (the 19 points cannot be held by one agent); no discarded attempt.
- **Plan:** `plan.md` in the record: 31 slices (the plan made 30; slice 31 was added by the orchestrator for a test of the changed helper) and 4 foundation entries; `plan-size.md`: every slice fits.
- **Choices:** 3 autonomous choices in the questions table of the record (the reading of the unread decisions in the first entry, the slice reviews' Minor findings left, the final gate by CI with a local run for the measurement); the model class of the slices (item 8).
- **Corrections:** correction 1, remarks `reports/correction-1-remarks.md` (your comment on the request), reset base none (the correction went on top of the head 153b9a6f); sources and kinds: `item 8 · not-required`; reviewed PASS e229236d (`reports/review-correction-1-report.md`).
- **Blocking findings left:** none.
- **Record:** the record of the cycle is at `docs/task-cycles/testy-karty-i-python/` in commit `0dcd4d769f56b7e8092eab979c4820c9a97c8898` (https://github.com/mariusznazar/loop2/tree/0dcd4d769f56b7e8092eab979c4820c9a97c8898/docs/task-cycles/testy-karty-i-python); the table of stages is its `stages.md`.

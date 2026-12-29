**State: ready** — the change is reviewed; four items below wait for your answer and the run on GitHub is the gate.

## What you will see

The player sees no change. For whoever develops the game:

- Tests that passed despite the fault they were meant to catch now fail on it: the time limit on starting Docker Desktop, three screen tests, the size limit in every tool directory, the figure and the end window after an error, and about ten behaviours of reading old saves.
- The balance tool has tests for what it prints and writes, and it now takes at most 8 threads by default; `--jobs` still sets any number.
- Five build and tooling scripts now do nothing when imported and refuse an argument they do not know.
- The lint rules cover the picture scripts too, and notes of the foundation, the guidelines and test names no longer say untrue things about tests.
- Added at the request of the day advisor in your name, not confirmed by you: the four parts of the run on GitHub are split anew (computed longest part about 9 minutes instead of 14), and two sentences of the guidelines were added.

No defect of the game that damages or loses a player's save was found while breaking code on purpose.

### Underneath

Mostly tests and documents; five scripts and the split of the test run are the only changes of tooling code.

## For you to decide

### Needed from you

none

### Fix or let through

1. An older rule says the full test run is required "before a request", while the rule changed here says a full run on Windows is not required, and the run on GitHub exists only once the request is open. An agent that reads the older rule alone would run the full test run on your computer before every request, which takes long and can exhaust its memory. Changing the older rule costs a small task and its review, undone by reverting one sentence. Leaving it costs nothing now, and the wasted run shows up in a later task. I recommend a small task that rewords the older rule, since it is read by every agent. Its weak point: it changes the meaning of an approved decision, so it needs your yes. Make a task of it, or let it through?
2. The balance tool with two or more threads sometimes stops with a memory access error on Windows, in 1 to 3 of 100 short runs, also without this change. Whoever measures maps or a test run meets it as a random failure. Finding the cause costs a task of unknown size; undoing a fix is cheap. Leaving it keeps a random red run possible, visible as a failure with code 3221225477. I recommend a task, since a random failure in the test run is read as a fault of the change. Its weak point: the cause may lie in Node.js itself, and the task may end with no fix. Make a task of it, or let it through?
3. If a weapon that counts its blows is ever renamed, an old save would read its wear as zero, so the weapon would seem new. No item has been renamed, so no player loses anything today. Fixing it costs a small task in the game's code with its test; undoing it is cheap. Leaving it shows up at the first such rename. I recommend a task, since the save code is where a silent loss is hardest to notice later. Its weak point: it may never happen. Make a task of it, or let it through?
4. Three small leftovers, found and not fixed: two commands that serve pages hide the error when the browser fails to open; other commands started through a folder link do nothing and report success; two test notes quote more of a rule than their test checks. The person developing the game meets them as silence where an error was due, or as a misleading pointer. One task for all three costs about one small cycle; undoing it is cheap. Leaving them costs nothing until one of them misleads. I recommend one task. Its weak point: none of them has bitten yet. Make a task of it, or let it through? (Findings outside the task's scope)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

5. Added in your name by the day advisor and not confirmed by you: the new split of the run on GitHub, and two sentences in the guidelines (which tests count as integration tests, and which part of one rule the cycle test checks). The time of the split is computed from earlier runs and is measured only by this request's run.
6. The four tooling scripts compare the real file path when deciding whether they were run directly, unlike the sample script they follow, because through a folder link they did nothing and reported success.
7. Four screen tests that read picture files are counted as integration tests, one more step than the task named; otherwise the lists would have disagreed with the definition.
8. One of the three parts of the choice of where the focus returns after closing a sentence has no failing test, because no screen of the game can tell it apart.
9. The command that runs one test file now refuses, with a different exit code, a missing file or more than one file.
10. Rules of the project written by the cycle that you did not see in the task: the balance tool is named in the scope of eight of them (Python checks and formatting, the memory limit of screen tests, random-input tests, returning to skipped tests); the sending of account mail is now checked by a test, not by a reviewer; the script rules are now met; the lint rule names the picture script folders. The table below lists each one.
11. Tests that guard rules of the project changed: the two checks of script rules no longer expect a failure and gained cases, one test now names the rule it guards, and three quality tests follow the new wording and folders.

## Cost

About 6 h 20 min of working time, of which about 5 h 20 min waiting for commands; about 120 million tokens (Sonnet about 106 million, Opus about 15 million). One review of two risky parts, one review of the whole change with one round of small fixes and its review, and one review of the last check of the documents. Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing here waits for them and you may remove them by hand.

## How to merge

Merge with a merge commit, not by squashing: the link to the record of the cycle survives only then.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — zmiana jest przejrzana; cztery punkty poniżej czekają na Twoją odpowiedź, a bramką jest przebieg na GitHubie.

## Co zobaczysz

Gracz nie widzi żadnej zmiany. Dla osoby rozwijającej grę:

- Testy, które przechodziły mimo usterki, której miały pilnować, teraz na niej padają: limit czasu uruchamiania Docker Desktop, trzy testy ekranów, limit rozmiaru w każdym katalogu narzędzi, figurka i okno końca po błędzie oraz ok. dziesięć zachowań czytania starych zapisów gry.
- Przyrząd balansu ma testy tego, co wypisuje i zapisuje, i domyślnie bierze najwyżej 8 wątków; `--jobs` ustawia dowolną liczbę jak dotąd.
- Pięć skryptów budowania i narzędzi przy imporcie nic nie robi i odmawia nieznanego argumentu.
- Reguły lintera obejmują też skrypty od obrazków, a zapisy fundamentu, przewodniki i nazwy testów nie mówią już o testach nieprawdy.
- Dodane na polecenie doradcy dnia w Twoim imieniu, przez Ciebie niepotwierdzone: nowy podział czterech części przebiegu na GitHubie (z wyliczenia najdłuższa ok. 9 minut zamiast 14) i dwa zdania w przewodnikach.

Przy celowym psuciu kodu nie znalazła się usterka gry, która psułaby albo gubiła zapis gracza.

### Pod spodem

Głównie testy i dokumenty; kod narzędzi zmienia tylko pięć skryptów i podział przebiegu testów.

## Do rozstrzygnięcia

### Potrzebne od Ciebie

none

### Poprawić czy przepuścić

1. Starsza zasada wymaga pełnego przebiegu testów „przed prośbą”, a zmieniona tutaj mówi, że pełny przebieg na Windowsie nie jest wymagany, przy czym przebieg na GitHubie powstaje dopiero po otwarciu prośby. Agent czytający tylko starszą zasadę puści przed każdą prośbą pełne testy na Twoim komputerze, co trwa długo i potrafi zapchać pamięć. Zmiana starszej zasady to małe zadanie z przeglądem, cofnięcie to przywrócenie jednego zdania. Zostawienie nic dziś nie kosztuje, a zbędny przebieg wyjdzie w kolejnym zadaniu. Zalecam małe zadanie, które przeformułuje starszą zasadę, bo czyta ją każdy agent. Słaby punkt: zmienia sens zatwierdzonej decyzji, więc wymaga Twojej zgody. Zrobić z tego zadanie czy przepuścić?
2. Przyrząd balansu na dwóch lub więcej wątkach czasem przerywa się na Windowsie błędem dostępu do pamięci, w 1–3 na 100 krótkich przebiegów, także bez tej zmiany. Kto mierzy mapy albo puszcza testy, zobaczy to jako losową porażkę. Ustalenie przyczyny to zadanie o nieznanym rozmiarze, cofnięcie poprawki jest tanie. Zostawienie pozwala na losowy czerwony przebieg, widoczny jako porażka z kodem 3221225477. Zalecam zadanie, bo losową porażkę bierze się za usterkę zmiany. Słaby punkt: przyczyna może leżeć w samym Node.js i zadanie skończy się bez poprawki. Zrobić z tego zadanie czy przepuścić?
3. Jeśli broń licząca ciosy zmieni kiedyś nazwę, stary zapis odczyta jej zużycie jako zero i broń będzie wyglądać na nową. Żaden przedmiot nie zmienił nazwy, więc dziś nikt nic nie traci. Poprawka to małe zadanie w kodzie gry z testem, cofnięcie tanie. Zostawienie wyjdzie przy pierwszej takiej zmianie nazwy. Zalecam zadanie, bo w kodzie zapisu cichą stratę najtrudniej później zauważyć. Słaby punkt: to może się nigdy nie zdarzyć. Zrobić z tego zadanie czy przepuścić?
4. Trzy drobne pozostałości, znalezione i niepoprawione: dwa polecenia serwujące strony ukrywają błąd, gdy przeglądarka się nie otworzy; inne polecenia uruchomione przez dowiązanie do katalogu nic nie robią i zgłaszają sukces; dwie notki w testach cytują więcej zasady, niż test sprawdza. Rozwijający grę zobaczy ciszę tam, gdzie należał się błąd, albo mylący odsyłacz. Jedno zadanie na wszystkie trzy to mniej więcej jeden mały cykl, cofnięcie tanie. Zostawienie nic nie kosztuje, dopóki któraś nie zmyli. Zalecam jedno zadanie. Słaby punkt: żadna jeszcze nie ugryzła. Zrobić z tego zadanie czy przepuścić?

### Przyjmujesz przez scalenie

Scalenie przyjmuje te punkty; jeśli któryś nie pasuje, powiedz który.

5. Dodane w Twoim imieniu przez doradcę dnia i niepotwierdzone: nowy podział przebiegu na GitHubie i dwa zdania w przewodnikach (które testy liczą się jako integracyjne i którą część jednej reguły sprawdza test kółek). Czas po podziale to wyliczenie z wcześniejszych przebiegów; mierzy go dopiero przebieg tej prośby.
6. Cztery skrypty narzędzi porównują prawdziwą ścieżkę pliku, gdy ustalają, czy uruchomiono je wprost, inaczej niż skrypt wzorcowy, bo przez dowiązanie do katalogu nic nie robiły i zgłaszały sukces.
7. Cztery testy ekranów czytające pliki obrazków liczą się jako integracyjne, o krok dalej niż nazywało zadanie; inaczej listy przeczyłyby definicji.
8. Jedna z trzech części wyboru, dokąd wraca fokus po zamknięciu zdania, nie ma testu, który by padał, bo żaden ekran gry jej nie rozróżnia.
9. Polecenie uruchamiające jeden plik testów odmawia teraz, z innym kodem wyjścia, gdy pliku nie ma albo podano więcej niż jeden.
10. Zasady projektu zapisane przez cykl, których nie widziałeś w zadaniu: przyrząd balansu dochodzi do zakresu ośmiu z nich (sprawdzenia i formatowanie Pythona, limit pamięci testów ekranów, testy na generowanych danych, wracanie do pominiętych testów); wysyłkę maili o koncie sprawdza teraz test, a nie recenzent; reguły skryptów są spełnione; reguła lintera nazywa katalogi skryptów od obrazków. Tabela niżej wymienia każdą.
11. Zmieniły się testy pilnujące zasad projektu: dwa sprawdzenia reguł skryptów nie oczekują już porażki i mają nowe przypadki, jeden test nazywa teraz pilnowaną zasadę, trzy testy jakości idą za nowym brzmieniem i katalogami.

## Koszt

Ok. 6 h 20 min pracy, z czego ok. 5 h 20 min to czekanie na polecenia; ok. 120 mln tokenów (Sonnet ok. 106 mln, Opus ok. 15 mln). Jeden przegląd dwóch ryzykownych części, jeden przegląd całości z jedną rundą drobnych poprawek i jej przeglądem oraz przegląd ostatniego sprawdzenia dokumentów. Katalogi wcześniejszych zadań nadal stoją, bo skrypt nie mógł stwierdzić, że są zbędne; nic tu na nie nie czeka i możesz je usunąć ręcznie.

## Jak scalić

Scal zwykłym merge commitem, bez squasha: tylko wtedy przetrwa link do zapisu cyklu.

</details>

## Technical changes

- Tests of reading old saves (`tests/sim/carried-save.test.mjs`, `carried-team.test.mjs`, `carried-programs.test.mjs`, `tests/view/page-saved-game.test.mjs`), written after breaking the code by hand: `ff75ddf8a`, `9dfe2a8db`, `3b68e917b`.
- ESLint and the size limit reach `loop2-scene-art` in both copies: `5b2b60ff1`. The four Node.js scripts and `audit_dependencies.py` keep the script rules: `00335f67d`, `7ba758240`. Citations: `3d9982952`.
- Gate and view tests that catch their defects, true names and comments: `80a1fe98c`, `af62621b2`, `b1f4e3216`, `df78f0c50`, `1e6bde0c2`, `9f76c4738`.
- Balance command tests and the default of at most 8 threads: `dbf81de65`, `0650a6921`, `3a21a6e05`, `cbd2fa1e5`.
- Test recipes and the two additions: `f11bdc059`, `30fa26254`, `776a52327`, `933e406cf`.
- Split of the gate (`scripts/test.py`): `43baa054a`, weighed again for today's test files in `5b53584cd`.
- Fix of the six Minor findings of the whole-change review: `f1fbf07df`.

## Checks

- The final gate is the CI run on the last head of this request; no full gate ran on the cycle's computer. Its result is added here when it ends.
- Focused checks of the cycle's agents ran in 2 processes and ended green on their heads; `foundation_check.py` reports 0 errors. Some runs of three and four test files went outside the shared queue of the computer.
- One case of `tests/invariants/test_local_start_access.py` failed once in the slice review (no address printed) and passed alone and in a later run of the fix.
- The balance command crash (exit 3221225477) was met during the cycle; no test was marked for it.
- A review script of the whole-change reviewer (21 deliberate breaks) took about 17 minutes; no check of the product did.
- Nothing ran on Linux or in a real browser here.
- Directories of earlier tasks kept by the clean-up script: `pomiar-map-na-githubie` (`task/pomiar-map-na-githubie`, uncommitted changes, branch not seen merged), `potrawy-kucharza` (`task/potrawy-kucharza`, uncommitted changes, commits not on origin), `testy-karty-i-python` (`task/testy-karty-i-python`, uncommitted changes), a detached base copy inside it. The list is from the start of the cycle.
- Working copies left: none.

## Foundation entries

| Entry | Mark | Meaning |
|---|---|---|
| D-29 | row 1 | ESLint also checks the JavaScript of `loop2-scene-art` in both copies. |
| D-425 | row 2 | The size limits cover the five agent-workflow directories D-29 names. |
| D-483 | row 3 | The modes `progression` and `check-map` count on at most 8 threads by default; `--jobs` sets any number. |
| D-413 | row 4 | GitHub on Linux is the final check; a full run on Windows is not required. |
| D-422 | row 5 | The test of the failed renewal checks the call, which works the same on both systems. |
| D-429 | no mark | *Verification* names what no test holds. |
| D-30, D-433 | the cycle's | The Python rules and formatting hold in `balance-tools` too. |
| D-268, D-74, D-89 | the cycle's | `balance-tools` stands in their scope. |
| ruff-source-rules, ruff-source-format, document-test-memory-limit | the cycle's | A change in `balance-tools` can break them. |
| account-email-via-outsider | the cycle's | A test checks the sender and the server of account mail. |
| node-script-rules, python-script-rules | the cycle's | The product meets the rules; *Violated* is `no`. |
| eslint-source-rules | the cycle's | Its sentence now names the two `loop2-scene-art` directories. |

Changed invariant tests: `tests/invariants/test_node_script_rules.py` and `test_python_script_rules.py` (expected failure removed, cases added), `tests/invariants/test_loop2_host_sharing.py` (one citation), `tests/quality/test_source_tool_scope.py`, `test_function_and_file_size.py`, `test_quality_invariants.py`. No surface altered.

## Minor findings

none — the six Minor findings of the whole-change review were fixed, and the one the fix review found (`tests/view/game-icon.test.mjs` missing from the integration list) is mended in `933e406cf`.

## Findings outside the task's scope

- D-77 says only the full gate suffices "before a request", while D-413 says a full run on Windows is not required (return step's report).
- The balance command with 2 or more threads crashes on Windows in 1 to 3 of 100 runs, also before this change (executor of slices 13 and 15).
- `wearOf` in `src/browser/sim/carried-team.ts` reads wear by today's identifiers only; to reproduce: a character with `wear: {oldStick: 7}` and a source with `items: {oldStick: {became: "stick"}}` carries `wear.stick` 0.
- `openInBrowser` in `scripts/kitchen-sink.mjs` and `scripts/drawings.mjs` drops a launch error, and the function stands in both.
- `scripts/measure-passwords.mjs` and every command with its plain guard do nothing and end with 0 when started through a link.
- `tests/sim/archetypes.test.mjs`: the D-27 and D-479 lines quote more than their tests check.
- Mutants left by the run of the cycle-removal task on moved functions are not in this task.

## Course of the cycle

- **Task and sources:** close the gaps in tests found by the foundation review and the rules of running them; independent task, accepted 2026-12-29; main was merged in four times (PRs 293 to 298).
- **Process pin:** `bc3ad67e` at start, `9614d4fd` after the merge of main that brought it; no gate run on the pin's commit of its own.
- **Spec:** none, no open design choice.
- **Route:** planned slices: 17 points across tests, scripts, configuration and the foundation exceed one agent.
- **Plan:** 15 slices and one added for the split of the gate; slice 11 folded into the foundation entries; several slices were made by one agent per package to save time.
- **Choices:** 9 rows in the questions table of the record.
- **Blocking findings left:** none.
- **Record:** added after this request opened.

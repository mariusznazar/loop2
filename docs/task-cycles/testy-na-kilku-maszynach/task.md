---
title: "loop2: szybsze sprawdzenia przed scaleniem i brakujące testy podglądów"
status: draft
created: 2026-12-24
updated: 2026-12-24
tags: [zadanie]
related: "the project note in the author's backlog"
---

## Po co to

- **Jak jest dziś:** testy na GitHubie trwają do 15 min 47 s, testy reguł na jednym komputerze ok. 20 minut, a pełny pomiar trudności map 28–34 minuty. Każda zmiana gry na nie czeka, a pomiar bywa powtarzany.
- **Kto to odczuwa:** Mariusz, bo zadania wchodzą później, i agenci, którzy w tym czasie czekają.
- **Co jeśli nic:** gra działa tak samo, każda następna zmiana czeka tyle samo co dziś.

# Szybsze sprawdzenia przed scaleniem i brakujące testy podglądów rzemieślnika

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Każda zmiana gry czeka przed scaleniem na testy na GitHubie, które trwały do 15 min 47 s; agent na komputerze czeka na testy niezmienników ok. 20 minut, a na pełny pomiar trudności map 28–34 minuty (opis prośby https://github.com/mariusznazar/loop2/pull/245, komputer obciążony inną pracą).
- Podglądy gałęzi z drzew narzędzi i ubrań rzemieślnika nie mają testu, więc złej liczby na ekranie Postać nie zatrzyma żadne sprawdzenie.
- Narzędzie, które celowo psuje kod, żeby sprawdzić testy (StrykerJS), nie rusza z ustawieniami projektu, więc recenzenci pomijają je albo dobierają testy ręcznie.

### To do

1. Testy prośby o scalenie na GitHubie idą na kilku standardowych maszynach naraz, najwyżej czterech na jedną prośbę, a każda robi swoją część `npm test`. Końcowe zadanie o niezmienionej nazwie `tests` przechodzi tylko wtedy, gdy każda część się wykonała i przeszła; oblewa, gdy któraś część oblała, została pominięta albo anulowana, i samo nigdy nie jest pomijane. Porażka jednej części nie zatrzymuje pozostałych, a nowy push dalej anuluje trwający przebieg tej samej prośby.
2. `npm test` bez argumentów dalej uruchamia wszystko, a jedną część wybiera się przez to samo `npm test`. Test pilnuje, że części razem dają cały przebieg: każdy plik testów Node i Pythona, testy w przeglądarce, sprawdzenie fundamentu i sprawdzenie plików instrukcji należą do którejś części, a część bez żadnego testu i część o nieznanej nazwie oblewają. Nowy plik testów trafia do części sam, bez dopisywania do listy.
3. Testy z `tests/invariants/` idą w pełnym `npm test` w kilku procesach naraz. Liczba procesów ma małą wartość domyślną, najwyżej 4, i ustawienie, które ją zmienia; 1 znaczy jeden test po drugim. Testy, które zderzałyby się na Dockerze, zostają w jednym procesie.
4. Porównanie mapy z mapą, która ją otwiera, w trybie `progression` przyrządu balansu nie liczy do końca programów, których wynik nie może już zmienić tabel. Zmiana dotyka tylko kodu w `balance/` i jego testów, a wynik jest ten sam co do znaku przy każdej liczbie wątków.
5. Test w `tests/view/character-skills.test.mjs`, na wzór testu „the two numerical branches of „Wytwarzanie broni” read their words, values and prices at each rank”, trzyma nazwę, opis, wartość przed kupnem i po nim oraz cenę na każdym stopniu gałęzi „Wytrzymałe narzędzia”, „Ciepły splot”, „Trwałe szwy” i „Mocna tarcza”, a także pozostałych gałęzi z liczbą w tych dwóch drzewach: „Ostrzejsze narzędzia” i „Sprawne ręce” drzewa narzędzi i drzewa ubrań. Oczekiwane liczby i ceny pochodzą z D-562.
6. StrykerJS rusza poleceniem z `guidelines/testing.md`, sekcja „Mutation testing”, z ustawieniami projektu, bez ręcznego dobierania testów. Przyczyna, dla której nie ruszał, jest potwierdzona uruchomieniem i nazwana w opisie prośby. Gdy przyczyna okaże się inna niż limit czasu, a poprawka duża, cykl tylko ją nazywa i zostawia zadaniu the task about gaps in tests after review, in the author's backlog.
7. Opisy mówią to, co po zmianie jest prawdą: `README.md` (akapity „`npm test` is the one command of all tests” i „On GitHub the same `npm test` runs on Linux”), `guidelines/testing.md`, sekcja „Test files in the gate”, oraz sekcja „Timing” skilla `loop2-balance` w obu kopiach (`.claude/skills/loop2-balance/SKILL.md` i `.agents/skills/loop2-balance/SKILL.md`), z czasem pełnego pomiaru i warunkami, w jakich go zmierzono.

### Acceptance criteria

- Testy prośby tego zadania na GitHubie trwają najwyżej 7 minut od startu pierwszej maszyny do końca zadania `tests`.
- Testy z `tests/invariants/` na komputerze, przy domyślnej liczbie procesów, trwają co najmniej 2 razy krócej niż przed zmianą, mierzone jeden po drugim w tych samych warunkach.
- Pełny pomiar `progression` przed zmianą i po niej, po jednym, na tych samych danych gry i programach wzorcowych, daje identyczne pliki `--out`; oba idą z tą samą liczbą wątków `--jobs`, podaną w opisie prośby.
- Pełny pomiar trwa co najmniej 20 % krócej; przy mniejszym zysku cykl nie staje, tylko podaje oba czasy w opisie prośby.
- Suma testów zgłoszonych przez części na GitHubie, razem z pominiętymi, jest równa liczbie testów zgłoszonych przez pełny przebieg tego samego commita na komputerze.
- StrykerJS doszedł do końca na jednej małej funkcji z `src/browser/sim/` z ustawieniami projektu, poza przypadkiem dużej poprawki z punktu 6 *To do*.

### Questions to settle

- 1. Jak skrócić testy na GitHubie?
  - Answer: a — kilka maszyn naraz, każda robi swoją część `npm test`, a zadanie końcowe `tests` przechodzi tylko, gdy przeszły wszystkie; oblewa też przy części pominiętej albo anulowanej. Liczba części jest dobrana tak, żeby zmieściły się 3–4 prośby naraz: najwyżej 4 na prośbę.
  - Not chosen:
    - b, jedna maszyna, testy Node obok testów Pythona — zysk najwyżej ok. 3,5 min, bo procesor jest wspólny, i więcej losowych porażek
    - c, nic — każda prośba dalej czeka 11–16 minut
  - Source: doradca dnia w imieniu Mariusza, 2026-12-24: „1 a”; „zadanie końcowe `tests` ma oblewać także wtedy, gdy któraś część została pominięta albo anulowana, nie tylko gdy oblała. Kilka PR-ów bywa sprawdzanych naraz, więc w dokumencie podaj limit równoległych maszyn GitHuba z jego dokumentacji i dobierz liczbę części tak, żeby zmieściły się 3–4 PR-y.” Słaby punkt pokazany przy pytaniu: opis procesu the-way mówi, że CI uruchamia jedno polecenie, a tu każda maszyna uruchamia jego część, więc całość daje dopiero suma, której pilnuje test.
- 2. Czy skrócić testy niezmienników także na komputerze?
  - Answer: a — tak, co najmniej 2 razy, w kilku procesach; mała domyślna liczba procesów i ustawienie, które ją zmienia.
  - Not chosen:
    - b, tylko na GitHubie — agent na komputerze dalej czeka 20 minut, czyli mniej, niż prosi zadanie
  - Source: doradca dnia w imieniu Mariusza, 2026-12-24: „2 a”; „na komputerze Mariusza często pracuje kilka sesji. Liczba procesów ma mieć małą wartość domyślną i ustawienie, które ją zmienia.”
- 3. Jak daleko wolno pójść przy pomiarze map, skoro 95 % jego czasu to kod gry?
  - Answer: a — tylko kod przyrządu; próg 20 %, a przy mniejszym zysku cykl podaje czasy i nie staje.
  - Not chosen:
    - b, także przyspieszenie funkcji gry bez zmiany zachowania — większy możliwy zysk, ale zmienia pliki, które równolegle ruszają zadania projektów 3 i 5: konflikty przy scalaniu; możliwe osobne zadanie po nich
    - c, nic — 28–34 minuty przy każdym pełnym pomiarze na obciążonym komputerze
  - Source: doradca dnia w imieniu Mariusza, 2026-12-24: „3 a”; „identyczność wyniku sprawdź na pełnym pomiarze, jednym przed i jednym po, na tym samym commicie; pełne pomiary uruchamiaj dopiero na mój sygnał.”
- 4. Czy wolno zmienić testy, które opisują zmieniane decyzje, choć notatka mówiła, żeby nie ruszać treści istniejących testów?
  - Answer: a — wyjątek dla `tests/quality/test_ci_workflow.py` i `tests/quality/test_test_gate.py`, razem z ich plikiem pomocniczym `tests/quality/gate_fixture.py`, który kopiuje skrypty bramki; treść pozostałych testów bez zmian.
  - Not chosen:
    - b, bez wyjątku — odpowiedzi 1 a i 2 a odpadają
  - Source: doradca dnia w imieniu Mariusza, 2026-12-24: „4 a”. Słaby punkt pokazany przy pytaniu: strażnik zmienia się razem z tym, czego pilnuje, więc recenzent porównuje go z nową treścią decyzji.
- 5. Czy przy StrykerJS wystarczy, że znów rusza?
  - Answer: a — tak, poprawka ustawień i dowód jednym przebiegiem na małej funkcji.
  - Not chosen:
    - b, także przyspieszyć tutaj — nieznany koszt i zachodzi na zadanie „luki w testach po przeglądzie”
  - Source: doradca dnia w imieniu Mariusza, 2026-12-24: „5 a”. Warunek z notatki zadania zostaje: naprawić tylko, „jeśli poprawka jest mała”; gdy przyczyna okaże się inna i duża, cykl nazywa ją w opisie prośby i zostawia tamtemu zadaniu.

## Context

- Przebieg GitHuba 51464690089 (main przed scaleniem prośby 249): przygotowanie maszyny ok. 65 s, budowanie 10 s, testy Node 4 min 46 s (6596 testów), testy w przeglądarce 38 s (32), testy Pythona 5 min 51 s (655). Katalogi Pythona idą naraz: `tests/invariants` 351 s, `tests/deploy` 201 s, `tests/quality` 178 s, `tests/agent_workflow` 19 s.
- Najdłuższe testy Node w tym przebiegu stoją w symulacji: 74 s i 53 s (losowo psute dokumenty zapisu) oraz trzy po 21–25 s; w `tests/balance/` najdłuższy trwa 25 s. Podział na części powinien je rozdzielić.
- Limit GitHuba: 20 zadań naraz na koncie z planem Free, licznikiem wspólnym dla wszystkich przebiegów (https://docs.github.com/en/actions/reference/limits, odczyt 2026-12-24); planu konta nie odczytano, więc przyjęto najniższy. Cztery prośby po 4 części to 16.
- Standardowe maszyny GitHuba w publicznym repozytorium są darmowe i nie zużywają puli minut (https://docs.github.com/en/billing/concepts/product-billing/github-actions, odczyt 2026-12-24); loop2 jest publiczne.
- Reguła repozytorium wymaga przed scaleniem zadania o nazwie `tests` i tylko jego, więc nazwa końcowego zadania nie może się zmienić.
- Runner testów Pythona, `.the-way/gate/run_tests.py`, należy do przypiętego procesu i nie zmienia się w tym repozytorium; umie uruchomić jeden katalog, a nie wybrane pliki.
- Profil przejść map (2026-12-24, 1090 przejść na trzech mapach): kod gry 94,7 % czasu, `balance/` 2,0 %. Osiem procesów zamiast ośmiu wątków nic nie dało: 542 wobec 596 przejść na sekundę.
- W `balance/progression.mjs` funkcja `withOpenerOf` bierze z pomiaru postacią mapy otwierającej tylko najlepszy udział (`best.solvedShare`), a wierszy tego pomiaru nie drukuje. W pomiarze z 2026-12-05 to porównanie brało 39 % czasu.
- StrykerJS: `node_modules/@stryker-mutator/tap-runner/dist/src/tap-test-runner.js` puszcza w pierwszym przebiegu pliki testów jeden po drugim, a `dryRunTimeoutMinutes` ma domyślnie 5 minut i `stryker.config.json` go nie ustawia. 165 plików z `tests/sim/` uruchomionych każdy osobno dało na obciążonym komputerze razem 1383 s (2026-12-24, po pięć naraz), z tego `carried-save.test.mjs` 344 s, `carried-fields.test.mjs` 341 s i `saved-game.test.mjs` 234 s. Przekroczony limit to więc najbardziej prawdopodobna przyczyna; samym StrykerJS jeszcze jej nie potwierdzono.
- Czasów poszczególnych plików `tests/invariants` nie ma: pomiar na komputerze przerwano 2026-12-24 z braku pamięci, więc pomiar „przed” robi cykl. Funkcja `built_copy` w `tests/invariants/loop2_invariant_support.py` buduje jedną kopię gry na proces, więc każdy dodatkowy proces może budować własną, co kosztuje czas i pamięć.
- Pełne pomiary `progression` cykl uruchamia dopiero na sygnał doradcy dnia, bo zajmują prawie cały komputer, na którym pracują inne sesje; do tego czasu robi resztę zadania.
- Numery nowych decyzji: D-950 do D-969, przydzielone przez doradcę dnia, żeby nie zderzyły się z równoległymi zadaniami.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- D-77 — How are tests selected and limited as a whole? (zmienia się: `npm test` przyjmuje też wybór jednej części pełnego przebiegu; sama część nie zastępuje pełnego przebiegu przed prośbą.): „`npm test` without arguments runs the full gate; `npm test -- <test file>` accepts exactly one test file and runs only it, building the game first for Node but not for Python, without other tests, the foundation check or the check of the instruction files. A focused run with no executed test or a file that is not a test fails, and only the full gate suffices before a request. There is no configuration file limiting the whole run; a whole-run limit is reconsidered on a concrete problem with diagnosis time or a hanging run, while new or changed tests still bound their own waiting.”
- D-405 — In which order does the full gate run its stages, and where does it stop? (zmienia się: kolejność i brak równoległości obowiązują na jednej maszynie; części na osobnych maszynach GitHuba idą naraz.): „The full gate runs its stages one after another: the build, the Node tests, the browser tests, the directories of Python tests, the foundation check and the check of the instruction files, in this order, and ends at the first stage that fails. The check of the instruction files stops the gate where it reports an error, and does not where it reports only warnings. Neither the Node tests nor the browser tests run at the same time as the directories of Python tests or as one another.”
- D-406 — Does the full gate run the directories of Python tests one after another or at the same time? (zmienia się: katalogi dalej idą naraz, a `tests/invariants` dodatkowo w kilku procesach.): „The full gate runs the directories of Python tests at the same time, giving the runner of the Python tests no argument that limits how many of them run at once. A run of the gate with the directories at the same time starts Docker Desktop at most once and waits for it at most once, whichever directories need a daemon, so that `gate-docker-start-waits-once` holds in it.”
- D-413 — How does CI check a pull request into `main`? (zmienia się: części `npm test` idą na kilku maszynach, a zadanie `tests` zbiera ich wynik; reszta zostaje.): „On every pull request into `main`, GitHub Actions runs the one command of tests on a Linux machine, in a job named `tests`, a name that stays as it is, and no other checking command stands beside it. The workflow starts on the event `pull_request`, never on `pull_request_target`, and its token only reads and it holds no secret. No text of the request stands in a command, and no step or job lets a failing run pass. / The actions stand at the commits of their releases. The job has `.the-way` at the commit the gitlink of the repository records and never moves it to a branch of the-way, the whole history of the request's branch and of `main`, `refs/remotes/origin/HEAD` naming `main` before the one command runs, the Python that `.the-way/.python-version` declares, the Node.js release that `engines` of `package.json` asks for, and a time limit. The steps before the one command only set the machine up.”
- D-83 — Where are tests written and how do they enter the gate? (zmienia się tylko, jeśli pliki `tests/invariants` uruchamia coś innego niż `.the-way/gate/run_tests.py`; dalej biegnie każdy plik śledzony przez git): „Tests keep Node and Python, their existing directories, to which the browser tests (D-81) add one of their own, and the names `*.test.mjs` and `test_*.py`. Every `*.test.mjs` file under `tests/` is selected by `npm test`, and the gate's runner, `.the-way/gate/run_tests.py`, runs each directory that holds a `test_*.py` file git tracks, so a new `test_*.py` file runs once git tracks it. A test that runs the built game, whether it checks what the game computes or what it draws, is a Node test named `*.test.mjs`, because the mutation tests of the simulation (D-94) see no Python test; the Python tests are the tests of files, configuration, git, processes and containers and the test of `simulation-isolation` (D-393).”
- D-390 — Who starts Docker Desktop when a test of the gate needs a Docker daemon that does not answer? (zostaje bez zmian): „A test of the gate that needs a Docker daemon, finding none answering on a computer that has Docker Desktop, starts Docker Desktop and waits until a daemon answers, for at most 3 minutes, in a run of the whole gate and in a run of one test file alike. The test is skipped only when no daemon has answered by then, and its message says that the start was tried and did not finish and what stays unchecked; once a start has not finished in its limit, every later test of that run that needs a daemon is skipped at once, with no new start. On a computer with no Docker Desktop, such as one running Linux or a container in a cloud, the test is skipped at once where no daemon answers, with a message that says what stays unchecked, and runs where a daemon answers. / In one run of the gate, whichever of its processes need a daemon, Docker Desktop is started at most once: a test that asks for a daemon while a start begun by another process of the run has not finished waits for that start, within its limit, and starts none of its own; where the process that began the start ended before it finished, the next test to ask starts Docker Desktop again.”
- D-94 — Where does loop2 use a mutation testing tool? (zostaje bez zmian): „Loop2 adopts StrykerJS for simulation, without a type-checking plugin, and the reviewer of the whole change runs it on what the change alters in that part: each whole function that holds a changed line, outside a function the whole statement, and a new file whole. The configuration lists every `tests/sim/*.test.mjs` file except `rules.test.mjs`. Browser-view joins by a change of this decision when a defect in calculating the drawing or lists passes through tests and review. / Each range the tool is given is written as `<from>-<to>`, a range of one line too, and where the change moves or weakens tests the ranges take in the code those tests hold as well. The run is left out only where data alone changed, with no logic, or where a human agreed in that request to leave it out.”
- D-429 — Do the results of the balance instrument's measurements enter the repository? (zostaje bez zmian): „The results of the measurements of the balance instrument do not enter the repository. The instrument prints each result, or writes it to the file that a flag of its command names, and writes no file into the repository of its own accord.”
- D-448 — How may a map differ from the map that opens it? (zostaje bez zmian): „A map may differ from the map that opens it by its numbers alone, and it gives the next stage of the progression. Only a wall asks for something new that improves the result; a map may also bring a new rule into its solving condition, which every player meets — combat, a number of pieces of an item in the backpack, or work done on the map (D-136) — and such a map is neither a wall nor a map that differs by its numbers alone. / A map is harder than the map that opens it: measured with one character on both maps — the one the balance instrument's mode `progression` builds for the map that opens it, from what the maps before that one gave — the best reference program solves a smaller share of its map runs than of those of the map that opens it. A wall never refuses to be entered or solved for the lack of the thing it asks for. The maps before that one are those that stand before it in the order of the rows of the game maps' data, whether they open it or not. / The best reference program of a map and that of the map that opens it are each the best of the programs written for that map or for a map before it, as D-438 gives, so a program written for the map counts on it and not on the map that opens it.”
- D-483 — How many threads do the modes `progression` and `check-map` of the balance instrument count on? (zostaje bez zmian): „The modes `progression` and `check-map` of the balance instrument count by default on as many threads as the smaller of two numbers: the parallelism Node.js estimates for a program on the computer less one, and the free memory at the start of the command less 4 GB kept free, divided by 300 MB a thread and rounded down, a GB counted as 1024³ bytes and a MB as 1024² bytes; they count on one thread at least. The flag `--jobs N` of either mode sets exactly N threads, above the default number too, and where N is more than the threads the memory budget holds, the mode counts on N threads and writes on standard error a warning of how many threads the budget holds and how many were given. Each of the two modes writes on standard error one line with the number of threads it counts on.”
- D-199 — What does the screen Postać show of character skills? (zostaje bez zmian): „A numerical branch gives „teraz {wartość} → po kupnie {wartość}” and, on a line of its own, its price „cena {cena}”, while a branch whose data give no number gives the price and omits numerical before-and-after values. A fully bought branch keeps its present value if numerical and omits the next value and price. A unit after a number that inflects takes its Polish form by the value shown, „1 cios”, „4 ciosy”, „6 ciosów”, „3 obrażenia”, „5 obrażeń”, the forms standing in the data of the branch, and a unit that does not inflect, such as „min” or „energii natury”, stays one form.”
- D-562 — What do the branches of the craftsman's four trees give, and at what prices? (treść zostaje; w *Verification* znika „which no test holds yet” przy gałęziach, które dostają test): „Each rank of a branch of „Wytwarzanie broni” gives the effect below, and the ranks of a branch cost the points listed, in order: „Mocne wiązanie” +5 blows that a weapon the game's data mark for binding withstands, prices 1, 1, 2; „Naprawa”, which opens „Napraw — {rzecz}” (D-145), price 3; „Ostra krawędź” +2 damage of every weapon made, price 2. / „Sprawne ręce” stands in each of the trees of weapons, of tools and of clothing and takes 2 minutes off the making of an item whose making the game's data count to that tree, prices 1, 2. / Each rank of a branch of „Wytwarzanie narzędzi” gives: „Wytrzymałe narzędzia” +5 uses that a hatchet or a flint withstands, prices 1, 1, 2; „Ostrzenie”, which opens „Naostrz — {narzędzie}” (D-561), price 3; „Ostrzejsze narzędzia” +1 minute by which a hatchet or a flint shortens its action, prices 2, 2. / Each rank of a branch of „Wytwarzanie ubrań” gives: „Ciepły splot” +2 percentage points of the insulation of a piece of clothing, prices 1, 1, 2; „Trwałe szwy” +120 minutes that a piece of clothing is worn before it breaks, prices 1, 2; „Łatanie”, which opens „Załataj — {ubranie}” (D-561), price 3; „Mocna tarcza” +5 blows that a shield withstands, price 2. / Each rank of a branch of „Krzesanie ognia” gives: „Wprawne krzesanie” −1 minute of „Skrzesaj — ognisko” and of every „Skrzesaj — {rzecz}”, never below one game minute, prices 1, 1, 1; „Oszczędne krzesanie” +25 percentage points of the chance that a finished „Skrzesaj” takes no use of the flint (D-561), prices 1, 1; „Sucha hubka”, with which „Skrzesaj — ognisko” uses up no sticks, price 3. / „Mocne wiązanie” and „Sprawne ręce” take their targets from the game's data — the mark of binding of an item and the pairs of an action and a target that grow the tree — and not from names of items in the code, so a later item of these trees gets them by a row of data. „Mocne wiązanie” adds its blows to a piece at its making (D-473), and so does every other branch here that raises a number of a piece. These numbers stand in the data of the character skills (D-18).”

## Settlements to record

Candidates: 4 shown, 3 accepted — 2026-12-24

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Prośbę o scalenie sprawdza na GitHubie kilka maszyn naraz, najwyżej 4 na prośbę, każda swoją częścią `npm test`, a zadanie `tests` przechodzi tylko wtedy, gdy każda część się wykonała i przeszła. | decision | *Questions to settle* 1 | czy końcowe zadanie oblewa przy części pominiętej albo anulowanej i na ile części wolno dzielić |
| 2 | Części `npm test` razem dają cały przebieg: żaden plik testów ani sprawdzenie nie zostaje poza częściami. | invariant | *Questions to settle* 1; *To do* 2 | czy nowy plik testów, którego nie obejmuje żadna część, ma zatrzymać przebieg |
| 3 | Testy niezmienników idą w `npm test` w kilku procesach, z małą domyślną liczbą procesów i ustawieniem, które ją zmienia, bo na tym komputerze pracuje naraz kilka sesji. | decision | *Questions to settle* 2 | czy brać domyślnie wszystkie rdzenie |

## Out of scope

- Kod gry i jej dane (`src/`); przyspieszenie samych przejść map przez zmianę funkcji gry.
- Treść istniejących testów poza `tests/quality/test_ci_workflow.py`, `tests/quality/test_test_gate.py` i ich pomocnikiem `tests/quality/gate_fixture.py`; nowe przypadki wolno dopisywać.
- Przyspieszenie StrykerJS na dużych zmianach: the task about gaps in tests after review, in the author's backlog.
- Czas wdrożenia na serwer po scaleniu.

## Podjęcie

```text
/the-way-refine-task the task's note in the author's backlog — zadanie: loop2: szybsze sprawdzenia przed scaleniem i brakujące testy podglądów
```

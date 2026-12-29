---
title: "loop2: luki w testach po przeglądzie, część niezależna od nowych map"
status: draft
created: 2026-12-22
updated: 2026-12-29
tags: [zadanie]
related: "a note in the author's private notes"
---

## Po co to

- **Jak jest dziś:** część testów nie złapałaby usterki albo mówi o sobie nieprawdę, a decyzje liczą na testy na Windowsie, których końcowe sprawdzenie nie uruchamia.
- **Kto to odczuwa:** agenci i recenzenci.
- **Co jeśli nic:** luka wyjdzie dopiero przy usterce.

# Luki w testach po przeglądzie, część niezależna od nowych map

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Kilka testów loop2 przechodzi mimo usterki, której miały pilnować, a kilka nazw, komentarzy i zapisów fundamentu mówi o testach nieprawdę, więc agent i recenzent ufają ochronie, której nie ma.

### To do

Testy, które nie łapią usterki:

1. `tests/quality/test_docker_gate.py`: test łapie zniknięcie limitu czasu na samo polecenie `docker desktop start` (`START_COMMAND_LIMIT` w `scripts/docker_gate.py`), gdy to polecenie wisi (loop2#89-3).
2. `tests/view/send-card.test.mjs`, funkcja `holdFrames`: zwolnienie wstrzymanych klatek pada, gdy żadna klatka nie została wstrzymana (loop2#177-15).
3. `tests/view/body-row-motion.test.mjs`: test napisu z ciosem pada przy każdym przesunięciu napisu, jakkolwiek zapisanym (`margin-bottom`, `inset`, `scale`, `rotate`), bo klatki ruchu napisu zmieniają tylko `opacity`, i przy znikaniu skokami zamiast płynnie (`steps(…)`, `step-start`, `step-end`, także wpisanymi w klatkę), poza ograniczonym ruchem, gdzie `step-end` zostaje wymagany (loop2#179-5).
4. `tests/view/tutorial-campfire-editing.test.mjs`: test pada, gdy krok samouczka o ognisku przestaje dostawać otwarty wybór czynności jako miejsce, które ma omijać; dziś sprawdza tylko znacznik na wyborze (loop2#223-6).
5. `tests/quality/test_function_and_file_size.py`: kontrola podkłada za długą funkcję także w `scripts/` i w każdym katalogu narzędzi agentów, który D-425 obejmuje po punkcie 10, więc wyłączenie limitu dla któregokolwiek z nich oblewa test (loop2#154-5, loop2#155-5).
6. Test postaci na ekranie Postać (D-445) obejmuje wstrzymane przejście mapy, a test okna końca przejścia (D-323) naciska Escape po błędzie, którego gra nie obsłużyła. Jeśli któryś przypadek już stoi, opis prośby go wskazuje.
7. Zachowania czytania starych zapisów gry, które https://github.com/mariusznazar/loop2/pull/233 („Minor findings”, punkt 2) zostawił bez testu: każde zepsuć ręcznie i dopisać test tam, gdzie żaden dzisiejszy nie pada. Najpierw te, których usterka zepsułaby albo zgubiła coś z zapisu gracza. Są to:
    - `at < seen` w `src/browser/sim/carried-save.ts`;
    - `ownerPlace` w `src/browser/sim/carried-closing.ts`;
    - sztuka, której rodzaj nie zgadza się z zapisanym;
    - umiejętność zapisana pod kluczem, którego gra już nie ma;
    - `judgingResets` w `src/browser/sim/carried-team.ts` i `changedSlots` w `src/browser/sim/carried-closing.ts`;
    - przeniesiona gra po konflikcie z serwerem;
    - pozycje wypraw;
    - czekająca wprawa;
    - zmienione nazwy w pełnych dokumentach zapisu;
    - selektor, którym `closeSentence` w `src/browser/view/page-places.ts` wybiera, dokąd wraca fokus po „Zamknij”: zepsuć każdą jego część osobno; sam powrót fokusu na ekran sprawdza już `tests/view/page-carried-save.test.mjs`.
8. Testy przyrządu balansu, na najmniejszych danych (https://github.com/mariusznazar/loop2/pull/263, „Minor findings” 1 i 2; loop2#197-3): `check-map` pisze na wyjściu błędów linię o liczbie wątków, a przy zbyt dużym `--jobs` ostrzeżenie; domyślna liczba wątków bierze się z liczby procesorów i wolnej pamięci komputera; polecenie uruchomione z `--out` zapisuje wynik do podanego pliku na dysku; wystarczy jeden, tani tryb, bo zapis jest wspólny dla wszystkich, w `main()` w `balance/cli.mjs`. *Verification* decyzji D-483 i D-429 nazywa to, czego po tej zmianie nadal nie trzyma żaden test.

Kod narzędzi:

9. Tryby `progression` i `check-map` przyrządu balansu biorą domyślnie najwyżej 8 wątków: najmniejszą z liczb procesorów bez jednego, wątków mieszczących się w pamięci i 8, a co najmniej 1. `--jobs N` działa jak dziś. Zmieniają się D-483, `threadPlan` w `balance/threads.mjs` i jej testy, pomoc polecenia oraz obie kopie skilla `loop2-balance`. D-483 mówi, że 8 pochodzi z jednego pomiaru na jednym komputerze (F-30).
10. ESLint obejmuje skrypty skilla `loop2-scene-art` w obu kopiach, `.claude/skills/loop2-scene-art/` i `.agents/skills/loop2-scene-art/`, tym samym zestawem reguł co skrypty skilla grania, a z nim limit rozmiaru funkcji i pliku. Zmieniają się `eslint.config.mjs`, testy, które pilnują zasięgu, D-29 i D-425 (loop2#142-5).
11. `scripts/build.mjs`, `scripts/kitchen-sink.mjs`, `scripts/test-node-file.mjs`, `scripts/local-start.mjs` i `scripts/audit_dependencies.py` spełniają niezmienniki `node-script-rules` i `python-script-rules`: import nic nie robi, a nieznany argument kończy się odmową. `scripts/test-node-file.mjs` przyjmuje jedną ścieżkę pliku, nie tylko `*.test.mjs`, bo `tests/view/memory-limit.test.mjs` podaje mu `tests/view/memory-limit-child.mjs`. Dotychczasowe wywołania działają bez zmian. Oba testy tracą oznaczenie oczekiwanej porażki, *Violated* obu niezmienników mówi `no`, a `guidelines/coding-node-script.md` i `guidelines/coding-python-script.md` nie mówią już, że test nie zatrzyma pliku łamiącego regułę (F-26).

Zapisy fundamentu i przewodnika:

12. D-413 mówi stan faktyczny w *Rationale* i *Rejected*: końcowym sprawdzeniem jest GitHub na Linuksie, pełny przebieg na Windowsie nie jest wymagany i może go nie być przez wiele zmian, a ścieżki Windowsa sprawdzają tylko uruchamiane lokalnie pojedyncze testy i sama praca na tym komputerze. Zapis nie obiecuje, że Windowsa sprawdzi następny cykl (F-21).
13. D-422 zostawia test bez zmian i podaje prawdziwy powód: sprawdzenie wywołania działa na obu systemach, na których biegną testy, a uciętej odpowiedzi na Windowsie nie widać. Nie mówi już, że końcowe sprawdzenie biegnie na Windowsie (F-22).
14. Test `test_production_account_configuration_is_fixed` w `tests/invariants/test_loop2_host_sharing.py` przywołuje niezmiennik `account-email-via-outsider`, a jego *Method* mówi `test` (F-28).
15. Część `balance-tools` stoi w *Part* niezmienników `ruff-source-rules`, `ruff-source-format` i `document-test-memory-limit`, w *Scope* decyzji D-30, D-433, D-268, D-74 i D-89 oraz w zdaniach wiążących D-30 i D-433, które wyliczają części, razem z cytatem D-433 w `tests/quality/test_quality_invariants.py` (F-29, loop2#155-4).
16. `guidelines/testing.md`, pola *Files* przepisów „unit test” i „integration test”: każdy plik testów należy do jednego przepisu, według znaczeń z `foundations/glossary.md`. Dziś `tests/view/own-save-server.test.mjs` należy do obu, a `tests/balance/cli.test.mjs`, `tests/balance/check-map.test.mjs`, `tests/balance/overlay.test.mjs` i `tests/sim/carried-save.test.mjs` czytają albo zapisują pliki z danymi testu i stoją jako jednostkowe. Przepis jednostkowy mówi jednym zdaniem, że wczytanie stylów gry nie robi testu integracyjnym; robi to odczyt albo zapis danych testu, uruchomienie procesu albo sprawdzanie samych plików repozytorium, jak w `tests/sim/rules.test.mjs`. Sprawdzić tak samo pozostałe pliki `tests/sim/`, `tests/view/` i `tests/balance/`, które importują `node:fs`, `node:child_process` albo `node:worker_threads` (loop2#155-6, https://github.com/mariusznazar/loop2/pull/234).

Nazwy i komentarze testów, które mówią nieprawdę:

17. Zmieniają się tylko słowa, a sprawdzenia zostają, poza jednym wskazanym niżej:
    1. `tests/view/character-gear.test.mjs`: nazwa testu „the blows left of a club…” i komentarz nad nim mówią, że granica patyka idzie za umiejętnościami, a test sprawdza granicę z danych (loop2#190-10).
    2. `tests/view/character-gear.test.mjs`: komentarz „a slot that nothing fits (the second hand, the head, …)” wymienia miejsca, z których każde ma już swój przedmiot (loop2#194-7).
    3. `tests/view/rule-panel-descriptions.test.mjs`: nazwa z „no window of a rule holds one”, choć gra nie ma okna reguły (loop2#221-4).
    4. `tests/view/rule-pick-view.test.mjs` i `tests/view/rule-editing-place.test.mjs`: „They stand against no code yet” i numery kawałków planu (loop2#221-8).
    5. `tests/view/condition-window.test.mjs`: sprawdzenie, że nie ma `.combiner-pill`, nie może się nie udać, bo tej nazwy nie ma w grze; znika (loop2#221-8).
    6. `tests/view/condition-window.test.mjs`: komentarz „which D-306 names as a violation”; D-306 podaje ten przeskok jako odrzuconą drogę (loop2#211-5).
    7. `tests/sim/archetypes.test.mjs`: linie `decision:` przy nazwach postaci wskazują zdania, których test nie sprawdza; linia dostaje zdanie, które test sprawdza, a gdy takiego nie ma, znika (loop2#231-8).

### Acceptance criteria

- Każdy test zmieniony albo dodany w punktach 1–8 raz widziano z porażką na celowo zepsutym kodzie.
- `npm run build`, `npm test -- <plik>`, `npm run local` z `--stop` i strona kitchen-sink działają po zmianie z punktu 11 tak jak przed nią.

### Questions to settle

- 1. Czy skrypty rysujące obrazki (skill `loop2-scene-art`, dwie kopie) mają przechodzić ESLint?
  - Answer: a — objąć obie kopie.
  - Not chosen:
    - b, dopisać w D-29, że brak jest nadal przyjęty — nieznana nazwa w skrypcie dalej przejdzie bez sygnału
  - Source: doradca dnia, sesja „Pętla /doradca-dnia”, za Mariusza, 2026-12-29; Mariusz nie potwierdził osobno: „1 a”. Słaby punkt pokazany przy pytaniu: każda przyszła poprawka idzie do obu kopii.
- 2. Czy pomiar map ma domyślnie brać najwyżej 8 wątków, i czy zapisać to teraz?
  - Answer: a — domyślnie najwyżej 8 już w tym zadaniu, które wchodzi po zadaniu o pomiarze na GitHubie i bierze D-483 w stanie, który tamto zostawi. Bez osobnego pomiaru; potwierdza go pełny pomiar na końcu projektu 3.
  - Not chosen:
    - b, zmienić dopiero po pełnym pomiarze — do tego czasu pomiar bez `--jobs` zajmuje prawie cały komputer
    - c, nie zmieniać — ok. 3,3 GB pamięci więcej bez zysku w czasie
  - Source: doradca dnia, sesja „Pętla /doradca-dnia”, za Mariusza, 2026-12-29; Mariusz nie potwierdził osobno: „2 a; to zadanie wchodzi po pomiarze na GitHubie; bierze D-483 w stanie, który tamto zostawi, i dopisuje tylko limit 8”. Słaby punkt pokazany przy pytaniu: 8 pochodzi z jednego pomiaru na krótkich porcjach.
- 3. Co z niedokończonym sprawdzianem psującym kod na czytaniu starych zapisów gry?
  - Answer: b — tylko lista zachowań z punktu 7, ręcznym psuciem; bez przebiegu narzędzia.
  - Not chosen:
    - a, także jeden przebieg narzędzia do 15 minut na czytaniu programów i wypraw — wyjątek od zasady przyjętej tego samego dnia, że narzędzie rusza przy zmianie reguł gry
    - c, odpuścić — luka wyjdzie przy zepsutym zapisie gracza
  - Source: doradca dnia, sesja „Pętla /doradca-dnia”, za Mariusza, 2026-12-29; Mariusz nie potwierdził osobno: „3 b; Mariusz przyjął dziś węższą zasadę narzędzia i nie robimy od niej wyjątku. Lista ok. 10 zachowań sprawdzona ręcznym psuciem, testy na to, co przejdzie; najpierw to, co mogłoby zepsuć zapis gracza”
- 4. Co z punktami o czasie testów i narzędzia psującego kod?
  - Answer: a — oba punkty zamknięte wynikiem z logów GitHuba (Context); czas narzędzia ogranicza już D-94.
  - Not chosen:
    - b, przyspieszyć tu czytanie zapisu w kodzie gry — ryzyko dla zapisów graczy i konflikt z potrawami, jeśli podnoszą wersję zapisu
    - c, zmierzyć narzędzie w 4 procesach — wymaga wolnego komputera, a zasada i tak ucina przebieg po 15 minutach
  - Source: doradca dnia, sesja „Pętla /doradca-dnia”, za Mariusza, 2026-12-29; Mariusz nie potwierdził osobno: „4 a”. Słaby punkt pokazany przy pytaniu: każda nowa wersja zapisu dokłada ok. minuty liczenia.
- 5. Czy przejrzeć linie `decision:` w testach zapisu gry?
  - Answer: b — świadomie pominięte.
  - Not chosen:
    - a, przejrzeć 203 linie w 13 plikach — zysk nieznany, a pliki zmieniają też potrawy
  - Source: doradca dnia, sesja „Pętla /doradca-dnia”, za Mariusza, 2026-12-29; Mariusz nie potwierdził osobno: „5 b; zysk nieznany, a pliki zmieniają też potrawy. Zapisz jako świadomie pominięte”
- 6. Dopisać testy przyrządu balansu czy nazwać ich brak w D-483 i D-429?
  - Answer: a — dopisać testy na najmniejszych danych.
  - Not chosen:
    - b, tylko nazwać braki w obu wpisach — usterka dalej przejdzie
  - Source: doradca dnia, sesja „Pętla /doradca-dnia”, za Mariusza, 2026-12-29; Mariusz nie potwierdził osobno: „6 a”. Słaby punkt pokazany przy pytaniu: testy uruchamiają polecenie, więc trochę wydłużą przebieg.
- 7. Co zostaje w notatce na czas po nowych mapach?
  - Answer: b — trzy punkty stoją w a note in the author's private notes, bez osobnej notatki.
  - Not chosen:
    - a, osobna notatka — mała i leży blisko tamtego zadania
  - Source: doradca dnia, sesja „Pętla /doradca-dnia”, za Mariusza, 2026-12-29; Mariusz nie potwierdził osobno: „7 b; przenieś trzy punkty do zadanie_loop2_pomiary_po_projekcie_3.md”
- 8. Co z testem, gdy ręczne psucie z punktu 7 pokaże prawdziwą usterkę gry?
  - Answer: a — test nie wchodzi; prośba opisuje usterkę i sposób jej odtworzenia, a poprawka z testem idzie jako osobne zadanie. Usterkę, która psuje albo gubi zapis gracza, sesja zgłasza doradcy dnia od razu.
  - Not chosen:
    - b, test jako oczekiwana porażka — w repozytorium zostaje wyjątek, który trzeba potem zdjąć
    - c, poprawka w tym zadaniu — zadanie o testach zmienia kod gry i może zderzyć się z potrawami
  - Source: doradca dnia, sesja „Pętla /doradca-dnia”, za Mariusza, 2026-12-29; Mariusz nie potwierdził osobno: „1 a; usterkę, która psuje albo gubi zapis gracza, sesja zgłasza doradcy dnia od razu, nie dopiero w opisie PR, a ja od razu ruszam osobną poprawkę”. Słaby punkt pokazany przy pytaniu: bez testu w repozytorium nic o usterce nie przypomina.
- 9. Czy test ekranu, który z plików wczytuje tylko style gry, jest jednostkowy?
  - Answer: a — tak, bo style są częścią gry, a nie danymi testu.
  - Not chosen:
    - b, każdy odczyt pliku robi test integracyjnym — ok. 50 testów ekranów zmienia przepis, choć sprawdzają logikę widoku
  - Source: doradca dnia, sesja „Pętla /doradca-dnia”, za Mariusza, 2026-12-29; Mariusz nie potwierdził osobno: „2 a”. Słaby punkt pokazany przy pytaniu: uzasadnienie D-81 mówi szerzej o danych w plikach, więc granicę mówi przewodnik.

## Context

- Materiał: `a note in the author's private notes`, grupa R-2 oraz F-21, F-22, F-26, F-28, F-29, F-30; the note on krytyka decyzji, punkty 24 i 25. Miejsca sprawdzono na `main` e78eadf3c, 2026-12-29.
- Wybór Mariusza z 2026-12-22 przy F-21 i F-22: zapisać stan faktyczny; przy F-26, F-28, F-29 i F-30: według zaleceń przeglądu.
- Już zrobione na `main`, więc poza zadaniem: wpisy w rejestrze losowych porażek (loop2#159-1), `.gitattributes` dla `.github/workflows/**` (loop2#170-1), porównanie map z wprawą mapy otwierającej (loop2#184-1) i komentarz o Skraju lasu (loop2#184-3), „Obchód” na nieznaną rzecz (loop2#183-8), przebieg narzędzia psującego kod z ustawieniami projektu (https://github.com/mariusznazar/loop2/pull/282) i zasada, kiedy go uruchamiać (https://github.com/mariusznazar/loop2/pull/292).
- loop2#231-12: gra ma już trzy archetypy, a `tests/sim/archetype-meeting.test.mjs` sprawdza osobno spotkanie kucharza i rzemieślnika, więc pominięcie archetypu przy porównaniu oblewa test (wniosek z lektury, bez psucia kodu).
- loop2#157-1 i loop2#97-6: nikt nie zapisał nazwy testu, który padł, więc nie ma czego wpisać do rejestru.
- Pięć skryptów z punktu 11 potwierdziło uruchomienie sprawdzenia z obu testów 2026-12-29; pozostałe skrypty w `scripts/` spełniają reguły.
- Kopia, na której test importuje skrypt, nie ma `node_modules`, więc statyczny import pakietu też łamie regułę (`guidelines/coding-node-script.md`, „Import niczego nie robi”).
- Na komputerze pracuje naraz kilka sesji. Większe paczki testów i pomiarów idą tylko przez wspólną kolejkę: `python .runs/heavy/heavy.py of the main checkout -- <polecenie>`, w 2 procesach.
- Czas testów, z logów GitHuba (https://github.com/mariusznazar/loop2/actions/runs/52502523402): testy Node to razem ok. 2500 s liczenia, czyli z rachunku ok. 21 minut w 2 procesach i ok. 10 w 4. Testy pól zapisu to ok. 880 s z tego.
- Pomiar wątków: 14 porcji na sekundę na 8 wątkach i 13 na 19 (skill `loop2-balance`, sekcja „Timing”).
- Próba ESLint z zestawem `recommended` na skryptach `loop2-scene-art`, 2026-12-29: 11 plików w każdej kopii, 0 zgłoszeń; w kopii `.claude` żadna funkcja ani plik nie przekracza limitu D-425.
- Potrawy kucharza (gałąź `task/potrawy-kucharza`) mogą zmieniać te same testy zapisu; kto scala się drugi, bierze `main`.
- `foundations/decisions.md` zmieniają równolegle inne zadania. Zadanie zmienia istniejące wpisy.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- D-29 — Which rules check TypeScript and JavaScript? (zmienia się: dochodzą `.claude/skills/loop2-scene-art/` i `.agents/skills/loop2-scene-art/`, według punktu 10, razem ze zdaniem *Rejected*, które podaje te skrypty jako powód odmowy; zestaw reguł zostaje): „Every application, script and test TypeScript and JavaScript file of browser-view, simulation, account-server, build-tools, balance-tools and deployment, and every JavaScript file of agent-workflow under `.claude/hooks/`, `.claude/skills/loop2-play/` and `.agents/skills/loop2-play/`, passes local pinned ESLint 10.12.0 run with `--max-warnings 0` on `eslint.config.mjs`, which applies @eslint/js 10.0.1 `recommended` and, for TypeScript, typescript-eslint 8.71.2 flat `recommendedTypeChecked` unchanged, with globals 17.13.0 and TypeScript API 6.0.2 for the parser while application compilation stays on TypeScript 7, all within the one shared npm package and lockfile. That configuration sets `linterOptions.noInlineConfig`, so an inline configuration comment fails the check, and ignores only dependencies, generated files, the submodule and temporary work results, while the check runs with an empty bulk-suppressions file of its own, so an `eslint-suppressions.json` in the repository hides no report; a test keeps its file patterns to that scope, asking ESLint which rules each file of the scope receives and comparing them with the sets of @eslint/js and typescript-eslint themselves, and review keeps its rules to those sets. Changing the rule set takes a human-accepted change of this decision.”
- D-30 — Which Python rules block a change? (zmienia się: `balance-tools` w zdaniu wiążącym i w *Scope*): „Every `.py` and `.pyi` file Ruff finds in browser-view, simulation, account-server, build-tools, deployment, agent-workflow and test-helpers passes local pinned Ruff 0.17.1 run with `--config ruff.toml --ignore-noqa`, where `ruff.toml` requires that version, turns preview off, excludes the submodule and temporary work results and selects the complete default nonpreview set minus `PLW1510`, `I001`, `ISC004`, `UP031`, `RUF059`, `PIE808`, `RUF007`, `RUF012`, `PLR0402`, `FURB167`, `RUF100`, `SIM117`, `FURB192`, `SIM102`: the remaining 393 rules block and these fourteen rules remain examples. The explicit configuration file holds for every file whatever other Ruff configuration stands in the repository, and no suppression comment takes effect. Changing that set takes a human-accepted change of this decision.”
- D-74 — When are tests on generated inputs considered? (zmienia się: tylko *Scope*, dochodzi `balance-tools`): „Tests on generated inputs are considered only when the task author names a game rule and a concrete risk from combinations of inputs that a few readable examples do not adequately protect. That task chooses the tool and settles its maintenance cost.”
- D-81 — At which levels do loop2 tests stand? (zostaje; dotyczy jej punkt 16): „Loop2 tests stand at four levels: unit test and integration test as defined in its glossary, smoke test in its ordinary meaning, and browser test, which drives the built game with its server in a real browser and serves only what no lower level shows. A smoke test starts the built application through its entry point or a container and checks readiness or a simple response, without proving a complete game journey; a level follows the resources exercised, not the test directory.”
- D-89 — Who revisits a deliberate testing exclusion? (zmienia się: tylko *Scope*, dochodzi `balance-tools`): „For a change touching a category deliberately left without tests, its author and reviewer check the category's condition of return, including complete player journeys, whole-screen comparisons and real browser events, focus and SVG.”
- D-94 — Where does loop2 use a mutation testing tool? (zostaje; dlatego punkt 7 idzie ręcznym psuciem, bez przebiegu narzędzia): „Loop2 adopts StrykerJS for simulation, without a type-checking plugin, and runs it where a change alters a rule of the game there, that is a condition, a threshold or a calculation, and, on code with such rules, before that code is moved; a change of data, texts or screens alone brings no run. A run takes each altered statement whole and only the test files that concern it, and a run before a move takes the code being moved. / The reviewer of the whole change runs the tool once for a request, and whoever moves such code runs it on that code before the move. A run takes at most 15 minutes, its initial test run included: where the code to run does not fit, the run starts with the places where an error would be most dangerous and the report names what it left out, and a place that only slow tests hold the reviewer may break by hand at a few points. What a run shows guides the reviewer and is no condition of the merge, so a part left out asks for no agreement of a human and does not enter „Needed from you”. / In this loop2 departs from WAY-253 of the-way, under which the agent that reviews a slice, a fix of findings or a correction runs the tool too. / The configuration takes in every `tests/sim/*.test.mjs` file except `rules.test.mjs` with one pattern and gives the initial test run of the tool a limit of 60 minutes. Each range the tool is given is written as `<from>-<to>`, a range of one line too. Browser-view joins by a change of this decision when a defect in calculating the drawing or lists passes through tests and review. / The initial test run takes several test files at once, as many as the field `concurrency` of the configuration gives processes. Each mutant is tried with its test files in the order the TAP runner of the tool lists them.”
- D-268 — What keeps a test on a document imitation from taking the machine's memory? (zmienia się: tylko *Scope*, dochodzi `balance-tools`): „A test file under `tests/` loads a document imitation only through the harness `tests/view/page-document.mjs`, takes from it an `assert` that builds no message of Node's and puts no value on its error, never `node:assert`, and runs under the limit the harness starts first: 2 GiB of its process's memory, read every 100 ms by a worker thread that above it writes one sentence to standard error and kills the process. A file outside `tests/` that loads a document imitation imports `tests/view/memory-limit.mjs` first and starts that limit before it loads the imitation. That limit on the process of each file, and no count of files on an imitation, keeps those files from taking the machine's memory; a test file on an imitation that the limit kills though none of its cases runs away, or memory running away in a test on none, reopens how the limit is held.”
- D-323 — What does the game do, and what does the player read, after an error that no code of the game handled? (zostaje; dotyczy jej punkt 6): „After an error that no code of the game handled, an exception or a rejected promise, the game state held in the page changes no more until the page is reloaded, and saving goes on as D-207, D-208 and D-97 give it, sending the last whole game state from before the error, which it reads without a new reading of the clock; the page builds no game until it is reloaded, so a sign-in, whatever load or kept game state it leads to, stays at the waiting screen with the sentence, and the catch-up of D-247 and the send of the state kept by D-211 do not run. Until the page is reloaded the sentence „Coś w grze się zepsuło — odśwież stronę.” stands once, in `warning`: on a screen with the header, a game screen or a waiting screen, in the row under the menu bar beside the sentence of a failed save, on the screen of the login card in the card under the form, and, where React takes the card down, alone in the card's place (D-262), and at the waiting screen where a sign-in after the error stays it stands alone, with no „Sprawdzanie logowania…” beside it. The page writes the line of the error as D-253 gives it. / After an error that no code of the game handled, every decision about the game that goes on gives way to this one. / After an error that no code of the game handled, whether the end-of-run window is open stays a memory of the page as D-371 gives it: the window opens of itself once the scene's effect of a death or a completion has played (D-311), at every entering of the screen of an ended map run, and at „Koniec przejścia”. „✕” and Escape of the window close nothing after the error, and the question „Zapisać, odrzucić, wrócić?” is neither asked nor closed after it, „Koniec przejścia” included, so a window once open stays open until the page is reloaded, standing while the player is on the screen of the map run and no question stands.”
- D-390 — Who starts Docker Desktop when a test of the gate needs a Docker daemon that does not answer? (zostaje; dotyczy jej punkt 1): „A test of the gate that needs a Docker daemon, finding none answering on a computer that has Docker Desktop, starts Docker Desktop and waits until a daemon answers, for at most 3 minutes, in a run of the whole gate and in a run of one test file alike. The test is skipped only when no daemon has answered by then, and its message says that the start was tried and did not finish and what stays unchecked; once a start has not finished in its limit, every later test of that run that needs a daemon is skipped at once, with no new start. On a computer with no Docker Desktop, such as one running Linux or a container in a cloud, the test is skipped at once where no daemon answers, with a message that says what stays unchecked, and runs where a daemon answers. / In one run of the gate, whichever of its processes need a daemon, Docker Desktop is started at most once: a test that asks for a daemon while a start begun by another process of the run has not finished waits for that start, within its limit, and starts none of its own; where the process that began the start ended before it finished, the next test to ask starts Docker Desktop again.”
- D-413 — How does CI check a pull request into `main`? (zmienia się: *Rationale* i *Rejected* według punktu 12; zdania wiążące zostają): „On every pull request into `main`, GitHub Actions runs the one command of tests on Linux machines, divided between them as D-950 gives, and gives its result in a job named `tests`, a name that stays as it is, and no other checking command stands beside it. The workflow starts on the event `pull_request`, never on `pull_request_target`, and its token only reads and it holds no secret. No text of the request stands in a command, and no step or job lets a failing run pass. / The actions stand at the commits of their releases. A job that runs the one command has `.the-way` at the commit the gitlink of the repository records and never moves it to a branch of the-way, the whole history of the request's branch and of `main`, `refs/remotes/origin/HEAD` naming `main` before the one command runs, the Python that `.the-way/.python-version` declares, the Node.js release that `engines` of `package.json` asks for, and a time limit. The steps before the one command only set the machine up.”
- D-422 — How is the guard that keeps a failed renewal from destroying an answer that has ended tested? (zmienia się: powód, także w zdaniu wiążącym, według punktu 13; wybór i test zostają): „The case "a failed renewal after an answer that has ended writes one line of the session and calls no destroy on the response" of `tests/http.test.mjs` checks the call of `destroy` on the response and not its effect, because the cut of an answer cannot be seen on Windows, where the gate runs. For that case alone, this departs from the rule of the testing template D-73 adopts that an assertion on a call stands only for an effect visible outside the product.”
- D-425 — How large may a function and a file of the code be? (zmienia się: trzy katalogi narzędzi agentów stają się pięcioma, według punktu 10; progi i wyjątki zostają): „A function holds at most 200 lines of code and a file at most 800, lines counted without comments and blank lines and the lines of a nested function counted in the function that holds it. The limit on a function covers every file that ESLint checks under D-29 — the application, the scripts, the tests, the balance instrument, the JavaScript of the three agent-workflow directories D-29 names and the two root configuration files — and the limit on a file covers the same files outside `tests/`. / Two exceptions stand whole over a threshold and no other does: the function `accountRoutes` in `src/server/account-routes.ts`, which is the one function that registers the routes of the server, nearly all of its lines being functions nested in it, and the file `src/browser/sim/saved-game.ts`, which keeps the whole turning of a saved document into game state, or into a refusal, in one checked file at a trust boundary. Adding an exception takes a human-accepted change of this decision. / The rule runs as an ESLint run of its own, with the two size rules of ESLint alone, apart from the run on `eslint.config.mjs` that D-29 holds; that run leaves the rule set of D-29 and its configuration as they are, and is no change of D-29.”
- D-429 — Do the results of the balance instrument's measurements enter the repository? (zmienia się: tylko *Verification*, według punktu 8): „The results of the measurements of the balance instrument do not enter the repository. The instrument prints each result, or writes it to the file that a flag of its command names, and writes no file into the repository of its own accord.”
- D-433 — How is Python formatted? (zmienia się: `balance-tools` w zdaniu wiążącym i w *Scope*): „Every `.py` and `.pyi` file Ruff finds in browser-view, simulation, account-server, build-tools, deployment, agent-workflow and test-helpers stands as local pinned Ruff 0.17.1 leaves it with `ruff format` run with `--config ruff.toml`. `ruff.toml` sets the line width 100, which the rule SIM401 of the linter reads too, leaves every other setting of the formatter at its default and leaves Markdown out of the formatting, so that the formatter reads only the Python files the linter of D-30 reads. Changing a setting of the formatter takes a human-accepted change of this decision. / No such file carries a comment `fmt: off`, `fmt: on`, `fmt: skip`, `yapf: disable` or `yapf: enable`.”
- D-445 — How does the figure of a character stand on the screen Postać? (zostaje; dotyczy jej punkt 6): „In the tab „Wyposażenie” of the screen Postać (D-446), in the middle of the tiles of the slots of the gear (D-461), stands the figure of the character: the same picture as that character in the picture band of Siedziba (D-389), at twice its size, moving in its frames of standing at the scene's fixed beat with no loop of drawing and standing still under the system's setting for reduced motion. It stands whatever the character does — in the camp, in a manual map run going, paused or ended, and in an earning loop — always in the same pose, with no clearing under it, on the flat background of its area. It is a picture, not a control, taking no click and no key, hidden from readers of the screen, with no text on it or over it. / The figure wears what the character has on its gear, as in the scene (D-540), and changes at once when the player puts an item on or takes it off.”
- D-483 — How many threads do the modes `progression` and `check-map` of the balance instrument count on? (zmienia się: domyślnie najwyżej 8 wątków, według punktu 9, na treści, którą zostawi a note in the author's private notes): „The modes `progression` and `check-map` of the balance instrument count by default on as many threads as the smaller of two numbers: the parallelism Node.js estimates for a program on the computer less one, and the free memory at the start of the command less 4 GB kept free, divided by 300 MB a thread and rounded down, a GB counted as 1024³ bytes and a MB as 1024² bytes; they count on one thread at least. The flag `--jobs N` of either mode sets exactly N threads, above the default number too, and where N is more than the threads the memory budget holds, the mode counts on N threads and writes on standard error a warning of how many threads the budget holds and how many were given. Each of the two modes writes on standard error one line with the number of threads it counts on.”
- D-537 — Which file is the exemplar for the Node.js scripts of `scripts/`? (zostaje; dotyczy jej punkt 11): „The exemplar for kind `node-script` is `scripts/measure-passwords.mjs`, and its kind guidelines are read before adding or changing a file of that kind. A file of the kind is each `.mjs` file directly in `scripts/`, whether a command run from the console or a module that only offers functions, and whatever it builds, deploys or starts.”
- D-538 — Which file is the exemplar for the Python scripts of `scripts/`? (zostaje; dotyczy jej punkt 11): „The exemplar for kind `python-script` is `scripts/test.py`, and its kind guidelines are read before adding or changing a file of that kind. A file of the kind is each Python script in `scripts/`, whether a command run from the console or a module that only offers functions.”

## Settlements to record

Candidates: 5 shown, 5 accepted — 2026-12-29

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | ESLint sprawdza też skrypty skilla `loop2-scene-art` w obu kopiach. | sentence of D-29 | *Questions to settle* 1 | czy objąć jedną kopię, czy obie |
| 2 | Limit rozmiaru funkcji i pliku obejmuje też skrypty skilla `loop2-scene-art`, bo idzie za zasięgiem ESLinta. | sentence of D-425 | *Questions to settle* 1; *To do* 10 | czy limit rozmiaru zostaje przy trzech katalogach narzędzi agentów |
| 3 | Pomiar map bierze domyślnie najwyżej 8 wątków, a `--jobs` ustawia dowolną liczbę jak dotąd. | sentence of D-483 | *Questions to settle* 2 | czy limit 8 dotyczy też `--jobs` |
| 4 | Końcowym sprawdzeniem jest GitHub na Linuksie, a pełnego przebiegu na Windowsie może nie być przez wiele zmian. | sentence of D-413 | *To do* 12; Mariusz, 2026-12-22, decyzja przy F-21: „zapisać stan faktyczny”. Nie wybrano: wymagać lokalnego pełnego przebiegu przy zmianach narzędzi i wdrożenia — 17–26 minut w takim cyklu i wyjątek od the-way | czy obiecać, że Windowsa sprawdzi następny cykl |
| 5 | Test nieudanego odnowienia sesji sprawdza wywołanie, bo działa tak samo na obu systemach, na których biegną testy. | sentence of D-422 | *To do* 13; Mariusz, 2026-12-22, decyzja przy F-22: „zapisać stan faktyczny”. Nie wybrano: osobne sprawdzenie uciętej odpowiedzi na Linuksie — jeden przypadek więcej i zmiana decyzji | czy dopisać test uciętej odpowiedzi na Linuksie |

## Out of scope

- Ponowny pomiar czasu testów, czas krótkiego pomiaru nowych map i potwierdzenie 8 wątków: a note in the author's private notes, punkty 6–8.
- Przegląd linii `decision:` w testach zapisu gry (loop2#227-7), świadomie pominięty: pytanie 5.
- Przebieg StrykerJS na czytaniu starych zapisów gry: pytanie 3.
- Kod gry (`src/`). Usterkę gry znalezioną przy psuciu kodu cykl opisuje w prośbie razem ze sposobem odtworzenia, a nie poprawia i nie dodaje dla niej testu (pytanie 8). Gdy usterka psuje albo gubi zapis gracza, sesja od razu pisze o niej do sesji „Pętla /doradca-dnia”, a gdy tej sesji nie ma, do Mariusza.
- Szukanie przyczyn losowych porażek z `tests/flaky-tests.md`.
- Pozostałe nieaktualne opisy: a note in the author's private notes.

## Podjęcie

```text
/the-way-implement-task the task's note in the author's backlog — zadanie: loop2: luki w testach po przeglądzie, część niezależna od nowych map
```

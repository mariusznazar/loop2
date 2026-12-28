**State: ready** — the change passed its reviews; two items below under "Fix or let through" wait for your answer, and the run of CI on the last commit is the final gate.

## What you will see

The tool that breaks the game's code on purpose, to see whether the tests notice, now finishes its first run of all tests much sooner: it runs the test files in 4 processes at once instead of one after another. Measured on the same computer at similar load, that first run fell from 14 minutes 34 seconds to 4 minutes 15 seconds, and at heavier load from 26 minutes 29 seconds to 8 minutes 22 seconds. The test of the fields of the saved game is now one file for the current version of the save and one for each older version from 26 to 34, and a small test fails, naming the version, when a new older version has no file. Nothing in the game changes.

The whole run is not always shorter. A broken version of the code that no test catches still runs all its test files one after another, so on a range with several such versions the run still takes about 23 minutes, and one larger range was stopped unfinished after 30 minutes.

### Underneath

A small add-on to the tool's test runner changes only how the first run is carried out; the order of tests for each broken version stays as it was. The limit of time for one broken version was raised to stay no shorter than before.

## For you to decide

### Needed from you

none

### Fix or let through

1. The task asked to show that the old and the new setup give the same result for every broken version of the code that carries an older save into the game. That was shown for 90 broken versions, all with the same result: 32 of the checker of a player's program and 58 of the code that carries a save (the kept copy, the Understanding and what was seen, the assigned programs and the hints). The other 618 of the 676 broken versions of that code were not compared, so the criterion is met only in part. If the new setup missed one of them, whoever runs the tool later would see a gap in the tests as covered or uncovered differently than before; the game itself is not affected. Comparing the rest in this request costs an estimated 8 hours or more of the computer and a round of review; undoing it, nothing. Making a task of it costs that time later; undoing it, nothing. Letting it through costs nothing now and leaves that risk; undoing it, nothing. I recommend letting it through, since the test of the fields was moved without a change of its checks and 90 of 90 agree. Its weak point: the compared parts are a small share of the code, so a difference in another part would not have been seen. Compare the rest in this request, make a task of it, or let it through? (Checks, 2)
2. A run of the tool on changed game code is still long: the longest in this work was stopped unfinished after 30 minutes, beside runs of another session that were not counted. Whoever reviews a change of the game waits for it, and may lose the result. A task could be "loop2: the tool tries the broken versions that survive the tests faster", starting by finding out whether the test files of one broken version can run side by side, which is not known; the broken versions themselves already run 4 at once. Making the task costs a later session; undoing it, nothing. Not making it costs nothing now, and each such run goes on taking 15 to 30 minutes or more; undoing it, nothing. I recommend making it, since the wait it leaves falls on every review of a change of the game. Its weak point: most of that time may be unavoidable without dropping tests. Make a task of it?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

3. The limit of time for one broken version is now a fixed value of 155 seconds plus what the tool adds per test, taken from the longest overhead measured before the change. On a computer busier than any measured here the old limit could have been longer.
4. The add-on relies on two internal methods of the tool's test runner, so an upgrade of the tool can break it; a test that runs the real tool would show it. The other way was a copy of more of the tool's code, which would drift from it.
5. The number of processes must be a whole number: a percentage, which the tool itself allows, is refused with a message.
6. A new fact was written into the foundation: the tool tries a broken version with its test files one after another and stops at the first file that fails. It is why the order of the tests had to stay.
7. The map of the parts of the product gained one line, for the new test of the add-on.
8. The test that guards reading an older save was moved and split into files, with the same checks. Two new tests now hold the two new sentences of the decision on the tool.

## Cost

About 4 hours 25 minutes of working time, about 4 hours 5 minutes of it waiting for tests and runs of the tool; 31.1 million tokens, 25.6 million of them on Claude Opus 5.6 and 5.5 million on Claude Sonnet 5.6. Three rounds of review: the whole change, the fix of its one minor finding, and the step that compares the foundation with the code. The table of stages is in the record linked under "Course of the cycle". Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing in this request waits for them.

## How to merge

Merge with a merge commit, which keeps the commits; the link to the record survives only then.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — zmiana przeszła przeglądy; dwa punkty niżej w części „Poprawić albo przepuścić” czekają na Twoją odpowiedź, a ostateczną bramką jest przebieg CI na ostatnim commicie.

## Co zobaczysz

Narzędzie, które celowo psuje kod gry i patrzy, czy testy to zauważą, dużo szybciej kończy pierwszy przebieg wszystkich testów: puszcza pliki testów w 4 procesach naraz zamiast po kolei. Pomiar na tym samym komputerze przy podobnym obciążeniu: z 14 min 34 s na 4 min 15 s, a przy większym obciążeniu z 26 min 29 s na 8 min 22 s. Test pól zapisu gry to teraz osobny plik dla bieżącej wersji zapisu i po jednym dla każdej starszej od 26 do 34, a mały test nie przechodzi i podaje numer wersji, gdy starsza wersja nie ma swojego pliku. W grze nic się nie zmienia.

Cały przebieg nie zawsze jest krótszy. Zepsuta wersja, której żaden test nie wykrywa, dalej przechodzi przez wszystkie swoje pliki testów po kolei, więc na zakresie z kilkoma takimi wersjami przebieg nadal trwa około 23 minut, a jeden większy zakres przerwano po 30 minutach bez wyniku.

### Pod spodem

Mały dodatek do części narzędzia, która uruchamia testy, zmienia tylko sposób wykonania pierwszego przebiegu; kolejność testów przy każdej zepsutej wersji zostaje. Limit czasu jednej zepsutej wersji podniesiono, żeby nie był krótszy niż przed zmianą.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić albo przepuścić

1. Zadanie wymagało pokazania, że stare i nowe ustawienie dają ten sam wynik dla każdej zepsutej wersji kodu, który przenosi starszy zapis do gry. Pokazano to dla 90 zepsutych wersji, wszystkie z tym samym wynikiem: 32 ze sprawdzania programu gracza i 58 z kodu przenoszenia zapisu (zachowana kopia, Zrozumienie i to, co widziane, przypisane programy, podpowiedzi). Pozostałych 618 z 676 zepsutych wersji tego kodu nie porównano, więc kryterium jest spełnione częściowo. Gdyby nowe ustawienie którąś przepuściło, ktoś puszczający narzędzie później zobaczyłby inną ocenę ochrony testami niż dawniej; sama gra na tym nie cierpi. Porównanie reszty w tej prośbie to szacunkowo co najmniej 8 godzin komputera i runda przeglądu; cofnięcie nic nie kosztuje. Zadanie na to kosztuje ten czas później; cofnięcie nic. Przepuszczenie nic dziś nie kosztuje i zostawia to ryzyko; cofnięcie nic. Polecam przepuścić, bo test pól przeniesiono bez zmiany sprawdzeń i 90 na 90 się zgadza. Słaby punkt: porównana część to mały wycinek kodu, więc różnicy gdzie indziej nie byłoby widać. Porównać resztę w tej prośbie, zrobić z tego zadanie czy przepuścić? (Checks, 2)
2. Przebieg narzędzia na zmienionym kodzie gry dalej jest długi: najdłuższy w tej pracy przerwano po 30 minutach bez wyniku, obok przebiegów innej sesji, których nie liczono. Czeka na niego przegląd każdej zmiany gry i może stracić wynik. Zadanie mogłoby brzmieć „loop2: narzędzie szybciej sprawdza zepsute wersje, które przeżywają testy” i zacząć od ustalenia, czy pliki testów jednej zepsutej wersji mogą iść równolegle, czego nie wiadomo; same zepsute wersje idą już po 4 naraz. Zadanie kosztuje późniejszą sesję; cofnięcie nic. Bez zadania dziś nic nie płacisz, a takie przebiegi dalej trwają 15–30 minut albo dłużej; cofnięcie nic. Polecam zrobić zadanie, bo to czekanie dotyka każdego przeglądu zmiany gry. Słaby punkt: większości tego czasu może się nie dać skrócić bez rezygnacji z testów. Zrobić z tego zadanie?

### Akceptujesz, scalając

Scalenie przyjmuje poniższe punkty; jeśli któryś Ci nie pasuje, napisz który.

3. Limit czasu jednej zepsutej wersji ma teraz stałą część 155 sekund, wziętą z największego narzutu zmierzonego przed zmianą. Na komputerze bardziej obciążonym niż w pomiarach dawny limit mógłby być dłuższy.
4. Dodatek opiera się na dwóch wewnętrznych metodach narzędzia, więc jego aktualizacja może go zepsuć; pokaże to test uruchamiający prawdziwe narzędzie. Inną drogą było skopiowanie większej części kodu narzędzia, który by się z nim rozjechał.
5. Liczba procesów musi być liczbą całkowitą: procent, który samo narzędzie dopuszcza, jest odrzucany z komunikatem.
6. W fundamencie doszedł fakt: narzędzie sprawdza zepsutą wersję plikami testów po kolei i kończy na pierwszym, który padnie. Dlatego kolejność testów musiała zostać.
7. Mapa części produktu dostała jedną linię, na nowy test dodatku.
8. Test pilnujący odczytu starszego zapisu został przeniesiony i podzielony na pliki, z tymi samymi sprawdzeniami. Dwa nowe testy trzymają dwa nowe zdania decyzji o narzędziu.

## Koszt

Około 4 godziny 25 minut pracy, z tego około 4 godziny 5 minut czekania na testy i przebiegi narzędzia; 31,1 mln tokenów, w tym 25,6 mln na Claude Opus 5.6 i 5,5 mln na Claude Sonnet 5.6. Trzy rundy przeglądu: cała zmiana, poprawka jej jednej drobnej uwagi i krok porównujący fundament z kodem. Tabela etapów jest w zapisie cyklu podlinkowanym w „Course of the cycle”. Zostały katalogi wcześniejszych zadań, bo skrypt nie umiał stwierdzić, że nie są już potrzebne; nic w tej prośbie na nie nie czeka.

## Jak scalić

Scal commitem scalającym, który zachowuje commity; tylko wtedy link do zapisu cyklu przetrwa.

</details>

## Technical changes

The first run of the tool in several processes and the split of one test file, so that one long file no longer holds up the run.

- `a2df1f73`: the test of the fields, one file per older version of the save (26 to 34), shared code in `tests/sim/carried-fields-fixture.mjs`, and `tests/sim/carried-fields-versions.test.mjs`, which reads the versions from `SAVED_GAME_VERSION`.
- `2089d44e`: `scripts/stryker/parallel-tap-runner.mjs` (overrides `run` and `runFile` of the TAP runner), `stryker.config.json` (`timeoutMS` 155000), `tests/mutation-test-runner.test.mjs`, the guidelines and D-94.
- `902fb55f`: a quoted sentence in the new test.
- `8e5230b5`: fix of the one minor finding of the review of the whole change: a failed first run no longer waits for the test files already started.
- `6bb1ac9c`: the return step: one environment fact, named in D-94.

## Checks

The evidence is below; the full gate ran only in CI.

1. **Final gate:** the CI run on the last commit of this branch; its result is added here once it ends. No full gate ran on the computer of the cycle, and the new test of the add-on has run on Windows only until that CI run.
2. **Same result for every broken version (in part):** `stryker.js run --mutate <range>` on the base commit and on the change, compared by file, place, mutator and replacement: `program-check.ts:143-183` (32) and `carried-save.ts:501-514,606-633,660-691` (58), 81 killed, 7 survived, 1 without coverage, 1 runtime error on both sides, 0 different, exit 0. Not compared: 618 of the 676 mutants of `carried-save.ts`. The review ran `openedMaps` and `carriedSave` (49 mutants, 47 killed, 2 survived) on the new setup only.
3. **The test of the fields still fails:** a version 30 made to lose the hints fails naming the four hint fields; a skipped field made to change the outcome fails naming it.
4. **First run, 4 processes:** before 26 min 29 s, after 8 min 22 s (CPU 47 % and 55 %, free memory 8.9 and 8.7 GB); before 14 min 34 s, after 4 min 15 s (CPU 36 % and 34 %, free 16.0 and 16.4 GB). On 25 mutants of `carried-save.ts` the whole run fell from 15 min 20 s to 6 min 53 s.
5. **Focused checks on the computer, exit 0:** `tests/mutation-test-runner.test.mjs` (3 pass), the field test files (12 pass), the quality tests, `foundation_check.py` (0 errors), `check_instructions.py` (0 errors).
6. **Own-work check:** the author named the order of the tests of one broken version as the weakest point; a test compares a whole run with the package's own runner. No walk: no behaviour a user sees changes.
7. **Long runs of the tool** (on the commits of this branch and its base, other gate runs not counted): 26 min 29 s, 24 min 4 s, 24 min 13 s, 23 min 11 s, 22 min 43 s, 23 min 13 s, 22 min 34 s (the review), and two stopped unfinished after 30 minutes: the old setup on `program-check.ts`, later repeated whole, and the new setup on 83 mutants of `carried-save.ts`, then split.
8. **Description and record:** the form check and the private paths check of this description exit 0.
9. **Directories of earlier tasks left standing:** `piec-rzemieslnika` (`task/piec-rzemieslnika`: uncommitted changes, commits not on origin, branch not merged), `testy-karty-i-python` (`task/testy-karty-i-python`: uncommitted changes), `base` (detached: a base copy named for no task).

## Foundation entries

The entries this change writes or changes.

- D-94, row 1: the first test run of the tool takes as many test files at once as `concurrency` gives, and each broken version meets its test files in the order the tool's runner lists them.
- `stryker-mutant-first-failure`, the cycle's: the tool's runner tries a mutant with its test files one after another and, unless bail is disabled, runs none after the first that fails; named in *Based on* of D-94.
- Part map, `build-tools`, the cycle's: the file `tests/mutation-test-runner.test.mjs`.
- Invariant test `saved-game-reader`: moved and split, not weakened. Two tests added with a line `decision:` for D-94.

## Minor findings

One comment says slightly more than the code does; it harms nothing.

- `scripts/stryker/parallel-tap-runner.mjs:19`, the review of the fix: the comment says "No further file starts then", but one more file can start after the failure; the tool ends that process with the others.

## Findings outside the task's scope

One gap in the tests that is older than this change.

- `src/browser/sim/carried-save.ts:647`, the review of the whole change: no test sees that an opened map that is no text marks the list as unreadable (the mutant `read = true` survives); such a document would lose the entry with the player not told.

## Course of the cycle

- **Task and sources:** make the mutation tool finish sooner without changing its results; independent task, approved document dated 2026-12-27, on the base `e93e1c49`, where the save version is 35, so the older versions are 26 to 34.
- **Process pin:** `bc3ad67ededbeea53e6687c27bc387b96603abf7`, not moved.
- **Spec:** none; the task left no open design choice.
- **Route:** one author without a plan, on Claude Opus 5.6.
- **Plan:** none.
- **Choices:** two recorded in the questions table of the record.
- **Blocking findings left:** none.
- **Record:** added after the request opens.

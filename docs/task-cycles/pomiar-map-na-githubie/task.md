---
title: "loop2: pomiar map liczy się na GitHubie, a nie na komputerze Mariusza"
status: draft
created: 2026-12-29
updated: 2026-12-29
tags: [zadanie]
related: "the project's note"
---

## Po co to

- **Jak jest dziś:** każda zmiana map albo liczb gry uruchamia na komputerze Mariusza długi pomiar, który rozgrywa mapy setki razy. Zajmuje jedno z trzech miejsc we wspólnej kolejce, a inne sesje czekają.
- **Kto to odczuwa:** wszystkie sesje, które w tym czasie chcą puścić testy; Mariusz, bo mniej prac może iść naraz.
- **Co jeśli nic:** nowe mapy maga, mapy kucharza i zmiana mrozu będą czekać jedna na drugą przy pomiarach.

# loop2: pomiar map liczy się na GitHubie, a nie na komputerze Mariusza

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Długi pomiar map ma się dać policzyć poza komputerem Mariusza, żeby nie zajmował miejsca we wspólnej kolejce, na które czekają testy innych sesji.
- Wynik ma być taki sam jak na komputerze dla tego samego commita i tych samych ziaren.

### To do

1. Dodać zlecenie GitHub Actions uruchamiane wyłącznie ręcznie, które na podanej gałęzi uruchamia pomiar postępu map (`npm run --silent balance -- progression`) na jednej zwykłej maszynie linuksowej, na 4 wątkach, z limitem 6 godzin.
   1. Zlecenie ma jedno pole tekstowe na flagi polecenia `progression`. Puste pole oznacza szybki pomiar wszystkich map. Wpisane `--jobs` zastępuje domyślne 4 wątki; `--out` i `--saved` zlecenie odrzuca z jasnym komunikatem, bo plik wyniku ustala samo, a zapisane wyniki przepadłyby razem z maszyną.
   2. Treść pola trafia do polecenia przez zmienną środowiskową i listę argumentów, nigdy przez wklejenie w skrypt powłoki.
   3. Zlecenie ma tylko prawo odczytu repozytorium (`contents: read`) i nie używa żadnego sekretu.
   4. Kilka pomiarów może iść naraz; nowy nie przerywa trwającego.
2. Oddać do pobrania ze zlecenia nietknięty plik wyniku przyrządu, a obok niego osobny plik z pełnym identyfikatorem zmierzonego commita, użytymi flagami, czasem polecenia pomiaru i tym, co przyrząd wypisał na wyjście błędów (tam szybki pomiar podaje odciski). Gdy przyrząd kończy się błędem, zlecenie kończy się błędem, a jego komunikat widać w logu.
3. Dopisać do `.claude/skills/loop2-balance/SKILL.md`, jak zamówić pomiar na GitHubie, poczekać na niego i pobrać wynik, oraz zasadę wyboru miejsca:
   1. Domyślnie pomiar `progression` liczy się na GitHubie.
   2. Na komputerze liczy się, gdy GitHub nie działa, oraz gdy od ostatniego pomiaru zapisanego na komputerze kod gry używany w przebiegu mapy i kod przyrządu są te same, a zmieniły się tylko mapy albo programy. Pełny pomiar zawsze idzie na GitHub. Pomiar na komputerze, który trwa dłużej niż 15 minut, sesja przerywa i zamawia na GitHubie.
   3. Gałąź bez pliku zlecenia trzeba najpierw połączyć z `main` i wypchnąć.
   4. Pobrany pełny pomiar wszystkich map trafia do `.runs/pomiary/full/progression-<commit>.txt` w głównym katalogu repozytorium; pomiar zawężony flagą `--maps` tam nie trafia.
   5. Poprawić każde inne zdanie tego skilla, które mówi co innego, w tym polecenia w rozdziałach o krótkim sprawdzeniu mapy i o pomiarze na końcu projektu.
4. Pokazać zgodność wyników: wykonać na GitHubie pełny pomiar commita `03cca193` z tymczasowej gałęzi (ten commit i na nim tylko plik zlecenia z wpisanym `--full`, usuwana po próbie) i porównać go z plikiem `the main checkout's .runs/pomiary/full/progression-03cca193.txt`.
   1. Wszystko nad dwiema końcowymi liniami z odciskami ma być identyczne co do znaku. Odcisk gry też ma być ten sam; odcisk przyrządu może się różnić, bo obejmuje wersję Node.js.
   2. Gdy pełny pomiar nie mieści się w 6 godzinach, cykl nie czeka na niego dłużej: porównuje szybki pomiar tego samego commita z najlepszymi wierszami i pozostałymi tabelami zapisanego pełnego i pisze o tym w opisie PR.
   3. Zmierzony czas podać w opisie PR i w rozdziale „Timing” skilla.

### Acceptance criteria

- Pomiar nie uruchamia się przy prośbie o scalenie ani przy wypchnięciu gałęzi.
- Tymczasowa gałąź z próby i jej uruchamianie po wypchnięciu nie trafiają na `main`.

### Questions to settle

- Czy pomiar dzieli się między kilka maszyn GitHuba, czy liczy go jedna?
  - Answer: jedna maszyna liczy cały pomiar na 4 wątkach, a przyrząd zostaje bez zmian.
  - Not chosen:
    - przebudowa przyrządu, żeby liczył na kilku maszynach — duże zadanie i ryzyko, że wynik po cichu zacznie się różnić
  - Source: doradca dnia za Mariusza, 2026-12-29, niepotwierdzone przez Mariusza: „1a”
- Które pomiary da się zamówić na GitHubie?
  - Answer: polecenie `progression` z dowolnymi jego flagami w jednym polu tekstowym. Pole trafia do polecenia przez zmienną środowiskową i listę argumentów, bo repozytorium jest publiczne; zlecenie ma najmniejsze uprawnienia i startuje tylko ręcznie.
  - Not chosen:
    - tylko dwa gotowe przyciski, szybki i pełny pomiar wszystkich map — krótki pomiar zmienionych map, najczęstszy, zostaje na komputerze
    - wszystkie polecenia przyrządu — sprawdzanie map z plików próbnych i tak nie zadziała, bo te pliki leżą poza gitem
  - Source: doradca dnia za Mariusza, 2026-12-29, niepotwierdzone przez Mariusza: „2a” i „pole z flagami trafia do polecenia przez zmienną środowiskową i listę argumentów, nie przez wklejenie w skrypt powłoki, bo repozytorium jest publiczne; zlecenie ma najmniejsze uprawnienia (contents: read) i startuje tylko ręcznie”
- Kiedy sesja liczy na GitHubie, a kiedy na komputerze?
  - Answer: domyślnie na GitHubie; na komputerze tylko wtedy, gdy zapisane wyniki skracają pomiar do paru minut albo GitHub nie działa.
  - Not chosen:
    - sesja wybiera sama — bez reguły zapewne zostanie przy komputerze i kolejka się nie zwolni
  - Source: doradca dnia za Mariusza, 2026-12-29, niepotwierdzone przez Mariusza: „3a”
- Po czym sesja poznaje, że zapisane wyniki skracają pomiar i wolno liczyć na komputerze?
  - Answer: po tym, co się zmieniło: liczy na komputerze, gdy od ostatniego pomiaru zapisanego na komputerze kod gry używany w przebiegu mapy i kod przyrządu są te same, a zmieniły się tylko mapy albo programy. Pełny pomiar zawsze idzie na GitHub. Pomiar na komputerze, który trwa dłużej niż 15 minut, sesja przerywa i zamawia na GitHubie.
  - Not chosen:
    - próba z limitem 5 minut przy każdym pomiarze — każda nieudana próba zajmuje na ten czas miejsce w kolejce
    - zawsze GitHub, komputer tylko gdy GitHub nie działa — strojenie jednej mapy czeka za każdym razem na pomiar od zera
  - Source: doradca dnia za Mariusza, 2026-12-29, niepotwierdzone przez Mariusza: „1 a” i „gdy pomiar na komputerze trwa dłużej niż 15 minut, sesja go przerywa i zamawia na GitHubie”
- Co znaczy „taki sam wynik” i czym zadanie to pokazuje?
  - Answer: jeden pełny pomiar commita `03cca193` na GitHubie, porównany z zapisanym plikiem z komputera, identyczny co do znaku w tabelach i zdaniach. Gdy nie mieści się w 6 godzinach, cykl porównuje szybki i zapisuje to w opisie PR.
  - Not chosen:
    - tylko szybki pomiar — nie sprawdza programów, które odpadają po drodze
    - bez porównania — różnica między Linuksem a Windowsem wyszłaby dopiero przy strojeniu map
  - Source: doradca dnia za Mariusza, 2026-12-29, niepotwierdzone przez Mariusza: „4a” i „gdy pełny pomiar nie mieści się w 6 godzinach, cykl nie czeka na niego: porównuje szybki i zapisuje to w opisie PR”

## Context

- Przyrząd mierzy mapy jedna po drugiej, bo każda następna dostaje postać zbudowaną z tego, co dały mapy przed nią (`.claude/skills/loop2-balance/SKILL.md`, rozdział „Threads”).
- Krótki pomiar zmienionych map w PR 290 trwał na komputerze Mariusza do 28 min 57 s.
- Pełny pomiar 24.12.2026 zajął około 15 000 sekund pracy procesora przy 29 mapach; dziś map jest 42.
- Czas na GitHubie jest oszacowany, nie zmierzony: szybki około godziny, pełny 2–4 godziny.
- Na GitHubie każdy pomiar liczy od zera, bo zapisane wyniki leżą tylko na komputerze.
- Zwykła maszyna GitHuba dla repozytorium publicznego ma 4 procesory i 16 GB pamięci, a jedno zlecenie może trwać do 6 godzin (dokumentacja GitHuba, strony „GitHub-hosted runners” i „Actions limits”, odczyt 2026-12-29); jej użycie jest bezpłatne (fakt `github-actions-public-runs-free`).
- Przyrząd sam wybrałby na takiej maszynie 3 wątki (liczba procesorów mniej jeden), stąd jawne `--jobs 4`.
- Uruchamianie na żądanie działa dopiero, gdy plik zlecenia jest na `main` (dokumentacja GitHuba, „Manually running a workflow”, odczyt 2026-12-29); dlatego próba z punktu 4 idzie z tymczasowej gałęzi, na której zlecenie startuje po wypchnięciu.
- Wzór przygotowania maszyny: `.github/workflows/tests.yml`; wzór testu, który czyta zlecenie jako tekst: `tests/quality/test_ci_workflow.py`.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- D-413, bez zmian: „On every pull request into `main`, GitHub Actions runs the one command of tests on Linux machines, divided between them as D-950 gives, and gives its result in a job named `tests`, a name that stays as it is, and no other checking command stands beside it.” Pomiar nie startuje przy prośbie o scalenie, więc tej zasady nie łamie. „The actions stand at the commits of their releases.” obowiązuje też nowe zlecenie.
- D-429, bez zmian: „The results of the measurements of the balance instrument do not enter the repository. The instrument prints each result, or writes it to the file that a flag of its command names, and writes no file into the repository of its own accord.”
- D-483, bez zmian: „The flag `--jobs N` of either mode sets exactly N threads, above the default number too”.
- D-980, bez zmian: „The full measurement plays every reference program it measures on every map it measures to the last seed, takes no saved result and saves none.”

## Settlements to record

Candidates: 2 shown, 2 accepted — 2026-12-29

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Pomiar postępu map da się zamówić ręcznie na GitHubie; liczy go w całości jedna maszyna, a wynik wraca jako plik. | decision | pytania „Czy pomiar dzieli się między kilka maszyn GitHuba, czy liczy go jedna?” i „Które pomiary da się zamówić na GitHubie?” | czy ciąć pomiar między maszyny i które polecenia przyrządu udostępnić |
| 2 | Pomiar `progression` liczy się domyślnie na GitHubie, a na komputerze, gdy GitHub nie działa albo gdy od ostatniego zapisanego tam pomiaru zmieniły się tylko mapy lub programy; pełny zawsze na GitHubie, a pomiar na komputerze dłuższy niż 15 minut sesja przerywa i zamawia na GitHubie. | skill or instruction file: `.claude/skills/loop2-balance/SKILL.md` | pytania „Kiedy sesja liczy na GitHubie, a kiedy na komputerze?” i „Po czym sesja poznaje, że zapisane wyniki skracają pomiar i wolno liczyć na komputerze?” | gdzie sesja ma liczyć pomiar |

## Out of scope

- Zwykłe sprawdzanie prośby o scalenie: pomiar do niego nie wchodzi.
- Usunięcie pomiaru na komputerze: zostaje jako druga droga.
- Przenoszenie zapisanych wyników pomiarów między komputerem a GitHubem.
- Przyspieszanie samego przyrządu i dzielenie jednego pomiaru między maszyny.

---
title: "loop2: testy na GitHubie znów kończą się w ok. 12 minut"
status: draft
created: 2027-01-01
updated: 2027-01-01
tags: [zadanie]
related: ["the project's note in the author's backlog", "the task of the measurements after project 3", "the earlier task of the save tests"]
---

## Po co to

- **Jak jest dziś:** testy przed scaleniem idą na czterech maszynach GitHuba, a każda zmiana czeka na najwolniejszą. Ostatnio trwała ona prawie 20 minut, pozostałe 7–12. Dwa testy padają czasem bez związku ze zmianą.
- **Kto to odczuwa:** każda sesja, która czeka na scalenie, i właściciel, który czeka na jej wynik.
- **Co jeśli nic:** każda nowa wersja zapisu gry jeszcze wydłuża czekanie, a losowa porażka każe puszczać wszystko od nowa.

# loop2: testy na GitHubie znów kończą się w ok. 12 minut

Status: ready for cycle
Project relation: independent
Defect introduced by: https://github.com/mariusznazar/loop2/pull/50 · https://github.com/mariusznazar/loop2/pull/156

## Description

### Need

- Żadna z czterech części testów na GitHubie nie trwa dłużej niż ok. 12 minut, a testy wykrywają te same błędy co dziś.
- Przebieg nie pada z przyczyn, które nie mają związku ze zmianą.

### To do

1. **Najdłuższy test trwa krótko.** Test „a journey is read alike under every version that holds one” (`tests/sim/carried-version-groups.test.mjs`, funkcja `checkJourneyIsReadAlike` w `tests/sim/carried-fields-fixture.mjs`) kończy się na GitHubie w ok. minutę, a każda nowa wersja zapisu dokłada najwyżej kilka sekund, licząc czas testu podzielony przez liczbę porównywanych wersji.
   - Po podziale na kilka testów liczy się suma ich czasów, a autor nowej wersji zapisu niczego nie dopisuje.
   - Zestaw dokumentów z podróżą i wersji zostaje. Miejsc spoza podróży test nie musi wyjmować, bo i dziś ich nie zgłasza.
   - Czas od 1 do 3 minut jest przyjęty tylko wtedy, gdy części mieszczą się w limicie, a opis prośby mówi, co zajmuje resztę.
2. **Równe części.** Po punkcie 1 udziały plików w `PARTS` (`scripts/test.py`) są przeliczone z czasów kilku przebiegów na GitHubie, jeśli któraś część przekracza 12 minut albo trwa o ponad 3 minuty dłużej od następnej. Części zostają cztery.
3. **Gra uruchomiona na komputerze (`npm run local`) nie zajmuje sama sobie portu.** `scripts/local-start.mjs` nigdy nie wybiera tego samego portu dla serwera gry i dla strony, którą otwiera przeglądarka. Nie podaje też adresu, gdy serwer gry nie wystartował, także wtedy, gdy port zajmuje sam ten start.
   - Testy sprawdzają oba zabezpieczenia osobno: dwa różne porty oraz brak adresu, gdy port serwera zajmuje ten sam proces. Każdy pada na kodzie sprzed poprawki.
4. **Budowa ponad 300 s.** Ustalić, dlaczego `test_game_code_importing_a_page_module_stops_the_build_by_its_name` (`tests/invariants/test_application_build_drawings.py`) raz nie skończył budowy w 300 s. Znaleziona przyczyna jest usunięta. Gdy leży poza repozytorium, na przykład w wolnej maszynie GitHuba, opis prośby podaje ją z dowodem i propozycją. Gdy się jej nie znajdzie, test dostaje wpis w `tests/flaky-tests.md` według D-432; niepotwierdzone podejrzenie to nadal „nie znaleziono”. W każdym z tych przypadków limit 300 s zostaje.

### Acceptance criteria

- Skrócony test wykrywa to, co dziś. Dowodem są celowe zepsucia czytnika starych zapisów (`src/browser/sim/carried-save.ts` i kod, którym czyta podróż), puszczone na starym i na nowym teście: przy każdym padają oba i oba nazywają to samo pole i tę samą wersję. Zepsucia nie zostają w repozytorium, a ich tabela stoi w opisie prośby. Na liście są co najmniej:
  - pole podróży gubione od jednej z wersji po 50 w górę;
  - pole podróży gubione tylko w jednej wersji, ze środka i osobno w bieżącej;
  - brak pola podróży, od którego czytnik rzuca błędem tylko w jednej wersji;
  - pole podróży czytane inaczej dopiero wtedy, gdy brakuje go w dokumencie.
- W dwóch kolejnych pełnych przebiegach na GitHubie na końcowym stanie zmiany żadna część nie trwa dłużej niż 12 min 30 s, licząc całą pracę maszyny razem z przygotowaniem. Gdy w jednym z nich jakaś część przekroczy ten czas, a jej testy trwały dłużej mniej więcej równo, czyli maszyna była wolna, rozstrzyga trzeci przebieg, a opis prośby podaje wszystkie trzy. Opis prośby podaje czasy czterech części i czas testu z punktu 1 przed zmianą i po niej.
- Żaden test nie ubywa z pełnego przebiegu; opis prośby podaje liczbę testów przed i po oraz wyjaśnia różnicę.
- Nie zmieniają się liczby gry, kształt ani wersja zapisu, katalog `balance/`, `tests/balance/` ani `tests/sim/reference-programs.mjs`. W `src/` nie zmienia się nic.

### Questions to settle

- 1. Czy przyspieszenie testów na GitHubie wydzielić z zadania o pomiarach gry?
  - Answer: a — osobne zadanie od razu, nie czeka na balans projektu 6. Warunki: skrócony test wykrywa to co dziś, z dowodem przez zepsucie kodu; żadna część nie trwa dłużej niż ok. 12 minut; liczby gry, kształt zapisu i katalog `balance` zostają. Słaby punkt: dodatkowy cykl i przegląd.
  - Not chosen:
    - b — zostawić w zadaniu o pomiarach — każda zmiana czeka po ok. 20 minut, aż skończy się balans i tamto zadanie
    - c — nic nie robić — czas dalej rośnie
  - Source: doradca dnia za właściciela, 2027-01-01: „3 a”; niepotwierdzone przez właściciela
- 2. Co, jeśli najdłuższy test nie zejdzie do minuty?
  - Answer: a — od 1 do 3 minut jest przyjęte, jeśli wszystkie części mieszczą się w limicie, a opis prośby mówi, co zajmuje resztę. Słaby punkt: test szybciej znów urośnie.
  - Not chosen:
    - b — minuta jest twarda — cykl może utknąć na samym teście, choć czekanie jest już krótkie
  - Source: doradca dnia za właściciela, 2027-01-01: „1 a”; niepotwierdzone przez właściciela
- 3. Co znaczy „ok. 12 minut” na część?
  - Answer: a — najwyżej 12 min 30 s całej pracy maszyny w dwóch kolejnych pełnych przebiegach, a przy wolnej maszynie rozstrzyga trzeci.
  - Not chosen:
    - b — średnia z trzech przebiegów najwyżej 12 min — pojedynczy przebieg może trwać dłużej, a jeden więcej kosztuje ok. 12 minut czekania
  - Source: doradca dnia za właściciela, 2027-01-01: „2 a […] Dzięki temu cykl nie stroi testów pod wolną maszynę”; niepotwierdzone przez właściciela

## Context

- Cały opis przyjął 2027-01-01 doradca dnia za właściciela; niepotwierdzone przez właściciela.
- Czasy na GitHubie (części 1, 2, 3, 4):

| Przebieg | 1 | 2 | 3 | 4 | Test z punktu 1 |
|---|---|---|---|---|---|
| 53205033993 | 6:51 | 8:09 | 19:50 | 11:33 | 756 s |
| 53197093231 | 8:49 | 10:04 | 14:04 | 8:25 | 521 s |
| 53181382501 | 7:19 | 10:39 | 14:53 | 8:33 | 556 s |

- Następne w trzeciej części są testy trwające 128–214 s każdy; dwa największe to „no value a document can hold, at any place of it, throws out of the load” (214 s) i jeden z trzech testów „…throws out of the carrying…” (211 s).
- Test z punktu 1 bierze każdy pełny dokument z podróżą i dla każdej wersji od 50 do bieżącej 57 wyjmuje po kolei każde miejsce dokumentu, a wynik porównuje z wersją 50. Wynik dla wersji 50 liczy za każdym razem od nowa, a porównanie pól spoza `game.journey.` odrzuca dopiero po policzeniu. Samo policzenie wersji 50 raz skraca go najwyżej niecałe dwa razy. Sąsiedni `checkGroupIsReadAlike` trwa kilkanaście sekund, bo wyjmuje tylko miejsca, do których czytnik zajrzał, po jednym na pole i wiele naraz. Test wszedł w commicie 639f2e60c.
- Port: w przebiegu 53115361659, pierwsza próba, część 1, serwer gry zgłosił `EADDRINUSE` na `127.0.0.1:44593`, a start podał adres `https://127.0.0.1:44593`, ten sam port. Z kodu: `freePort()` wybiera port serwera i go zwalnia, potem proxy dostaje od systemu dowolny wolny port, więc może dostać ten sam. `ownServerTakesConnection` uznaje wtedy połączenie z własnym proxy za dowód, że serwer działa, dlatego adres jednak się pokazuje, a test nie ponawia startu. Odtworzenia nie uruchamiano.
- Budowa: druga próba tego samego przebiegu, część 1. Plik z 14 testami trwał wtedy 378,5 s, a zwykle 107–138 s.
- Wcześniejsze skrócenie testów zapisu, https://github.com/mariusznazar/loop2/pull/323, ma w opisie tabelę celowych zepsuć, która może być wzorem.
- Obok pracuje the task of the balance of project 6, który zmienia `balance/`, `tests/balance/` i `tests/sim/reference-programs.mjs`.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Nowe decyzje, jeśli będą potrzebne, dostają numery od D-1670 do D-1674.

- D-950, bez zmian: „on several standard machines at the same time, at most 4 for one run, each running one part of `npm test`”.
- D-77, bez zmian: „The parts together are the full gate, and a new test file enters a part by where it stands, with no list of files to extend.”
- D-206, bez zmian: „A saved game state of an older version, from 24 up, is carried into the game in parts, for every player”.
- D-431, bez zmian; mówi o porcie zajętym przez inny program, a ten sam skutek ma być, gdy port zajmie sam start: „The start announces no address, passes no request of a browser to that program and tries no other port”.
- D-432, bez zmian: „A test that fails at random, with no change of the code behind the failure and with no cause found, has an entry in the register `tests/flaky-tests.md`, written in Polish.”
- Niezmienniki `saved-game-reader`, `gate-parts` i `local-start-access`, bez zmian.

## Settlements to record

Candidates: 0 shown, 0 accepted — 2027-01-01

none

## Out of scope

- Skracanie innych długich testów, o ile części mieszczą się w ok. 12 minutach.
- Pomiary gry; niesie je the task of the measurements after project 3.

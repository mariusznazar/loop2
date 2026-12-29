---
title: "loop2: pliki z zasadami gry nie zależą od siebie w kółko"
status: draft
created: 2026-12-29
updated: 2026-12-29
tags: [zadanie]
related: "the project's note"
---

## Po co to

- **Jak jest dziś:** 25 plików z zasadami gry tworzy jedną grupę, w której każdy zależy pośrednio od każdego, a po wejściu potraw kucharza będzie ich 27. W połowie grudnia nie było żadnej takiej grupy. Policzone parserem TypeScriptu 2026-12-29.
- **Kto to odczuwa:** każdy, kto dodaje mechanikę: zmiana w jednym pliku grupy może zepsuć dowolny inny, a sprawdzenie trwa dłużej.
- **Co jeśli nic:** gra działa, ale z każdą mechaniką grupa rośnie i trudniej ją rozdzielić.

## Słowa Mariusza

Z 2026-12-29: „mam wrażenie, że dodajemy bardso duzo różnych mechanik i robi się z tego powoli chaos, wolałbym to robić w bardziej uporządkowany sposób bo boję się, że zaraz w kodzie bedziemy mieli nierozwiazywalne spaghetti z setkami zależności”. Na propozycję porządków przed nowymi mechanikami odpowiedział „a”.

# loop2: pliki z zasadami gry nie zależą od siebie w kółko

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Każdy, kto dodaje mechanikę, potrzebuje plików z zasadami gry, które zależą od siebie tylko w jedną stronę, żeby zmiana w jednym z nich nie sięgała pośrednio dwudziestu sześciu pozostałych.

### To do

1. Przenieść funkcje, które zamykają kółka, do plików, w których nie zamykają żadnego, tak żeby w `src/browser/sim/` nie było grupy plików zależnych od siebie w kółko:
   1. `buyBranch` i `takeBackBranch` (kupno i cofnięcie rangi gałęzi) z `skills.ts`;
   2. `programById` i `sameData`, z jej pomocnikiem `isObject`, z `programs.ts`;
   3. `keptPieceByPiece` z `pieces.ts`.
2. Przepiąć na nowe miejsca wszystkie importy: w grze, w ekranach, w przyrządzie balansu, w testach i w skryptach skilli, bez zostawiania funkcji pod starym adresem.
3. Dodać do testów repozytorium sprawdzenie, które oblewa się, gdy pliki w `src/browser/sim/`, razem z `data/`, zależą od siebie w kółko, i wymienia wtedy te pliki oraz wszystkie połączenia między nimi. Liczy importy, które zostają w działającym kodzie; import samych typów pomija, także zapisany jako `type` przy pojedynczej nazwie.
4. Dopisać do `guidelines/coding-simulation-module.md` regułę, gdzie dochodzi nowa mechanika:
   1. Zasady mechaniki (kiedy odmawia, ile kosztuje, co zmienia) leżą w jej własnym pliku.
   2. Pliki wspólne dostają tylko wpis, który do niego odsyła. Dla nowej czynności są to: `types.ts` (jej kształt), `program.ts` (odmowa i cena), `program-check.ts` (sprawdzenie reguły), `activity-start.ts` (start) i `landing.ts` (skutek), a do tego dane gry w `data/`. Wpis to gałąź, która woła funkcję z pliku mechaniki, jak dziś `return cookingRefusal(run, action);` w `program.ts`.
   3. Mechanika, która nie jest czynnością, trzyma się tej samej zasady: pliki, w których musi zadziałać, tylko ją wołają.
   4. Plik mechaniki nie importuje pliku, który pośrednio importuje jego.
   5. Istniejących czynności reguła nie każe przepisywać.
5. Dopisać nowe pliki do tabeli „Files of this kind” w tych samych wytycznych, a nowy plik testu, jeśli powstanie poza `tests/sim/`, do właściwej części w `foundations/part_map.md`.

### Acceptance criteria

- `sweep` przed zmianą i po niej, według sekcji „A rebuild of the simulation” w `.claude/skills/loop2-balance/SKILL.md`, daje identyczne pliki wyników dla każdego programu wzorcowego na ziarnach 1–500.
- Treść przeniesionych funkcji jest taka sama jak przed przeniesieniem.
- Gdy pomiar map na GitHubie jest już w `main`, dwa pełne pomiary `progression --full` policzone tam, przed zmianą i po niej, są identyczne poza dwiema liniami odcisków. Gdy go tam nie ma, opis prośby o scalenie podaje, dlaczego wystarczył `sweep` (odpowiedź na pytanie 5).

### Questions to settle

1. Czy test liczy także importy samych typów?
   - Answer: nie, liczy tylko importy, które zostają w działającym kodzie.
   - Not chosen:
     - liczyć także typy — przebudowa typów w 98 plikach, także danych gry, których typy opisują się nawzajem; cofnięcie drogie
   - Source: doradca dnia, 2026-12-29, „1 a”; odpowiedź za Mariusza, niepotwierdzona przez niego
2. Czy test obejmuje same zasady gry, czy cały kod?
   - Answer: same zasady gry, `src/browser/sim/`.
   - Not chosen:
     - cały kod — trzeba by rozciąć także cztery pliki ekranów i sprawdzić je w przeglądarce
   - Source: doradca dnia, 2026-12-29, „2 a”; odpowiedź za Mariusza, niepotwierdzona przez niego
3. Jak daleko idzie porządek dla nowej mechaniki?
   - Answer: zasada w wytycznych kodu: zasady mechaniki w jej własnym pliku, w plikach wspólnych tylko wpis. Celem zadania jest „zasady w jednym pliku, wpisy w pięciu”, a nie jedno miejsce na wszystko.
   - Not chosen:
     - samo przecięcie i test — nic nie mówi, gdzie ma dojść nowa mechanika
     - jedna tabela czynności, w której każda ma razem odmowę, cenę, start i skutek — przepisanie głównych rozgałęzień dla wszystkich czynności naraz, zderzenie z równoległymi zadaniami, ryzyko zmiany zachowania i tempa pomiarów; cofnięcie drogie
   - Source: doradca dnia, 2026-12-29, „3 b”; odpowiedź za Mariusza, niepotwierdzona przez niego
4. Jedna paczka czy kilka i kiedy?
   - Answer: jedna, zaraz po scaleniu potraw kucharza, bez czekania na mróz; gałąź mrozu wciągnie potem `main`.
   - Not chosen:
     - trzy paczki, po jednej na przecięcie — trzy cykle z pełnymi testami, a test można włączyć dopiero po ostatniej
     - czekanie także na mróz — tak rekomendował agent; doradca wybrał start wcześniej
   - Source: doradca dnia, 2026-12-29, „4 a” i „cykl rusza zaraz po scaleniu potraw, bez czekania na mróz; mróz scali potem main”; odpowiedź za Mariusza, niepotwierdzona przez niego
5. Czym dowieść, że gra się nie zmieniła?
   - Answer: `sweep` przed zmianą i po niej oraz niezmieniona treść funkcji; pełne pomiary dodatkowo, jeśli da się je policzyć na GitHubie. `sweep` wystarcza, bo przenosi się sprawdzenie sposobu trzymania rzeczy, a nie kod zaklęć, a zaklinanie pokrywają zwykłe testy.
   - Not chosen:
     - dwa pełne pomiary na komputerze Mariusza — według skilla balansu jeden pełny pomiar trwał 34 min 45 s na 8 wątkach (14801 s pracy procesora) przy 29 mapach, a dziś jest ich 42; przy 2 procesach to szacunkowo ponad 2 godziny na pomiar, razem ponad 4
   - Source: doradca dnia, 2026-12-29, „5 a” i „jeśli pomiar na GitHubie będzie już scalony, puść dodatkowo dwa pełne pomiary tam (…) Jeśli nie, wystarczy a z zapisanym uzasadnieniem”; odpowiedź za Mariusza, niepotwierdzona przez niego

## Context

- Cykl startuje po scaleniu `task/potrawy-kucharza`, najlepiej przed tuszami, kuchnią polową i walką z zapowiedzią.
- Liczone na gałęzi `task/potrawy-kucharza`, commit `e10c8c8a4`, i na `main`, commit `e78eadf3c`; importy samych typów pominięte.
- Wśród 1368 deklaracji w `src/browser/sim/` żadne funkcje z różnych plików nie wołają się nawzajem w kółko. Kółka biorą się wyłącznie z tego, w którym pliku funkcja leży.
- Próbne przeniesienie funkcji z punktu 1, policzone bez zmiany kodu, zostawia zero grup na obu commitach. Policzono je dla trzech nowych plików: kupno rang, wyszukanie i porównanie programów, sposób trzymania rzeczy. Nazwy i układ nowych plików wybiera wykonawca.
- Bez `isObject` zostaje grupa trzech plików, bo `sameData` woła tę funkcję.
- Gdyby po scaleniu potraw albo innej zmiany doszło nowe kółko, punkt 1 obejmuje także jego przecięcie przez przeniesienie funkcji.
- Połowa grudnia bez żadnej grupy to także skutek tego, że plików było wtedy 51, a dziś jest 153: dzielenie dużych plików odsłoniło kółka, które wcześniej mieściły się w jednym pliku.
- Znana reszta: poza zasadami gry w kółko zależą od siebie jeszcze cztery pliki ekranów w `src/browser/view/`: `rule-pick.tsx`, `condition-field.tsx`, `tutorial-bracket.tsx`, `tutorial-layer.tsx`. Osobnego zadania nie ma; zdecyduje o nim doradca dnia po tym zadaniu.
- Jedna tabela czynności wraca do oceny, gdy Mariusz wybierze ze spisu mechanik uproszczenia: czynności będzie wtedy mniej i część naprawi się razem.
- Ciężkie polecenia na komputerze Mariusza idą przez kolejkę: `python .runs/heavy/heavy.py -- <polecenie>`, w 2 procesach.

- `sweep` nie wywołuje `takeBackBranch`; tę funkcję pokrywają testy, m.in. `tests/sim/take-back.test.mjs`.
- Pomiar na GitHubie dodaje osobne zadanie: osobne zadanie w backlogu autora.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- **D-04:** „Its simulation is a set of pure functions, of which those that pass game time take a game state and a span of game minutes and return the next game state together with the events it produced, and real time enters the simulation only as an argument.” Bez zmiany.
- **D-35:** „The exemplar for kind `simulation-module` is `src/browser/sim/game.ts`, and its kind guidelines are read before adding or changing a file of that kind.” Bez zmiany.
- **D-94:** „Loop2 adopts StrykerJS for simulation, without a type-checking plugin, and runs it where a change alters a rule of the game there, that is a condition, a threshold or a calculation, and, on code with such rules, before that code is moved”; „a run before a move takes the code being moved”. Bez zmiany; dotyczy funkcji przenoszonych w punkcie 1.
- **D-351:** „One invariant keeps every import of loop2's code within its part map”. Pilnuje połączeń między częściami, nie wewnątrz jednej; bez zmiany.
- **D-425:** „A function holds at most 200 lines of code and a file at most 800, lines counted without comments and blank lines and the lines of a nested function counted in the function that holds it.” Bez zmiany.

## Settlements to record

Candidates: 2 shown, 2 accepted — 2026-12-29

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Pliki z zasadami gry nie zależą od siebie w kółko; liczą się importy, które zostają w działającym kodzie, a importy samych typów nie | invariant | pytania 1 i 2 | czy liczyć importy typów i czy objąć ekrany |
| 2 | Zasady nowej mechaniki leżą w jej własnym pliku, a pliki wspólne dostają tylko wpis, który do niego odsyła | guidelines: coding | pytanie 3 | czy przepisać wszystkie czynności na jedną tabelę |

## Out of scope

- Przepisywanie istniejących czynności na nową zasadę.
- Kółko czterech plików ekranów.
- Kółka z samych importów typów.

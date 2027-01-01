---
title: "loop2: porządek po pierwszej podróży — walka na scenie, odległość od obozu i słowa podróży w jednym miejscu"
status: draft
created: 2027-01-01
updated: 2027-01-01
tags: [zadanie]
related: the project's notes of the author
---

## Po co to

- **Jak jest dziś:** podróż działa, ale kod liczy krainę i odległość od obozu w kilku miejscach osobno, obraz gry nie umie pokazać walki w podróży, a nowe słowo programu dla podróży trzeba by dopisać w dwóch plikach. Do tego wygaszone „Zbierz” podaje w podróży inny powód niż rzeczy pod nim.
- **Kto to odczuwa:** agent, który robi następne zadania podróży. Gracz widzi dziś tylko dwa różne powody przy „Zbierz”.
- **Co jeśli nic:** każde następne zadanie podróży dołoży kolejną kopię tych samych obliczeń, a pierwsza walka w podróży nie pokaże tur na obrazie gry.

# loop2: porządek po pierwszej podróży — walka na scenie, odległość od obozu i słowa podróży w jednym miejscu

Status: ready for cycle
Project relation: plan item: plan_projektu_7_loop2.md — porzadek-po-pierwszej-podrozy
Defect introduced by: none

## Description

### Need

- Zanim do podróży dojdą drogowskazy, przeciwnicy, rekordy i okolica na rysunku, ich wspólne zasady stoją każda w jednym miejscu, a scena nie wyklucza walki w podróży.
- Gracz widzi jedną różnicę: w podróży wygaszona czynność i rzeczy pod nią podają ten sam powód.

### To do

1. **Walka w podróży na scenie.** Scena pokazuje walkę wyprawy, która jest na ekranie, także podróży, tak samo jak na mapie: tury, zbliżenie i miejsca obu stron. Start podróży rozpoznaje tak samo jak start przejścia mapy.
2. **Kraina i odległość od obozu.** To, w jakiej krainie stoi postać podróży i ile kafelków ma do obozu, mówi jedno miejsce w zasadach gry. Ekrany, zapis i zasady tylko je wołają.
3. **Czego uczy otwarcie podróży.** Jedna lista w zasadach gry mówi, które czynności i warunki gracz poznaje razem z podróżami; dziś stoi na niej samo „Idź — obóz”. Korzystają z niej rozwiązanie mapy, wczytanie starszego zapisu i wyzerowanie „Odkryć”. Dopisanie czynności albo warunku do listy wystarcza, żeby gracz je poznał i żeby gra ogłosiła odkrycie. Okno końca pyta to samo miejsce, czy rozwiązana mapa otwiera podróże.
4. **Lista krain podróży** w kolejności dla gracza stoi w danych krain, a nie w pliku widoku.
5. **Co należy do wyprawy, a nie do całej gry.** Jedna lista pól (liczniki i znaki reguł, pauza, odkrycie, przeniesiony czas) służy wszystkim miejscom, które zamieniają przejście mapy na podróż i z powrotem. Pole, które mają i podróż, i stan gry, a którego na liście brakuje, to błąd typów.
6. **Powód przy wygaszonej czynności w podróży.** Gracz zna choć jedną rzecz, której czynność albo warunek potrzebuje, ale żadna taka nie leży na odkrytych kafelkach: w podróży czynność albo warunek mówi „nie ma go w odkrytym świecie”, tak jak rzeczy pod nim. Dotyczy to każdej czynności i każdego warunku, które biorą zasób, na przykład „Zbierz”, „Idź”, „Obchód” i „Tu leży”.
   - Kto nie zna żadnej takiej rzeczy, czyta dalej „nie znasz jeszcze celu”.
   - Liczy się to, co zna gracz, a nie to, czego uczy archetyp postaci. To, kiedy czynność albo warunek jest wygaszony, się nie zmienia.
   - Nowy powód stoi w tym samym miejscu kolejności co „nie znasz jeszcze celu”.
   - „Zapas” bierze rzecz z plecaka, a nie z kafelka, więc zostaje bez zmiany.
   - „Wyczuj” zostaje otwarte, a na mapach powody się nie zmieniają.
7. **Sześć drobnych uwag po PR 335.**
   - W `tests/view/journey-body.test.mjs` komentarz „Catches a row of those fed that reads the data of a map a journey does not have.” wraca nad test „a journey has no row of those fed”.
   - Linia komentarza w `src/browser/view/scene-view.tsx` („journey is that of the land of the character's tile…”) i w `src/browser/styles.css` („map run or a journey, whose picture is 336 px wide…”) jest złamana jak sąsiednie.
   - Z D-21 znika powiązanie „derives from D-130”; D-130 dalej wynika z D-21.
   - W *Rejected* D-21 i D-164 zdania o tym, że nie wiadomo, co rozważano przy czasie podróży i przy zmianie jej programu, ustępują drogom odrzuconym w definicji projektu. Dla D-21: „the paces of a game map up to 16× — a journey would be skipped in place of watched; one pace with no doubling — each journey shows the same calm start in full”. Dla D-164: „no change during a journey — the player watches a known mistake for minutes and cannot use a discovery at once”.
   - Komentarz przy `--tile-forest` w `src/browser/tokens.css` mówi, że wartość to kolor z zadania pierwsza-podroz, rozjaśniony o jeden stopień dla progu 3:1 i przyjęty scaleniem PR 335, a nie tymczasowy wybór agenta.
   - Komentarz nad nagłówkiem ekranu w `src/browser/run-screen.css` („The header of the screen of a map run”) i nad `archetypeCellReason` w `src/browser/view/rule-picks.ts` („in a map run”) wymieniają też podróż.

### Acceptance criteria

- Gra działa tak samo: to samo ziarno daje ten sam wynik i te same zdarzenia przejścia mapy i podróży, a wynik `sweep` przed zmianą i po niej jest identyczny.
- Kształt zapisu i numer jego wersji (52) się nie zmieniają, a zapis zrobiony przed zmianą wczytuje się tak samo.
- Poza powodem z punktu 6 żaden napis gry się nie zmienia, na mapach także ten powód.
- Test bierze podróż z walką złożoną w teście i sprawdza, że scena pokazuje jej tury.

### Questions to settle

- 1. Czy scena ma już teraz umieć pokazać walkę w podróży?
  - Answer: Tak. Słaby punkt: sprawdzi to tylko test z walką złożoną w teście, bo prawdziwej jeszcze nie ma.
  - Not chosen:
    - zostawić zadaniu 8 — jeśli je przeoczy, pierwsza walka w podróży nie pokaże tur
  - Source: doradca dnia w imieniu Mariusza, 2027-01-01, niepotwierdzone przez Mariusza: „1–10 wszystkie a”.
- 2. Czy krainę i odległość od obozu zebrać teraz w jedno miejsce?
  - Answer: Tak. Słaby punkt: dziś wszystkie miejsca liczą tak samo, więc to porządek na zapas.
  - Not chosen:
    - odłożyć — zadania 7, 8, 9 i 11 dołożą po kopii, a żadne nie ma w opisie ich sprzątania
  - Source: doradca dnia w imieniu Mariusza, 2027-01-01, niepotwierdzone przez Mariusza: „1–10 wszystkie a”.
- 3. Czy zrobić teraz jedną listę tego, czego uczy otwarcie podróży?
  - Answer: Tak. Słaby punkt: kształt listy powstaje przed słowami z zadania 7, więc ono może go poprawić.
  - Not chosen:
    - zostawić zadaniu 7 — dopisze trzy wyjątki albo samo zrobi listę, a pominięty wpis znaczy, że gra nie ogłosi odkrycia
  - Source: doradca dnia w imieniu Mariusza, 2027-01-01, niepotwierdzone przez Mariusza: „1–10 wszystkie a”.
- 4. Czy przenieść teraz listę krain podróży do danych gry?
  - Answer: Tak. Słaby punkt: to samo zrobiłoby mimochodem zadanie 7.
  - Not chosen:
    - odłożyć do zadania 7 — zadanie 8 mogłoby iść pierwsze i dorobić drugą listę
  - Source: doradca dnia w imieniu Mariusza, 2027-01-01, niepotwierdzone przez Mariusza: „1–10 wszystkie a”.
- 5. Czy zrobić teraz jedną listę pól, które należą do wyprawy?
  - Answer: Tak. Słaby punkt: żadne z zadań 7–12 nie zapowiada nowego takiego pola, więc to najsłabsza z pięciu napraw.
  - Not chosen:
    - odłożyć — żadne późniejsze zadanie tego nie usunie
  - Source: doradca dnia w imieniu Mariusza, 2027-01-01, niepotwierdzone przez Mariusza: „1–10 wszystkie a”.
- 6. Czy dwa sposoby szukania pierwszej mapy krainy zostawić zadaniu 12?
  - Answer: Tak, znikają w zadaniu 12; termin stoi w tabeli „Znane powtórzenia” w `the project's note on the frames of mechanics`.
  - Not chosen:
    - naprawić teraz — zadanie 12 tę naprawę wyrzuci, a oba mogą się zderzyć w tym samym pliku
  - Source: doradca dnia w imieniu Mariusza, 2027-01-01, niepotwierdzone przez Mariusza: „1–10 wszystkie a”.
- 7. Czy jedno miejsce na liczby przeciwnika zostawić zadaniu 8?
  - Answer: Tak, powstaje w zadaniu 8; termin stoi w tej samej tabeli.
  - Not chosen:
    - przygotować teraz — zgadywałoby kształt, który ustali zadanie 8
  - Source: doradca dnia w imieniu Mariusza, 2027-01-01, niepotwierdzone przez Mariusza: „1–10 wszystkie a”.
- 8. Czy rozpoznawanie odkryć po wzroście wprawy zostawić zadaniu 9?
  - Answer: Tak, znika w zadaniu 9; termin stoi w tej samej tabeli.
  - Not chosen:
    - naprawić teraz — zadanie 9 mniejsze, to większe
  - Source: doradca dnia w imieniu Mariusza, 2027-01-01, niepotwierdzone przez Mariusza: „1–10 wszystkie a”.
- 9. Gdzie w podróży stoi powód „nie ma go w odkrytym świecie”?
  - Answer: Przy każdej czynności i każdym warunku, które potrzebują zasobu, jeśli gracz zna choć jedną taką rzecz. Kto nie zna żadnej, czyta dalej „nie znasz jeszcze celu”. Mapy bez zmiany. Przyjęty koszt: na mapach zostaje podobny rozjazd, bo tak mówi D-289.
  - Not chosen:
    - tylko „Zbierz” — rozjazd zostaje przy pozostałych
    - nie zmieniać — gracz widzi dwa powody jednej rzeczy
  - Source: doradca dnia w imieniu Mariusza, 2027-01-01, niepotwierdzone przez Mariusza: „1–10 wszystkie a”.
- 10. Co z siedmioma drobnymi uwagami po PR 335?
  - Answer: Sześć robi to zadanie. Siódmą, czas podróży zapisany w D-21 pod pytaniem o przejście mapy, zabiera stamtąd zadanie 10, które pisze osobną decyzję o tempie podróży.
  - Not chosen:
    - wszystkie siedem tutaj — decyzja o czasie podróży powstałaby dwa razy, bo zadanie 10 zmienia ją na podróż w tle
  - Source: doradca dnia w imieniu Mariusza, 2027-01-01, niepotwierdzone przez Mariusza: „1–10 wszystkie a”.

## Context

- Przegląd, z którego to wynika: `.runs/przeglad-porzadku-po-pierwszej-podrozy/wynik.md`. Kod czytany 2027-01-01 na gałęzi PR 335 przed jej scaleniem; numery linii tylko podpowiadają.
- Opis PR 335: https://github.com/mariusznazar/loop2/pull/335, „Fix or let through”, pozycja 1, i „Minor findings”, 1–7.
- Cykl rusza po scaleniu PR 335.
- Punkt 1: `combatUnderWay`, `fightRead`, `planMadeAt`, `planAfter`, `atEndOf` i `fightAfter` w `src/browser/view/scene-memory.ts:556-717` biorą `mapRun` i typ `GameMapRun`; start: `startsRun` w tym samym pliku, `:198`, a osobno `creatureEffect` w `src/browser/view/scene-fight.ts:159` i warunek `mapRunStarted` w `src/browser/view/scene-gathering.ts:95`. Testy: `tests/view/scene-memory-fight.test.mjs`, `tests/view/journey-scene.test.mjs`; podróż z walką składa `tests/view/journey-clock.test.mjs:106`.
- Punkt 2, kraina: `JourneyPlace` w `src/browser/view/run-header.tsx:272`, `journeyLines` w `src/browser/view/end-window-lines.ts:108`, `journeyPlace` w `src/browser/view/team-lines.ts:36`, `returnToJourneyEntry` w `src/browser/view/screen-address.ts:269`, `surroundingsHere` w `src/browser/sim/surroundings.ts:34`. Odległość: `run-header.tsx:277`, `end-window-lines.ts:114`, `passMinutes` w `src/browser/sim/game.ts:872`, `journeyOf` w `src/browser/sim/saved-game.ts:2323`. Świat podróży i kafelek obozu: `src/browser/sim/journey-tiles.ts`.
- Punkt 3: `WAY_TO_CAMP` i `withWayToCamp` w `src/browser/sim/journey-opening.ts`; `withRecipe` w `src/browser/sim/map-recipe.ts:27-66`; `understood` w `src/browser/sim/carried-save.ts:352`; `src/browser/sim/reset-scope.ts:191`; `journeyWayText` w `src/browser/view/end-window-lines.ts:365`.
- Punkt 4: `JOURNEY_LANDS` w `src/browser/view/tile-list.ts:163`; biorą ją `journey-page.tsx`, `journey-strip.tsx` i `map-card.tsx` w `src/browser/view/`; miejsce docelowe to `src/browser/sim/data/lands.ts`.
- Punkt 5: `journeyIn`, `journeyShown` i `besideJourney` w `src/browser/sim/outing.ts` oraz `withoutRun` w `src/browser/view/journey-store.ts:47`.
- Punkt 6: `ownCellReason` w `src/browser/view/rule-picks.ts:356` i `conditionCells`, `:206`; test, który trzyma dzisiejszy powód: `tests/view/journey-picks.test.mjs`, „in a journey „Wyczuj” stays open for a thing not yet seen”.
- Punkt 7, miejsca: `tests/view/journey-body.test.mjs:101`; `src/browser/view/scene-view.tsx:6`; `src/browser/styles.css:308`; `src/browser/tokens.css:51`; `src/browser/run-screen.css:233`; komentarz nad `archetypeCellReason` w `src/browser/view/rule-picks.ts:380`; D-21, D-130 i D-164 w `foundations/decisions.md`.
- Obok pracuje sesja loop2-ostatnie-mapy-kucharza. Zmienia rysunki karmionych, potrawy i dane map, między innymi `src/browser/view/scene-picture.ts`, `scene-pictures.ts` i `stage-light.ts`, `src/browser/sim/cooking.ts`, `body.ts`, `run.ts`, `layout.ts` i `data/map-defs.ts`, `data/scene.ts`, `data/items.ts`. To zadanie ich nie zmienia. Oba zmieniają `foundations/decisions.md`, w różnych wpisach.
- Zadanie 12 planu czeka tylko na zadanie 4, więc może iść obok tego i zmienia `src/browser/view/map-landscape.ts` oraz `data/lands.ts`.
- Dowód, że rozgrywka się nie zmienia: `guidelines/coding-simulation-module.md`, „When to read”, i sekcja „A rebuild of the simulation” w `.claude/skills/loop2-balance/SKILL.md`. Pliki zapisu mają wytyczne w `guidelines/coding-saved-game.md`.
- Nowych decyzji zadanie nie potrzebuje. Gdyby cykl ich potrzebował, bierze numery od D-1610 do D-1619.

## Questions carried to cycle

- Pierwszy krok cyklu, zanim powstanie kod: czy to, co weszło na `main` razem z PR 335 i po nim, przeniosło miejsca wymienione w „Context”? Rozjazd, który zmieniałby zachowanie gry, wraca do człowieka.

## Human actions

none

## Decisions in play

- D-289: „„Idź”, „Zbierz”, „Obchód”, „Tu leży” and „Zapas” with no target to point at, „nie znasz jeszcze celu”; a discovered target absent from the map of the map run, „nie ma go na tej mapie””. Na mapie bez zmiany; w podróży działa „To do” 6.
- D-310: „In a journey a text of the game that says „na tej mapie”, „wyprawa” or „przejście” on a map says „w tej krainie”, „w odkrytym świecie” or „podróż” in their place”. Dochodzi zdanie z wiersza 1 w „Settlements to record”.
- D-118: „The action „Idź — obóz” enters it too by the completion of „Las — głębiej”, which opens the journeys (D-1471), and whoever has that map solved holds the action after the load of an older saved game state and keeps it through a reset of „Odkrycia” alone.” Bez zmiany.
- D-1471: „A character can go on a journey once the map „Las — głębiej” is solved”. Bez zmiany.
- D-1040: „No files of loop2's simulation, the files of game data among them, depend on each other in a circle.” Bez zmiany.
- D-21, D-130, D-164: uwagi 3 i 4 z PR 335 zmieniają w nich powiązanie i zdania o odrzuconych drogach, a nie to, co obowiązuje.

## Settlements to record

Candidates: 1 shown, 1 accepted — 2027-01-01

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | W podróży czynność albo warunek, które potrzebują zasobu, mówią „nie ma go w odkrytym świecie”, gdy gracz zna choć jedną taką rzecz, a żadna nie leży na odkrytych kafelkach; kto nie zna żadnej, czyta „nie znasz jeszcze celu”. | sentence of D-310 | pytanie 9 | powód tylko przy „Zbierz” albo także wtedy, gdy gracz nie zna żadnej rzeczy |

## Out of scope

- Nowe zasady podróży z zadań 7–12 planu.
- Wspólna funkcja na start, pauzę, powrót i śmierć przejścia mapy i podróży: zasady są już wspólne.
- Rysunki karmionych, potrawy i dane map.
- Pozycja 2 z „Fix or let through” w PR 335, doczytanie decyzji.

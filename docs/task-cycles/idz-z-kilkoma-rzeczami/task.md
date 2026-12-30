---
title: "loop2: „Idź” z kilkoma rzeczami naraz — postać wraca na znane miejsce, gdzie leżą wszystkie"
status: draft
created: 2026-12-30
updated: 2026-12-30
tags: [zadanie]
related: "the project note in the author's private notes"
---

# „Idź” z kilkoma rzeczami naraz: postać wraca na znane miejsce, gdzie leżą wszystkie

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- „Idź” prowadzi dziś do najbliższego odkrytego kafelka z jedną rzeczą. Program, który potrzebuje miejsca z patykiem i jagodą, krąży: idzie po jagodę, tam brakuje patyka, więc idzie po patyk.
- Odczuwa to Mariusz, gdy pisze program, który ma stanąć tam, gdzie leży kilka rzeczy naraz.
- Bez zmiany takie miejsce da się znaleźć przez „Eksploruj” i „Wędruj”, ale postać nie umie wrócić na dobre miejsce, które już zna.
- Udane, gdy reguła „Idź — Patyk i Jagoda” prowadzi postać prosto na znany kafelek z obiema rzeczami, a nie między kafelkami z jedną.

### To do

1. „Idź” przyjmuje od jednej do trzech różnych rzeczy. Prowadzi do najbliższego, licząc w minutach drogi, odkrytego kafelka, na którym leży co najmniej jedna sztuka każdej z nich. Kolejność rzeczy nic nie zmienia. Z jedną rzeczą „Idź” działa jak dziś.
2. Gdy postać nie zna takiego kafelka albo już na takim stoi, czynność nie rusza, a program idzie do następnej reguły, jak dziś. Powody: „nie znasz miejsca, gdzie leżą patyk i jagoda” i „patyk i jagoda leżą już tutaj”. Przy jednej rzeczy powody zostają dzisiejsze.
3. Rzeczy wybiera się w drugim kroku wyboru czynności, pod „Dokąd iść?”, jak na `m1a-komputer.png` i `m1a-telefon.png`:
   - Nad listą rzeczy stoją pola z wybranymi rzeczami, połączone słowem „i”. Zaznaczone pole to to, które zmienia kliknięcie na liście; lista pokazuje grupę jego rzeczy. Po otwarciu zaznaczone jest pierwsze, po wyborze rzeczy zostaje to samo, a po usunięciu zaznaczonego sąsiednie.
   - „+ jeszcze jedna rzecz” dodaje puste, zaznaczone pole i na ten czas znika. Reguła zmienia się dopiero po kliknięciu rzeczy, a puste pole przepada, gdy gracz przejdzie do czegoś innego. Przycisk jest nieaktywny ze zdaniem „Najwyżej trzy rzeczy.” przy trzech rzeczach i „Nie ma już czego dodać.”, gdy na liście nie da się kliknąć niczego nowego.
   - „✕” usuwa rzecz. Przy jednej rzeczy „✕” nie ma, więc wybór wygląda jak dziś, tylko z polem i przyciskiem.
   - Przy dwóch i trzech rzeczach pod polami stoi zdanie „Postać idzie na najbliższe znane miejsce, gdzie leżą wszystkie.”
   - Rzecz z innego pola jest na liście wyszarzona z powodem „już na liście”. Ten powód ustępuje tylko „robi to {archetyp}”. Reszta wyszarzeń jest dzisiejsza, osobno dla każdej rzeczy.
4. Wszędzie, gdzie gra wymienia czynność reguły, stoją wszystkie rzeczy w kolejności wyboru: „Idź — Patyk i Jagoda”, „Idź — Patyk, Jagoda i Mech”. Dotyczy to wiersza i zdania reguły, „Teraz”, „Potem”, kroniki, oceny programu i podpisu nad postacią („Idź · patyk i jagoda”). Opis czynności brzmi: „Idzie do najbliższego znanego kafelka, na którym leżą wszystkie wybrane rzeczy.”
5. W funkcji zmienna, która jest rzeczą, może stać w każdym polu „Idź”, obok zwykłych rzeczy i innych zmiennych. Rzeczy i zmiennych jest razem najwyżej trzy, a ta sama zmienna stoi w jednym „Idź” tylko raz. Gdy po wpisaniu wartości ta sama rzecz stoi w „Idź” dwa razy, także raz zwyczajnie i raz ze zmiennej, liczy się raz i raz stoi w wierszu, także po „Rozwiń na reguły”.
6. Zapis gry przechowuje wszystkie rzeczy „Idź”, a numer wersji zapisu rośnie. „Idź” ze starszego zapisu wchodzi bez zmian. Gdy gra nie ma już jednej z rzeczy zwykłej reguły, cała czynność stoi jako „nie działa w tej wersji: {nazwa}”, jak dziś. Dla rzeczy wpisanej w zmienną obowiązuje reguła z zadania o zmiennych: znika tylko wartość, a reguła jest pomijana do wyboru innej.
7. Warunek nowej reguły podpowiada „Idź” z jedną rzeczą, jak dziś. Dodanie albo usunięcie rzeczy to wybór gracza, po którym warunek niczego już nie podpowiada. Kliknięcie innej czynności albo „Idź” w nowej regule zaczyna, jak dziś, od jednej rzeczy.

### Acceptance criteria

- Przykład Mariusza, także jako test: postać zna bliski kafelek z samym patykiem, bliski z samą jagodą i dalszy z obiema rzeczami. „Idź — Patyk i Jagoda” prowadzi ją prosto na ten dalszy i tam już nie rusza.
- Program z funkcją, w której „Idź” ma dwie zmienne, i ten sam program na zwykłych regułach dają przy tym samym ziarnie identyczny przebieg.
- Programy, w których każde „Idź” ma jedną rzecz, dają te same wyniki co przed zmianą.
- W oknie 360 × 740 każde pole, „✕” i „+ jeszcze jedna rzecz” biorą dotyk na polu co najmniej 48 × 48 px.

### Questions to settle

- 1. Najwyżej ile rzeczy przyjmuje „Idź”?
  - Answer: Trzy. Miejsc z większą liczbą konkretnych rzeczy prawie nie ma. Funkcja może mieć do dziesięciu zmiennych, ale w jednym „Idź” stoją najwyżej trzy. Przyjęty koszt: miejsca z trzema rzeczami są rzadkie, więc taka reguła często będzie pomijana.
  - Not chosen:
    - dwie — funkcja z trzema zmiennymi, taka jak „Znajdź miejsce”, nie wróci na znalezione miejsce
    - bez granicy — długie wiersze reguł, a miejsc z czterema rzeczami prawie nie ma
  - Source: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „1 a”
- 2. Czy kilka rzeczy ma przyjmować też „Wyczuj”?
  - Answer: Nie, „Wyczuj” i pozostałe czynności dalej biorą jedną rzecz. Przyjęty koszt: nieznanego miejsca z kilkoma rzeczami postać dalej szuka przez „Eksploruj” i „Wędruj”.
  - Not chosen:
    - tak — czar jest silniejszy i trzeba na nowo ustalić jego koszt energii
  - Source: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „2 a”
- 3. Czy przyjęte są założenia, które agent wpisał sam do To do 1–7, i brak pomiaru map?
  - Answer: Tak, wszystkie.
  - Source: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „3 a (wszystkie)”
- M1. Do Mariusza: jak wybiera się kilka rzeczy przy „Idź”?
  - Answer: W polach nad listą rzeczy, z przyciskiem „+ jeszcze jedna rzecz”. Przyjęty koszt: dodatkowy wiersz przy każdym „Idź”, także z jedną rzeczą, a druga rzecz wymaga dwóch kliknięć.
  - Not chosen:
    - zaznaczanie na samej liście, drugie kliknięcie cofa wybór — zamiana rzeczy to dwa kliknięcia zamiast jednego, a na długiej liście z grupami nie widać wszystkich wybranych naraz
  - Source: Mariusz, 2026-12-30, przekazane przez doradcę dnia: „M1 a, wybór Mariusza”

## Context

- Mariusz, 2026-12-30: „nie wiem jak napisać w tym naszym trybie efektywnie program, który szuka kafelka na którym jest i patyk i jagoda na przykład; zwykle kończy się na krążeniem od jednego kafelka do drugiego, coś mi umyka, czy średnio robialne to jest?”. Na propozycję „Idź” z kilkoma rzeczami naraz, jako osobne małe zadanie po zmiennych w funkcjach, odpowiedział „a” (tak).
- Cały opis przyjął z góry doradca dnia za Mariusza, 2026-12-30 („4 a”), w granicach odpowiedzi 1–3; to nie jest przyjęcie Mariusza. Na M1 odpowiedział on sam.
- Opis zakłada stan po the task on variables in functions: funkcje mają zmienne (najwyżej dziesięć, każda jest rzeczą albo liczbą). To zadanie zaczyna się po scaleniu tamtego.
- Kafelek, z którego postać zabrała ostatni patyk, przestaje być miejscem z obiema rzeczami, dopóki patyk nie odrośnie. Reguła „Idź — Patyk i Jagoda” stojąca wysoko odprowadzi więc postać dalej, zanim ta zbierze jagody. Radzi sobie z tym gracz kolejnością reguł; ilości w „Idź” nie ma.
- Szukanie nieznanego jeszcze miejsca zostaje regułami „Eksploruj” i „Wędruj” pod „Idź”.
- Pomiar map przed scaleniem nie jest potrzebny: `AGENTS.md`, „No change of how the game plays waits before its merge for a measurement of every map”, a zadanie nie zmienia żadnej mapy. Trzy rzeczy naraz leżą rzadko: na mapach leśnych pojedyncza rzecz leży zwykle na 40–70% kafelków (`density` w `src/browser/sim/data/maps.ts`).
- Makiety, zrobione na ekranie gry z `main` b287155ad, leżą poza gitem w `.runs\refine\idz-kilka\`: `m1a-komputer.png`, `m1a-telefon.png`, `m1b-komputer.png`, `m1b-telefon.png`, a dzisiejszy ekran to `stan-dzis.png`.
- Numery nowych decyzji w `foundations/decisions.md`: od D-1230 do D-1239.
- Numer wersji zapisu weź z `main` w chwili wdrożenia; na b287155ad jest to 44, a podniosą go też inne zadania, w tym zadanie o zmiennych.
- Wejście do kodu: `src/browser/sim/walk-targets.ts` (`walkTarget`), `src/browser/sim/program.ts` (przypadek `walkTo` w `worldRefusal`), `src/browser/sim/character.ts` (`unknownPlace`), `src/browser/sim/types.ts` (`{ kind: "walkTo"; resource }`), `src/browser/sim/program-check.ts` (`checkAction`), `src/browser/sim/understanding.ts` (`actionHeld`, `actionInRepertoire`), `src/browser/view/rule-pick.tsx` (`ActionPickView`), `src/browser/view/rule-picks.ts`, `src/browser/view/rule-sentence.ts` (`actionSentence`) i `src/browser/view/scene-picture.ts` (`badgeWords`).
- the task on the return from editing a rule i zadanie o zmiennych zmieniają te same ekrany. Przed cyklem dołącz `main` z oboma.

**Pięć pytań o mechanikę** (z the author's note on the frames of mechanics):

1. Rodzaj: żaden z siedmiu. To szerszy cel czynności, która już jest.
2. Dane i kod: kod uzasadnia zasada widoczna dla gracza: postać idzie tam, gdzie leżą wszystkie wymienione rzeczy.
3. Nowa reguła: „Idź — Patyk i Jagoda”, czyli powrót na znane miejsce z kilkoma rzeczami.
4. Mapa: żadna tego nie uczy i żadna się nie zmienia.
5. Co zastępuje: krążenie dwóch reguł „Idź” z jedną rzeczą.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Cytaty z `foundations/decisions.md` na b287155ad. Decyzje z zadania o zmiennych (od D-1200) dojdą przed startem tego zadania; cykl czyta je z `main`.

- D-26: „A program points at a thing of the world only as the nearest known one of its kind”. Zmiana: „Idź” z kilkoma rzeczami wskazuje najbliższy znany kafelek, na którym leżą wszystkie. Zmieniają się też niezmienniki `walk-target` i `walk-feasibility`.
- D-131: „changing its condition or action, and changing a rule group”. Bez zmiany: dodanie i usunięcie rzeczy to zmiana czynności.
- D-206: „The version rises with every change of the shape”. Bez zmiany; numer rośnie.
- D-289: „a discovered target absent from the map of the map”. Zmiana: dochodzi powód „już na liście”.
- D-306: „the pick of the action in two steps, „1 Czynność” and, where the action takes a target, „2””. Zmiana: drugi krok „Idź” ma pola na najwyżej trzy rzeczy.
- D-310: „The reason names the thing refused as the”. Zmiana: przy „Idź” z kilkoma rzeczami powód wymienia wszystkie.
- D-340: „The start of each action of the character gives an entry of the chronicle in the words in which”. Bez zmiany; słowa obejmują wszystkie rzeczy.
- D-547: „its place always reads „nie działa w tej wersji: {name}””. Bez zmiany: brak jednej rzeczy zastępuje całą czynność. Nazwa ma tam najwyżej 100 znaków, więc przy trzech rzeczach trzeba pilnować długości.
- D-988: „The writing and the opening end once the player picks an action or its target”. Bez zmiany: dodanie i usunięcie rzeczy to wybór celu.
- D-989: „A condition writes into a rule just added (D-988) only „Zbierz”, „Odłup” or „Idź”, on the thing it names.”. Bez zmiany: podpowiada jedną rzecz.
- D-1018: „Where an action or a condition of a rule takes a thing as its target and the pick shows more than”. Bez zmiany; ta sama lista służy każdemu polu.
- D-1141: „as though the function's rules stood in that place of the program”. Zmiana: ta sama rzecz, która po wpisaniu wartości stoi dwa razy w jednym „Idź” liczy się raz.

## Settlements to record

Candidates: 6 shown, 6 accepted — 2026-12-30

Wiersze przyjął doradca dnia, nie Mariusz. Wiersze 1 i 2 powtarzają odpowiedzi doradcy, wiersz 1 także propozycję, którą przyjął Mariusz. Wiersze 3–5 wyprowadził agent. Wiersz 6 powtarza wybór Mariusza z M1.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | „Idź” przyjmuje od jednej do trzech rzeczy i prowadzi do najbliższego znanego kafelka, na którym leży co najmniej jedna sztuka każdej z nich. | decision | pytanie 1; To do 1; zmienia też D-26 | ile rzeczy i czy wystarczy któraś z nich |
| 2 | Tylko „Idź” przyjmuje kilka rzeczy; „Wyczuj” i pozostałe czynności biorą jedną. | decision | pytanie 2 | czy rozszerzyć wszystkie czynności z rzeczą |
| 3 | Reguła „Idź” rusza tylko wtedy, gdy postać zna kafelek ze wszystkimi jej rzeczami i na takim nie stoi, i prowadzi o jeden ruch ku najbliższemu. | invariant | To do 1 i 2; zmienia `walk-target` i `walk-feasibility` | czy niezmienniki obejmują kilka rzeczy |
| 4 | Powód przy „Idź” z kilkoma rzeczami wymienia je wszystkie: „nie znasz miejsca, gdzie leżą patyk i jagoda”, „patyk i jagoda leżą już tutaj”. | sentence of D-310 | To do 2; pytanie 3 | czy podać tylko brakującą rzecz |
| 5 | Ta sama rzecz, która po wpisaniu wartości zmiennych stoi w jednym „Idź” dwa razy, liczy się raz i raz stoi w wierszu. | sentence of D-1141 | To do 5; pytanie 3 | czy pokazać „Patyk i Patyk” albo pominąć regułę |
| 6 | Rzeczy „Idź” wybiera się w polach nad listą: kliknięcie na liście zmienia zaznaczone pole, a „+ jeszcze jedna rzecz” dodaje następne. | sentence of D-306 | pytanie M1; To do 3 | czy zaznaczać kilka rzeczy na samej liście |

## Out of scope

- Ilości w „Idź”, na przykład „miejsce, gdzie leżą co najmniej 3 patyki”.
- „Idź” do miejsca, gdzie leży którakolwiek z rzeczy.

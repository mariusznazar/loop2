---
title: "loop2: porządek po mapie z mięsem — skutki potraw, jedzenie rysiów i ostrzeżenie o karmieniu w jednym miejscu"
status: draft
created: 2027-01-01
updated: 2027-01-01
tags: [zadanie]
related: the project's note and four notes of the author's backlog
---

## Po co to

- **Jak jest dziś:** to, co potrawa robi, trzeba wpisać w czterech miejscach kodu, a pominięcia jednego nic nie zgłasza. To, że rysie jedzą surowe mięso, zapisano dwa razy. Ostrzeżenie, że postać nie nakarmi rysiów, samo rozstrzyga o zasadach gry w pliku z napisami.
- **Kto to odczuwa:** dziś agent, który dokłada następną potrawę. Gracz odczułby to, gdyby nowa potrawa nie działała albo gra nie mówiła, co robi.
- **Co jeśli nic:** polewka ziołowa z następnych map dołoży nowy rodzaj skutku w czterech miejscach, o których autor musi sam pamiętać.

# loop2: porządek po mapie z mięsem — skutki potraw, jedzenie rysiów i ostrzeżenie o karmieniu w jednym miejscu

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Zanim dwie ostatnie mapy kucharza dołożą pemikan i polewkę, skutku potrawy nie da się wpisać do połowy, a zasady karmienia stoją każda w jednym miejscu.
- Gracz nie widzi żadnej różnicy.

### To do

1. **Skutki potraw.** Skutek potrawy ma w danych nazwę rodzaju i minuty działania w jednym wspólnym polu. Każde miejsce, które inaczej traktuje różne rodzaje skutku, ma wpis dla każdego z nich, a brak wpisu to błąd typów. Chodzi o kartę wiedzy, wiersz działającej potrawy przy wartościach postaci i zdania w objaśnieniach.
   - Pod jedną wartością postaci może stać więcej niż jeden rodzaj skutku, bo polewka stanie pod zdrowiem obok gulaszu.
   - Potrawa może wzmacniać tylko te czynności, którym gra naprawdę dolicza dodatek z potrawy. Inna czynność w danych to błąd typów.
2. **Co jedzą podopieczni.** Lista jedzenia grupy jest jedynym miejscem, które to mówi. „Nakarm” daje do wyboru jedzenie postaci i to, co stoi na listach grup. Znika znak przy mięsie i druga cecha w ogólnej zasadzie wyboru rzeczy do czynności.
3. **Kto nie nakarmi podopiecznych.** Zasada, że rzecz bierze się tylko z tuszy, i zasada, że postać nigdy nie nakarmi podopiecznych mapy, przechodzą z pliku napisów karty do zasad gry. Karta wysyłania tylko je woła, tak jak przy zamówieniach i wydobyciu.

### Acceptance criteria

- Gra działa tak samo: to samo ziarno daje ten sam wynik przejścia mapy i te same zdarzenia, a wynik `sweep` przed zmianą i po niej jest identyczny.
- Liczby gry, kształt zapisu i numer jego wersji (51) się nie zmieniają.
- Karta wiedzy, wiersz działającej potrawy, objaśnienia wartości i ostrzeżenia na karcie wysyłania mają te same słowa dla każdej potrawy, postaci i mapy.
- „Nakarm” daje do wyboru te same rzeczy w tej samej kolejności.
- Rodzaj skutku dopisany do danych bez wpisu na karcie wiedzy, w wierszu działającej potrawy albo w objaśnieniach nie przechodzi sprawdzenia typów. Tak samo potrawa, która wzmacnia czar. Pilnuje tego test.

### Questions to settle

- 1. Czy trzy naprawy idą jedną zmianą przed następnymi mapami?
  - Answer: Tak. Słaby punkt: mapy czekają na jej scalenie.
  - Not chosen: sama naprawa skutków potraw, a pozostałe dwie do tabeli znanych powtórzeń — żaden późniejszy etap by ich nie usunął.
  - Source: doradca dnia w imieniu Mariusza, 2027-01-01, niepotwierdzone przez Mariusza: „1 a”.
- 2. Czy rysunek tła za karmionymi (pień, chata, wóz) należy do tej naprawy?
  - Answer: Nie, jest pierwszym krokiem zadania `kolejne_mapy_kucharza_loop2.md`.
  - Not chosen: naprawa razem z tymi trzema — zgadywałaby kształt danych, który wyznaczą dopiero chata i wóz.
  - Source: doradca dnia w imieniu Mariusza, 2027-01-01, niepotwierdzone przez Mariusza: „2 a”.

## Context

- Przegląd, z którego to wynika: `.runs/przeglad-porzadku-po-mapie-z-miesem/wynik.md`, znaleziska 1.1, 2.1, 2.2 i 3.1. Kod czytany na `main` 3e171456c; numery linii tylko podpowiadają.
- Musi być scalone przed `kolejne_mapy_kucharza_loop2.md`.
- Linii przeglądu `przeglad_porzadku_po_mapie_z_miesem_loop2.md` wykonawca nie odhacza. Robi to doradca dnia po scaleniu tych napraw.
- Punkt 1, miejsca ze skutkami: typ `DishEffect` w `src/browser/sim/data/items.ts:39-53`; `dishMinutes`, `dishSlowing`, `dishHaste`, `dishStrengthening` i `dishDamage` w `src/browser/sim/cooking.ts:54-110`; dane w `src/browser/sim/data/item-rows-dishes.ts`; `dishParts` w `src/browser/view/knowledge-facts.ts:155-182`; `dishLine` w `src/browser/view/body-row.ts:172-186` i zdania w tym samym pliku od `:409`.
- Punkt 1, skąd granica wzmacnianych czynności: dodatek liczy tylko `fought` w `src/browser/sim/combat.ts:453-456`, czyli uderzenie, rzut i kopnięcie. Czary liczy `src/browser/sim/combat-spells.ts:90-93` i potrawy nie pyta.
- Punkt 1, zapis gry: trzyma nazwę potrawy i pozostałe minuty, a nie jej skutek.
- Punkt 1, testy: `tests/sim/dish-effect.test.mjs`, `tests/sim/dishes-data.test.mjs` (porównuje całe wiersze danych, więc zmienia się razem z ich kształtem), `tests/view/body-row-dish.test.mjs`, `tests/view/body-row-explanation.test.mjs`, `tests/view/mushrooms-dish.test.mjs`, `tests/view/stew-dish.test.mjs`. Wzorem dla testu braku wpisu jest `tests/invariants/test_new_mechanic_entries.py`.
- Punkt 2: `eats` w `src/browser/sim/data/fed-people.ts:66` i `:85`; `animalFood` w `src/browser/sim/data/item-rows-meat.ts:58` i `src/browser/sim/data/items.ts:146`, `:356`; `secondProperty` w `src/browser/sim/action-targets.ts:43-47` i `src/browser/sim/data/actions.ts:88`, `:578`. Zasada karmienia, `portionSatiety` w `src/browser/sim/fed.ts:134`, czyta już samą listę. Testy: `tests/sim/feed.test.mjs`, `tests/sim/action-targets.test.mjs`, `tests/sim/data.test.mjs`.
- Punkt 3: `fromCarcass` i `cannotFeed` w `src/browser/view/send-lines.ts:166-191`; wzorem są `couldEverMake` i `couldEverExtract` w `src/browser/sim/understanding.ts:177-225`. To samo zdanie czyta lista map, `src/browser/view/viewer-lines.ts:33`. Testy: `tests/view/send-lines.test.mjs`, `tests/view/order-maker-warning.test.mjs`.
- Zasady tuszy stoją w `src/browser/sim/dressing.ts`, a karmienia w `src/browser/sim/fed.ts`. Które pliki je dostaną, rozstrzyga wykonawca; pliki zasad nie mogą zależeć od siebie w kółko.
- Gdzie mieszka zasada mechaniki i kiedy potrzebny jest dowód, że rozgrywka się nie zmienia, mówi `guidelines/coding-simulation-module.md`, sekcje „Gdzie dochodzi nowa mechanika” i „When to read”.

## Questions carried to cycle

- Pierwszy krok cyklu, zanim powstanie kod: czy to, co weszło na `main` po 3e171456c, przeniosło miejsca wymienione w „Context”? Rozjazd, który zmieniałby zachowanie gry, wraca do człowieka.

## Human actions

none

## Decisions in play

Żadna się nie zmienia.

- D-1023 — „Only the dish a character ate last works on it, from the moment it finishes eating it” oraz „For 180 game minutes „Uderz” (D-144) deals 4 more damage with every weapon and for every character, while „Rzuć”, „Kopnij”, „Kontra” and the spells deal what they deal without it”.
- D-1027 — wiersz działającej potrawy i jej zdanie w objaśnieniu; słowa zostają.
- D-1091 — „The data of those fed say what they eat and how much satiety a portion of each thing gives them” oraz „„Nakarm” does not start with a thing that those on the map do not eat.”
- D-1092 — „Nothing that can be eaten, neither a food nor a dish, and no carcass and no meat goes from the chest into a map run on a map that asks in its solving condition for those on it to stay fed (D-136).”
- D-1310 — „No character eats raw meat, on a map or at the camp.”
- D-1331 — „The warning follows what the character can do and not the name of its archetype, and sending stays allowed.”
- D-1040 — „No files of loop2's simulation, the files of game data among them, depend on each other in a circle.”

## Settlements to record

Candidates: 0 shown, 0 accepted — 2027-01-01

none

## Out of scope

- Nowe potrawy, mapy i rodzaje skutku.
- Rysunek tła za karmionymi: pień, chata i wóz.
- Zasady gry, liczby, zapis gry i pomiar map.

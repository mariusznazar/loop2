---
title: "loop2: po edycji reguły program wraca w to samo miejsce i pokazuje, co się zmieniło"
status: draft
created: 2026-12-30
updated: 2026-12-30
tags: [zadanie]
related: "the note of the project in the author's backlog"
---

## Po co to

- **Jak jest dziś:** po zamknięciu edycji lista reguł wraca przewinięta tak, że nowa reguła stoi na samym dole ekranu.
- **Kto to odczuwa:** Mariusz przy każdej dodanej albo zmienionej regule w dłuższym programie. Ma wrażenie, że gra wyrzuciła go w losowym miejscu, i nie wie, czy przewijać w górę, czy w dół.
- **Co jeśli nic:** gra działa, ale pisanie dłuższego programu dalej męczy, bo po każdej zmianie trzeba od nowa szukać swojego miejsca.

# loop2: po edycji reguły program wraca w to samo miejsce i pokazuje, co się zmieniło

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Po zamknięciu edycji reguły lista staje przewinięta inaczej niż przed nią, z nową regułą na samym dole ekranu, więc gracz nie wie, gdzie jest i co się zmieniło.

### To do

1. Gdy gracz zamyka edycję reguły albo grupy („Gotowe”, „← Program”, „← Funkcja”, Escape, usunięcie, „Kopiuj z regułami”, „Zrób z tego funkcję”, „Rozwiń na reguły”), lista stoi w oknie tam, gdzie stała, gdy gracz ostatnio ją widział, czyli przy otwarciu edycji. Po „Kopiuj regułę”, które od razu otwiera edycję kopii, liczy się miejsce sprzed pierwszej z tych edycji.
2. Jeśli w tym położeniu wiersza, na który wraca fokus, nie widać w całości spod przypiętych pasków, lista przewija się tak, żeby stał na środku okna. Tak samo jest z miejscem po usuniętej regule albo grupie.
3. Wiersz utworzonej albo zmienionej reguły dostaje na około 1 s bursztynową ramkę wewnątrz krawędzi, o grubości 2 px, która gaśnie. Przy grupie ramkę dostaje jej nagłówek, a przy regule w zwiniętej grupie nagłówek tej grupy. Nic się nie przesuwa, a tło i pasek stanu wiersza zostają widoczne.
4. Ramki nie ma, gdy przy zamknięciu reguła albo grupa jest taka sama jak przy otwarciu edycji, także gdy gracz coś zmienił i cofnął. Nowa reguła i kopia dostają ją zawsze, a oryginał kopii tylko wtedy, gdy też został zmieniony.
5. Po „Rozwiń na reguły” ramkę dostaje każda reguła, która stanęła w miejscu rozwiniętej, a po „Zrób z tego funkcję” nagłówek grupy.
6. Po usunięciu reguły albo grupy w miejscu, w którym stała, na około 1 s pojawia się i gaśnie bursztynowa linia o grubości 2 px, grubsza od zwykłej linii między wierszami. Pojawia się także na początku i na końcu listy, w pustej grupie nad zdaniem „Pusta grupa — przepuszcza dalej.”, a przy zwiniętej grupie pod jej nagłówkiem. Sąsiednie wiersze nie dostają ramki.
7. Przy ustawieniu systemu „ogranicz ruch” ramka i linia pojawiają się od razu, stoją około 1 s i znikają bez wygaszania.
8. Punkty 1–7 działają tak samo na ekranie Programy, na ekranie przejścia mapy i w regułach funkcji, w układzie komputera i telefonu.
9. Styleguide `guidelines/styleguide-browser-view.md`, reguła „Program editor and the editing of a rule”, opisuje ramkę i linię.

### Questions to settle

- Jak wygląda znak na zmienionym wierszu?
  - Answer: bursztynowa ramka wewnątrz krawędzi wiersza, 2 px, gaśnie przez około 1 s.
  - Not chosen:
    - bursztynowe tło — na sekundę zakrywa tło „ta reguła wygrywa”; przy kryciu 20% szary tekst ma kontrast 3,9:1 przy wymaganych 4,5:1, a przy 12% tło prawie nie odróżnia się od panelu (1,24:1)
    - tło takie jak pod kursorem — ledwo widoczne (1,13:1) i nie do odróżnienia od najechania myszą
  - Source: doradca dnia (sesja Pętla /doradca-dnia) w imieniu Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „1a”
- Co pokazuje miejsce po usuniętej regule albo grupie?
  - Answer: bursztynowa linia między wierszami, 2 px, gaśnie przez około 1 s; przy zwiniętej grupie pod jej nagłówkiem.
  - Not chosen:
    - ramka na wierszu, który wszedł w to miejsce — wygląda, jakby gracz zmienił sąsiednią regułę
  - Source: doradca dnia (sesja Pętla /doradca-dnia) w imieniu Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „2a”
- Czy ramka pojawia się, gdy gracz coś zmienił i cofnął, i czy dostaje ją także zmieniony oryginał kopii?
  - Answer: ramka jest tylko wtedy, gdy reguła albo grupa różni się od tej sprzed edycji; nowa reguła i kopia mają ją zawsze, a oryginał kopii tylko wtedy, gdy też był zmieniony.
  - Not chosen:
    - znak po każdej zmianie, także cofniętej, i tylko na wierszu, z którego gracz wraca — pokazuje zmianę, której nie ma, a zmiany oryginału nie pokazuje
  - Source: doradca dnia (sesja Pętla /doradca-dnia) w imieniu Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „3a”

## Context

- Słowa Mariusza, 2026-12-30: „nie dałoby się wrócić w takim miejscu w jakim się program opuszczało? albo żeby to było na środku mojego ekranu? i dodatkowo może dodać jakąś krótką animację na tej regule którą właśnie utworzyłem, edytowałem, albo w miejscu w którym usunąłem regułę/grupę?”.
- Dziś przewija i ustawia fokus Hook `useOpenRule` w `src/browser/view/open-rule.ts`, wspólny dla programu (`program-panel.tsx`) i funkcji otwartej osobno (`function-list.tsx`). `scrollInto(target, "nearest")` przewija tylko tyle, żeby wiersz się zmieścił, i stąd nowa reguła przy dolnej krawędzi.
- Co dostaje fokus po usunięciu, wybiera `focusAfterDeletion` w `src/browser/view/rule-editing.tsx`, i to się nie zmienia.
- Wzór zapamiętania miejsca strony to `useVerticalPlace` w `src/browser/view/maps-screen.tsx`.
- Wzór ramki wewnątrz krawędzi wiersza to `.rule-list-row.rule-apart` w `src/browser/program-panel.css` (D-811).
- Ograniczenie ruchu czyta sam CSS, nie TypeScript (styleguide, D-04).
- Zdanie D-350 o przewinięciu cytują testy w `tests/view/program-panel.test.mjs` i `tests/view/rule-editing-place.test.mjs`.
- Przed cyklem dołącz `main` z naprawami po mapie kucharza (zadanie `loop2-naprawy-po-mapie-kucharza`).
- Zadanie o pustych miejscach w funkcjach (notatka w backlogu autora) dotyka tych samych plików ekranu, więc te dwa zadania nie idą naraz.
- Z PR 313 (https://github.com/mariusznazar/loop2/pull/313, zmienne w funkcjach): przy końcowym przejściu ekranów sprawdź też to, czego tamten cykl nie obejrzał: na telefonie wybór wartości w edycji reguły i stronę funkcji; stary zapis z trwającym przejściem i funkcją, wczytany w nowej wersji; liczniki i passę po odświeżeniu strony; powód „{rzecz} tu nie pasuje” w rozwiniętej regule podczas przejścia. Drobną usterkę popraw przy okazji, większą opisz w PR.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- D-350, zmienia się drugie zdanie: „Once the editing closes, the list stands with the rule groups folded as they were when it opened, scrolled so that the row of the rule, or the header of its group where the group is folded, stands in sight.” Zostaje w nim zwinięcie grup, a miejsce listy podaje nowa decyzja.
- D-499, dochodzi użycie: „it stands only in the uses this decision names”. Nowe użycie to krótka ramka albo linia przy tym, co gracz właśnie zmienił w programie.
- D-987, bez zmiany: „puts a duplicate of the group with its rules, in their order, right under it and brings back the list with the duplicate unfolded and in sight”.
- D-303, bez zmiany: „A program rule and a rule group are deleted at once, at the click, with no question.”

## Settlements to record

Candidates: 2 shown, 2 accepted — 2026-12-30

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Po zamknięciu edycji lista stoi tam, gdzie gracz ostatnio ją widział, a gdy zmienionego wiersza albo miejsca po usunięciu nie widać tam w całości, staje ono na środku okna. | decision (D-1220) | To do 1 i 2; propozycja doradcy dnia przyjęta 2026-12-30: „4 tak” | przewinąć wiersz zawsze na środek |
| 2 | Bursztynowa ramka gasnąca przez około 1 s pokazuje regułę albo grupę utworzoną lub zmienioną w edycji, a taka sama linia miejsce po usuniętej; edycja bez zmiany nie pokazuje nic. | decision (D-1221) | To do 3–7 i trzy pytania z Questions to settle | podświetlić sąsiada usuniętej reguły albo wiersz, którego nikt nie zmienił |

## Out of scope

- „+ grupa” i przeciąganie reguł: lista stoi wtedy cały czas na ekranie.
- Zamknięcie edycji przez pytanie „Zapisać, odrzucić, wrócić?” albo przez pokazanie innego programu: działa jak dziś.

---
title: "loop2: ręczne usuwanie rzeczy ze skrzynki"
status: draft
created: 2026-12-26
updated: 2026-12-26
tags: [zadanie]
related: "a note of the author's backlog"
---

# loop2: ręczne usuwanie rzeczy ze skrzynki

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Skrzynka mieści 60 sztuk i zapełnia się, zanim pojawi się rzemieślnik, a zbędnych rzeczy nie można się z niej pozbyć; najmocniej odczuwa to gracz na początku gry, zwłaszcza z włączoną pętlą zarabiania.
- Dopóki skrzynka jest pełna, nowy łup przepada.

### To do

1. Gracz wyrzuca rzeczy ze skrzynki w szczegółach rzeczy, które otwiera kafel zakładki „Skrzynka” w Siedzibie (D-503). Wyrzucona rzecz przepada, nic nie daje w zamian i od razu zwalnia miejsce.
2. Szczegóły rzeczy liczonej (jeden kafel z liczbą, np. patyki) mają pole liczby, na start 1, od 1 do tylu, ile sztuk leży w skrzynce. Obok stoi zwykły przycisk „Wszystkie”, który tylko wpisuje w pole całą liczbę, i przycisk niszczący z liczbą z pola, np. „Wyrzuć 40”, który wyrzuca tyle sztuk od razu, bez pytania. Liczba na przycisku zmienia się w trakcie wpisywania; liczbę większą niż zapas przycisk obniża do zapasu, a przy pustym polu, zerze albo ułamku jest nieaktywny.
3. Szczegóły pojedynczej sztuki (rzeczy trzymanej sztuka po sztuce, z własnymi liczbami, np. tłuk) mają przycisk niszczący „Wyrzuć”. Kliknięcie niczego nie wyrzuca, tylko pokazuje w jego miejscu zdanie „Ta sztuka przepadnie na zawsze.” w `warning` z niszczącym „Tak, wyrzuć”, które wyrzuca tę sztukę, i zwykłym „Wróć”, które przywraca przycisk; reszta szczegółów, z liczbami sztuki, zostaje widoczna.
4. Po wyrzuceniu części sztuk rzeczy liczonej szczegóły zostają otwarte z nową liczbą „w skrzynce: {n}”, a pole wraca do 1. Po wyrzuceniu ostatniej sztuki rzeczy liczonej albo pojedynczej sztuki szczegóły się zamykają.
5. Wyrzucać można zawsze, także w czasie przejścia ręcznego i pętli zarabiania.

### Acceptance criteria

- Gra wyrzuca dokładnie tyle sztuk, ile pokazywał przycisk w chwili kliknięcia, także gdy gracz klika go zaraz po wpisaniu liczby, bez wychodzenia z pola. Gdy pętla zabrała w tym czasie część zapasu, przycisk pokazuje najwyżej to, co zostało, i najwyżej tyle przepada.
- Wyrzucona zostaje ta sztuka, którą pokazywały szczegóły, a nie inna tego samego rodzaju. Gdy żadnej równej jej sztuki już nie ma, nie przepada nic, a szczegóły zamykają się bez komunikatu (tak samo znajduje sztukę zakładanie wyposażenia, D-461).
- Gdy w skrzynce leżą dwie identyczne sztuki, wyrzucenie jednej zamyka szczegóły, zamiast pokazać w nich drugą.
- Karta rzeczy na ekranie Wiedza, która ma wspólną treść ze szczegółami skrzynki, nie dostaje przycisków.

### Questions to settle

- Ile sztuk usuwa się naraz z kafla z liczbą?
  - Answer: pole liczby, na start 1, i przycisk obok; dodatek: obok pola przycisk „Wszystkie”, który tylko wpisuje w pole całą liczbę sztuk, a wyrzuca dopiero „Wyrzuć”. Doradca napisał „mały przycisk”; ma on wygląd zwykłego przycisku, bo przewodnik wyglądu nie dopuszcza małego na ekranie Siedziby (Context).
  - Not chosen:
    - dwa przyciski, „1” i „wszystkie” — zostawienie 10 z 40 patyków to 30 kliknięć
    - tylko wszystkie naraz — nie da się zostawić części zapasu, więc gracz traci też to, czego potrzebuje
  - Source: Mariusz, 2026-12-26, „jest ok” (przekazane przez doradcę dnia); wcześniej wybór doradcy dnia w jego imieniu: „1 a z dodatkiem […] wyrzucenie całego kafla to dwa dotknięcia bez klawiatury”
- Czy gra pyta przed usunięciem albo pozwala je cofnąć?
  - Answer: pyta tylko przy pojedynczej sztuce z własnymi liczbami; rzeczy liczone wyrzuca od razu, a przycisk pokazuje liczbę, np. „Wyrzuć 40”.
  - Not chosen:
    - nigdy nie pyta — jedno pomyłkowe dotknięcie bezpowrotnie zabiera np. dobry tłuk
    - pyta zawsze — jedno kliknięcie więcej przy każdym kaflu
    - bez pytania, z „Cofnij” — najwięcej pracy; gra musi pamiętać usunięte rzeczy, a pętla może w tym czasie zająć zwolnione miejsce
  - Source: Mariusz, 2026-12-26, „jest ok” (przekazane przez doradcę dnia); wcześniej wybór doradcy dnia w jego imieniu: „rzeczy liczone od razu, bo wpisanie liczby jest już osobnym krokiem. Żeby ograniczyć pomyłkę 40 zamiast 4, przycisk pokazuje liczbę”
- Jak nazywa się przycisk?
  - Answer: „Wyrzuć”.
  - Not chosen:
    - „Usuń” — w grze kasuje dziś programy i pozycje planu wyprawy, nie rzeczy
  - Source: Mariusz, 2026-12-26, „jest ok” (przekazane przez doradcę dnia); wcześniej wybór doradcy dnia w jego imieniu: „3 a: „Wyrzuć””
- Co dzieje się ze szczegółami po wyrzuceniu, kiedy wolno wyrzucać i czy gra ostrzega o pętli?
  - Answer: szczegóły jak w To do 4; wyrzucać można zawsze, także gdy trwa przejście albo pętla; pętla bierze na następne przejście tyle, ile zostało, a gra o tym nie ostrzega; rzeczy założonych na postać wyrzucanie nie dotyczy.
  - Source: wyrzucanie zawsze, także w pętli i bez ostrzeżenia: Mariusz, 2026-12-26, „jest ok” (przekazane przez doradcę dnia); zamykanie szczegółów i rzeczy założone na postać: propozycja agenta przyjęta przez doradcę dnia w imieniu Mariusza, przez Mariusza niepotwierdzone, 2026-12-26: „trzy Twoje propozycje przyjęte”
- Co robi przycisk, gdy w polu stoi zła liczba?
  - Answer: liczbę ponad zapas obniża do zapasu, a przy pustym polu, zerze i ułamku jest nieaktywny.
  - Not chosen:
    - każdą złą liczbę poprawia na najbliższą dobrą, jak próg w regule programu — z zera robi 1, więc może przepaść sztuka, której gracz nie chciał wyrzucić
  - Source: doradca dnia w imieniu Mariusza, przez Mariusza niepotwierdzone, 2026-12-26: „1 a”
- Jak brzmi pytanie przy pojedynczej sztuce?
  - Answer: „Ta sztuka przepadnie na zawsze.” z „Tak, wyrzuć” i „Wróć”, a liczby sztuki zostają widoczne.
  - Source: propozycja agenta przyjęta przez doradcę dnia w imieniu Mariusza, przez Mariusza niepotwierdzone, 2026-12-26: „3 akceptuję cały opis (przeczytany)”

## Context

- Źródło: uwagi Mariusza po graniu, `a private note of the author`, „Notatki podręczne”: „Zanim się pojawi rzemieślnik to skrzynka się przepełnia i nic się z tymi rzeczami ze skrzynki nie da zrobić. Zastanawiam się czy by przypadkiem nie dodac możliwości usunięcia przedmiotów ze skrzynki ręcznie”.
- Miejsca w kodzie (na commicie 51590dde): zakładkę i szczegóły rysuje `src/browser/view/chest-grid.tsx`; ich treść, wspólną z kartą Wiedzy, `src/browser/view/item-details.tsx`; czyny Siedziby podaje do gry `src/browser/view/headquarters-entry.ts`.
- Skrzynka trzyma stan w dwóch miejscach, które muszą się zgadzać: liczby wszystkich rzeczy w `team.chest.pieces` i sztuki z liczbami w `team.chestPieces`. Wzorem jest `putOnPiece` w `src/browser/sim/gear.ts`, który zdejmuje sztukę z obu.
- Dziś szczegóły sztuki, której już nie ma, przechodzą na pierwszą równą jej sztukę (`followed` w `chest-grid.tsx`); To do 4 jest od tego wyjątkiem po wyrzuceniu.
- Wspólne pole liczby zatwierdza wpis dopiero po Enterze albo wyjściu z pola (`src/browser/view/controls/react-number-field.tsx`); stąd pierwsze kryterium. Regułę liczb daje polu ekran (D-395).
- `guidelines/styleguide-browser-view.md`, reguła „Main button, secondary action and tab”, podaje jako zły przykład „mały przycisk na ekranie Siedziby”. Wzór pytania z To do 3 to potwierdzenie „Zablokuj” (sekcja „The list of accounts”), a fokus po zniknięciu klikniętego przycisku prowadzi reguła „Focus does not fall to the page”.
- Zadanie nie zmienia kształtu zapisu gry ani balansu, więc nie wymaga pomiaru `progression`.
- Cykl rusza po scaleniu wydobycia rzemieślnika (gałąź `task/wydobycie-rzemieslnika`). Stan tej gałęzi na 68a33efc: nie rusza `chest-grid.tsx`, `item-details.tsx`, `headquarters-entry.ts` ani `gear.ts`. Zmienia za to:
  - `src/browser/sim/pieces.ts` i `src/browser/view/gear-lines.ts`: kilof i osełka dochodzą jako rzeczy trzymane sztuka po sztuce, a kilof może nie mieć liczby skrócenia; ruda dochodzi jako rzecz liczona. Wyrzucanie ma je objąć bez osobnych przypadków.
  - `foundations/decisions.md`: brzmienie D-484 (niżej) i nowe numery, dziś do D-958. Cykl czyta decyzje na nowo i bierze następny wolny numer.
  - `guidelines/styleguide-browser-view.md` i `src/browser/sim/saved-game.ts`: inne miejsca niż w tym zadaniu, możliwe konflikty tekstu.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- D-503 — zmienia się: szczegóły rzeczy dostają kontrolki wyrzucania. „The details hold the icon and the name of the item, how many of it the chest holds, its description, where it comes from and its base values as the screen Wiedza gives them for that item (D-416), and of a piece its numbers in the words of its kind (D-471), and they close with „✕”, with a click outside them and with Escape.”
- D-507 — zmienia się: „Wyrzuć” dochodzi do listy przycisków niszczących. „The buttons „Zakończ”, „Usuń”, „Porzuć zmiany”, „Przełącz postać na ten program”, „Zatrzymaj” and „Zacznij od nowa” (D-402), in the window it opens too, and „Odrzuć” of the question „Zapisać, odrzucić, wrócić?” (D-173), are destructive buttons (D-44).”
- D-484 — zostaje; osobna czynność postaci o tej samej nazwie. „„Wyrzuć — {rzecz}” is an ordinary action of the character, carried out outside combat, that takes 1 game minute and takes one piece of its item out of the backpack, never out of the gear. The piece is lost: it is left on no tile and goes into no chest.”
- D-474 — zostaje: tam, gdzie wybiera gra, bierze pierwszą sztukę; tu sztukę wybiera gracz. „The chest and the backpack keep the pieces of a kind kept piece by piece in the order they came into them, a piece that comes in taking the last place, and where the game itself picks a piece of such a kind it takes the first”
- D-475 — zostaje. „The chest of Siedziba shows each piece of a kind kept piece by piece as a tile of its own with no count, its numbers standing in its name under the pointer and in its details, the pieces of one kind in the order they came into the chest, and a counted item as one tile of its kind with its count.”
- D-461 — zostaje; wzór znajdowania sztuki wybranej przez gracza. „choosing a cell moves that piece”
- D-50 — zostaje. „The chest belongs to a team and has a cap on the total count of pieces, by the same rule of capacity as the backpack.”
- D-44 — zostaje; przyciski i pole liczby są wspólnymi kontrolkami. „The screens of the browser view build every button, select list, number field, text field and cell of a pick from the shared controls of `src/browser/view/controls/`”
- D-395 — zostaje; regułę liczb z To do 2 daje polu ekran. „a rule that belongs to one screen, such as the rule of the numbers a field takes, the control receives from that screen”
- D-409 — zostaje. „An act of the player that depends on the passing of time goes through the store of the game state, which reads the clock and passes the time elapsed to the simulation before the act runs, so no act reads the clock itself before it calls the simulation.”
- D-207 — zostaje. „The game saves the game state on the server by itself right after each change of it the player makes”

## Settlements to record

Candidates: 5 shown, 5 accepted — 2026-12-26

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Rzeczy liczone gracz wyrzuca ze skrzynki w ich szczegółach, w wybranej liczbie, od razu i bez pytania. | decision | Questions to settle, „Ile sztuk…” i „Czy gra pyta…” | wyrzucanie wszystkich naraz albo pytanie przy każdym kaflu |
| 2 | Pojedynczą sztukę z własnymi liczbami gra wyrzuca dopiero po potwierdzeniu, bo nie da się jej odtworzyć. | decision | Questions to settle, „Czy gra pyta…” | wyrzucenie sztuki od pierwszego kliknięcia, jak „Usuń regułę” |
| 3 | „Wyrzuć” w szczegółach rzeczy ze skrzynki jest przyciskiem niszczącym. | sentence of D-507 | To do 2 i 3 | zwykły wygląd przycisku |
| 4 | Wyrzucać ze skrzynki można zawsze, także w czasie przejścia i pętli, a gra nie ostrzega, że pętla weźmie mniej. | decision | Questions to settle, „Co dzieje się…” | blokada albo ostrzeżenie w czasie pętli |
| 5 | Po wyrzuceniu pojedynczej sztuki szczegóły się zamykają, choćby w skrzynce leżała druga taka sama. | guidelines: styleguide | To do 4 | przejście szczegółów na drugą sztukę, jak przy innych zmianach skrzynki |

## Out of scope

- Program, który sam opróżnia skrzynkę (drugi pomysł z tej samej uwagi): programy w obozie wprowadza projekt 6.
- Zaznaczanie i wyrzucanie kilku różnych rzeczy naraz.

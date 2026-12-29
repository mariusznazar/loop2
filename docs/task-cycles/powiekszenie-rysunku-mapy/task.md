---
title: "loop2: przycisk przy rysunku mapy otwiera dużą mapę w oknie"
status: draft
created: 2026-12-29
updated: 2026-12-29
tags: [zadanie]
related: "the project's note in the author's backlog"
---

# loop2: przycisk przy rysunku mapy otwiera dużą mapę w oknie

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Na ekranie wyprawy na komputerze rysunek mapy stoi w kolumnie szerokiej na 220 px, więc na większych mapach ikony są drobne.
- Odczuwa to gracz, który chce sprawdzić, co leży na kafelkach.
- Bez zmiany rysunek zostaje mało czytelny, tym bardziej z każdą większą mapą.

### To do

1. W układzie komputera w wierszu nagłówka „Rysunek mapy”, po prawej, stoi zwykły mały przycisk „Powiększ”; gdy nie mieści się obok nagłówka, schodzi pod niego.
2. „Powiększ” otwiera na środku ekranu okno z nagłówkiem „Rysunek mapy”, dużym rysunkiem tej samej mapy i linią kafelka pod nim, w wyglądzie okna „Autorzy grafiki”; fokus przechodzi do okna, a wyprawa toczy się dalej w swoim tempie.
3. Rysunek w oknie jest tak duży, jak pozwala okno, i przy obszarze strony 1280 × 720 px stoi w nim cały razem z nagłówkiem i linią kafelka, bez przewijania, także na mapie 6 × 6 kafelków; na większym ekranie rośnie razem z oknem, bez stałej szerokości.
4. Rysunek i linia kafelka w oknie zmieniają się na żywo razem z wyprawą, a najechanie albo dotknięcie kafelka działa jak na małym rysunku: zaznacza ten sam kafelek na obu rysunkach i w tabeli „Teren”, a jego liczby pokazuje linia pod rysunkiem.
5. Okno zamyka „✕”, Escape, ponowne kliknięcie „Powiększ” i kliknięcie poza oknem, które działa też tam, gdzie trafiło; po „✕”, Escape i ponownym kliknięciu fokus wraca na „Powiększ”, a po kliknięciu poza oknem zachowuje się jak w innych takich oknach gry; okno zamyka się też przy wyjściu z ekranu wyprawy, także przyciskiem „wstecz” przeglądarki, i przy przejściu do układu telefonu, a otwiera je znów tylko „Powiększ”.
6. Koniec wyprawy zamyka okno mapy w chwili, w której samo otwiera się okno końca, i fokus bierze okno końca; odkrycie, które zatrzymuje wyprawę, zostawia okno mapy otwarte; po zamknięciu okna końca „Powiększ” dalej otwiera mapę skończonej wyprawy.
7. W układzie telefonu nie ma przycisku ani okna, a rysunek mapy rozciąga się do szerokości swojej karty, z zachowaniem proporcji i z limitem wysokości, przy którym mieści się cały na ekranie razem z linią kafelka, pod przyklejonym paskiem zakładek.

### Acceptance criteria

- Po zamknięciu okna nie zostaje zaznaczenie kafelka, nad którym stał w nim kursor.

### Questions to settle

- Jak gracz powiększa rysunek mapy na komputerze?
  - Answer: przycisk przy rysunku otwiera dużą mapę w oknie. Wyprawa toczy się dalej, a mapa w oknie zmienia się na żywo. Najechanie albo dotknięcie kafelka działa tak samo jak na małym rysunku. Przyjęty koszt: okno zasłania scenę.
  - Not chosen:
    - przycisk poszerza rysunek w miejscu — plecak i wyposażenie mają mniej miejsca
  - Source: Mariusz, 2026-12-29: „Przydałaby się możliwość powiększenia rysunku mapy”, a o wybranej drodze: „a - dokładnie to miałem na myśli”.
- Gdzie na komputerze stoi okno z dużą mapą?
  - Answer: na środku ekranu, jak okno „Autorzy grafiki”; przyjęty koszt: zasłania scenę i część programu po prawej.
  - Not chosen:
    - nad lewą kolumną, z całym programem w zasięgu wzroku — nowy rodzaj położenia okna, którego gra nie ma, i mniej miejsca na mapę
  - Source: doradca dnia w imieniu Mariusza (niepotwierdzone przez Mariusza), 2026-12-29: „1 a”.
- Czy kliknięcie poza oknem je zamyka?
  - Answer: tak, jak w pozostałych takich oknach gry, i działa tam, gdzie trafiło; przyjęty koszt: „Pauza” albo zmiana tempa zamyka mapę.
  - Not chosen:
    - zamyka tylko „✕”, Escape albo ponowne kliknięcie przycisku — wyjątek od reguły wyglądu gry i nowa opcja we wspólnym oknie
  - Source: doradca dnia w imieniu Mariusza (niepotwierdzone przez Mariusza), 2026-12-29: „2 a”, „Escape i przycisk oddają fokus jak w innych oknach”.
- Jak wygląda przycisk przy rysunku?
  - Answer: zwykły mały przycisk z napisem „Powiększ” w wierszu nagłówka „Rysunek mapy”, po prawej; gdy się nie mieści, schodzi pod nagłówek.
  - Not chosen:
    - sama lupa, ikona, którą gra już ma — lupa oznacza dziś wyszukiwanie, więc znaczyłaby dwie rzeczy
    - nowa ikona powiększenia — Mariusz musi ją wybrać, a zadanie na to czeka
  - Source: doradca dnia w imieniu Mariusza (niepotwierdzone przez Mariusza), 2026-12-29: „3 a”, „napis „Powiększ”, bez nowej ikony”.
- Co dostaje gracz w układzie telefonu?
  - Answer: bez przycisku i okna; rysunek rozciąga się do szerokości swojej karty, z limitem wysokości, żeby nie urósł ponad ekran.
  - Not chosen:
    - to samo okno jako arkusz od dołu — dodatkowe dotknięcie dla ikony większej o ok. 1 px, a przewinięcie strony zamyka arkusz
    - bez zmian — rysunek zostaje taki jak dziś, a na mniejszych mapach po bokach jest puste miejsce
  - Source: doradca dnia w imieniu Mariusza (niepotwierdzone przez Mariusza), 2026-12-29: „4 a”.
- Czy limit wysokości rysunku w układzie telefonu zostawia miejsce na linię kafelka pod nim?
  - Answer: tak; rysunek i linia kafelka mieszczą się razem na ekranie, pod przyklejonym paskiem zakładek.
  - Not chosen:
    - limit dotyczy samego rysunku — po najechaniu na kafelek trzeba przewinąć, żeby zobaczyć liczby
  - Source: doradca dnia w imieniu Mariusza (niepotwierdzone przez Mariusza), 2026-12-29: „a”.
- Czy okno zamyka wyjście z ekranu wyprawy i przejście do układu telefonu, czy „Powiększ” działa po końcu wyprawy i czy okno rośnie na większym ekranie?
  - Answer: tak, wszystkie trzy, jak w punktach 3, 5 i 6 części „To do”.
  - Source: doradca dnia w imieniu Mariusza (niepotwierdzone przez Mariusza), 2026-12-29: „Trzy dopiski pasują”.
- Co dzieje się z otwartym oknem mapy, gdy wyprawa się kończy albo zatrzymuje ją odkrycie?
  - Answer: koniec wyprawy zamyka mapę w chwili, gdy samo otwiera się okno końca; odkrycie zostawia ją otwartą; przyjęty koszt: po odkryciu czas stoi, a pasek z „Wznów” może być częściowo zasłonięty.
  - Not chosen:
    - oba zdarzenia zamykają mapę — mapa znika w trakcie oglądania, a w nowej grze odkrycia są częste
    - żadne jej nie zamyka, a okno końca czeka pod mapą — gracz może nie zauważyć, że postać zginęła
  - Source: doradca dnia w imieniu Mariusza (niepotwierdzone przez Mariusza), 2026-12-29: „5 a”.

## Context

- Zadanie nie zależy od innych zadań i nie zmienia zasad ani zapisu gry.
- Liczby policzone z kodu, nie zmierzone w przeglądarce: rysunek mapy 6 × 6 (największej dziś) ma swoje 278 px szerokości, w kolumnie na komputerze zostaje z tego 186 px, a ikona ma ok. 11 px; w oknie przy 1280 × 720 px rysunek miałby ok. 550 px, a ikona ok. 33 px; na telefonie karta mieści ok. 310 px.
- Mały rysunek i linię kafelka stawia `WorldGoods` w `src/browser/view/world-area.tsx` (sekcja z nagłówkiem „Rysunek mapy”), a sam rysunek `src/browser/view/terrain-drawing.tsx`; zaznaczony kafelek trzyma ekran w `src/browser/view/run-screen.tsx`.
- Wspólna część okien nad ekranem to `src/browser/view/over-screen.tsx`; okno na środku ekranu, z którego bierze się wygląd, to `CreditsWindow` w `src/browser/view/credits-section.tsx` z regułami w `src/browser/credits.css`.
- Zanik rysunku pod kursorem nie wysyła zdarzenia zejścia kursora, stąd kryterium o zaznaczeniu po zamknięciu.
- Ekran wyprawy jest przy wyjściu tylko ukrywany (`lives: "always"` w `src/browser/view/run-entry.ts`), a wspólna część okien rysuje okno w `body` strony, więc bez osobnego zamknięcia mapa zostałaby po „wstecz” nad innym ekranem.
- Zaznaczenie dotknięciem zachowuje się przy zamknięciu okna tak, jak mówi D-19: zdejmuje je dopiero dotknięcie gdzie indziej.
- Układ telefonu obejmuje też wąskie okno na komputerze, do 1279 px, stąd limit wysokości rysunku.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- **D-19** (zadanie jej nie zmienia; rysunek w oknie i na telefonie trzyma się jej tak samo). „The drawing of the game map is a picture, not a control: its only interactions are hovering a tile and tapping it, each of which marks the tile's row in the list of revealed tiles, and the numbers of stock stand in that list and in the line under the drawing, which shows the hovered or the tapped tile or else the character's tile, never on the drawing. A tap with a finger on a tile keeps its row marked until a tap elsewhere takes the mark off, hovering with the pointer on a computer stays as it is, and a click of a mouse on a tile changes nothing.”
- **D-311** (bez zmian; przycisk staje przy rysunku, a okno końca otwiera się jak dziś). „under them the backpack and the gear beside the drawing of the map, with the line of a tile under the drawing.” „It opens of itself at the end of the map run once the scene's effect of the death or the completion has played, so that the effect is seen”
- **D-370** (bez zmian). „The window takes the focus when it opens, Escape is read in the window and not on the document, and nothing traps the focus, so the menu bar above the window stays within the keyboard's reach”
- **D-515** (bez zmian treści zakładki „Plecak”). „„Plecak” the backpack, the gear and the lines below them (D-186), the drawing of the map with the line of a tile and the table of revealed tiles under it.”
- **D-122** (bez zmian). „When something is discovered in a map run the player starts, the map run stops in the same pause as after „Pauza”: the clock in the header reads „Minuta {game minute} (pauza)”, and the player goes on with „Wznów”.”
- **D-40** (bez zmian). „A block over the screen, a step and a window of the tutorial (D-482) among them, stands on `panel`, framed in `accent` at 3:1 or more against what it touches (D-42), and may cast a shadow.”
- **D-44** (bez zmian; „Powiększ” to wspólny zwykły przycisk). „The screens of the browser view build every button, select list, number field, text field and cell of a pick from the shared controls of `src/browser/view/controls/`”
- **D-396** (bez zmian). „In the phone layout every screen fits the width of the window with no scroll to the side and no text over the border of its frame, and everything the game offers is done by touch.”
- Inwariant **terrain-drawing-numbers** (bez zmian; obejmuje też rysunek w oknie). „The drawing of the game map (the terrain drawing, not the scene) shows no number of the stock a tile holds.”

## Settlements to record

Candidates: 4 shown, 4 accepted — 2026-12-29

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | W układzie komputera przycisk „Powiększ” przy rysunku mapy otwiera na środku ekranu okno z dużą mapą; wyprawa toczy się dalej, mapa w oknie zmienia się na żywo, a kafelki działają jak na małym rysunku. | decision | pytanie „Jak gracz powiększa rysunek mapy na komputerze?” i „Gdzie na komputerze stoi okno z dużą mapą?” | czy otwarcie mapy zatrzymuje wyprawę i czy rysunek rośnie w miejscu |
| 2 | W układzie telefonu nie ma przycisku ani okna, a rysunek mapy rozciąga się do szerokości swojej karty, z limitem wysokości, który zostawia miejsce na linię kafelka. | decision | pytanie „Co dostaje gracz w układzie telefonu?” | dołożyłby arkusz od dołu, jak przy innych oknach |
| 3 | Koniec wyprawy zamyka okno mapy w chwili, gdy otwiera się okno końca, a odkrycie zostawia je otwarte. | decision | pytanie „Co dzieje się z otwartym oknem mapy, gdy wyprawa się kończy albo zatrzymuje ją odkrycie?” | zostawiłby mapę nad oknem końca albo zamykał ją przy każdym odkryciu |
| 4 | Okno mapy zamyka kliknięcie poza nim, które działa tam, gdzie trafiło, jak w pozostałych takich oknach gry. | guidelines: styleguide | pytanie „Czy kliknięcie poza oknem je zamyka?” | zostawiłby okno otwarte przy „Pauzie” |

Wiersze 1–3 odpowiadają na jedno pytanie (jak gracz widzi rysunek mapy większy), więc mogą stanąć w jednej decyzji; nowa decyzja dostaje numer od D-1100 (doradca dnia, 2026-12-29). Wiersz 4 to dopisanie okna do listy w regule „A block over the screen closes where the click lands”.

## Out of scope

- Tabela odkrytych kafelków „Teren” w oknie mapy.
- Pauza i zmiana tempa z wnętrza okna mapy.

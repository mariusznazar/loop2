---
title: "loop2: rysunek mapy ma na telefonie własną zakładkę"
status: draft
created: 2026-12-31
updated: 2026-12-31
tags: [zadanie]
related: ["the project's note"]
---

# loop2: rysunek mapy ma na telefonie własną zakładkę

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Na telefonie rysunek mapy stoi w przejściu mapy w zakładce „Plecak”, pod plecakiem i wyposażeniem, więc gracz musi go szukać pod nazwą, która o nim nie mówi, i przewijać.
- Podróże z projektu 7 mają mieć na telefonie własną zakładkę ze światem; mapy mają dostać ją wcześniej, w tym samym miejscu.

### To do

Dotyczy układu telefonu na ekranie przejścia mapy. Wzorem wyglądu są makiety (ścieżki w Context), warianty 1 a i 2 a.

1. Pasek zakładek ma cztery zakładki w kolejności „Program”, „Kronika”, „Plecak”, „Teren”, równej szerokości. Pod nazwą „Teren” nie ma licznika ani opisu.
2. Zakładka „Teren” pokazuje kartę „Rysunek mapy” z linią kafelka, a pod nią tabelę odkrytych kafelków, obie takie jak dziś, bez przycisku „Powiększ”.
3. W zakładce „Plecak” zostają plecak, wyposażenie i zdania pod nimi (rozwiązana mapa, wprawa, plan zabierania). Rysunku ani tabeli już tam nie ma.
4. „Teren” zachowuje się jak pozostałe zakładki telefonu: wybór trwa przez całe przejście, wyjście z ekranu i „Restart”, a po wysłaniu postaci i po przeładowaniu strony wybrany jest „Program”. Wybór na telefonie i wybór na komputerze dalej nie wpływają na siebie, także gdy w obu jest „Teren”.
5. Zaznaczenie kafelka znika przy wyjściu z zakładki „Teren”, tak jak dziś przy wyjściu z „Plecaka”.
6. Podpowiedź samouczka przy odkryciu kończy się słowami „pokazuje tabela odkrytych kafelków — w zakładce „Teren”.”, bez wzmianki o „Plecaku”.
7. Styleguide `guidelines/styleguide-browser-view.md` i skill `.claude/skills/loop2-play/SKILL.md` (akapit „Tap a tile of the drawing of a map”) mówią o czterech zakładkach i o tabeli w „Terenie”.

### Acceptance criteria

- W oknie 360 × 740 cztery zakładki stoją bez przewijania paska i strony w bok, a żaden napis nie wychodzi poza swoją zakładkę, także przy dwucyfrowej liczbie grup programu.

### Questions to settle

- 1. Jak nazywa się nowa zakładka?
  - Answer: „Teren”, na mapie i później w podróży. Przyjęty koszt: makieta podróży wybrana przez Mariusza miała napis „Świat”, a na komputerze rysunek stoi poza zakładką „Teren”.
  - Not chosen:
    - „Mapa” — podróż nie jest w grze mapą, a „Mapy” w menu to lista wypraw
    - „Świat” — na małej mapie brzmi na wyrost, a w Kronice jest już przycisk „Świat” o innym znaczeniu
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2026-12-31: „1 a”
- 2. Czy tabela odkrytych kafelków idzie razem z rysunkiem, czy zostaje w Plecaku?
  - Answer: Idzie razem z rysunkiem. Przyjęty koszt: żeby porównać plecak z tym, co leży na polach, trzeba przełączyć zakładkę.
  - Not chosen:
    - tabela zostaje w Plecaku — po dotknięciu pola nie widać zaznaczonego wiersza, a nazwa „Plecak” dalej nie mówi o całej treści
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2026-12-31: „2 a”
- 3. Czy telefon dostaje przy rysunku przycisk „Powiększ”?
  - Answer: Nie. Przyjęty koszt: przesuwanie świata większego niż ekran ustala dopiero projekt 7.
  - Not chosen:
    - przycisk na telefonie — jedno dotknięcie więcej, a ikony większe o około 1 px
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2026-12-31: „3 a”

## Context

- Pomysł jest od Mariusza, 2026-12-31: dla podróży wybrał osobną zakładkę (`a mockup in the ignored runs directory of the main checkout`) i dodał, że mapa na mapach pewnie też powinna tam trafić.
- Projekt 7 dołoży w tej zakładce świat podróży; to zadanie nie buduje dla niego nic na zapas.
- Makiety z prawdziwego ekranu gry, 360 × 740 px, w `the mockups' folder in the author's notes`: `telefon_nazwa_zakladki.png` i `telefon_co_zostaje_w_plecaku.png`.
- Pomiar na `fb2698582`, 360 × 740 px: przy czterech zakładkach każda ma 86 px, a karta rysunku mapy Lasu z linią kafelka 341 px.
- Kod: zakładki `phoneTabs` i ukrywanie treści w `src/browser/view/run-screen.tsx`, typ `PhoneTab` w `chronicle.ts`, plecak i rysunek razem w `WorldGoods` w `world-area.tsx`, tabela w `tabs-area.tsx`, podpowiedź `discovery` w `src/browser/sim/data/hints.ts`.
- Pliki, które zadanie zmieni (przewidywane):
  - kod: cztery pliki z `src/browser/view/` wymienione wyżej, `src/browser/sim/data/hints.ts`, być może `src/browser/run-screen.css` i `src/browser/view/map-card.tsx`;
  - testy: `tests/sim/hints.test.mjs` oraz w `tests/view/` `run-screen-phone.test.mjs`, `run-screen-phone-acts.test.mjs`, `run-screen-phone-look.test.mjs`, `chronicle-picks.test.mjs`, `world-goods.test.mjs`, `world-goods-look.test.mjs`, `map-window.test.mjs`;
  - dokumenty: `foundations/decisions.md`, `guidelines/styleguide-browser-view.md`, `.claude/skills/loop2-play/SKILL.md`.
- Wspólne z `task/reguly-bez-skakania` (zmiany robocze, 2026-12-31): tylko `foundations/decisions.md` i `guidelines/styleguide-browser-view.md`, w innych miejscach. Zadania mogą iść obok siebie; gałąź scalana jako druga dołącza `main`.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- D-515, zmienia się: „stand above the tabs „Program”, „Kronika” and „Plecak”, whichever tab is picked” oraz „„Plecak” the backpack, the gear and the lines below them (D-186), the drawing of the map with the line of a tile and the table of revealed tiles under it.” Dochodzi „Teren” z rysunkiem, linią kafelka i tabelą, a „Plecak” je traci. W uzasadnieniu znika przyjęty koszt, że nazwa „Plecak” nie mówi o całej treści.
- D-276, zmienia się lista zakładek: „in the phone layout, Program, Kronika and Plecak of a map run”. Dochodzi Teren, także w przykładzie pola Verification: „„Program”, „Kronika” and „Plecak” of a map run as three tabs”.
- D-346, bez zmiany: „The phone layout keeps a pick of its own among its tabs (D-515), and a change of the width of the browser window across the threshold of the phone layout (D-396) during a map run changes neither pick”.
- D-19, bez zmiany: „hovering a tile and tapping it, each of which marks the tile's row in the list of revealed tiles”. Tabela pod rysunkiem trzyma zaznaczony wiersz w tej samej zakładce.
- D-1100, bez zmiany: „In the phone layout there is no button and no window: the drawing of the map takes the width of its card in its proportions, no higher than stands whole on the screen with the line of a tile under the bar of the tabs that sticks to its top.”
- D-311, bez zmiany: układ komputera z zakładkami „Kronika” i „Teren”.
- D-396, bez zmiany: „In the phone layout every screen fits the width of the window with no scroll to the side and no text over the border of its frame”.

## Settlements to record

Candidates: 1 shown, 1 accepted — 2026-12-31

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Na telefonie rysunek mapy z linią kafelka i tabelą odkrytych kafelków ma własną zakładkę „Teren”, a „Plecak” trzyma tylko plecak, wyposażenie i zdania pod nimi. | decision (D-1420), zmienia D-515 i D-276 | pytania 1 i 2 | nazwać zakładkę „Świat” jak na makiecie podróży albo zostawić tabelę w „Plecaku” |

## Out of scope

- Podróż i jej świat: buduje je projekt 7.
- Układ komputera.

---
title: "loop2: usunąć z gry obrazki schylania maga i rzemieślnika"
status: draft
created: 2026-12-26
updated: 2026-12-26
tags: [zadanie]
related: "the author's project note"
---

## Po co to

- **Jak jest dziś:** gra przy wejściu na mapę pobiera dwa obrazki schylającej się postaci, których w grze nic już nie pokazuje.
- **Kto to odczuwa:** gracz ze słabym łączem: gdy jeden z tych obrazków się nie wczyta, nie zobaczy całej animowanej sceny. Agenci utrzymują kod, skrypty i opisy rzeczy, której nie ma w grze.
- **Co jeśli nic:** zostaje zbędne pobieranie i zbędny powód, dla którego scena może się nie pokazać.

# loop2: usunąć z gry obrazki schylania maga i rzemieślnika

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Scena czeka na `assets/sprites/mage-bend.png` i `assets/sprites/craftsman-bend.png`, choć żadna czynność ich nie pokazuje, a brak jednego z nich zabiera graczowi całą animowaną scenę (D-552).

### To do

1. Usunąć pliki `assets/sprites/mage-bend.png` i `assets/sprites/craftsman-bend.png`.
2. Usunąć schylanie z danych i kodu gry: gra nie wczytuje tych obrazków, dane postaci ich nie wymieniają, a dane ruchów nie mają ruchu `bend`. Znika też kod, który służył tylko im.
3. Usunąć ze strony przeglądu rysunków wiersz „schylanie” obu postaci. Roboczy wariant postaci z plikiem `bend.png` strona odrzuca tak jak każdą nieznaną część.
4. Usunąć schylanie ze skryptów `scripts/mage-sprites.mjs` i `scripts/craftsman-sprites.mjs` i z materiałów: skrypty przestają robić te obrazki, a z plików `assets/sprite-sources/mage/frames.json` i `assets/sprite-sources/craftsman/frames.json` znika lista `bend`, która dziś w nich stoi.
5. Usunąć wzmianki o obu obrazkach i o arkuszu schylania z `README.md`, z obu kopii skilla `loop2-scene-art` (`.claude/skills/loop2-scene-art/SKILL.md` i identycznej `.agents/skills/loop2-scene-art/SKILL.md`), z `guidelines/styleguide-browser-view.md`, z komentarzy i z testów. Test, który sprawdza tylko schylanie, znika; test, który używa go jako przykładu, dostaje inny przykład i sprawdza dalej to samo.
6. Dać skryptowi `scripts/mage-sprites.mjs` opcję, która zapisuje stojącego maga w ubraniu startowym (pierwsza klatka stania, 64 × 64 px) do wskazanego pliku i nie zmienia niczego w `assets/sprites/`. Oba polecenia skilla `loop2-scene-art`, przewodnik wyglądu i test mierzący maga i wilka biorą wzór stąd.
7. Zmienić D-539 i D-710 tak, jak podaje *Decisions in play*.

### Acceptance criteria

- Gra wygląda i działa tak samo jak przed zmianą, a każdy inny plik w `assets/sprites/` zostaje bez zmiany co do bajtu, także po uruchomieniu obu skryptów.

### Questions to settle

- Co zastępuje trzecią klatkę `mage-bend.png` jako wzór stojącego maga w skillu, w przewodniku i w teście?
  - Answer: skrypt `scripts/mage-sprites.mjs` dostaje opcję, która na żądanie zapisuje stojącego maga w ubraniu startowym do pliku roboczego w `.runs/`.
  - Not chosen:
    - osobny gotowy obrazek stojącego maga w `assets/sprites/` — do gry znów trafia plik, którego gracz nie widzi, i trzeba go utrzymywać; cofnięcie tanie
    - same liczby (22 × 34 px) w skillu — znika podgląd, czy mag zasłania efekt; cofnięcie tanie
  - Source: 2026-12-26, „doradca dnia” za Mariusza (SendMessage), odpowiedź niepotwierdzona przez Mariusza: „1 a”

## Context

- Sprawdzone na main e0543db6: żaden wpis `PLAYS` w `src/browser/sim/data/` nie wskazuje ruchu `bend`, a gdy postaci brakuje rysunku do ruchu, `chooseMovement` w `src/browser/view/scene-movement.ts` bierze stanie albo bieg, nigdy schylanie.
- Obrazki wczytuje lista `SHEET_PICTURES` w `src/browser/view/scene-pictures.ts`. Pokazuje je tylko strona przeglądu rysunków, narzędzie na komputerze autora, które nie wchodzi do gry (D-600).
- Trzecia klatka `mage-bend.png` to jedyny gotowy obrazek całej stojącej figury maga; resztę gra składa z warstw. Korzystają z niej: skill `loop2-scene-art` w dwóch poleceniach (pomiar skali nowego rysunku, krok „The scale of a new drawing against the mage or the wolf”, i podgląd zasłaniania, krok „Whether the effect is covered by another element of the scene”), przewodnik w regule „The style of the mage and of the wolf” i test `test_the_box_of_the_visible_pixels_of_the_standing_wolf_and_the_standing_mage` w `tests/agent_workflow/test_scene_art_sheet_frames.py`.
- Ta klatka jest piksel w piksel pierwszą klatką stania maga złożoną z ciała i ubrania startowego (sprawdzone 2026-12-26), a `joinFigure` w `scripts/mage-sprites.mjs` już składa taką figurę w pamięci.
- Schylanie nie ma własnych rysunków części: wszystkie, których używa, są też w staniu, biegu albo umieraniu, więc arkusze części się nie zmieniają.
- `ravine-bend.png` i `bend` w plikach krajobrazu i pogody to zakręt jaru i falowanie powietrza od gorąca, nie schylanie; zostają.
- Pomiar mapy nie jest potrzebny: zadanie nie zmienia liczb gry ani programów.
- Zadania projektu 5, na które to czekało, są scalone.
- Cały opis przyjął 2026-12-26 „doradca dnia” za Mariusza (SendMessage), niepotwierdzone przez Mariusza: „2 a”.
- Numery nowych decyzji, gdyby były potrzebne: D-933 do D-949.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- D-539, zmienia się. Dziś: „The sheet of bending of each figure stays one finished file in the starting clothes. Both scripts join with the picture code of the skill `loop2-scene-art`.” Pierwsze zdanie znika, drugie zostaje. Z *Verification* znika „and that the sheet of bending stays whole”, a z *Rejected* „for the sheet of bending left whole: unknown”.
- D-710, zmienia się. Dziś: „The gathering of each resource is described so and uses no sheet, while the movements that the sheets of an archetype hold — standing, running, bending and dying — stay on those sheets.” Z wyliczenia znika „bending”. Z *Rationale* znika „the bend sheets stand unused, and the game loads two pictures that nothing shows”, a z *Rejected* punkt „for the bend sheets no action uses”, bo to zadanie robi to, co tam odłożono.
- D-552: „Where some of the scene's pictures do not load, the game asks once more for the missing ones, and no sentence stands meanwhile. Where that fails too, the player sees the still picture with the sentence”. Bez zmiany.
- D-600: „The page shows everything the game's data give the scene to draw, and a change that brings a new kind of drawing of the scene adds it to the page.” Bez zmiany: schylania dane już nie dają.
- D-711: „A figure that lacks a drawing the movement needs looks as it does with no movement, never half drawn.” Bez zmiany.
- D-720: „Outside a fight the scene shows every action but „Zbierz” and „Obchód” by a movement, which the game's data name and which enters the game together with the action.” Bez zmiany; pilnuje jej niezmiennik `scene-picture-coverage`.

## Settlements to record

Candidates: 1 shown, 1 accepted — 2026-12-26

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Wzorem stojącego maga jest klatka, którą na żądanie zapisuje skrypt maga, a nie obrazek w `assets/sprites/`. | skill or instruction file: `loop2-scene-art` | Questions to settle, „Co zastępuje trzecią klatkę…” | Dodałby nowy obrazek do `assets/sprites/` albo zostawił w skillu same liczby. |

## Out of scope

- Usuwanie innych nieużywanych rysunków, części postaci i ruchów.
- Zmiana wyglądu, klatek albo tempa stania, biegu i umierania.

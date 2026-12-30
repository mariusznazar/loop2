---
title: "loop2: gwiazdy na niebie w bezchmurną noc"
status: draft
created: 2026-12-30
updated: 2026-12-30
tags: [zadanie]
related: the author's private notes
---

## Po co to

- **Jak jest dziś:** W bezchmurną noc niebo nad sceną jest puste i zielonkawe. Makieta mapy „Zbocze — hala”, z której Mariusz wybrał noc, pokazywała gwiazdy, a gra ich nie rysuje.
- **Kto to odczuwa:** Gracz, który na mapie nocnej nie widzi, że jest noc.
- **Co jeśli nic:** Noc wygląda jak ciemniejszy dzień, a hala inaczej niż wybrany obraz.

# loop2: gwiazdy na niebie w bezchmurną noc

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- W bezchmurną noc niebo nad sceną wyprawy jest puste i zielonkawe, więc gracz nie widzi, że jest noc. Obraz, z którego Mariusz wybrał noc dla mapy „Zbocze — hala”, pokazywał gwiazdy, a gra ich nie rysuje.

### To do

1. Na każdej mapie, której dane mają porę „noc” i pogodę „bezchmurnie”, niebo sceny pokazuje gwiazdy. Dziś są to „Las — wataha III” i „Zbocze — hala”; mapa dodana później z tą parą dostaje je bez zmiany kodu. Kolor nieba zostaje.
2. Gwiazdy wyglądają jak we wzorze: pojedyncze, ostre, jasne piksele sceny, rozrzucone nieregularnie po całym widocznym niebie, w gęstości zbliżonej do wzoru. Są ostre także przy górnej krawędzi, gdzie gra rozmywa obraz: zwykły jasny piksel robi się tam szarym krążkiem.
3. Gwiazdy leżą za krajobrazem: zasłania je wszystko, co scena rysuje na niebie — wzgórza, drzewa, skały, postacie, szron, drobinki światła — i to, co strona kładzie nad sceną, czyli plakietki i ikony.
4. Gwiazdy stoją nieruchomo i nie mrugają, więc przy ustawieniu „ogranicz ruch” wyglądają tak samo. Ich ułożenie jest stałe: to samo przy każdym wejściu na mapę, po wczytaniu i po „Restart”.
5. Przewodnik `guidelines/styleguide-browser-view.md`, punkt „Warstwy sceny od dołu”, wymienia gwiazdy zaraz po niebie i mówi, że rozmycie góry ich nie obejmuje.

### Acceptance criteria

- Gwiazdy widać w obu rozmiarach sceny (672 × 304 px i 336 × 152 px), na zwykłym niebie nocy i na niebie zabarwionym: ciepłem pełnej passy, złotem ukończenia i niebieską warstwą po śmierci z zimna. Zabarwiają się razem z niebem.
- Na innych mapach, także w nocy z pyłem („Pustkowie — legowisko II”) i z zawieją („Zbocze — grań III”), gwiazd nie ma.

### Questions to settle

- Czy gwiazdy mrugają, czy stoją nieruchomo?
  - Answer: stoją nieruchomo.
  - Not chosen:
    - powoli mrugają, a przy „ogranicz ruch” stoją — tempo do dobrania i sprawdzenia, osobny stan bez ruchu, a drobny ruch u góry odciąga wzrok od postaci
  - Source: doradca dnia w imieniu Mariusza, 2026-12-30: „gwiazdy stoją nieruchomo” (wybrany obraz jest nieruchomy, a mruganie można tanio dodać później)

## Context

- Wybór Mariusza, 2026-12-30: „ok, b” — gwiazdy na wszystkich mapach z bezchmurną nocą, kolor nieba zostaje. Granat odpadł, bo niebieski to dziś kolor zamarzania.
- Wzór: górny obraz na `the main checkout's .runs/refine/druga-mapa/makiety/pora_i_pogoda.png`. Wzorem są gwiazdy, nie kolor nieba.
- Próba na prawdziwej scenie z `origin/main` (`691d0f6f6`), w kopii roboczej poza gitem: ostre gwiazdy na obu mapach i we wszystkich barwach — `the main checkout's .runs/refine/gwiazdy/proba_ostre.png`; te same bez obejścia rozmycia — `the main checkout's .runs/refine/gwiazdy/proba_rozmyte.png`. Ostre mają do nieba od 4,1:1 (tuż przy rozmytym skraju wzgórza) do 10:1 i żadna nie leży na wzgórzu ani drzewie.
- Droga, która w próbie zadziałała: gwiazda rysowana między niebem a dalekimi pasami tylko zaznacza swój piksel w obrazie, a wykończenie obrazu wstawia jej kolor po rozmyciu, a przed ciepłem, złotem i chłodną warstwą. Wykonawca może wybrać inną.
- Miejsca w kodzie: `src/browser/view/stage-landscape.ts` (`scene.background`), `src/browser/view/stage-finish.ts` (rozmycie, `BLUR_LINE`), `src/browser/view/scene-look.ts`, kolory w `src/browser/tokens.css`.
- Kolor, liczbę i ułożenie gwiazd oraz to, czy obie mapy mają to samo ułożenie, wybiera wykonawca (D-415).
- W zbliżeniu podczas walki widać tylko dolną część nieba, więc gwiazd jest wtedy mało. Tak ma być.
- Opis i zmianę D-271 przyjął doradca dnia w imieniu Mariusza, 2026-12-30.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Zmienia się:

- D-271 — Where do the scene's pictures come from? — niebo przestaje być jednym płaskim kolorem; dochodzą gwiazdy rysowane kodem, bez pliku. Zmiana obejmuje też zdania uzasadnienia o niebie w jednym kolorze.
  > The view may draw without a picture file only what has no drawing of its own — light, weather, the sky in one flat colour, specks and the frost

Zostają bez zmian i wiążą:

- D-315 — Where does the tint of the scene's light stand?
  > The light and the warmth of the scene fall on everything the scene draws and stand in no picture's file.
- D-317 — How long do the scene's effects last?
  > Weather is a state of the whole scene and brings no flash […] and under the setting for reduced motion the weather stands still as a picture.
- D-415 — Who picks the colours and the drawings of the scene, and who judges whether an effect is seen?
  > The maker of a change to the scene picks the colours of its light, its weather, its effects and its frost […] the merge does not wait for the human
- D-620 — What gives the scene its light and its weather?
  > the game's data give each map one time of day and one weather, which stay the same through the map run and change no rule of the game.

## Settlements to record

Candidates: 2 shown, 2 accepted — 2026-12-30

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Niebo sceny pokazuje gwiazdy na każdej mapie z bezchmurną nocą i na żadnej innej, a kolor nieba zostaje. | decision (D-1300) | Mariusz, 2026-12-30: „ok, b” | Dodałby gwiazdy tylko do „Zbocze — hala” albo także do nocy z pyłem i zawieją. |
| 2 | Gwiazdy stoją nieruchomo i nie mrugają. | decision (D-1300, razem z wierszem 1) | pytanie „Czy gwiazdy mrugają, czy stoją nieruchomo?”, doradca dnia w imieniu Mariusza, 2026-12-30 | Dodałby mruganie, bo śnieg, mgła i pył w scenie się ruszają. |

Numery nowych decyzji tego zadania: od D-1300 do D-1309.

## Out of scope

- Księżyc, chmury, spadające gwiazdy i inny kolor nieba.
- Nieruchome obrazki krajobrazu i obrazki regionów: pokazują pełne światło dnia.

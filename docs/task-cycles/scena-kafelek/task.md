---
title: "loop2: scena pokazuje tylko to, co leży na kafelku postaci"
status: draft
created: 2026-12-28
updated: 2026-12-28
tags: [zadanie]
related: ["the project's note"]
---

## Po co to
- **Jak jest dziś:** scena zawsze rysuje wszystko, co występuje na mapie. Na Zboczu widać kamienie także wtedy, gdy na kafelku postaci ich nie ma, więc gracz widzi kamień, którego nie może zebrać.
- **Kto to odczuwa:** każdy gracz, najmocniej na mapach z rzadkim materiałem, takich jak Zbocze.
- **Co jeśli nic:** gracz dalej uzna, że zbieranie nie działa, bo obraz mówi co innego niż gra.

# loop2: scena pokazuje tylko to, co leży na kafelku postaci

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Scena rysuje zasoby całej mapy, więc gracz widzi rzecz, której na kafelku postaci nie ma i której nie może zebrać.
- Obraz sceny ma mówić to samo co gra.

### To do

1. Scena pokazuje rekwizyt zasobu (obrazek, przy którym postać go zbiera) tylko wtedy, gdy kafelek postaci jest odkryty i leży na nim co najmniej jedna sztuka tego zasobu.
2. Zasób zebrany do końca znika ze sceny, a wraca, gdy na kafelku postaci odnowi się choć jedna sztuka.
3. Po przejściu na inny kafelek i po odkryciu kafelka postaci scena pokazuje to, co leży na nim. Rekwizyt zasobu, który leży na starym i na nowym kafelku, stoi bez zmiany; zmieniają się tylko różnice.
4. Rekwizyt pojawia się, przechodząc od przezroczystego do pełnego, i znika odwrotnie, przez 300 ms czasu rzeczywistego w każdym tempie gry. Nie ciemnieje i nie jaśnieje.
   - Zmiana, która przychodzi w trakcie poprzedniej, rusza od tego, co widać w tej chwili.
   - Pauza gracza zatrzymuje zmianę w miejscu, a po pauzie zmiana idzie dalej.
   - Cień rekwizytu pojawia się i znika w połowie przejścia.
5. Rekwizyty stoją od razu tak, jak mówi stan gry, bez przejścia: na starcie przejścia, po „Restart”, po wczytaniu gry, po powrocie na ekran, do karty przeglądarki albo do sceny przewiniętej poza okno, przy systemowym ograniczeniu ruchu oraz gdy czas staje na odkryciu, śmierci albo rozwiązaniu mapy.

### Acceptance criteria

- Na nieodkrytym kafelku nie stoi żaden rekwizyt.
- Zasób zebrany do końca zaczyna znikać dopiero po zakończeniu ruchu zbierania, czyli z końcem czynności, która wzięła ostatnią sztukę.
- W żadnej chwili postać nie powtarza ruchu zbierania przy rekwizycie, który znika albo zniknął.

### Questions to settle

- Czy scena pokazuje zasoby mapy, czy kafelka postaci?
  - Answer: tylko to, co leży na odkrytym kafelku postaci; zasób zebrany do końca znika ze sceny, a po przejściu na inny kafelek rzeczy na scenie się zmieniają. Zmienia D-316.
  - Not chosen:
    - reszta zasobów mapy wyszarzona na scenie — koszt niezapisany w notatce, z której wyszło zadanie
  - Source: Mariusz, 2026-12-28: „grafika kamienie pokazuje, a moim zdaniem grafika powinna pokazywać to co jest na aktualnym kafelku, nie to co jest na mapie” oraz „a i rozumiem, że scena będzie zmieniała się po przejściu na inny kafelek”
- Czy krajobraz w tle zmienia się z kafelkiem?
  - Answer: nie, drzewa, skały i zbocze zostają jedne dla całej mapy.
  - Source: doradca dnia w odpowiedzi Mariuszowi, 2026-12-28
- 1. Jak rekwizyty pojawiają się i znikają?
  - Answer: rozjaśniają się i gasną przez 300 ms w każdym tempie. Słaby punkt: przy 1× to szybkie mignięcie.
  - Not chosen:
    - przez 640 ms, tyle co dojście postaci do rekwizytu — przy 16× postać bywa już na następnym kafelku, a obrazki dwóch kafelków się mieszają
  - Source: doradca dnia za Mariusza, 2026-12-28: „1a”; niepotwierdzone przez Mariusza
- 2. Kiedy zmiana jest od razu?
  - Answer: w chwilach z punktu 5 listy „To do”. Słaby punkt: przy odkryciu rekwizyt wskakuje nagle.
  - Not chosen:
    - jak wyżej, ale przy odkryciu rekwizyt pojawia się dopiero po „Wznów” — plakietka mówi „kamień”, a na scenie go jeszcze nie ma
  - Source: doradca dnia za Mariusza, 2026-12-28: „2a”; niepotwierdzone przez Mariusza
- 3. Co z zasobem, który leży na starym i na nowym kafelku?
  - Answer: rekwizyt stoi bez zmiany, zmieniają się tylko różnice. Słaby punkt: gdy oba kafelki mają to samo, scena po przejściu wygląda tak samo.
  - Not chosen:
    - wszystko gaśnie i pojawia się od nowa przy każdym przejściu — przy wędrówce w szybkim tempie scena ciągle miga
  - Source: doradca dnia za Mariusza, 2026-12-28: „3a” i „gdy oba kafelki mają to samo, obraz jest prawdziwy”; niepotwierdzone przez Mariusza
- 4. Skąd leci ikona przy „Przywołaj”, gdy rzecz leży na innym kafelku?
  - Answer: z tego samego miejsca co dziś, także gdy rekwizytu tam nie ma; D-365 zostaje. Słaby punkt: ikona wylatuje z pustego miejsca.
  - Not chosen:
    - od krawędzi kadru — zmienia D-365 i dodaje przypadek do kodu
  - Source: doradca dnia za Mariusza, 2026-12-28: „4a”; niepotwierdzone przez Mariusza
- 5. Czy ognisko i piec też pojawiają się płynnie?
  - Answer: nie, zostają jak dziś. Słaby punkt: po przejściu patyki pojawiają się płynnie, a ognisko obok wskakuje.
  - Not chosen:
    - tak samo jak rekwizyty — trzeba też płynnie prowadzić światło ognia, więc zmiana jest większa
  - Source: doradca dnia za Mariusza, 2026-12-28: „5a”; niepotwierdzone przez Mariusza
- 6. Co robi cień rekwizytu w czasie tych 300 ms?
  - Answer: pojawia się i znika w połowie przejścia. Słaby punkt: to nadal mały skok cienia, a najładniejszy byłby cień płynny.
  - Not chosen:
    - płynnie razem z obrazkiem — wymaga osobnego sposobu rysowania cienia, który może ziarnić
    - od razu, bez osobnej obsługi — pod ledwo widocznym obrazkiem leży pełny cień
  - Source: doradca dnia za Mariusza, 2026-12-28: „6a”; niepotwierdzone przez Mariusza

## Context

- `props` w `sceneDrawing` (`src/browser/view/scene-picture.ts`) powstaje dziś z `MAPS[run.mapId].resources`.
- `stockHere` w `src/browser/sim/program.ts` liczy zapas kafelka postaci dla warunku „Tu leży”; nieodkryty kafelek liczy jako pusty.
- `worldMinute` w `src/browser/sim/world.ts` odnawia po jednej sztuce, także od 0.
- „Zbierz”, „Obchód”, „Odłup” i „Rozłup” biorą tylko z kafelka postaci, a „Przywołaj” z najbliższego odkrytego kafelka w zasięgu (`summonSource` w `src/browser/sim/branch-actions.ts`).
- Ruch zbierania a znikanie: zapas maleje dopiero z końcem czynności, a w tym samym odczycie scena bierze następną czynność (`doingAfter` w `src/browser/view/scene-memory.ts`), więc ruch zbierania jest już skończony, gdy rekwizyt zaczyna gasnąć.
- Przy 16× „Zbierz” (10 minut gry) trwa ok. 625 ms, a dojście 640 ms, więc postać może zawrócić, zanim stanie przy rekwizycie, a on wtedy gaśnie; to zgodne z tym zadaniem.
- Lot ikony zebranej rzeczy trwa 300 ms (`EFFECT_MS`) i rusza w tej samej chwili, w której ostatnia sztuka znika.
- Mapa „Zbocze”: kamień, gęstość 0,3, zapas 15, bez odnawiania.
- Dzisiejszego zachowania pilnują testy w `tests/view/scene-props.test.mjs` („the scene of each map shows the props of the resources the map holds…”) i `tests/view/scene-picture.test.mjs` („the props stand always, also on a tile holding none of them…”, „the props stand the same whatever the mage is doing”), z cytatem zdania D-316.
- Komentarz nad `SCENE_PROPS` w `src/browser/sim/data/scene.ts` („The scene shows those of the map's resources”) i komentarz pola `props` w `SceneDrawing` opisują stan sprzed zmiany.
- Do obejrzenia w grze po scaleniu: czy przejście między kafelkami z tymi samymi zasobami, przy którym scena się nie zmienia, nie myli gracza (pytanie 3).

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- D-316: “The props of the resources the map holds, and no others, always stand in the scene, and the campfire only while it stands on the character's tile, burning with a fire that moves or extinguished” — zmiana: rekwizyt stoi tylko wtedy, gdy zasób leży na odkrytym kafelku postaci, i pojawia się albo znika według punktów 3–5; ognisko i piec bez zmiany. Zmienia się też uzasadnienie („The scene may thus show what the character's tile does not hold”), a odrzucony wariant „a prop standing only while its resource lies on the character's tile” staje się decyzją.
- D-317: “every move from place to place and every change of its state shows its end at once” (ustawienie ograniczenia ruchu) — bez zmiany; stąd zmiana od razu.
- D-322: “nothing but the effect, and a camera going back from a fight, moves while it plays” — bez zmiany; stąd zmiana od razu na przystanku.
- D-555: “Where time stands and nothing in the scene changes, and where the scene is out of sight, the scene draws no further frames.” — bez zmiany.
- D-318: “with „Zbierz”, „Obchód”, „Odłup” and „Rozłup” to the prop of the resource the target names” — bez zmiany.
- D-364: “it repeats the movement of the resource the target names, from the moment it stands at the prop to the end of the action” — bez zmiany.
- D-365: “At the end of „Przywołaj” the icon of the thing it brings flies to the mage in the same way, from where it flies at a gathering of that thing.” — bez zmiany, także gdy rekwizyt tam nie stoi.
- D-366: “When „Zbierz” or „Odłup” ends with no piece more in the backpack, a cloud of dust stands at the prop of the resource.” — bez zmiany.
- D-720: “The game's data name the movement and the prop of each resource, the prop being the thing it is gathered from in the scene” — bez zmiany.
- D-314: “The background of the scene shows the landscape of the kind of place the map is” — bez zmiany; krajobraz nie zależy od kafelka.
- D-622: “Beside the campfire each layout leaves room for eight props, one for each resource, none over another” — bez zmiany; miejsca rekwizytów zostają.

## Settlements to record

Candidates: 3 shown, 3 accepted — 2026-12-28

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Scena pokazuje tylko te zasoby, które leżą na odkrytym kafelku postaci; zebrany do końca znika. | sentence of D-316 | pytanie „Czy scena pokazuje zasoby mapy, czy kafelka postaci?” | cykl zostawiłby na scenie zasoby mapy wyszarzone albo zasób z zapasem 0 |
| 2 | Rekwizyt pojawia się i znika przez 300 ms w każdym tempie, a ten, który leży na obu kafelkach, stoi bez zmiany; cień rekwizytu przełącza się w połowie przejścia, a ognisko i piec pojawiają się od razu. | sentence of D-316 | pytania 1, 3, 5 i 6 | cykl dobrałby inny czas albo wygaszał wszystko przy każdym przejściu |
| 3 | Na starcie, po „Restart”, po wczytaniu, po powrocie na ekran, do karty albo do przewiniętej sceny, przy ograniczeniu ruchu i gdy czas staje na odkryciu, śmierci albo rozwiązaniu, rekwizyty stoją od razu tak, jak mówi stan gry. | sentence of D-316 | pytanie 2 | cykl zostawiłby przy odkryciu rekwizyt niewidoczny do „Wznów” |

## Out of scope

- Zmiana krajobrazu w tle.
- Płynne pojawianie się ogniska i pieca (pytanie 5).

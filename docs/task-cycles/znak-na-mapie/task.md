---
title: "loop2: znak na mapie, na której czeka niespotkana postać"
status: draft
created: 2026-12-26
updated: 2026-12-27
tags: [zadanie]
related: "the project's note in the author's backlog"
---

## Po co to

- **Jak jest dziś:** rzemieślnik stoi na polu wejścia na Zbocze, ale gra nie mówi, że warto tam iść. Kto po „Las — głębiej” idzie dalej lasem, nie wie, że kogoś omija.
- **Kto to odczuwa:** gracz, który nie wszedł na Zbocze; tak było z Mariuszem.
- **Co jeśli nic:** taki gracz gra bez rzemieślnika, jego map i wytwarzania, a skrzynka się zapełnia.

# loop2: znak na mapie, na której czeka niespotkana postać

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Gracz, który nie wszedł na Zbocze, nie wie, że ktoś tam na niego czeka, i gra bez rzemieślnika, jego map i wytwarzania. Gra ma mu powiedzieć, że na mapie ktoś jest, ale nie zdradzić kto.
- Rysunki wydobycia, które Mariusz wybrał po scaleniu PR 271, nie stoją jeszcze w grze.

### To do

1. Kółko otwartej mapy, na której stoi postać jeszcze niespotkana, ma w spisie map (zakładka „Krainy”) małą sylwetkę. Dotyczy to map czekających i rozwiązanych; kłódka znaku nie ma. Wygląd: jasny znaczek (`text-strong`) z ciemnym popiersiem na prawym górnym brzegu kółka, 22 px na komputerze i 20 px na telefonie, wersja A z obrazka. Popiersie to ikona character (Delapouite, game-icons.net), z wpisem w spisie autorów.
2. Strona takiej mapy ma zdanie „Ktoś tu jest”, bez imienia i bez archetypu. Zdanie stoi na obrazku u góry strony, za nazwą mapy i znaczkiem stanu, jasnym tekstem bez ikony; gdy się nie mieści, przechodzi do następnego wiersza.
3. Pas krainy otwiera się jak dziś. Gdy mapa z niespotkaną postacią leży poza widokiem, przy tej krawędzi pasa stoi mała sylwetka ze strzałką; kliknięcie albo dotknięcie przewija pas do tej mapy. Działa w układzie komputera i telefonu, na telefonie z polem dotyku co najmniej 48 px, i nie zasłania kółek. Wygląd: jasna pigułka ze strzałką i tym samym popiersiem w górnym rogu pasa, wersja a z obrazka; wymiary i kolory jak klasa `.edge.a` w `mock.mjs`, wysokość pasa zostaje.
   - „Poza widokiem” liczy się jak w liczniku „jeszcze {n} →”: środek kółka jest za krawędzią, lewą albo prawą.
   - Na każdej krawędzi stoi najwyżej jedna pigułka i przewija do najbliższej takiej mapy, a kółko staje tam, gdzie staje mapa, na której pas się otwiera.
   - Pigułka działa z klawiatury, czytnik czyta ją „Przewiń: ktoś tu jest”, a po przewinięciu fokus dostaje kółko tej mapy.
   - Tam, gdzie pole dotyku pigułki zachodzi na kółko (na telefonie ok. 3 px), dotknięcie należy do pigułki, żeby miała pełne 48 px; kółko ma pod sobą jeszcze podpis.
4. Znaki znikają, gdy gracz spotka tę postać, i działają też w trwającej grze. Po „Zacznij od nowa” z wyczyszczonymi odkryciami wracają. Czytnik ekranu przy kółku ze znakiem mówi też „ktoś tu jest”. Znaki wynikają z danych mapy (pole `figure` w `src/browser/sim/data/maps.ts`) i z tego, kogo gracz już zna, a nie z nazwy archetypu ani mapy, żeby kucharz z projektu 6 dostał je bez zmiany tego kodu.
5. Kilof w ręce bierze wybrany rysunek `assets/sprite-variants/things/held-pickaxe/B/picture.png`. Warianty kilofa i skały z rudą znikają z `assets/sprite-variants/` (D-601); skała z rudą i ikona rudy zostają dzisiejsze.
6. W kadrze uderzenia przy „Odłup” i „Rozłup” widać grot kilofa; dziś zlewa się ze skałą. Najpierw wchodzi wybrany rysunek, bo jego większy grot wystaje poza skałę (podgląd `kilof-uderzenie.png`, dolna połowa); poza albo miejsce postaci zmienia się tylko wtedy, gdy w grze grot nadal słabo widać, i tylko przy tych dwóch czynnościach. Samego wybranego rysunku kilofa zadanie nie przerysowuje (D-415).
7. Ikony, gotowe pliki w `.runs/project-refinement/znak-postaci/ikony/`:
   - „Odłup”: edge-crack (Lorc, game-icons.net), z wpisem w spisie autorów (`edge-crack.svg`);
   - kilof: sam kilof z dzisiejszej ikony mining (Lorc), bez skały, rysunek 1a (`pickaxe.svg`); zostaje w spisie autorów z dopiskiem o zmianie, bo wymaga tego licencja;
   - osełka: podłużny kamień z ostrzem nad nim, rysunek 2a (`whetstone.svg`), własny rysunek gry;
   - „Rozłup”: skała pękająca na pół, rysunek 3a (`split-rock.svg`), własny rysunek gry;
   - własne ikony nie stoją w spisie autorów grafiki;
   - dzisiejsze ikony mining, stone-block, chisel i hammer-break, których nic już nie używa, znikają z `assets/icons/` razem z wpisami w spisie.

### Questions to settle

- 1. Jak wygląda sylwetka na kółku mapy?
  - Answer: wersja A, jasny znaczek z popiersiem na brzegu kółka. Słaby punkt: wygląda trochę jak powiadomienie z aplikacji. Druga próba, A dopasowane do gry (`sylwetka-styl.png`), niczego nie zmieniła.
  - Not chosen:
    - A dopasowane do gry: ciemne tło, bursztynowa obwódka, popiersie z pikseli — popiersie przypomina pionek, a na telefonie znaczek zasłania więcej głowy wilka
    - B, ludzik stoi na kółku — ginie na tle nieba i drzew
    - C, popiersie w środku kółka — na telefonie oba znaki są bardzo małe
  - Source: Mariusz przez doradcę dnia, 2026-12-27: „niech będzie A, trochę mało stylem pasuje, ale no niech będzie z tych 4”, a po drugiej próbie: „ta, zostawmy”
- 2. Gdzie na stronie mapy stoi zdanie „Ktoś tu jest”?
  - Answer: na obrazku u góry, przy nazwie mapy i znaczku stanu; zmienia D-272 i D-327. Słaby punkt: na telefonie przy długiej nazwie robi się ciasno.
  - Not chosen:
    - pierwszy wiersz karty „Co tu jest” — na telefonie nie widać go bez przewinięcia
  - Source: doradca dnia za Mariusza, 2026-12-27: „1 a, 3 a, 4 a”; niepotwierdzone przez Mariusza
- 3. Co widzi gracz, gdy mapa z niespotkaną postacią leży poza widokiem pasa?
  - Answer: pas otwiera się jak dziś, a przy krawędzi stoi mała sylwetka, której dotknięcie przewija do tej mapy; zmienia D-331.
  - Not chosen:
    - pas otwiera się na mapie z niespotkaną postacią — gracz, który odkłada spotkanie, przy każdym wejściu przewija z powrotem do mapy, na której gra
    - pas bez zmian i bez znaku przy krawędzi — zaawansowany gracz znaku nie zobaczy
  - Source: doradca dnia za Mariusza, 2026-12-27: „ani a, ani b, tylko wariant c”; niepotwierdzone przez Mariusza
- 4. Czy listy „Co daje” i „Postęp” też mają znak?
  - Answer: nie, tylko kółko i strona mapy. Słaby punkt: kto wybiera mapę z listy, zobaczy zdanie dopiero na jej stronie.
  - Not chosen:
    - sylwetka przy nazwie w obu listach — wiersz na telefonie jest już pełny; cofnięcie tanie
  - Source: doradca dnia za Mariusza, 2026-12-27: „1 a, 3 a, 4 a”; niepotwierdzone przez Mariusza
- 5. Czy własne ikony gry stoją w spisie autorów grafiki?
  - Answer: nie; własne są tylko osełka i „Rozłup”. Wybór Mariusza zmienia D-27: ikona pochodzi z game-icons.net albo jest własnym rysunkiem, który wybrał człowiek. Słaby punkt: test wpisów trzeba rozdzielić na ikony cudze i własne.
  - Not chosen:
    - wpis z dopiskiem „rysunek własny” — spis, który ma dziękować cudzym autorom, wydłuża się o pozycje gry
  - Source: doradca dnia za Mariusza, 2026-12-27: „1 a, 3 a, 4 a” i „Własne są tylko osełka i „Rozłup””; niepotwierdzone przez Mariusza; rysunki wybrał Mariusz 2026-12-27
- 6. Jak wygląda sylwetka przy krawędzi pasa?
  - Answer: jasna pigułka w górnym rogu, nad kółkami. Słaby punkt: rzuca się w oczy przy każdym wejściu na Mapy, aż do spotkania.
  - Not chosen:
    - ciemna pigułka na dole, jak licznik „jeszcze {n} →” — z prawej zasłania kółko albo jego podpis
  - Source: Mariusz przez doradcę dnia, 2026-12-27: „tak, może być tak jak proponowałeś jasna pigułka”

- 7. Jak działają szczegóły, których wcześniejsze odpowiedzi nie podają: granica widoku, kilka map po jednej stronie, miejsce po przewinięciu, czytnik i fokus, grot kilofa, nieużywane ikony?
  - Answer: tak, jak stoi w punktach 2, 3, 6 i 7 listy „To do”.
  - Source: propozycja agenta z kodu gry; przyjął doradca dnia za Mariusza, 2026-12-27; niepotwierdzone przez Mariusza; lista i sprawdzenie: `.runs/decisions-list/zadanie_loop2_znak_ze_ktos_czeka_na_mapie.md`

## Context

- Kierunek przyjął Mariusz 2026-12-26. Odrzucone: przeniesienie rzemieślnika na „Las — głębiej”; kto tę mapę już przeszedł, nie zobaczyłby go bez powrotu, a plan projektu 6 stawia tam kucharza.
- Rysunki wydobycia Mariusz wybrał 2026-12-27; pozycje do wyboru stoją w opisie https://github.com/mariusznazar/loop2/pull/271. Kształty ikon 1a, 2a i 3a: `.runs/project-refinement/ikony-wydobycia/` (`propozycje-ikon.png`, źródło `prop.py`).
- Wersje sylwetki i znaku przy krawędzi do wyboru: `.runs/project-refinement/znak-postaci/sylwetka-do-wyboru.png`; próba dopasowania A do gry: `sylwetka-styl.png` w tym samym katalogu, makieta obu `mock.mjs`.
- Rzemieślnik stoi na polu wejścia Zbocza; dziś jest jedyną postacią w danych map.
- Kod: kółka `src/browser/view/region-strips.tsx` i `src/browser/view/strip-lines.ts`, strona mapy `src/browser/view/map-page.tsx`, wygląd `src/browser/maps-screen.css`, spis autorów `src/browser/view/credits.ts`.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- D-27: “The game's icons are SVG files from game-icons.net, kept in `assets/icons/` outside the directory the account and save server serves and copied into that directory when the application is built. … it credits each icon with its title as game-icons.net gives it, its author, its page on game-icons.net and its licence, and says how the icon file differs from its source.” — zmiana: ikona pochodzi z game-icons.net albo jest własnym rysunkiem gry, który wybrał człowiek; własna ikona nie stoi w spisie autorów. Za decyzją idzie niezmiennik `icon-credits`.
- D-331: “A strip longer than its area scrolls sideways, by the arrows at the heading of its region in the computer layout and by a drag in the phone layout, with a fade at each edge beyond which circles stand and the counter „jeszcze {n} →” of the circles beyond its right edge, and it opens scrolled to the first map of the region that waits. It opens so when the player enters the screen Mapy from another screen, and while the screen Mapy stands it stays where the player left it, a return by „← Mapy” included; the strip of a region where no map waits opens at the last solved map of the region, and at its start where none of its maps is solved.” — zmiana: dochodzą sylwetka na kółku i znak przy krawędzi pasa; to, gdzie pas się otwiera, zostaje.
- D-327: “The page of a map opens with the picture of the map's region (D-272), on which stand the name of the map at the size of the title of a screen, beside it the tag of its state, „✓ rozwiązana” in `positive` once solved and „● czeka” in `accent` before, and under it the name of the region.” — zmiana: na obrazku dochodzi „Ktoś tu jest”.
- D-272: “Text stands on a solid background, never on a picture, save short labels: the label under the circle of a map on the strip of its region, the counter „jeszcze {n} →” of that strip, and, at the lower edge of the picture at the top of the page of a map, the map's name, its state tag in `positive` or `accent` (D-327) and the name of its region.” — zmiana: „Ktoś tu jest” dochodzi do krótkich podpisów na obrazku.
- D-328: “The page of a map shows all that the map's data holds, whatever the player has discovered, and the Understanding does not change by it: the program editor still offers no action or condition that the player has not discovered.” — zmiana: wyjątkiem jest niespotkana postać; strona mówi, że ktoś tu jest, i nie zdradza kto.
- D-541: “The mage stands in the Understanding from the start of a new game, and another archetype enters it when exploring reveals a tile on which a figure of that archetype stands, on a map whose data place the figure there; the map run stops as at every discovery (D-122). From then on the player picks, when creating a character, any archetype the Understanding holds, for the whole account (D-52).” — bez zmiany; mówi, kiedy postać jest spotkana.
- D-149: “A map whose opening map is still unsolved stands on the strip of its region in the tab „Krainy” as a circle on `panel` framed in `divider`, with a padlock in `text-label` and no name, and under it its opening condition in `text-label`, „? · po: {mapa}”, which names the opening map where that map is open, and „?” alone where it is not opened either; the padlock opens no page” — bez zmiany; kłódka nie dostaje znaku.
- D-134: “From the first completion of a map by any of the player's characters, the screen Mapy shows that map as solved: its circle on the strip of its region by „✓” and its frame in `positive` (D-331), its page by the tag „✓ rozwiązana” in `positive` (D-327), and its row in the lists of the tabs „Co daje” and „Postęp” by its state circle filled (D-325).” — bez zmiany; „✓” zostaje na kółku ze znakiem.
- D-396: “Every control of the phone layout — a button, a cell of a pick, an arrow, an item of a menu — has a touch target at least 48 px high and 48 px wide, a value taken from Android's accessibility guidance, and a control drawn smaller holds it by the area that takes its touch.” — bez zmiany; obejmuje znak przy krawędzi.
- D-601: “The change that brings the chosen variant into the game removes the variants not chosen from the repository.” — bez zmiany; mówi, które warianty znikają.
- D-415: “A drawing the human chose is not changed without the human, also where it is hardly seen by night.” — bez zmiany; kilofa nie przerysowuje się, żeby pokazać grot.
- D-720: “„Odłup” and „Rozłup” are such actions, done at the prop of their material, which the character faces and works at with the pickaxe of its main hand.” — bez zmiany.

## Settlements to record

Candidates: 4 shown, 4 accepted — 2026-12-27

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Kółko otwartej mapy z niespotkaną postacią ma jasny znaczek z popiersiem, który znika po spotkaniu i wynika z danych mapy. | sentence of D-331 | pytanie 1 i Need | cykl dałby znak rzemieślnikowi po nazwie albo wymienił nim „✓” |
| 2 | Gdy taka mapa leży poza widokiem, przy krawędzi pasa stoi znak, który do niej przewija, a pas otwiera się jak dziś. | sentence of D-331 | pytania 3 i 6 | cykl zmieniłby miejsce otwarcia pasa |
| 3 | Strona mapy mówi na obrazku „Ktoś tu jest” i nie zdradza kto. | sentence of D-327, sentence of D-272 i sentence of D-328 | pytanie 2 | cykl napisałby „Czeka rzemieślnik” albo dał zdanie do karty „Co tu jest” |
| 4 | Ikona gry może być własnym rysunkiem, który wybrał człowiek; taka ikona nie stoi w spisie autorów. | sentence of D-27 | pytanie 5 | cykl wpisałby własne ikony do spisu albo szukał zamienników w game-icons.net |

## Out of scope

- Postawienie kucharza na „Las — głębiej”: robi to projekt 6.
- Znak w listach „Co daje” i „Postęp” (pytanie 4).

## Podjęcie

```text
/the-way-implement-task the task's note in the author's backlog — zadanie: loop2: znak na mapie, na której czeka niespotkana postać
```

Rysunki i makiety w `.runs/project-refinement/znak-postaci/` i `ikony-wydobycia/` zostają do końca cyklu.

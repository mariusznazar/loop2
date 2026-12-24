---
title: "Następcy dzisiejszych rzeczy — Mariusz wybiera własne patyki, krzak, mech, kurz i ognisko"
status: draft
created: 2026-12-24
updated: 2026-12-24
tags: [zadanie, loop2]
related: the author's private notes on the project, its plan, its definition and two earlier tasks
---

# Następcy dzisiejszych rzeczy — Mariusz wybiera własne patyki, krzak, mech, kurz i ognisko

Status: ready for cycle
Project relation: plan item: plan_projektu_5_loop2.md — nastepcy-dzisiejszych-rzeczy
Defect introduced by: none

„Wariant” to nasz rysunek rzeczy, która ma już w grze obrazek; czeka poza grą, aż Mariusz wybierze.

## Description

### Need

- Cel zadania w planie (wiersz 15): „Mariusz wybiera na stronie przeglądu, z naszych wariantów, następców dzisiejszych patyków, krzaka, mchu, obłoku kurzu i ogniska, a wybrane wchodzą do gry; gdy któryś go nie przekona, zostaje obecny.”
- Postacie, zwierzęta i cztery rzeczy do zbierania (włókno, kamień, grzyb, zioło) są już własnymi rysunkami gry. Te pięć rzeczy pochodzi jeszcze z cudzych paczek: patyki, krzak, mech i ognisko z Pixel Crawler, a kurz z Smoke & Fire. Obrazki różnych autorów stoją przez to obok siebie.

### To do

**Część pierwsza: warianty. Może ruszyć od razu i niczego w grze nie zmienia.**

1. Powstają warianty pięciu rzeczy, po trzy na każdą (Q1):
   - patyki, krzak z jagodami i mech: po jednym nieruchomym obrazku;
   - obłok kurzu: klatki od pełnego obłoku do ostatnich strzępów;
   - ognisko: pełny płomień i mały płomień. Mały powstaje z klatek pełnego, w jego kolorach, na tych samych kamieniach i w tylu samych klatkach (D-373): znikają tylko piksele płomienia. Gdzie płomień zasłaniał kamień albo polano, widać kamień albo polano, nad paleniskiem jest jego czerń, a nad ziemią obrazek jest przezroczysty. Wygasłe ognisko nie ma własnego pliku: gra pokazuje pierwszą klatkę pełnego na szaro.
2. Każdy wariant spełnia te warunki:
   - jest narysowany od zera, w duchu obrazków paczki Pixel Crawler i obok czterech własnych rzeczy gry, ale nieprzerysowany z żadnej paczki i niezrobiony z pociętych albo przekolorowanych dzisiejszych obrazków. Nowa paczka nie wchodzi;
   - warianty jednej rzeczy różnią się kształtem albo budową, nie samym kolorem;
   - rzecz poznaje się w obu wielkościach sceny. Nie da się jej pomylić z żadną inną rzeczą do zbierania ani z tym, co rośnie i leży w krajobrazach;
   - ma wielkość dzisiejszego obrazka, z różnicą kilku pikseli, i mieści się w jego miejscu: ten sam środek i ta sama linia, na której stoi, bez zachodzenia na sąsiednie rzeczy (Q2);
   - plik zawiera same piksele, bez wrysowanego światła, poświaty ani cienia na ziemi, bo daje je scena;
   - płomień żarzy się w scenie bez zmiany jej kodu (jak scena poznaje żar, mówi *Context*), a wygasłe, szare ognisko dalej wygląda jak ognisko;
   - kurz odcina się od ziemi, na której staje, i od rzeczy, przy której staje. Ocenia to wykonawca i podaje liczby i obraz (D-415), przy rzeczy i w dzisiejszej walce, między postacią a zwierzęciem. Że obłok zachodzi tam na obie figury, nie jest wadą.
3. Warianty stoją w `assets/sprite-variants/things/` i widać je na stronie przeglądu obok obecnych, z podpisami `1`, `2` i `3`. To, co się rusza, rusza się. Kodu strony to zadanie nie zmienia.
4. Zanim Mariusz zobaczy warianty, agent ogląda każdy na krajobrazach, które są wtedy gotowe, i na mapie z nocą, także w szerokości telefonu. Słabo widoczny poprawia.
   - Dopóki krajobrazy (zadanie 3) nie są scalone, robi to na próbnym połączeniu swojej gałęzi z `task/krajobrazy-map`, w osobnym katalogu roboczym. Połączenia nie wypycha i po sprawdzeniu je usuwa, a gałęzi zadania 3 nie zmienia.
   - Czego nie dało się sprawdzić, na przykład krajobrazu jeszcze nienarysowanego, prośba o wybór wymienia z nazwy.
5. **Tu cykl, czyli praca agentów nad tym zadaniem, zatrzymuje się i czeka na Mariusza.** Gdy niezależny agent przejrzał warianty, cykl otwiera prośbę o scalenie jako szkic i na tym staje. Przed wyborem nic z tego zadania nie wchodzi do gry. Prośba:
   - mówi zwykłymi słowami, jak otworzyć stronę z gałęzi tego zadania (`npm run drawings`), jakie podpisy są do wyboru i że na życzenie może powstać kopia strony na telefon. Kopii cykl sam nigdzie nie wrzuca;
   - pyta osobno o każdą z pięciu rzeczy: 1, 2, 3 albo obecna;
   - pyta, czy własne ognisko, jeśli Mariusz je wybierze, ma stanąć także w Siedzibie, i podaje skutki obu dróg (Q3);
   - mówi, że kurz na stronie leci wolniej niż w grze: tam cały obłok znika w 0,3 sekundy;
   - mówi, że wybrany kurz zastąpi też obłok walki, jeśli walka cios po ciosie (zadanie 6) jeszcze go nie usunęła, bo dziś to ten sam obrazek;
   - **nie poleca żadnego wariantu i żadnego nie wyróżnia.** Wybiera tylko Mariusz: ani wykonawca, ani recenzent, ani doradca dnia nie robią tego za niego.

**Część druga: po wyborze Mariusza.**

6. Mariusz decyduje o każdej rzeczy osobno, a zadanie wchodzi raz, gdy zapadła decyzja o wszystkich pięciu (Q4):
   - wybrał wariant: wchodzi do gry, a pozostałe warianty tej rzeczy znikają z repozytorium w tej samej zmianie;
   - rzecz zostaje obecna: to też decyzja. Jej warianty znikają, a obrazek się nie zmienia;
   - prosi o kolejne albo o poprawkę: nowe stają obok starych, z następnymi podpisami, a cykl czeka dalej. Nowe są znów trzy, chyba że poda liczbę albo wskaże, co zmienić w jednym; wtedy powstaje ten jeden;
   - wszystkie pięć zostaje: prośba zamyka się bez scalania, a zadanie, za jego zgodą, jako porzucone.
7. Cykl dołącza aktualny `main` i wprowadza wybrane rysunki. W scenie wybrana rzecz stoi w miejscu dzisiejszej, a postać podchodzi do niej z tej samej strony i staje tam, gdzie dotąd. Znikają pliki zastąpionych obrazków, chyba że jakieś miejsce gry dalej ich używa (Q3).
8. Gdy ruchy zbierania (zadanie 7) albo pozostałych czynności (zadanie 8) są już scalone, agent ogląda je przy wybranych rzeczach: ręka trafia w rzecz, a postać nie zasłania jej całej. Gdy scalają się później, robią to one.
9. Gdy krajobrazy są już scalone, agent ogląda przed scaleniem każdą wybraną rzecz na każdym krajobrazie, na którym ona stoi, i na mapach z nocą, w szerokości telefonu.
   - Gdy rzecz jest nieczytelna w nocy, wykonawca może poprawić światło, tylko na mapach z nocą, i pokazuje tę samą mapę przed zmianą i po niej. Wybranego rysunku nie zmienia bez Mariusza. Gdy światło nie pomaga albo rzecz jest nieczytelna na mapie bez nocy, gdzie światła się nie zmienia, scalenie czeka na jego słowo.
   - Gdy krajobrazy nie są jeszcze scalone, scalenie na nie nie czeka, a próbnego połączenia z punktu 4 się nie powtarza. Prośba wymienia, czego nie obejrzano, a orkiestrator projektu dopisuje to do wspólnego sprawdzenia sceny.
10. Gdy wchodzi własny kurz, z gry znika paczka Smoke & Fire: z listy autorów w grze, z opisu obrazków i z fundamentu, czyli ze spisu decyzji i faktów w `foundations/`. Nie zależy to od zadania 6 (*Context*).
11. Opisy mówią o nowych rysunkach: punkt o obrazkach w `README.md`, tabela `PACK_OF_SPRITE` w `tests/view/icons.test.mjs`, komentarze w `src/browser/sim/data/scene.ts` i obie kopie skilla `loop2-scene-art`. Test małego płomienia w `tests/view/scene-picture.test.mjs` („the smaller flame's file holds pixels alone…”) sprawdza to samo na nowych kolorach. Do fundamentu wchodzi to, co podaje *Decisions in play*, tylko dla rzeczy, które weszły.

### Acceptance criteria

- W prośbie o scalenie stoją słowa Mariusza o każdej z pięciu rzeczy, z datą, a gdy wybrał własne ognisko, także o ognisku w Siedzibie. Bez nich zadanie się nie scala.
- Agent, który wariantów nie rysował, porównał każdy z dzisiejszym obrazkiem i napisał, że nie jest z niego przerysowany.
- Rzeczy, które zostały obecne, i wszystko inne w scenie wyglądają po scaleniu tak jak przed nim, poza światłem nocnych map, jeśli trzeba było je poprawić.

### Questions to settle

Żadne pytanie nie dotyczy tego, który rysunek jest lepszy: to wybiera tylko Mariusz, gdy zobaczy warianty. „Wzór” niżej to odpowiedzi z dokumentów zadań 4 i 5 (postacie i zwierzęta). O tych pięciu rzeczach nikt Mariusza osobno nie pytał; przeniesienie wzoru na nie zlecił orkiestrator projektu.

- Q1. Ile wariantów ma każda rzecz?
  - Answer: trzy. Każdą rzecz wybiera się osobno, więc numery różnych rzeczy nie tworzą kompletu.
  - Source: wzór: `wlasny_mag_i_wilk_loop2.md`, Q2 i Q15. Mariusz potwierdził trzy wersje dla postaci i zwierząt („3. a”, 2026-12-23), nie dla rzeczy. Przeniesienie: rozmowa o tym zadaniu, Turn 1, orkiestrator projektu, 2026-12-24
- Q2. Jak duża jest nowa rzecz i gdzie stoi?
  - Answer: wielkość jak dziś, z różnicą kilku pikseli, to samo miejsce i ta sama strona, z której podchodzi postać.
  - Source: miejsce i strona: rozmowa o tym zadaniu, Turn 1, orkiestrator projektu, 2026-12-24: „a successor keeps the place and the side from which the character comes”. Wielkość: wzór, `wlasny_mag_i_wilk_loop2.md`, Q4, potwierdzony przez Mariusza tylko dla postaci i zwierząt
- Q3. Czy wybrane ognisko staje też na obrazku Siedziby?
  - Answer: rozstrzyga Mariusz razem z wyborem ogniska; pyta go o to prośba z punktu 5. Rysowania to nie wstrzymuje, a gdy ognisko zostaje obecne, pytania nie ma. Prośba pokazuje dwie drogi:
    - a) to samo ognisko wszędzie: w scenie, w pasku na górze Siedziby i w oknie samouczka, które pokazuje środek tego paska. Tak gra jest zbudowana dziś, więc nie kosztuje to nic; własne ognisko stoi wtedy na polanie z obrazków paczki;
    - b) w Siedzibie i w tym oknie zostaje dzisiejsze: pasek zostaje w całości z jednej paczki, ale gracz widzi w grze dwa różne ogniska, dzisiejszy plik zostaje, a Siedziba dostaje w danych własne ognisko. Zmiana zdania później kosztuje małą poprawkę.
  - Source: `plan_projektu_5_loop2.md`, *Change log*, 2026-12-23: „doprecyzowanie zadania 15 pyta Mariusza, czy wybrane ognisko wchodzi też na obrazek Siedziby”; że pytanie czeka na wybór: rozmowa o tym zadaniu, Turn 1. Że dziś to jeden obrazek: `src/browser/view/camp-picture.ts`, `campDrawing`, `fire: spriteOf(SCENE_FIRE.picture)`, main 6f6a61a5
- Q4. Czy wybrane rzeczy wchodzą od razu, czy razem?
  - Answer: razem, po decyzji o wszystkich pięciu. Przy drugiej prośbie o nowe wersje tej samej rzeczy (prośba o poprawkę też się liczy) agent pyta Mariusza, czy wprowadzić resztę osobno; jeśli tak, ta rzecz idzie do nowego zadania, co wymaga zmiany planu.
  - Not chosen:
    - wybrane wchodzą od razu, reszta idzie do nowego zadania — przy każdym podziale nowe zadanie i nowy przegląd
  - Source: wzór: `wlasny_mag_i_wilk_loop2.md`, Q5, doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza
- Q5. Kto wybiera następcę obrazka z paczki?
  - Answer: tylko Mariusz: „A picture of a pack — of a character, a creature, a thing or the forest — gives way only to a drawing the human chose (D-271).”
  - Source: `foundations/decisions.md`, D-415, main 6f6a61a5; że rysunki wybiera zawsze on, potwierdził sam Mariusz, 2026-12-23: „3. a”

## Context

- Stan gry: main 6f6a61a5. Definicja: `definicja_projektu_5_loop2.md`, sha256 b08713b34bcd, odcisk 6bef9e63.
- **Start:** z `main` 6f6a61a5 albo późniejszego. Zadania, od których to zależy (2, strona przeglądu, i 14, rekwizyty zasobów), są scalone. Żadna inna prośba nie musi wejść wcześniej.
- **Obok innych zadań:** do wyboru zmienia tylko `assets/sprite-variants/things/`, więc nie zderza się z zadaniami 3, 6, 7, 8 i 9. Po wyborze wspólne są `src/browser/sim/data/scene.ts`, `README.md`, `tests/view/icons.test.mjs`, testy sceny, skill `loop2-scene-art` oraz D-271 i D-373; godzi je ten, kto scala jako drugi. Gdy Mariusz wybierze drogę b) z Q3, z zadaniem 9 wspólny jest też `src/browser/view/camp-picture.ts`. Numery nowych decyzji, gdyby były potrzebne: D-910 do D-929.
- **Kształt wariantu** (`assets/sprite-variants/README.md`): `things/<klucz>/<podpis>/`, gdzie klucz to `stick`, `berry`, `moss`, `dust` albo `campfire`. Plik to `picture.png`, a u ogniska `full.png` i `low.png`. Liczbę klatek, gdy jest większa niż jedna, podaje `variant.json`. Każdy inny plik w tym katalogu zatrzymuje stronę.
- **Dzisiejsze obrazki** (`SCENE_PROPS`, `SCENE_DUST` i `SCENE_FIRE` w `src/browser/sim/data/scene.ts`): patyki 22 × 13 px, krzak 29 × 27, mech 12 × 9, kurz 16 × 16 w 8 klatkach, ognisko 32 × 32 w 4 klatkach, pełne i małe.
- **Ile jest miejsca:** strona i gra trzymają środek rzeczy, więc zanim obrazek dotknie sąsiada, może mieć najwyżej: patyki 26 px szerokości (obok kamień), krzak 35 (grzyb), mech 22 (włókno), ognisko 38 (kamień). Granic pilnuje `tests/view/scene-props.test.mjs`.
- **Żar:** kod sceny poznaje go po czystej czerwieni, czyli tam, gdzie czerwony jest co najmniej pięć razy silniejszy od zielonego i niebieskiego, liczone w świetle, nie w zapisanych wartościach („The shader knows an ember by its plain red”, `src/browser/view/stage-things.ts`). Płomień bez takich pikseli nie żarzy się ani na stronie, ani w grze.
- **Kurz to jeden plik**, `dust.png`, dla chybionego zbierania i dla obłoku walki, i jedyny obrazek paczki Smoke & Fire. Dlatego paczka znika dokładnie wtedy, gdy wchodzi własny kurz. Dziennik planu mówi inaczej („robi to późniejsze z tych dwóch”, zadania 6 i 15), ale samo usunięcie obłoku walki w zadaniu 6 nie usuwa tego pliku.
- **Krajobrazy na gałęzi `task/krajobrazy-map`** (f1462047, 2026-12-24): narysowanych jest dziesięć z dwunastu; brakuje Zbocza i grani. Noc mają trzy mapy, a narysowany krajobraz dwie z nich: trzecia mapa watahy (`forestPack3`) i druga mapa legowiska (`wastelandDen2`). Gałąź łączy się z main 6f6a61a5 bez konfliktów.
- Strona na `main` daje za tło tylko las w dzień; mapy do wyboru dokłada gałąź krajobrazów, a światło i pogodę na stronie ma dopiero w planie. Noc ogląda się więc w grze.
- Polana Siedziby ze skrzynią, obrazki regionów i obraz za kartą logowania zostają (D-271), tak samo ikony tych rzeczy na listach.
- Wzór prośby o wybór: prośby 241 i 244 oraz dokumenty `wlasny_mag_i_wilk_loop2.md` i `wlasny_rzemieslnik_niedzwiedz_i_lis_loop2.md`.
- Wytyczne: `guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`; kroki rysowania: skill `loop2-scene-art`.

## Questions carried to cycle

- Plan nie przypisuje temu zadaniu żadnego otwartego pytania definicji.
- Ile klatek mają własny kurz i własne ognisko. Wiążą: cały kurz po chybieniu trwa najwyżej 300 ms (D-317), a mały płomień ma tyle klatek co pełny.
- Czy wybrane obrazki zachowują dzisiejsze nazwy plików.
- Jak brzmi niezmiennik `sprite-credits` i co robi lista `PACK_CREDITS`, gdy żadna paczka nie wymaga już podpisu.

## Human actions

none

## Decisions in play

„Dziś” to `foundations/decisions.md` na main 6f6a61a5; „z definicji” to *Projected foundation changes*, odcisk 6bef9e63. Zmiany wchodzą tylko razem z rysunkiem, którego dotyczą.

### Wpisy, które to zadanie zmienia

#### D-271 — Where do the scene's pictures come from?

W części: znika to, co przestało być prawdą o zastąpionych obrazkach, także w *Verification*, *Based on* i *Rationale*. Resztę wpisują inne zadania. Pixel Crawler zostaje we wpisie, bo las, polana Siedziby i obrazki regionów dalej z niego są.

- Dziś: „A picture of a pack the game already uses — Pixel Crawler and Smoke & Fire Animated Particle [16x16] — stays until the human chooses the own drawing that takes its place from variants shown in motion beside it, and no further pack comes in.” Gdy wchodzi własny kurz, znika nazwa Smoke & Fire, a z nią fakt `smoke-fire-particle-licence`, jego miejsce w niezmienniku `sprite-credits` i wiersz w tabeli „External context” w `foundations/part_map.md`. Fakt `cc-by-3-adaptation-credit` zostaje, bo opierają się na nim ikony.
- Dziś w *Verification*, o pasku Siedziby: „its fire that of the fire, as the scene takes them”. Przy odpowiedzi b) na Q3 zdanie się zmienia, a wpis mówi, że ognisko Siedziby zostaje z paczki.

#### D-373 — How does the flame of the campfire show how long the fire has left?

Tylko gdy wchodzi własne ognisko, a zadanie 8 jeszcze tego brzmienia nie wpisało. Z definicji:

> A burning campfire in the scene shows its full flame while it has more than 20 minutes of burning left and a smaller flame in its last 20 minutes: the same flame on the same stones, made from the frames of the full flame in its colours, in the same number of frames and at the same beat, from a sprite file of its own, while the file and the 20 minutes stand in the scene's data. An extinguished campfire stays as D-316 gives it.

Także gdy zadanie 8 wpisało już to brzmienie, *Verification* przestaje mówić, że płomień ścina się zawsze do czerni paleniska („cut down to the pit's black”), i mówi to, co punkt 1.

#### D-389 — What does the picture band at the top of Siedziba show, and how does it stand and move?

Tylko gdy odpowiedź Mariusza na Q3 czyni nieprawdziwym zdanie tego wpisu o ognisku, a zadanie 9 jest już scalone: to zadanie poprawia wtedy samo to zdanie. Gdy 9 scala się później, wpisuje je ono. Tak dzieli to plan (dziennik zmian, 2026-12-24).

### Wpisy, których to zadanie się trzyma

- **D-415:** „A drawing the human chose is not changed without the human, also where it is hardly seen by night.” i „The maker of a change to the scene picks the colours of its light, its effects and its frost, and judges, from the numbers and the picture the request of the change shows, whether the colour of an effect stands out from the prop it stands at and whether another element of the scene covers it”.
- **D-600:** „The page draws with the scene's own code, so a variant of a drawing looks on it as it looks in the game.” i „A copy of it reaches the human's own lab on the web only when the human asks for it or consents”.
- **D-601:** „Until the human chooses, the variants of a drawing stand in `assets/sprite-variants/`, outside `assets/sprites/`, and the present drawing stays in the game.” i „The change that brings the chosen variant into the game removes the variants not chosen from the repository.”
- **D-315:** „The light and the warmth of the scene fall on everything the scene draws and stand in no picture's file.”
- **D-316:** „the campfire only while it stands on the character's tile, burning with a fire that moves or extinguished, the same picture in `grayscale(1) brightness(0.55)` and without motion”.
- **D-317:** krótki efekt, na przykład obłok kurzu, „lasts at most 300 ms”.
- **D-349:** „Whatever the scene draws is drawn for these two sizes”.
- **D-366:** „When „Zbierz” ends with no piece more in the backpack, a cloud of dust stands at the prop of the resource.”
- **D-389:** pasek Siedziby ma „a burning campfire in the middle”, a ogień rusza się „in the frames of its flame”.
- **D-720** i niezmiennik `scene-picture-coverage`: „Every resource that the game's data hold names in those data a picture for the scene that no other of them names.”

## Settlements to record

Candidates: 0 shown, 0 accepted — 2026-12-24

none

Odpowiedź na Q3 zapada w cyklu i wchodzi do D-271, jak podaje *Decisions in play*.

## Out of scope

- Własny las: zadanie 10.
- Ruchy przy tych rzeczach: zadania 7 i 8. Usunięcie obłoku walki: zadanie 6.
- Zmiana czterech własnych rzeczy, które już są w grze.

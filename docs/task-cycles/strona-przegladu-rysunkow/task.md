---
title: "Strona przeglądu rysunków — wszystko, co scena rysuje, obok siebie i w ruchu, z wariantami do wyboru"
status: draft
created: 2026-12-23
updated: 2026-12-23
tags: [zadanie, loop2]
related: ["a private note", "a private note", "a private note"]
---

# Strona przeglądu rysunków — wszystko, co scena rysuje, obok siebie i w ruchu, z wariantami do wyboru

Status: ready for cycle
Project relation: plan item: plan_projektu_5_loop2.md — strona-przegladu-rysunkow
Defect introduced by: none

## Description

### Need

- Cel zadania w planie (wiersz 2, plan sha256 cf23fa7d10e6): „Mariusz otwiera na komputerze, a z kopii wrzucanej tylko za jego zgodą także na telefonie, stronę, na której widzi obok siebie, w ruchu i na tle wybranej mapy, wszystko, co dane gry wskazują scenie do narysowania — postacie, zwierzęta, rzeczy, ruchy i tła, także te dodane później — i kilka wariantów jednego rysunku obok obecnego.”
- Dziś rysunek sceny widać tylko wtedy, gdy gra właśnie go pokazuje: żeby porównać dwa ruchy albo zobaczyć śmierć lisa, trzeba do nich dograć, a dwóch wersji jednej postaci nie da się zobaczyć obok siebie wcale.
- Służy to zasadzie projektu, że obrazek z paczki „znika dopiero wtedy, gdy Mariusz wybierze jego własny wariant” (definicja, *In scope*, pozycja 5), i odpowiedzi Mariusza na ryzyko, że rysunki się nie spodobają: „zrobienie kilku wariantów alternatywnych dla danego obiektu i wybranie takiego który w końcu mi się spodoba” (definicja, *Risks*).
- To zadanie przygotowawcze: samo nie zmienia niczego, co widzi gracz, a korzystają z niego zadania planu, które rysują albo wprowadzają rysunki (3–10).

### To do

1. Powstaje strona przeglądu rysunków. Jedno polecenie repozytorium buduje ją i otwiera w przeglądarce na komputerze, na którym powstaje gra; uruchamia je Mariusz albo agent dla niego. To osobne polecenie, nie `npm run kitchen-sink`, bo tamto otwiera inną stronę (D-45).
2. To, co zbuduje polecenie, da się bez przeróbek wrzucić na lab Mariusza (`lab.mariusznazar.com`) i otworzyć tam linkiem na telefonie:
   - strona działa także pod adresem z podkatalogiem;
   - przy obszarze strony szerokim na 360 px wszystko na niej da się obejrzeć bez przewijania całej strony w bok;
   - strona podaje autorów obrazków z paczek, których licencje tego wymagają (dziś wilk, niedźwiedź, lis i obłok kurzu), i niesie treść licencji biblioteki three.js.

   Samo polecenie niczego nigdzie nie wysyła.
3. Strona pokazuje obok siebie, podpisane i pogrupowane, wszystkie rysunki, które dane gry wskazują scenie w chwili tego zadania:
   - każdą postać i każde zwierzę w każdym jej ruchu;
   - każdą rzecz sceny, a tę, która ma kilka stanów, w każdym z nich, jak ognisko z pełnym płomieniem, z małym płomieniem i zgaszone;
   - każde tło, czyli las, a gdy zadanie 3 jest już scalone, krajobraz każdej mapy w jej układzie, świetle i pogodzie.
4. To, co w scenie się rusza, rusza się też na stronie i powtarza się bez końca, także ruch, który w grze gra raz, jak upadek po śmierci; to, co w scenie jest nieruchome, stoi. Postać i zwierzę ruszają się w miejscu: bieg nie przenosi ich przez krajobraz. Gdy system ma włączone ograniczenie ruchu, rysunki stoją, tak jak w scenie (D-317).
5. Strona bierze listę rysunków z danych gry i nie ma własnej: postać, zwierzę, rzecz, ruch, tło albo mapa dopisane do danych w istniejącym kształcie pojawiają się na niej bez zmiany kodu strony. Nazwę do podpisu strona bierze z danych gry, a gdzie dane jej nie mają, jak dziś przy ruchach, i strona nie zna własnego słowa, podpisem jest identyfikator z danych.
6. Strona rysuje tym samym kodem, którym rysuje scena, i w obu wielkościach, w jakich scena stoi na ekranie: jeden i dwa razy kadr 336 × 152 px (D-349). Rysunek na stronie wygląda więc tak, jak będzie wyglądał w grze. Postać, zwierzę i rzecz stoją na wycinku krajobrazu, nie w całym kadrze sceny, a obie wielkości widać naraz, bez przełączania. Całe tło, które w większej wielkości nie mieści się na szerokość telefonu, stoi tam tylko w mniejszej, tak jak scena w grze.
7. Na górze strony Mariusz wybiera mapę. Postacie, zwierzęta i rzeczy stoją na jej krajobrazie, w jej świetle i pogodzie, a zmiana wyboru przestawia wszystkie naraz, razem z ich wariantami. Tła wybór mapy nie zmienia: każde stoi w świetle i pogodzie swojej mapy. Dopóki zadanie 3 nie jest scalone, do wyboru jest tylko las w świetle dnia. Obok wyboru mapy stoi przełącznik passy: passa 0 albo passa, o którą prosi warunek mapy; przestawia wszystkie rysunki naraz, tła i warianty też. Po otwarciu strona pokazuje passę 0, czyli początek przejścia. Pełnego złota, które przychodzi z rozwiązaniem mapy, strona nie pokazuje.
8. Repozytorium ma jedno opisane miejsce na warianty rysunku. Wariantem jest inna wersja rzeczy, którą scena już rysuje; wariantem postaci albo zwierzęcia jest cały komplet jej ruchów, a wariantem lasu komplet jego drzew, ustawionych tak jak drzewa z paczki (dokument zadania 3, *To do*, pozycja 18).
   - Wariant ma własne wymiary i liczbę klatek, inne niż obecny rysunek, gdy tego potrzebuje. Dołożenie go w opisanym miejscu wystarcza, żeby był na stronie, bez zmiany jej kodu.
   - Strona pokazuje warianty w jednym rzędzie z rysunkiem, który gra ma dziś; ten sam ruch zaczyna się we wszystkich w tej samej chwili, także przy każdym powtórzeniu. Rząd, który nie mieści się na szerokość, przewija się w bok sam w sobie; rysunki się nie zmniejszają.
   - Wariant lasu stoi obok obecnego lasu, w świetle i pogodzie mapy „Las”, także gdy na górze strony wybrana jest inna mapa.
   - Każdy wariant i rysunek obecny mają widoczny podpis, którym Mariusz może wskazać swój wybór. Podpis wariantu się nie zmienia, gdy dochodzą kolejne, a podpisu wariantu usuniętego nie dostaje inny, dopóki wybór jest otwarty.
   - Gdy wariantowi brakuje ruchu albo stanu, który ma rysunek obecny, bo na przykład inne zadanie dołożyło ruch w trakcie wyboru, w jego miejscu stoi podpisana luka, nigdy obecny rysunek. Reszta strony działa.
   - Plik wariantu albo gry, którego nie da się odczytać, zatrzymuje polecenie, a komunikat podaje jego nazwę.
   - Rzecz bez wariantów pokazuje sam rysunek obecny.
   - Jeśli zadanie 3 jest już scalone i zrobiło to miejsce dla trzech wariantów lasu, to zadanie bierze je zamiast zakładać drugie i pokazuje te warianty na stronie.
9. Nic ze strony ani z wariantów nie trafia do tego, co pisze `npm run build`, więc wariant nie dociera do graczy, zanim Mariusz go wybierze. Warianty nie stoją w `assets/sprites/`, bo stamtąd budowanie gry kopiuje każdy plik PNG, ani w `assets/sprite-sources/`, bo tego katalogu nie czyta żadne budowanie (D-539).
10. Strona jest nowym odbiorcą plików z `assets/sprites/`, które dotąd szły tylko do gry, więc zgodnie z D-273 to zadanie daje im stały test odmowy.
    - Budowanie gry i budowanie strony odmawiają pliku z `assets/sprites/`, który ma nazwę `.png`, a nie jest obrazem PNG albo niesie coś poza pikselami, jak tekst czy profil kolorów, i podają jego nazwę. Dziś kopiowanie patrzy tylko na końcówkę nazwy (`scripts/static-files.mjs`, `name.endsWith(".png")`). Wszystkie 40 dzisiejszych plików (main 80866e7c) spełnia ten warunek.
    - Pliki wariantów przechodzą to samo sprawdzenie, choć stoją gdzie indziej, bo z kopią strony mogą trafić na lab.
    - Niezmiennik `sprite-file-content` ma metodę `test`, a jego zdanie obejmuje oba budowania.
    - Odroczenie się kończy: znika z D-273 razem ze słowami „and only into what `npm run build` writes”, z listy odstępstw w D-73 i z `guidelines/testing.md`. W tym pliku mówią o nim: akapit o jedenastu odstępstwach w „When to read”, wiersz `assets/sprites/` w tabeli i akapit „Dla fontów i serwera podglądu (D-76)” w „Trust boundaries” oraz ostatnie zdanie „Not tested on purpose”.
11. Serwer, który podaje stronę po uruchomieniu polecenia, odpowiada tylko na tym komputerze i podaje tylko zbudowaną stronę, a pilnuje tego stały test odmowy. Jeśli jest to serwer podglądu z `scripts/kitchen-sink.mjs`, test dostaje jego niezmiennik `preview-server-access`, którego zdanie obejmuje wtedy też katalog nowej strony, a odroczenie z D-76 kończy się dla tego serwera; jeśli osobny, zadanie dodaje niezmiennik dla niego.
12. Gdy przeglądarka nie umie narysować rysunków, strona mówi to jednym zdaniem i nie podstawia niczego w ich miejsce.
13. Teksty dla agentów i mapa części mówią o stronie:
    - przewodnik wyglądu (`guidelines/styleguide-browser-view.md`) dostaje regułę obok „The kitchen-sink page”: co strona pokazuje, czego na niej nie ma i że zmiana, która wprowadza nowy rodzaj rysunku sceny, dokłada go na stronę;
    - skill `loop2-scene-art` mówi, jak dodać warianty, jak otworzyć stronę, co strona pokazuje, gdy wariantowi brakuje ruchu, co zrobić z wariantami po wyborze (odpowiedź na Q2) i że kopia trafia na lab dopiero wtedy, gdy Mariusz o nią poprosi albo się na nią zgodzi;
    - `README.md` podaje polecenie, a `foundations/part_map.md` stronę, jej pliki i miejsce na warianty.

### Acceptance criteria

- Test dopisuje do danych zmyśloną postać i zmyśloną rzecz i znajduje obie na liście tego, co strona pokazuje, bez zmiany kodu strony.
- Na stronie, w której miejsce wariantów włożono na próbę dwa warianty maga, stoją w jednym rzędzie obecny mag i oba warianty; próbne warianty nie zostają w repozytorium.
- Agent obejrzał zbudowaną stronę w przeglądarce, podaną na tym komputerze pod adresem z podkatalogiem, przy obszarze szerokim na 360 px: rysunki się wczytały i ruszają. Na lab nic przy tym nie trafia.
- Po scaleniu gra wygląda i działa tak jak przed nim.

### Questions to settle

Odpowiedzi dał doradca dnia za Mariusza; to jego decyzje, nie słowa Mariusza. Mariusz jeszcze ich nie potwierdził i może każdą zmienić.

- Q1. Gdzie stoi strona przeglądu rysunków i kto ją otwiera?
  - Answer: Na komputerze, na którym powstaje gra, a do wyboru także jako kopia na labie Mariusza (`lab.mariusznazar.com`), otwierana linkiem na telefonie. To samo polecenie buduje stronę tak, że da się ją tam wrzucić bez przeróbek. Kopię wrzuca się dopiero, gdy Mariusz o nią poprosi albo się na nią zgodzi; nie robi tego żaden cykl zadania. Kto zna link, ten zobaczy szkice.
  - Not chosen:
    - tylko na komputerze — na telefonie widać rysunek dopiero w grze, po wyborze; najmniej pracy, a wersję na telefon można dodać później
    - w samej grze, pod adresem widocznym tylko dla konta Mariusza — warianty trafiałyby na serwer gry, zanim Mariusz wybierze, więc każdą partię szkiców trzeba by najpierw scalić; dochodzi pilnowanie dostępu; odwraca zasadę, że strony pomocnicze nie wchodzą do gry (D-45)
    - na komputerze, z telefonem w tej samej sieci domowej — działa tylko w domu i tylko gdy polecenie jest uruchomione, zapora Windows może wymagać zgody, a strona przestaje być dostępna wyłącznie z komputera, na którym powstaje gra
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „6 b. Kopię na lab wrzuca się dopiero, gdy Mariusz o nią poprosi albo się na nią zgodzi, nie samo z siebie.”; ta sama odpowiedź stoi w planie (sha256 cf23fa7d10e6), *Open questions*, pozycja czwarta
- Q2. Co dzieje się z niewybranymi wariantami, gdy Mariusz wybierze jeden?
  - Answer: Znikają z repozytorium w tej samej zmianie, która wprowadza wybrany rysunek do gry. Strona pokazuje więc tylko to, co jest w grze, i wybory jeszcze otwarte. Dopóki Mariusz nie wybierze, wszystkie warianty zostają, także gdy poprosi o kolejne. Gdy żaden go nie przekona, w grze zostaje dzisiejszy rysunek, a pokazane warianty znikają dopiero wtedy, gdy powie, że żadnego nie chce. Do odrzuconej wersji wraca się przez historię gita.
  - Not chosen:
    - zostają na stronie na stałe, oznaczone jako odrzucone — przy każdej zmianie sceny trzeba pilnować, żeby stare szkice dalej się rysowały, a strona rośnie z każdym wyborem
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „D6 a”
- Q3. Na jakim tle stoją postacie, zwierzęta i rzeczy na stronie?
  - Answer: Na mapie, którą Mariusz wybiera na górze strony: rysunki stoją na jej krajobrazie, w jej świetle i pogodzie, a zmiana przestawia wszystkie naraz. Do scalenia zadania 3 jest tylko las.
  - Not chosen:
    - zawsze na zaśnieżonym lesie — najprościej, ale jak postać wygląda w innym miejscu, widać dopiero w grze
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „D7 b”
- Q4. Przy jakiej passie stoi światło na stronie przeglądu?
  - Answer: Przy jednej z dwóch, wybieranej przełącznikiem na górze strony: passa 0 albo passa, o którą prosi warunek mapy. Zmiana przestawia wszystkie rysunki naraz. Po otwarciu strona pokazuje passę 0, początek przejścia.
  - Not chosen:
    - zawsze przy passie 0, bez przełącznika — najprościej, ale jak kolory postaci wyglądają w cieple długiej passy, widać dopiero w grze, po wyborze; przełącznik można dodać później
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „b. Strona służy właśnie do wyboru kolorów postaci, a maga i wilka może wybierać przed krajobrazami. Po otwarciu strona pokazuje początek przejścia.”
- Q5. Czy strona pokazuje ikony interfejsu, które scena wyświetla: ikonę lecącą po zbieraniu, plakietkę odkrycia i plakietkę nad głową?
  - Answer: Nie. To ikony interfejsu o własnych wielkościach, nie rysunki sceny. Mariusz nie zobaczy więc na stronie, jak lecąca ikona wygląda przy nowym rekwizycie.
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „3 a”

## Context

- Dane sceny stoją dziś w dwóch plikach (main 80866e7c). W `src/browser/sim/data/scene.ts`: dwie postacie po cztery ruchy (`SCENE_MAGES`), trzy zwierzęta po cztery (`SCENE_CREATURES`), patyki, krzak i mech (`SCENE_PROPS`), ognisko z małym płomieniem (`SCENE_FIRE`) i obłok kurzu (`SCENE_DUST`). W `src/browser/sim/data/scene-landscape.ts`: jedyne tło, czyli las złożony z sześciu obrazków drzew (`SCENE_TREE_PICTURES`), kafelka śniegu (`SCENE_SNOW`) i ustawienia 22 drzew (`SCENE_FOREST`). Jednego obrazka tła (`SCENE.background`) już nie ma. Las nie ma w danych nazwy ani listy teł, do której dałoby się dopisać drugie; krajobrazy map wnosi zadanie 3.
- Zadanie czekało tylko na zadanie 1 (`scena-na-three-js`), bo rysuje kodem nowej sceny; zadanie 1 jest scalone (https://github.com/mariusznazar/loop2/pull/237, main 80866e7c). Las stoi w scenie w perspektywie, z drzewami tej samej paczki co przedtem.
- Kod, który rysuje scenę (`src/browser/view/stage.ts` i pliki `stage-*.ts` obok), nie potrzebuje stanu gry. Dostaje opis jednej chwili: listę rzeczy z plikiem, numerem klatki, miejscem, odbiciem i szarością, siłę odcienia passy i grubość szronu (`SceneShown` w `scene-timeline.ts`), oraz zestaw wczytanych obrazków pod ich adresami. Rysunek o innych wymiarach i liczbie klatek, którego nie ma w danych, przyjmuje więc jako postać, zwierzę albo rekwizyt bez zmiany. Numer klatki wybiera ten, kto woła, także przy ograniczeniu ruchu.
- W tym kodzie stoi na drodze stronie (main 80866e7c):
  - rysuje zawsze cały kadr 336 × 152 px na jednym płótnie i nie umie narysować samego wycinka (`stage.ts:138`, `stage-camera.ts`);
  - las bierze wprost z danych gry, nie z tego, co dostaje: drzewa i śnieg w `stage-landscape.ts:130`–`145`, zasięg cieni w `stage-light.ts:112`. Wariantu lasu ani krajobrazu innej mapy nie da się mu dziś podać;
  - ognisko i kurz poznaje po adresie pliku z danych (`stage-things.ts:44`–`54`, `stage-light.ts:51`–`52`). Wariant ogniska pod własnym adresem nie świeciłby na śnieg, jego żar by nie jaśniał, a płonące ognisko i kurz rzucałyby cień;
  - lista obrazków do wczytania powstaje z danych przy starcie i nie obejmuje wariantów (`scene-pictures.ts:22`), a adres każdego obrazka zaczyna się od `/sprites/`, czyli od początku domeny, nie od podkatalogu (`scene-sprite.ts:28`).
- Ruchy mają w grze dwa tempa (`scene-timeline.ts:29`, `32`). Klatka ruchu, który trwa, i klatka upadku postaci stoją 160 ms. Bieg zwierzęcia, jego upadek i kurz po nieudanym zbieraniu mieszczą wszystkie klatki w 300 ms. Kurz walki powtarza się po 160 ms na klatkę, więc ten sam obłok ma oba tempa. Upadek postaci po śmierci scena rysuje w szarości (`scene-timeline.ts:473`).
- Zadanie 3 (`krajobrazy-map`) też czeka tylko na zadanie 1, więc może wejść przed tym albo po nim. Kto scala jako drugi, dokłada krajobrazy na stronę i do wyboru mapy, a trzy warianty lasu pokazuje na stronie.
- Zadanie 4 (mag i wilk) nie czeka w planie na zadanie 3, więc przy tamtym wyborze może być na stronie jeszcze sam las.
- Zadania projektu scalają się od razu do `main`, a scalenie aktualizuje grę na serwerze (dziennik planu, 2026-12-23: „graczy nie ma za dużo, więc lecimy z b”). Każde zadanie zostawia po scaleniu grę grywalną (tamże); to nie zmienia gry wcale.
- Warianty postaci, zwierząt i rzeczy ogląda się przed scaleniem, z gałęzi zadania, które je narysowało, więc strona ma działać z każdego katalogu roboczego repozytorium. Trzy warianty lasu z zadania 3 wchodzą do `main` przed wyborem, a wybrany wprowadza zadanie 10.
- Strona nie ma przycisku wyboru: Mariusz mówi, który podpis wybiera.
- Dwa razy ten sam obraz tej samej chwili agent dostaje na tej stronie tak jak w scenie, bo rysuje ją ten sam kod: zatrzymuje zegar przeglądarki narzędziem, którym ją prowadzi (D-554). Kod rysujący nie bierze własnego czasu ani liczby losowej, więc jedna chwila daje zawsze jeden obraz (`src/browser/view/stage.ts`, komentarz na początku).
- Obie wielkości, powtarzanie ruchu bez końca, wspólny start wariantów i wyłączenia szronu, poświaty Otuliny i drobinek światła zaproponował agent; doradca dnia za Mariusza przyjął je 2026-12-23: „wszystkie propozycje agentów przyjęte”.
- Dziś passa barwi scenę, poza szronem i drobinkami światła, i nie zmienia jej jasności: przy passie 0 leży na niej chłodny, szarozielony odcień o kryciu 0,4, a do passy, o którą prosi warunek mapy, przechodzi on w 0,8 drogi do ciepłego złota (`src/browser/tokens.css`, `--scene-tint-cool`, `--scene-tint-warm` i ich krycia; `SCENE_TINT` w `src/browser/sim/data/scene.ts`). Kolory i siły całego światła sceny stoją w `tokens.css` (D-553), a scena czyta je przez `readSceneLook` w `src/browser/view/scene-look.ts`, więc strona bierze je stamtąd. Zadanie 1 zostawiło to zachowanie, a zadanie 3 zastępuje je światłem mapy z lekkim ociepleniem od passy, więc po nim przełącznik passy na stronie pokazuje niewielką różnicę.
- Dzisiejsza strona kontrolek (`npm run kitchen-sink`, D-45) pokazuje przyciski, pola i kolory, nigdy rysunku gry złożonego ze zmyślonego stanu gry. Tej zasady trzyma się też nowa strona: jeśli do rysowania potrzebuje stanu gry, bierze go z funkcji symulacji (D-04), a sam kod rysujący go nie potrzebuje.
- To, że strona kontrolek nie wchodzi do gry, trzyma dziś test niezmiennika `application-build-kitchen-sink` (`tests/invariants/test_application_build_kitchen_sink.py`); może być wzorem dla nowej strony i wariantów.
- `npm run build` bierze obrazki dwiema drogami. Kopiuje każdy plik PNG z `assets/sprites/` (`copySpriteFiles` w `scripts/static-files.mjs`), a PNG, który importuje kod gry, wpisuje do `main.js` jako dane (`scripts/build.mjs:52`). Drugą drogą idzie dziś tylko nieruchomy obraz lasu, `assets/sprites/forest-scene.png` (`src/browser/main.ts:1`), który jest też kopiowany, więc sprawdzenie całego katalogu z pozycji 10 *To do* obejmuje i jego. Drugą drogą trafiłby do gry także wariant, który zaimportowałby jej kod, więc pozycja 9 *To do* dotyczy obu.
- `README.md` mówi dziś: „`npm run kitchen-sink` does not copy files from `assets/sprites/`.” Zdanie zostaje prawdziwe, bo nowa strona ma własne polecenie.
- Próba three.js miała własną stronę do oglądania gry na telefonie: `trial/lab.mjs` i `trial/lab-page.js` w `the main checkout-wt\proba-threejs`. Budowała grę pod adresem z podkatalogiem i podmieniała w plikach ścieżki `/sprites/`, `/icons/` i `/fonts/`. To wzór do obejrzenia, nie kod gry (definicja, *Inputs and constraints*), a katalogu nie wolno zmieniać.
- Repozytorium loop2 jest publiczne, więc warianty z wypchniętej gałęzi i tak są jawne.
- Wilk, niedźwiedź, lis i kurz pochodzą z paczek, których licencje wymagają podania autora przy każdym udostępnieniu (`lpc-wolf-licence`, `lpc-bears-deer-lions-licence`, `smoke-fire-particle-licence`). Gra trzyma te dane w `PACK_CREDITS` w `src/browser/view/credits.ts`.
- Licencja MIT biblioteki three.js wymaga swojej treści w każdej kopii, a zbudowany plik zachowuje tylko komentarz `@license` (`.runs\technology\scene-drawing.md`, „Licence”). Zadanie 1 dołożyło tę treść: `copyStaticFiles` w `scripts/static-files.mjs` pisze ją jako `three-LICENSE.txt` przy budowaniu gry i przy budowaniu strony kontrolek, więc strona, która użyje tej funkcji, dostaje ją bez osobnej pracy.

## Questions carried to cycle

- Jak strona rysuje kilkadziesiąt rysunków naraz: przeglądarka ogranicza liczbę płócien WebGL na jednej stronie. Limit nie jest tu sprawdzony; cykl sprawdza go w dokumentacji i wybiera sposób.
- Jak kod rysujący dostaje wycinek kadru, wariant lasu i wariant ogniska albo kurzu, skoro dziś ich nie przyjmuje (*Context*, „W tym kodzie stoi na drodze stronie”). W każdym przypadku rysuje je ten sam kod co scenę (pozycja 6), a gra wygląda po zmianie tak jak przed nią.
- W którym z dwóch temp, które ma w grze, powtarza się na stronie obłok kurzu: po nieudanym zbieraniu czy w walce (*Context*).
- Czy polecenie strony ma własny skrypt i serwer, czy korzysta z tych z `scripts/kitchen-sink.mjs`. W obu przypadkach obowiązują pozycje 1, 2, 9, 10 i 11.

## Human actions

none

## Decisions in play

Obecne decyzje (main 80866e7c):

- D-45: „The kitchen-sink page of the browser view is built from `src/browser/kitchen-sink/` and opened on the developer's machine by its own command, `npm run kitchen-sink`, and nothing `npm run build` writes, which is what reaches the test server, holds it. The page shows every shared control in each of its states or the reason a state does not apply, every role, and samples of tiles in each state drawn with the roles, never a drawing of the game from a game state.” Zadanie jej nie zmienia: strona rysunków jest drugą stroną, z własnym wpisem.
- D-273: „A permanent refusal test for the files the build copies from `assets/sprites/` is deferred until the first task changing that boundary, which introduces its refusal test and changes the method of sprite-file-content to test; what changes the boundary is read as D-76 reads it, so a further PNG file does not.” To zadanie jest tym pierwszym: strona jest nowym odbiorcą plików. Po nim odroczenie wygasa, więc cykl zmienia ten wpis (pozycja 10 *To do*).
- D-76: „Permanent refusal tests for font files and the local interface preview server are deferred until the first task changing the respective boundary, which introduces its refusal test and changes its invariant to method test. Only a change of a boundary's principle — another kind of file, another way in, another recipient — changes that boundary, and a change of how the kitchen-sink page is built does not change the boundary of the preview server.” Zadanie zmienia ją, gdy stronę podaje serwer podglądu. Odroczenie dla fontów zostaje, o ile strona nie bierze plików z `assets/fonts/`; gdy je bierze, jest ich nowym odbiorcą, więc zadanie dodaje też ich test odmowy.
- D-18: „The game's content — game maps, items, creatures, character skills and their numbers — stands in data files.”
- D-317: „The scene follows the system's setting for reduced motion: the frames stand still, every move from place to place and every change of its state shows its end at once”.
- D-539: „The layers of an outfit that are drawn by hand for a sprite file lie in `assets/sprite-sources/`, those of the craftsman in its directory `craftsman/`, and no build reads that directory.” Zadanie jej nie zmienia: warianty, które strona czyta przy budowaniu, stoją gdzie indziej.
- D-04: „The browser view draws the game only from the game state, the game's content data, the moment of the browser's clock, […]”.
- D-550: „The library three.js draws the scene of a map run, on one canvas in the browser, and no other graphics library stands in the game.” Mówi o ekranie wyprawy, nie o liczbie płócien na stronie przeglądu.
- D-349: „The scene has two sizes, one and two times its frame of 336 × 152 px” oraz „The scene draws its landscape in perspective, what stands farther away in it smaller, so a pixel of the landscape, farther away or nearer than the character, may take an uneven number of pixels of the screen at all times, while the characters, the creatures, the campfire and the props keep equal pixels.”
- D-271: „A sprite file holds pixels alone”.
- D-415: „A picture of a pack — of a character, a creature, a thing or the forest — gives way only to a drawing the human chose (D-271).”
- D-553: „The colours and the strengths of the scene's light stand in the file of design tokens of the browser view, and the scene reads them from there. The game's data name no colour of the light.” Strona bierze światło z tego samego pliku.
- D-554: „Automatic tests hold what the scene is to show, and an agent looks at its appearance in a real browser, in a scene the graphics card draws. The game holds no switch for checking the scene, and no screenshot of the scene is compared with a saved one.” Zadanie jej nie zmienia: strona jest osobna i nie wchodzi do gry.
- D-555: „Where time stands and nothing in the scene changes, and where the scene is out of sight, the scene draws no further frames.” Mówi o scenie na ekranie wyprawy; zadanie jej nie zmienia.

Brzmienie zatwierdzone w definicji (sha256 a01e8053bc6b, odcisk 381f2098), którego to zadanie nie wpisuje; wpisują je inne zadania planu, częściami, jak podaje dziennik planu:

- „D-349 — What size is the scene on the screen of a map run?” (część o perspektywie jest już w fundamencie; słowa o pogodzie wpisuje zadanie 3, a o kamerze w walce zadanie 6): „so a pixel of the landscape and of the weather, farther away or nearer than the character, may take an uneven number of pixels of the screen at all times, while the characters, the creatures, the campfire and the props keep equal pixels whenever the camera does not stand closer.”
- „D-314 — What does the background of the scene show?” (wpisuje zadanie 3): „The game's data give each map its kind, and maps of one kind share its landscape in a layout of their own.”
- „(new) — What gives the scene its light and its weather?” (wpisuje zadanie 3): „The light and the weather of the scene come from the map: the game's data give each map one time of day and one weather, which stay the same through the map run and change no rule of the game.”
- „D-271 — Where do the scene's pictures come from?” (wpisują częściami zadania 3, 4, 6 i 9): „A picture of a pack the game already uses […] stays until the human chooses the own drawing that takes its place from variants shown in motion beside it, and no further pack comes in.”. To zadanie daje miejsce, w którym warianty widać w ruchu obok obecnego rysunku.
- „D-415 — Who picks the colours and the drawings of the scene, and who judges whether an effect is seen?” (resztę wpisują częściami zadania 3 i 6): „A thing with no picture in the scene, such as the prop of a new action or a new resource, the maker draws, and the merge does not wait for the human, who may have the drawing changed afterwards.”

Plan nie przypisuje temu zadaniu żadnego projektowanego wpisu.

## Settlements to record

Candidates: 4 shown, 4 accepted — 2026-12-23

Przyjął je doradca dnia za Mariusza: „ustalenia C1–C4 i wszystkie propozycje agentów przyjęte”; Mariusz jeszcze tego nie potwierdził. Wiersze 1, 2 i 4 to jeden wpis.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Strona przeglądu rysunków powstaje i otwiera się jednym poleceniem na komputerze, na którym powstaje gra, jej kopia trafia na lab Mariusza dopiero, gdy Mariusz o nią poprosi albo się na nią zgodzi, a nic z niej ani z wariantów nie wchodzi do tego, co buduje `npm run build`. | decision | Q1; pozycje 1, 2 i 9 *To do* | Dołożyłby rysunki do strony kontrolek albo do gry, a kopię wrzucałby sam przy każdej partii szkiców. |
| 2 | Strona pokazuje wszystko, co dane gry wskazują scenie, a zmiana, która wprowadza nowy rodzaj rysunku sceny, dokłada go na stronę. | decision | cel zadania w planie: „także te dodane później”; pozycje 5 i 13 *To do* | Zrobiłby stronę z listą na dziś, a krajobrazy i nowe ruchy nigdy by na nią nie trafiły. |
| 3 | Warianty stoją poza `assets/sprites/`, dopóki Mariusz nie wybierze; niewybrane znikają z repozytorium w tej samej zmianie, która wprowadza wybrany, a gdy żaden go nie przekona, zostaje dzisiejszy rysunek i warianty znikają, gdy powie, że żadnego nie chce. | decision | Q2; pozycje 8 i 9 *To do* | Włożyłby szkice do `assets/sprites/`, skąd trafiają do graczy, a odrzucone zostawiałby na stronie. |
| 4 | Strona rysuje tym samym kodem, którym rysuje scena, więc wariant wygląda na niej tak jak w grze. | decision | pozycja 6 *To do* | Napisałby prostsze rysowanie tylko dla strony. |

## Out of scope

- Rysowanie wariantów: robią to zadania 3, 4, 5, 7 i 8.
- Wrzucenie kopii strony na lab.
- Obrazki spoza sceny: paski krain na ekranie Mapy, polana Siedziby ze skrzynią i tło karty logowania.
- Ikony interfejsu, które scena wyświetla: ikona lecąca po zbieraniu, plakietka odkrycia i plakietka nad głową (Q5).
- To, co scena rysuje bez pliku i bez rekwizytu: szron, poświata Otuliny i drobinki światła po rozwiązaniu mapy.

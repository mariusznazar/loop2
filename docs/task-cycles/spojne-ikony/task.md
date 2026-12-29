---
title: "loop2: metoda na spójne ikony, która pamięta o rzeczach planowanych"
status: draft
created: 2026-12-29
updated: 2026-12-29
tags: [zadanie]
related: "the project's note"
---

# loop2: metoda na spójne ikony, która pamięta o rzeczach planowanych

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Po co to

- **Jak jest dziś:** ikony pochodzą z gotowego zbioru game-icons.net, a do nowej rzeczy szuka się najbliższej pasującej. Niektóre pasują słabo, a obrazek zajęty przez jedną rzecz bywa potem potrzebny innej.
- **Kto to odczuwa:** gracz, który rozpoznaje rzeczy po ikonach, i Mariusz, który przy każdym zadaniu wybiera z niedopasowanych.
- **Co jeśli nic:** gra działa, ale z każdą rzeczą trudniej znaleźć ikonę, która się nie powtarza.

## Description

### Need

- Gracz rozpoznaje rzeczy po ikonach, a dziś część ikon pokazuje co innego niż rzecz: opatrunek to walizka z krzyżem, futro niedźwiedzia to łapa, a kamienny nóż to metalowy sztylet.
- Nowa rzecz ma dostać ikonę, która pasuje do pozostałych i nie zabiera obrazka rzeczy dopiero planowanej.

### To do

1. Ikony rzeczy, zasobów, stworzeń, archetypów, budowli i czynności są własnymi kolorowymi rysunkami w pikselach, na siatce 16 × 16, ze światłem z lewej góry, w jednej palecie, pokazywanymi w 16 albo 32 px.
   - Ikona czynności stoi na kolorowym polu swojego rodzaju, a rysunek na polu ma ciemny obrys. Ikona rzeczy pola nie ma.
   - Pole stoi wszędzie, gdzie gra pokazuje ikonę czynności: w wyborze czynności, w regule i jej panelu, w „Teraz” i „Potem”, na plakietce nad głową postaci, na plakietkach odkryć i w Wiedzy. Ikonę z polem rysuje jedno miejsce w kodzie.
   - Rodzaj pola jest zapisany przy każdej czynności w danych gry; brak rodzaju zatrzymuje testy.
   - Przy niedostępnej czynności szarzeje rysunek i pole. Szary rysunek jest też ciemniejszy: z koloru R, G, B (0–255) powstaje l = 48 + 0,4 × (0,3 R + 0,59 G + 0,11 B), a kolorem jest (l + 5, l, l − 6), tak jak na arkuszu.
   - Ikona rzeczy szarzeje tak samo tylko tam, gdzie rzecz jest niedostępna, czyli w wyłączonym przycisku, np. w zablokowanym miejscu wyposażenia na ekranie Postać. Obok tekstu w innym kolorze zostaje kolorowa.
   - W kółku mapy ikona zwierzęcia ma swoje kolory i 24 px, jak dziś, bo 32 px nie mieści się w kółku telefonu (40 px). Każde zwierzę ma wokół rysunku obrys 1 px w kolorze ramki kółka (`accent`), a w przygaszonym kółku przygasa razem z obrysem, jak dziś, do 80%. Obrys powstaje najprościej, jak się da, w jednym miejscu w kodzie, bez przygotowań pod inne kółka.

   | Rodzaj | Pole | Czynności |
   |---|---|---|
   | Ruch i zbieranie | `#3b754e` | Eksploruj, Wędruj, Idź, Zbierz, Obchód, Odłup, Rozłup, Wyrzuć |
   | Ogień i jedzenie | `#8a5a1c` | Zapal, Skrzesaj, Rozpal latarenką, Zasil, Rozdmuchaj, Rozbierz, Zjedz, Ugotuj, Ugotuj garnek |
   | Walka i leczenie | `#4c1d20` | Uderz, Rzuć, Kopnij, Odskocz, Ucisk, Opatrz, Załóż |
   | Wytwarzanie | `#22354c` | Wytwórz, Napraw, Naostrz, Załataj, Przekuj |
   | Czary | `#613e8a` | Iskra, Podmuch, Zawierucha, Żar, Szron, Otul, Wyczuj, Przywołaj, Odnów, Wielka odnowa, cztery „Zaklnij” |

   - Wielkości w pikselach strony: ikona, która dziś ma mniej niż 24 px albo jest wysoka na jeden wiersz tekstu, ma 16 px, a pozostałe 32 px. W szczegółach rzeczy (`item-details.css`) odstęp maleje do 3 px, żeby kwadrat dalej miał 40 px. Pole wystaje poza rysunek o 2 px przy małej ikonie i o 3 px przy dużej, a rogi ma zaokrąglone o 4 px. Tak wyglądają arkusze, które przyjął Mariusz: są narysowane w podwójnej wielkości ekranu telefonu.
   - Na plakietce odkrycia i lecącej ikony odstępu nie ma, więc plakietki zostają takiej wielkości jak dziś (36 i 32 px, a w małej scenie odkrycie 20 px). Przy czynności jej pole wypełnia całe wnętrze plakietki.
   - Na rysunku mapy, gdzie wielkość ikony zależy od wielkości pola, ikona dostaje największą wielokrotność 16 px, jaka się mieści, a gdy nie mieści się żadna, 16 px zmniejszone do miejsca. Wyczerpany zasób zostaje przygaszony tak jak dziś, przezroczystością `--depleted`.
   - Kolory pól i kolor szarego pola `#2a2520` wchodzą do `src/browser/tokens.css` jako nowe role; ich źródłem jest wybór Mariusza z 2026-12-29 i ten dokument.
   - Pliki ikon zostają plikami SVG w `assets/icons/`, tylko złożonymi z kwadratów siatki. Zastąpione pliki z game-icons.net znikają razem ze swoimi podpisami autorów, a w „Autorach grafiki” zostają te, których gra dalej używa.
2. Skill `loop2-scene-art` dostaje zasady rysowania ikon i listę obrazków zarezerwowanych dla rzeczy planowanych. Na listę wchodzą: tusza wilka, tusza niedźwiedzia, mięso i suszone mięso, a gdy zadanie o walce jeszcze nie weszło, także trzy znaki walki. Cztery rysunki rzeczy leżą przy liście jako siatki tekstowe, poza `assets/icons/`. Skill mówi też, że ikonę nowej rzeczy rysuje zadanie, które ją dodaje, według tych zasad.
3. Test zatrzymuje zmianę, w której jeden obrazek ma dwa znaczenia, poza powtórkami z listy dozwolonych, każda z powodem. Ikony gry porównuje także z rysunkami zarezerwowanymi.
   - `tests/view/icons.test.mjs` wymaga dziś jednego koloru `#f4f4f5` i samych elementów `path`; dla własnych rysunków wymaga zamiast tego siatki 16 × 16 w kolorach zapisanych w pliku. Niezmiennik `icon-credits` wymienia dziś z nazwy dwa własne rysunki; po zmianie mówi o wszystkich ikonach z game-icons.net, których gra używa.
4. Zasady ikon w skillu `loop2-scene-art` wymieniają rodzaje i ich znaki. Rzeczy jednego rodzaju różnią się barwą i sylwetką także w najmniejszej wielkości z gry.
   - Suszone: wisi na sznurku.
   - Tusza: wisi na drążku, z głową w dół.
   - Skóra i futro: rozłożone na płasko, z kształtem głowy zwierzęcia.
   - Kaftan: ubranie widziane z przodu.
   - Czynność, którą robi się z różnymi rzeczami, nie pokazuje jednej konkretnej rzeczy.
5. Wszystkie te ikony wchodzą do gry w jednej zmianie.
6. Czynność „Ugotuj garnek” zmienia nazwę na „Ugotuj w garnku” (Mariusz, 2026-12-29, przez doradcę dnia: „Ugotuj garnek brzmi głupio jeśli już to ugotuj w garnku”).
7. Czynność „Kopnij w łapę” usuwa z gry zadanie `loop2-walka-z-zapowiedzia`, a jej rolę przejmuje „Kopnij”. Rysunek 19 zależy od kolejności:
   - Walka weszła pierwsza: to zadanie rysunku 19 nie wstawia.
   - To zadanie weszło pierwsze: wstawia rysunek 19 na polu walki, a zadanie o walce usuwa go razem z czynnością i jej rodzajem pola.

### Questions to settle

Warianty, rekomendacje i słabe punkty: `.runs\project-refinement\ikony\pytania.md`. Wysłane doradcy dnia 2026-12-29.

- 1. Jak mają wyglądać ikony? (Mariusz)
  - Answer: Własne, kolorowe, w pikselach, jak na scenie: rzeczy i czynności. Słaby punkt: czynności trudno tak narysować, a przygaszona kolorowa ikona wygląda jak brudna; rozstrzygają to pytania 7 i 8.
  - Not chosen:
    - Jak dziś, najbliższy obrazek z gotowego zbioru — opatrunek zostaje walizką z krzyżem, a powtórek przybywa.
    - Gotowy zbiór z zasadami, trudne ikony składane z dwóch — złożone są nieczytelne, gdy są małe.
    - Własne jednokolorowe — każda nowa rzecz wymaga rysunku.
    - Mieszane, rzeczy kolorowe, a czynności jednokolorowe — największa zmiana wyglądu, dwa sposoby rysowania obok siebie.
  - Source: Mariusz, 2026-12-29, przez doradcę dnia, „wydaje mi się, że d bedzie miało najwiecej sensu”
- 2. Wymiana wszystkich naraz czy po trochu? (Mariusz)
  - Answer: Wszystkie w jednej zmianie; rysunki Mariusz ogląda wcześniej na arkuszach, z których każdy da się obejrzeć na telefonie. Słaby punkt: dłużej czeka się na efekt.
  - Not chosen:
    - Najpierw najgorsze, reszta przy okazji — skrzynka przez wiele tygodni miesza dwa style.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29, „2 = a”
- 3. Które stałe znaki mówią o rodzaju rzeczy? (Mariusz)
  - Answer: Rodzaj rzeczy ma stały znak: suszone wisi na sznurku, tusza na drążku, a futro leży rozłożone, z kształtem głowy. Słaby punkt: rzeczy jednego rodzaju łatwo pomylić, gdy są małe, więc muszą się różnić barwą i sylwetką.
  - Not chosen:
    - Każda ikona jest osobnym pomysłem — trudniej zgadnąć, czym jest nowa rzecz.
  - Source: Mariusz, 2026-12-29, przez doradcę dnia, który podał „3 = a, potwierdzone przez Mariusza”
- 4. Gdzie stoi spis ikon i zarezerwowanych obrazków? (doradca dnia)
  - Answer: W repozytorium, w skillu rysunków sceny `loop2-scene-art`: zasady rysowania i lista rezerwacji; rzeczy, które są w grze, czyta się z danych gry. Rezerwuje się tylko rzeczy z zadań, które Mariusz zostawi po przejrzeniu spisu mechanik. Słaby punkt: lista się starzeje, gdy plan się zmieni, a w publicznym repozytorium widać nazwy planowanych rzeczy.
  - Not chosen:
    - Spis w notatkach projektu — agent w cyklu tam nie zagląda, więc rezerwacja łatwo przepada.
    - Zasady w repozytorium, rezerwacje w notatkach — dwa miejsca do czytania.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29, „4 a, 5 a, 6 a”
- 5. Co pilnuje, żeby ikona się nie powtórzyła? (doradca dnia)
  - Answer: Test: jeden obrazek ma jedno znaczenie, a dozwolone powtórki stoją na liście z powodem. Słaby punkt: test wykryje ten sam plik, nie dwa podobne obrazki.
  - Not chosen:
    - Tylko zasada na piśmie — dzisiejsze powtórki powstały dlatego, że nikt ich nie sprawdzał.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29, „4 a, 5 a, 6 a”
- 6. Kiedy powstają rysunki i kiedy Mariusz je wybiera? (doradca dnia)
  - Answer: Przy doprecyzowaniu, przed cyklem: Mariusz na jednym arkuszu wskazuje rysunki do poprawki, a cykl wstawia gotowe. Dotyczy odpowiedzi c, d albo e w pytaniu 1. Kilku rzeczy odłożonych na listę pomysłów na razie się nie rysuje, bo mogą wypaść z planu; doradca odpowie, co zostaje. Słaby punkt: rzeczy planowane mogą się zmienić, zanim wejdą do gry.
  - Not chosen:
    - W cyklu, z wyborem w prośbie o scalenie — prośba czeka na Mariusza i wraca do poprawek razem z kodem.
    - Od razu po 2–3 wersje każdej ikony — około trzy razy tyle do obejrzenia.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29, „4 a, 5 a, 6 a”
- 7. Jak wygląda ikona czynności, której teraz nie da się zrobić? (Mariusz, próby `proba-przygaszone.png`)
  - Answer: Odcienie szarości; szarzeje rysunek i pole. Słaby punkt: mały szary rysunek jest mniej czytelny niż kolorowy.
  - Not chosen:
    - Sam kontur — małą ikonę trudno rozpoznać.
    - Kolorowa ikona, a blednie nazwa i ramka — czynność wygląda na dostępną.
  - Source: Mariusz, 2026-12-29, przez doradcę dnia, „najbardziej mi się podobało wszystko wyszarzone”; że szarzeje też pole, to odczytanie doradcy
- 8. Po czym poznać czynność, skoro rzeczy też są kolorowe? (Mariusz, próby `proba-czynnosci.png`)
  - Answer: Po kolorowym polu za ikoną, innym dla każdego rodzaju czynności. Słaby punkt: przybywa kolorów na ekranie, a pole musi stać wszędzie, gdzie stoi ikona czynności.
  - Not chosen:
    - Białe ślady ruchu — zlewają się w małej ikonie.
    - Ręka albo noga, która to robi — ikony z ręką są do siebie podobne.
  - Source: Mariusz, 2026-12-29, przez doradcę dnia, „kolorowe pole”
- 9. Czy warunki i umiejętności dostają ikony, których dziś nie mają? (doradca dnia)
  - Answer: Nie; wyjątkiem są trzy znaki walki przy „Przeciwnik szykuje…”. Słaby punkt: jeden warunek z ikoną wygląda inaczej niż pozostałe.
  - Not chosen:
    - Ikony dla 15 warunków i 22 umiejętności — 37 rysunków więcej.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29, „9 = a”
- 10. Czy rzeczy jednego rodzaju da się odróżnić w najmniejszej wielkości? (Mariusz, próby `proba-rodzaje.png`)
  - Answer: Tak, także kaftany jako rodzaj; suszona jagoda ma być jaśniejsza i większa.
  - Source: Mariusz, 2026-12-29, przez doradcę dnia, „ok”
- 11. Które z 95 rysunków poprawić? (Mariusz, arkusze `ikony-1.png` do `ikony-4.png`)
  - Answer: Do poprawki 4 „Zbierz”, 5 „Obchód”, 51 szczapa, 54 mięso i 56 opatrunek. Arkusz 2 i reszta arkusza 3 są przyjęte. Pozostałe ikony z arkuszy 1 i 4 też są przyjęte, ale to odczytanie doradcy dnia: „reszta jest ok” objął nimi wszystko poza wymienionymi i powiedział to Mariuszowi, który nie zaprzeczył. 36 „Przywołaj” zostaje z jagodą.
  - Source: Mariusz, 2026-12-29, przez doradcę dnia: „zbierz i obchód nie podobają mi się, bo pokazują czynność uniwersalną na owocu”; „z 2 arkusza wszystko jest ok”; „z 3 szczapa mi się nie podoba, bo wygląda jak nie wiem, gąbka? mięso mało przypomina mięso, opatrunek przypomina bardziej ślimaka, reszta jest ok”
- 12. Które z poprawionych rysunków wchodzą? (Mariusz, arkusz `ikony-poprawki.png`)
  - Answer: 4 a i 5 a (kosz), 8, 23 i 51 bez zmian, 56 a (opatrunek na dłoni). 54 mięso do poprawy. Słaby punkt: opatrunek na dłoni był podobny do „Opatrz”, więc 22 dostaje nowy rysunek (pytanie 14).
  - Not chosen:
    - 4 b i 5 b, sama dłoń — mały „Obchód” jest mniej czytelny.
    - 56 b, złożony opatrunek z krzyżem — krzyż wygląda współcześnie; doradca i autor rysunków polecali ten.
  - Source: Mariusz, 2026-12-29, przez doradcę dnia, „4 a, 5 a, 8 ok, 23 ok, 51 ok, 56 a”; o mięsie: „wygląda jak butelka z miksturą - do poprawy”
- 13. Które mięso: a) stek, b) żeberka, c) udziec? (Mariusz, arkusz `ikony-mieso.png`)
  - Answer: Stek. Słaby punkt: w małej wielkości słabo widać kość.
  - Not chosen:
    - Żeberka — małe kości wyglądają jak palce.
    - Udziec — najbliższy wersji, którą Mariusz odrzucił.
  - Source: Mariusz, 2026-12-29, przez doradcę dnia, „mięso stek, opatrz ok”
- 14. Czy „Opatrz” (22) może być sercem owiniętym bandażem? (Mariusz, arkusz `ikony-mieso.png`)
  - Answer: Tak. Słaby punkt: serce może się kojarzyć z paskiem zdrowia.
  - Not chosen:
    - Obandażowane ramię — za podobne do opatrunku na dłoni (56).
  - Source: Mariusz, 2026-12-29, przez doradcę dnia, „mięso stek, opatrz ok”
- 15. Jak zwierzę ma się odcinać w kółku mapy? (Mariusz, obrazek `ikony-kolko.png`)
  - Answer: Cienki obrys w kolorze ramki kółka, taki sam przy każdym zwierzęciu. Słaby punkt: ciemny środek niedźwiedzia zostaje ciemny, a małe kółko jest bardziej zapełnione.
  - Not chosen:
    - Bez zmian, zwierzę nie przygasa — niedźwiedź ma 1,7:1 zamiast 4,5:1, więc trzeba by obniżyć próg.
    - Jaśniejszy niedźwiedź — zmienia przyjęty rysunek w całej grze.
  - Source: Mariusz, 2026-12-29, przez doradcę dnia, „niech będzie c, ale chyba te ikony na mapach nie utrzymają się zbyt długo, bo za dużo skomplikowanych rzeczy będzie się robić na mapach, żeby to miało sens”

## Context

- Narysowanych jest 95 ikon: 91 do gry i 4 planowane. To 38 rzeczy z zasobami, 3 obrazki ogniska i pieca, 3 stworzenia, 3 archetypy oraz 44 czynności, w tym 14 czarów i „Kopnij w łapę”, które zniknie; do tego tusza wilka, tusza niedźwiedzia, mięso i suszone mięso.
- Rysunki 92–95 są do potraw kucharza: „Ugotuj”, „Ugotuj garnek”, zupa jagodowa i gorący wywar z mchu. Zastępują jej ikony `camp-cooking-pot` (dziś wspólną dla obu czynności), `cauldron` i `teapot-leaves`.
- Czynności jest 51, ale te same z innym celem mają wspólny rysunek (trzy „Idź”). Osobne rysunki dostają cztery, które dziś dzielą ikonę z czym innym: „Obchód”, „Opatrz”, „Przekuj” i „Rozdmuchaj — piec”.
- Poza tym zostają jednokolorowe znaki interfejsu: lupa, kłódka i popiersie „ktoś jest na mapie”.
- Kolory pól dobrał `plates.py` z katalogu arkusza: najmniejsza różnica między dwoma polami (CIE76) to 34 przy pełnym widzeniu barw, a 21, 23 i 25 przy protanopii, deuteranopii i tritanopii. Od kolorów, które coś w grze znaczą, dzieli je co najmniej 35; najbliżej są zielone pole i zieleń `positive`.
- Kronika i drzewa umiejętności nie pokazują dziś ikon czynności, więc pole ich nie dotyczy.
- Wybór czynności w grze ma dziś 7 grup, a pól jest 5. Czary walki stoją w grupie „Walka”, a mają pole czarów.
- Zajęte znaki walki, wybrane przez Mariusza: wykrzyknik (zwykły cios), dwa wykrzykniki (mocny cios), tarcza (osłona). Rysunki są w `zadanie_loop2_walka_z_zapowiedzia.md` obok, w sekcji Context. Znaki nie mają pola.
- **Rysunki do wstawienia są w jednym pliku: `ikony_loop2_rysunki.json` obok tego opisu.** Ma wszystkie 95 ikon w ostatecznej postaci: numer, identyfikator, nazwę, rodzaj pola, kolory i siatkę 16 × 16 zapisaną tekstem, a także kolory pól. Rysunki czynności mają już ciemny obrys. Planowane są oznaczone `planned`. Identyfikatory są te z danych gry, a czynności ze wspólnym rysunkiem (np. trzy „Idź”) mają jeden wpis. Arkusze `ikony-1.png` do `ikony-4.png` w `.runs/project-refinement/ikony/` są złożone z tego pliku i służą tylko do oglądania.
- Mech i grzyb to własne rysunki gry ze sceny (`assets/sprites/moss.png` i `mushrooms.png`), więc nie wymagają podpisu autora.
- Czynności ognia i napraw zostają takie jak dziś: z ich przebudowy Mariusz zrezygnował (doradca dnia, 2026-12-29). Wchodzą więc wszystkie rysunki, poza 19, o którym mówi punkt 7 *To do*.
- Cały opis przyjął doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-29. Pierwsza mapa kucharza czeka na to zadanie.
- Czynności „Czekaj” gra nie ma; „Czeka” jest tylko tekstem stanu, bez ikony.
- Planowane rzeczy, które zostają, podał doradca dnia, 2026-12-29: tusze, mięso i suszone mięso.
- Słowa Mariusza z 2026-12-29: „opracować metodę na generowanie ikon; bo teraz jak rozumiem pracujemy na rysowanych ikonach, czy na znalezionych? jesli na rysowanych to niektóre są słabości dopasowywane bo nje biorą pod uwagę gdzie dane ikony mogą się przydać w przyszłości”.
- Odpowiedź na to pytanie: na znalezionych. Z 88 plików w `assets/icons/` dwa są własnymi rysunkami, `split-rock.svg` i `whetstone.svg`.
- W danych gry jest 38 rzeczy, a 51 czynności ma razem 39 ikon (`main`, 5758819d9).
- Tę samą ikonę mają dziś „Zbierz” i „Obchód”, „Zasil” i „Dołóż do pieca” (`logging`, ścinanie drzewa), „Ucisk” i „Opatrz”, a latarenka dzieli ją z czynnością „Rozpal latarenką — ognisko”.
- Ikony wybrane do rzeczy planowanych też się powtarzają: tusza wilka z żywym wilkiem (`lorc/wolf-head`), jedna z odłożonych rzeczy z „Ugotuj” (`delapouite/camp-cooking-pot`).
- Ikona jest dziś rysowana jako maska w kolorze tekstu obok, więc przygasza się razem z nim. Kolorowa ikona wymaga drugiego sposobu rysowania.
- Arkusz porównania: `.runs\project-refinement\ikony\arkusz-ikon.png`; te same ikony w skrzynce i przy czynnościach: `ikony-w-uzyciu.png` obok. Rysunki próbne są w `drawn.py`, a oba obrazki składa `sheet.py`.
- Zadanie o walce z zapowiedzią (sesja loop2-opis-walki, 2026-12-29) dodaje trzy znaki: zwykły cios, mocny cios i osłona. Ten sam znak ma stać nad głową zwierzęcia i przy warunku „Przeciwnik szykuje…”, więc w teście powtórek liczy się jako jedno znaczenie. Warunki nie mają dziś ikon. Po wyborze stylu dać znać tamtej sesji, a wybrane znaki wpisać do spisu.
- Wspólne z zadaniem o walce: siatka 16 × 16, światło z lewej góry, jedna paleta. Gdy walka wejdzie pierwsza, to ona wpisuje do D-43 i D-27 wyjątek dla swoich trzech znaków, a to zadanie go wchłania.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

- D-27 — zmienia ją pytanie 1: źródłem ikon stają się własne rysunki w pikselach — „The game's icons are SVG files, from game-icons.net or the product's own drawings that a human chose, kept in `assets/icons/`”.
- D-40 — opisuje znaczenia kolorów neutralnych, np. „The background `page` means that here is the game”. Dochodzi zdanie o kolorach pól czynności.
- D-43 — zmienia ją pytanie 1: kolorowa ikona ma własne kolory — ikona „is drawn as a mask and takes its colour from the text beside it”.
- D-291 — „Each action has one icon, which stands for it in a program rule's row, in its cell of the pick, over the mage's head, in the rows „Teraz” and „Potem” under the scene and on the screen Wiedza”. Obowiązuje; pole rodzaju stoi we wszystkich tych miejscach.
- D-446 — zmienia ją pytanie 1: „The icon of an archetype is an icon of game-icons.net (D-27) […] drawn as a mask in the colour of that name”.
- D-512 — zmienia ją pytanie 1: „The icons of the drawing of the game map […] stand in `text-strong`”.
- D-322 — zmienia ją pytanie 1: „the icon on the plaque stands in `text-strong`”.
- D-416 — zmienia ją pytanie 1: na ekranie Wiedza wilk stoi „with the icon `wolf-head` from game-icons.net”.
- D-320 — „Over the mage's head stands a badge on a solid `panel` background […] holding the icon of the current action”. Obowiązuje; pole rodzaju leży na plakietce.
- D-70 — „one icon for a burning campfire and one for an extinguished one”. Obowiązuje; są na to rysunki 89 i 90.
- D-325 — przyciemnione kółko mapy jest „darkened only so far that its frame and its icon keep a contrast ratio of at least 4.5:1 against the background of the circle”. Główny kolor wilka ma na `panel` 6,0:1, lisa 6,6:1, a niedźwiedzia 1,7:1. Próg zostaje; spełnia go obrys: 8,5:1, a po przygaszeniu 5,8:1 (pytanie 15).
- D-601 — „Until the human chooses, the variants of a drawing stand in `assets/sprite-variants/`”. Nie stosuje się: rysunki czekają w notatkach (pytanie 6), a do repozytorium trafiają już wybrane.

## Settlements to record

Candidates: 10 shown, 10 accepted — 2026-12-29

Wiersze przyjął doradca dnia za Mariusza, niepotwierdzone przez Mariusza; wiersz 9 powtarza wybór Mariusza z pytania 15.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Ikony rzeczy, stworzeń, archetypów, budowli i czynności są własnymi kolorowymi rysunkami w pikselach na siatce 16 × 16. | sentence of D-27 | pytanie 1 | czy nową ikonę dalej brać z game-icons.net |
| 2 | Kolorowa ikona ma własne kolory i nie bierze koloru tekstu obok. | sentence of D-43 | pytanie 1 | czy dalej rysować ją jako maskę |
| 3 | Ikona czynności stoi na polu w kolorze jej rodzaju wszędzie, gdzie gra ją pokazuje; ikona rzeczy pola nie ma. | sentence of D-291 | pytanie 8 | czy pole dać tylko w wyborze czynności |
| 4 | Pięć kolorów pól znaczy rodzaj czynności, a szare pole czynność niedostępną. | sentence of D-40 | tabela w To do 1; pytanie 7 | czy użyć pól do innych znaczeń |
| 5 | Przy niedostępnej czynności szarzeje rysunek i pole. | sentence of D-291 | pytanie 7 | czy użyć przezroczystości |
| 6 | Rodzaj rzeczy ma stały znak: suszone wisi na sznurku, tusza na drążku, futro leży rozłożone. | skill or instruction file: loop2-scene-art | pytania 3 i 10 | jak narysować następną suszoną rzecz |
| 7 | Czynność, którą robi się z różnymi rzeczami, nie pokazuje jednej konkretnej. | skill or instruction file: loop2-scene-art | pytanie 11 | czy narysować owoc przy nowej czynności |
| 8 | Jeden obrazek ma jedno znaczenie, a powtórka stoi na liście z powodem. | decision | pytanie 5 | czy wolno użyć tej samej ikony drugi raz |
| 9 | Zwierzę w kółku mapy ma obrys w kolorze ramki, a próg 4,5:1 spełnia ten obrys. | sentence of D-325 | pytanie 15 | czy przemalować niedźwiedzia |
| 10 | Obrazki rzeczy planowanych stoją na liście rezerwacji, a ikonę nowej rzeczy rysuje zadanie, które ją dodaje. | skill or instruction file: loop2-scene-art | pytanie 4 | czy rysować ikony na zapas |

## Out of scope

- Co ma w przyszłości stać w kółku mapy zamiast zwierzęcia: trafia na listę pomysłów (doradca dnia, 2026-12-29).
- Ikony dalszych potraw: rysuje je zadanie, które dodaje potrawę.
- Kilka rzeczy (nazwy pominięte w tej kopii): odłożone na listę pomysłów (doradca dnia, 2026-12-29). Nie dostają rysunków ani rezerwacji, a ich nazwy nie trafiają do publicznego repozytorium.
- Ikony warunków i umiejętności, poza trzema znakami walki, które dodaje zadanie o walce.

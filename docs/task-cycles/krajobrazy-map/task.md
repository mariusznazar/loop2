---
title: "Krajobrazy map — dwanaście rodzajów miejsc, a każda mapa z własnym układem, porą dnia i pogodą"
status: draft
created: 2026-12-23
updated: 2026-12-23
tags: [zadanie]
related: ["a note of the author", "a note of the author", "a note of the author"]
---

# Krajobrazy map — dwanaście rodzajów miejsc, a każda mapa z własnym układem, porą dnia i pogodą

Status: ready for cycle
Project relation: plan item: plan_projektu_5_loop2.md — krajobrazy-map
Defect introduced by: none

## Description

### Need

- Cel zadania w planie (wiersz 3): „Każda mapa pokazuje w scenie krajobraz swojego rodzaju miejsca, jednego z dwunastu, w układzie, który ma tylko ona, oraz w porze dnia i pogodzie, których razem nie ma żadna inna mapa tego samego rodzaju miejsca, a passa lekko ociepla to światło; las zostaje przy drzewach dzisiejszej paczki, ustawionych w perspektywie, dopóki Mariusz nie wybierze jednego z trzech naszych wariantów, które to zadanie rysuje.”
- Dziś gra ma 29 map, a tło sceny jedno: ten sam zaśnieżony las, także na Pustkowiu, na Zboczu i w Martwej strefie, gdzie jest 37 °C.
- Gracz nie widzi więc w scenie, gdzie jest jego postać. Zadanie niesie część celu projektu: „każde miejsce własny krajobraz”.

### To do

1. Dane gry podają dla każdej mapy rodzaj miejsca, jeden z dwunastu: skraj lasu, las, głębszy las, wataha, wyręb, matecznik, jar, Pustkowie, legowisko, Martwa strefa, Zbocze, grań. Podają też jej układ krajobrazu, jedną porę dnia i jedną pogodę. Wartości map stoją w tabelach pod pytaniami 1 i 2.
2. Trudniejsza odmiana mapy, na przykład „Las — głębiej II”, bierze rodzaj miejsca od mapy, która ją otwiera, a układ, porę dnia i pogodę ma własne, zapisane w swoim wierszu danych. Wiersz odmiany nie może podać innego rodzaju miejsca, a wiersz, w którym brakuje układu, pory albo pogody, nie przechodzi sprawdzenia: brakująca wartość nie może po cichu przyjść z mapy otwierającej.
3. Scena rysuje w tle krajobraz rodzaju miejsca mapy, zamiast lasu na każdej mapie. Co widać w każdym z dwunastu i na jakim podłożu, mówi tabela pod pytaniem 2. Jedenaście krajobrazów to nowe, własne rysunki gry, w duchu obrazków paczki Pixel Crawler i nieprzerysowane z żadnej paczki. Dwunasty, las, zostaje taki, jaki zostawiło go zadanie 1: drzewa dzisiejszej paczki ustawione w perspektywie.
4. Nowe krajobrazy są zbudowane tak jak las z zadania 1: rzeczy stoją osobno, bliżej i dalej, a dalsze są mniejsze. O ile mniejsze, mówi im to samo jedno miejsce w kodzie, które wprowadziło zadanie 1 (`FAR_SCALE` w `src/browser/view/scene-depth.ts`), więc powrót do równej skali nie wymaga przepisywania żadnego krajobrazu. Przy równej skali każdy krajobraz dalej jest cały: nic nie znika, nie wychodzi z kadru bardziej, niż każe tabela pod pytaniem 2 (pnie ucięte górną krawędzią, ściany jaru po bokach), i nie zasłania postaci ani rekwizytów. Nieruchome obrazy z punktu 15 są plikami, więc przy takiej zmianie powstają od nowa. Cienie, poświatę jasnych miejsc i rozmycie góry obrazu krajobrazy mają takie jak las. Mgła gęstnieje z odległością jak w lesie, a to, co tabela pod pytaniem 2 każe widać daleko, pozostaje widoczne; jak to osiągnąć, dobiera wykonawca.
5. Mapy tego samego rodzaju pokazują te same elementy krajobrazu inaczej rozstawione. Układ jest stały: ta sama mapa wygląda tak samo w każdym przejściu, po „Restart” i po wczytaniu gry.
6. Układ żadnej mapy nie zasłania miejsc, w których scena stawia postać, ognisko, rekwizyty zasobów, zwierzę, spotkaną postać, plakietki odkrycia i drobinki światła po rozwiązaniu mapy. Każda mapa ma w swoim układzie element krajobrazu, z którego wychodzą plakietki odkrycia: jeden z lewej i jeden z prawej strony polany, bo plakietki wychodzą z dwóch miejsc. Nic w krajobrazie nie wygląda jak rekwizyt zasobu do zebrania: kłody wyrębu nie mylą się z patykami, a skały Zbocza z kamieniem.
7. Światło sceny daje pora dnia mapy, a jej pogodę widać w scenie. Śnieg, zawieja, mgła, pył i drżące powietrze ruszają się w stałym rytmie, który nie zależy od tempa gry. „Pogodnie” niczego do sceny nie dokłada, a „pochmurno” tłumi i rozprasza światło pory dnia, więc ta sama pora wygląda przy nim inaczej niż przy „pogodnie”; w obu nic się nie rusza. Pora i pogoda stoją bez zmian przez całe przejście i niczego nie zmieniają w zasadach gry. Ruch pogody niczego nie losuje inaczej przy każdym otwarciu sceny, więc ta sama chwila daje ten sam obraz, a biegnie według czasu, nie według liczby narysowanych klatek.
8. Dane mapy mówią tylko słowem, jaka jest pora dnia i pogoda. Kolory i siłę światła każdej pory i każdej pogody trzyma `src/browser/tokens.css`, a dobiera je wykonawca.
9. Passa lekko ociepla światło mapy, równo aż do passy, o którą prosi warunek mapy. Utrata passy cofa ocieplenie w 2 s, a w pauzie gracza i przy odkryciu cofanie czeka, aż scena ruszy. Przy śmierci, rozwiązaniu, na początku przejścia, po „Restart” i po wczytaniu światło od razu stoi tam, gdzie powinno. Ocieplenie pełnej passy widać przy każdej porze dnia, także nocą. Mapa, której warunek nie prosi o passę, ma aż do rozwiązania samo światło swojej pory; dziś takiej nie ma. Znika dzisiejszy odcień, który prowadzi od szarej zieleni do złota. Poświata Otuliny zachowuje swój kolor i krycie, a światło mapy pada na nią tak jak na wszystko, co scena rysuje (D-315). Razem z odcieniem znika miara z zadania 1, według której jasność śniegu przy trzech passach różni się najwyżej o 2,4%: jasność daje odtąd pora dnia i pogoda, a ocieplenie i złoto nie zmieniają jej tak, żeby jedna pora wyglądała jak inna.
10. Pełne ciepłe złoto widać tylko po rozwiązaniu mapy. Zachód i popołudnie są od niego wyraźnie słabsze, także przy pełnej passie. Złoto barwi światło mapy, a nie zastępuje go: rozwiązana mapa z nocą jest złota i dalej ciemna, a pogoda stoi na niej nieruchomo.
11. Żadna pora ani pogoda nie szarzy sceny tak jak pauza i nie kładzie na nią błękitu tak jak śmierć z zimna. Noc ma światło księżyca w innym odcieniu niż ta chłodna warstwa, a samej warstwy zadanie nie zmienia: jej kolor zmienia tylko Mariusz.
12. Nocą postać i jej ruch są czytelne na telefonie. Dotyczy to „Las — wataha III”, „Pustkowie — legowisko II”, „Zbocze — grań III” i każdej innej mapy z nocą, która w chwili scalenia stoi w danych gry.
13. Pogoda nie błyska. W pauzie stoi razem ze sceną, przy odkryciu, śmierci i rozwiązaniu też stoi, bo rusza się wtedy tylko efekt tej chwili, a przy systemowym ustawieniu ograniczonego ruchu jest nieruchomym obrazem. Gdy scena stoi albo jej nie widać, pogoda nie każe rysować kolejnych klatek. Jedną klatkę scena rysuje, gdy zmieni się to, co ma być widać, tak jak w zadaniu 1.
14. Szron na brzegach kadru, plakietka nad głową, plakietki odkrycia, ikona lecąca do postaci po zebraniu, na swojej plakietce, i drobinki światła po rozwiązaniu mapy mają własne kolory przy każdym świetle, a pogoda leży pod nimi. Obrys albo wypełnienie szronu odróżnia się od podłoża co najmniej 3:1 na każdym krajobrazie, na którym szron może się pojawić, w świetle i pogodzie jego map: bez passy, przy pełnej passie i po rozwiązaniu, w najmniej korzystnym miejscu, na którym leży krawędź szronu, z cieniem, mgłą i światłem ogniska włącznie. Zmierzone kolory podłoża trzyma `tests/view/scene-frost-contrast.test.mjs`. Podłożem jest to, co podaje kolumna „Podłoże” w tabeli pod pytaniem 2, a nad horyzontem niebo, także przy bocznych krawędziach kadru. Pnie i ściany, które stoją przy krawędzi kadru, też są podłożem. Szron zaczyna się od dwóch pikseli, obrysu razem z wypełnieniem, na każdej mapie, więc na jasnym i na ciemnym podłożu jeden z tych kolorów się odróżnia (pytanie 13). Kurz i drobinki odróżniają się od podłoża na każdym krajobrazie. Gdy dzisiejszy kolor na ciemnej albo rdzawej ziemi ginie, wykonawca go poprawia.
15. Tam, gdzie zadanie 1 postawiło w miejscu sceny nieruchomy obraz lasu — gdy przeglądarka nie umie narysować sceny i zanim obrazki się wczytają — stoi nieruchomy obraz krajobrazu rodzaju miejsca mapy, jeden plik na rodzaj. Obraz nie ma wrysowanej pory dnia ani pogody, bo światło nie stoi w żadnym pliku (D-315): każde miejsce jest na nim w pełnym świetle dnia, bez cieni, mgły, poświaty i rozmycia, a także bez rekwizytów i ogniska. Jeden plik służy obu rozmiarom sceny, a na obrazie nic nie leży, tak jak w zadaniu 1. Pokazuje układ pierwszej mapy tego rodzaju w kolejności danych gry, więc na niej nic się nie przesuwa, gdy scena go zastępuje. Gdy rysunki krajobrazu się nie wczytają, gra raz ponawia pobranie, jeszcze bez zdania, a potem zostawia ten obraz ze zdaniem i próbuje znowu przy następnym wejściu na ekran wyprawy, tak jak w zadaniu 1. Gdy rysunki są już wczytane, po powrocie na ekran wyprawy od razu stoi scena, a obraz nie miga. Zdanie pod obrazem i to, że scena sama wraca, zostają takie, jakie wprowadziło zadanie 1 (D-551, D-552). Wszystkie dwanaście obrazów przychodzi razem z kodem gry, tak jak dziś obraz lasu, więc miejsce sceny nigdy nie jest puste. Tylko na mapach, które nie są pierwszą mapą swojego rodzaju, drzewa i skały mogą zmienić miejsce, gdy scena zastępuje obraz (pytanie 12).
16. Mapa bez rodzaju miejsca, układu, pory dnia albo pogody nie przechodzi testów, tak samo mapa, która ma tę samą porę razem z tą samą pogodą co inna mapa jej rodzaju, i mapa, która ma taki sam układ jak inna mapa jej rodzaju. Braki sprawdza się w wierszach danych, zanim gra złoży z nich mapy, bo złożona odmiana ma już wartości odziedziczone. Mapy dodane tylko w pamięci przez przyrząd balansu tych danych nie potrzebują i dalej się mierzą.
17. Każda mapa, która w chwili scalenia stoi w danych gry, ma swój krajobraz, porę i pogodę, także mapa dodana w tym czasie przez projekt 3. Kto scala jako drugi, dokłada brakujące dane; dla ośmiu map projektu 3 stoją one pod pytaniem 1.
18. Powstają trzy własne warianty lasu, w tym samym stylu co pozostałe krajobrazy. Wariant to komplet własnych drzew w miejsce wszystkich sześciu obrazków drzew, które bierze las (`SCENE_TREE_PICTURES` w `src/browser/sim/data/scene-landscape.ts`), razem z małym ośnieżonym drzewkiem, ustawionych tak jak drzewa z paczki.
    - Warianty stoją w miejscu na warianty rysunków, które zakłada zadanie 2. Gdy zadanie 2 nie jest jeszcze scalone, to zadanie zakłada takie miejsce, jakie opisuje dokument zadania 2: poza `assets/sprites/` i poza wszystkim, co pisze `npm run build`.
    - Żeby narysować inny las niż ten z danych gry, zadanie korzysta ze zmiany w kodzie rysującym, którą robi zadanie 2, jeśli zadanie 2 jest już scalone. Jeśli nie jest, zmiany obu zadań w tym kodzie godzi ten, kto scala jako drugi.
    - Mariusz ogląda warianty w ruchu obok obecnego lasu: na stronie przeglądu, a gdy jej jeszcze nie ma, na nagraniu w prośbie o scalenie.
    - Scalenie nie czeka na wybór. Gra pokazuje dalej obecny las, a wybrany wariant wprowadza zadanie 10.
19. Jeśli to zadanie scala się po zadaniu 2, strona przeglądu rysunków pokazuje wszystkie krajobrazy, a mapa wybrana na górze strony daje rysunkom swój krajobraz, światło i pogodę. Krajobrazy map podaje wtedy kodowi rysującemu tą samą drogą, którą zadanie 2 wprowadziło dla innego lasu.
20. Opis obrazków w `README.md`, `guidelines/styleguide-browser-view.md` i skill `loop2-scene-art`, w obu kopiach (`.claude/skills/` i `.agents/skills/`), mówią o krajobrazach, o świetle i pogodzie mapy oraz o tym, że kolory pogody i krajobrazy dobiera i ocenia wykonawca. Test przypisania obrazków do paczek zna też własne rysunki gry.
21. Do fundamentu wchodzą wpisy i części wpisów, które podaje *Decisions in play*, każda oznaczona tam tym, co z niej wpisuje to zadanie.

### Acceptance criteria

- Prośba o scalenie pokazuje na jednym zestawieniu zrzuty wszystkich map, w układzie komputera i przy obszarze strony 360 px. Na każdym widać postać, zwierzę i rekwizyty.
- Dla każdej mapy z nocą agent ogląda postać stojącą i w ruchu na zrzucie w szerokości telefonu i pisze w prośbie, czy są czytelne. Źródło: „Nocą postać i jej ruch mają być czytelne na telefonie; sprawdza to agent na zrzucie w szerokości telefonu.” (doradca dnia za Mariusza, 2026-12-23).
- Zrzuty pokazują scenę narysowaną przez kartę graficzną, a prośba podaje dowód, że na jej miejscu nie stoi nieruchomy obraz zastępczy. Dowodem jest, jak w zadaniu 1, nazwa karty, którą podaje płótno gry; nazwa rysowania programowego nim nie jest. Bez karty graficznej w przeglądarce wykonawca wraca z tym i nie scala.
- Prośba pokazuje też po jednym zrzucie każdego z dwunastu rodzajów miejsc przy równej skali dalszych rzeczy.
- Wyniki przyrządu balansu dla tych samych map, programów i ziaren są takie same przed zmianą i po niej.
- Wejście na mapę pobiera rysunki jej krajobrazu, a nie wszystkich dwunastu. Nie dotyczy to nieruchomych obrazów, które są w kodzie gry.
- Prośba o scalenie podaje zmierzony, a nie szacowany przyrost tego, co gracz pobiera przy otwarciu gry: rozmiar `main.js` przed zmianą i po niej, bez kompresji i po kompresji.
- Prośba o scalenie pokazuje pierwszy szron na brzegach kadru, na jednej jasnej i jednej ciemnej mapie, przed zmianą i po niej: gruby na jeden piksel, sam obrys, i gruby na dwa, obrys z wypełnieniem.
- Po scaleniu gra jest grywalna na każdej mapie: żadna nie ma pustej sceny, a każda czynność dalej ma obraz, który miała przed zmianą.

### Questions to settle

Odpowiedzi z 2026-12-23 dał doradca dnia za Mariusza. Mariusz sam potwierdził trzy: tabelę dwunastu miejsc (pytanie 2), rysowanie miejsc jak w próbie (pytanie 5) i to, że kolory światła, pogody i efektów ocenia wykonawca (pytanie 7). Pozostałe to decyzje doradcy, nie słowa Mariusza: Mariusz ich nie potwierdził i może każdą zmienić. Dotyczy to też tabeli pór dnia i pogód (pytanie 1).

- 1. Jaką porę dnia i jaką pogodę ma każda mapa?
  - Answer: tak jak w tabelach niżej, z nocą. Nocą postać i jej ruch mają być czytelne na telefonie, a sprawdza to agent na zrzucie w szerokości telefonu.
  - Not chosen:
    - ta sama tabela bez nocy — znika najmocniejszy kontrast między mapami i widok ogniska w ciemności
    - własne poprawki w wierszach — czas na przejrzenie tabeli
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „3 a. Nocą postać i jej ruch mają być czytelne na telefonie; sprawdza to agent na zrzucie w szerokości telefonu.” (3 a to pierwsza droga tego pytania). Tego samego dnia przyjął też, że czytelność nocą i padający śnieg tylko do 7 °C obowiązują mapy dodane później, także z projektu 3: „4 a” (drugi zestaw pytań)

  Mapy, które są w grze (main 80866e7c):

  | Mapa | Pora dnia | Pogoda |
  |---|---|---|
  | Skraj lasu | ranek | pogodnie |
  | Las | południe | pogodnie |
  | Las — głębiej | popołudnie | pogodnie |
  | Las — głębiej II | ranek | mgła |
  | Las — głębiej III | zachód | prószy śnieg |
  | Las — głębiej IV | zmierzch | gęsty śnieg |
  | Las — wataha | zmierzch | pogodnie |
  | Las — wataha II | zachód | mgła |
  | Las — wataha III | noc | pogodnie |
  | Las — wyręb | południe | prószy śnieg |
  | Las — wyręb II | ranek | zawieja |
  | Las — matecznik | świt | mgła |
  | Las — jar | południe | mgła |
  | Las — jar II | popołudnie | prószy śnieg |
  | Las — jar III | zmierzch | mgła |
  | Pustkowie | południe | pochmurno |
  | Pustkowie II | zachód | pogodnie |
  | Pustkowie III | świt | pył na wietrze |
  | Pustkowie — legowisko | popołudnie | pył na wietrze |
  | Pustkowie — legowisko II | noc | pył na wietrze |
  | Martwa strefa | południe | drżące gorące powietrze |
  | Martwa strefa II | zachód | drżące gorące powietrze |
  | Martwa strefa III | zmierzch | pył na wietrze |
  | Zbocze | ranek | prószy śnieg |
  | Zbocze II | popołudnie | pochmurno |
  | Zbocze III | południe | gęsty śnieg |
  | Zbocze — grań | świt | pogodnie |
  | Zbocze — grań II | południe | zawieja |
  | Zbocze — grań III | noc | zawieja |

  Osiem map zadania 9 projektu 3, których w grze jeszcze nie ma:

  | Mapa z projektu 3 | Rodzaj miejsca | Pora dnia | Pogoda |
  |---|---|---|---|
  | Las — polana | skraj lasu | świt | pochmurno |
  | Las — polana II | skraj lasu | popołudnie | mgła |
  | Zbocze — rumowisko | Zbocze | zachód | pochmurno |
  | Zbocze — rumowisko II | Zbocze | zmierzch | prószy śnieg |
  | Zbocze — przełęcz | grań | ranek | gęsty śnieg |
  | Zbocze — przełęcz II | grań | zachód | zawieja |
  | Las — wilczy trop | wataha | świt | prószy śnieg |
  | Las — wilczy trop II | wataha | noc | mgła |

- 2. Jak wygląda każdy z dwunastu rodzajów miejsc i gdzie leży śnieg?
  - Answer: tak jak w tabeli niżej: śnieg w lesie i na Zboczu, sucha ziemia na Pustkowiu, ani śniegu, ani szronu w Martwej strefie.
  - Not chosen:
    - śnieg wszędzie poza Martwą strefą — Pustkowie w scenie nie zgadza się z obrazkiem tej krainy na ekranie Mapy, który stoi na suchej, rdzawej ziemi, i słabiej różni się od Zbocza
    - własne poprawki w wierszach — czas na przejrzenie tabeli
  - Source: doradca dnia za Mariusza, 2026-12-23: „4 a.” (4 a to pierwsza droga tego pytania). Potwierdził Mariusz, 2026-12-23, około 09:36: „może być tak jak w tabeli”. O temperaturach, przy których leży śnieg, dodał „ale to na kiedy indziej”: to osobne zadanie poza projektem 5

  | Rodzaj miejsca | Mapy | Co widać | Podłoże |
  |---|---|---|---|
  | Skraj lasu | Skraj lasu | rzadkie młode drzewa po jednej stronie, po drugiej otwarta łąka i niska linia lasu daleko | śnieg w łatach, spod niego sucha trawa |
  | Las | Las | las, który zostawi zadanie 1: drzewa dzisiejszej paczki ustawione w głąb | śnieg |
  | Głębszy las | Las — głębiej, II, III, IV | grube pnie ucięte górną krawędzią kadru, za nimi ciemna ściana świerków | śnieg |
  | Wataha | Las — wataha, II, III | wydeptana polana, wielki głaz, kości i ślady łap | śnieg zadeptany |
  | Wyręb | Las — wyręb, II | pniaki, leżące kłody i stos drewna, prześwit, ściana lasu daleko | śnieg z trocinami |
  | Matecznik | Las — matecznik | powalone drzewa, wielkie wykroty z korzeniami, ciemna jama pod jednym z nich | śnieg i ciemna ściółka |
  | Jar | Las — jar, II, III | strome ściany po obu stronach, zwisające korzenie, wąski pas nieba, zamarznięty strumień | śnieg na dnie, ściany z gołej ziemi |
  | Pustkowie | Pustkowie, II, III | pusty, płaski horyzont, pojedyncze suche drzewa | sucha rdzawa ziemia ze szronem, bez śniegu |
  | Legowisko | Pustkowie — legowisko, II | skalny występ z ciemnym wejściem do jaskini, kości | sucha rdzawa ziemia ze szronem |
  | Martwa strefa | Martwa strefa, II, III | zwęglone pnie, szczeliny w ziemi | spękana popielata ziemia, ani śladu śniegu i szronu |
  | Zbocze | Zbocze, II, III | stok wznoszący się w tle, skały i karłowate sosny | śnieg z wystającą skałą |
  | Grań | Zbocze — grań, II, III | wąski grzbiet, za nim przepaść i dalekie szczyty, żadnych drzew | goła skała, lód i nawiany śnieg |

- 3. Czy dwie mapy mogą mieć tę samą porę razem z tą samą pogodą?
  - Answer: mogą, ale tylko mapy różnych rodzajów miejsca. Dwa jary muszą się różnić, a jar i Zbocze nie muszą; pilnuje tego test.
  - Not chosen:
    - nie może żadna mapa — par jest 56, a część nie pasuje do miejsca; mapa dodana samymi danymi nie przejdzie testów, dopóki ktoś nie znajdzie jej wolnej pary, a gdy pary będą się kończyć, dopóki ktoś nie narysuje nowej pogody
    - może każda, bez testu światła — dwie odmiany jednego miejsca mogą dostać to samo światło i różnić się tylko rozstawieniem drzew
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „D5 b”
- 4. Czy to zadanie rysuje własne warianty lasu, z których Mariusz wybierze następcę obecnego?
  - Answer: tak, trzy, w tym samym stylu co pozostałe krajobrazy; scalenie na wybór nie czeka.
  - Not chosen:
    - warianty lasu w osobnym zadaniu — jeszcze jeden cykl i przez ten czas dwa style obok siebie
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „5 a. Trzy wersje lasu nie wstrzymują scalenia jedenastu krajobrazów.”
- 5. Jak scena rysuje miejsca na mapach? (pytanie wspólne z zadaniem 1)
  - Answer: w perspektywie próby three.js: rzeczy stoją osobno, a dalsze są mniejsze.
  - Not chosen:
    - płaskie obrazki jak dziś — dalsze drzewa nie są mniejsze, nie ma mgły, która gęstnieje z odległością, a drzewa nie rzucają cieni
    - rzeczy ustawione osobno, wszystkie w jednej skali — piksele są równe, ale głębia jest słabsza niż w próbie
  - Source: doradca dnia za Mariusza, 2026-12-23: „1 c. Wzorem w zatwierdzonej definicji jest próba, w którą grał.” Potwierdził Mariusz, 2026-12-23, około 09:33: „1. a” (skrócone pytanie, w którym a to rysowanie jak w próbie). Tylko doradca, jeszcze niepotwierdzone przez Mariusza, o jednym miejscu w kodzie: „niech ustawienie dalszych rzeczy jako mniejszych i równych stoi w zadaniu 1 w jednym miejscu kodu, żeby powrót do równej skali nie wymagał przepisywania sceny.”
- 6. Skąd scena bierze kolory światła i pogody, skoro kod widoku nie może ich zawierać? (pytanie wspólne z zadaniem 1)
  - Answer: z pliku tokenów `src/browser/tokens.css`. Dane mapy mówią tylko słowem, jaka jest pora dnia i pogoda.
  - Not chosen:
    - kolory w danych gry, przy mapie — kolory gry stoją w dwóch miejscach, a test drugiego nie pilnuje
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „D1 a”. Że kolory nie mogą stać w kodzie widoku, mówi definicja (*Touched parts and decisions*): „`browser-view-token-values` — kolory światła i pogody nie mogą stać w kodzie widoku poza plikiem tokenów”; doradca: „Cytat przy D1 […] przyjęte”.
- 7. Kto wybiera kolory światła i pogody oraz nowe kolory kurzu, drobinek i szronu? (pytanie wspólne z zadaniem 1)
  - Answer: wykonawca, a zrzuty i liczby stoją w prośbie o scalenie; scalenie na Mariusza nie czeka. Szron dalej odróżnia się od podłoża co najmniej 3:1.
  - Not chosen:
    - wybiera i ocenia Mariusz przed scaleniem — zadania 1 i 3 czekają na jego przegląd, w zadaniu 3 do piętnastu pozycji i kolorów efektów
  - Source: doradca dnia za Mariusza, 2026-12-23: „2 a.” Potwierdził Mariusz, 2026-12-23, około 09:33: „2. a”, dla kolorów światła, pogody i efektów; co mu się nie spodoba w grze, poprawia się potem. Że wykonawca dobiera też kolory szronu, Mariusz nie potwierdził
- 8. Co ze sceny sprawdzają testy i jak agent dostaje dwa razy ten sam obraz tej samej chwili? (pytanie wspólne z zadaniem 1)
  - Answer: testy sprawdzają to, co scena ma pokazać, a wygląd ogląda agent w prawdziwej przeglądarce, na scenie narysowanej przez kartę graficzną. Ten sam obraz dostaje, zatrzymując zegar przeglądarki narzędziem, którym ją prowadzi. Gdy to nie zadziała, wykonawca wraca z pytaniem i nie dodaje przełącznika w grze.
  - Not chosen:
    - ukryty przełącznik zegara w samej grze — kod do sprawdzania trafia do graczy
    - testy porównujące przed każdym scaleniem zrzuty sceny z zapisanymi wzorami — wolniejsze testy, wzory do odnowienia po każdej zmianie rysunku i fałszywe alarmy, bo różne komputery rysują trochę inaczej
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „D2 a”, „D2: gdy zatrzymanie zegara nie zadziała, wykonawca wraca z pytaniem, zamiast dodawać przełącznik w grze.”
- 9. Co czyta gracz, gdy przeglądarka nie rysuje sceny, i co się dzieje, gdy znów może rysować? (pytania wspólne z zadaniem 1)
  - Answer: „Nie da się teraz pokazać animacji, ale gra działa dalej.” Gdy przeglądarka znów może rysować, scena wraca sama i pokazuje bieżącą chwilę.
  - Not chosen:
    - „To urządzenie nie pokazuje animacji. Wyprawa trwa dalej.” — na pauzie i po śmierci drugie zdanie jest nieprawdą, a przy chwilowej utracie rysowania nieprawdą jest pierwsze
    - „To urządzenie nie pokazuje animacji.” — gracz może pomyśleć, że wyprawa stoi, a przy chwilowej utracie rysowania to nieprawda
    - nieruchomy obraz do ponownego otwarcia gry — gracz traci animację i nie wie, że wystarczy odświeżyć
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „D3 c, D4 a”
- 10. Gdzie Mariusz ogląda warianty i co dzieje się z niewybranymi? (pytania wspólne z zadaniem 2)
  - Answer: na stronie przeglądu na komputerze; jej kopię na labie, do obejrzenia na telefonie, wrzuca się dopiero, gdy Mariusz o nią poprosi albo się na nią zgodzi. Niewybrane warianty znikają z repozytorium w zmianie, która wprowadza wybrany; do wyboru wszystkie zostają.
  - Not chosen:
    - strona tylko na komputerze — na telefonie widać rysunek dopiero w grze, po wyborze
    - strona w samej grze, widoczna tylko dla konta Mariusza — szkice trafiają na serwer gry przed wyborem i trzeba pilnować dostępu
    - strona na komputerze, otwierana z telefonu w sieci domowej — działa tylko w domu i gdy polecenie jest uruchomione
    - niewybrane warianty zostają na stronie na stałe — przy każdej zmianie sceny trzeba pilnować, żeby stare szkice dalej się rysowały
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „6 b. Kopię na lab wrzuca się dopiero, gdy Mariusz o nią poprosi albo się na nią zgodzi, nie samo z siebie.”, „D6 a”
- 11. Co widzi gracz, gdy obrazki sceny się nie wczytają, na przykład przez zerwane połączenie? (pytanie wspólne z zadaniem 1, tutaj dla rysunków krajobrazów)
  - Answer: gra raz ponawia pobranie brakujących obrazków. Gdy i to się nie uda, stoi nieruchomy obraz ze zdaniem „Nie da się teraz pokazać animacji, ale gra działa dalej.”, a przy następnym wejściu na ekran wyprawy gra próbuje jeszcze raz.
  - Not chosen:
    - nieruchomy obraz bez zdania, tak jak w czasie wczytywania — gracz nie wie, czy gra działa, i nie widzi różnicy między wolnym a zerwanym połączeniem
    - scena rusza z tym, co się wczytało, a brakującej rzeczy nie widać — postać może schylać się nad niczym albo sama zniknąć, więc trzeba osobno ustalić, bez których obrazków scena nie rusza
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „1 a” z dopiskiem „Do 1: zanim pojawi się zdanie, gra raz ponawia pobranie brakujących obrazków, żeby chwilowa utrata zasięgu nie zabierała animacji na całą wyprawę.”
- 12. Jak nieruchomy obraz miejsca trafia do gracza i czy drzewa mogą zmienić miejsce, gdy scena go zastępuje?
  - Answer: dwanaście obrazów stoi w kodzie gry, jeden na rodzaj miejsca. Miejsce sceny nigdy nie jest puste. Przeskok drzew i skał jest wyjątkiem w D-551 i D-552, tylko dla map, które nie są pierwszą mapą swojego rodzaju; dziś to 17 z 29 map. Prośba o scalenie podaje zmierzony przyrost pobierania.
  - Koszt: główny plik gry (`main.js`) rośnie szacunkowo o 158 kB z 1354 kB, a po kompresji o 119 kB z 395 kB. Gracz pobiera go przy każdym otwarciu gry, bo serwer zakazuje przeglądarce przechowywać pliki gry (`Cache-Control: no-store`).
  - Not chosen:
    - obraz pobierany przy wejściu na mapę, jeden na rodzaj — przy słabym połączeniu miejsce sceny jest puste właśnie wtedy, gdy obraz jest potrzebny, a przeskok i tak zostaje, z tym samym wyjątkiem w D-551 i D-552
    - przeglądarka składa obraz z układu mapy i małych rysunków wpisanych w kod gry — nic nie przeskakuje, ale rysunki wszystkich miejsc są w kodzie gry, dochodzi drugi sposób rysowania krajobrazu, wbrew sensowi zdania „The game keeps no second, simpler scene” (D-551), i trzeba zmienić definicję
    - osobny obraz dla każdej mapy — nic nie przeskakuje, ale w kodzie gry przybywa 28 obrazów, szacunkowo 400 kB, a po kompresji 300 kB, i trzeba zmienić definicję
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „1 a”, „Przy 1: przeskok zapisz jako wyjątek w D-551 i D-552 tylko dla map, które nie są pierwszą mapą swojego rodzaju. Cykl podaje w prośbie o scalenie zmierzony przyrost pobierania, nie szacunek. Zakaz przechowywania plików gry w przeglądarce zostaw poza zadaniem; dopiszę go do zadania o serwerze.”
- 13. Czy pierwszy szron ma być dobrze widoczny także na ciemnym podłożu?
  - Answer: tak. Szron zaczyna się od dwóch pikseli, obrysu razem z wypełnieniem, na każdej mapie. Na ciemnym podłożu widać wtedy przerywaną jasną linię, bo wypełnienie nie leży pod każdym miejscem obrysu. Prośba o scalenie pokazuje pierwszy szron przed zmianą i po niej na jasnej i na ciemnej mapie.
  - Koszt: pierwszy szron jest o piksel grubszy także na jasnych mapach, na których dziś nic się nie psuje.
  - Not chosen:
    - osobne, jasne kolory szronu na ciemne mapy — jasny obrys ginie tam, gdzie podłoże rozjaśnia ognisko, a drugi zestaw kolorów trzeba mierzyć przy każdej nowej mapie
    - zostaje jak jest, sam ciemny obrys na początku — na ciemnych mapach pierwszego szronu prawie nie widać przez jedną do dwóch minut gry bez ubrania, a w ubraniu do około siedmiu, i tak od nowa po każdym ogrzaniu; D-271 dostaje wyjątek
  - Source: doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „2 a”, „Przy 2: grubszy pierwszy szron zmienia wygląd na każdej mapie, więc prośba o scalenie pokazuje go przed zmianą i po niej na jasnej i ciemnej mapie. Powiem o tym Mariuszowi; on go jeszcze nie potwierdził.”

## Context

- Definicja: `definicja_projektu_5_loop2.md`, sha256 a01e8053bc6b, odcisk 381f2098, zatwierdzona 2026-12-23; zmiany względem wersji Mariusza przyjął doradca dnia, a Mariusz potwierdził z nich tylko to, co podaje *Questions to settle*. Zadanie niesie z *In scope* pozycję 3 i część pozycji 5: własne rysunki krajobrazów i warianty lasu.
- Gdy Mariusz odrzuci którąś odpowiedź, zmienia się definicja i dokumenty, a w grze wchodzi poprawka (doradca dnia, 2026-12-23).
- „Las” to jeden z dwunastu rodzajów miejsc i ma dziś jedną mapę, „Las”. Pozostałe mapy krainy Las, na przykład „Las — głębiej”, należą do innych rodzajów i dostają nowe krajobrazy.
- Podział 29 dzisiejszych map na rodzaje: skraj lasu 1, las 1, głębszy las 4, wataha 3, wyręb 2, matecznik 1, jar 3, Pustkowie 3, legowisko 2, Martwa strefa 3, Zbocze 3, grań 3 (`src/browser/sim/data/maps.ts`, 80866e7c).
- „Skraj lasu” i „Las” mają 25 °C, a mimo to leży w nich śnieg: las zostaje zaśnieżony, a skraj ma do niego pasować.
- Zadanie 1 (scena-na-three-js) jest scalone (PR 237, main 80866e7c): scenę rysuje three.js, las stoi w perspektywie, a jego nieruchomy obraz i zdanie pod nim działają. Nazwy plików i stałych niżej pochodzą z tego stanu.
- Kamera sceny (`src/browser/view/stage-camera.ts`, `src/browser/view/scene-depth.ts`), ta sama co w próbie, zostaje. Doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „Kamera zostaje jak w próbie (horyzont w kadrze, wysoki gęsty las), a nie widok z góry.” Co daje krajobrazom:
  - Patrzy prosto przed siebie, bez pochylenia. W kadrze 336 × 152 px horyzont leży na linii 80, a postacie stoją na linii 136. Nad horyzontem jest 80 linii nieba, pod nim 72 linie ziemi.
  - Rzecz jest tym mniejsza, im bliżej horyzontu stoi: na linii 136 drzewo ma dwa razy wymiar swojego obrazka, a na horyzoncie zero. Dalekiej linii lasu, szczytów i wznoszącego się stoku nie da się więc postawić jak drzew; potrzebują w tym samym jednym miejscu kodu własnej reguły wielkości.
  - Cały krajobraz rysuje się przed rekwizytami i postaciami, więc nigdy ich nie zasłania. Pnie, które ucina górna krawędź, i ściany jaru po bokach da się narysować. Przy równej skali pień ucięty górną krawędzią musi mieć obrazek co najmniej tak wysoki, jak linia, na której stoi.
  - Przepaść grani mieści się między końcem skały a horyzontem: skała kończy się za najdalszym rekwizytem (krzak, linia 122), a dalej jest mgła i szczyty.
  - Ziemia to jeden powtarzany kafelek 32 × 32 px. Zamarznięty strumień, szczeliny, ślady łap, łaty śniegu i koniec skały wymagają nowego sposobu rysowania na ziemi, w tej samej perspektywie. Zwisające korzenie nie stoją na ziemi, więc należą do rysunku ściany.
  - Mgła zaczyna się za linią 122, a przy sile z lasu (`--scene-fog-strength`, 0,03) od około linii 96 w górę zakrywa wszystko kolorem nieba (policzone ze wzoru, nie zmierzone). Mgła i niebo mają jeden wspólny kolor, `--scene-sky`.
  - Rozmycie obejmuje to, co leży nad linią 64.
- Scena powstaje dziś raz, z jednym krajobrazem i jednym światłem (`src/browser/view/stage.ts`, `openStage`), a zasięg cieni liczy z drzew lasu (`src/browser/view/stage-light.ts`, `SCENE_FOREST`). Krajobraz, światło i zasięg cieni muszą się odtąd zmieniać razem z mapą.
- Test „every tree lies whole inside the frame with sky above its crown, at both scales” (`tests/view/scene-landscape.test.mjs`) pasuje do lasu, a nie do głębszego lasu ani jaru.
- Zestaw obrazków sceny jest dziś jeden dla wszystkich map i wczytuje się raz (`src/browser/view/scene-pictures.ts`). Kryterium o pobieraniu rysunków jednej mapy to zmienia. Mapa nie zmienia się w trakcie wyprawy, więc żadnego rysunku nie zabraknie w jej środku, ale przy pierwszym wejściu na każdy rodzaj miejsca po otwarciu gry stoi przez chwilę nieruchomy obraz.
- Nieruchomy obraz lasu to `assets/sprites/forest-scene.png` (10 755 bajtów), który `scripts/forest-scene.mjs` składa z danych lasu, a `tests/forest-scene.test.mjs` porównuje z nimi. `src/browser/main.ts` go importuje, więc budowanie wpisuje go w `main.js` jako około 14 kB tekstu. Liczby w pytaniu 12 są policzone z tego jednego pliku, przy założeniu, że pozostałe ważą podobnie; rozmiar po kompresji to szacunek. Prośba o scalenie podaje liczby zmierzone.
- Serwer wysyła pliki gry z nagłówkiem `Cache-Control: no-store` (`src/server/app.ts`), więc przeglądarka pobiera `main.js` od nowa przy każdym otwarciu gry. To zadanie tego nie zmienia.
- Miejsca zmiany w danych, stan z 80866e7c: typy `MapDef` i `RungRow`, funkcja `composeRung` i stała `ROWS` w `src/browser/sim/data/maps.ts`; stałe `SCENE`, `SCENE_TINT` i `SCENE_MOMENTS` w `src/browser/sim/data/scene.ts`; drzewa i śnieg lasu (`SCENE_TREE_PICTURES`, `SCENE_SNOW`, `SCENE_FOREST`, 22 drzewa) w `src/browser/sim/data/scene-landscape.ts`. W `SCENE_MOMENTS` plakietki odkrycia wychodzą z koron dwóch wysokich sosen lasu, w punktach (120, 50) i (265, 50), a drobinki stoją nad odkrytym śniegiem polany, w kolumnach 104–248 i liniach 113–136. Obu miejsc pilnują testy.
- Nieruchomy obraz jest jeden na rodzaj miejsca i stoi w świetle dnia. Skutki, które definicja dopuszcza (drugi z nich D-551 i D-552 dostają jako wyjątek, pytanie 12):
  - Mapa z nocą albo zmierzchem jest przy otwieraniu przez chwilę jasna, a ciemnieje, gdy scena się wczyta; cienie, mgła i pogoda też przychodzą dopiero ze sceną.
  - Na kolejnych mapach tego samego rodzaju drzewa i skały zmieniają wtedy miejsce.
  - W przeglądarce, która sceny nie narysuje, mapa z nocą zostaje w świetle dnia i bez pogody.
- Krajobraz, pora i pogoda stoją w danych mapy, a zapis gry trzyma tylko, która to mapa (`mapId`, `src/browser/sim/saved-game.ts`). Wyprawa zapisana przed scaleniem dostaje je więc po wczytaniu, a kształt zapisu się nie zmienia.
- `composeRung` zaczyna od kopii całej mapy otwierającej (`...opener`), dlatego pole, którego wiersz odmiany nie poda, przychodzi z niej bez żadnego błędu.
- Złoto na świetle mapy: tak samo robi próba, która mnoży ciepły ton przez światło pory (`stage.ts`, `render`, stała `tone`), a dzisiejsza D-316 mówi w *Rationale*: „a tint leaves the brightness as it is, so a time of day can lay its own darkness over the scene later”. Tak działa też dzisiejszy odcień (`src/browser/view/stage-finish.ts`): zmienia kolor gotowego obrazu, a jasność zostawia.
- Poświata Otuliny bierze kolor z własnego tokenu `--scene-otulina-glow` (`src/browser/view/scene-look.ts`), więc usunięcie tokenów `--scene-tint-*` jej nie zmienia. Punkt „Poświata Otuliny to dwa pasma” w `guidelines/styleguide-browser-view.md` podaje już ten token.
- Zmiany zachowania, które wynikły z porównania tego dokumentu ze scalonym zadaniem 1 (pozycje 4, 6, 9, 14, 18 i 19 *To do*), przyjął doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „3 a”.
- Dokument zadania 1 (`scena_na_three_js_loop2.md`) przyjął doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza, a jego zasady stoją już w fundamencie (D-550–D-555). Bez zmian obowiązują tu jego zasady: błąd w kodzie sceny (punkt 11), wczytywanie (13), okno końca, które otwiera się od razu, gdy sceny albo jej obrazków nie ma (14), i to, kiedy scena rysuje klatkę (15).
- Wiersz 2 w *Settlements to record* jest już w części zapisany: D-553 mówi, że kolory i siłę światła trzyma plik tokenów, a dane gry nie podają koloru światła. Cykl dopisuje do niej pogodę i słowa w danych mapy, zamiast zakładać drugi wpis.
- Wszystkie 29 map i osiem map projektu 3 mają passę w warunku rozwiązania.
- Kontrast szronu trzyma `tests/view/scene-frost-contrast.test.mjs`, na śniegu i na niebie: bez passy, w połowie wymaganej passy, przy pełnej, po rozwiązaniu i po śmierci z zimna, także przy pełnym płomieniu ogniska. Test porównuje kolory szronu z kolorami zmierzonymi raz na zrzutach, więc zmiana światła wymaga nowego pomiaru.
- Dzisiejszy obrys szronu (#234756) trzyma 3:1 na podłożu o jasności co najmniej około 0,27, a wypełnienie (#f3fbff) na podłożu o jasności najwyżej około 0,28 (w skali WCAG od 0 do 1, policzone). Razem pokrywają więc każde podłoże, a osobno nie. Trzy dzisiejsze mapy z nocą są zimne: 7, 5 i −28 °C.
- W chwili, w której szron ma dziś jeden piksel, ma po zmianie dwa. Dziś ten jeden piksel trwa około jednej do dwóch minut gry bez ubrania, a w ubraniu do około siedmiu (`insulationCap` w `src/browser/sim/data/balance.ts`), i wraca po każdym ogrzaniu.
- Drobinki po rozwiązaniu mapy mają dziś ciemne kolory (`--scene-speck-bright`, `--scene-speck-faint`), dobrane do jasnego śniegu. Na ciemnym podłożu wykonawca może im dać osobne; progu dla nich nie ma (D-415).
- W Martwej strefie ciało nie stygnie (37 °C na wszystkich trzech mapach), więc szron się tam nie pojawia.
- Przypisania obrazków do paczek pilnuje tabela w `tests/view/icons.test.mjs`, a listę obrazków niesie `README.md` (niezmiennik `sprite-credits`). Obie znają dziś tylko obrazki z paczek.
- Rekwizyty zostają jak dotąd: patyki, krzak i mech stoją na każdej mapie, także na Pustkowiu, które ma same jagody. Rekwizyty tylko tych zasobów, które mapa ma, wprowadza zadanie 7.
- Próba three.js w `the try-out outside the repository` pokazuje światło kilku pór dnia i padający śnieg (`src/browser/view/stage.ts`, stała `LIGHT`; `src/browser/view/stage-particles.ts`, `makeSnowfall`). Katalog dalej istnieje. Jest wzorem do obejrzenia, nie kodem gry, i nie jest zapisana w gicie: wolno ją tylko czytać. Jej noc jest granatowa, więc wprost nie pasuje do punktu 11.
- Definicja ostrzega, że „movements that differ in the data may look alike on a phone in dark weather” (wpis „What draws the scene of a map run?”, dziś D-550), a nagrzewanie telefonu i zużycie baterii przy dłuższej grze nie są sprawdzone.
- Zadanie 2 ruszy pierwsze i samo zmieni kod rysujący tak, żeby przyjmował inny las niż ten z danych gry. Dziś kod bierze las wprost z danych (`src/browser/view/stage-landscape.ts`, `src/browser/view/stage-light.ts`). Doradca dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „Do dokumentu 3 weź pod uwagę, że zadanie 2 ruszy pierwsze i samo zmieni kod rysujący tak, by przyjmował inny las niż ten z danych. Zapisz w nim, że cykl krajobrazów korzysta z tego, jeśli zadanie 2 jest już scalone, a jeśli nie, godzi zmiany ten, kto scala drugi.”
- Pogoda nie zwiększa liczby klatek: scena już dziś rysuje je przez cały czas, gdy biegnie czas gry i widać scenę, a przestaje, gdy czas stoi i nic się nie zmienia (D-555).
- Zadania 4 i 5 mogą iść obok tego zadania: rysują postacie i zwierzęta, w osobnych plikach.
- Zadanie scala się od razu do `main`, a każde scalenie aktualizuje grę na serwerze. Mariusz: „graczy nie ma za dużo, więc lecimy z b”. Krajobrazy trafiają więc do graczy, zanim Mariusz je obejrzy w grze.
- Projekt 3 dokłada mapy równolegle. Mapa spoza ośmiu w tabeli dostaje rodzaj, porę i pogodę od tego, kto scala jako drugi (dziennik planu, 2026-12-23). Mapa miejsca, którego nie ma wśród dwunastu, wymaga zmiany D-314.
- Warianty lasu powstają, zanim Mariusz wybierze styl maga i wilka w zadaniu 4, więc mogą do niego nie pasować.
- Wytyczne do przeczytania: `guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`. Każda dotykana część ma swoje wytyczne.

## Questions carried to cycle

- Plan nie przypisuje temu zadaniu żadnego otwartego pytania definicji.
- Jak zapisać układ krajobrazu w danych: lista rozstawionych elementów czy inny kształt.
- Zadanie 1 zmieniło już części wpisów D-271, D-314, D-315, D-316, D-349 i D-415. Cykl bierze ich brzmienie z `main` i nie cofa tego, co zadanie 1 wpisało.

## Human actions

none

## Decisions in play

Wpis, który urzeczywistnia kilka zadań, wchodzi do fundamentu częściami: każde wpisuje to, co jego kod pierwszy czyni prawdą, i usuwa zdania, które przestają być prawdą (dziennik planu, 2026-12-23). Brzmienia oznaczone „z definicji” pochodzą z *Projected foundation changes*, nagłówek taki sam jak tutaj, odcisk 381f2098; wpis, który definicja ma jeszcze jako „(new)”, a zadanie 1 już założyło, stoi tu pod swoim numerem. Dzisiejsze brzmienia pochodzą z `foundations/decisions.md`, main 80866e7c.

### (new) — What gives the scene its light and its weather?

Z definicji. To zadanie wpisuje całość.

> The light and the weather of the scene come from the map: the game's data give each map one time of day and one weather, which stay the same through the map run and change no rule of the game. Over that light the streak lays a slight warmth that grows evenly to the streak the map's condition asks for, and full warm gold comes only at a completion. A loss of the streak takes the warmth back over 2 s, and in the player's pause and at a discovery the return waits until the scene goes on; at a death, at a completion, at the start of a map run, after „Restart” and after a load the light stands at once where it belongs.
>
> No light and no weather of a map greys the scene as the pause does or lays blue over it as a death of cold does (D-322).

### D-551 — What does the player see where the browser cannot draw the scene?

Z definicji. Zadanie 1 założyło wpis z obrazem lasu, zdaniem i powrotem sceny. To zadanie zmienia w nim tylko obraz: w miejsce „a still picture of the scene's forest” wchodzi krajobraz rodzaju miejsca mapy. Zostają słowa „with nothing laid over it” i drugi akapit, o błędzie w kodzie sceny, choć brzmienie z definicji ich nie ma. W *Verification* przykład *complies* „the still picture showing the same trees in the same places as the scene” zostaje prawdą dla pierwszej mapy każdego rodzaju. Dla pozostałych map wpis dostaje wyjątek: obraz pokazuje układ pierwszej mapy ich rodzaju (pytanie 12).

> Where the browser cannot draw the scene, or stops being able to during a map run, the map run goes on, and in the place of the scene stands a still picture of the landscape of the map's kind of place, one file for each kind, and under it, on a solid background, a sentence that the animation cannot be shown now and that the game still works. Once the browser can draw the scene again, the scene comes back by itself at the current moment of the map run. The game keeps no second, simpler scene.

### D-314 — What does the background of the scene show?

Z definicji. To zadanie wpisuje całość, w miejsce zdania o lesie w śniegu, które zostawiło zadanie 1.

> The background of the scene shows the landscape of the kind of place the map is, one of twelve: the edge of the forest, the forest, the deeper forest, the pack's ground, the clearcut, the lair, the ravine, Pustkowie, the den, Martwa strefa, Zbocze and the ridge. The game's data give each map its kind, and maps of one kind share its landscape in a layout of their own.

Dziś:

> The background of the scene is a forest in snow, composed from the pictures of the pack Pixel Crawler that the predecessor game, loop, cut out, each tree standing in the scene by itself on a repeated tile of snow.

### D-315 — Where does the tint of the scene's light stand?

Z definicji. Zadanie 1 wpisało już to brzmienie, z ikoną lecącą do postaci jako piątą rzeczą poza światłem. To zadanie kończy wpis: dokłada związek z wpisem „What gives the scene its light and its weather?”, a w *Verification* i *Rationale* światło mapy i ocieplenie w miejsce odcienia.

> The light and the warmth of the scene fall on everything the scene draws and stand in no picture's file. The badge over the character's head, the plaques of a discovery and the icon that flies to the character after a gathering, on its plaque, stay outside them on their solid `panel` background (D-320, D-322, D-365), and so do the specks of light after a completion and the frost on the edges of the frame, which keep their own colours; the cold layer after a death of cold (D-322) lies over the light, under the frost.

### D-464 — How does a rung stand in the game's data?

Z definicji. To zadanie wpisuje całość; nowe są słowa „together with its layout of the landscape, its time of day and its weather”.

> A rung stands in the game maps' data as a row of its own that names the map that opens it and gives only those numbers of the map's data in which the rung differs from that map — the grid, the entrance, the ambient temperature, the game minutes to enter a tile, the density, stock and renewal of a resource, the chance and cooldown of an attacker, the solving condition and the caps of what is carried in and out — together with its layout of the landscape, its time of day and its weather, and takes all the rest from that map save the figure of an archetype (D-541), which no rung carries; it changes no creature, whose data stay as they stand. A rung has the same resources in the same order, the same attackers and the same kinds of solving condition as the map that opens it, which its row matches by identifier and by kind and changes in their numbers alone, and a resource the rung is not to give takes the density 0, so that no map run places it. Its sentence of the solving condition (D-133), its one short sentence of what it demands (D-327) and its completion text (D-132) are written by hand in its row, the completion text naming the rung by the name the game composes (D-465), as „Las — głębiej II rozwiązany”.
>
> The page of a map and the tab „Co daje” of the catalog of the screen Mapy show every resource of the map's data, and the search of the catalog finds the map by each of them, a resource of density 0 included, which the page gives as „≈ 0 z {kafelki} kafelków” (D-327, D-325), so the change that brings the first rung whose row gives a resource the density 0 makes the view leave that resource out of the page, „Co daje” and the search.

### D-271 — Where do the scene's pictures come from?

Z definicji. To zadanie wpisuje zdania o krajobrazach: że są własnymi rysunkami gry, w duchu Pixel Crawler i nieprzerysowanymi z żadnej paczki, a w ostatnim akapicie słowo „weather”. Resztę ostatniego akapitu, także zdanie o podłożu, na którym leży szron, wpisało już zadanie 1. W obowiązującym wpisie stoi tam też „the sky in one flat colour”, czego definicja nie ma; te słowa zostają, bo niebo dalej rysuje kod. Przykład *violates* o nowym pomiarze szronu po zmianie koloru śniegu albo nieba obejmuje odtąd podłoże każdego krajobrazu. Usuwa to, co przestaje być prawdą, na przykład że wszystko, co ma rysunek, pochodzi z paczki. Resztę wpisują inne zadania.

> The game's own drawings are the source of its pictures: the characters, what they wear, the creatures, the things, the plants and the landscapes, drawn in the spirit of the pictures of the pack Pixel Crawler and traced from no picture of a pack; only a movement a kept figure of a pack lacks is drawn from that figure. A picture of a pack the game already uses — Pixel Crawler, LPC Wolf, „[LPC] bears, deer, lions and more” and Smoke & Fire Animated Particle [16x16] — stays until the human chooses the own drawing that takes its place from variants shown in motion beside it, and no further pack comes in.
>
> Every picture is kept in `assets/sprites/` outside the directory the account and save server serves and copied into it when the application is built, and a sprite file holds pixels alone. The game credits each pack whose licence asks for a credit as long as a picture of that pack, or one altered from it, stands in the game.
>
> The picture of each region on the screen Mapy and at the top of the page of a map, the clearing of Siedziba with its chest, one still picture whatever it holds, and the picture behind the login card stay as they are, composed of the pictures of Pixel Crawler, the regions differing by their pictures and Pustkowie standing on dry ground.
>
> The view may draw without a picture file only what has no drawing of its own — light, weather, specks and the frost — while a character, a creature or a thing comes from a file. The colour of an effect stands out from the ground it stands on, the outline or the fill of the frost by at least 3:1 against the ground it lies on.

### D-415 — Who picks the colours and the drawings of the scene, and who judges whether an effect is seen?

Z definicji. To zadanie dokłada pogodę i zdanie o jedenastu krajobrazach; resztę wpisują zadania 1 i 7. Uzasadnienie mówi, co Mariusz potwierdził: że wykonawca ocenia kolory światła, pogody i efektów; tego, że wykonawca dobiera też szron i rysuje krajobrazy bez czekania, Mariusz nie potwierdził. Cykl wpisuje stan z dnia zapisu.

> The maker of a change to the scene picks the colours of its light, its weather, its effects and its frost, and judges, from the numbers and the picture the request of the change shows, whether the colour of an effect stands out from the prop it stands at and whether another element of the scene covers it; the merge does not wait for the human, who may have any of it changed afterwards. No threshold decides either, and a threshold binds only where a decision gives it, as D-271 gives the outline or the fill of the frost 3:1 against the ground it lies on. The cold layer after a death of cold (D-322) keeps the colour the human chose for it, and only the human changes it.
>
> A picture of a pack — of a character, a creature, a thing or the forest — gives way only to a drawing the human chose (D-271). A thing with no picture in the scene, such as the prop of a new action or a new resource, the maker draws, and the merge does not wait for the human, who may have the drawing changed afterwards. The landscapes of the other eleven kinds of place (D-314) the maker draws from the accepted description of what each of them shows, and the merge does not wait for the human, who may have any of them changed afterwards.

### D-316 — What does the scene show, and from what does it draw?

To zadanie usuwa z obowiązującego wpisu akapit o odcieniu idącym za passą, bo światło daje odtąd mapa. Resztę zmian wpisuje zadanie 7. Usuwany akapit:

> The tint of its light (D-315), never blue and never greying the scene as the pause does, follows the streak: it goes evenly from a cool grey-green at streak 0 to a trace of the cool tint, 20 %, at the streak the map's condition asks for, stays there while the streak grows on, and is full warm gold only at a completion, and it leaves the brightness of the picture as it is and has no effect in the game. A loss of the streak while the map run goes on takes the tint back to the cool one over 2 s as a change of the scene's state, not an effect, which in the player's pause and at a discovery, where time stands still (D-322), begins where the scene goes on, while at a death, at a completion, at the start of a map run, after „Restart” and after a load the tint stands at once where the streak, or the completion, puts it.

### D-317 — How long do the scene's effects last?

Z definicji. To zadanie wpisuje z ostatniego akapitu to, co mówi o pogodzie, a w pierwszym akapicie słowa „such as the light, the cold layer and the frost” w miejsce dzisiejszych „such as the tint, the cold layer and the frost”. O ciosach, czarach i ruchach czynności wpisują zadania 6–8.

> […] and a state of the whole scene, such as the light, the cold layer and the frost, are no effect: the first lasts as long as the action, and the second changes at the rate set for it. […]
>
> The scene follows the system's setting for reduced motion: the frames stand still, every move from place to place and every change of its state shows its end at once, a short effect of an ordinary event appears still at its place for at most 300 ms and goes, and the effect of a moment shows its last image at once.
>
> The scene shows no flash of its whole area.
>
> Weather is a state of the whole scene and brings no flash, so no lightning lights it, and the blows and spells of a fight flash at most three times in a second; under the setting for reduced motion the weather and the movements of the actions and of a fight stand still as pictures.

### D-322 — What does the scene show while time stands still?

Z definicji. To zadanie wpisuje słowa, które jego kod czyni prawdą: plakietki wychodzą z krajobrazu („comes out of the landscape”), chłodna warstwa leży nad światłem („above the light”), a po rozwiązaniu scena stoi w pełnym złocie światła („in the full gold of the light”). Dziś stoi tam „comes out of the forest”, „above the tint of the light” i „over the full gold of the tint”. Resztę, także słowa o kamerze wracającej z walki, wpisuje zadanie 6.

> While the player's pause holds a map run, or the same pause in which the first map run of a game begins or the animation of the pick holds it, the scene is greyed with `grayscale(1) brightness(0.5)` and all its motion, the fire and the mage together, stands still.
>
> In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once and then stands on its last image until the moment ends with „Wznów”, „Restart” or „Zakończ”, and nothing but the effect, and a camera going back from a fight, moves while it plays, the fire standing as at every stop, and the mage too at a discovery and a completion: at a discovery the scene keeps its colours (D-122) and the icon of each thing discovered that the game's data gives an icon, each icon once, comes out of the landscape on a plaque on `panel` with a frame in `discovery`, like the badge over the mage's head (D-320), and stands over the clearing, „Wznów” cutting the effect short; after a death no badge stands over the head, the mage falls in the frames of its death sheet, toward the middle of the frame so that it lies inside the picture, and lies grey with `grayscale(1) brightness(0.55)`, and after a death of cold a blue layer lies over the whole scene, above the light and under the frost (D-315), which after a death of hunger or in a fight stands nowhere; after a completion no badge stands there, the mage stands in colour and specks of light rise over the clearing and go out, in the full gold of the light. At the stop at a discovery that the first attack makes, the creature already stands beside the mage, with no run in, and the turns of the fight begin at „Wznów”.

### D-349 — What size is the scene on the screen of a map run?

Z definicji. To zadanie dokłada pogodę do zdania o perspektywie, które wpisało zadanie 1; kamerę w walce wpisuje zadanie 6. Krajobrazy muszą działać w obu rozmiarach.

> The scene has two sizes, one and two times its picture of 336 × 152 px: 672 × 304 px in the computer layout, and in the phone layout the larger of the two that the place of the scene holds, a classic scrollbar counted in the width of the window, so 336 × 152 px at a page area 360 px wide; the game keeps no fractional scale of it. Where a few pixels of the width are missing for the whole picture, the sides of the scene are cropped slightly, and the crop hides nothing the player acts with, such as a creature or an item.
>
> Whatever the scene draws is drawn for these two sizes, and its small elements, such as the icon on the plaque of a discovery and the badge over the mage's head, stay readable at either, drawn at a size of their own, independent of the scale of the scene, where shrunk with it they are not.
>
> In a fight the camera of the scene comes closer, up to 1.28 times, and goes back when the fight ends, and until it is back a pixel of any picture in the scene may take an uneven number of pixels of the screen. The scene draws its landscape in perspective, what stands farther away in it smaller, so a pixel of the landscape and of the weather, farther away or nearer than the character, may take an uneven number of pixels of the screen at all times, while the characters, the creatures, the campfire and the props keep equal pixels whenever the camera does not stand closer. The frost and the badge over the head do not move with the camera, and under the system's setting for reduced motion the camera stays where it is.

### D-18 — Where does the game's content live?

Obowiązuje dziś i zadanie jej nie zmienia.

> The game's content — game maps, items, creatures, character skills and their numbers — stands in data files. A game map, an item or a creature of a kind the simulation already handles is added by a change of data alone.

### D-43 — What counts in the browser view as a value written in place of a design token?

Obowiązuje dziś i zadanie jej nie zmienia. Dotyczy kolorów światła i pogody.

> In the files of the part browser-view other than its file of design tokens, a value written in place of a design token is a colour in any notation — hexadecimal, functional, a named colour or a system colour — in styles and in TypeScript […]

### D-372 — What does the frost on the edges of the scene's frame show?

Zmienia się początek szronu i nazwa tego, na czym szron leży. Definicja nie wymienia tego wpisu wśród zmienianych, a zadanie 1 zostawiło go bez zmian, więc ostatnie zdanie wpisuje to zadanie: szron leży nad światłem sceny („The frost lies over the light of the scene (D-315).”). To samo w *Verification* („its place over the layer of the tint”, „the frost in its own colours over the tint”, „a frost drawn before the tint”). Szron zaczyna się od dwóch pikseli, obrysu razem z wypełnieniem (pytanie 13). Zmienia to zdanie „at the first pixel of thickness it is the outline alone, the fill coming with the next pixels”, te same słowa w przykładzie *complies*, sprawdzenie grubości szronu w *Verification* i test kontrastu `tests/view/scene-frost-contrast.test.mjs`, który mierzy dziś sam obrys przy jednym pikselu.

> The scene shows frost on the edges of its frame, never over its whole area (D-317), that follows the temperature of the character's body: none at 37 °C, growing in thickness as the body cools to 35 °C, at 36 °C half of its full thickness, 16 pixels of the scene at its deepest while the character is chilled, whatever the size of the scene on the screen, and taken back as the character warms at a fire. Its inner edge is ragged, so its thickness is the depth of its deepest teeth, and at the first pixel of thickness it is the outline alone, the fill coming with the next pixels. The frost lies over the layer of the tint (D-315).

### D-320 — What stands over the mage's head?

Reguła zostaje. To zadanie zmienia słowa „the picture of the forest” na krajobraz („the landscape”), bo tło większości map nie jest już lasem. Te same słowa poprawia w przykładzie *violates* decyzji D-365, której treść zmienia zadanie 7.

> Over the mage's head stands a badge on a solid `panel` background, never an icon, a word or a bar straight on the picture of the forest […]

### D-132 — What does the screen show, and what can the player do, after a completion?

Treść zostaje prawdziwa i się nie zmienia. To zadanie poprawia tylko *Verification* („the scene's tint standing at full gold”, „left in the tint of the required streak”) i *Rationale* („which only a completion brings (D-316)”): odcienia już nie ma, a o złocie mówi odtąd wpis „What gives the scene its light and its weather?”. Tak samo poprawia w D-322 zdania o odcieniu w *Verification* i *Rationale*.

> […] and the light of the scene stands in full gold (D-315), under the window while it stands and in sight again when „✕” uncovers the screen.

### D-550 — What draws the scene of a map run?

Reguła zostaje. To zadanie zmienia w *Verification* słowa „one set of pictures”: płótno dalej jest jedno, a rysunki krajobrazu wczytują się dla rodzaju miejsca mapy. Plan nie wymienia tego wpisu przy tym zadaniu.

> one canvas, with one set of pictures, serving every entry to the screen of a map run and every game

### D-552 — What stands in the place of the scene until its pictures have loaded?

To zadanie zmienia „the still picture of the forest” na obraz krajobrazu mapy, a w miejsce jednego obrazu w kodzie gry wchodzi dwanaście. Drugi akapit, o ponownym pobraniu, zostaje. Plan nie wymienia tego wpisu przy tym zadaniu.

> Until the pictures of the scene have loaded, the still picture of the forest that D-551 gives stands in the place of the scene, with no sentence under it. It comes with the code of the game itself, so the place of the scene is never empty.

Przykład *violates*, który dostaje wyjątek tylko dla map, które nie są pierwszą mapą swojego rodzaju (pytanie 12); na pierwszej mapie rodzaju, także na mapie „Las”, dalej nic nie przeskakuje:

> a forest that jumps to another place or size at the change

### D-553 — Where do the colours and strengths of the scene's light stand?

To zadanie dopisuje pogodę i to, że dane mapy podają porę dnia i pogodę słowem (wiersz 2 w *Settlements to record*). Plan nie wymienia tego wpisu przy tym zadaniu.

> The colours and the strengths of the scene's light stand in the file of design tokens of the browser view, and the scene reads them from there. The game's data name no colour of the light.

### D-554 — How is the scene checked?

Obowiązuje dziś i zadanie jej nie zmienia.

> Automatic tests hold what the scene is to show, and an agent looks at its appearance in a real browser, in a scene the graphics card draws. The game holds no switch for checking the scene, and no screenshot of the scene is compared with a saved one.

### D-555 — When does the scene draw no frames?

Obowiązuje dziś i zadanie jej nie zmienia. Dotyczy ruchu pogody.

> Where time stands and nothing in the scene changes, and where the scene is out of sight, the scene draws no further frames. At each change of what is to be seen, in the player's pause too, it draws one frame all the same, such as after its pictures have loaded, after a change of its size, after „Restart” and after a load.

## Settlements to record

Candidates: 5 shown, 5 accepted — 2026-12-23

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Dwie mapy tego samego rodzaju miejsca nie mają tej samej pory dnia razem z tą samą pogodą; mapy różnych rodzajów mogą. | decision | *Questions to settle*, pytanie 3, z *Not chosen* | Test zakazałby powtórzenia pary w całej grze albo nie byłoby go wcale. |
| 2 | Dane mapy mówią słowem, jaka jest pora dnia i pogoda, a kolory i siłę światła trzyma plik tokenów. | decision | *Questions to settle*, pytanie 6, z *Not chosen* | Wpisałby odcień przy mapie w danych gry. |
| 3 | Każdy z dwunastu rodzajów miejsc pokazuje to i stoi na takim podłożu, jak mówi przyjęta tabela. | guidelines: styleguide | *Questions to settle*, pytanie 2, z *Not chosen* | Opis zostałby tylko w tym dokumencie, a późniejsza poprawka krajobrazu postawiłaby na Pustkowiu śnieg. |
| 4 | Na każdej mapie z nocą, także dodanej później, postać i jej ruch są czytelne na telefonie; agent sprawdza to na zrzucie w szerokości telefonu. | guidelines: styleguide | *Questions to settle*, pytanie 1; przyjęte przez doradcę dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „4 a” | Sprawdziłby trzy dzisiejsze noce, a nowy ruch albo nowa mapa z nocą weszłyby bez sprawdzenia. |
| 5 | Śnieg pada tylko na mapie, na której jest najwyżej 7 °C, także na mapie dodanej później. | guidelines: styleguide | *Questions to settle*, pytanie 1: zasada, według której ułożono tabelę; przyjęte przez doradcę dnia za Mariusza, 2026-12-23, jeszcze niepotwierdzone przez Mariusza: „4 a” | Dałby padający śnieg ciepłej mapie dodanej później. |

## Out of scope

- Rekwizyty zasobów i ruchy czynności: zadania 6, 7 i 8.
- Wprowadzenie wybranego wariantu lasu do gry i usunięcie niewybranych: zadanie 10.
- Zakaz przechowywania plików gry w przeglądarce (`Cache-Control: no-store`): doradca dnia dopisze go do zadania o serwerze.
- Obrazki krain na ekranie Mapy i na stronie mapy, polana w Siedzibie i obraz za kartą logowania zostają bez zmian.

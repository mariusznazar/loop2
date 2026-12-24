---
title: "Walka cios po ciosie — scena pokazuje po kolei prawdziwe tury walki, z kamerą bliżej"
status: draft
created: 2026-12-23
updated: 2026-12-24
tags: [zadanie, loop2]
related: ["the project's note", "the note of the project plan", "the note of the project definition"]
---

# Walka cios po ciosie — scena pokazuje po kolei prawdziwe tury walki, z kamerą bliżej

Status: ready for cycle
Project relation: plan item: plan_projektu_5_loop2.md — walka-cios-po-ciosie
Defect introduced by: none

## Description

### Need

- Cel zadania w planie (wiersz 6): „Gracz widzi w scenie po kolei każdy cios, unik i czar, który wybrał jego program, i każdy ruch zwierzęcia, w tej samej kolejności i z tym samym skutkiem co w kronice, z kamerą bliżej walki; gdy postać uderza, trzyma w ręce rzecz, którą uderza; zadanie obejmuje każdą czynność walki i każde zwierzę, które zastanie w grze.”
- Dziś walka trwa w scenie pięć minut gry, czyli 5 s przy najwolniejszym tempie, i przez ten czas widać tylko dwie postacie i obłok kurzu między nimi. Gracz napisał reguły walki, a co zrobił jego program, czyta dopiero potem w kronice.
- Od scalenia tego zadania nowa czynność nie wchodzi do gry bez własnego obrazu (definicja, *Deliverables*).

### To do

1. Scena bierze tury walki z gotowej funkcji symulacji `encounterTurns` i nie pokazuje żadnego ciosu, czaru ani uniku, którego w nich nie ma.
   - Tury liczą się od nowa, gdy zmieni się coś, od czego zależą, na przykład program.
   - Ręcznie przerobiony zapis gry z bardzo odległą minutą końca walki nie zawiesza strony. Zapis, który dziś się wczytuje, wczytuje się dalej.
   - Zasady walki, chwila, w której działają jej skutki (D-141), losowanie i kształt zapisu gry się nie zmieniają.
2. Scena pokazuje tury jedną po drugiej, w kolejności z walki: zaczyna zwierzę, a z gałęzią „Rozbłysk” postać.
   - Zwierzę najpierw wbiega, jak dziś, w czasie 300 ms podzielonym przez tempo. Tury dzielą między siebie po równo czas, który został, więc ostatnia kończy się razem z walką.
   - Im więcej tur, tym szybszy ruch. Gdy tur jest mało, ruch nie zwalnia poniżej własnego rytmu: każda tura zaczyna się wtedy groźbą obu stron, a kończy ciosem (Q7).
   - Zmiana tempa w trakcie walki nie cofa i nie przeskakuje tur. Cios, który się zaczął, kończy się w nowym tempie i nie gra drugi raz; zmienia się tylko wolny czas przed następnymi ciosami.
   - Tura za krótka, żeby ją było widać, jest pomijana i scena jej nie nadrabia, głównie przy 8× i 16×. Przez jej czas obie strony dalej grożą sobie, a gdy za krótkie są wszystkie tury, bo są równe, groźba trwa do końca walki (Q8). Ostatnia tura nie jest wyjątkiem, ale upadek postaci w chwili śmierci gra zawsze.
   - Gdy pierwszy atak jest odkryciem, tury zaczynają się po „Wznów”. W pauzie walka stoi.
   - Po powrocie na ekran albo wczytaniu gry w trakcie walki tury dzielą cały jej czas tak, jak w walce bez przerwy, po czasie na wbieganie; zwierzę stoi już wtedy na miejscu. Jest tak także, gdy gracz wcześniej zmienił program, a scena pokazuje tę, która wypada w tej chwili.
   - Gdy po zmianie programu czas rusza dalej, scena wraca do pierwszej tury, która się zmieniła, i od niej pokazuje resztę. Wraca, gdy czas tej tury już minął albo trwa, także gdy była za krótka, żeby ją pokazać. Gdy jej czas się nie zaczął, scena idzie dalej bez powrotu, a tura, która trwa, kończy się wtedy, kiedy miała. Tura się zmieniła, gdy zmieniło się to, co scena z niej pokazuje; inny numer reguły albo inna liczba obrażeń przy tym samym obrazie to nie zmiana. Tury, które zostały, dzielą po równo resztę czasu (Q1).
   - Gdy mapa rozwiąże się przed końcem walki, scena nie pokazuje żadnego ciosu: do tej chwili obie strony grożą sobie. Gdy gracz zmieni wtedy program, passa spada do zera i zaczynają się prawdziwe tury, w czasie, który został (Q2).
   - Groźba jest ta sama tutaj i przed ciosami krótkiej walki: zwierzę kołysze się z opuszczoną głową i szczerzy zęby, postać stoi w gotowości. Zwierzę, które traci turę, nie grozi w niej: przez całą turę widać, że ją traci (Q9).
3. Każda czynność walki, którą cykl zastanie w danych gry, ma własny ruch, po którym widać ją bez czytania.
   - Dziś są to „Uderz”, „Kopnij”, „Odskocz”, „Iskra”, „Podmuch”, „Zawierucha”, „Żar”, „Szron” i „Ucisk”.
   - Przyjęty cios i cios, który nie zabiera zdrowia, mają u postaci osobne ruchy. Postać, która w turze nic nie robi, stoi.
   - Na czas uderzenia postać trzyma w ręce tę rzecz, którą uderza. Każda broń, dziś pięć, ma własny mały rysunek; zadanie 16 weźmie je do noszenia (Q4). Gdy broń pęka, na końcu ciosu jej rysunek rozpada się na dwa kawałki, które spadają, a ręka zostaje do końca tury pusta. Broń ani ręka nie zasłaniają twarzy.
   - Czar walki ma własny błysk albo smugę, a poznać go można też bez błysku, po ruchu i po rysunku, który nie błyska. Same ciosy nie błyskają (Q10). W turze „Podmuchu” zwierzę traci równowagę, a po walce odlatuje; wygląda to inaczej niż odbieganie.
   - Skutek, który trwa przez kilka tur, widać na zwierzęciu, dopóki trwa: tury stracone po „Zawierusze”, ogień „Żaru”, spowolnienie „Szronu”. Ogień, który zabiera zdrowie, to nie „oberwanie” z *To do* 4. Gdy zabija zwierzę, zwierzę pada od niego, a z gałęzią „Rozbłysk” dopiero po czynności postaci z tej samej tury. Znaki skutków znikają z końcem walki, więc na ostatnim obrazie zwierzę ich nie ma. Poświata Otuliny gaśnie po walce, razem ze stanem gry (D-316). Osłabienie następnego ciosu, na przykład po „Odskocz”, nie ma osobnego znaku.
   - Czynność walki, która nie używa żadnej rzeczy, jak „Kopnij” i „Odskocz”, ma sam ruch (Q6).
   - „Ucisk” pokazuje rzecz, której używa, dziś opatrunek albo okład. Rysunki obu i ruch „Załóż”, który gra raz i trwa najwyżej sekundę, robi zadanie 8; to zadanie bierze je bez zmian z `main` albo z jego gałęzi. Dopóki ich tam nie ma, stoją na tymczasowej liście testu (*To do* 9). „Ucisk” ma jednak od razu własny ruch, który gra też bez rysunku rzeczy. „Załóż” wygląda w walce tak samo dla każdej rzeczy, także broni: postać zapina pas, a broni w ręce nie trzyma. Bez ruchu z zadania 8 postać stoi.
4. Każde zwierzę, które cykl zastanie w grze, ma ruch dla każdej rzeczy, którą robi w walce albo która je w niej spotyka: ugryzienie, unik, oberwanie, stracona tura, groźba, upadek, odejście.
   - Ugryzienie, które nie zabiera zdrowia, wygląda inaczej niż to, które zabiera.
   - Brakującą pozę dorysowuje wykonawca z rysunku tego samego zwierzęcia. Wybranych przez Mariusza rysunków zwierząt i postaci nie zmienia; prośba o scalenie pokazuje nowe ruchy w ruchu (D-415).
   - Pokonane zwierzę pada tam, gdzie stało, w ostatniej turze, i znika razem z końcem walki. Tylko gdy w tej samej minucie wypada odkrycie albo rozwiązanie mapy, leży na ostatnim obrazie tej chwili, także gdy na sam upadek zabrakło czasu, i znika, gdy chwila się kończy. Upadek kończy się przed efektem tej chwili.
   - Odejście zwierzęcia, także odpędzonego czarem, zostaje efektem po walce, 300 ms przy każdym tempie. Gdy w tej minucie wypada odkrycie albo rozwiązanie mapy, zwierzęcia od razu nie ma.
   - Śmierć postaci w walce wygląda jak dotąd: ostatnia tura pokazuje cios, a postać upada w chwili śmierci (D-322).
5. Postać i zwierzę stoją w walce tak, że nie nachodzą na siebie.
   - Czubek kapelusza leżącego maga nie zachodzi na pysk stojącego zwierzęcia.
   - Pysk lisa nie zachodzi na grzyb, gdy walka zaczyna się przy zbieraniu zioła, na mapach z rodziny „Las — jar”.
   - Rekwizyty stoją tam, gdzie stoją, a postać walczy w miejscu, w którym zastał ją atak (D-318).
6. Obłok szamotaniny i pętla szarpaniny znikają z gry. Kurz po nieudanym zbieraniu zostaje, a z nim plik `dust.png`, z którego był też obłok, i paczka Smoke & Fire; usuwa je dopiero zadanie 15. Znika też ruch próbny ze strony przeglądu rysunków, jeśli nie usunęło go wcześniej zadanie 7 albo 8.
7. Kamera podchodzi w walce bliżej, najwyżej 1,28 raza, i wraca, gdy walka się kończy.
   - Podchodzi i wraca płynnie, w tym samym czasie zegarowym przy każdym tempie. Gdy walka kończy się, zanim kamera dojdzie, zawraca z miejsca, w którym jest.
   - Zbliżając się, przesuwa się ku środkowi między obiema stronami walki, w granicach sceny.
   - Po wczytaniu gry albo powrocie na ekran w trakcie walki stoi od razu blisko.
   - Gdy atak jest odkryciem, rusza dopiero po „Wznów”.
   - Gdy walka kończy się śmiercią, odkryciem albo rozwiązaniem mapy, wraca razem z efektem tej chwili, a ostatni obraz jest ze zwykłej odległości (Q3). Tak samo, gdy taka chwila przychodzi tuż po walce i zastaje kamerę w drodze.
   - Obie strony walki mieszczą się w kadrze w całości, także przy obszarze strony szerokim na 360 px, i nic z krajobrazu ich nie zasłania, na żadnej mapie z napaściami.
   - Szron i plakietka nad głową nie ruszają się z kamerą. Obraz się nie trzęsie.
8. Ciosy i czary błyskają łącznie najwyżej trzy razy na sekundę, przy każdym tempie i każdej liczbie tur, a błysk nigdy nie obejmuje całej sceny. Błysk, który byłby czwarty w ciągu sekundy, wypada, a ruch i sam czar grają. Gdy system ogranicza ruch, tury zmieniają się jako nieruchome obrazy, po jednym na czynność, w kolejności tury i bez osobnego obrazu groźby przed nimi, a kamera stoi (D-317, D-349).
9. Testy pilnują, że:
   - scena po zmianie programu pokazuje dalej właściwą turę, przy mapie rozwiązanej w trakcie walki nie pokazuje żadnego ciosu, a pokonane zwierzę leży na ostatnim obrazie odkrycia i rozwiązania;
   - w walce, w której wszystkie tury są za krótkie, widać groźbę do końca, a przy piętnastu czarach w 5 s błyski mieszczą się w granicy;
   - każda czynność walki i każda rzecz, którą robi zwierzę, ma w danych gry własny ruch, a czynność albo zwierzę dopisane bez ruchu zatrzymuje test;
   - czynność walki, która używa rzeczy, ma też rekwizyt, a czynność, która żadnej nie używa, go nie potrzebuje. Test czyta to z danych gry, nie z listy nazw, i obejmuje czynności z polem `alsoInCombat`. Własny rysunek ma każda broń i każda rzecz, której używa „Ucisk”;
   - nowa czynność poza walką też nie wchodzi bez własnego obrazu. Test grupy walki stoi w osobnym pliku, obok testów zadań 7 i 8, a to zadanie dokłada sprawdzenie całości. Na jego tymczasowej liście stoi tylko to, co jest winne zadanie 7 albo 8 jeszcze niescalone; po scaleniu obu lista jest pusta.
10. Strona przeglądu rysunków pokazuje każdy nowy ruch postaci i zwierząt oraz każdą broń (D-600).
11. Teksty mówią o nowej walce: `guidelines/styleguide-browser-view.md` (warstwy sceny i zdania o szamotaninie, kamera), obie kopie skilla `loop2-scene-art` (jak dodać ruch zwierzęciu), `README.md` i komentarz o kurzu w `src/browser/view/credits.ts`. Fundament dostaje części wpisów z *Decisions in play*.

### Acceptance criteria

- Agent obejrzał w prawdziwej przeglądarce, na komputerze i przy obszarze szerokim na 360 px, przy 1×, każdą czynność walki i każdy ruch każdego zwierzęcia. Bez czytania kroniki odróżnia jedną od drugiej, a „Uderz” od „Ucisku”. Obrazy albo nagrania są w opisie prośby o scalenie, z nazwą karty graficznej, którą podaje płótno gry.
- W obejrzanej walce, w której program używa kilku różnych czynności, kolejność i skutek tur w scenie zgadzają się z kroniką.
- Walka najdłuższa, jaką da się wywołać, obejrzana przy 1× i 16×, nie błyska częściej niż trzy razy na sekundę; opis podaje pomiar.
- Agent obejrzał każdą z chwil z Q1, Q2 i Q3: zmianę programu, która zmienia turę już pokazaną, i taką, która zmienia tylko dalsze; mapę rozwiązaną w trakcie walki; śmierć, odkrycie i rozwiązanie na końcu walki.
- Walkę obejrzał na magu i na rzemieślniku oraz, po dołączeniu gotowych krajobrazów, na każdym rodzaju miejsca z napaściami. Na mapie z nocą także na zrzucie w szerokości telefonu: postać, zwierzę i ich ruch są tam czytelne.
- Po scaleniu gra jest grywalna, a zapis gry sprzed scalenia, także zrobiony w trakcie walki, wczytuje się i gra idzie dalej.

### Questions to settle

Odpowiedzi na Q1–Q7 dał doradca dnia za Mariusza, w trybie samodzielnym, 2026-12-23. Q8–Q10 to drogi przyjęte tymczasowo, żeby cykl mógł ruszyć. Słowa samego Mariusza stoją tylko tam, gdzie *Source* je przytacza; reszty jeszcze nie potwierdził i może ją zmienić.

- Q1. Gracz zmienia program w trakcie walki. Co widać dalej?
  - Answer: scena wraca do pierwszej tury, która się zmieniła, i od niej pokazuje resztę. Wraca także do tury, która była za krótka, żeby ją pokazać. Gdy czas zmienionej tury jeszcze się nie zaczął, idzie dalej bez powrotu. Po wczytaniu gry w środku walki albo po powrocie na ekran tury dzielą cały jej czas, jak zwykle. Słaby punkt, przyjęty: po zmianie w ostatniej sekundzie część tur mignie albo zniknie.
  - Not chosen:
    - a) scena zaczyna nową walkę od pierwszej tury, w czasie, który został — gracz drugi raz ogląda ciosy, które się nie zmieniły, a wszystkie tury ściskają się w resztę czasu
    - b) scena idzie dalej od tej samej chwili, nowymi turami — najmniej pracy, ale to, co gracz widział, nie zgadza się z kroniką, a części nowej walki nie zobaczy wcale
    - c) obie strony stoją gotowe do walki aż do wyniku — gracz, który właśnie poprawił reguły walki, nie zobaczy, co zrobiły
  - Source: doradca dnia za Mariusza, 2026-12-23: „1 d”; powrót do pierwszej zmienionej tury potwierdził sam Mariusz tego samego dnia: „4. a, chociaż nie rozumiem b”. Powrót do tury za krótkiej i powrót na ekran liczony jak wczytanie: doradca, „1 a”
- Q2. Mapa rozwiązuje się w trakcie walki, zanim ta się rozstrzygnie, więc żaden cios nie zajdzie. Co widać do tej chwili?
  - Answer: obie strony grożą sobie bez jednego ciosu. Ten sam ruch wypełnia resztę czasu w krótkich walkach. Trzeba go zrobić każdemu zwierzęciu, bo ich rysunek stania to jedna nieruchoma klatka. Słaby punkt, przyjęty: gracz może czekać na cios, który nie padnie.
  - Not chosen:
    - b) scena pokazuje ciosy, które by padły, i urywa je przy rozwiązaniu — gracz widzi ciosy, których nie było, a definicja mówi, że scena nie wymyśla żadnego ciosu, więc trzeba by ją zmienić
  - Source: doradca dnia za Mariusza, 2026-12-23: „2 a”
- Q3. Walka kończy się śmiercią, odkryciem albo rozwiązaniem mapy, a czas gry staje. Gdzie stoi kamera?
  - Answer: wraca razem z efektem tej chwili, a ostatni obraz jest ze zwykłej odległości. Słaby punkt, przyjęty: kamera oddala się, gdy postać pada, więc śmierć jest mniej wyrazista.
  - Not chosen:
    - b) zostaje blisko, aż gracz wciśnie przycisk — śmierć i zwycięstwo są większe, ale trzeba zmienić definicję i osobno ułożyć plakietki i drobinki na obraz z bliska
    - c) wraca już w ostatniej turze i stoi, gdy zaczyna się efekt — najważniejszy cios widać z oddalającej się kamery, a przy najszybszych tempach kamera musi przeskoczyć
    - d) po śmierci zostaje blisko, po odkryciu i rozwiązaniu wraca razem z efektem — dwa zachowania zamiast jednego i zmiana dwóch zdań definicji
  - Source: doradca dnia za Mariusza, 2026-12-23: „3 a”
- Q4. Co postać trzyma w ręce, gdy uderza?
  - Answer: tę rzecz, którą uderza, na czas ciosu. Rysunki broni powstają tutaj, a zadanie 16 (`bron-w-rece`) weźmie je do noszenia.
  - Not chosen:
    - b) zawsze patyk — cztery rysunki mniej, ale postać z włócznią uderza na obrazie patykiem
    - c) nic, sam ruch ręki — najtaniej, ale uderzenie trudno odróżnić od innych ruchów, a gdy broń się zużyje i pęknie, nie widać tego
  - Source: doradca dnia za Mariusza, 2026-12-23: „4 a”; broń w ręce potwierdził sam Mariusz tego samego dnia: „4. a, chociaż nie rozumiem b”
- Q5. Czy to zadanie czeka na wybór postaci w zadaniach 4 i 5?
  - Answer: nie czeka. Odpowiedź niczego już nie zmienia: oba zadania są scalone, a rysunki wybrane.
  - Not chosen:
    - b) walka czeka na zadania 4 i 5 — nic nie przepada, ale walka i ruchy czekają na dwa wybory Mariusza
  - Source: doradca dnia za Mariusza, 2026-12-23: „5 a”; potwierdził sam Mariusz tego samego dnia: „4. a, chociaż nie rozumiem b”
- Q6. Czy czynność walki, w której postać niczego nie używa, jak „Kopnij” i „Odskocz”, ma rekwizyt?
  - Answer: nie, ma sam ruch. Dotyczy to każdej takiej czynności walki, także dodanej później. Czynności poza walką dalej wymagają rekwizytu.
  - Not chosen:
    - rekwizyt wymyślony, na przykład smuga ruchu — rzecz, której w grze nie ma
    - wyjątek tylko dla „Kopnij” i „Odskocz”, z nazwy — „bo zadanie 11 projektu 3 dokłada zaraz „Kopnij w łapę” i wyjątek trzeba by pisać drugi raz”
  - Source: doradca dnia za Mariusza, 2026-12-23: „Czynności poza walką dalej wymagają rekwizytu. Test bierze to, czy czynność walki używa rzeczy, z danych gry, a nie z listy nazw.”
- Q7. Gdzie w krótkiej walce stoi groźba, gdy ruchy nie wypełniają czasu?
  - Answer: przed ciosami. Każda tura dostaje równą część czasu, zaczyna się groźbą i kończy ciosem. Koszt, przyjęty: więcej przejść między groźbą a ciosem, a walka z dwóch tur ma długie przerwy.
  - Not chosen:
    - a) przed pierwszą turą — gracz najpierw czeka, a ciosy tłoczą się na końcu
    - c) po ostatnim ciosie — śmiertelny cios pada wcześnie, a postać stoi do końca walki, wbrew temu, że upadek należy do ostatniej tury
  - Source: doradca dnia za Mariusza, 2026-12-23: „b. Ciosy rozkładają się wtedy na całą walkę, a ostatni wypada razem ze zmianą zdrowia i wpisem w kronice. Upadek pokonanego mieści się w ostatniej turze.”
- Q8. Co widać, gdy przy szybkim tempie każda tura jest za krótka, żeby ją pokazać? Na przykład cztery tury przy 16× mają po około 70 ms.
  - Answer: obie strony grożą sobie do końca walki. Zgadza się to z definicją („a turn too short to show is passed over”), z Q1, w którym scena pominiętych tur nie nadrabia, i z Q7, w którym ostatni cios wypada razem ze zmianą zdrowia. Koszt: w szybkiej walce nie widać żadnego ciosu, a pokonane zwierzę znika bez upadku; co się stało, mówi kronika.
  - Not chosen:
    - b) scena pokazuje naraz jedną turę tak długo, jak trzeba, żeby ją było widać, a te pomiędzy opuszcza — ciosy widać przy każdym tempie, ale nie wszystkie, obraz spóźnia się za walką, ostatni cios nie wypada z jej końcem, a definicję trzeba by zmienić, bo tury nie dzieliłyby już czasu walki
  - Source: doradca dnia, zlecenie nocne 2026-12-24: droga przyjęta tymczasowo, niepotwierdzona przez Mariusza
- Q9. Czy zwierzę, które traci turę po „Zawierusze” albo „Szronie”, grozi w niej postaci?
  - Answer: nie, przez całą turę widać, że ją traci; grozi tylko postać gotowością. Kronika mówi wtedy „zbiera się z ziemi” albo „grzęźnie w szronie”. Koszt: wyjątek od groźby z Q7.
  - Not chosen:
    - b) najpierw grozi, a stratę tury widać w miejscu ugryzienia — jedna zasada dla każdej tury, ale ogłuszone zwierzę szczerzy zęby
  - Source: doradca dnia, zlecenie nocne 2026-12-24: droga przyjęta tymczasowo, niepotwierdzona przez Mariusza
- Q10. Czy zwykły cios, kopnięcie i ugryzienie mają błysk?
  - Answer: nie, błyskają tylko czary, a cios czyta się z ruchu obu stron. Koszt: cios jest mniej dobitny.
  - Not chosen:
    - b) błysk przy każdym trafieniu — cios bardziej bije w oczy, ale potrzeba rysunków trafień, a w dłuższej walce granica trzech błysków na sekundę i tak część z nich usuwa
  - Source: doradca dnia, zlecenie nocne 2026-12-24: droga przyjęta tymczasowo, niepotwierdzona przez Mariusza

## Context

**Start i scalenie**

- Definicja: `definicja_projektu_5_loop2.md`, sha256 b08713b34bcd, odcisk 6bef9e63. Kod czytany na `main` 7abc3c23, czary „Żar” i „Szron” na `main` 6f6a61a5, krajobrazy na gałęzi `task/krajobrazy-map` 28d3b3e4.
- **Cykl rusza z gałęzi `task/krajobrazy-map`**, od f1462047 albo późniejszego zapisanego commita, z dołączonym `main` 6f6a61a5 albo nowszym, bo w nim są czary „Żar” i „Szron”. `main` dołącza cykl na swojej gałęzi, jeśli gałąź zadania 3 jeszcze go nie ma. Gałąź jest tylko na tym komputerze. Jej katalogu roboczego nie wolno dotykać: trwa w nim praca, także niezapisana.
- Nic z tego zadania nie scala się do `main` przed zadaniem 3. Zadanie 3 musi wejść zwykłym scaleniem, a jego zapisów do commita startu nie wolno przepisać.
- W f1462047 jest dziesięć krajobrazów z dwunastu. Brakuje Zbocza i grani; ich mapy stoją do tego czasu w lesie. Światło, pogoda, ciepło passy i szron od dwóch pikseli są gotowe.
- Napaści są w dziewięciu rodzajach miejsc: głębszy las, wataha, wyręb, legowisko, Zbocze, grań, matecznik, jar i Martwa strefa. Nocą walczy się na jednej mapie watahy (`packGround3`, bezchmurnie, wilk) i na jednej legowiska (`den2`, pył, niedźwiedź).
- Zanim zadanie 3 się scali, zmieni jeszcze te same pliki co to zadanie: `guidelines/styleguide-browser-view.md`, skill `loop2-scene-art`, `README.md`, `tokens.css`, `dust.png` i stronę przeglądu rysunków. *To do* 10 i 11 najlepiej robić na końcu.
- **Po dołączeniu gotowego zadania 3 porównać:** brakujące krajobrazy z podejściem kamery; walkę w nocy i w pogodzie; `stage-camera.ts`, `scene-depth.ts` i `scene-timeline.ts`; brzmienie D-271, D-316, D-317, D-322, D-349 i D-415.
- Obok idą zadania 7, 8 i 15. Kto scala jako drugi, dołącza `main`, zachowuje obie części wpisów i powtarza testy, a swoje ruchy ogląda na postaciach i krajobrazach, które weszły w międzyczasie.
- Zadanie 7 daje „Obchodowi” drugie miejsce, po drugiej stronie rekwizytu, więc walka może się zacząć także tam. Kto z 6 i 7 scala jako drugi, ogląda walkę i w tych miejscach, najpierw lisa przy grzybie. Kto z 6 i 9 scala jako drugi, sprawdza ubrania na ruchach, które są wtedy w grze.
- Nowe decyzje tego cyklu dostają numery od D-830 do D-849.
- Ruchy walki mają własny plik danych, `src/browser/sim/data/movements-fight.ts`, dołączony do `MOVEMENTS` i `PLAYS` po jednym wierszu. Ruch, który cykl zadania 8 napisał albo narysował wcześniej, bierze się z jego gałęzi bez zmian.
- Czary „Żar” i „Szron” są w grze bez obrazu, a ich obraz robi to zadanie.
  - Czynności nazywają się w danych `ember` i `frost`. „Żar” pali zwierzę przez 4 jego tury, „Szron” spowalnia je na 2 i zabiera co drugą, od pierwszej.
  - Co skutek zrobił w turze, mówi pole tury `creatureEffects` z `burn` i `slow`; `ends` znaczy ostatnią turę skutku. Śmierć od ognia poznaje się po zdrowiu zwierzęcia po ogniu równym 0 (`creatureEffects.burn.creatureHealth`), a nie po `creatureAction` równym `null`: tak samo wygląda tura, w której zwierzę pokonała postać z „Rozbłyskiem”. W ostatniej turze walki `ends` bywa `false`, choć skutek kończy się razem z nią (`combat.ts`, `combatTurn` i `unended`).
- Przed startem i drugi raz przed scaleniem cykl czyta w dzienniku planu pozycje „zaległy ruch:” i porównuje je z czynnościami w danych gry.
- Każde scalenie do `main` od razu aktualizuje grę na serwerze.

**Kod, który już jest**

- `encounterTurns` (`src/browser/sim/run-readouts.ts`) daje całą walkę od pierwszej tury, w którejkolwiek jej minucie się zapyta: tury z wynikiem, „mapa rozwiąże się wcześniej” (`mapSolvedFirst`) albo brak ataku. Nie pamięta ostatniej odpowiedzi, a każde pytanie przeprowadza grę do końca walki, minuta po minucie. Funkcja `attack` w `saved-game.ts` przyjmuje każdą minutę końca walki, stąd ograniczenie w *To do* 1. Walka trwa zawsze 5 minut (`BALANCE.combatMinutes`).
- Ruch opisuje się danymi: `MOVEMENTS` i `PLAYS` w `src/browser/sim/data/movements.ts`, rzeczy do ręki w `THINGS` w `figures.ts`, dziś puste. Wybiera go `chooseMovement` w `src/browser/view/scene-movement.ts`. Rodzaje `hitTaken` (przyjęty cios) i `hitHeldOff` (zatrzymany cios) już są, bez ruchów. W walce scena nie zna dziś żadnej czynności: `doingOf` w `scene-picture.ts` daje wtedy `null`.
- Każda rzecz do ręki ma dwa rysunki: prosty i ukośny. Usuwa się ruch próbny tak, jak mówi komentarz w `src/browser/drawings/drawings-page.tsx`. W nim patyk zasłaniał twarz, więc kolejność rysowania ręki, rzeczy i głowy ustala każdy ruch z bronią osobno, polem `order`.
- Mag i rzemieślnik są podzieleni na części, więc jeden opis porusza oboma. Zwierzęta mają gotowe klatki: stanie z jednej, bieg, ugryzienie i upadek. Opis części ma tylko wilk, bo tylko on jest w `CREATURE_FIGURES`. Unik robi dziś w walce tylko wilk (`creatures.ts`).
- Rysunki maga 2, wilka 3, rzemieślnika 3, niedźwiedzia 2 i lisa 1 wybrał Mariusz.
- Kamera stoi dziś nieruchomo: `stage-camera.ts` i `scene-depth.ts`, horyzont na linii 80, postacie na linii 136 z 152. Przy 1,28 widać około 262 × 119 z 336 × 152 pikseli sceny, więc bez przesunięcia w bok walka przy krzaku jagód byłaby ucięta.
- Szron i drobinki światła rysuje `stage-overlay.ts` już na gotowym obrazie, więc kamera ich nie rusza. Plakietka, plakietki odkrycia i lecąca ikona są elementami strony.
- Gdzie stoi zwierzę, liczy `creaturePlace` w `scene-fight.ts`: odstęp od postaci to 2 piksele, z prawej, a z lewej, gdy klatka zwierzęcia nie mieści się w scenie. Przy większym odstępie walka przy krzaku jagód (postać na 224) przechodzi na lewą stronę, bo do brzegu zostaje tam jeden piksel klatki.
- Kapelusz leżącego maga ma dziś 19 wspólnych punktów z pyskiem wilka (prośba 241). O lisie i grzybie mówi prośba 244.
- Odkrycie może wypaść w minucie, w której rozstrzyga się walka: pierwszy pokonany wilk odkrywa swój łup (`revealedBy: { kind: "beaten", creature: "wolf" }` w `items.ts`; komentarz „The turns of an encounter resolve beaten in this minute” w `understanding.ts`).
- Zegar czyta grę co 200 ms (`TICK_MS` w `src/browser/view/clock.ts`), a klatki pomiędzy scena rysuje płynnie. Przy 16× od odczytu, który pokazał atak, do odczytu, który pokazał wynik, może więc minąć tylko 200 z około 312 ms walki. Tyle czasu na tury scena ma na pewno, niezależnie od tego, jak krótką turę da się pokazać.
- Zdrowie i kronika zmieniają się dopiero w piątej minucie, więc pasek zdrowia stoi, gdy scena pokazuje ciosy; to się nie zmienia (D-141, D-450).
- Połowa zmierzonych walk miała najwyżej 4 tury, najdłuższa 15, a dane dopuszczają 40 (definicja). Walka trwa 5 s przy 1×, około 0,6 s przy 8× i 0,3 s przy 16×. Miganie przy przyspieszeniu Mariusz przyjął: „to jest wpisane w specyfikę przyspieszenia i nie będziemy się tym przejmować”.
- Próba three.js (`a trial worktree outside the repository`) pokazuje podejście kamery i groźbę wilka. Jej ciosy są zmyślone, obraz się trzęsie, a plakietka idzie za kamerą; tego się nie przenosi. Katalog nie jest zapisany w gicie: tylko czytać, nie usuwać.

## Questions carried to cycle

- Jak zapisać w danych ruchy zwierząt: tym samym opisem co ruchy postaci, z klatkami zamiast części, czy osobno.
- Jak tura dzieli swój czas między obie strony, od jakiej długości jest za krótka, żeby ją pokazać (najkrótsza, przy której czynność da się jeszcze poznać w przeglądarce, z uwzględnieniem odczytu gry co 200 ms), i jak szybko podchodzi i wraca kamera, także gdy gracz wciśnie „Wznów” przed końcem powrotu.
- Czy kamera zbliża się naprawdę, czy scena powiększa wycinek kadru.
- Jaki odstęp dzieli postać i zwierzę poza ciosem, skoro ma usunąć oba nachodzenia z *To do* 5, a przy krzaku jagód nie ma na niego miejsca z prawej.
- Jak ikona lecąca po zebraniu trafia do postaci, a plakietka stoi nad głową, gdy kamera rusza albo wraca.
- Gdzie ograniczyć liczenie tur przy zepsutym zapisie i jak nie liczyć ich na nowo przy każdej klatce.
- Jak podzielić pliki, żeby trzymały granice długości (D-425).

## Human actions

none

## Decisions in play

Brzmienia z definicji pochodzą z *Projected foundation changes*, odcisk 6bef9e63. Obecne brzmienia są z gałęzi `task/krajobrazy-map` 28d3b3e4. Cykl wpisuje tylko zdania, które jego kod czyni prawdą, w tekst, który zastanie, i nie cofa niczego, co wpisały inne zadania.

### Co to zadanie wpisuje

#### (new) — What does the scene show of a fight?

W całości, z definicji:

> Through the minutes of a fight the scene shows its real turns one after another: each strike, kick, dodge, spell and other action the character's program picked and each action of the creature, in the order the encounter gives them and with their outcome. It reads them from a function of the simulation that gives, at the attack, the turns the fight resolves to with the program as it stands, computed anew after every change of the program, and it invents no blow; the turns take effect when D-141 says.
>
> The turns divide the time of the fight among them, so here a movement is played faster the more turns there are, and a turn too short to show is passed over. When time goes on after a change of the program in a fight, the scene goes back to the first turn that changed and shows the rest from it, or goes on without going back where that turn's time has not yet begun, and the turns still to be shown divide the time that is left. After a load in a fight, or a return to the screen of the map run, the turns divide its whole time as usual.

#### D-720 — How does the scene show what the character does?

Dziś mówi tylko: „The game's data name the prop of each resource, the thing it is gathered from in the scene, and the prop enters the game together with the resource.” To zadanie dokłada część o walce i zwierzętach; zbieranie dokłada zadanie 7, pozostałe czynności 8, ubrania 9, a broń noszoną stale 16, które wpis kończy. Dopóki „Załóż” albo „Ucisk” czeka na zadanie 8, wpis mówi o tym wyjątku. Z definicji:

> The scene shows every action of the game by a movement and a prop of its own, an action of a fight that uses no thing, as „Kopnij” and „Odskocz”, by a movement alone, […] so that a player who reads no word tells one action from another at 1×. The game's data name the movement of each action and the prop of each action that has one, […] a movement for each thing a creature does and a picture of each item worn or held in the hand, and each of these enters the game together with them.

#### D-316 — What does the scene show, and from what does it draw?

Wśród tego, z czego scena rysuje, dochodzą tury: „from the game state, its previous reading, the events and the turns of a fight the simulation returned”. Drugi akapit, od „What attacks the character stands beside the mage” z szamotaniną, ustępuje brzmieniu z definicji:

> What attacks the character runs in from the right edge of the frame and stands on the right of the character, facing it, or on its left where the character stands at the right edge, and the character turns toward it. A defeated creature falls where it stood and is gone, and where a discovery or a completion comes in that game minute it lies on the last image of the moment and is gone when the moment ends; a creature that departs runs off to the right edge it came from and stands on no such image; after a death of the character, or the solving of the map before the fight is resolved, the creature stays beside the character, standing still.

Znikają zdania „The scuffle pictures no single blow.” i „the spells of combat stay in the scuffle with no flash of their own”, a z nimi miejsca o szamotaninie w *Verification*, *Rationale* i *Rejected*.

Trzy zdania, których definicja nie zmienia, przeczyłyby nowej walce, więc cykl wyłącza z nich walkę:

- „its movements at a beat of their own that does not follow the pace” dostaje dopisek „, those of a fight apart, whose turns divide its time”;
- w *Verification* naruszenie „a blow shown by a flash or a mark of its own” zmienia się w „a blow the turns of the fight do not hold”, a „the beat of the frames following the pace” dostaje dopisek „outside a fight”; znika też zgodny przykład „a spell of combat leaving no flash in the scuffle”;
- „a creature that departs runs off to the right edge it came from” dostaje dopisek „, or is blown off to it where a spell drove it away”.

#### D-317 — How long do the scene's effects last?

„such as bending through a gathering or the scuffle through a combat” traci szamotaninę na rzecz „a turn of a fight”. Do ostatniego akapitu dochodzi:

> the blows and spells of a fight flash at most three times in a second; under the setting for reduced motion […] the movements […] of a fight stand still as pictures.

W *Verification* i *Rationale* cykl poprawia czas wbiegania: 300 ms podzielone przez tempo. O odbieganiu zostaje bez zmian.

#### D-322 — What does the scene show while time stands still?

„the scuffle begins at „Wznów”” zmienia się w „the turns of the fight begin at „Wznów””, a „nothing but the effect moves while it plays” w „nothing but the effect, and a camera going back from a fight, moves while it plays”. Dochodzi akapit:

> Where one of these moments finds the camera still closer from a fight, the one it ends included, the camera goes back to its usual distance (D-349) together with the effect, and the last image stands at that distance.

#### D-349 — What size is the scene on the screen of a map run?

Dziś ostatni akapit kończy się słowami „while the characters, the creatures, the campfire and the props keep equal pixels.” Z definicji dochodzi:

> In a fight the camera of the scene comes closer, up to 1.28 times, and goes back when the fight ends, and until it is back a pixel of any picture in the scene may take an uneven number of pixels of the screen. […] while the characters, the creatures, the campfire and the props keep equal pixels whenever the camera does not stand closer. The frost and the badge over the head do not move with the camera, and under the system's setting for reduced motion the camera stays where it is.

#### D-532 — Which memories outside the game state does the browser view draw the game from?

Ostatni akapit zaczyna się dziś od „The scene also draws from where a thing it draws stands”. Z definicji:

> The scene also draws from the turns of a fight a function of the simulation computed from the game state, from which of them have had their time and from what moment the rest divide the time that is left, from where a thing it draws stands and how far its movement has gone, from whether its pictures have loaded, and from whether the browser can draw it.

#### D-141 — When do combat turns take effect?

Zdania wiążące się nie zmieniają. W *Rationale* przestają być prawdą słowa „the cost is reading the actions afterwards instead of watching them unfold”, bo gracz ogląda tury, zanim zapadną ich skutki.

#### scene-picture-coverage (niezmiennik)

Dziś mówi tylko o zasobach. To zadanie dokłada czynności walki i zwierzęta, a niezmiennik kończy zadanie 16. Z brzmienia definicji:

> Every action other than „Zbierz” and „Obchód”, every resource, every creature and every item worn or held in the hand that the game's data hold names in those data a picture for the scene that no other of them names.

#### D-271 i D-415

Plan przypisuje temu zadaniu ich części, ale obowiązujące zdania już są we wpisach: D-271 mówi, że własne rysunki gry są źródłem obrazków rzeczy, a D-415 zawiera „A thing with no picture in the scene, such as the prop of a new action or a new resource, the maker draws”. Zdanie definicji o ruchu dorysowanym do postaci z paczki nie ma już czego dotyczyć, bo żadnej postaci ani zwierzęcia z paczki w scenie nie ma. W D-271 cykl poprawia tylko wzmiankę o szamotaninie poza zdaniami wiążącymi. Kurz po chybieniu zostaje z paczki Smoke & Fire, więc jej nazwa też.

### Czego to zadanie się trzyma

- D-04: „The browser view draws the game only from the game state, the game's content data, […] and, for the scene and the chronicle, its previous reading of the game state and the events the simulation returned […] and from the memories that the decision D-532 names”.
- D-18: „The game's content — game maps, items, creatures, character skills and their numbers — stands in data files.”
- D-140: „Combat goes in turns, the sides exchanging one action each, and the side that attacked strikes first […] An exception […] is the character with „Rozbłysk” bought: it acts first in every turn of the encounter”.
- D-146: „The current data limits an encounter to 40 combat turns, each an exchange with at most one action of each side”.
- D-147: „A creature's blow that takes no health, its whole damage taken by a shield or by the waiting reduction (D-144), reads in the paragraph „{creature} gryzie: cios zablokowany””.
- D-318: „At every other action, and in a fight, it stays where it stands.”
- D-320: „in combat neither an icon nor words do” (nad głową w walce nie stoi plakietka).
- D-415: „A drawing the human chose is not changed without the human, also where it is hardly seen by night.” i „A movement drawn for a character or a creature whose drawing the human chose enters the game without asking the human again; the request of the change shows it in motion, and the human may have it changed.”
- D-425: „A function holds at most 200 lines of code and a file at most 800”.
- D-554: „Automatic tests hold what the scene is to show, and an agent looks at its appearance in a real browser, in a scene the graphics card draws.”
- D-582 (z `main` 6f6a61a5): „„Żar” sets the creature burning, taking a base 3 of its health a turn for a base 4 of its turns, and „Szron” sets it slowed for a base 2 of its turns”.
- D-600: „The page shows everything the game's data give the scene to draw, and a change that brings a new kind of drawing of the scene adds it to the page.”
- D-622: „No standing thing, wall or far strip of a layout covers a character, a creature, the campfire or a prop at any place where the scene puts one”.
- D-710: „Given less time than its length, the whole movement goes faster, and given more it goes no slower; one that does not repeat stands on its last image for as long as what the character does goes on.”
- D-711: „The scene puts the figure of a described movement (D-710) together from the part drawings of its archetype, moved by whole pixels and turned by quarter turns alone […] An animal takes from a description what its own frames allow. A figure that lacks a drawing the movement needs looks as it does with no movement, never half drawn.”

## Settlements to record

Candidates: 15 shown, 12 accepted — 2026-12-23

Wiersze 1 i 2 powtarzają wybór między pokazanymi drogami. Wiersze 3–11 to propozycje agentów, które przyjął doradca dnia za Mariusza, 2026-12-23: „Propozycje W1–W6, M1–M5 i R1–R5 oraz cytat z dokumentu zadania 2 przyjęte.” Mariusz sam potwierdził tylko wiersz 2 (Q4). Dwunasty przyjęty wiersz, o stroju dorysowanym rzemieślnikowi z paczki, wypadł, bo tej postaci nie ma już w grze.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Gdy żadna tura nie zajdzie, bo mapa rozwiąże się w trakcie walki, i, poza zwierzęciem, które traci turę (Q9), przed ciosem w każdej turze walki tak krótkiej, że ruchy nie wypełniają jej czasu, obie strony grożą sobie: zwierzę kołysze się z opuszczoną głową i szczerzy zęby, postać stoi w gotowości. | decision | Q2 i Q7 | Zostawiłby zwierzę jako nieruchomą klatkę, pokazał ciosy, których nie było, albo rozegrał walkę na początku i kazał obu stronom czekać. |
| 2 | Postać trzyma na czas uderzenia tę rzecz, którą uderza. | decision | Q4 | Dałby jej zawsze patyk albo sam ruch ręki. |
| 3 | Upadek pokonanego zwierzęcia kończy się przed efektem odkrycia albo rozwiązania mapy, a gdy na upadek zabrakło czasu, zwierzę od razu leży. | sentence of D-316 | To do 4; propozycja W2 | Grałby upadek razem z efektem, choć D-322 pozwala ruszać się wtedy tylko efektowi i kamerze, albo pominął leżące zwierzę przy szybkim tempie. |
| 4 | Od scalenia tego zadania nowa czynność, także poza walką, nie przechodzi testów bez własnego obrazu, a na tymczasowej liście wyjątków stoi tylko to, co jest winne zadanie jeszcze niescalone. | data or code: test obrazów czynności | To do 9; propozycja W3 i „Test z zadania 6 ma objąć także te zaległości, bez stałej listy wyjątków.” (doradca dnia za Mariusza, 2026-12-23) | Pilnowałby samych czynności walki albo dopisywał nowe czynności do listy wyjątków. |
| 5 | Gdy tur jest mało, ruch nie zwalnia poniżej własnego rytmu. | decision | To do 2; propozycja W4 | Rozciągnąłby jedną turę na całe 5 s. |
| 6 | Ugryzienie, które nie odbiera zdrowia, wygląda w scenie inaczej niż to, które odbiera. | decision | To do 4; propozycja W4 | Pokazałby to samo ugryzienie, choć tarcza zatrzymała cały cios. |
| 7 | Obraz sceny nie trzęsie się przy ciosach. | guidelines: styleguide | To do 7; propozycja W4 | Przeniósłby trzęsienie obrazu z próby three.js. |
| 8 | Kamera zbliża się w walce i wraca w takim samym czasie zegarowym przy każdym tempie. | sentence of D-349 | To do 7; propozycja W5 | Przyspieszyłby kamerę razem z tempem, więc przy 16× obraz by skakał. |
| 9 | Przy ataku, który jest odkryciem, kamera rusza dopiero po „Wznów”. | sentence of D-322 | To do 7; propozycja W5 | Pokazałby plakietkę odkrycia na obrazie z bliska. |
| 10 | Wbieganie zwierzęcia skraca się z tempem gry. | sentence of D-317 | To do 2; propozycja W5 | Dałby wbieganiu stałe 300 ms, czyli przy 8× połowę walki. |
| 11 | „Ucisk” pokazuje opatrunek albo okład, którego używa. | decision | To do 3; propozycja W6 | Pokazałby sam ruch rąk, taki sam dla obu rzeczy. |

## Out of scope

- Ruchy zbierania, test przesunięcia figury o całe punkty i usunięcie nieużywanego `LegsPosture`: zadanie 7.
- Ruchy i rekwizyty pozostałych czynności, ruch „Załóż” i rysunki rzeczy do leczenia: zadanie 8.
- Ubrania widoczne na postaci: zadanie 9. Broń w ręce widoczna stale: zadanie 16. Następcy dzisiejszego kurzu i innych rzeczy z paczek: zadanie 15.
- Zmiana wybranych rysunków postaci i zwierząt.
- Zasady walki, jej liczby, kronika i pasek zdrowia.

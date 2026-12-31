---
title: "Tusze i mięso — kucharz oprawia pokonane zwierzęta na mapie i w obozie"
status: draft
created: 2026-12-29
updated: 2026-12-30
tags: [zadanie]
related: notes of the author's backlog (the project, its plan and definition, two earlier tasks)
---

# Tusze i mięso — kucharz oprawia pokonane zwierzęta na mapie i w obozie

Status: ready for cycle
Project relation: plan item: plan_projektu_6_loop2.md — tusze-i-mieso
Defect introduced by: none

## Description

### Need

- Cel zadania w planie: „Postać przynosi z walki tuszę wilka albo niedźwiedzia, która zajmuje 5 miejsc w plecaku i w skrzynce, gdy tusza stoi na liście „Wynieś”, a kucharz oprawia ją na mięso na mapie albo w obozie, sam też może polować, a oprawianie rozwija umiejętność kucharza.”
- Pokonane zwierzę zostawia dziś skórę, kły albo futro, a nic do jedzenia, więc walka nie karmi obozu.

### To do

Liczby są wartościami początkowymi w danych gry; ostateczne ustawia zadanie 15 planu.

1. **Miejsca.** Plecak i skrzynka liczą zajęte miejsca, a nie sztuki. Tusza zajmuje 5 miejsc, każda inna rzecz 1.
   - Tak samo liczą się: wolne miejsca przy zbieraniu, łupie, wytwarzaniu i gotowaniu, listy „Zabierz” i „Wynieś”, limity wejścia i wyjścia mapy, komplet przy „Czekaj na komplet” oraz warunek „Wolne miejsca w plecaku”.
   - Tusza mieści się cała albo wcale. Gdy tusza z listy się nie mieści, następne pozycje listy dalej zajmują to, co zostało.
   - Liczniki plecaka i skrzynki oraz pasek zapełnienia skrzynki pokazują zajęte miejsca. Szczegóły tuszy mówią „zajmuje 5 miejsc”. „Zapas” i „Zapas w skrzynce” dalej liczą sztuki. Ostrzeżenie o limicie wejścia brzmi „mapa wpuszcza najwyżej {n} miejsc”.
2. **Tusze.** Nowe rzeczy „tusza wilka” i „tusza niedźwiedzia”, liczone w sztukach. Pokonany wilk albo niedźwiedź zostawia zawsze jedną. Lis nie zostawia żadnej, więc pierwsze mięso daje wilk na „Las — wataha” albo „Zbocze”, a nie „Las — głębiej”, gdzie napada lis.
   - Tusza wpada do plecaka tylko wtedy, gdy stoi na liście „Wynieś” tego przejścia, a w plecaku jest ich mniej, niż lista mówi. Dotyczy to każdej postaci, także kucharza.
   - Ta sama zasada działa w przejściu ręcznym, w pętli, w 12 próbach oceny programu i w przyrządzie do pomiaru: każde czyta listę „Wynieś” swojego programu, ustaloną na początku przejścia.
   - Skóra, kieł i futro wpadają jak dziś, przed tuszą.
   - Tusza z listy, na którą nie ma 5 wolnych miejsc, przepada. Gdy wśród straconych łupów jest tusza, kronika pisze „za mało miejsca w plecaku” zamiast „plecak pełny”. O tuszy, której lista nie chce, kronika milczy.
   - Tusze, mięso i suszone mięso nie wchodzą ze skrzynki na mapę, na której karmi się innych jedzeniem z miejsca („Las — rozstaje”), ani na mapę, która wymaga potrawy („Las — młodnik”, „Zbocze — hala”).
3. **Oprawianie.** Nowa czynność „Opraw — {tusza}” w grupie „Żywność”, zaraz po „Ugotuj w garnku”, a przed „Nakarm”, trwa 20 minut. Umie ją tylko kucharz; u innych stoi wyszarzona z powodem „robi to kucharz”.
   - Nie wymaga ognia ani narzędzia. Bez tuszy w plecaku powód brzmi „brakuje 1 × tusza wilka”.
   - Opis czynności mówi, że tuszę trzeba najpierw wpisać na listę „Wynieś”.
   - W ręcznym przejściu, gdy program ma regułę „Opraw”, a tej tuszy nie ma ani na liście „Wynieś”, ani na „Zabierz”, reguła dostaje istniejący znak reguły, która nie ruszy. Objaśnienie mówi, że tuszę trzeba wpisać na listę „Wynieś” i że zadziała to od następnego przejścia. Znak patrzy na listę w programie, więc po dopisaniu tuszy znika od razu.
   - Tusza znika na końcu, razem z pojawieniem się mięsa. Napaść przerywa oprawianie bez straty tuszy, a następne trwa znów pełny czas.
   - Tusza wilka daje 3 sztuki mięsa, a niedźwiedzia 5, więc bez gałęzi drzewa mięso zawsze mieści się w miejscu po tuszy.
4. **Mięso.** „Mięso” jest jedno, z wilka i z niedźwiedzia takie samo, i jest surowe: nikt go nie je. Każda postać suszy je czynnością „Wytwórz”, tak jak jagody, na mapie i w obozie.
   - Z 1 mięsa powstaje w 5 minut 1 „suszone mięso”, które daje 50 sytości i je się 5 minut.
   - Suszenie i jedzenie rozwija „Jedzenie”, a jego gałęzie działają jak przy suszonej jagodzie. Suszone mięso nie jest potrawą: nic nie spowalnia i nie przerywa działania zjedzonej potrawy.
   - Potrawa mięsna z przepisu przychodzi z zadaniem 18.
5. **Drzewo „Oprawianie”**, umiejętność tylko kucharza. Rośnie o 1 od każdej skończonej czynności „Opraw”, bez względu na liczbę sztuk. Progi 2, 5, 10, 17 dają 4 punkty, a całe drzewo kosztuje 6, czyli punkty kupują 67%.
   - Od poziomu 1 „Szybkie oprawianie”, ceny 1, 1, 1: −4 minuty oprawiania na stopień.
   - Od poziomu 2 „Dokładne cięcie”, ceny 1, 2: +15 punktów procentowych szansy na jedną sztukę mięsa więcej, losowanej raz na oprawienie, z własnego generatora.
   - Dodatkowa sztuka, na którą nie ma miejsca, przepada bez wpisu w kronice, jak nadmiarowa porcja przy gotowaniu.
6. **Pierwszy kawałek, bez zmiany gry.** Zanim dojdzie oprawianie, znikają cztery zasady zapisane podwójnie. Dwie pierwsze to lista rzeczy, które czynność w obozie zabiera (`waited-things.ts` powtarza cenę z `actionPrice` w `program.ts`), i pytanie, czy wynik zmieści się w skrzynce (osobno w wytwarzaniu i w gotowaniu). Dwie następne odłożył do tego zadania przegląd po mapie kucharza (the author's note ramy_mechanik_loop2, „Znane powtórzenia”); po naprawie ich wiersze stamtąd znikają:
   - Ręczna lista rzeczy, których nie wolno wnieść na mapę z karmieniem (`keepsOut` w `src/browser/sim/data/map-rows-cook.ts`), i taka sama lista na dwóch mapach, które wymagają potrawy („Las — młodnik” w `map-rows-orders.ts`, „Zbocze — hala” w `map-rows-ore.ts`). Listę wylicza kod z danych rzeczy albo sprawdzenie w `src/browser/sim/data/map-checks.ts` pilnuje każdej takiej mapy. Samo „jest jedzeniem” nie wystarczy, bo zakaz obejmuje też tusze i surowe mięso (punkt 2). Zmienia to D-1092 i D-1290, które dziś każą dopisywać jedzenie ręcznie.
   - Dwie ręczne listy czynności, które biorą rzecz z plecaka: `TAKE_FROM_BACKPACK` w `src/browser/view/rule-picks.ts` i `USES_BACKPACK` w `src/browser/view/scene-gathering.ts`. Widok czyta to z ceny czynności (`src/browser/sim/action-price.ts`) albo z tabeli, w której brak wpisu jest błędem typów. Bez tego „Opraw” trzeba by dopisać w obu, a pominięcia nic nie zgłosi.
7. **Obóz.** Do programu obozowego wchodzi „Opraw — {tusza}”, na końcu listy czynności, z opisem, który mówi o skrzynce.
   - Tusza schodzi ze skrzynki, a mięso trafia do skrzynki. „Zostaw co najmniej” działa także dla tusz oraz surowego i suszonego mięsa.
   - Suszenie mięsa wymaga w obozie palącego się ogniska, jak każde wytwarzanie, ale głód go nie zatrzymuje. Inaczej głodna postać stałaby przy skrzynce pełnej surowego mięsa. „Działa mimo głodu” jest cechą przepisu w danych, a nie nazwą mięsa w zasadach.
   - Głód ani zgaszone ognisko nie zatrzymują oprawiania. Postać, która nie jest kucharzem, pomija tę regułę.
   - Karta postaci mówi „W obozie · robi: mięso”, a raport po powrocie wymienia zrobione mięso i wprawę w oprawianiu.
   - Postać bez programu obozowego je suszone mięso jak zwykłe jedzenie, a surowego nie rusza.
8. **Odkrycia.** Pierwszy pokonany wilk odsłania tuszę wilka, pierwszy pokonany niedźwiedź tuszę niedźwiedzia, każdy z nich także mięso i suszone mięso, a spotkanie kucharza „Opraw” i drzewo „Oprawianie”. Dopóki gracz nie zna żadnej tuszy, „Opraw” stoi w wyborze wyszarzone z powodem „nie znasz jeszcze celu”. Kto ma to już za sobą, dostaje je przy wczytaniu zapisu.
9. **Wybór w regule.** Tusze i surowe mięso mają rodzaj „Materiały”, suszone mięso „Jedzenie” i działa tu jak suszona jagoda. Szczegóły mięsa mówią „Skąd: Opraw (1 tusza wilka)” i, w osobnej linii, „Skąd: Opraw (1 tusza niedźwiedzia)”.
10. **Ikony.** Tusza wilka, tusza niedźwiedzia, mięso i suszone mięso dostają gotowe rysunki, które czekają w `.claude/skills/loop2-scene-art/reserved_icons.md`; ich wpisy znikają z tej listy. „Opraw” dostaje nowy rysunek tasaka według zasad tego skilla, na polu „Ogień i jedzenie”, jak „Ugotuj”.
11. **Ruch.** Przy oprawianiu kucharz pochyla się z nożem w ręce, tak samo przy każdej tuszy; nóż to istniejący rysunek kamiennego noża, a tuszy nie widać.
12. **Zapis gry i numery.** Nowe rzeczy, umiejętność i generator wchodzą do nowej wersji zapisu: pierwszej wolnej na `main`, a walka bierze 47. Nowe decyzje biorą numery od D-1310 do D-1329.
13. **Przyrząd do pomiaru balansu** działa z rzeczami, które zajmują więcej niż jedno miejsce, a jego dotychczasowe wyniki się nie zmieniają.

### Acceptance criteria

- Przejście na mapie i pomiar programu wzorcowego bez tuszy na liście „Wynieś” dają z tego samego ziarna ten sam wynik co przed zmianą.
- Ocena programu z tuszą na liście „Wynieś” i regułą „Opraw” daje z danego ziarna ten sam przebieg co przejście tego programu z tego ziarna.
- Kucharz z jedną tuszą na liście „Wynieś”, który oprawia każdą na miejscu, w jednym przejściu zabiera tuszę także z następnego pokonanego wilka.
- Głodna postać w obozie, która ma w skrzynce tylko surowe mięso, regułę suszenia i palące się ognisko, suszy mięso i potem je zjada.

### Questions to settle

Odpowiedzi doradcy dnia z 2026-12-30, wszystkie za Mariusza, niepotwierdzone przez niego:

- 15. Czy lis zostawia tuszę, skoro po przebudowie walki to on napada na „Las — głębiej”, gdzie spotyka się kucharza?
  - Answer: a — nie, jak w pytaniu 9; pierwsze mięso daje wilk na „Las — wataha” albo „Zbocze”. Słaby punkt: na mapie, na której poznaje się kucharza, 6–9 walk w przejściu nadal nic nie daje.
  - Not chosen:
    - b — tusza lisa z 2 sztukami tego samego mięsa — rzecz i rysunek więcej, a najłatwiejsze zwierzę karmi obóz; usunięcie później: średni koszt.
  - Source: Mariusz, 2026-12-30, „a”
- 16. Czy drzewo „Oprawianie” zaczyna od dwóch gałęzi, bez „Skórowania” (oprawiona tusza daje też skórę albo futro)?
  - Answer: a — tak, dwie; zmienia to drzewo z pytania 6. Słaby punkt: drzewo jest małe i ma same liczby, a „Skórowanie” było jego najciekawszą nagrodą.
  - Not chosen:
    - b — trzy gałęzie — oprawiający kucharz podwaja skóry, więc liczby ubrań trzeba sprawdzić przy pomiarze; usunięcie później: średni koszt.
  - Source: Mariusz, 2026-12-30, „może być a”
- 17. Czy pominąć dwie podpowiedzi w edytorze programu: znak przy regule „Opraw” bez tuszy na liście „Wynieś” i otwieranie grupy „Żywność” po warunku o tuszy albo surowym mięsie?
  - Answer: b — znak zostaje, bo inaczej reguła nie rusza bez wyjaśnienia; otwieranie grupy wypada. Słaby punkt: jeszcze jeden powód w mechanizmie ostrzeżeń.
  - Not chosen:
    - a — pominąć obie — kto nie przeczyta opisu czynności, nie dowie się, czemu reguła nie rusza.
    - c — zostawić obie — najwięcej pracy.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-30, „3 b”
- 18. Kto rysuje ikonę „Opraw” i jaki nóż trzyma kucharz?
  - Answer: a — wdrożenie rysuje tasak w stylu gry i pokazuje go w PR, a w ręce jest istniejący kamienny nóż. Sam tasak wybrał Mariusz (pytanie 4). Słaby punkt: Mariusz zobaczy ikonę dopiero w PR.
  - Not chosen:
    - b — najpierw 2–3 próby do wyboru — opis czeka na wybór.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-30, „4 a”

Rozstrzygnięte wcześniej, w planie:

- Czy kucharz, który oprawia zwierzę na miejscu, też musi mieć tuszę na liście „Wynieś”?
  - Answer: Tak, bo tusza wpada do plecaka tylko z tej listy, a wyjątku dla kucharza nie ma.
  - Source: `plan_projektu_6_loop2.md`, „Open questions”; `definicja_projektu_6_loop2.md`, D-480

Odpowiedzi Mariusza, przekazane przez doradcę dnia:

- 1. Co się robi z mięsem, zanim gracz pozna potrawę mięsną?
  - Answer: b — surowego nikt nie je; trzeba je ususzyć albo ugotować. Suszy każda postać, jak jagody, także w obozie. Ugotować znaczy: potrawa mięsna z przepisu, od zadania 18 (odczytanie doradcy dnia). Słaby punkt: dwie rzeczy więcej i jedna czynność więcej, zanim walka nakarmi.
  - Not chosen:
    - a — można je zjeść od razu — surowe mięso byłoby zwykłym jedzeniem.
    - c — czeka na potrawę — do zadania 18 mięso nic by nie dawało.
  - Source: Mariusz, 2026-12-29, przez doradcę dnia: „b - albo ususzyć, albo ugotować”
- 2. Co kucharz rozwija przy oprawianiu?
  - Answer: b — osobne drzewo „Oprawianie” bez „Przynęty”; ona czeka na liście pomysłów. To świadoma zmiana zdania: Mariusz wcześniej wybrał a, a to drzewo odrzucił, i wie, że „Przynętę” można dołożyć później. Słaby punkt: żadna gałąź nie zmienia sposobu pisania programu, więc D-770 dostaje wyjątek do powrotu „Przynęty”.
  - Not chosen:
    - a — z „Przynętą” — zmienia zasadę, kiedy zwierzę może napaść, zaraz po przebudowie walki.
    - c — rośnie „Gotowanie” — kucharz nie ma nic własnego z oprawiania.
  - Source: Mariusz, 2026-12-29, przez doradcę dnia
- 3. Jeden rodzaj mięsa czy dwa?
  - Answer: b, na razie — jedno „mięso” i jedno „suszone mięso”, z niedźwiedzia więcej sztuk. Podział na rodzaje może wrócić. Słaby punkt: potrawy „gulasz z wilka” i „pieczeń z niedźwiedzia” robiłoby się z tego samego mięsa; ich nazwy i skład rozstrzyga zadanie 18.
  - Not chosen:
    - a — mięso wilka i mięso niedźwiedzia — dwie rzeczy i dwie suszone więcej do noszenia i ustawiania.
  - Source: Mariusz, 2026-12-29, przez doradcę dnia: „na razie b”
- 4. Które ikony?
  - Answer: 1a, 2a, 3a, 4a, 5a, 6a, czyli obrazki z gotowego zbioru; hak z 6a czeka razem z „Przynętą”. Później tego samego dnia Mariusz wybrał dla całej gry własne kolorowe rysunki w pikselach, a wśród nich nowe rysunki obu tusz, mięsa (stek) i suszonego mięsa (`zadanie_loop2_spojne_ikony.md`, pytania 1, 3, 11 i 13), więc obowiązuje punkt 10; z tej odpowiedzi zostaje tasak przy „Opraw”. Słaby punkt: głową wilka gra pokazuje też żywego wilka, a nie wszystkie ikony się Mariuszowi podobają.
  - Not chosen:
    - tusza wilka: siedzący wilk — wygląda jak pies; żebra
    - tusza niedźwiedzia: pysk niedźwiedzia; żebra
    - mięso: stek; udziec
    - suszone mięso: kiełbasa — to nie suszone mięso; wianek kiełbasek
    - oprawianie: nóż
    - przynęta: róg myśliwski; wnyki
  - Source: Mariusz, 2026-12-29, przez doradcę dnia: „niech będą tak jak proponujesz, nie wszystkie mi się podobają, ale to zawsze będzie można łatwo zmienić kiedyś”

Odpowiedzi doradcy dnia, wszystkie za Mariusza, niepotwierdzone przez niego, 2026-12-29:

- 5. Czy dzielimy zadanie na dwa?
  - Answer: a — tak; drugą mapę kucharza i przepis na potrawę mięsną bierze zadanie 18 planu. Słaby punkt: do tego czasu mięso jest tylko zwykłym jedzeniem.
  - Not chosen:
    - b — jedno zadanie — tusze, udźwig i spiżarnia czekają na pierwszą mapę kucharza.
  - Source: doradca dnia, „5 a”
- 6. Jakie liczby na początek?
  - Answer: a — wilk 3 mięsa, niedźwiedź 5, oprawianie 20 minut, drzewo jak w punkcie 5. Sytość 40 i 60 dotyczyła mięsa jedzonego na surowo; po odpowiedzi 1 b obowiązują liczby z punktu 4, na prośbę doradcy. Suszone mięso daje 50 sytości, a nie 75, żeby pieczone z zadania 19 (95) było wyraźnie lepsze. Słaby punkt: tusza wilka zajmuje tyle co 5 suszonych jagód (375 sytości), a daje 150; niedźwiedzia daje 250, czyli o dwie trzecie więcej niż wilk.
  - Not chosen:
    - b — dwa razy więcej mięsa — mięso z niedźwiedzia nie mieści się w miejscu po tuszy.
  - Source: doradca dnia, „6 a”; 50 zamiast 75: Mariusz, 2026-12-29, przez doradcę dnia, „ok, samo lepsze sycenie, działanie dla pieczeni z przepisu”, przy pytaniu 1 opisu `ruszt_loop2.md`; zmianę w tym opisie przyjął doradca dnia za Mariusza
- 7. Ile tusz zabiera postać z listy „Wynieś”?
  - Answer: a — tyle, ile mówi lista; kolejna wpada, gdy w plecaku jest ich mniej. Słaby punkt: kto wpisze 1, nie zabierze drugiej.
  - Not chosen:
    - b — każdą, na którą jest miejsce — nadmiarowe zajmują po 5 miejsc i przepadają na końcu przejścia.
  - Source: doradca dnia, „7 a”
- 8. Co odsłania tuszę i oprawianie?
  - Answer: a — tuszę i mięso pierwsze pokonane zwierzę danego rodzaju, a oprawianie z drzewem spotkanie kucharza. Słaby punkt: kto minął kucharza, widzi tuszę, z którą nikt nic nie robi.
  - Not chosen:
    - b — wszystko pierwsza tusza w plecaku — nieznanej rzeczy nie da się wpisać na listę, więc tusza nigdy by nie wpadła.
  - Source: doradca dnia, „8 a”
- 9. Czy lis też zostawia tuszę?
  - Answer: a — nie. Słaby punkt: wyjątek od zdania definicji o tuszy pokonanego zwierzęcia.
  - Not chosen:
    - b — tak, z własnym mięsem — dwie rzeczy i dwie ikony więcej, a żadna przyjęta potrawa ich nie używa.
  - Source: doradca dnia, „9 a”
- 11. Czy na mapę „Las — rozstaje” można wnieść ze skrzynki tuszę i mięso?
  - Answer: a — nie, tak jak innego jedzenia; listę uzupełnia zadanie 6, bo wchodzi po zadaniu 5. Słaby punkt: rzecz do pilnowania między dwoma zadaniami.
  - Not chosen:
    - b — tak — definicja mówi o jedzeniu z tej mapy, więc trzeba by ją zmienić.
  - Source: doradca dnia, „11 a”
- 12. Czy głód zatrzymuje w obozie suszenie mięsa? Pytanie po odpowiedzi 1 b.
  - Answer: a — nie zatrzymuje, tak jak gotowania; palące się ognisko dalej jest potrzebne. Słaby punkt: wymagało zmiany zdania definicji (D-1004) i jej ponownego przyjęcia.
  - Not chosen:
    - b — zatrzymuje, jak każde wytwarzanie — obóz z samym surowym mięsem staje.
  - Source: doradca dnia, „12 a”; Mariusz, 2026-12-29, przez doradcę dnia: „tak”, także na zmianę zdania w definicji
- 13. Czy przy oprawianiu widać tuszę?
  - Answer: a — nie, kucharz pochyla się z nożem w ręce, zgodnie z D-720. Słaby punkt: z samego obrazu nie wiadomo, co kroi.
  - Not chosen:
    - b — tusza leży przed nim — wyjątek od D-720, nowy rysunek i kod sceny, a tusza może zasłonić ognisko albo zasób.
  - Source: doradca dnia, „13 a”
- 14. Czy suszone mięso dalej daje 50 sytości, skoro ruszt odłożono?
  - Answer: a — 50, jak dziś; pomiar na końcu projektu (zadanie 15) to sprawdza. Słaby punkt: do powrotu rusztu suszone mięso syci słabiej niż suszona jagoda.
  - Not chosen:
    - b — 75, jak suszona jagoda — gdy ruszt wróci, liczbę trzeba obniżyć.
  - Source: doradca dnia, „2 = a”, za Mariusza, niepotwierdzone, 2026-12-29
- Rzeczy przyjęte bez wariantów: oprawianie bez noża i ognia, przerwane napaścią bez straty tuszy; liczniki w miejscach, „Zapas” w sztukach; w obozie wszystko przez skrzynkę, z „Zostaw co najmniej”; polowanie to zwykłe napaści; wyniki pomiaru bez zmian.
  - Answer: Zgoda.
  - Source: doradca dnia, „Lista rzeczy przyjętych bez wariantów pasuje.”

## Context

- Rusza po scaleniu walki (`zadanie_loop2_walka_z_zapowiedzia.md` razem z `zadanie_loop2_reakcje_zwierzat_w_walce.md`, gałąź `task/walka-z-zapowiedzia`), nowych map maga i przeglądu porządku po tym etapie, bo tusze pochodzą ze zwierząt, które walka zmienia.
- Kod i decyzje sprawdzone 2026-12-30 na `main` 089ac980d i na gałęzi walki c051d3b14; z `main` porównuje opis pierwszy krok cyklu.
- Zadanie `udzwig_loop2.md` (PR 311) dało gałąź „Mocne plecy”: plecak ma od 15 do 23 miejsc, z nosidłem 28. Plecak i skrzynka dalej liczą sztuki, więc punkt 1 zostaje do zrobienia. W 15 miejscach mieszczą się 3 tusze, w 28 pięć.
- Walka nie zmienia łupu: wilk zostawia skórę i kieł, niedźwiedź futro, lis nic. Zmienia mapy: lis napada na „Las — głębiej” I–IV, a wilk na „Las — jar” I–III; na pozostałych mapach z napaścią zostają wilk albo niedźwiedź.
- Kucharza spotyka się na „Las — głębiej”. Otwiera ona „Las — wataha” i „Zbocze”, gdzie napada wilk, a wataha otwiera „Las — matecznik” z niedźwiedziem. Tuszę przynosi stamtąd każda postać, a kucharz oprawia ją w obozie albo sam idzie na taką mapę.
- Pięć pytań z `ramy_mechanik_loop2.md`:
  1. Rodzaj: przepis (1) i umiejętność (5); schowek (3) dostaje rozmiar rzeczy.
  2. W danych: miejsca rzeczy, łup, mięso z tuszy, czas, drzewo. W kodzie: liczenie miejsc, tusza tylko z listy „Wynieś” i czynność „Opraw”, bo te trzy zasady gracz widzi.
  3. Nowa reguła: „Zapas tuszy co najmniej 1 → Opraw”, na mapie i w obozie.
  4. Uczą tego mapy z wilkiem, najpierw „Las — wataha”: kto chce tuszy, zostawia na nią 5 miejsc. Mapa, której bez mięsa nie da się przejść, przychodzi z zadaniem 18.
  5. Zastępuje ręczne listy z punktu 6 *To do*; żadnej mechaniki nie usuwa.
- Szczegóły, których nie ma w pytaniach (powody, kolejność łupu, miejsca w grupach, podpowiedzi, kronika, ruch), są propozycją autora opisu; przyjmuje się je razem z całym dokumentem.
- Rachunek jedzenia z danych gry, bez uruchamiania jej: sytość spada o 0,6 na minutę i nie przekracza 100. Suszone mięso z wilka (3 × 50 = 150) starcza na 250 minut, z niedźwiedzia (5 × 50 = 250) na 417. Świeża jagoda daje 25, suszona 75 z 3 świeżych. Postać głoduje poniżej 30, więc kto je przy 30, wykorzysta najwyżej 70: z suszonej jagody 70, a z suszonego mięsa całe 50. Suszone mięso syci więc słabiej niż suszona jagoda, a niedźwiedź wygrywa z wilkiem liczbą sztuk. Więcej niż 5 sztuk z tuszy nie zmieściłoby się w miejscu po niej.
- Łup wchodzi do plecaka w `lootBeaten` w `src/browser/sim/loot.ts`. Sztuki liczą dziś `backpackCount` w `src/browser/sim/character.ts` i `pieceCount` w `src/browser/sim/trip.ts`; listy przycina `clipTrip` w tym samym pliku. Czytają je też `src/browser/sim/camp-pick.ts`, `camp-landing.ts`, `gathering.ts`, `program.ts`, `revealing-events.ts`, pliki `src/browser/view/` i `balance/`.
- Listy „Wynieś” nie zna dziś ani krok minuty, ani ocena programu: `judgeOnSeeds` w `src/browser/sim/judging.ts` zaczyna przejście bez niej, a `src/browser/sim/loop.ts` i `balance/engine.mjs` czytają ją dopiero przy ukończeniu.
- „Pełny plecak”, który odkrywa „Wyrzuć” i „Wolne miejsca w plecaku” (D-121), dalej znaczy zero wolnych miejsc. Gracz może więc stracić tuszę przy 1–4 wolnych miejscach, zanim pozna ten warunek; powód poda mu kronika.
- Ostrzeżenie przy regule liczy `src/browser/sim/rule-faults.ts`; `comesAnotherWay` uznaje dziś każdy łup zwierzęcia mapy za osiągalny.
- Cały opis przyjął doradca dnia za Mariusza, 2026-12-30 („5 tak”), niepotwierdzone przez Mariusza.
- Wzorem czynności kucharza na mapie i w obozie jest gotowanie: `src/browser/sim/cooking.ts` i `src/browser/sim/data/camp-programs.ts`.

## Questions carried to cycle

- Pierwszy krok cyklu, zanim powstanie kod: czy to, co z przebudowanej walki i z nowych map maga weszło na `main`, zmienia coś w tym opisie? Porównać z `main` numery decyzji, wersję zapisu gry i miejsca w kodzie wymienione w „Context” i „Decisions in play”. Rozjazd, który zmienia zachowanie gry, wraca do człowieka. Tak ustalił doradca dnia, 2026-12-29.

## Human actions

none

## Decisions in play

Definicja `definicja_projektu_6_loop2.md`, odcisk 32dc28f6.

- D-64 — What does the backpack's cap count, and what sets its height? — zapisuje to zadanie; dziś mówi „counts the pieces of all items together” i „15 pieces”:
  > The backpack's cap counts the places that all its items take together, and its height is the character's carrying capacity, raised by the item worn on „Plecy” where one is worn. A piece takes the places its item's data give: the carcass of a beaten animal 5, any other item 1.
  >
  > The carrying capacity of a new character is 15 places, and each rank the character holds of „Mocne plecy”, a branch of „Zbieranie małych przedmiotów”, raises it by 1, over 8 ranks up to 23. The last ranks take clearly more practice than the first.
- D-50 — Whose is the chest? — zapisuje to zadanie:
  > The chest belongs to a team and has a cap on the places that all its things take together, by the same rule of capacity as the backpack (D-64). Each character belongs to exactly one team and uses its chest, and a character has no chest of its own.
- D-480 — What does a beaten attack leave to the character, and where does it go? — zapisuje to zadanie; dochodzi zdanie niżej, a pytanie 7 dodaje liczbę z listy:
  > The carcass of a beaten animal is a thing of its loot that comes into the backpack only where the frozen list „Wynieś” of the map run (D-179) names it, and otherwise stays behind. The other loot comes with no such list.
- D-479 — Which character skill do the making and the use of an item grow? — zapisuje to zadanie; część o gotowaniu jest już w dzienniku, to zadanie dopisuje oprawianie. Dzisiejszy wpis ma też zdania o wydobyciu, piecu i latarence, które zostają bez zmian; pełne brzmienie stoi w definicji. Zmieniają się zdania:
  > The dressing of a carcass and the cooking of a dish are apart from that. Each finished dressing grows „Oprawianie”, a skill among the predispositions of the cook alone, whatever the number of pieces. The making of simple food, dried meat included, grows „Jedzenie”, which the archetypes share.
- D-1004 — What does a character at the camp do, and what stops its work? — zapisuje to zadanie; zmienia się ostatni akapit, reszta zostaje:
  > Dressing a carcass, drying meat and cooking are work that brings food back too, and hunger stops none of them. A campfire that does not burn does not stop the dressing, stops the drying as it stops every making, and stops a cooking only as far as the cooking itself asks for the fire (D-1024).
- Niezmiennik `trip-transfer` — tekst zostaje, bo liczy przez D-64 i D-50: wysokość plecaka, limity mapy i wolne miejsce skrzynki liczą się w miejscach.
- D-983 — wyrzucanie rzeczy ze skrzynki — zostaje; pole liczy sztuki, a wyrzucona tusza zwalnia 5 miejsc.
- D-65, D-184, D-187, D-188, D-311 — zbieranie przy pełnym plecaku, licznik skrzynki, limity mapy, ostrzeżenie o limicie, nagłówek plecaka — zmieniają się: miejsca zamiast sztuk.
- D-179 — jak rzeczy wchodzą na mapę i z niej wychodzą — zmienia się: pozycja, która się nie mieści, nie zatrzymuje następnych.
- D-439 — ocena programu — zmienia się: 12 prób czyta listę „Wynieś”, bo od niej zależy, czy tusza wpada.
- D-183, D-189, D-460 — straty, wypłata i łączenie wyposażenia — zostają; liczą miejsca przez D-64 i D-50.
- D-305 — ostrzeżenie przy regule, która nie ruszy — zmienia się: dochodzi „Opraw” bez tuszy na liście „Wynieś” i „Zabierz”.
- D-376 — liczby warunków — „Wolne miejsca w plecaku” czyta miejsca, a nie sztuki.
- D-22 — losowość — zostaje; „Dokładne cięcie” jest nowym rodzajem losowania.
- D-193 — jedna czynność daje jedną wprawę — zostaje.
- D-495, D-496 — progi umiejętności i poziomy gałęzi — zmieniają się: dochodzi „Oprawianie”.
- D-493 — punkty kupują około dwóch trzecich drzewa — zostaje.
- D-770 — każde drzewo ma gałąź, która nie jest liczbą — zmienia się: „Oprawianie” dostaje wyjątek do powrotu „Przynęty”, bo była jego jedyną taką gałęzią, a wabienie dokłada wyjątek w zasadach walki, które właśnie się przebudowuje. Wyjątek dla „Kopania” znika razem z walką, więc ten jest jedyny.
- D-120, D-126 — kto umie czynność i co z regułą spoza umiejętności — zostają.
- D-121, D-1017 — co odsłania rzeczy i co przynosi spotkanie kucharza — zmieniają się według punktu 8.
- D-290 — grupy czynności — zmienia się: „Opraw” w grupie „Żywność”. D-988 — podpowiedzi — zostaje.
- D-1092, D-1290 — czego nie wnosi się na mapę z karmieniem i na mapę, która wymaga potrawy — zmieniają się według punktów 2 i 6.
- D-388, D-1240, D-1262 (gałąź walki) — kto gdzie napada i jak walczy — zostają.
- D-1060 — jeden obrazek, jedno znaczenie — zostaje; cztery rysunki schodzą z listy zarezerwowanych.
- D-992 — co wchodzi do programu obozowego — zmienia się: dochodzi „Opraw”.
- D-1024, D-1026 — ogień, czas i ceny gotowania — zostają; oprawianie ognia nie wymaga, a drzewo „Oprawianie” ma tę samą budowę co „Gotowanie”.
- D-1008, D-1009 — „Zostaw co najmniej” i raport z obozu — zostają; obejmują tusze i mięso.
- D-340 — kronika łupu — zmienia się: słowa przy tuszy, która się nie zmieściła.
- D-289 — co stoi wyszarzone i z jakim powodem — zmienia się: do wyliczenia dochodzi „Opraw” bez znanej tuszy.
- D-440 — zapamiętane oceny programu — zostaje; zmiana listy „Wynieś” już dziś je kasuje.
- D-487 — opis rzeczy i skąd pochodzi — zmienia się: mięso powstaje z oprawiania, a suszone z „Wytwórz”.
- D-438, D-477, D-982 — przyrząd do pomiaru balansu — zostają; jego przejścia czytają listę „Wynieś” programu.
- D-720 — co scena pokazuje przy czynności — zostaje: rzecz jest w ręce, nie leży obok postaci i nie mówi, co jest celem.
- D-27, D-206 — ikony i starsze zapisy — zostają.

## Settlements to record

Candidates: 16 shown, 16 accepted — 2026-12-30

Wiersze 1–3 i 7 to wybory Mariusza, 4–6, 8 i 9 odpowiedzi doradcy dnia za niego, a 10 i 11 rzeczy, na które doradca się zgodził. Wiersze 13–17 pochodzą z opisu, a 12 wypadł razem z „Przynętą”; przyjął je doradca za Mariusza („14 tak, wszystkie sześć”), niepotwierdzone.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Surowego mięsa nikt nie je: suszy je każda postać, jak jagody, także w obozie, a gotowanie to potrawa mięsna z przepisu. | decision | pytanie 1 | surowe mięso jako zwykłe jedzenie |
| 2 | Mięso jest na razie jedno, z wilka i z niedźwiedzia takie samo, a z niedźwiedzia jest go więcej. | decision | pytanie 3 | osobne mięso dla każdego zwierzęcia |
| 3 | Oprawianie rozwija osobne drzewo kucharza „Oprawianie”, na razie bez gałęzi „Przynęta”. | decision | pytanie 2; ceny i skutki z „To do” 5 | rozwijanie „Gotowania” albo drzewo z „Przynętą” |
| 4 | Tusza wpada do plecaka, dopóki jest ich tam mniej, niż mówi lista „Wynieś”. | sentence of D-480 | pytanie 7 | branie każdej tuszy, która się zmieści |
| 5 | Lis nie zostawia tuszy. | sentence of D-480 | pytania 9 i 15 | tusza z każdego pokonanego zwierzęcia |
| 6 | Tuszę, mięso i suszone mięso odsłania pierwsze pokonane zwierzę, a „Opraw” i drzewo spotkanie kucharza. | sentence of D-121 i D-1017 | pytanie 8 | odsłanianie wszystkiego pierwszą tuszą w plecaku |
| 7 | „Oprawianie” nie ma gałęzi, która nie jest liczbą; wyjątek obowiązuje do powrotu „Przynęty”. | sentence of D-770 | pytanie 2 | wymyślanie zastępczej gałęzi albo ciche złamanie zasady |
| 8 | Na mapę, która prosi o karmienie albo wymaga potrawy, tusze i mięso nie wchodzą ze skrzynki, tak jak jedzenie. | sentence of D-1092 i D-1290 | pytanie 11 | lista zakazana tylko dla rzeczy jadalnych |
| 9 | Głód nie zatrzymuje w obozie suszenia mięsa. | sentence of D-1004 | pytanie 12 | suszenie stoi, jak każde wytwarzanie |
| 10 | Oprawianie nie wymaga noża ani ognia, a napaść przerywa je bez straty tuszy. | decision | „Rzeczy przyjęte bez wariantów” | wymaganie noża albo ogniska |
| 11 | „Zapas” liczy sztuki, a liczniki plecaka i skrzynki oraz „Wolne miejsca w plecaku” liczą miejsca. | sentence of D-376 | „Rzeczy przyjęte bez wariantów”; „To do” 1 | „Zapas” tuszy liczony po 5 |
| 13 | Rzecz z listy, która się nie mieści, nie zatrzymuje następnych. | sentence of D-179 | „To do” 1 | lista ucięta na pierwszej tuszy bez miejsca |
| 14 | Ocena programu, pętla i ręczne przejście czytają listę „Wynieś” od początku przejścia tak samo. | sentence of D-439 | „To do” 2 | ocena kucharza bez tusz |
| 15 | O tuszy, która się nie zmieściła, kronika mówi „za mało miejsca w plecaku”, a o tuszy spoza listy milczy. | sentence of D-340 | „To do” 2 | „plecak pełny” przy wolnych miejscach |
| 16 | Reguła „Opraw” bez tuszy na liście „Wynieś” i „Zabierz” dostaje ostrzeżenie, które odsyła do listy. | sentence of D-305 | pytanie 17 | reguła, która milcząco nigdy nie ruszy |
| 17 | W programie obozowym można oprawiać tusze. | sentence of D-992 | „To do” 7 | oprawianie tylko na mapie |

## Out of scope

- Druga mapa kucharza i pierwsza potrawa mięsna, z nazwami i składem potraw mięsnych (zadanie 18), pozostałe mapy i potrawy (7), „Udźwig” (14).
- Tusza lisa i gałąź „Skórowanie”; później, gdy podstawa się sprawdzi.
- „Przynęta” z czynnością „Zwab”, kuchnia, ruszt i obraz obozu — na liście pomysłów `lista_pomyslow_loop2.md`.
- Skracanie oprawiania nożem albo inną rzeczą.
- Pełny pomiar map i ostateczne liczby (zadanie 15).

---
title: "Las — wykrot: druga mapa kucharza, karmienie rysiów mięsem i przepis na gulasz"
status: draft
created: 2026-12-30
updated: 2026-12-30
tags: [zadanie]
related: ["a private note", "a private note", "a private note", "a private note", "a private note"]
---

# Las — wykrot: druga mapa kucharza, karmienie rysiów mięsem i przepis na gulasz

Status: ready for cycle
Project relation: plan item: plan_projektu_6_loop2.md — mapa-z-miesem
Defect introduced by: none

## Description

### Need

- Cel zadania w planie: „W katalogu map stoi druga mapa kucharza, na której karmi się zwierzęta jedzące tylko mięso, a jej pierwsze rozwiązanie daje przepis na pierwszą potrawę mięsną, o skutku innym niż wcześniejsze, którą da się potem ugotować.”
- Kucharz ma jedną własną mapę, na której karmi tym, co rośnie. Oprawianie zwierząt nie ma mapy, na której jest potrzebne, a z mięsa nie da się nic ugotować.

### To do

Liczby są wartościami początkowymi w danych gry; trudność ustala pomiar przy wdrożeniu, a ostateczne liczby zadanie 15 planu.

1. **Mapa „Las — wykrot”.** Region „Las”, rodzaj miejsca „matecznik” (`lair`), własny układ krajobrazu z istniejących rysunków, z jamą pod korzeniami za zwierzętami. 5 na 5 pól, −6 °C, 5 minut na przejście na sąsiednie pole, wejście losowane, ranek, prószy śnieg. Otwiera ją „Las — wataha”, a ona sama niczego nie otwiera. Szczebli nie dostaje.
   - Zasoby: patyki (gęstość 0,6, po 12 na polu, odnowienie 30 minut), jagody (0,5, 8, 40), mech (0,4, 6, 60), włókno (0,4, 6, 60). Bez ziół i grzybów, bo ich miejsce na scenie zajmują karmieni.
   - Napada wilk: szansa 0,03 na minutę, 45 minut spokoju.
   - Nie wchodzi na nią ze skrzynki żadne jedzenie, tusza ani mięso, według zasady z zadania 6. Innych limitów wejścia i wyjścia mapa nie ma.
2. **Rysie.** Rysica i jej młode, na jednym stałym polu, środkowym, widoczne od wejścia. Działają jak wędrowcy z „Las — rozstaje”: każde ma własną sytość, zaczyna od 100, traci tyle co postać i jest głodne poniżej 30; zimno na nie nie działa, wilki ich nie atakują, a głodne nie traci zdrowia ani nie odchodzi.
   - Nazywają się „Rysica” i „Rysiątko”, a razem „rysie”.
   - Każde ma rysunek „najedzone” i „głodne”. Wzorem jest wariant A szkicu `.runs\refine\mapa-z-miesem\zwierzeta-do-wyboru.png`; siatki pikseli stoją obok w `zwierzeta.py`. Pnia przy nich nie ma.
3. **Karmieni mają w danych to, co jedzą.** Rysie jedzą „mięso” i „suszone mięso”, każde daje im 50 sytości, i nic więcej, także gulaszu. Wędrowcy jedzą jak dziś wszystko, co je postać, więc także suszone mięso i gulasz, ale surowego mięsa nie.
   - „Nakarm” dostaje cel „mięso”. Trwa 5 minut i idzie do najbardziej głodnego, jak dziś; przy równej sytości najpierw do rysicy.
   - Gdy karmieni na tej mapie danej rzeczy nie jedzą, reguła nie rusza z powodem „tego tu nie jedzą”. Stoi on po „nie ma tu podopiecznych”, a przed brakiem porcji.
4. **Cel mapy.** 360 minut passy postaci i 360 minut z rzędu, przez które żaden ryś nie jest głodny; oba liczniki istnieją i działają bez zmian. Liczby pokonanych wilków cel nie wymienia. Zdania mapy:
   - warunek: „360 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 360 minut z rzędu, przez które żaden ryś nie jest głodny”;
   - cel: „Sześć godzin bez jednej zmiany programu i z rysiami najedzonymi przez sześć godzin z rzędu. Rysie jedzą tylko mięso, a wokół krążą wilki. Tusza trafi do plecaka tylko wtedy, gdy przed wejściem wpiszesz ją na listę „Wynieś”.”;
   - po rozwiązaniu: „Las — wykrot rozwiązany”.
5. **Jedno słowo na wszystkich karmionych: „podopieczni”.** Czynność „Idź — wędrowcy” nazywa się „Idź — podopieczni”, a warunek „Sytość wędrowców” „Sytość podopiecznych”. Działają na obu mapach, a zapisane programy zostają bez zmian. Tak samo brzmią opisy czynności i warunku, napis „Idzie do podopiecznych” oraz powody „nie ma tu podopiecznych” i „już przy podopiecznych”.
   - Napisy jednej mapy nazywają tych, którzy na niej są: „Do nakarmienia: 2 rysie”, „rysie — widać od wejścia”, „Najedzone rysie”, „360 min najedzone rysie”, „Zmiana zeruje passę i czas najedzonych rysiów”. Na „Las — rozstaje” zostają wędrowcy.
6. **Przepis.** Pierwsze ręczne rozwiązanie daje przepis na gulasz tak samo, jak „Las — rozstaje” daje grzyby z jagodami: strona mapy pokazuje nagrodę od początku, a okno końca mówi „Poznano przepis: gulasz.”
7. **Potrawa „gulasz”.** Gotuje go kucharz z 2 sztuk mięsa i 1 grzyba, zwykłym „Ugotuj” i „Ugotuj w garnku”, na mapie i w obozie. Daje 60 sytości, je się go 5 minut.
   - Przez 180 minut gry „Uderz” zadaje 4 obrażenia więcej, każdą bronią i każdej postaci. „Rzuć”, „Kopnij”, „Kontra” i czary zostają bez zmian.
   - Ten sam skutek, więcej obrażeń „Uderz”, daje dziś gałąź umiejętności; nowe jest to, że daje go potrawa. Reszta zasad jest wspólna: działa ostatnio zjedzona potrawa, minuty stoją w czasie walki, a w obozie gulasz daje samą sytość.
   - Pod zdrowiem stoi wiersz „gulasz {n} min”, a objaśnienie i opis w wiedzy mówią, że „Uderz” zadaje 4 obrażenia więcej, a nie ogólnie o ciosach.
8. **Karta wysyłania.** Gdy na mapę, której karmieni jedzą tylko rzeczy z tuszy, idzie postać, która nie umie oprawiać, karta ostrzega: „Mag nie oprawia zwierząt, więc tej mapy nie rozwiąże.” Wysłać można mimo to.
9. **Ikony**, według zasad skilla `loop2-scene-art`; siatki 16 × 16 stoją w `.runs\refine\mapa-z-miesem\ikony.py`, a obrazek w `ikony-do-wyboru.png` obok:
   - gulasz: drewniana miska z kawałkami mięsa i grzyba (A);
   - rysie na rysunku mapy: głowa rysia;
   - „Idź — podopieczni”: miska ze strzałką, na zielonym polu, w miejsce postaci w zamieci.
10. **Przyrząd do pomiaru balansu.** Nową mapę mierzy kucharz. Powstają dwa programy wzorcowe kucharza: na „Las — wykrot” i na „Las — wataha”, z którą porównuje się nową mapę. Program na wykrot sam wyrzuca skóry i kły, gdy brakuje miejsca na tuszę. Wyniki dotychczasowych map się nie zmieniają. Skill `loop2-balance` wymienia nową mapę.
11. **Zapis gry.** Zmiana, której zapis potrzebuje, wchodzi do pierwszej wolnej wersji. Nowe decyzje biorą numery od D-1330 do D-1339.

### Acceptance criteria

- Krótki pomiar nowej mapy (skill `loop2-balance`, „The short check of a new or changed map”) mówi, że da się ją rozwiązać. Gdy mówi „no”, obowiązuje kolejność z tej sekcji.
- Gdy pomiar pokaże, że mapa nie jest trudniejsza niż „Las — wataha”, wykonawca próbuje najwyżej dwa razy, za każdym razem zmieniając jedną liczbę wilka albo zasobu, a nie temperaturę, czas z celu ani sytość z mięsa. Potem zostaje wersja o najmniejszym udziale wygranych, którą dalej da się rozwiązać, a wynik stoi w opisie prośby o scalenie. Gdy kucharz nie rozwiązuje „Las — wataha” ani razu, porównania nie ma: wykrot zostaje z liczbami, przy których da się go rozwiązać, a opis prośby o scalenie to mówi.
- Program wzorcowy z „Las — wykrot” bez reguły „Opraw” nie rozwiązuje jej w żadnym przejściu.
- Program zapisany przed zmianą z „Idź — wędrowcy” i „Sytość wędrowców” działa na „Las — rozstaje” tak samo jak przed nią.

### Questions to settle

Odpowiedzi doradcy dnia z 2026-12-30, wszystkie za autora, niepotwierdzone przez niego. Pytania 1, 5, 6, 7 i 8 zadaje autorowi doradca dnia i wpisuje tu jego wybory.

- 1. Jakie zwierzęta karmi kucharz?
  - Answer: a — rysica z młodym w jamie pod wywróconym drzewem. Słaby punkt: dwa nowe zwierzęta do narysowania, każde najedzone i głodne.
  - Not chosen:
    - b — puchacz ze złamanym skrzydłem i pisklę na pniu — głód widać słabiej, a dwa duże wilki dla dwóch sów brzmią dziwnie; zmiana po wdrożeniu: średni koszt, nowe rysunki.
  - Source: autor, 2026-12-30, „a”
- 2. Co jedzą rysie?
  - Answer: a — surowe i suszone mięso, po 50 sytości, i nic innego. Słaby punkt: rysiom suszenie nic nie daje, przydaje się tylko kucharzowi.
  - Not chosen:
    - b — tylko suszone — bez nowej zasady o surowym mięsie, ale dzikie zwierzę czeka, aż kucharz ususzy mu mięso; zmiana tania.
  - Source: doradca dnia za autora, niepotwierdzone przez autora, 2026-12-30, „2 a”
- 3. Gdzie leży mapa i co ją otwiera?
  - Answer: a — „Las — wykrot”, otwiera ją „Las — wataha”. Słaby punkt: watahę mógł przejść mag, a kucharz przyjdzie bez wprawy w walce; można tu też trafić bez pierwszej mapy kucharza.
  - Not chosen:
    - b — otwiera ją „Las — rozstaje” — czytelny ciąg map kucharza, ale gracz może nie znać tuszy i pierwsze wejście jest z góry stracone; zmiana tania.
  - Source: doradca dnia za autora, niepotwierdzone przez autora, 2026-12-30, „3 a”
- 4. Co trzeba zrobić, żeby ją rozwiązać?
  - Answer: a — 360 minut passy i 360 minut z rzędu z najedzonymi rysiami, bez podanej liczby wilków. Słaby punkt: gdy pierwszy wilk przyjdzie za późno, liczenie zaczyna się od nowa bez winy gracza.
  - Not chosen:
    - b — 240 minut, jak na pierwszej mapie — mapa może wyjść za łatwa; zmiana tania.
    - c — 360 minut i podana liczba wilków — cel mówi dwa razy to samo; zmiana tania.
  - Source: doradca dnia za autora, niepotwierdzone przez autora, 2026-12-30, „4 a”
- 5. Jak program nazywa karmionych, skoro to już nie tylko wędrowcy?
  - Answer: a — jedno słowo, „podopieczni”; na stronie mapy i w kronice dalej rysie albo wędrowcy. Słaby punkt: słowo dłuższe i mniej konkretne.
  - Not chosen:
    - b — osobne „Idź — rysie” i „Sytość rysiów” — każda mapa kucharza dokłada czynność i warunek; wycofanie: średni koszt, bo zostają w programach graczy.
    - c — zostają „wędrowcy” — nic nie kosztuje, ale przy rysiach napis jest nieprawdziwy.
  - Source: autor, 2026-12-30, „a”
- 6. Co daje gulasz?
  - Answer: a — przez 180 minut gry „Uderz” zadaje 4 obrażenia więcej, każdą bronią. Skutek jest w grze, bo daje go już gałąź umiejętności; nowe jest tylko to, że daje go potrawa, a „mocniejsze ciosy” wybrał autor. Słaby punkt: wilka tłukiem albo mieczem i tak zabijają 2 ciosy, a magowi daje mało.
  - Not chosen:
    - b — w walce szybciej wraca wytrzymałość — magowi nie daje nic i nie jest „mocniejszym ciosem”; wycofanie: średni koszt.
    - c — wszystkie obrażenia o jedną czwartą, także czary — łatwo staje się najlepszą potrawą na każdą walkę; zmiana tania.
  - Source: autor, 2026-12-30, „a”
- 7. Jak nazywa się i z czego jest pierwsza potrawa mięsna?
  - Answer: a — „gulasz”, z 2 mięs i 1 grzyba, 60 sytości. Odstępuje to od nazwy „gulasz z wilka”, którą autor przyjął 2026-12-26, bo mięso jest jedno, z wilka i z niedźwiedzia. Słaby punkt: grzyby na tej mapie nie rosną, więc gotuje się go w obozie albo na innych mapach.
  - Not chosen:
    - b — „gulasz z wilka”, ten sam skład — nazwa bywałaby nieprawdziwa; zmiana tania.
    - c — „gulasz” z samych 3 mięs — jeden wilk to jeden gulasz i nie ma czego planować; zmiana tania.
  - Source: autor, 2026-12-30, „a”
- 8. Które ikony?
  - Answer: a — gulasz w drewnianej misce, głowa rysia, miska ze strzałką przy „Idź — podopieczni”. Słaby punkt: gulasz i zupa jagodowa to dwie podobne miski.
  - Not chosen:
    - b — gulasz w garnku — w najmniejszym rozmiarze nie widać, co w nim jest; zmiana tania.
  - Source: autor, 2026-12-30, „a”
- 9. Czy karta wysyłania ostrzega, że mapy nie przejdzie ktoś, kto nie jest kucharzem?
  - Answer: a — tak, a wysłać i tak można. Słaby punkt: jeszcze jeden przypadek w tym ostrzeżeniu.
  - Not chosen:
    - b — nie — gracz dowie się dopiero na mapie, po kilku godzinach gry; zmiana tania.
  - Source: doradca dnia za autora, niepotwierdzone przez autora, 2026-12-30, „9 a”
- 10. Co, gdy pomiar pokaże, że mapa nie jest trudniejsza od „Las — wataha”?
  - Answer: a — najwyżej dwie próby, każda zmienia jedną liczbę wilków albo zasobów, a wynik stoi w opisie prośby o scalenie. Słaby punkt: mapa może wejść za łatwa i czekać na pomiar na końcu projektu.
  - Not chosen:
    - b — strojenie do skutku przed scaleniem — scalenie może stać przez wiele pomiarów.
  - Source: doradca dnia za autora, niepotwierdzone przez autora, 2026-12-30, „10 a”
- 11. Czy zgoda na rzeczy przyjęte bez wariantów: karmienie rysiów według zasad wędrowców, wilki ich nie atakują, przepis raz za ręczne rozwiązanie, gulasz w obozie daje samą sytość, rysie go nie jedzą, mapę mierzy kucharz, a wyniki starych map się nie zmieniają?
  - Answer: Tak.
  - Source: doradca dnia za autora, niepotwierdzone przez autora, 2026-12-30, „11 zgoda”

Rozstrzygnięte wcześniej:

- Kogo karmi kucharz na drugiej mapie?
  - Answer: Zwierzęta: „jedzą tylko mięso, więc kucharz musi polować i oprawiać”.
  - Not chosen:
    - cztery mapy z samymi ludźmi — mięso nie ma wtedy własnej mapy.
  - Source: autor, 2026-12-26, „a”, `pytania_do_planu_projektu_6_loop2.md`, pytanie 2
- Jaki skutek ma pierwsza potrawa mięsna?
  - Answer: Mocniejsze ciosy: gulasz, najlepszy tam, gdzie dużo walki.
  - Not chosen:
    - trzy skutki, każdy w wersji zwykłej i mocniejszej, mięsnej — mocniejsza wersja zwykle wygrywa.
  - Source: autor, 2026-12-26, „spoko propozycje, biorę”, tamże, pytanie 1
- Czy pierwsza potrawa mięsna jest gotowana, czy pieczona?
  - Answer: Gotowana; pieczeń z jednym posiłkiem na bardzo długo należy do późniejszej mapy.
  - Source: doradca dnia za autora, niepotwierdzone, 2026-12-29, `plan_projektu_6_loop2.md`, dziennik

## Context

- Rusza po scaleniu zadania `tusze_i_mieso_loop2.md`, a ono po nowej walce (gałąź `task/walka-z-zapowiedzia`) i nowych mapach maga. Tusz, mięsa i „Opraw” w `main` jeszcze nie ma.
- Kod i decyzje sprawdzone 2026-12-30 na `main` 089ac980d, a walka na jej gałęzi, 280c1641b.
- Pięć pytań z `ramy_mechanik_loop2.md`:
  1. Rodzaj: mapa z celem (6), przepis (1) i działanie na czas (7); wszystkie trzy istnieją.
  2. W danych: mapa, rysie i co jedzą, gulasz. W kodzie: „tego tu nie jedzą”, premia do „Uderz” z potrawy i ostrzeżenie na karcie, bo te trzy zasady gracz widzi.
  3. Nowa reguła: „Sytość podopiecznych poniżej 50 → Nakarm — mięso”; po gulaszu „Działanie potrawy” mówi, kiedy zjeść następny przed walką.
  4. Uczy jej ta mapa. Wygrywa na niej program, który czeka na wilki z 5 wolnymi miejscami i ma tuszę na liście „Wynieś”; dotychczasowe programy na wilki tuszy nie biorą.
  5. Zastępuje osobne słowo „wędrowcy” w czynności i warunku; następne mapy kucharza nowego słowa nie potrzebują.
- Rachunek mięsa, bez uruchamiania gry: jeden ryś traci 0,6 sytości na minutę, więc od wejścia do głodu mija 116 minut, a dwa jedzą razem 1,2 na minutę. Wilk daje 3 mięsa, czyli 150 sytości na 125 minut. Wilki z „Las — wataha” (0,015 i 90 minut) przychodzą średnio co około 160 minut, za rzadko, żeby wyżywić dwa rysie.
- Przybliżenie losowe tych liczb, bez zdrowia, zimna i drogi kucharza (`.runs\refine\mapa-z-miesem\rachunek_miesa.py`, wynik w `rachunek_miesa.txt`): przy 0,03 i 45 minutach połowa prób kończy się w niecałe 500 minut, a razem z nieudanymi podejściami przychodzi średnio około 6 wilków. Najmniej wystarczą 2: na 360 minut dwa rysie potrzebują 6 porcji. To nie jest pomiar trudności; tę ustala przyrząd z nową walką.
- Trudność leży w terminie i w plecaku. Od pierwszej napaści do głodu musi zostać czas na walkę, oprawianie i drogę, więc pierwszy wilk powinien przyjść przed mniej więcej 90. minutą; inaczej licznik zaczyna od nowa.
- Każdy wilk zostawia też skórę i kieł, a tusza potrzebuje 5 wolnych miejsc. Po 5 wilkach łup zajmuje 10 z 15 miejsc, więc program na dłuższe przejście wyrzuca skóry i kły czynnością „Wyrzuć”. Gracz poznaje ją dopiero przy pełnym plecaku (D-121), a powód straty tuszy podaje mu wcześniej kronika.
- Gulasz skraca walkę o jeden cios tam, gdzie próg na to pozwala, licząc same ciosy z danych: wilka (24 zdrowia) nożem albo patykiem, lisa (30) tłukiem, niedźwiedzia (66) tłukiem, włócznią i mieczem. Wilka bitego tłukiem albo mieczem dalej zabijają 2 ciosy.
- „Uderz” zadaje dziś od 6 (patyk) do 18 (miecz), więc 4 więcej to od jednej piątej do dwóch trzecich ciosu. Stała liczba nie wymaga zaokrągleń, a siła broni rośnie w grze też o stałe liczby.
- Tuszę trzeba mieć na liście „Wynieś” od początku przejścia, a nieznanej rzeczy nie da się tam wpisać. „Las — wataha” ma wilki, więc kto ją rozwiązał, tuszę już zna.
- „Las — wataha” zostaje mapą, na której gracz na pewno spotyka wilka: na gałęzi walki napada tam tylko wilk, a rozwiązanie wymaga sześciu pokonanych. Lis napada na „Las — głębiej” i jej szczeblach.
- Kucharz wejdzie na mapę z samym programem startowym, czyli pustym albo z regułą „Zawsze → Eksploruj”. Taki program nie ma reguły, która podałaby powód, więc pierwszą wskazówką jest cel mapy („Rysie jedzą tylko mięso”) i kronika („Rysiątko jest głodne”). Dalej prowadzą już powody: „Nakarm — mięso” mówi „nie ma tu podopiecznych”, a przy rysiach „brakuje 1 × mięso”; szczegóły mięsa mówią „Skąd: Opraw (1 tusza wilka)”; „Opraw” bez tuszy na liście „Wynieś” ma znak, który odsyła do listy i mówi, że zadziała to od następnego przejścia. Kto nie wpisał tuszy przed wejściem, zaczyna więc drugi raz.
- Karmionych liczy `src/browser/sim/fed.ts`, a kim są, mówi `src/browser/sim/data/fed-people.ts`; `FED_GROUP` ma dziś jedną nazwę i jedną ikonę dla wszystkich map. Miejsce na scenie i pień stoją w `SCENE_FED` w `src/browser/sim/data/scene.ts`.
- Skutek potrawy to `slows` albo `hastens` w `src/browser/sim/data/items.ts`; obrażenia „Uderz” liczy `combatDamage` w `src/browser/sim/program.ts`. Ostrzeżenie karty składa `cannotMakeSentence` w `src/browser/view/send-lines.ts`.
- Szczegóły, których nie ma w pytaniach (powody i ich kolejność, zasoby, pora dnia, wiersz pod zdrowiem), są propozycją autora opisu; przyjmuje się je razem z całym dokumentem.

## Questions carried to cycle

- Pierwszy krok cyklu, zanim powstanie kod: czy to, co z walki, tusz i nowych map maga weszło na `main`, zmienia coś w tym opisie? Porównać numery decyzji, wersję zapisu gry, liczby wilka i miejsca w kodzie z „Context”. Rozjazd, który zmienia zachowanie gry, wraca do człowieka.

## Human actions

none

## Decisions in play

Definicja `definicja_projektu_6_loop2.md`, odcisk 32dc28f6.

- D-136 — How is a map solved, and what opens the next one? — zapisuje to zadanie. Akapit o karmieniu mówi dziś „the people whom the character feeds”; z definicji wchodzą zwierzęta, a zdanie o głodnym, który nie odchodzi, dopisane przez zadanie 5, zostaje. Brzmienie po zmianie:
  > A condition may also ask that those whom the character feeds on the map, people or animals, stay fed for a number of game minutes in a row that the map's data give, from what grows or is won there. That count falls to zero in a game minute after which one of them is hungry, while the map run goes on and the hungry one neither loses health nor leaves, and with every change or switch of the program that sets the streak to zero.
- D-1090 — Where do those whom the character feeds on a map stand, and what do they need? — zmienia się: „Idź — podopieczni”.
- D-1091 — Whom does „Nakarm” feed, and what does a portion do? — zmienia się: dziś „gives one portion of a thing that can be eaten”; dochodzi, że karmieni jedzą to, co podają ich dane, i skąd bierze się sytość surowego mięsa.
- D-1093, D-1095 — co odsłaniają karmieni i co czyta warunek o ich sytości — zmieniają się: nowe nazwy; zasady zostają.
- D-1094, D-133, D-302, D-19 — strona mapy, pasek celu, ostrzeżenie o zerowaniu, rysunek mapy — zmieniają się: nazwa i ikona karmionych zależą od mapy.
- D-344 — kronika — zostaje: „Rysica zjadła mięso”, „Rysiątko jest głodne”.
- D-380 — kolejność powodów — zmienia się według punktu 3.
- D-290, D-376, D-988, D-318, D-720 — miejsce w grupach, liczby, podpowiedzi, dokąd idzie postać i ruch — zmienia się w nich tylko nazwa.
- D-1092, D-187 — czego nie wnosi się na mapę z karmieniem — zostają; gulasz jest następnym jedzeniem, które tam nie wchodzi, także na „Las — rozstaje”.
- D-1290 — na mapy, które wymagają potrawy, wchodzą potrawy — zostaje; gulasz tam wchodzi.
- D-1023 — How does one dish differ from another? — zmienia się: dochodzi gulasz z liczbami; zdanie „none is the best for everything” zostaje.
- D-1006 — When does the player learn a recipe of a dish? — zasada zostaje; dochodzi gulasz z „Las — wykrot”.
- D-1024, D-1025, D-1026, D-479 — ogień, liczenie i ceny gotowania, co rozwija gotowanie — zostają.
- D-1027 — wiersz działającej potrawy — zmienia się: gulasz pod zdrowiem. D-1028 — potrawa w obozie — zasada zostaje; dochodzi gulasz.
- D-144 — What actions does a character use in combat? — zmienia się: obrażenia „Uderz” rosną także od działającej potrawy.
- D-327 — strona mapy i karta „Wyślij na wyprawę” — zmienia się: ostrzeżenie „nie oprawia zwierząt”, liczone z umiejętności postaci, a nie z nazwy zawodu.
- D-1291 — czy mapa, która prosi o potrawę, mówi o tym — zostaje; ta mapa o potrawę nie prosi.
- D-448 — How may a map differ from the map that opens it? — zostaje:
  > Where a map's data name another archetype than the mage as the one that measures it, the one character on both maps is of that archetype
- D-438, D-477, D-982, D-1098 — pomiar mapy, zapas i latarenka kucharza — zostają.
- D-449 — liczby mapy nie są wymaganiem gry — zostaje.
- D-466 — miejsce mapy w danych — zasada zostaje; dochodzi zdanie: „Las — wykrot” stoi zaraz po „Las — wataha III”, bo ostatnią mapą, którą otwiera „Las — wataha”, jest w danych jej szczebel „Las — wataha II”, a przed mapami, które otwiera „Las — wataha III”.
- D-485 — liczba szczebli — zostaje; mapa szczebli nie ma.
- D-621 — jedna para pory dnia i pogody na rodzaj miejsca — zostaje; „matecznik” ma świt z mgłą, a po mapach maga także zmierzch z chmurami, więc ranek z prószącym śniegiem jest wolny.
- D-314, D-622, D-1097 — krajobraz i miejsce karmionych na scenie — zostają; dochodzi układ i nowi karmieni.
- D-1029 — temperatura mapy — zostaje; −6 °C mają też „Las — wataha” i „Las — matecznik”.
- D-27, D-271, D-1060 — ikony i rysunki — zostają.
- D-206, D-549 — starsze zapisy i dawne nazwy — zostają; identyfikatory czynności i warunku się nie zmieniają.
- Słownik, „those fed” — zmienia się: dziś mówi o ludziach, dochodzą zwierzęta.

## Settlements to record

Candidates: 10 shown, 10 accepted — 2026-12-30

Wiersze powtarzają odpowiedzi doradcy dnia za autora, niepotwierdzone przez niego. Gdy autor wybierze inaczej w pytaniu 1, 5, 6 albo 7, zmienia się też wiersz z tego pytania.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Druga mapa kucharza karmi rysicę z młodym, według tych samych zasad co wędrowców; wilki ich nie atakują. | sentence of D-1090 | pytania 1 i 11 | osobne zasady dla zwierząt |
| 2 | Dane karmionych mówią, co jedzą: rysie tylko surowe i suszone mięso, po 50 sytości; gulaszu nie. | sentence of D-1091 | pytania 2 i 11 | karmienie rysiów wszystkim, co je postać |
| 3 | „Las — wykrot” otwiera „Las — wataha”, a nie pierwsza mapa kucharza. | decision | pytanie 3 | otwieranie jej przez „Las — rozstaje” |
| 4 | Cel „Las — wykrot” nie podaje liczby wilków, bo bez nich nie ma mięsa. | decision, razem z wierszem 3 | pytanie 4 | dopisanie liczby pokonanych napaści |
| 5 | Czynność i warunek mają jedno słowo na wszystkich karmionych, „podopieczni”, a napisy jednej mapy nazywają tych, którzy na niej są. | sentence of D-1093 i D-1095 | pytanie 5 | osobna czynność i warunek dla każdej mapy |
| 6 | Gulasz przez 180 minut gry dodaje 4 obrażenia do „Uderz”, każdą bronią, a nie do rzutu, kopnięcia, kontry ani czarów. | sentence of D-1023 i D-144 | pytanie 6 | premia do wszystkich obrażeń |
| 7 | Pierwsza potrawa mięsna nazywa się „gulasz” i jest z 2 mięs i 1 grzyba. | sentence of D-1023 | pytanie 7 | „gulasz z wilka” |
| 8 | Karta ostrzega postać, która nie umie oprawiać, przed mapą, na której karmi się tylko tym, co z tuszy; wysłać można. | sentence of D-327 | pytanie 9 | brak ostrzeżenia |
| 9 | Przepis na gulasz daje pierwsze ręczne rozwiązanie „Las — wykrot”. | sentence of D-1006 | pytanie 11 | przepis także z pętli |
| 10 | Gulasz w obozie daje samą sytość. | sentence of D-1028 | pytanie 11 | minuty działania liczone w obozie |

## Out of scope

- Pozostałe dwie mapy kucharza i dwie potrawy (zadanie 7).
- Osobne mięso z każdego zwierzęcia, tusza lisa i „Przynęta”.
- Szczeble tej mapy.
- Pełny pomiar wszystkich map i ostateczne liczby (zadanie 15).

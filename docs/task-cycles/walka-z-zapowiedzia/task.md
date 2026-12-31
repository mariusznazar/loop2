> Frozen task of the cycle, 2026-12-30. It holds two descriptions of the vault, one cycle and one request for both: first the description of the reactions, word for word; after it the description of the announced move, word for word save two headings renamed. Where they differ, the first binds; the second marks its points that no longer hold with „**Nieaktualne**”, and the first, section „Dla sesji loop2-walka-z-zapowiedzia”, says what of the earlier plan stands.

---
title: "loop2: zwierzę w walce reaguje na to, co robi postać"
status: draft
created: 2026-12-30
updated: 2026-12-30
tags: [zadanie]
related: "a private note"
---

## Po co to

- **Jak jest dziś:** W budowanej walce z zapowiedzią (a private note) zwierzę powtarza stały ciąg ruchów, bez względu na to, co robi postać. Program odpowiada na zwierzę, ale zwierzę nie odpowiada na program.
- **Kto to odczuwa:** Gracz, który pisze program do walki: raz napisany dobry program wystarcza, a walka przestaje być zagadką.
- **Co jeśli nic:** Walka ma zapowiedzi i odpowiedzi, ale jest płytsza, niż chciał Mariusz.

# Zwierzę w walce reaguje na to, co robi postać

Status: ready for cycle
Project relation: independent
Defect introduced by: none

> Ten opis zmienia a private note. Gdzie się różnią, wiąże ten. Co z tamtego planu zostaje, mówi rozdział „Dla sesji loop2-walka-z-zapowiedzia” w *Context*.

## Description

### Need

- W budowanej walce zwierzę nie odpowiada na atak postaci, więc program z dwiema regułami („mocny cios → Odskocz”, „osłona → Kopnij”) jest najlepszy na każde zwierzę.
- Odczuwa to gracz, który pisze program do walki: po napisaniu dwóch reguł nie ma już czego ulepszać.
- Mariusz chce, żeby obie strony miały swoją turę i broniły się w cudzej, a program zależał od tego, z kim się walczy.

### To do

1. Runda walki ma zapowiedź i dwie tury. Zwierzę pokazuje cios swojej tury i to, czy ma siły się obronić. W turze postaci postać wykonuje jedną czynność, a zwierzę od razu na nią reaguje. W turze zwierzęcia zwierzę zadaje zapowiedziany cios, a postać od razu się broni. Reakcja nie zabiera nikomu jego własnej tury. Pokonany nie robi już nic.
2. Czynność w walce zużywa zasób postaci. Który to zasób, stoi w danych zawodu postaci: mag płaci energią natury, a zawód bez niej wytrzymałością. Dane zasobu to jego maksimum, cecha postaci, koszty czynności i to, ile go wraca na rundę walki. Czynność, na którą nie starcza zasobu, jest pomijana jak każda niewykonalna.

   | Zasób | Maksimum | Na początku walki | Wraca na rundę walki |
   |---|---|---|---|
   | wytrzymałość | 100 | pełna | 20 |
   | energia natury | 100 | tyle, ile mag ma na mapie | 0 |

   | Czynność | Koszt w wytrzymałości | Koszt w energii natury |
   |---|---|---|
   | „Uderz”, „Rzuć” | 40 | 4 |
   | „Odskocz”, także gdy się nie uda | 10 | 5 |
   | „Kopnij” | 0, więc wyczerpana postać zawsze ma co zrobić | 0 |
   | „Załóż”, „Ucisk” | 0 | 0 |
   | czary | — | dzisiejszy koszt |

   Energia natury ma własne, niższe koszty, bo w walce nie wraca. Zasób postaci i wytrzymałość zwierzęcia wracają na koniec rundy, po obu turach, także w rundzie, w której zwierzę traci turę.

3. „Odskocz” jest obroną w turze zwierzęcia. Udaje się z szansą 70 % i wtedy cios, zwykły albo mocny, chybia w całości. Każdy udany odskok daje jedną wprawę i uruchamia kupioną „Kontrę”. Gdy zwierzę nie zadaje w tej rundzie ciosu, postać nie odskakuje i nic nie płaci. Opis czynności podaje szansę i mówi, że najpierw płaci tura postaci, więc na odskok może zabraknąć sił.
4. Wynik losowania zależy od ziarna przejścia, minuty napaści, rundy i strony, a nie od programu ani liczby wcześniejszych losowań. Zmiana programu i ponowne wczytanie gry go nie zmieniają. Losuje się tylko unik; zapowiedź i obrażenia zostają stałe.
5. Zwierzę ma własną wytrzymałość i zużywa ją tylko na obronę; jego ciosy są za darmo, więc zapowiedź zawsze się spełnia. Jednostka jest ta sama co u postaci, a maksimum, koszt obrony i to, ile wraca na rundę, są cechami zwierzęcia w danych. Zwierzę broni się przed „Uderz” i „Kopnij”, dopóki starcza mu wytrzymałości, i płaci także za nieudany unik. Liczby startowe, do strojenia razem z zadaniem o zapowiedziach:

   | Zwierzę | Zdrowie | Ciosy w jego turze | Obrona w turze postaci | Maksimum wytrzymałości / koszt obrony / wraca |
   |---|---|---|---|---|
   | lis | 24 | ukąszenie 3 (zwykły) → mocne ukąszenie 8 (mocny), w tej samej pozie | brak | — |
   | wilk | 24 | ugryzienie 4 (zwykły) → skok 10 (mocny) | unik z szansą 30 %: atak chybia | 30 / 30 / 30, więc broni się co rundę |
   | niedźwiedź | 66 | cios łapą 7 (zwykły) → cios łapą 7 (zwykły) → przygniecenie 24 (mocny) | kontratak: cios rani, a niedźwiedź od razu oddaje 15 | 100 / 100 / 50, więc broni się najwyżej co drugą rundę |

6. „Kopnij” zadaje 3, prowokuje obronę i zużywa wytrzymałość zwierzęcia, tyle co jedna obrona. Zwierzęciu, któremu nie starcza na obronę, nie zabiera nic. Niedźwiedź na kopniaka nie oddaje, a wilk może przed nim uskoczyć. „Podcięcie”: zwierzę, które szykowało obronę i zostało trafione kopniakiem, w następnej rundzie leży, czyli nie atakuje i nie broni się. Zapowiedziany cios tej rundy jeszcze zadaje.
7. Zwierzę nie broni się przed czarami ani przed „Rzuć”. „Iskra” zadaje 12 zamiast 6. „Rozbłysk” dostaje nowe działanie: „Iskra” zabiera zwierzęciu wytrzymałość tak samo jak kopniak.
8. Cios, który chybił, nie rani, nie daje wprawy, nie zużywa broni i nie uruchamia mocy zaklętej broni, ale zabiera zasób.
9. Kontratak jest ciosem zwierzęcia: zmniejsza go tarcza, napierśnik i czekający „płomyk”, zużywa je i liczy się do Otuliny z „Drugą skórą”. Postać nie odskakuje przed kontratakiem. Zwierzę pokonane ciosem nie oddaje.
10. Zwierzę, które traci turę, nie broni się i nie atakuje.
11. Program zostaje jedną listą reguł. W turze postaci gra bierze pierwszą wykonalną regułę z czynnością inną niż „Odskocz”, a w turze zwierzęcia pierwszą wykonalną regułę z „Odskocz”. Warunki w turze zwierzęcia czytają stan po turze postaci, a zapowiedź obowiązuje do końca rundy. Przy regule walki stoi podpis „Twoja tura” albo „tura zwierzęcia”.
12. Dochodzi warunek „Wytrzymałość” z liczbą, taki jak „Energia natury”. Odkrywa go pierwsza napaść, na każdą postać. Poza walką i u postaci bez wytrzymałości nigdy nie jest spełniony. Trzeci wybór warunku „Przeciwnik szykuje” nazywa się „obronę” zamiast „osłonę” i jest spełniony, gdy zwierzę ma siły się obronić. W jednej rundzie mogą być spełnione dwa wybory: rodzaj ciosu i obrona.
13. Nad zwierzęciem stoją obok siebie dwa znaki: cios i, gdy ma siły się obronić, znak jego obrony: osobny na unik i osobny na kontratak. Warunek „Przeciwnik szykuje obronę” jest jeden, ma ikonę tarczy, a jego opis mówi, że obejmuje oba znaki.
14. Zasób postaci stoi przy zdrowiu jako pasek: u maga dzisiejsza energia natury, widoczna jak dziś, a u pozostałych wytrzymałość, widoczna tylko w walce. Wytrzymałość zwierzęcia ma przy jego zdrowiu pasek w tej samej jednostce, z jego własnym maksimum. Zwierzę bez obrony paska nie ma.
15. Scena pokazuje każdą turę osobno razem z reakcją drugiej strony: wilk uskakuje w pozie, którą ma dziś jego krążenie, a niedźwiedź oddaje ruchem ciosu łapą. Przy nieudanym uniku postać skacze i obrywa, a wilk po prostu przyjmuje cios. Tura trwa 1 sekundę przy tempie 1×, a przy szybszym odpowiednio krócej.
16. Kronika przed walką podaje ciąg ciosów i jedno zdanie o obronie. W rundzie podaje zapowiedź, czynność postaci, reakcję zwierzęcia, cios zwierzęcia i obronę postaci. Odróżnia „Unik się nie udał” od „Brak sił na unik”.
17. Oznaczenia reguł w minutach napaści pokazują jako wygrywające dwie reguły: tę, którą wybierze pierwsza tura postaci, i tę, którą wybierze jej obrona po tej turze. Wiersz „Potem” nazywa regułę z tury postaci.
18. Koszt czynności, szansa uniku, rodzaj obrony, ataki, przed którymi działa, i wytrzymałość zwierzęcia są wpisami w danych. Maksimum, koszt i powrót zasobu czyta się z jednego miejsca, u postaci i u zwierzęcia, tak żeby przedmiot, czar albo odpoczynek poza walką mogły je później zmieniać.
19. Zdanie po przeniesieniu starszej gry mówi, że czynności w walce zużywają siły, że część zwierząt broni się przed bronią i że odpowiada na to warunek „Przeciwnik szykuje”. Zapis gry z nową walką ma wersję 47.
20. Programy wzorcowe map z walką są dopasowane do nowych zasad, a strojenie z zadania o zapowiedziach robi się raz, po tej zmianie. Na wilka program nie kopie w obronę. Strojenie obejmuje maga i postać z wytrzymałością.
21. Lis jest pierwszym i najłatwiejszym napastnikiem, potem wilk i niedźwiedź:
    - na Las — głębiej I–IV napada lis zamiast wilka, z dzisiejszą częstością; cele i zdania tych map mówią o lisach, a ich liczba zostaje;
    - na Las — jar I–III napada wilk zamiast lisa i przychodzi częściej, żeby jar został trudniejszy od watahy, która go otwiera: 0,024 na minutę i 60 minut spokoju, potem 0,028 i 50, potem 0,032 i 45; cele i zdania tych map mówią o wilkach, a ich liczba zostaje;
    - częstość napaści, spokój i mróz na tych siedmiu mapach są punktem startu: strojenie poprawia je tak, żeby każda była trudniejsza od mapy, która ją otwiera (D-448); przed scaleniem przechodzą krótkie sprawdzenie zmienionych map z `AGENTS.md`;
    - pozostałe mapy zostają przy swoim zwierzęciu; łup zwierząt się nie zmienia, więc lis dalej nic nie zostawia.

### Acceptance criteria

- Z tłukiem bez tarczy program z kopniakiem, „Zawsze → Odskocz; obrona → Kopnij; Zawsze → Uderz; Zawsze → Kopnij”, ginie z niedźwiedziem w najwyżej 5 % walk, a „Zawsze → Uderz” ginie z nim zawsze.
- Z tłukiem bez tarczy ten sam program z kopniakiem traci na wilku co najmniej półtora raza więcej zdrowia niż program z zapasem sił, „Zawsze → Odskocz; Wytrzymałość od 50 → Uderz; Zawsze → Kopnij”.
- Z patykiem program z samym „Uderz” nie ginie z lisem, gdy zaczyna walkę ze 100 zdrowia, i traci na nim mniej niż na wilku.
- Na żadnej mapie z napaścią liczby i zdania celu nie wymieniają zwierzęcia, które tam nie napada.
- Ta sama napaść po zmianie programu albo po ponownym wczytaniu daje w tej samej rundzie ten sam wynik losowania uniku.

### Questions to settle

Rozstrzygnięte 2026-12-30, przekazane przez doradcę dnia:

- Co ogranicza unikanie i atakowanie?
  - Answer: zasób postaci i zwierzęcia. Mariusz: „akcja defensywna mogłaby zużywać wytrzymałość postaci, którą zużywają też ataki, więc unikanie i atakowanie cały czas może być ok, ale przy dłuższej walce skończy się oddaniem tury ataku”. Not chosen: obrona nie działa dwa razy z rzędu; zwykły odskok za połowę ciosu.
- Czy unik jest losowy?
  - Answer: tak, z szansą w procentach. Mariusz: „myślę, że jednak b”. Not chosen: bez losowania.
- Jeden zasób czy dwa?
  - Answer: jeden na postać. Mariusz: „żeby mag korzystał ze swojego zasobu magicznego po prostu, a ktoś kto nie ma zasobu magicznego dostałby wytrzymałość albo inny zasób dedykowany do swoich akcji”. Not chosen: wytrzymałość u każdego obok energii natury.
- Przed czym zwierzę się nie obroni?
  - Answer: przed czarami i rzutem. Mariusz: „przed bronią białą mam szansę na unik, ale już przed bronią strzlaną/miotaną/przed magią dane zwierze nie uniknie”, „albo atakuje, albo się broni”.
- Kiedy zwierzę jest gotowe do obrony?
  - Answer: dopóki ma siły; wynika z odpowiedzi o zasobie po obu stronach („żeby to działało w dwie strony”).
- Co robi „Kopnij”?
  - Answer: przewraca dopiero z „Podcięciem”. Źródło: doradca dnia za Mariusza, niepotwierdzone. Prowokowanie obrony (punkt 6 *To do*) jest propozycją agenta. Not chosen: przewraca od początku.
- Czy znika krążenie wilka i uskok lisa jako osobny ruch?
  - Answer: tak. Źródło: doradca dnia za Mariusza, niepotwierdzone. Not chosen: tura bez ataku zostaje.

Pytania z propozycji (pełne brzmienie: `.runs\project-refinement\reakcje\pytania.md`):

- 1. Które zwierzę jak się broni? (zasady walki, Mariusz)
  - Answer: lis wcale, wilk unikiem, niedźwiedź kontratakiem. Najpierw Mariusz wybrał odwrotne role lisa i wilka, potem je zamienił. 2026-12-30, przekazane przez doradcę dnia: „tej, ale wychodzi nam, że lis jest trudniejszy od wilka / może by odwrócić ich obecność i parametry? żeby lis był prostszy jednak?”. O zakresie: „1. a - na początek chciałem miec mechanikę i podstawowe przykłady, rozwijać będziemy potem; na razie wystarczy tak”. Not chosen: lis i wilk oba uskakują; lis uskakuje, a wilk nie.
- 2. Przygotowana obrona z kontratakiem: teraz czy później? (zasady walki, Mariusz)
  - Answer: później, a rama ma ją unieść. Źródło: wniosek doradcy dnia ze słów Mariusza z pytania 1, 2026-12-30, niepotwierdzony. Not chosen: teraz, jako czynność z gałęzi „Kontra”.
- 3. Jeden znak obrony czy osobny na każdy jej rodzaj? (wygląd, Mariusz)
  - Answer: osobny znak na unik i na kontratak. Mariusz, 2026-12-30, przekazane przez doradcę dnia: „b - z tym znakiem dla każdej nowej akcji to się jeszcze zastanowię, ale na ten moment niech tak będzie”. To nie jest reguła, że każda nowa obrona dostaje własny znak. Not chosen: jedna tarcza.
- W jakich liczbach jest wytrzymałość postaci i zwierzęcia?
  - Answer: jedna nazwa i jedna jednostka po obu stronach, w liczbach rzędu zdrowia i energii, a maksimum jest cechą postaci i zwierzęcia. Mariusz, 2026-12-30, przekazane przez doradcę dnia: „nie no może być tak, że lis ma mniej wytrzymałości po prostu niż postać / bo też pewnie kiedyś dorzucimy możliwość zwiększania/zmniejszania tego zasobu czy jego maksymalnej ilości per postać/przeciwnik”. Not chosen: skala 10 u postaci i 3 u zwierzęcia; to samo maksimum 100 u każdego.
- 4. Jedna lista reguł czy osobna na atak i obronę? (wygląd i edytor, Mariusz)
  - Answer: jedna lista z podpisem, w czyjej turze reguła działa. Mariusz, 2026-12-30, przekazane przez doradcę dnia: „a”. Not chosen: dwie listy.
- 5. Ile trwa tura na ekranie, skoro runda ma teraz dwie? (wygląd, Mariusz)
  - Answer: 1 sekunda na turę przy najwolniejszym tempie. Mariusz, 2026-12-30, przekazane przez doradcę dnia: „a”. Not chosen: 1,5 sekundy.
- Ile energii natury kosztuje maga „Odskocz”?
  - Answer: 5, liczbę ustawia strojenie. Źródło: wyliczenie agenta na zlecenie doradcy dnia, 2026-12-30 („najwyższy koszt z 4–8, który nie psuje map”). Not chosen: 1, bo odskok byłby prawie darmowy; 8, bo matecznik i Martwa strefa wyraźnie tracą.
- Na których mapach napada lis, a na których wilk?
  - Answer: lis na Las — głębiej I–IV, wilk na Las — jar I–III, reszta bez zmian. Źródło: zlecenie doradcy dnia do obu tych map, 2026-12-30; Zbocze, grań i wyręb zostawił agentowi. Not chosen: lis także na Zboczu i grani, bo obronę zwierząt widać by było później, a na grani i tak decyduje mróz.
- 6. Czy „Iskra” ma bić mocniej i co z gałęzią „Rozbłysk”? (doradca dnia)
  - Answer: „Iskra” 12, liczbę ustawia strojenie. Źródło: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone. Not chosen: „Iskra” 6 bez zmian.
  - Answer: „Rozbłysk” zostaje za 3 punkty z nowym działaniem: „Iskra” zabiera zwierzęciu siły jak kopniak. Źródło: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone. Not chosen: gałąź znika z oddaniem punktów, bo drzewo Iskry miałoby same liczby, wbrew D-770.
- Liczby zwierząt z punktu 5 i „Podcięcie” za 3 punkty z punktu 6 *To do*?
  - Answer: przyjęte jako punkt wyjścia do strojenia. Źródło: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone; liczby lisa i wilka po zamianie ustawił agent na jego zlecenie. Not chosen: uskakujące zwierzę, którego kopniak męczy, bo wtedy jeden program jest najlepszy albo prawie najlepszy na każde zwierzę.

## Context

- Mariusz, 2026-12-30: „jeśli wykonuję zwykły cios bronią to cześć przeciwników może reagować unikiem, albo zasłonić się tarczą, albo wyprowadzić kontratak itp. to miałem na mysli przez turowość i przez to programy walki mogłyby zyskać dużo wiecej głębi”.
- Mariusz, 2026-12-30, przekazane przez doradcę dnia: „ja to chyba rozumiałem tak, że ten kontratak to by był jeszcze w mojej turze po prostu / tak samo odskok czy unik / analogicznie jeśli ja atakuję to zwierzę się uchyla przed tym atakiem, a to co robi w swojej turze to zupełnie inna para kaloszy”.
- Mariusz, 2026-12-30, przekazane przez doradcę dnia, potwierdzenie rundy z dwiema turami: „a - no moge też wykonać inną akcję, na przykład przygotować defensywę i wtedy bronię się przed ciosem i jednoczesnie kontratakuję, no po prostu możliwości wtedy jest dużo więcej potencjalnie na przyszłość”.
- Mariusz, notatka a private note: „A w turze atakującej ja atakuję, a przeciwnik używa swoich zdolności defensywnych. Wtedy dużo większe znaczenie będzie miało to z jakim przeciwnikiem walczymy i jak jest ułożony nasz program do walki.”
- Mariusz, 2026-12-30, o kolejności: „żeby nie ustawiać trudności dwa razy? pierwsze zadanie nie musiałoby się kończyć PR, ale nie musielibyśmy wyrzucać do kosza tego co już powstało”.
- Zmiana wchodzi na gałąź `task/walka-z-zapowiedzia` przed strojeniem; oba zadania mają jeden PR i jedno strojenie.
- Miarą zakresu są słowa Mariusza z odpowiedzi na pytanie 1: mechanika i podstawowe przykłady, bez dodatków. „Rozbłysk” i „Podcięcie” zostają w zakresie tylko dlatego, że to istniejące gałęzie, które przy nowych zasadach straciłyby działanie.
- Losuje się tylko unik. „Na przyszłość” znaczy według doradcy dnia, że dane mają unieść następne czynności i reakcje, a nie że wszystkie powstają teraz.
- Mariusz, 2026-12-30, o zasobie maga, przekazane przez doradcę dnia: „zawsze będziemy mogli to dostroić tempem generowania tego zasobu, albo dodać w przedmiotach czy długotrwałych czarach jakieś modyfikatory do tego / albo dedykowaną akcję medytacji/odpoczynku”. Wspólna energia na walkę, ogień i latarenkę jest zamierzonym wyborem gracza.
- Wyliczenie dokładnych rozkładów (`role.py`, wynik w `role.md`, katalog `.runs\project-refinement\reakcje\`): średnia strata zdrowia ze 100 i szansa śmierci, wytrzymałość 100, bez tarczy i leczenia:

  | Zwierzę, broń | Zawsze Uderz | Zawsze Odskocz i Uderz | Trzy reguły | Z kopniakiem | Z zapasem sił |
  |---|---|---|---|---|---|
  | lis, tłuk | 3, 0 % | 1, 0 % | 3, 0 % | 1, 0 % | 1, 0 % |
  | wilk, tłuk | 12, 0 % | 6, 0 % | 37, 0 % | 21, 0 % | 5, 0 % |
  | niedźwiedź, tłuk | śmierć | śmierć | 63, 3 % | 39, 0 % | 49, 2 % |
  | lis, patyk | 14, 0 % | 10, 0 % | 11, 0 % | 9, 0 % | 7, 0 % |
  | wilk, patyk | 42, 3 % | 33, 1 % | 37, 0 % | 21, 0 % | 14, 0 % |
  | niedźwiedź, patyk | śmierć | śmierć | 90, 35 % | 61, 10 % | 70, 16 % |

- Trzy reguły: „mocny → Odskocz; obrona → Kopnij; Zawsze → Uderz”. Program z kopniakiem i program z zapasem sił stoją w *Acceptance criteria*.
- Kopniak w obronę otwiera niedźwiedzia, a na wilku marnuje tury, bo obrona wilka kosztuje go 30 i tyle samo od razu wraca. Program z zapasem sił wystarcza na wszystkie trzy, ale na niedźwiedziu traci 49 zamiast 39.
- Jeden program może być prawie najlepszy na każde zwierzę: „Zawsze → Odskocz; obrona i zdrowie przeciwnika od 25 → Kopnij; Wytrzymałość od 60 → Uderz; Zawsze → Kopnij” traci tłukiem 1, 7 i 34. To zgodne z wyborem Mariusza z 2026-12-29, że jeden dobry program wystarcza, i jest nagrodą za warunek złożony.
- Przeszukanie kosztów obrony, sił i ciągów ciosów, jeszcze przed zamianą ról, jest w `rozne.md`, `rozne3.md` i `lis.md`. Dopóki kopniak szybko męczył uskakujące zwierzę, jeden program był najgorzej o kilka punktów gorszy od najlepszego na każde. Różnicę daje dopiero obrona, której kopniak nie wyczerpie.
- Każdy rodzaj terenu ma w danych jednego napastnika, więc program dopasowuje się do mapy i nie potrzebuje warunku o gatunku.
- Nowa postać bez wprawy na Las — głębiej, programy wzorcowe z samym „Uderz” w walce, 100 przejść, śmierci w walce na całej mapie: program przyzwoity 12 (z dawnymi liczbami wilka 42), najlepszy 1 (39), naiwny 38 (50). (`mapy_role.md`)
- Skrypty liczą w dziesięć razy mniejszych liczbach; `skala.py` pokazuje, że liczby z *To do* dają te same wyniki (`skala.md`).
- Odskok kosztuje wytrzymałości 10, bo przy koszcie 20 zjada wszystko, co wraca, i postać nie zbiera sił na cios (policzone na dawnych liczbach wilka: śmierć w 83 % walk).
- „Kopnij” zużywa wytrzymałość zwierzęcia, bo inaczej niedźwiedź pilnuje się bez końca i trzy reguły z nim nie wygrywają.
- Mag przy koszcie odskoku 5 i „Iskrze” 12, program „Zawsze → Odskocz; Zawsze → Iskra”: lis 1 straty i 25 energii, wilk 1 i 25, niedźwiedź 16 i 85. Z tłukiem i odskokiem zawsze: 13, 21 i 49 energii (`role.md`).
- Słaby punkt: dla maga ten jeden program jest najlepszy na każde zwierzę, a lis i wilk padają przed swoim mocnym ciosem. Ogranicza go tylko energia, wspólna z ogniem i latarenką. Przy „Iskrze” 8 niedźwiedź zabiera mu 68 zdrowia, więc sama mniejsza liczba tego nie rozwiązuje; strojenie ustawia ją razem ze zdrowiem zwierząt.
- „Rzuć” tłukiem zadaje 24 i zabija lisa albo wilka jednym rzutem. Dziś też tak jest z wilkiem (36 obrażeń, 24 zdrowia). Ceną jest stracona broń i gałąź „Rzut bronią”, więc zostaje.
- Kopanie z odskakiwaniem można powtarzać bez końca, bo kosztuje 10, a wraca 20, ale tłukiem na wilku traci się tak 21 zamiast 5, a na niedźwiedziu 75 i ginie w 28 % walk. To jest „oddanie tury ataku”, o którym mówił Mariusz.
- „Rozbłysk” w nowym działaniu: mag, który w obronę rzuca „Iskrę”, a poza nią uderza, traci na niedźwiedziu dalej 16, ale wydaje 67 energii zamiast 85; na lisie i wilku nic nie zmienia (`role.md`).
- „Podcięcie” za 3 punkty, program z kopniakiem i tłukiem: niedźwiedź 39 → 16, wilk 21 → 6, lis bez zmian (`role.md`).
- Próba na mapach (`mapy_role.md`, skrypty w `kopia_gry\`): kopia gry z gałęzi, poza repozytorium, z wgranymi punktami 1–7, 20 i 21 *To do*; mag z tłukiem, zapasem i wprawą, po 40 ziaren. Najlepszy program bez kopania w obronę rozwiązuje Las — głębiej I, II i IV, watahę i jar w 100 % przejść, wyręb w 92 %, Martwą strefę w 80 %, matecznik w 55 %, Zbocze w 70 %, legowisko w 100 %, a watahę III w 20 %.
- Ta sama kopia z postacią, która płaci wytrzymałością: matecznik 80 % z kopaniem w obronę i 72 % bez, wataha 90 % i 90 % (średnio 82 i 88), wyręb 67 % i 67 %, Las — głębiej IV 100 %. Rzemieślnika z jego własnymi rzeczami nie sprawdzono.
- Program maga, który w obronę wilka kopie, spada na wyrębie do 5 %, a w Martwej strefie do 0 %. Dlatego programy wzorcowe trzeba zmienić przed strojeniem, a nie po nim.
- Wilk z 30 zdrowia rozbijał te mapy także dobremu programowi (wyręb 17 %, Martwa strefa 37 %), więc zostaje 24.
- Koszt odskoku maga 1, 5 i 8 na tych samych mapach, najlepszy program: matecznik 92, 55 i 37 %, Martwa strefa 85, 80 i 62 %, wyręb 100, 92 i 85 %. Słaby punkt: matecznik traci już przy 5.
- Jar z wilkiem i dzisiejszą częstością lisa wychodził łatwiejszy od watahy (średnio 92 % wobec 86 %), wbrew D-448; z częstością z punktu 21 ma 78, 67 i 50 %.
- Las — głębiej I–IV z lisem nie rośnie w trudności: próba daje na I, II i IV po 100 %, a w pomiarze gałęzi z wilkiem stopnie różniły się głównie śmiercią w walce. Las — głębiej I już w tamtym pomiarze nie był trudniejszy od Lasu (95 % wobec 94 %). Nie sprawdzono też, czy Martwa strefa zostaje trudniejsza od nowego jaru.
- Łup: skóry i kły wilka gracz dostaje na watasze i na Zboczu, które otwierają się po Las — głębiej, a pierwsza mapa, na której pomaga „kaftan ze skóry”, to Zbocze — grań. Pętla zarobkowa na Las — głębiej przestaje przynosić skóry i kły, a zaczyna je dawać jar.
- Skutki zamiany poza tym zadaniem: wstawka fabularna maga na Las — głębiej mówi o wilku (a private note, jeszcze nie w grze), a zaplanowana mapa Pustkowie — głusza ma lisy jako trudność (a private note). Oba zgłoszone doradcy dnia 2026-12-30.
- Model i kopia gry z tymi samymi zasadami dają te same straty w pojedynczych walkach (różnica do 1 punktu, `kopia_gry\fight.mjs`; sprawdzone dla lisa, wilka i niedźwiedzia z liczbami z punktu 5). Model nie liczy zużycia broni, opatrunków ani „Rzuć”; kopia nie ma nowych „Podcięcia” i „Rozbłysku”.
- Niezależna krytyka z 2026-12-30: druga osoba-agent policzyła tabelę własnym programem i dostała te same 30 komórek. Zasady uznała za spójne. Jej uwagi są naniesione w *To do* 2–6, 12, 14, 15, 17, 20 i 21 oraz wyżej w *Context*. Lista rzeczy zostawionych wykonawcy: `.runs\decisions-list\zadanie_loop2_reakcje_zwierzat_w_walce.md`.
- Makiety: `makieta-znaki.png`, `makieta-runda-rzemieslnik.png`, `makieta-runda-mag.png` i `makieta-program.png` w tym samym katalogu.
- Pięć pytań z a private note:
  1. Rodzaj: przeciwnik (4). Zasób postaci nie jest nowym rodzajem, bo mag ma go już dziś.
  2. W danych: zasób zawodu, koszty czynności, szansa uniku, obrona i wytrzymałość zwierzęcia. W kodzie: podział rundy na dwie tury z reakcją, płacenie zasobem i losowanie uniku, bo te zasady gracz widzi w każdej rundzie.
  3. Nowa reguła: „Wytrzymałość od 50 → Uderz” albo „Przeciwnik szykuje obronę → Kopnij”. Atak i odskok w tej samej rundzie też są nowe.
  4. Uczą tego Las — wataha (wilk) i Las — matecznik (niedźwiedź). Na watasze lepiej wypada program, który nie kopie w obronę, a na mateczniku, u postaci z wytrzymałością, program, który w nią kopie. Las — głębiej (lis) uczy samych sił i odskoku.
  5. Zastępuje osłonę jako ruch, przewracanie zwykłym kopnięciem, wyjątek „odskok nie działa na zwykły cios”, dzisiejsze działanie gałęzi „Rozbłysk” i wyjątek dla „Kopania” w D-770.
- Miejsca w kodzie gałęzi: `combatTurn`, `characterTurn` i `creatureMove` w `src/browser/sim/combat.ts`, `Fight` w `src/browser/sim/combat-spells.ts`, `MOVE_KINDS` i `CREATURES` w `src/browser/sim/data/creatures.ts`, `chooseCombatRule` w `src/browser/sim/program.ts`.
- Całość przyjął z góry doradca dnia, 2026-12-30, w granicach odpowiedzi; to nie jest przyjęcie Mariusza. Założenia agenta: punkty 4, 6, 8–10, 14, 16 i 17 z *To do*, częstość napaści na jarze, wszystkie liczby startowe oraz to, że zwierzę płaci siłami tylko za obronę. Przy ciosach za siły nie znalazł się jeden cennik dla trzech zwierząt.

### Dla sesji loop2-walka-z-zapowiedzia

Kawałki to numery z planu tej sesji, `.runs/task-cycles/walka-z-zapowiedzia/plan.md` w jej katalogu roboczym.

| Kawałek | Co z nim |
|---|---|
| 2, 4, 5, 6 | Zostają bez zmian. |
| 1 — decyzje | Zostaje zrobiony, a dochodzi poprawka decyzji z *Decisions in play* i nowe wpisy z *Settlements to record*. |
| 3 — warunek „Przeciwnik szykuje” | Zostaje. Trzeci wybór dostaje nazwę „obronę”, a warunek może być spełniony dla ciosu i obrony naraz. |
| 7 — silnik tury | Przerobić: runda z dwiema turami, zasoby, losowanie uniku, obrona zwierzęcia. |
| 8 — programy wzorcowe | Przerobić po silniku: na wilka bez kopania w obronę. |
| 15 — znaki | Zostają trzy znaki; dochodzą znak uniku i znak kontrataku. Tarcza zostaje przy warunku, a nad zwierzęciem już jej nie ma. |
| 32 — drzewa na Postaci i w Wiedzy | Zostaje; zmieniają się opisy „Podcięcia”, „Kontry” i „Rozbłysku”. |
| 9 — liczby zwierząt | Zmienia się: pomiar po kawałku 8 dotyczy starych zasad i trzeba go powtórzyć; punkt startu z punktów 2, 5 i 21, a strojenie obejmuje też koszty czynności. |
| 10–14 — testy walki i przyrządu | Zostają w planie, ale sprawdzają nowe zasady. |
| 16, 17, 22 — kronika i scena | Zmieniają się: dwie tury z reakcją, dwa znaki, paski sił. |
| 18–20 — zapis gry | Zmienia się numer: wersja 47, bo 45 i 46 biorą inne zadania. Przeniesienie rusza od wersji 46 i potrzebuje jej pełnego dokumentu, a „gra starsza niż nowa walka” znaczy starsza niż 47. Zapis walki trzyma dwie tury i reakcje. |
| 21 — zdanie po przeniesieniu | Zmienia się treść, punkt 19. |
| 23 — długość tury | Zmienia się: 1 sekunda na turę zamiast 1,5. |
| 24, 25 — zegar i spacer po scenie | Zostają, liczone od nowej długości. |
| 26, 27 — edytor i znak przy warunku | Zostają; dochodzą nazwa „obronę”, warunek „Wytrzymałość” i podpis, w czyjej turze reguła działa. |
| 28–31 — testy ekranów | Zostają w planie, z nowymi liczbami i zwierzętami. |
| 33 — przewodniki | Zostaje, z nowymi zasadami. |

Dochodzą kawałki: zasób postaci i zwierzęcia w danych i w silniku; losowanie uniku; warunek „Wytrzymałość”; pasek sił postaci i zwierzęcia; nowe „Podcięcie” i „Rozbłysk”; zamiana lisa i wilka na mapach razem z celami, zdaniami, testami i komentarzami w `maps.ts`, które mówią o wilkach albo lisach.

W opisie a private note przestają obowiązywać:

- *To do* 1: jedna czynność na turę; 2: liczby i ruch „osłona”; 3: odskok tylko na mocny cios, zawsze udany; 4 i 5: całe; 10: „Podcięcie”, „Kontra” i „Rozbłysk”; 11: nazwa „osłonę” i jeden rodzaj na turę; 13: tarcza nad zwierzęciem i jeden znak naraz; 14: odbicie od osłony i przewrócenie zwykłym kopnięciem; 15: 1,5 sekundy; 16: treść zdania po przeniesieniu; 17: reguły na osłonę.
- Pytania: M2 (długość tury), wybór tarczy jako znaku nad zwierzęciem, pytanie 2 (wyjątek dla „Kopania”), pytanie 7 co do działania „Podcięcia”.
- *Settlements to record* 1–4, 8, 11 i 13 oraz zdanie z wiersza 14, że samo „Uderz” już nie wystarcza.
- *Context*: „bez losowania” z wyboru Mariusza z 2026-12-29. Mariusz zmienił to 2026-12-30 tylko dla uniku.

Zostają: *To do* 6–9 i 12, pozostałe części wymienionych punktów i pozostałe wiersze ustaleń.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Cytaty z gałęzi `task/walka-z-zapowiedzia`. D-1240–D-1245 nie są jeszcze wydane.

- D-140: „A turn has three steps: the creature announces its move, the character acts, and the creature carries out what it announced”. Zmiana: runda ma zapowiedź i dwie tury, każda z reakcją drugiej strony. Zdania o straconych turach i paleniu zostają.
- D-143: „The first attack of any creature brings the condition „Przeciwnik szykuje” (D-1242) into the Understanding as well”. Bez zmiany.
- D-144: „„Odskocz”, which makes a strong blow of the creature (D-1240) in that turn miss whole and lowers no other blow”; „„Kontra” wounds only where the dodge avoided a strong blow”; „„Iskra” deals 6 damage”. Zmiana: odskok jest reakcją z szansą 70 %, działa na każdy cios i kosztuje zasób; „Kontra” rani po każdym udanym odskoku; „Iskra” zadaje 12.
- D-145: „Every weapon loses one blow of wear with each strike it deals”. Bez zmiany.
- D-146: „The current data limits an encounter to 40 combat turns, each an exchange with at most one action of each side”. Zmiana: limit liczy rundy, a w rundzie postać ma czynność i obronę.
- D-147: „Each turn reads the creature's announcement before the action of the character”. Zmiana: dochodzi obrona w zapowiedzi, reakcja zwierzęcia i obrona postaci.
- D-193: „a dodge has its effect when a strong blow (D-1240) missed by it”. Zmiana: gdy chybił jakikolwiek cios.
- D-309: „the combat rule the turn would choose stands on the background `rule-winning`”. Zmiana: także reguła obrony.
- D-496: „„Unik przed ciosem” „Kontra” 1”. Bez zmiany.
- D-498: „„Podcięcie” has one rank for 3 points, with which a creature that „Kopnij” topples (D-1241) loses two turns instead of one; „Kontra” +2 damage to the creature at each „Odskocz” that avoided a strong blow, prices 2, 2”. Zmiana: „Podcięcie” przewraca kopnięte zwierzę, które szykuje obronę; „Kontra” działa po każdym udanym odskoku.
- D-545: „a bought branch is not in the data or belongs to another skill”. Bez zmiany.
- D-175: „Each spell costs the mage nature energy”. Zmiana: energię zabierają też „Uderz”, „Rzuć” i „Odskocz”.
- D-177: „the program passes over a program rule with that spell and picks a later one”. Zmiana: to samo dla czynności walki i wytrzymałości.
- D-141: „Editing the program during the encounter leaves its resolution minute, attack generator and cooldown intact”. Zmiana: dochodzi losowanie uniku.
- D-379: „„Druga skóra”, „Rozbłysk” and „Zawierucha”, price 3 each”. Bez zmiany ceny; „Rozbłysk” dostaje nowe działanie.
- D-770: „The tree „Kopanie” is the exception: it may hold branches with a number alone”. Zmiana: wyjątek znika, bo „Podcięcie” znów nie jest liczbą.
- D-791: „No power acts at a blow or a throw that bounced off a guard (D-1241)”. Zmiana: tylko słowo o osłonie.
- D-830: „A turn lasts 1.5 seconds at the pace 1×”. Zmiana: 1 sekunda na turę, dwie tury w rundzie.
- D-831: „A turn begins with the creature's announcement and holds the action of the character and then the move of the creature (D-140)”. Zmiana: runda zaczyna się od zapowiedzi, a każda tura pokazuje czynność i reakcję na nią.
- D-833: „the signs on the creature do not cover each other”. Bez zmiany.
- D-1240: „A move is an ordinary blow, a strong blow or a guard”. Zmiana: tylko ciosy, liczby z punktu 5, a obrona zwierzęcia osobno.
- D-1241: „„Uderz”, „Rzuć” and „Iskra” miss a creature in its guard”; „„Kopnij” wounds a creature in its guard as at any other move and topples it”. Zmiana: obrona działa w turze postaci na „Uderz” i „Kopnij”, a nie na „Rzuć” i „Iskrę”; u niedźwiedzia cios rani i wraca kontratakiem, a przewraca dopiero „Podcięcie”.
- D-1242: „One good program answers every creature”. Zmiana: trzeci wybór to obrona, może być spełniony razem z rodzajem ciosu, a uzasadnienie zostaje.
- D-1243: „Each kind of move has a coloured sign of its own”. Zmiana: znak ciosu i znak obrony stoją obok siebie.
- D-1244: „„Uderz” alone is no longer enough”. Zmiana: zdanie z punktu 19.
- D-1245: „it is the blow of its strongest move”. Bez zmiany; kontratak się w to nie liczy.
- D-388: „a wolf that attacks as D-142 gives”. Zmiana: na Las — głębiej napada lis; liczby D-142 zostają.
- D-327 i D-328: przykłady sprawdzeń z wilkiem na Las — głębiej. Zmiana: przykłady z lisem.
- D-335: „the row names the combat rule the turn would choose, as D-309 gives”. Zmiana: przy dwóch regułach nazywa tę z tury postaci.
- D-438: „each next map can be solved with what the maps before it gave”. Bez zmiany; skóry i kły dają wataha i Zbocze.
- D-448: „A map is harder than the map that opens it”. Bez zmiany; dlatego wilki na jarze przychodzą częściej.
- D-464: „A rung has the same resources in the same order, the same attackers”. Bez zmiany; dlatego lis i wilk zmieniają się na całych ciągach map, od I do ostatniej.
- D-480: „from each wolf 1 skin and 1 fang, from the bear 1 fur, always”. Bez zmiany; lis dalej nic nie zostawia.

## Settlements to record

Candidates: 14 shown, 14 accepted — 2026-12-30

Wiersze 1–5 i 9–12 powtarzają wybory Mariusza. Pozostałe przyjął z góry doradca dnia, nie Mariusz. Nowe decyzje biorą numery D-1260–D-1263 z zakresu D-1260–D-1279.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Runda walki to zapowiedź i dwie tury; na turę jednej strony druga od razu reaguje, a reakcja nie zabiera jej tury. | sentence of D-140 | Mariusz, *Context*, „kontratak to by był jeszcze w mojej turze” | czy obrona zabiera następny atak |
| 2 | Czynności walki zużywają jeden zasób postaci, zależny od zawodu: mag energię natury, inni wytrzymałość; maksimum jest cechą postaci w danych. | decision D-1260 | pytania o zasób, wybór Mariusza | czy wytrzymałość ma każdy |
| 3 | Odskok i unik zwierzęcia mają szansę w procentach, a nic innego się nie losuje; wynik zależy od przejścia, napaści, rundy i strony, nie od programu. | decision D-1261 | pytanie o losowość, Mariusz; *To do* 4 | czy zmiana programu losuje od nowa |
| 4 | Zwierzę broni się przed „Uderz” i „Kopnij”, dopóki starcza mu wytrzymałości; czary i rzut zawsze trafiają. | decision D-1262, zastępuje D-1241 | pytanie „Przed czym zwierzę się nie obroni?”, Mariusz | czy „Iskra” chybia jak dziś |
| 5 | Lis się nie broni, wilk uskakuje, niedźwiedź kontratakuje; lis jest najłatwiejszy, niedźwiedź najtrudniejszy. | sentence of D-1240 | pytanie 1, Mariusz | role sprzed zamiany |
| 6 | Na Las — głębiej napada lis, a na Las — jar wilk. | sentence of D-388 | pytanie o mapy, doradca dnia | wilk na pierwszej mapie z napaścią |
| 7 | „Kopnij” samo nie przewraca; robi to „Podcięcie”, a zużywanie sił zwierzęcia zostaje przy kopnięciu. | sentence of D-498 | pytanie „Co robi „Kopnij”?” | przewracanie od początku |
| 8 | „Rozbłysk” sprawia, że „Iskra” zabiera zwierzęciu siły. | sentence of D-379 | pytanie 6 | gałąź bez działania |
| 9 | Program jest jedną listą reguł: w turze zwierzęcia działa tylko „Odskocz”, w turze postaci pozostałe, a przy regule stoi podpis. | decision D-1263 | pytanie 4, Mariusz | dwie listy |
| 10 | „Przeciwnik szykuje obronę” obejmuje każdy rodzaj obrony i może być spełnione razem z rodzajem ciosu. | sentence of D-1242 | pytanie 3, Mariusz; *To do* 12 | osobny warunek na unik i kontratak |
| 11 | Unik i kontratak mają na scenie osobne znaki obok znaku ciosu; następna obrona nie dostaje znaku z automatu. | sentence of D-1243 | pytanie 3, Mariusz | tarcza nad zwierzęciem |
| 12 | Tura trwa 1 sekundę przy tempie 1×. | sentence of D-830 | pytanie 5, Mariusz | 1,5 sekundy |
| 13 | Kontratak jest ciosem zwierzęcia dla tarczy, napierśnika, „płomyka” i Otuliny, a postać przed nim nie odskakuje. | sentence of D-1262 | *To do* 9 | kontratak poza ochroną |
| 14 | Każde drzewo ma gałąź, która nie jest liczbą, także „Kopanie”. | sentence of D-770 | *To do* 6 | wyjątek zostaje bez powodu |

## Out of scope

- Przeciwnik z tarczą; dane mają go unieść jako trzeci rodzaj obrony.
- Czynność „Przygotuj kontrę”, czyli przygotowana obrona z kontratakiem; później. Dane czynności mają ją unieść.
- Wytrzymałość poza walką, modyfikatory zasobu z przedmiotów i długotrwałych czarów, odpoczynek i medytacja.
- Warunek „Przeciwnik to…”.
- Nowe pozy zwierząt.
- Pełny pomiar wszystkich map; wchodzi na koniec etapu walki.


---

# Second description: the announced move

---
title: "loop2: przeciwnik zapowiada ruch, a program na niego odpowiada"
status: draft
created: 2026-12-29
updated: 2026-12-30
tags: [zadanie]
related: "a private note"
---

# Przeciwnik zapowiada ruch, a program na niego odpowiada

> [!warning] Część tego opisu nie obowiązuje
> Zmienia go a private note, na tej samej gałęzi i w tym samym PR. Gdzie się różnią, wiąże tamten opis. Punkty *To do* i ustalenia z dopiskiem „**nieaktualne**” wdrażaj według niego; co zostaje z planu, mówi jego rozdział „Dla sesji loop2-walka-z-zapowiedzia”.

> Tuż przed wdrożeniem sprawdź ten opis z kodem po porządkach: po usunięciu kółek zależności (a private note) i po zmianie, po której nowej czynności nie da się dodać do gry do połowy (a private note). Opis powstał na `main` e78eadf3c.

Status: ready for cycle
Project relation: independent
Defect introduced by: none

## Description

### Need

- Dziś niedźwiedź i lis mają jedną regułę, „uderz”, a wilk poza tym odskakuje przy małym zdrowiu, więc program nie ma na co reagować i o walce decydują zdrowie i siła ciosu.
- Odczuwa to gracz, który pisze program do walki i ma na nią mały wpływ.
- Bez zmiany nowe umiejętności i rzeczy do walki dalej zmieniają tylko liczby.

### To do

1. **Nieaktualne: runda ma dwie tury, każda z reakcją drugiej strony.** Każda tura walki ma trzy kroki: zwierzę zapowiada ruch, postać robi swoje, zwierzę wykonuje zapowiedziany ruch. Tak samo jest, gdy postać została napadnięta. Zwierzę pokonane czynnością postaci nie wykonuje ruchu.
2. **Nieaktualne: liczby i osłona jako ruch; lis i wilk zamienili się rolami.** Zwierzę powtarza w kółko stały ciąg ruchów z danych gry, bez losowania i bez warunków, od pierwszego ruchu w każdej walce. Liczby startowe:

   | Zwierzę | Zdrowie | Ciąg ruchów |
   |---|---|---|
   | wilk | 36 | ugryzienie 6 (zwykły cios) → skok 16 (mocny cios) → krąży (osłona) |
   | niedźwiedź | 90 | cios łapą 9 (zwykły cios) → cios łapą 9 (zwykły cios) → przygniecenie 30 (mocny cios) |
   | lis | 48 | ukąszenie 9 (zwykły cios) → uskakuje (osłona) |

3. **Nieaktualne: odskok działa na każdy cios, z szansą 70 %.** „Odskocz” sprawia, że mocny cios w tej turze chybia w całości: nie rani i niczego nie zużywa: ani tarczy, ani napierśnika, ani Otuliny z „Drugą skórą”, ani osłabienia z „płomyka” na broni. Zwykłego ciosu nie zmniejsza. Wprawę daje tylko odskok, po którym mocny cios chybił.
4. **Nieaktualne w całości.** W zwierzę w osłonie nie trafiają „Uderz”, „Rzuć” i „Iskra”: nie ranią, nie dają wprawy i nie uruchamiają mocy zaklętej broni. „Uderz” nie zużywa wtedy broni. Rzucona broń przepada jak zawsze, a „Iskra” zabiera energię.
5. **Nieaktualne w całości.** „Kopnij” w zwierzę w osłonie rani je jak zwykle i przewraca: zwierzę traci następną turę. W innej chwili „Kopnij” tylko rani.
6. „Traci tury” to jeden skutek, niezależnie od źródła: przewrócenie, „Zawierucha” (2 tury), „Szron” (1 tura) i szron z broni (1 tura). Liczy się od następnej tury, więc ruch już zapowiedziany dochodzi do skutku. Zwierzę, które traci turę, niczego nie zapowiada, a potem wraca do ruchu, który wypadłby w tej turze: stracona tura odkłada ruch, a go nie kasuje. Póki skutek trwa, „Zawieruchy” i „Szronu” nie da się rzucić, a szron z broni czeka.
7. „Żar”, „Szron” i „Zawierucha” działają także na zwierzę w osłonie. Ogień z „Żaru” zabiera zdrowie tuż przed ruchem zwierzęcia, jak dziś: pierwszy raz w turze rzucenia, także w turze, którą zwierzę traci. Tak samo ogień z broni.
8. „Rzuć” zadaje dwa razy tyle, co rzucona broń, zamiast trzech.
9. Ochrona tarczy i napierśnika to jedna suma odejmowana od ciosu. Tarcza sama może zatrzymać cały cios, a napierśnik nie zdejmuje go do zera, jak dziś.
10. Gałęzie umiejętności (**nieaktualne: „Podcięcie”, „Kontra” i „Rozbłysk”**):
    - „Parowanie”, „Kop w łapę” i „Zwinny odskok” znikają, a z nimi czynność „Kopnij w łapę” i jej ikona, także rysunek z zadania a private note, jeśli weszło ono wcześniej;
    - „Podcięcie” ma jedną rangę za 3 punkty: kopnięte w osłonie zwierzę traci dwie tury zamiast jednej;
    - „Kontra” rani tylko wtedy, gdy odskok uniknął mocnego ciosu, dalej bez tarczy w ręce, i otwiera się od poziomu 1 zamiast 4;
    - „Dłuższy szron” daje jedną straconą turę więcej za rangę;
    - „Kruchy lód” wzmacnia „Iskrę” w zwierzę, które traci tury, niezależnie od powodu;
    - „Rozbłysk”: „Iskra” trafia także w zwierzę w osłonie, a pierwszeństwo w turze znika.
11. **Nieaktualne: trzeci wybór to „obronę” i może być spełniony razem z ciosem.** Warunek „Przeciwnik szykuje” z wyborem „zwykły cios”, „mocny cios” albo „osłonę” jest w programie. Jest spełniony, gdy zwierzę zapowiedziało w tej turze ruch tego rodzaju. Poza walką i w turze, którą zwierzę traci, nie jest spełniony żaden z trzech. Nowy warunek zaczyna od „zwykły cios”, pierwszego na liście.
12. Warunek odkrywa pierwsza napaść dowolnego zwierzęcia, razem z „Uderz”, „Kopnij” i „Odskocz”.
13. **Nieaktualne: nad zwierzęciem stoi znak ciosu i osobny znak obrony, bez tarczy.** Zapowiedź widać na scenie po pozie zwierzęcia, z klatek, które gra już ma (wybór w *Context*), i po małym znaku nad jego głową, jednym na rodzaj ruchu: wykrzyknik, dwa wykrzykniki albo tarcza. Ten sam znak, własny i kolorowy, w pikselach, stoi przy warunku w regule. Znak stoi przez całą turę, aż do wykonania ruchu. Przy ograniczonych animacjach stoi nieruchomo nad obrazami czynności, bez osobnego obrazu zapowiedzi. Stracone tury mają jeden znak, dzisiejsze gwiazdki ogłuszenia, niezależnie od źródła. Widoczna zmiana: po „Szronie” nie ma już na zwierzęciu osobnego znaku lodu, a w kronice zdań o szronie. Oba znaki nie zasłaniają się.
14. **Nieaktualne: zdania o osłonie i przewróceniu kopnięciem.** Przy napaści, zanim zaczną się tury, kronika podaje cały ciąg ruchów zwierzęcia z rodzajem każdego, a scena pokazuje pierwszą zapowiedź, także w pauzie po pierwszej napaści. Potem kronika podaje w każdej turze zapowiedź przed czynnością postaci, np. „Wilk szykuje się do skoku”, a po niej, czy cios trafił, chybił albo odbił się od osłony, i czy zwierzę się przewróciło. Każdy ruch ma w danych własne słowa, więc „cios łapą” nie czyta się „gryzie”. Turę straconą z dowolnego powodu opisuje jedno zdanie: „{zwierzę} traci turę”.
15. **Nieaktualne: tura trwa 1 sekundę.** Tura trwa na ekranie 1,5 sekundy przy tempie 1×, a przy szybszym tyle razy krócej, ile razy szybsze jest tempo. Zegar gry na ekranie zwalnia, gdy tury potrzebują więcej czasu niż 5 minut gry. Gdy potrzebują mniej, idzie zwykłym tempem, a po ostatniej turze stoi jej ostatni obraz. Po zmianie programu w walce scena wraca do pierwszej zmienionej tury i pokazuje dalsze w pełnej długości. Po wczytaniu gry wchodzi w turę odpowiadającą minionej części walki. Turę zbyt krótką, by ją zobaczyć, scena dalej pomija. Walka dalej kosztuje 5 minut gry, a jej tury są znane od napaści.
16. **Nieaktualne: treść zdania o walce.** Zapis starszej gry jest przenoszony: „Kopnij w łapę” w programach zamienia się w „Kopnij”, a drzewo, w którym kupiono usuniętą gałąź albo drugą rangę „Podcięcia”, wraca puste ze wszystkimi punktami. Powiadomienie po przeniesieniu mówi raz jednym zdaniem, że walka się zmieniła: samo „Uderz” już nie wystarcza, a warunek „Przeciwnik szykuje” pozwala odpowiedzieć na zapowiedź. Zdanie widzi tylko gracz, który zna już jakieś zwierzę, i stoi ono przed zdaniem o przerwanym wytwarzaniu, które jest ostatnie.
17. **Nieaktualne: reguły na osłonę i liczby z punktu 2.** Programy wzorcowe map z walką dostają reguły na mocny cios i osłonę. Szybki pomiar tych map przechodzi przed scaleniem, a liczby z punktu 2 są poprawione tak, by dobry program tracił w walce najwyżej tyle, co dziś: osobno dla każdego zwierzęcia, tym samym sprzętem, bez leczenia, dzisiejszy najlepszy program wobec nowego.

### Questions to settle

- Czy jeden dobry program ma wystarczać na wszystkie zwierzęta, czyli czy warunek pyta o rodzaj ruchu, czy o konkretny ruch? (M1, Mariusz)
  - Answer: Jeden dobry program wystarcza na wszystkie zwierzęta. Warunek „Przeciwnik szykuje…” pyta o rodzaj ruchu: zwykły cios, mocny cios albo osłona.
  - Not chosen:
    - warunek o konkretny ruch, np. „skok wilka” — na każde zwierzę osobne reguły, a lista rośnie z każdym nowym
    - jeden program wygrywa z każdym zwierzęciem, a dopasowany traci mniej — drugi nowy warunek „Przeciwnik to…” i wyjątek od „kopnij w osłonę”, a w wyliczeniu wyraźny zysk tylko u niedźwiedzia
  - Source: Mariusz, 2026-12-29, przekazane przez doradcę dnia: „ok, a”
- Jak długo trwa tura na ekranie i czy przyspiesza razem z tempem gry? (M2, Mariusz)
  - Answer: Tura trwa 1,5 sekundy przy najwolniejszym tempie, a przy szybszych odpowiednio krócej.
  - Not chosen:
    - 1,5 sekundy przy każdym tempie — każdą walkę widać w całości, ale szybkie przewijanie zwalnia przy każdym ataku
  - Source: Mariusz, 2026-12-29, przekazane przez doradcę dnia: „a”
- Po czym widać na scenie i w kronice, co zwierzę szykuje? (M3, Mariusz)
  - Answer: Poza zwierzęcia i mały znak nad głową, jeden na każdy rodzaj ruchu, ten sam przy warunku w programie, a w kronice zdanie o zapowiedzi.
  - Not chosen:
    - sama poza — na telefonie łatwo ją przeoczyć
    - napis pod sceną, bez nowych póz — walkę się czyta, a nie ogląda
  - Source: Mariusz, 2026-12-29, przekazane przez doradcę dnia: „jesli chodzi o walkę to b”
- Które rysunki trzech znaków? (Mariusz)
  - Answer: Wykrzyknik przy zwykłym ciosie, dwa wykrzykniki przy mocnym, tarcza przy osłonie. Rysunki i kolory stoją w *Context*.
  - Not chosen:
    - jeden ślad pazura, trzy ślady, tarcza — jeden ślad w powiększeniu przypomina patyk
    - kieł, otwarte szczęki, zwinięta kula — trudniej odróżnić na telefonie
    - obrazki z gotowego zbioru i wersje jednokolorowe — odpadły z wyborem kolorowych, własnych ikon
  - Source: Mariusz, 2026-12-29, przekazane przez doradcę dnia: „zestaw 2, wykrzykniki i tarcza, wybór Mariusza”
- Czy zwierzętom wystarczą pozy, które gra już ma? (Mariusz, z obrazka `.runs\project-refinement\walka\telefon-pozy.png`)
  - Answer: Wystarczą. Niedźwiedź szykuje przygniecenie w pozie A, czyli w szóstej klatce arkusza `assets/sprites/bear-poses.png`.
  - Not chosen:
    - poza B, dziesiąta klatka tego arkusza — wygląda jak potknięcie, a nie zapowiedź
    - dorysować niedźwiedzia na tylnych łapach — jeszcze jeden rysunek i wybór; zostaje pomysłem na później
  - Source: Mariusz, 2026-12-29, przekazane przez doradcę dnia: „na razie wystarczą”
- Od którego poziomu Uniku kupuje się „Kontrę”, skoro po usunięciu „Zwinnego odskoku” drzewo nie ma nic do kupienia przed poziomem 4? (6, doradca dnia)
  - Answer: Od poziomu 1, ceny rang 2 i 2 bez zmian.
  - Not chosen:
    - zostaje na poziomie 4 — zdobyte wcześniej punkty Uniku leżą bez użytku
  - Source: doradca dnia za Mariusza, 2026-12-29, niepotwierdzone przez Mariusza: „6 a”
- Ile kosztuje „Podcięcie”, które ma teraz jedną rangę zamiast dwóch po 2 punkty? (7, doradca dnia)
  - Answer: 3 punkty, jak inne gałęzie, które zmieniają zasadę, a nie liczbę.
  - Not chosen:
    - 2 punkty, jak dzisiejsza pierwsza ranga — odstaje od ceny gałęzi, które zmieniają zasadę
  - Source: doradca dnia za Mariusza, 2026-12-29, niepotwierdzone przez Mariusza: „7 a”
- Co gracz wie o ruchach zwierzęcia, zanim zaczną się tury, zwłaszcza w pauzie po pierwszej napaści, gdy pisze pierwszą regułę? (8, doradca dnia)
  - Answer: Kronika przy napaści podaje cały ciąg ruchów zwierzęcia z rodzajem każdego, a scena pokazuje już pierwszą zapowiedź.
  - Not chosen:
    - tylko pierwsza zapowiedź — resztę gracz poznaje dopiero w walce
  - Source: doradca dnia za Mariusza, 2026-12-29, niepotwierdzone przez Mariusza: „8 a”, „gra już dziś podaje zasady zwierzęcia przy napaści, więc to utrzymanie obecnego zachowania”
- Czy mocny cios, który chybił po odskoku, zużywa Otulinę z „Drugą skórą” i osłabienie z „płomyka”? (9, doradca dnia)
  - Answer: Nie: chybiony cios niczego nie zużywa.
  - Not chosen:
    - zużywa, jak dziś cios zbity odskokiem do zera — wyjątek od zasady, że cios chybia w całości
  - Source: doradca dnia za Mariusza, 2026-12-29, niepotwierdzone przez Mariusza: „9 a”
- Czy zadanie usuwa i łączy umiejętności, które nowa walka zastępuje? (M4, Mariusz)
  - Answer: Tak, według całej tabeli z propozycji, a „Zwinny odskok” znika bez zastępstwa.
  - Not chosen:
    - cała tabela, a „Zwinny odskok” zmniejsza zwykły cios o połowę — jedna zasada więcej: dochodzi 8 zamiast 7
    - nic nie usuwać — nie znika żadna zasada, a dochodzi 5 i nowy warunek
  - Source: Mariusz, 2026-12-29, przekazane przez doradcę dnia: „tak jak rekomendujesz”
- Czy tury dalej liczą się razem w piątej minucie, czy jedna tura to jedna minuta gry? (1, doradca dnia)
  - Answer: Jak dziś: walka kosztuje 5 minut gry, tury są znane od ataku, a zegar gry na ekranie zwalnia na czas walki.
  - Not chosen:
    - jedna tura to jedna minuta gry, liczona na bieżąco — stan walki trafia do zapisu gry, długa walka dłużej spala ognisko, cofnięcie drogie
  - Source: doradca dnia za Mariusza, 2026-12-29, niepotwierdzone przez Mariusza: „1 a”
- Co z Kopaniem, które po połączeniu nie ma gałęzi nieliczbowej, wymaganej przez D-770? (2, doradca dnia)
  - Answer: Wyjątek dla Kopania w D-770. Warunek odpowiedzi, wybór usuwania w M4, jest spełniony.
  - Not chosen:
    - przewracanie dopiero po kupieniu Podcięcia — nowy gracz nie ma dobrej odpowiedzi na osłonę poza leczeniem, cofnięcie średnie
  - Source: doradca dnia za Mariusza, 2026-12-29, niepotwierdzone przez Mariusza: „2 a (tylko przy M4 a)”
- Co dzieje się z programami i kupionymi gałęziami, które gracze już mają? (3, doradca dnia)
  - Answer: Przeniesienie według D-206: „Kopnij w łapę” zamienia się w „Kopnij”, drzewo z usuniętą gałęzią wraca puste ze wszystkimi punktami. Gra mówi raz, jednym zdaniem i wprost, że samo „Uderz” już nie wystarcza i że nowy warunek pozwala odpowiedzieć na zapowiedź.
  - Not chosen:
    - reguły z „Kopnij w łapę” znikają z programów, a gra je wymienia — dziura w programie, cofnięcie średnie
  - Source: doradca dnia za Mariusza, 2026-12-29, niepotwierdzone przez Mariusza: „3 a”, „jedno zdanie o zmianie walki ma mówić wprost, że samo „Uderz” już nie wystarcza i że nowy warunek pozwala odpowiedzieć na zapowiedź”
- Kiedy gracz poznaje warunek „Przeciwnik szykuje…”? (4, doradca dnia)
  - Answer: Przy pierwszej napaści, razem z Uderz, Kopnij i Odskocz.
  - Not chosen:
    - po pierwszej pokonanej napaści — pierwszy niedźwiedź zabija program bez odskoku, cofnięcie tanie
  - Source: doradca dnia za Mariusza, 2026-12-29, niepotwierdzone przez Mariusza: „4 a”
- Jak ustawiamy trudność map z walką i który projekt przejmuje pełny pomiar? (5, doradca dnia)
  - Answer: Walka jest osobnym etapem. Zadanie robi szybki pomiar map z walką, a pełny pomiar map wchodzi na koniec tego etapu, przed tym, jak Mariusz zagra; na GitHubie, jeśli pomiar tam będzie już w `main`.
  - Not chosen:
    - pełny pomiar doklejony do końca cudzego projektu — odrzucone słowami „Nie doklejaj go do cudzego projektu”
  - Source: doradca dnia za Mariusza, 2026-12-29, niepotwierdzone przez Mariusza: „walka będzie osobnym etapem, więc pełny pomiar map wchodzi na jego koniec […] Szybki pomiar map z walką zrób w samym zadaniu”

## Context

- Przed walką wchodzą funkcje w programach (a private note). Reguły ze środka funkcji mają działać w walce i pokazywać te same oznaczenia co zwykłe, także po zmianie programu w trakcie walki.
- Propozycja ruchów, przebieg walki tura po turze, tabela uproszczeń i pełne brzmienie pytań z wariantami: `.runs\project-refinement\walka\propozycja.md`. Gdzie różni się od *To do*, wiąże *To do*.
- Bilans kodu po M4: skutki pamiętane między turami 6 → 3, kroki, przez które przechodzi cios zwierzęcia, 5 → 2, kolejności tury 2 → 1, czynności walki 11 → 10, osobne zasady: znika 9, dochodzi 7. Trzeci skutek i jeden z dwóch kroków to płomyk z broni.
- Policzone tym samym modelem, tłuk bez tarczy, stracone zdrowie przy samym „Uderz” i przy dobrym programie: wilk 22 i 6, niedźwiedź śmierć i 63, lis 27 i 18. Model nie liczy leczenia, „Iskry”, „Żaru”, „Szronu” ani wpływu na mapy.
- Szybki pomiar przed scaleniem to decyzja z pytania 5; zasada repozytorium w `AGENTS.md` („such a change that adds or changes no map makes no measurement before its merge”) go nie wymaga.
- Pełnego pomiaru map na koniec etapu walki pilnuje doradca dnia i zleca go na GitHubie po scaleniu tego zadania.
- Założenia agenta, przyjęte 2026-12-29 przez doradcę dnia, nie przez Mariusza: „zwykły cios” na początku warunku (11), znak bez osobnego obrazu przy ograniczonych animacjach i gwiazdki jako jedyny znak straconych tur (13), zdanie „traci turę” (14), zachowanie sceny przy krótkiej walce i po wczytaniu (15), kto widzi zdanie o zmianie walki (16), miara „najwyżej tyle, co dziś” (17).
- Styl ikon wybrał Mariusz, 2026-12-29, przekazane przez doradcę dnia: rzeczy i czynności własne, kolorowe, w pikselach. Znak zapowiedzi jest więc kolorowy także przy warunku.
- Uzgodnione z zadaniem o ikonach: znak ma najwyżej 16 × 16 pikseli i światło z lewej góry, na scenie ciemną obwódkę, a przy warunku żadnej (jasną krawędź, gdy ginie na tle); przy warunku pokazuje się w 16 albo 32 px. Znak przy niedostępnym warunku wygląda tak, jak zadanie o ikonach ustali dla niedostępnych czynności.
- Znak przy warunku nie ma kolorowego pola, które w grze dostają ikony czynności, bo nie jest czynnością (doradca dnia, 2026-12-29).
- Pozy zapowiedzi, klatki arkuszy `*-poses.png` liczone od pierwszej: wilk — ugryzienie 1, skok 5, krąży 4; niedźwiedź — cios łapą 1, przygniecenie 6; lis — ukąszenie 1, uskakuje 4.
- Cały dokument przyjął doradca dnia w imieniu Mariusza, w trybie samodzielnym, 2026-12-29. To nie jest przyjęcie Mariusza; on sam wybrał M1–M4, znaki, styl ikon i pozy.
- Lista decyzji zostawionych wykonawcy, z krytyką i werdyktami: `.runs\decisions-list\zadanie_loop2_walka_z_zapowiedzia.md`.
- Mariusz, notatka a private note, akapit od „Mam wrażenie, że element, który najsłabiej nam jak na razie działa to walka”: tura trwa wizualnie 1–2 sekundy, widać ruch przeciwnika, program na niego odpowiada unikiem albo obroną, a w swojej turze postać atakuje. „Wtedy dużo większe znaczenie będzie miało to z jakim przeciwnikiem walczymy i jak jest ułożony nasz program do walki.” Ostatnie zdanie jest urwane.
- Mariusz, 2026-12-29, wybór „a”: przeciwnik zapowiada następny ruch, każdy ma 2–3 ruchy, dochodzi jeden warunek „Przeciwnik szykuje…”, odpowiada się tym, co już jest w grze, bez losowania; do tego pokazywanie tur po 1–2 sekundy. Nie wybrał uniku z szansą powodzenia ani samego lepszego pokazania dzisiejszej walki.
- Mariusz uważa, że mechanik jest za dużo, więc nowa zasada ma uprościć walkę, a nie dołożyć listę wyjątków.
- Wdrożenie dopiero po porządkach w kodzie (a private note, a private note) i po wyborze Mariusza ze spisu mechanik.
- Policzone małym modelem poza kodem gry: dziś „Zawsze → Uderz” traci tyle zdrowia, co najlepszy układ Uderz, Kopnij i Odskocz, w 12 układach na 12 (bez leczenia, czarów i gałęzi).
- Kod dzisiejszej walki: `src/browser/sim/combat.ts`, `src/browser/sim/combat-spells.ts`, `src/browser/sim/data/creatures.ts`.
- Rysunki trzech znaków, `#` to piksel znaku, światło z lewej góry:

  zwykły cios: jasna krawędź #fff3b0, środek #ffd84f, ciemna krawędź #ff8f1f

  ```text
  .....#####......
  .....#####......
  .....#####......
  .....#####......
  .....#####......
  ......###.......
  ......###.......
  ......###.......
  ................
  ......###.......
  .....#####......
  .....#####......
  ......###.......
  ```

  mocny cios: jasna krawędź #ff9aa8, środek #d8405c, ciemna krawędź #8f2440

  ```text
  .#####...#####..
  .#####...#####..
  .#####...#####..
  .#####...#####..
  .#####...#####..
  ..###.....###...
  ..###.....###...
  ..###.....###...
  ................
  ..###.....###...
  .#####...#####..
  .#####...#####..
  ..###.....###...
  ```

  osłona: jasna krawędź #d6efff, środek #6ec4ff, ciemna krawędź #2f74b5

  ```text
  .......##.......
  .....######.....
  .##############.
  .##############.
  .##############.
  .##############.
  .##############.
  ..############..
  ..############..
  ...##########...
  ....########....
  .....######.....
  ......####......
  .......##.......
  ```

## Questions carried to cycle

none

## Human actions

none

## Decisions in play of the first description

- D-140: „the side that attacked strikes first”; „A creature acts by pairs of condition and action kept in its data, of the same form as program rules”; „a slowing takes the first, the third, the fifth and every further odd one of those turns”. Zmiana: tura ma trzy kroki, zwierzę ma stały ciąg ruchów, spowolnienie i trwałe osłabienie znikają, stracone tury to jeden skutek liczony od następnej tury.
- D-141: „An encounter is scheduled for five game minutes after its attack minute M, with its turns resolved together in M+5”. Bez zmiany w tym zdaniu. Zmiana w zdaniu „the creature's blows count against Otulina with „Druga skóra” there” i w sprawdzeniu „a blow a dodge brought to 0 included”: cios, który chybił, się nie liczy.
- D-143: „The first attack of any creature brings „Uderz”, „Kopnij”, „Odskocz”, „Zdrowie” and „Zdrowie przeciwnika” into the Understanding”. Zmiana: dochodzi „Przeciwnik szykuje”, znika „Kopnij w łapę”.
- D-144: „„Odskocz”, which sets one pending reduction of a base 5 damage”; „The encounter holds one pending reduction”; „A shield in the second hand lowers the damage of each blow of a creature by the reduction of its piece”. Zmiana: czekające osłabienie znika, odskok unika mocnego ciosu, ochrona to jedna suma, dochodzi osłona i przewrócenie.
- D-146: „The current data limits an encounter to 40 combat turns”. Bez zmiany.
- D-147: „before the turns it gives the creature's starting health and program formatted from its action pairs, and after them it gives each action and its outcome in order”. Zmiana: zamiast programu zwierzęcia zapowiedź w każdej turze; znikają zdania „grzęźnie w szronie”, „brnie przez szron”, „otrząsa się ze szronu” i „zbiera się z ziemi”, a jedno zdanie o straconej turze je zastępuje. Przed turami zamiast reguł zwierzęcia stoi ciąg jego ruchów.
- D-150: „„Kopnij w łapę” grows „Kopanie””. Zmiana: to zdanie znika.
- D-151: „with the creature using its ordered data pairs”. Zmiana: warunki sprawdza tylko postać.
- D-193: „a dodge has its effect when it removes some damage from an enemy strike”. Zmiana: gdy mocny cios chybił.
- D-206: „The version rises with every change of the shape, and also with a change that leaves the shape as it is but after which an older document describes a game the rules no longer make”. Bez zmiany: wersja rośnie.
- D-96: powiadomienie po przeniesieniu gry podaje „in this order, only those sentences that are true”. Zmiana: dochodzi zdanie o walce.
- D-309: „the signs of the copy show what the first combat turn would choose now”. Zmiana: znika zdanie o „Kopnij w łapę”.
- D-376: „Where there is nothing to ask about, both directions of a condition are false”. Bez zmiany; nowy warunek trzyma się tej zasady.
- D-379: „„Zwinny odskok” 1 more taken from a blow by a dodge, price 2”; „„Druga skóra”, „Rozbłysk” and „Zawierucha”, price 3 each”. Zmiana: „Zwinny odskok” znika, cena „Rozbłysku” zostaje.
- D-481: „A shield wears one blow at each blow of a creature that reaches it with damage above 0”. Bez zmiany.
- D-496: „„Unik przed ciosem” „Zwinny odskok” 1 and „Kontra” 4”; „„Walka bronią jednoręczną” „Mocniejszy cios” 1 and „Parowanie” 5”. Zmiana: „Zwinny odskok” i „Parowanie” znikają, a „Kontra” stoi na poziomie 1.
- D-498: „„Parowanie” −2 damage of the creature's blow that a strike with „Uderz” weakens, prices 2, 3; „Podcięcie” −2 damage of the creature's blow that „Kopnij” weakens, prices 2, 2; „Kontra” +2 damage to the creature at each „Odskocz”, prices 2, 2”. Zmiana: jak w punkcie 10 *To do*.
- D-545: „The tree of a skill of a carried character (D-206) comes back empty, its points given back, only where today's data no longer allow every rank the character bought in it”. Bez zmiany.
- D-581: „„Dłuższy szron” +2 turns of the slowing”; „with „Kruchy lód”, an „Iskra” that hits a slowed creature deals it 3 more damage”. Zmiana: jedna stracona tura za rangę; „Kruchy lód” przy każdej straconej turze.
- D-582: „„Szron” sets it slowed for a base 2 of its turns”; „„Zawierucha” cast again during its stunning sets the lost turns anew to two”. Zmiana: „Szron” zabiera 1 turę; „Zawieruchy” nie da się rzucić ponownie, póki zwierzę traci tury.
- D-770: „Every tree of a character skill has at least one branch that is no number”. Zmiana: wyjątek dla „Kopania”.
- D-771: „„Kopnij w łapę” […] lowers each blow of the creature, from its next one to the end of the encounter, by a third”. Zmiana: decyzja znika.
- D-772: „„Kop w łapę” of „Kopanie” opens „Kopnij w łapę” (D-771)”. Zmiana: to zdanie znika.
- D-774: „It deals three times the damage of the piece thrown”; „The piece is lost, whatever comes of the encounter”. Zmiana: dwa razy; drugie zdanie zostaje.
- D-791: „„Płomyk” takes 4 damage off the creature's nearest blow”; „a slowing for 1”. Zmiana: szron z broni zabiera jedną turę; „płomyk” zostaje i czeka dalej, gdy cios chybił.
- D-830: „The turns divide the time of the fight among them, so here a movement is played faster the more turns there are”. Zmiana: tura ma stałą długość przy danym tempie, a czas walki zależy od liczby tur; znikają też zdania „the turns still to be shown divide the time that is left” i „the turns divide its whole time as usual”, zastąpione punktem 15 *To do*.
- D-831: „the scene plays the action of each side together with the other side's answer to it, in the order the fight took them”; „Where the character acts first and its spell takes the turn of the creature away in that same turn”. Zmiana: tura zaczyna się od zapowiedzi, a czar ani moc broni nie zabierają ruchu tej samej tury. Zdanie „with no threat before them” przy ograniczonych animacjach zostaje, ale nad obrazami stoi znak.
- D-833: „the lost turns of „Zawierucha”, the fire of „Żar” and the slowing of „Szron” each with another”; „The cut of the creature's blows that „Kopnij w łapę” leaves (D-771) has its own sign too”. Zmiana: stracone tury mają jeden znak, znak kopa w łapę znika, dochodzą trzy znaki zapowiedzi.
- D-834: „The game's data give each creature a description of its own for each thing it does or meets in a fight”. Bez zmiany; dochodzą zapowiedzi i nowe ruchy.
- D-1021: „its protection adding to that of a shield (D-144), and alone it never lowers to 0 a blow that would take at least 1 without it”. Bez zmiany.
- D-43 i D-27: ikona jest maską w kolorze tekstu obok; ikony pochodzą „from game-icons.net or the product's own drawings that a human chose”. Zmiana w D-43: znak zapowiedzi przy warunku ma własne kolory, a nie kolor tekstu. Zadanie o ikonach zmienia D-43 dla wszystkich ikon: jeśli wejdzie wcześniej, tu nic nie zostaje, a jeśli później, to zadanie wpisuje do D-43 wyjątek dla trzech znaków. Tak samo z D-27 („The game's icons are SVG files”), jeśli znaki są plikami PNG.

## Settlements of the first description, recorded by commit 852e6852b

Candidates: 18 shown, 18 accepted — 2026-12-29

Wiersze przyjął doradca dnia, nie Mariusz. Wiersze 6–11 i 13–18 powtarzają wybory z pytań, pozostałe wyprowadził agent.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | **Nieaktualne.** Tura walki to zapowiedź zwierzęcia, czynność postaci i wykonanie zapowiedzianego ruchu. | sentence of D-140 | To do 1 | czy napastnik dalej bije pierwszy |
| 2 | **Nieaktualne w części.** Zwierzę powtarza stały ciąg ruchów z danych, bez losowania; ruch jest zwykłym ciosem, mocnym ciosem albo osłoną. | decision | Context, wybór Mariusza „a” z 2026-12-29; To do 2 | czy zostawić reguły zwierząt z warunkami |
| 3 | **Nieaktualne.** Odskok unika całego mocnego ciosu i nie zmniejsza zwykłego. | sentence of D-144 | To do 3; M4 | czy odskok dalej zdejmuje 5 |
| 4 | **Nieaktualne.** W osłonę nie trafiają broń, rzut i „Iskra”, a kopnięcie przewraca. | decision | To do 4 i 5 | co robi „Iskra” i rzut w osłonę |
| 5 | Stracone tury to jeden skutek, liczony od następnej tury i nieodnawiany, póki trwa. | sentence of D-140 | To do 6; M4 | czy czar przerywa zapowiedziany ruch |
| 6 | Warunek pyta o rodzaj ruchu, nie o konkretny ruch ani zwierzę. | decision | M1 | czy zrobić listę ruchów każdego zwierzęcia |
| 7 | Warunek „Przeciwnik szykuje” odkrywa pierwsza napaść. | sentence of D-143 | pytanie 4 | czy odkryć go po pierwszej wygranej |
| 8 | **Nieaktualne.** Tura trwa 1,5 sekundy przy tempie 1×, a przy szybszym odpowiednio krócej. | sentence of D-830 | M2 | czy dalej dzielić 5 sekund na wszystkie tury |
| 9 | Zapowiedź pokazują poza, znak nad głową i zdanie w kronice; ten sam znak stoi przy warunku. | decision | M3 | czy wystarczy sama poza |
| 10 | „Parowanie”, „Kop w łapę” i „Zwinny odskok” znikają bez zastępstwa. | sentence of D-498 | M4 | czy zostawić którąś z tych gałęzi |
| 11 | **Nieaktualne w części.** „Podcięcie”, „Kontra”, „Rozbłysk”, „Dłuższy szron” i „Kruchy lód” działają jak w punkcie 10. | sentence of D-498 | M4; To do 10 | jak przełożyć je na nową turę |
| 12 | „Rzuć” zadaje dwa razy tyle, co rzucona broń. | sentence of D-774 | M4; To do 8 | czy zostawić trzy razy |
| 13 | **Nieaktualne.** Drzewo „Kopanie” może mieć same gałęzie z liczbą. | sentence of D-770 | pytanie 2 | jaką gałąź bez liczby dodać |
| 14 | **Nieaktualne w części.** Przeniesiona gra zamienia „Kopnij w łapę” w „Kopnij” i raz mówi, że samo „Uderz” już nie wystarcza. | sentence of D-96 | pytanie 3 | czy usunąć te reguły z programów |
| 15 | „Kontra” otwiera się od poziomu 1 Uniku. | sentence of D-496 | pytanie 6 | czy zostawić ją na poziomie 4 |
| 16 | „Podcięcie” ma jedną rangę za 3 punkty. | sentence of D-498 | pytanie 7 | jaką cenę wpisać |
| 17 | Kronika przy napaści podaje cały ciąg ruchów zwierzęcia, a scena pierwszą zapowiedź. | sentence of D-147 | pytanie 8 | czy pokazać tylko pierwszy ruch |
| 18 | Cios, który chybił, niczego nie zużywa. | sentence of D-141 | pytanie 9 | czy liczyć go do Otuliny, jak dziś |

## Out of scope

- Zmiana kodu gry w trakcie doprecyzowania.
- Nowa poza niedźwiedzia na tylnych łapach.
- Cechy wyróżniające zwierzęta. Kierunek na później, pokazany Mariuszowi przez doradcę dnia przy M1: następne zwierzęta projektuje się od razu z cechą, która je wyróżnia. To zadanie nic w tym nie robi.
- Moce zaklętej broni, „płomyk” i „szron”: czy zostają, rozstrzyga spis mechanik.
- Pełny pomiar wszystkich map. Wchodzi na koniec etapu walki.

---
title: Mapy rzemieślnika — pierwsze mapy zamówień, na których liczy się tylko to, co postać zrobiła na miejscu
status: draft
created: 2026-12-22
updated: 2026-12-24
tags: [zadanie]
related: ["the private note „(P) Loop”", "the private note „plan_projektu_3_loop2”", "the private note „definicja_projektu_3_loop2”", "the private note „mechanizm_zamowien_loop2”"]
---

# Mapy rzemieślnika — pierwsze mapy zamówień, na których liczy się tylko to, co postać zrobiła na miejscu

Status: ready for cycle
Project relation: plan item: plan_projektu_3_loop2.md — mapy-rzemieslnika
Defect introduced by: none

## Description

### Need

- Cel zadania w planie (wiersz 9): „W katalogu map stoją pierwsze mapy dedykowane dla rzemieślnika, zamówienia: mapa prosi o sztuki przedmiotu, który gra już ma, i liczy tylko te, które postać zrobiła na niej w tym przejściu, więc mag, który ich nie umie zrobić, takiej mapy nie rozwiąże, a każda przed wejściem do gry przechodzi sprawdzenie przyrządem balansu, który mierzy ją rzemieślnikiem.”
- Zadanie niesie z definicji (zatwierdzonej 2026-12-22, odcisk 7bb02a96) część pozycji 8 z *In scope*: „Mapy rzemieślnika są dla niego dedykowane: liczy się na nich to, co postać zrobiła albo wydobyła na tej mapie, a nie rzeczy przyniesione, więc mag, który tej pracy nie umie, takiej mapy nie rozwiąże.” Z pozycji 1 niesie rodzaj map, który daje rzemieślnikowi coś innego niż walka i przetrwanie. Wydobycie i piec, druga i trzecia część map rzemieślnika, to zadania 12 i 13.
- Dziś gra umie liczyć sztuki zrobione na mapie i nie wpuszczać na nią wymienionych rzeczy (zadanie 14, https://github.com/mariusznazar/loop2/pull/249), a rzemieślnik umie robić broń, narzędzia i ubrania (zadanie 5), ale żadna mapa o to nie prosi (`src/browser/sim/data/maps.ts`, 6f6a61a5). Przyrząd balansu mierzy mapy tylko magiem.
- Mariusz ma zagrać w zamówienia, zanim powstanie reszta map rzemieślnika. Jego ocena po zagraniu decyduje, czy zadania 12 i 13 idą dalej w tym kierunku (plan, *Change log*, 2026-12-22, PLAN-1 a).
- Dwa szczeble, które już są w grze, „Las — wyręb II” i „Las — wataha II”, zostają bez zmian. Dla gracza z jednym programem są wyraźnie trudniejsze od map, które je otwierają, a w porównaniu najlepszych programów trzymają warunek pomiaru o włos. To zadanie rusza ich liczby tylko wtedy, gdy w jego pomiarze któraś warunku nie spełni (punkt 5).

### To do

1. Mapy zamówień korzystają z mechanizmu zadania 14 i niczego w nim nie zmieniają: warunek prosi o sztuki zrobione na tej mapie w tym przejściu (`solving.madeHere`), a rzeczy, których postać nie wniesie, wymienia `keepsOut` (`src/browser/sim/data/maps.ts`). Jak gra liczy te sztuki, zeruje licznik i go pokazuje, mówią D-136, D-131, D-133, D-187 i D-327.
   - Każde zamówienie prosi też o passę, kilka godzin bez utraty zdrowia od zimna i głodu (Q6 b). Mapa jest rozwiązana w minucie, w której passa i zamówienie są spełnione razem. Rana od wilka passy nie zeruje (D-136). Passa startowa: 240 minut na każdej z tych map; to liczba do strojenia.
   - Program wzorcowy nie wnosi gotowych sztuk przedmiotu, o który mapa prosi: „Mam co najmniej” liczy każdą sztukę w plecaku, także tę, która się do zamówienia nie liczy (D-376), więc program skończyłby robotę za wcześnie.
   - Każda z czterech map ma listę rzeczy, których postać nie wniesie na nią ze skrzynki (Q12), a szczebel bierze ją z mapy, z której wyrasta.
     - Stoi na niej cały ich materiał razem z półproduktami: sznury — włókno; toporki — kamień, patyk, sznur, włókno; komplet — włókno; noże — kieł wilka. Jedzenie, krzesiwo, opatrunki i gotowe sztuki wchodzą; gotowe się nie liczą.
     - Test danych rozwija przepisy rzeczy z zamówienia aż do surowców i sprawdza na tych czterech mapach i ich szczeblach, że na liście stoi każdy składnik. Mapy z zadań 12 i 13 mogą mieć listę niepełną celowo, więc test wymienia mapy, których pilnuje.
   - Test trzyma, że nóż zrobiony na miejscu i rzucony czynnością „Rzuć” z zadania 11 przestaje się liczyć, a licznik spada. Zadanie 14 nie mogło tego sprawdzić, bo „Rzuć” jeszcze nie było.
2. W katalogu map stają cztery mapy zamówień i po jednym szczeblu każdej, razem 8 map (Q5 b, Q10). Wszystkie podstawowe otwiera Zbocze, na którym gracz spotyka rzemieślnika. „Las — polana” i „Las — wilczy trop” należą do okolicy lasu, dwie pozostałe do okolicy Zbocza (Q11, Q13). Szczebel prosi o te same przedmioty co mapa, z której wyrasta, i zmienia tylko liczby (D-464).

   | Mapa | Zamówienie na start strojenia | Szczebel na start |
   |---|---|---|
   | „Las — polana” | 8 sznurów, 12 °C | 9 sznurów |
   | „Zbocze — rumowisko” | 4 toporki, 7 °C | 5 toporków |
   | „Zbocze — przełęcz” | czapka, kaftan i nogawice z włókna, 0 °C | ten sam komplet, −10 °C |
   | „Las — wilczy trop” | 5 noży z kła, 7 °C, wilk 0,025 na minutę z przerwą 55 minut | 6 noży z kła, wilk 0,02 z przerwą 60 minut |

   Rozmiary zakładają mapę ubogą, taką jak Zbocze: kamień 0,3 (zapas 15), patyk 0,5 (8, odrasta co 40 minut), jagoda 0,4 (6, co 50), włókno 0,4 (6, co 60). Na mapach bogatych z próby cztery zamówienia podstawowe były łatwiejsze od Zbocza.

   - Reszta danych na start, dla mapy i jej szczebla tak samo:
     - Siatka 5 × 5 i wejście losowe, jak na Lesie — głębiej i na Zboczu. Krok 5 minut na mapach lasu i 8 minut na mapach Zbocza, jak u sąsiadów (`src/browser/sim/data/maps.ts`, 6f6a61a5). Próba szła z krokiem 5; z krokiem 8 toporki i komplet wychodziły tak samo, z różnicą do 2 na 100.
     - Wilk napada na każdej z czterech map. Na polanie, rumowisku i przełęczy tak rzadko jak na Zboczu: 0,004 na minutę z przerwą 240 minut. Tak szła próba.
     - Patyk, jagoda i włókno leżą na każdej mapie, kamień tylko na „Zbocze — rumowisko”. Grzybów i ziół nie ma. Tak też szła próba.
   - W danych mapy stoją po Zboczu III w kolejności tabeli, każdy szczebel zaraz za swoją mapą: polana, polana II, rumowisko, rumowisko II, przełęcz, przełęcz II, wilczy trop, wilczy trop II (D-466). Wcześniejsze zamówienie daje więc wprawę i zapas późniejszemu, a usunięcie szczebla zmienia wynik map za nim.
   - Teksty map na wzór dzisiejszych; liczby idą za strojeniem. Przy komplecie dane mapy niosą też jego nazwę „komplet” i formę „ubrań z włókna” do ostrzeżenia przy wysyłaniu (`kit`):

     | Mapa | Zdanie warunku | Krótkie zdanie | Po rozwiązaniu |
     |---|---|---|---|
     | „Las — polana” | „240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 8 sznurów zrobionych na tej mapie, które postać ma w chwili rozwiązania” | „Cztery godziny bez jednej zmiany programu i osiem sznurów zrobionych na miejscu.” | „Las — polana rozwiązany” |
     | „Zbocze — rumowisko” | to samo o passie „oraz 4 toporki zrobione na tej mapie, które postać ma w chwili rozwiązania” | „Cztery godziny bez jednej zmiany programu i cztery toporki zrobione na miejscu.” | „Zbocze — rumowisko rozwiązane” |
     | „Zbocze — przełęcz” | to samo o passie „oraz czapka, kaftan i nogawice z włókna zrobione na tej mapie, które postać ma w chwili rozwiązania” | „Cztery godziny bez jednej zmiany programu i komplet ubrań z włókna zrobiony na miejscu.” | „Zbocze — przełęcz rozwiązane” |
     | „Las — wilczy trop” | to samo o passie „oraz 5 noży z kła zrobionych na tej mapie, które postać ma w chwili rozwiązania” | „Cztery godziny bez jednej zmiany programu i pięć noży z kłów wilka zrobionych na miejscu.” | „Las — wilczy trop rozwiązany” |

     Teksty szczebli. Żadne zdanie nie powtarza zdania mapy, z której szczebel wyrasta; pilnuje tego `tests/sim/data.test.mjs` (test o szczeblach, 6f6a61a5), a cykl dopisuje cztery szczeble do jego listy:

     | Szczebel | Zdanie warunku | Krótkie zdanie | Po rozwiązaniu |
     |---|---|---|---|
     | „Las — polana II” | „240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 9 sznurów zrobionych na tej mapie, które postać ma w chwili rozwiązania” | „Cztery godziny bez jednej zmiany programu i dziewięć sznurów zrobionych na miejscu.” | „Las — polana II rozwiązany” |
     | „Zbocze — rumowisko II” | „240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 5 toporków zrobionych na tej mapie, które postać ma w chwili rozwiązania” | „Cztery godziny bez jednej zmiany programu i pięć toporków zrobionych na miejscu.” | „Zbocze — rumowisko II rozwiązane” |
     | „Zbocze — przełęcz II” | „240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz czapka, kaftan i nogawice z włókna zrobione na tej mapie, w otoczeniu −10 °C, które postać ma w chwili rozwiązania” | „Cztery godziny na mrozie bez jednej zmiany programu i komplet ubrań z włókna zrobiony na miejscu.” | „Zbocze — przełęcz II rozwiązane” |
     | „Las — wilczy trop II” | „240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 6 noży z kła zrobionych na tej mapie, które postać ma w chwili rozwiązania” | „Cztery godziny bez jednej zmiany programu i sześć noży z kłów wilka zrobionych na miejscu.” | „Las — wilczy trop II rozwiązany” |

     „Zbocze — przełęcz II” różni się od swojej mapy samą temperaturą, więc zdanie warunku podaje temperaturę otoczenia. Liczba idzie za strojeniem, a słowa „na mrozie” zostają tylko przy temperaturze poniżej 0 °C; inaczej krótkie zdanie mówi „w chłodzie”.
   - Osiem map idzie w jednym cyklu. Cztery mapy podstawowe i ich liczniki powstają i stroją się najpierw, szczeble na końcu; szczeble są w tym zadaniu dodatkiem (Q16).
   - **Gdy strojenie się przeciąga**, cykl oddaje cztery mapy podstawowe, a wszystkie szczeble pomija bez pytania i mówi o tym w opisie prośby (Q16). Znak: cykl liczy pełne pomiary `progression` od pierwszego, w którym stoi któraś mapa zamówienia, i szósty z nich nie jest zdany (punkt 8). Potem stroi już tylko mapy podstawowe. Szybkie sprawdzenia pojedynczej mapy się nie liczą. Nie liczą się też pełne pomiary, których nie zdała tylko „Las — wyręb II”, „Las — wataha II” albo „Las — wataha III”; strojenie z punktu 5 ma własną granicę. Sześć jest wartością początkową tego cyklu, nie wymaganiem gry.
   - **Gdy zmiana jest za duża**, pierwszy wypada szczebel sznurów, bo różni się od swojej mapy jednym sznurem (Q16).
   - **Gdy jednej mapy nie da się ustawić**, szczebel wypada bez pytania: także ten, który psuje pomiar innej mapy, i ten, który zostaje za trudny. Mapa podstawowa zatrzymuje cykl z pytaniem do człowieka. Gdy toporki nie dają się ustawić, wypada najpierw ich szczebel, a dopiero potem sama mapa, z pytaniem do człowieka (Q10).
   - Liczby z tabeli są punktem wyjścia, nie wymaganiem (D-449). Skąd się wzięły, mówi próba w *Context*.
   - Gdy zamówienie wychodzi za łatwe, czyli rzemieślnik rozwiązuje je nie rzadziej niż Zbocze (D-448), cykl zmienia po kolei: gęstość i odrastanie materiału, jagód i patyków, przy nożach najpierw częstość wilków, przy komplecie najpierw temperaturę, a potem wielkość zamówienia. Oba wyniki liczy tą samą postacią w tym samym wyposażeniu.
   - Gdy zamówienie wychodzi za trudne, cykl zmienia te same liczby w drugą stronę, w tej samej kolejności, a passę dopiero na końcu. Za trudne znaczy: najlepszy program wzorcowy rozwiązuje je mniej niż 5 razy na 100, czyli mniej niż 25 z 500 ziaren (Q14). Liczy się to postacią zbudowaną dla tej mapy, tą samą, którą sprawdza się D-438. Gdy zmiany nie pomagają, szczebel wypada bez pytania, a przy mapie podstawowej cykl staje i pyta. Próg jest wartością początkową tego cyklu, nie wymaganiem gry (D-449).
   - Noże: jeden wilk zostawia jeden kieł, więc liczba noży jest liczbą wilków do pokonania, a częstość napaści decyduje, ile mapa trwa.
3. Przedmiot z zamówienia jest już w grze i umie go zrobić tylko rzemieślnik: broń, narzędzie, sznur albo ubranie. Mechanizm przyjmuje tylko rzeczy trzymane po egzemplarzu i sznur, więc nosidło, suszona jagoda, opatrunek, okład, szczapa i pochodnia odpadają. Zadanie nie dodaje przedmiotów, umiejętności ani gałęzi.
4. Cykl ogląda zamówienia w zbudowanej grze, w prawdziwej przeglądarce, na komputerze i na telefonie, bo zadanie 14 sprawdziło je testami i na mapach podłożonych na czas testu.
   - Napisy i paski na prawdziwych mapach: „Zrobione tutaj: toporek 2/4” w nagłówku, osobne paski w „Cel”, „komplet 1/3” przy ubraniach, „4 h · 4 × Toporek do zrobienia” i „4 h · komplet do zrobienia” w listach „Co daje” i „Postęp” (Q19), „Zmiana zeruje passę i licznik zamówienia.” przy regule.
   - Ostrzeżenia: „Mag nie robi toporków, więc tej mapy nie rozwiąże.” przy magu i „Na tę mapę nie wniesiesz: kamień, patyk, sznur, włókno.” na stronie mapy, a gdy plan wyprawy zawiera taką rzecz, także przy wysyłaniu i przy „Restart” (Q20).
   - Mapa nie odmawia wejścia magowi ani nikomu innemu. Mag może na niej zbierać i walczyć, tylko jej nie rozwiąże.
   - Cykl porównuje ekrany zmienione przez zadanie 14 z wcześniejszymi, czyli 7a970dd2 z 7abc3c23, na mapie bez zamówienia: nagłówek przejścia, stronę mapy z kartą wysyłania, listy „Co daje” i „Postęp” oraz panel reguły. Pokazuje też w opisie prośby zrzut nagłówka zamówienia na komputerze, bo po ostatniej zmianie układu nikt go nie zrobił.
   - Na telefonie, przy szerokości 360 i 390 px, dwie etykiety nagłówka łamią się na dwie linie, gdy mapa prosi o trzy rodzaje rzeczy naraz. Tak prosi „Zbocze — przełęcz”. Cykl sprawdza to na niej: złamana etykieta, którą da się przeczytać w całości, zostaje, a uciętą albo nachodzącą na inny napis cykl poprawia.
5. „Las — wyręb II” i „Las — wataha II” zostają z dzisiejszymi liczbami (Q22). Cykl rusza którąś tylko wtedy, gdy nie spełni ona warunku w jego pełnym pomiarze.
   - Ten sam program (`forestClearcut2Bandages`) tą samą postacią na ziarnach 1–500 przechodzi „Las — wyręb” 88,8 % i „Las — wyręb II” 83,2 %, czyli o 28 przejść na 500 mniej, a „Las — wataha” 76,4 % i „Las — wataha II” 44 %, czyli o 162 mniej. Warunek pomiaru trzyma się mimo to o włos, 83,6 wobec 83,2 % i 46,6 wobec 44 %, bo D-448 porównuje najlepszy program każdej mapy i na mapie otwierającej nie liczy programu napisanego dla późniejszej.
   - Gdy w pełnym pomiarze tego cyklu któraś z nich nie jest trudniejsza od mapy, która ją otwiera, na ziarnach 1–500, cykl najpierw mierzy obie mapy tej pary tą samą postacią na ziarnach 501–1500:
     - tam jest trudniejsza — cykl jej nie stroi, staje, zostawia prośbę zablokowaną, podaje w niej oba wyniki i pyta;
     - tam też nie jest trudniejsza — cykl stroi tę mapę najmniejszą zmianą, przy której jest trudniejsza na ziarnach 1–500.
   - Strojąc, cykl zmienia najpierw wilka: jak często napada i jak długa jest przerwa. Potem passę i liczbę pokonanych napaści, razem ze zdaniem warunku i krótkim zdaniem. Surowców nie zmienia. Punkt wyjścia to dzisiejsze liczby: wyręb II — wilk 0,014 na minutę z przerwą 38 minut, passa 840, 7 napaści; wataha II — 0,017 z przerwą 80, passa 570, 7 napaści. Liczby watahy II zostają łagodniejsze niż watahy III (0,025, 55, 630, 10), która ma być dalej trudniejsza od niej.
   - Kolejność, gdy stroi obie: najpierw wyręb II, bo daje wprawę i zapas wszystkim mapom za sobą, a wataha II na końcu, bo stoi za nią tylko wataha III.
   - Zmiana jednej liczby albo jednego wiersza programu na wczesnej mapie mocno przesuwa dalsze: jeden patyk w programie wyrębu II przestawił „Las — matecznik” z 56 % na 77,2 %, a „Martwa strefa III” z 26,4 % na 12,6 %. Po zmianie wyrębu II cykl mierzy więc wszystkie mapy za nim od nowa. Najpierw patrzy na „Zbocze — grań”: więcej wprawy w „Otul” z linii wyrębu już raz zbiło jej przewagę do 1 przejścia.
   - Strojenie trwa najwyżej trzy pełne pomiary. Gdy po trzecim warunek dalej nie jest spełniony, cykl staje, zostawia prośbę zablokowaną i pyta. Innych map stojących już w grze nie zmienia (D-449).
   - „Szron” zostaje przy 2 turach (Q21).
6. Przyrząd balansu uczy się mierzyć mapę rzemieślnikiem, a dane mapy mówią, osobno od warunku, którą postacią się ją mierzy (D-136, *Verification*, *complies*). Mapy zamówień mierzy rzemieślnik, także na mapie, która taką mapę otwiera (Q4 a). Dla tego pomiaru (Q9):
   - Rzemieślnik ma wprawę tylko z tych map stojących wcześniej w danych, które zmierzono rzemieślnikiem: ze Zbocza i wcześniejszych zamówień. Na Zbocze wchodzi bez wprawy, od pierwszego pomiaru z jednym kamieniem na krzesiwo, bo żadna wcześniejsza mapa kamienia nie daje (D-438). Cykl pisze mu na Zbocze program wzorcowy, który w pierwszym pomiarze nie nazywa ubrań.
   - Najlepszy program mapy mierzonej dwiema postaciami wybiera się dla każdej osobno: na Zboczu osobno dla maga i dla rzemieślnika. Wspólny wybór wziąłby program maga z „Otul”, którego rzemieślnik nie wykona.
   - Zapas bierze ze wszystkich map przed swoją. Zapas z mapy, którą mierzy się tylko innym archetypem niż mag, nie wchodzi do pomiaru map maga (zmiana D-477). Zbocze mierzą obaj, więc jego zapas dalej do maga wchodzi.
   - Dane Zbocza nie wymieniają rzemieślnika. Przyrząd mierzy je nim dlatego, że Zbocze otwiera zamówienia, i bierze z tego wynik do porównania, wprawę i zapas dla rzemieślnika. Warunki D-438 i D-448 dla samego Zbocza sprawdza dalej mag. Tak samo jest z mapami z kroku 2.
   - Gdy rzemieślnik rozwiązuje Zbocze mniej niż 20 razy na 100, cykl idzie dalej po kolei, bez pytania: (1) daje mu na Zboczu ubrania, które sam zrobi z zapasu wcześniejszych map; (2) mierzy rzemieślnikiem całą drogę — Skraj lasu, Las, Las — głębiej i Zbocze — i daje mu z niej wprawę, a to do trzech nowych programów wzorcowych; (3) staje i pyta. Próg 20 na 100 jest wartością początkową tego cyklu, nie wymaganiem gry i nie częścią decyzji (D-438 i D-449 nie żądają udziału). Kroki 1 i 2 stoją na ostatnim zdaniu czwartego akapitu D-438 (*Decisions in play*).
   - Pozostałe tryby przyrządu: `sweep`, `trace`, `loop` i `check-map` budują na mapie postać, którą wymieniają dane mapy, także gdy mapę dokłada nakładka; bez takiego wpisu maga, jak dziś. `campaign` gra jednym magiem przez całą drogę, więc opis gracza, który wymienia mapę rzemieślnika, odrzuca od razu, zdaniem z nazwą mapy. Dzisiejsze opisy w `balance/players/` żadnej takiej mapy nie mają.
7. Każda mapa zamówienia dostaje program wzorcowy rzemieślnika. Zestaw tych programów używa łączników „i”, „lub” oraz warunku „Mam co najmniej”, których zadanie 6 nie pokazało na żadnej mapie i zostawiło zadaniom 9 i 10 (`warunki_i_laczniki_regul_loop2.md`, *Out of scope*). Definicja uznaje cel „więcej kombinowania” za chybiony, gdy najlepsze programy nowych map nie używają niczego nowego z projektu.
   - Zamówienia nie pytają o czynności i warunki z gałęzi zadania 11: żaden warunek mapy ich nie wymaga i żaden tekst mapy o nich nie mówi. Program wzorcowy może użyć takiej gałęzi tylko wtedy, gdy rzemieślnik zbudowany dla tej mapy ma na nią wprawę; inaczej mapa nie przechodzi pomiaru (D-488).
8. Przed scaleniem idzie jeden pełny pomiar `progression`, w którym każda mapa gry spełnia każdy warunek. Mapy zamówień mierzy się **bez zaklętych rzeczy**. Mapa, która obala wynik mapy już stojącej w grze, dostaje inne liczby albo krótszą linię szczebli (D-449). Ostatni pełny pomiar idzie na dokładnie tych danych map i programach, które wchodzą do gry.
   - Gdy w końcowym pełnym pomiarze mapa wypada trudniej od mapy, która ją otwiera, o mniej niż 20 przejść na 500, cykl mierzy tę parę drugi raz na ziarnach 501–1000. Dotyczy to każdej takiej pary, także map stojących już w grze. Służy do tego `progression --maps {mapy} --tuning-seeds 501-1000`: mapę i mapę ją otwierającą mierzy na nowych ziarnach, a postać buduje dalej z ziaren 1–500.
   - Drugi pomiar niczego nie blokuje: o wyniku decydują ziarna 1–500 i wystarcza różnica jednego przejścia (D-448). Nie jest też pełnym pomiarem, więc nie liczy się do sześciu z punktu 2.
   - Cykl porównuje przewagi map stojących już w grze z pomiarem sprzed zmiany. Przewaga to liczba przejść na 500, o którą mapa wypada trudniej od mapy, która ją otwiera. Pomiarem sprzed zmiany są tabele z opisu albo z zapisu cyklu ostatniej scalonej prośby z pełnym pomiarem; gdy od niej zmieniły się na `main` symulacja, dane gry, programy wzorcowe albo przyrząd balansu, cykl mierzy `main` sam, zanim doda mapy.
   - Obie zasady cykl dopisuje do instrukcji przyrządu balansu, w `.claude/skills/loop2-balance/SKILL.md` i w kopii w `.agents/skills/`, bo obowiązują każdą następną zmianę, która dodaje mapę (Q17 a, Q18 a). Instrukcja dostaje też nowe mapy na liście map i mówi, skąd wziąć pomiar sprzed zmiany, i że granicę 20 policzono na mapach sprzed zamówień, a gdy pomiar pokaże, że jest za niska albo za wysoka, opis prośby to mówi.
9. Zapis gry się nie zmienia: znak przy sztuce i liczbę zrobionych sznurów niesie już zadanie 14, a to zadanie dokłada tylko dane map, więc wersji zapisu nie podnosi.
   - Otwarcie mapy gra liczy z listy rozwiązanych map (`canSendMap`, `src/browser/sim/game.ts`), więc kto rozwiązał już Zbocze, ma cztery mapy podstawowe otwarte od razu. Rzemieślnika może wtedy jeszcze nie znać: poznaje go w następnym ręcznym przejściu Zbocza. Opis prośby mówi o tym Mariuszowi.
10. Cykl wpisuje do fundamentu to, co czyni prawdą jego kod: resztę D-136 (przykład mapy, której dane mówią, którą postacią się ją mierzy), resztę D-438 (ostatnie zdanie czwartego akapitu, piąty akapit i zmiany w *Verification*, *Rationale* i *Rejected*), resztę D-448 (pomiar inną postacią niż mag i zasadę, że wystarcza dowolna różnica), D-477 i D-468. Poprawia też kolejność map w D-466, bo dwie nowe mapy lasu stają między „Las — wyręb II” a „Las — matecznik”. Brzmienie stoi w *Decisions in play*. Autorem D-136 w tabeli planu jest to zadanie (PLAN-5). Część D-136 i decyzje o liczniku, liście i napisach wpisało zadanie 14.
11. Opis prośby o scalenie prosi Mariusza wprost o ocenę po zagraniu: czy granie rzemieślnikiem wciąga. Prosi, żeby zagrał w zamówienia rzemieślnikiem, a nie tylko obejrzał mapy, i mówi, że od odpowiedzi zależą dwa następne zadania, wydobycie i piec. Gdy zadanie 8, zaklinanie, jest scalone wcześniej, opis mówi, że pomiar szedł bez zaklętych rzeczy, i prosi także o ocenę w grze, jak te mapy wypadają z zaklętymi rzeczami.
   - Opis podaje też wynik rzemieślnika na Zboczu, liczby z każdego kroku z punktu 6, który cykl zrobił, i ubrania, z którymi rzemieślnik wszedł, żeby Mariusz wiedział, jeśli droga do zamówień jest bardzo trudna (Q9).
   - Opis podaje wynik każdej mapy zamówienia i mówi, których szczebli nie ma i dlaczego (Q16).
   - Opis mówi Mariuszowi, że zamówienia są trudne z założenia, i podaje, ile razy na 100 rozwiązuje je program wzorcowy. Mówi też, że ubranie zrobione na miejscu i od razu noszone zużywa się i po rozpadnięciu przestaje się liczyć.
   - Opis mówi, że gałęzi z zadania 11 pomiar nie widzi, gdy żaden program ich nie nazywa, i pyta, czy z „Ciepłym posiłkiem” albo „Rozbiórką” zamówienia nie są za łatwe.
   - Przy każdej parze zmierzonej drugi raz opis podaje obie różnice, z ziaren 1–500 i 501–1000 (punkt 8), i mówi, czy granica 20 pasuje do map rzemieślnika. Za niska jest, gdy obie różnice jednej pary dzieli 20 przejść albo więcej, a za wysoka, gdy u wszystkich par dzieli je tylko kilka. Gdy tych par jest za mało, żeby to ocenić, opis mówi właśnie to.
   - Opis mówi, gdy przewaga mapy stojącej już w grze spadła co najmniej o połowę wobec pomiaru sprzed zmiany, i podaje obie liczby, np. „ze 168 na 80” (Q18 a). Gdy przewaga sprzed zmiany była mniejsza niż 20, dodaje, że spadek może być przypadkiem.
   - Opis pyta Mariusza, czy po zagraniu „Las — wyręb II” i „Las — wataha II” są dla niego dość trudne, bo odpowiedź na Q22 nie jest jego. Gdy któraś nie spełniła warunku na ziarnach 1–500, opis podaje wyniki pary z ziaren 1–500 i 501–1500. Gdy na 501–1500 była trudniejsza, prośba jest zablokowana i pyta, co dalej, a gdy cykl ją stroił, podaje także jej nowe liczby i wyniki po zmianie (punkt 5).
12. Z komentarzy przy dwóch mapach w `src/browser/sim/data/maps.ts`, nad `forestClearcut2` i nad `wastelandDen2`, wychodzi zdanie, które zaczyna się od „That margin still read „yes”; it was taken as the check overturned”, bo różnica jednego przejścia wystarcza (D-448). Zostaje fakt, że drugi szczebel zbiłby przewagę mapy Zbocze — grań do 1 przejścia na 500, a przy `forestClearcut2` także to, że spadła ze 168. Obie linie map zostają tej długości co dziś. Tylko gdy cykl zmienił liczby wyrębu II (punkt 5), komentarz mówi, że te wyniki dotyczą wcześniejszych liczb mapy, a cykl poprawia też komentarz nad `forestClearcut2Bandages` w `tests/sim/reference-programs.mjs`, który nazywa wyręb i wyręb II mniej więcej równie trudnymi; programu nie zmienia.
13. Dochodzi test, którego dziś brakuje: porównanie mapy z mapą otwierającą bierze wprawę, z którą zmierzono mapę otwierającą, a nie większą wprawę samej mapy (D-448). Test „a map whose opener stands after other maps is compared with the practice and the stock the opener was measured with…” w `tests/balance/progression.test.mjs` sprawdza dziś tylko, że wynik zmienia się bez wprawy i bez zapasu. Dostaje dane, na których obie wprawy dają różny wynik, i warunek wstępny, który to sprawdza. W tym samym pliku cykl poprawia komentarz „Skraj lasu opens no map”: to Skraju lasu nie otwiera żadna mapa.

### Acceptance criteria

- W zbudowanej grze mag, który wnosi na mapę tyle gotowych sztuk, o ile prosi zamówienie, widzi licznik na zerze i mapy nie rozwiązuje. Rzemieślnik, który robi te sztuki na miejscu, rozwiązuje ją.
- Rzemieślnik, który zrobił na miejscu całe zamówienie i złamał albo wyrzucił jedną sztukę, mapy nie rozwiązuje, dopóki nie zrobi następnej. Po zmianie programu licznik stoi na zerze, choć sztuki leżą w plecaku.
- Postać, której plan wyprawy wymienia materiał z listy mapy, wchodzi bez niego, a gracz czyta o tym przed wysłaniem. Ubranie i toporek założone na postać wchodzą.
- W mapy zamówień da się zagrać bez zadań 12 i 13: cały materiał na zamówienie leży na mapie albo zostaje po stworzeniach pokonanych na niej.
- „Las — wyręb II” i „Las — wataha II” mają w grze te same liczby co przed zmianą. Inne liczby ma tylko mapa, która w pełnym pomiarze cyklu nie była trudniejsza od mapy otwierającej ani na ziarnach 1–500, ani na 501–1500; opis prośby podaje wtedy oba wyniki. Gdy któraś nie była trudniejsza na 1–500, a była na 501–1500, jej liczby zostają, a prośba jest zablokowana, podaje oba wyniki i pyta.
- Tabele pomiaru w opisie prośby o scalenie nie pokazują treści programów (D-428).

### Questions to settle

Pytania Q2 (nowe umiejętności), o gałęzi, która nie jest liczbą, i o głębokości drzew rzemieślnika przeszły do zadań 12 i 13, bo zamówienia nie mają nowych drzew.
Odpowiedzi, które wykonało zadanie 14, stoją tu jedną linią i odsyłają do `mechanizm_zamowien_loop2.md` (sha256 0bf8e9e3b45d); tam jest ich pełna treść, źródło i drogi niewybrane.

- Q1. Do czego dąży gracz na mapie rzemieślnika, skoro nie do walki i nie do przetrwania?
  - Answer: b — zamówienia i wydobycie. To zadanie niesie zamówienia, zadanie 12 wydobycie.
  - Not chosen:
    - a) same zamówienia — „Najtańsze. Piętnaście map jednego rodzaju szybko się opatrzy.”
    - c) to co b i naprawianie miejsc: gracz odbudowuje na przykład zerwany most — „Najdroższe: nowe obrazki i coś podobnego do budowania w obozie z następnego etapu.”
  - Source: human — Mariusz, 2026-12-22: „1. b”; paczka `.runs/project-refinement/runda-11-8-9-paczka-mariusz.md`, pytanie 1
- Q3. Co ma się stać, gdy na mapę rzemieślnika wejdzie mag?
  - Answer: b — liczy się tylko praca wykonana na tej mapie; mag może wejść, ale mapy nie rozwiąże. Słowa Mariusza: „może na ten moment zróbmy tak, że jednak liczy się tylko praca wykonana na danej mapie i będą dedykowane dla rzemieślnika”. Magiczne wydobycie jest odłożone, nie odrzucone, więc warunek mapy nie wymienia archetypu.
  - Not chosen:
    - a) liczą się też rzeczy przyniesione — „Najtańsze, ale mag ma wtedy łatwiej: wnosi gotowe tłuki, a rzemieślnik pracuje ponad dwie godziny gry.”
    - c) zamówienia jak b, a wydobycie przejdzie też mag kilofami od rzemieślnika, które pękają — „Dwie zasady, a każdą mapę trzeba osobno wyważyć.”
    - d) jak a, ale mapa gasi czary — „Mag dalej wnosi gotowe tłuki.”
  - Source: human — Mariusz, 2026-12-22, ta sama paczka, pytanie 3; „W tym przejściu” potwierdził doradca dnia dla Mariusza, 2026-12-22: „zgadza się z tym, jak dziś rozwiązuje się każdą mapę”
- Q4. Którą postacią przyrząd balansu mierzy mapy rzemieślnika?
  - Answer: a — mapę rzemieślnika mierzy rzemieślnik; dane mapy mówią, dla kogo jest, a D-438 i D-448 liczy się tą postacią, także na mapie, która taką mapę otwiera. Wprawa tej postaci jest osobnym pytaniem definicji (Q9).
  - Not chosen:
    - b) obie postacie na wszystkich mapach — programy rzemieślnika na każdą dzisiejszą mapę i mniej więcej dwa razy więcej przejść do zmierzenia.
    - c) tylko mag, jak dziś — żadna mapa rzemieślnika nie przejdzie sprawdzenia.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-22: „R8: przy 3 b mapy rzemieślnika mierzy rzemieślnik (a), przyjęte od razu.”
- Czy mapy zamówień proszą o przedmiot zaklęty?
  - Answer: nie. Zamówienie prosi o przedmiot, „który gra już ma” (cel wiersza 9), zadanie nie zależy od zadania 8, a pomiar idzie bez zaklętych rzeczy: „na tych mapach liczy się praca, nie walka, więc nie wymuszam jej. Zapisz w dokumentach map, że pomiar szedł bez zaklętych rzeczy, a w prośbie o scalenie tej, która wejdzie po zaklinaniu, poproś o ocenę w grze.”
  - Source: plan, wiersz 9; human — doradca dnia w imieniu Mariusza, 2026-12-22, odpowiedź PLAN-3 a
- Q5. O jakie rzeczy proszą pierwsze zamówienia i nad czym na każdej mapie program ma się zastanowić? (dla Mariusza)
  - Answer: b — cztery różne zamówienia: sznury, toporki, komplet z włókna i noże z kłów wilka.
  - Not chosen:
    - a) trzy zamówienia, bez noży — jedna mapa mniej do wyważenia; „Kły trzeba wywalczyć. Koszt: jeszcze jedna mapa, na której głównie walczysz.”
    - c) same toporki na coraz trudniejszych mapach — „Najtaniej. Koszt: po pierwszej mapie zmieniasz w programie głównie liczby.”
  - Source: human — Mariusz, 2026-12-22: „1b / 2d / 3b / 4a / 5b”; paczka `.runs/project-refinement/runda-9-zamowienia-paczka-mariusz.md`, pytanie 1
- Q12. Czy na zamówienie można przyjść z materiałem ze skrzynki? (dla Mariusza; stoi przed Q6, bo z przyniesionym materiałem zamówienie trwa mniej niż półtorej godziny gry)
  - Answer: to, czego nie da się wnieść, jest listą w danych mapy, nie stałą zasadą zamówień. Na liście czterech pierwszych zamówień stoi cały ich materiał, jak w drodze a; jedzenie, krzesiwo, opatrunki i to, co postać ma na sobie, wchodzą.
    - Wskazówka dla zadań 12 i 13: na mapy bardziej złożone, zwłaszcza przy piecu, wolno wnieść półprodukty i rzadkie składniki, a zakazane jest tylko to, wokół czego kręci się mapa. Listy ustalą ich doprecyzowania.
  - Not chosen:
    - b) wejście z pustym plecakiem — „prawie cały czas idzie na jedzenie i opał, a w prostych próbach rzadko się udawało.”
    - c) najwyżej kilka sztuk, dowolnych — „trzy przyniesione sznury i trochę jedzenia prawie zawsze wystarczały na 3 toporki bez ognia.”
    - d) wszystko wolno — „zamówienie staje się krótkim składaniem.” Mariusz najpierw wybrał tę drogę („2d”), potem ją zmienił.
    - zakaz materiału jako stała zasada każdego zamówienia — przy bardziej złożonych rzeczach wniesienie półproduktów „może być konieczne”.
  - Source: human — Mariusz, 2026-12-22: „albo może faktycznie nie pozwalajmy przynieść wszystkiego”, „z drugiej strony przy bardziej skomplikowanych elementach tego typu to może być konieczne” i „ok” na listę dla każdej mapy; treść ustalenia: doradca dnia dla Mariusza, 2026-12-22, „to, czego nie da się wnieść, jest ustawieniem mapy w danych, a nie stałą zasadą zamówień”
- Q6. Czy zamówienie prosi też o godziny bez utraty zdrowia albo o pokonane wilki? (dla Mariusza; część pytania planu „Czy na mapie dedykowanej dla rzemieślnika liczy się rzecz zrobiona […]?”)
  - Answer: b — zamówienie i kilka godzin bez utraty zdrowia od zimna i głodu.
  - Not chosen:
    - a) samo zamówienie — „da się skończyć zmarzniętym, byle żywym.”
    - c) samo zamówienie, a na niektórych mapach także pokonane wilki — „na tych mapach walka znowu jest celem.”
  - Source: human — Mariusz, 2026-12-22: „1b / 2d / 3b / 4a / 5b”; paczka `.runs/project-refinement/runda-9-zamowienia-paczka-mariusz.md`, pytanie 3
- Q7. Co dzieje się z policzonymi sztukami, gdy gracz w trakcie przejścia zmieni program? Answer: a — licznik wraca do 0, sztuki zostają, ale się nie liczą. Zrobione w zadaniu 14; całość: `mechanizm_zamowien_loop2.md`, Q7.
- Q8. Czy liczy się sztuka zrobiona na mapie, którą postać potem zużyła, złamała albo wyrzuciła? Answer: b — nie. Zrobione w zadaniu 14; całość: `mechanizm_zamowien_loop2.md`, Q8.
- Q9. Czyją wprawę i jaki zapas dostaje rzemieślnik, którym przyrząd mierzy zamówienia, co te mapy dają pomiarowi map maga stojących za nimi i co dalej, gdy rzemieślnik przechodzi Zbocze rzadko albo wcale? (dla doradcy dnia; pytanie planu „Czyją wprawę z wcześniejszych map bierze przyrząd balansu […]?”)
  - Answer: 9.1 a, 9.2 a, 9.3 a.
    - 9.1 a — wprawa tylko z map zmierzonych rzemieślnikiem: ze Zbocza i zamówień stojących wcześniej; na samo Zbocze wchodzi bez wprawy.
    - 9.2 a — rzemieślnik bierze zapas ze wszystkich map przed swoją, a mag tylko z map mierzonych magiem.
    - 9.3 a — gdy rzemieślnik przechodzi Zbocze rzadziej niż 20 razy na 100 (wartość początkowa), po kolei, bez pytania: ubrania, które sam zrobi z zapasu wcześniejszych map, potem droga 9.1 b, a gdy i to nie pomoże, cykl staje i pyta.
  - Not chosen:
    - 9.1 b) cała droga rzemieślnikiem od początku — cztery programy; zostaje jako drugi krok 9.3 a.
    - 9.1 c) wprawa maga w umiejętnościach, które mają obaj — przyrząd zakłada wprawę, której rzemieślnik w grze nie ma.
    - 9.1 d) zawsze bez wprawy — późniejsze zamówienia musiałyby być tak łatwe, jakby wcześniejszych nikt nie przeszedł.
    - 9.2 b) obaj biorą zapas ze wszystkich map — mapy maga za zamówieniami mogą wyjść łatwiejsze i trzeba by je wyważać w tym zadaniu.
    - 9.3 b) zamówienie nie musi być trudniejsze od mapy, która je otwiera — zmiana zasady z D-448, a bardzo łatwego zamówienia pomiar nie zgłosi.
    - 9.3 c) cykl staje od razu — czeka na człowieka w połowie pracy.
  - Source: human — doradca dnia dla Mariusza, 2026-12-22: „9.1 a, 9.2 a, 9.3 a z progiem „mniej niż 20 na 100” jako wartością początkową […] 9.3: wynik rzemieślnika na Zboczu, liczby z każdego kroku i ubrania, z którymi wszedł, mają stać w prośbie o scalenie. Mariusz ma po zamówieniach ocenić, czy granie rzemieślnikiem wciąga, więc musi wiedzieć, jeśli droga do nich jest bardzo trudna.”
- Czy D-438 w definicji dostaje dopisek, na którym stoją kroki 1 i 2 z 9.3 a? (dla doradcy dnia; zmienia zatwierdzoną definicję)
  - Answer: tak, całość: wyroby rzemieślnika z łupu wcześniejszych map liczą się także na mapie, na której się go spotyka, i przed nią, a gdy żadna wcześniejsza mapa nie daje kamienia, rzemieślnik wchodzi z jednym na krzesiwo. Zdanie wchodzi do definicji razem ze zmianą D-136, zatwierdzoną 2026-12-22.
  - Not chosen:
    - b) bez kamienia — rzemieślnik idzie przez trzy mapy bez ognia.
    - c) bez dopisku — cykl staje z pytaniem w połowie pracy, gdy rzemieślnik przechodzi Zbocze za rzadko.
  - Source: human — doradca dnia dla Mariusza, 2026-12-22: „DEF-5 a, treść dopisku do D-438 przyjęta. Oba uściślenia (zapas ze Zbocza dla maga, próg 20 tylko w cyklu) też.”
- Q10. Ile jest map zamówień, za którą mapą stoją i ile mają szczebli? (dla doradcy dnia)
  - Answer: 10.1 b, 10.2 a — mapy podstawowe i po jednym szczeblu; wszystkie podstawowe otwiera Zbocze.
    - Przy czterech zamówieniach (Q5 b) to 8 map. Z około piętnastu map rzemieślnika na zadania 12 i 13 zostaje około 7.
    - Punkt wyjścia do strojenia stoi w tabeli punktu 2 *To do*. Przyjęta propozycja „8 sznurów, potem 10” zmieniła się na 8 i 9, bo 10 sznurów wychodziło w próbie 0–2 razy na 100, a komplet zaczyna od 0 °C, bo przy 7 °C był nie trudniejszy od Zbocza.
    - Gdy toporki nie dają się ustawić, wypada najpierw ich szczebel, potem sama mapa, z pytaniem.
  - Not chosen:
    - 10.1 a) mapy bez szczebli — najmniej strojenia, na wydobycie i piec zostaje około 12.
    - 10.1 c) po dwa szczeble — jedna trzecia map różni się głównie liczbą.
    - 10.2 b) jedno zamówienie otwiera następne — kto utknie na drugim, nie zobaczy trzeciego.
  - Source: human — doradca dnia dla Mariusza, 2026-12-22: „10.1 b, 10.2 a […] 10: gdyby toporki nie dały się ustawić, wypada najpierw ich szczebel, a dopiero potem sama mapa, z pytaniem.”
- Q11. Jakimi słowami gra pokazuje zamówienie i jak nazywają się mapy? Answer: 11.1 a, 11.3 a, 11.6 a i uwaga przy regule z 11.5 — zrobione w zadaniu 14, z brzmieniem 11.6 zmienionym przez Q20; z 11.4 zostają temu zadaniu nazwy „Las — polana” (sznury), „Zbocze — rumowisko” (toporki) i „Zbocze — przełęcz” (ubrania). Całość: `mechanizm_zamowien_loop2.md`, Q11.
- Czy definicja projektu dostaje dziesięć zmian w D-136 i D-438, które wynikają z odpowiedzi o zamówieniach? (dla doradcy dnia; zmienia zatwierdzoną definicję)
  - Answer: tak, wszystkie dziesięć razem.
  - Not chosen:
    - b) bez zmian o wprawie i zapasie (8, 9 i 10) — „decyzja dalej każe liczyć wprawę i zapas ze wszystkich wcześniejszych map, wbrew przyjętym odpowiedziom 9.1 a i 9.2 a”.
    - c) poprawki brzmienia — jeszcze jedno sprawdzenie tekstu.
  - Source: human — doradca dnia dla Mariusza, 2026-12-22: „I a, II a, III a, IV a, V a.”; paczka `.runs/project-refinement/runda-9-definicja-paczka-doradca.md`, część I; „Definicja zatwierdzona w wersji sha256 2c25acb233c7, z 10 zmianami […] „każda mapa ma własną listę” w zmianie 7 zgadza się z jego „ok”.”
- Czy definicja projektu dostaje dziesięć poprawek po sprawdzeniu, w tym zerowanie licznika przy przełączeniu programu? (dla doradcy dnia; zmienia zatwierdzoną definicję)
  - Answer: a — wszystkie dziesięć. Przełączenie na inny program zeruje licznik zrobionych sztuk tak samo jak zmiana programu.
  - Not chosen:
    - b) tylko dwie poprawki, które usuwają sprzeczność — resztę musiałoby dopilnować to zadanie.
    - c) żadnej — „D-438 każe na Zboczu i na „Las — jar” robić coś innego, niż mówią przyjęte odpowiedzi”.
  - Source: human — doradca dnia dla Mariusza, 2026-12-22: „DEF-7 a, wszystkie dziesięć poprawek. […] 6: przełączenie programu zeruje licznik tak samo jak zmiana. Wynika to z jego 4 a („tak jak dziś z wilkami”) i z dzisiejszej zasady passy.”; paczka `.runs/project-refinement/definicja-3-zamowienia-poprawki.md`
- Q13. Jak nazywa się mapa z nożami z kłów i w której okolicy stoi? (dla doradcy dnia)
  - Answer: a — „Las — wilczy trop”, w lesie.
  - Not chosen:
    - b) „Zbocze — wilczy próg”, na skałach — trzy z czterech zamówień stałyby na Zboczu.
  - Source: human — doradca dnia dla Mariusza, 2026-12-22: „I a, II a, III a, IV a, V a.”; paczka `.runs/project-refinement/runda-9-definicja-paczka-doradca.md`, część II
- Q14. Od jakiego wyniku zamówienie jest za trudne i cykl je ułatwia? (dla doradcy dnia)
  - Answer: a — mniej niż 5 na 100, jako wartość początkowa cyklu, nie zasada gry. Poniżej cykl ułatwia mapę; gdy to nie pomaga, szczebel wypada bez pytania, a przy mapie podstawowej cykl staje i pyta.
  - Not chosen:
    - b) mniej niż 10 na 100 — „między 10 a Zboczem jest mało miejsca, więc szczeble mogą wypaść.”
    - c) bez progu — „cykl może zostawić mapę, którą program przechodzi raz na 500 prób.”
  - Source: human — doradca dnia dla Mariusza, 2026-12-22: „I a, II a, III a, IV a, V a.”; paczka `.runs/project-refinement/runda-9-definicja-paczka-doradca.md`, część IV
- Q15. Którą sztukę bierze „Wyrzuć” na mapie z zamówieniem? Answer: a — najpierw sztukę, która się nie liczy. Zrobione w zadaniu 14; całość: `mechanizm_zamowien_loop2.md`, Q15.
- Q16. Czy osiem map idzie w jednym cyklu i co wypada pierwsze, gdy trzeba ciąć? (dla doradcy dnia)
  - Answer: a — wszystkie osiem w jednym cyklu, najpierw cztery mapy, potem szczeble; gdy trzeba ciąć, pierwszy wypada szczebel sznurów. Gdy strojenie wszystkich ośmiu się przeciąga, cykl oddaje cztery mapy podstawowe, a szczeble pomija bez pytania i mówi o tym w prośbie.
  - Not chosen:
    - b) dwa cykle, po dwa zamówienia — „drugi pełny pomiar wszystkich map gry i drugie scalanie, a prawie cała budowa i tak jest w pierwszym.”
    - c) same cztery mapy, bez szczebli — „gracz ma po każdym zamówieniu mniej dalszej gry”, a cztery mapy przechodzą na zadania 12 i 13, gdzie każda jest droższa.
  - Source: human — doradca dnia dla Mariusza, 2026-12-22: „I a, II a, III a, IV a, V a.”; paczka `.runs/project-refinement/runda-9-definicja-paczka-doradca.md`, część III; „III: szczeble są w tym zadaniu dodatkiem. Jeśli strojenie wszystkich ośmiu się przeciąga, cykl oddaje cztery mapy podstawowe, a szczeble pomija bez pytania i mówi o tym w prośbie. Ocena rzemieślnika przez Mariusza jest ważniejsza niż liczba map.” Znak, po którym cykl poznaje, że strojenie się przeciąga (szósty niezdany pełny pomiar), jest propozycją doprecyzowania, nie słowami człowieka.
- Czy mapy zamówień pytają o nowe czynności i warunki z gałęzi zadania 11?
  - Answer: nie. Zamówienie prosi o sztuki, passę i nic więcej (Q5 b, Q6 b), a program wzorcowy może użyć nowej gałęzi, gdy rzemieślnik ma na nią wprawę (punkt 7 *To do*). Dokument zadania 11 zostawia mapy, które pytają o jego gałęzie, zadaniom 9 i 10; po tej odpowiedzi zostaje z tym zadanie 10. Z gałęzi, które ma też rzemieślnik, na zamówieniach działają „Rozbiórka”, „Ciepły posiłek” i „Czujność”, a „Rzut bronią” zabiera policzony nóż.
  - Source: wniosek doprecyzowania z przyjętego dokumentu `galezie_nie_liczbowe_loop2.md` (sha256 78bff8110869), *To do* 1–3 i 14 i *Out of scope*, i z odpowiedzi Q5 i Q6. Człowiek kazał poczekać z tym pytaniem na ten dokument: „Pytania zadania 9, które zależą od gałęzi z 11, zostaw na później, zamiast zgadywać.” (2026-12-22). Wniosek przyjęty razem z dokumentem, 2026-12-22.
- Co zmiana kształtu zapisu gry ma zrobić ze starszym zapisem? Answer: starszy zapis przechodzi do nowej wersji według listy „Co robi autor zmiany kształtu zapisu”. Zrobione w zadaniu 14; to zadanie kształtu nie zmienia. Całość: `mechanizm_zamowien_loop2.md`, ostatnie pytanie.
- Q17. Czy drugi pomiar przy małej różnicy i zdanie o zmniejszonej przewadze obowiązują tylko ten cykl, czy każdy następny, który dodaje mapę?
  - Answer: a — każdy następny; ten cykl dopisuje obie zasady do instrukcji przyrządu balansu. Instrukcja mówi, że granicę 20 policzono na dzisiejszych mapach. Drugi pomiar niczego nie blokuje.
  - Not chosen:
    - b) tylko ten cykl — „Zadania 10, 12 i 13 zobaczą „yes” przy różnicy 2 przejść i nic nie każe im tego sprawdzić, chyba że ktoś dopisze to w każdym dokumencie osobno.”
  - Source: human — doradca dnia dla Mariusza, 2026-12-23: „1 a, 2 a. Drugi pomiar niczego nie blokuje, o wyniku decydują ziarna 1–500. Do 1: w instrukcji zapisz, że granica 20 policzono na dzisiejszych mapach; gdy pomiar map rzemieślnika pokaże, że jest za niska albo za wysoka, opis prośby to mówi.”
- Q18. Kiedy nowa mapa „mocno” zmniejsza przewagę mapy stojącej już w grze?
  - Answer: a — gdy przewaga spada co najmniej o połowę wobec pomiaru sprzed zmiany. Przy małej przewadze opis dodaje, że spadek może być przypadkiem.
  - Not chosen:
    - b) opis podaje każdy spadek — „przypadkowe wahania o kilka przejść zasłonią ten jeden ważny.”
    - c) ocenia cykl — „Bez liczby dwa cykle ocenią to samo różnie.”
  - Source: human — doradca dnia dla Mariusza, 2026-12-23, ta sama odpowiedź: „Do 2: przy małej przewadze opis dodaje, że spadek może być przypadkiem.” Małą przewagę dokument czyta jako mniejszą niż 20, tę samą granicę co w Q17.
- Q19. Co pokazuje wiersz mapy z zamówieniem w listach „Co daje” i „Postęp”? Answer: a — „4 h · 4 × Toporek do zrobienia”, a przy trzech ubraniach „4 h · komplet do zrobienia”. Zrobione w zadaniu 14; całość: `mechanizm_zamowien_loop2.md`, Q19.
- Q20. Jakim zdaniem mapa wymienia rzeczy, których się nie wnosi? Answer: b — „Na tę mapę nie wniesiesz: […]” na każdej mapie. Zrobione w zadaniu 14; całość: `mechanizm_zamowien_loop2.md`, Q20.
- Czy zadania 9 i 11 dzielić, PLAN-5 i PLAN-6. Answer: podzielone tylko zadanie 9, na mechanizm (14) i mapy (to zadanie); autorem D-136 w tabeli planu zostaje zadanie 9, a zadanie 14 wpisało swoją część; nauka mierzenia map rzemieślnikiem i decyzje o pomiarze zostają w zadaniu 9. Całość: `mechanizm_zamowien_loop2.md`, te same pytania.
- Q21. Czy „Szron” wraca do 4 tur? Zadanie 7 skróciło go do 2 tur, bo przy 4 wataha II wychodziła łatwiejsza niż wataha.
  - Answer: nie. Zostaje przy 2 turach, a przewagę daje po rozwinięciu: gałąź „Dłuższy szron” dokłada po 2 tury na stopień (D-581).
  - Source: human — Mariusz, 2026-12-24 01:03: „no moim zdaniem to jest spoko kierunek, że na początku coś jest słabsze niż alternatywa, ale po podszkoleniu może dać przewagę”; „nie” jest wnioskiem prowadzącego projekt z tych słów: powrót nie jest konieczny
- Q22. O ile trudniejsze mają być „Las — wyręb II” i „Las — wataha II” od map, które je otwierają? (o tym, jak gra ma się czuć)
  - Answer: b — obie mapy zostają bez zmian, a cykl rusza którąś tylko wtedy, gdy nie spełni warunku w jego pomiarze (punkt 5). To odpowiedź doradcy dnia, nie Mariusza, więc opis prośby pyta Mariusza po zagraniu, czy są dość trudne. Gdy mapa nie spełni warunku na ziarnach 1–500, a na 501–1500 jest trudniejsza, cykl jej nie stroi, staje z zablokowaną prośbą, podaje oba wyniki i pyta.
  - Not chosen:
    - a) nastroić obie, żeby najlepszy program przechodził je co najmniej o 20 przejść na 500 rzadziej — przesuwa wprawę i zapas wszystkich dalszych map. Większy skok, co najmniej 50 przejść, przesuwa je jeszcze mocniej, a wataha II zbliża się do watahy III.
    - c) porównywać obie mapy tym samym zestawem programów — cofa zasadę z D-448.
    - przy mapie trudniejszej dopiero na ziarnach 501–1500: nie stroić i scalić z jednym niespełnionym warunkiem — wbrew `AGENTS.md` repozytorium, więc trzeba by zmienić tę regułę i D-448.
  - Source: human — doradca dnia dla Mariusza, 2026-12-24 („Od doradcy dnia, nie słowa Mariusza.”): „b, obie mapy zostają bez zmian, a cykl rusza którąś tylko wtedy, gdy obleje warunek w jego pomiarze. […] Tym samym programem gracz ma na „dwójkach” wyraźnie trudniej, więc nie ma czego naprawiać dla niego. […] Jeśli warunek obleje o włos, cykl najpierw sprawdza ziarna 501–1500, dopiero potem stroi.” O mapie trudniejszej dopiero na 501–1500, przy przyjęciu dokumentu, 2026-12-24, też doradca dnia dla Mariusza: „1 a, 2 a, dokument zadania 9 (70e3027eb153) przyjęty, z odpowiedzią na 1 naniesioną bez ponownego przyjęcia.”

## Context

- **Skąd jest ten dokument.** To druga część zadania 9, przyjętego w całości w wersji sha256 310695ff4304 i podzielonego 2026-12-23. Pierwszą, mechanizm zamówień, zrobiło zadanie 14. Nowe są tu punkt 5 *To do*, Q21, Q22 i poprawka D-466.
- **Rzemieślnik** ma umiejętności przetrwania maga bez czarów, trzy wytwarzania i „Krzesanie ognia” (`src/browser/sim/data/archetypes.ts`). Gracz spotyka go na Zboczu (`figure` w `src/browser/sim/data/maps.ts`). Ogień krzesze krzesiwem: 1 kamień i 1 patyk, 10 minut roboty, około 20 użyć. Krzesiwo jest rzeczą trzymaną po egzemplarzu i leży w plecaku, nie w wyposażeniu, więc na mapę bez kamieni musi je przynieść, a limit wnoszenia je obejmuje.
- **Jego przepisy** (`src/browser/sim/data/items.ts`, 6f6a61a5): tłuk — kamień, patyk, sznur, 15 minut; włócznia — to samo, 15; kamienny nóż — 2 kamienie, 10; nóż z kła — 1 kieł, 10; sznur — 3 włókna, 10; toporek — kamień, patyk, sznur, 15; nosidło — 2 skóry i sznur, 20; czapka — 4 włókna, 10; nogawice — 6 włókien, 15; kaftan z włókna — 8 włókien, 20; kaftan ze skóry — 2 skóry, 20; kaftan z futra — 1 futro, 25; tarcza — 3 patyki i skóra, 15.
- **Ile trwa zamówienie.** Średni czas samego zbierania i robienia, bez chodzenia, jedzenia i ognia, policzony z danych, nie zmierzony w grze (zebranie 10 minut, udaje się w 70 %):

  | Zamówienie | Materiał | Minuty gry |
  |---|---|---|
  | 5 sznurów | 15 włókien | 264 |
  | 8 sznurów | 24 włókna | 423 |
  | 3 toporki (tłuki tyle samo) | 3 kamienie, 3 patyki, 9 włókien | 289 |
  | 4 toporki (tłuki tyle samo) | 4 kamienie, 4 patyki, 12 włókien | 386 |
  | komplet z włókna: czapka, kaftan, nogawice | 18 włókien | 302 |

  Plecak mieści 15 sztuk, a ognisko kosztuje 6 patyków i 2 na rozpalenie. Z przyniesionym materiałem 3 toporki to 75 minut, a z przyniesionymi sznurami 45.
- **Ile postać wytrzyma.** Policzone z danych (`src/browser/sim/data/balance.ts`), bez ran od wilków i bez leczenia: naga postać bez ognia i jedzenia umiera w 243. minucie przy 25 °C i w 218. przy 7 °C; z jedzeniem, ale bez ognia, w 369. i 319.; z ogniem, ale bez jedzenia, w 402. Krótkie zamówienie da się więc skończyć zmarzniętym. Liczby map dobiera się tak, żeby to nie był najlepszy program.
- **Zgrubna próba na zbudowanej symulacji** (100 ziaren, własne mapy próbne 5 × 5 z gęstym materiałem i rzadkim wilkiem, mag bez wprawy w miejsce rzemieślnika; to nie jest pomiar przyrządem ani wymaganie):
  - Z pustym plecakiem proste programy rzadko kończyły zamówienie: moje 0–6 razy na 100. To wynik tych programów, nie granica.
  - Zamówienie bez wnoszenia materiału, ze sztukami przy postaci na koniec i z passą 240 minut, 200 ziaren, limit 4000 minut jak w przyrządzie. Postać siedzi przy ognisku, je, zanim zgłodnieje, i wnosi 7–9 suszonych jagód, a poza toporkami także 8 patyków na ogień. Ostatnia kolumna to ten sam program na prawdziwym Zboczu, w tym samym stroju, z passą 480 i 10 kamieniami. Rozwiązane na 100:

    | Zamówienie | Bogata | Średnia | Uboga | Zbocze |
    |---|---|---|---|---|
    | 7 / 8 / 9 sznurów, 12 °C, ubranie z włókna | 68 / 29 / 14 | 56 / 22 / 10 | 34 / 10 / 3 | 16 |
    | 3 / 4 / 5 toporków, 7 °C, ubranie z włókna | 68 / 44 / 24 | 34 / 24 / 13 | 10 / 8 / 4 | 16 |
    | komplet przy 7 / 0 / −5 / −10 °C, kaftan ze skóry | 46 / 36 / 31 / — | 38 / 29 / 25 / — | 18 / 15 / 14 / 10 | 18 |
    | 5 / 6 noży, wilk 0,015 / 90 minut, ubranie z włókna, tłuk, 3 opatrunki | 56 / 20 | 50 / 16 | 37 / 12 | 23 |
    | 4 / 5 / 6 noży, wilk 0,02 / 60, tak samo | 66 / 30 / 8 | 66 / 30 / 7 | 50 / 22 / 5 | 23 |
    | 5 / 6 noży, wilk 0,025 / 55, tak samo | — | — | 20 / 2 | 23 |

    Bogata: kamień 0,6 (zapas 15), patyk 0,8 (12, odrasta co 30 minut), jagoda 0,8 (10, co 30), włókno 0,8 (15, co 25). Średnia: 0,45 (15); 0,65 (10, co 35); 0,6 (8, co 40); 0,6 (10, co 40). Uboga: liczby z punktu 2 *To do*. Goła postać przechodzi Zbocze 12 razy na 100. Mediana rozwiązanych na mapie ubogiej: 8 sznurów 1410 minut, 4 toporki 1413, komplet przy 0 °C 1233, 5 noży 740.
  - O wyniku decyduje najbardziej bogactwo mapy, przy nożach częstość wilków. Wilk 0,015 z przerwą 90 minut to wilk z „Las — wataha”, która żąda sześciu napaści, więc noże zaczynają od częstszego.
  - Passa mało zmienia: przy 480 minutach zamiast 240 wyniki spadały o 0–5 na 100, a przy komplecie więcej: na mapie ubogiej z 15 na 12 przy 0 °C, z 14 na 7 przy −5 °C i z 10 na 4 przy −10 °C. Mediana czekania na passę po skończonym zamówieniu to 0 minut.
  - Jedzenie z domu decyduje: na mapie bogatej przy 7 °C 6 sznurów wychodziło 7 razy na 100 bez jagód i 43 z trzema, a 3 toporki 7 i 61 (100 ziaren, limit 1800 minut).
  - Krzesiwa i wprawy w próbie nie ma, więc cykl dobiera liczby od nowa.
- **Ubranie z włókna.** Przy 7 °C postać bez ognia zaczyna marznąć w 34. minucie, w kaftanie w 40., w komplecie (36 % ocieplenia) w 53.; przy 25 °C w 84. i w komplecie w 131. Toporek w kieszeni skraca zebranie patyka średnio o 4 minuty z 10.
- **Zbocze bez czaru „Otul”.** Rzemieślnik go nie ma. Programy maga na Zbocze bez tego czaru, bez wprawy i z zapasem z list „Zabierz”, rozwiązały je 0, 0 i 1 raz na 200 ziaren; ten sam program z „Otul” 156 razy. To pomiar sprzed zadania 5. Czy rzemieślnik z własnym programem i ubraniem przejdzie Zbocze, nie wiadomo (Q9). Przyrząd mierzy dziś mapę spotkania i mapy przed nią bez wyrobów rzemieślnika (`existsOnMap`, `balance/craftwork.mjs`), więc na Zboczu nie daje jego ubrań. Daje je dopiero to zadanie, gdy Zbocze mierzy sam rzemieślnik (D-438, czwarty akapit).
- **Wzór na krok 2 z punktu 6.** `tests/sim/craftsman-first-maps.test.mjs` ma program rzemieślnika na Skraj lasu i Las: `forestBest` z krzesiwem zamiast „Płomyka” i jednym kamieniem w planie wyprawy. Na 12 ziarnach oceny rozwiązuje je 11 i 8 razy (opis prośby 245).
- **Kamień** leży dziś tylko na Zboczu i jego szczeblach i nie odrasta; włókna nie ma tam wcale (`src/browser/sim/data/maps.ts`). Mapa na toporki musi więc położyć jedno i drugie.
- **Miejsce w danych.** Mapa otwierana przez Zbocze staje w danych po Zboczu III i przed Lasem — matecznikiem (D-466).
- **Przyrząd balansu** buduje dziś tylko maga: `buildSkills` w `balance/engine.mjs` i cały `balance/character.mjs` stoją na `CREATED_ARCHETYPE`, choć `makeState` i funkcje `balance/craftwork.mjs` przyjmują już archetyp. Wprawę dolicza z każdej mapy stojącej wcześniej w danych (`practiceIn` w `measureMap`, `balance/progression.mjs`). Bez zmiany mag dostałby więc wprawę i zapas także z zamówień, których nie rozwiąże.
- Zaklinanie (zadanie 8) też zmienia D-438 i przyrząd balansu, a kolejności między zadaniami nie ma. Rozjazd rozstrzyga cykl scalony później (plan, *Change log*).
- Zadanie zależy w planie od zadań 5, 6, 11 i 14; zależy od niego zadanie 12.
- Koncepcja gry przewiduje taki warunek: „wytworzone N sztuk X”, obok minut i pokonanych (`koncepcja_projektowa.md`, „mapa czeladnicza”).
- Definicja obala nową mapę, gdy Mariusz przejdzie ją wcześniejszym programem, zmieniając tylko liczby, a sukces projektu, gdy oceni grę słowami „za mało i za nudno”.
- Cykl czyta wytyczne: `guidelines/coding.md`, `coding-content-data.md`, `coding-simulation-module.md`, `coding-saved-game.md`, `coding-browser-module.md`, `coding-balance-instrument.md`, `styleguide-browser-view.md` i `testing.md`, a do pomiaru `.claude/skills/loop2-balance/SKILL.md`.
- **Małe różnice dzisiejszych map** w ostatnim pełnym pomiarze (4d842ba6, ziarna 1–500, wszystkie 29 map przeszło; tabele: `git show 01ba5ccd:docs/task-cycles/skutki-w-walce-i-czary/reports/progression-full-4d842ba6.md`), w przejściach na 500: Las — wyręb II 2, Las — głębiej 6, Pustkowie — legowisko 10, Las — wataha II 13, Las — głębiej II 14, Pustkowie — legowisko II 16, Pustkowie II 19. Te pary idą do drugiego pomiaru z punktu 8, jeśli różnica zostanie mała. Granica 20 to około dwóch odchyleń przypadku w najgorszym razie (`krytyka_decyzji_2026-12-22.md` w projekcie (P) Proces pracy nad produktem, punkt 8).
- Zbocze z najlepszym programem maga wychodzi w tym pomiarze 81 %. Pełny pomiar 29 map trwał w zadaniu 5 około 28 minut na 8 wątkach; osiem nowych map go wydłuży.
- Uwagi z przeglądu fundamentu, przyjęte przez Mariusza 2026-12-22, stoją w punktach 8 i 10–13 *To do*, w Q17 i Q18 i w *Decisions in play* przy D-448. Dowody: the private note „przegląd fundamentu loop2”, pozycja F-31 (wybrany wariant b) i uwagi loop2#184-1 i loop2#184-3. Pozycję F-61 i uwagę loop2#231-6 zrobiło zadanie 14.

## Questions carried to cycle

Do sprawdzenia na scalonym stanie, zanim cykl napisze pierwszy test. Żadne z nich nie pyta o to, co gra ma robić. W `main` są już zadania 4, 5, 7 i 14 i trzy zadania o zapisach i usterkach ekranów, na które ten dokument czekał. Przed startem tego cyklu wchodzi jeszcze the private note „galezie_nie_liczbowe_loop2” (11). Gdy go nie ma jeszcze w `main`, cykl staje i mówi o tym. the private note „zaklinanie_loop2” (8) może wejść przed tym cyklem albo po nim.

### Do porównania ze scalonym stanem przed startem cyklu

Dokument porównano z kodem, który stoi w `main` przy 6f6a61a5, z zadaniami 5, 7 i 14. Cykl porównuje go z `main` jeszcze raz po zadaniach 11 i 8: liczby, nazwy, miejsca w plikach i brzmienie decyzji. Gdy różnica nie zmienia tego, co gra ma robić (inne brzmienie, nazwa, miejsce albo liczba opisująca stan), idzie za `main`, a zmiany z *Decisions in play* dopisuje do nowego brzmienia. Gdy zmienia, cykl staje przed kodem i pyta, zamiast rozstrzygać sam.

- **Po zadaniu 11** (dokument jest właśnie poprawiany, więc cykl czyta jego końcową wersję i kod):
  - brzmienie D-376 i D-120;
  - którą sztukę bierze „Rzuć” i czy zabiera ją z postaci tak, że licznik zamówienia spada (punkt 1). D-474 przy 6f6a61a5 „Rzuć” jeszcze nie wymienia;
  - czy gałęzie „Rozbiórka” i „Ciepły posiłek” kupuje tylko program, który je nazywa (D-438, D-488);
  - programy wzorcowe i wyniki wyrębu, wyrębu II, watahy i watahy II, jeśli się zmieniły: od nich zależy, czy obie „dwójki” dalej spełniają warunek (punkt 5).
- **Po zadaniu 8, gdy jest już scalone:**
  - brzmienie D-438 i D-477, które ono też zmienia;
  - czy program wzorcowy zamówienia nie bierze zaklętej rzeczy z zapasu i jak zmierzyć zamówienia bez zaklętych rzeczy, gdy mapy maga mierzy się z nimi;
  - gdy cykl stroi wyręb II (punkt 5): czy ta zmiana nie zabiera zapasu, na którym tamto zadanie oparło pomiar zaklętych rzeczy: opatrunków z wyrębu II i skór z wyrębu.
- **Po obu:**
  - liczba słów D-477 wobec granicy 600 i to, czy wpis nie jest już podzielony;
  - komentarze i test z punktów 12 i 13, szukane po cytatach; gdy inne zadanie już któryś poprawiło, cykl go pomija i mówi o tym;
  - różnice par map z ostatniego pełnego pomiaru, które są punktem odniesienia dla punktów 5 i 8.
- Numery nowych decyzji: pasmo podaje zlecenie startu; bez niego cykl bierze pierwszy wolny numer z `main`. Nową decyzję zapisuje się przy podziale D-477, chyba że zadanie 8 już go podzieliło.

### Pytania o kod wcześniejszych zadań

- `balance/craftwork.mjs` rozkłada na surowce i robi tylko rzeczy **innego** archetypu niż mierzony (`isWorkOfAnother`). Gdy mierzoną postacią jest rzemieślnik, jego własne ubrania i krzesiwo przestają się tam mieścić, więc przyrząd nie zrobiłby ich z zapasu. Cykl musi to objąć, bo D-438 każe mu je dać.
- Najlepszy program wybiera się spośród wszystkich, które liczą się na mapie (`countsOn`, `bestOf`, `balance/progression.mjs`). Przy dwóch postaciach na Zboczu wybór musi iść osobno dla każdej.
- Zadania 5 i 8 zmieniają też D-438 i D-477. Cykl dopisuje swoje zdania do brzmienia, które zastał, i sprawdza granice długości decyzji (3 zdania na akapit, 600 słów); jak podzielić D-477, mówi *Decisions in play*.

## Human actions

none

## Decisions in play

Brzmienie wpisów z `foundations/decisions.md` w `main` przy 6f6a61a5, chyba że napisano inaczej.

Wpisy, które definicja projektu zmienia (odcisk 7bb02a96):

- D-136 — How is a map solved, and what opens the next one? — realizują zadania 9, 12, 13 i 14; autorem w planie jest to zadanie. Zadanie 14 wpisało oba akapity i testy; to zadanie dopisuje w *complies* przykład niżej, a słowa o wydobytym materiale zadanie 12
  > The condition that solves a map stands in the map's data — a streak, a number of attacks beaten, a number of pieces of an item in the backpack at the completion, an amount of work the character did on the map, alone or together — and a map opens when the map its data names as its opener is solved. A streak counts the successive game minutes in which the character loses no health to cold or hunger: a game minute with such a loss sets it to zero, wounds taken in combat do not, and every change, in a map run that has not ended, of the program rules or rule groups the map run carries out, and every switch of the character to another program during that map run, sets it to zero, on every map, while a change of the trip plan alone leaves it.
  >
  > Work that a condition asks for counts only where the character did it on that map in that map run, so that a thing brought ready into the map run counts nothing toward it. Of the pieces of an item made there it counts those the character still has at the completion, in the backpack or in the gear, so that a piece used up, broken or thrown away counts no more; and every change or switch of the program that sets the streak to zero sets the count of these pieces to zero too, the pieces made before it staying with the character and counting nothing. The condition names what the work brings about on the map, such as pieces of an item made, and neither the action, the tool nor the archetype that brings it about.
- D-438 — May the progression require the player's absence? — realizują zadania 5, 9, 10, 12 i 13; akapity 1–3 i pierwsze zdanie czwartego już stoją, a to zadanie wpisuje ostatnie zdanie czwartego akapitu („Where it measures […]”), piąty akapit i zmianę w *Verification* („where that map and all of them are measured with characters of one archetype” i test, który definicja zapisuje jako `TODO`, a wpis w `main` pomija), dopisek w *complies* przy „Las — jar”, w *Rejected* i w *Meaning (pl)*
  > The progression never requires the player's absence: time away gives progress and additional things, and each next map can be solved with what the maps before it gave — practice, items, a better program — with no wait for an earning loop to gather more.
  >
  > The maps before a map are those that stand before it in the order of the rows of the game maps' data, whether they open it or not. The character that the balance instrument builds for a map from what those maps gave also holds the passive branches, those that open no action, that its reference program names, bought from its practice as far as the practice goes. That character wears the gear the program names, put on from the stock brought out of those maps, with no piece added that the stock lacks.
  >
  > In one measurement of the balance instrument in its mode `progression`, a map can be solved where its best reference program, played with the character built from what the maps before it gave, solves at least one of the seeds 1 to 500. A map's best reference program is the one that solves the largest share of the map runs measured among the reference programs written for that map or for a map that stands before it in the order of the rows of the game maps' data, the map a program is written for being the one the file of the reference programs names beside it, the first map in the order of the data that the program was written or needed for (D-427).
  >
  > What the maps before a map gave holds also the pieces that a character of an archetype met on one of those maps makes from what they gave, so the balance instrument measures a map with such pieces in its stock beside what those maps brought out. Where it measures a map with a character of that archetype itself, the pieces that character makes from what the maps before gave count there too, though the archetype is met on that map or on a later one; and where no map before the measured one lays stone, that character enters it with one stone for its flint.
  >
  > The character that measures a map has its practice only from those maps before it that were measured with a character of the same archetype. The stock of a map measured only with characters of other archetypes than the mage does not count for a map measured with the mage.

Decyzje o pomiarze i o kolejności map, które to zadanie poprawia:

- D-448 — How may a map differ from the map that opens it?
  > A map may differ from the map that opens it by its numbers alone, and it gives the next stage of the progression. Only a wall asks for something new that improves the result; a map may also bring a new rule into its solving condition, which every player meets — combat, a number of pieces of an item in the backpack, or work done on the map (D-136) — and such a map is neither a wall nor a map that differs by its numbers alone.
  >
  > A map is harder than the map that opens it: measured with one character on both maps — the one the balance instrument's mode `progression` builds for the map that opens it, from what the maps before that one gave — the best reference program solves a smaller share of its map runs than of those of the map that opens it. A wall never refuses to be entered or solved for the lack of the thing it asks for. The maps before that one are those that stand before it in the order of the rows of the game maps' data, whether they open it or not.
  >
  > The best reference program of a map and that of the map that opens it are each the best of the programs written for that map or for a map before it, as D-438 gives, so a program written for the map counts on it and not on the map that opens it.
- D-477 — How does the balance instrument bring out the stock of a program's list „Zabierz”?
  > In its mode `progression` the balance instrument brings out the stock of a program's list „Zabierz” by manual runs of solved candidate maps through the game's own functions: for each candidate, runs of its map by its best reference program from an empty chest until the chest holds the list or the bound of stock runs is reached, the stock being the attempt that holds the whole list with the fewest runs, the earliest on a tie. Only where no such attempt holds the whole list does a candidate get one fed attempt too, where its map lays, at a density above 0, an item of the list that the attempt holding the most pieces of the list holds fewer of than the list asks, or its best program brings out such an item of the list that no map lays at a density above 0, its own item, and its own best program took its stock from a map, its supplier. The stock is then the best of all the attempts, one that holds the whole list first, then fewer runs, else more pieces of the list, the attempts from an empty chest standing first, so a fed attempt is taken only where it is strictly better.
  >
  > A fed attempt runs in one game state with one chest that starts empty: while the chest holds fewer of an own item of the candidate than the list asks, runs of the supplier by its best program fill the chest up to what the candidate's own stock held of each item its best program takes, and a run of the candidate by its best program follows, and after them a closing fill by the supplier brings each other item of the measured list up to the count the list asks. The runs of the candidate, each fill and the closing fill each stay within the bound of stock runs, a fill that does not reach its target ends the runs of the candidate, and the runs of a supplier are never fed themselves, so a fed attempt is one level deep. An item of the list that no map of the game's data lays, at a density above 0, and that the list „Wynieś” of a candidate's best program names is an own item of that candidate too, so that a fed attempt brings out what the candidate's runs make of what its supplier brings, as the bandages that the runs of a map make of the moss its supplier brings.
  >
  > The candidate maps of a measured map are the maps that stand before it in the order of the rows of the game maps' data and that can be solved (D-438). Where a reference program names gear (D-438), the list that its stock brings out holds, besides its list „Zabierz”, one piece of each item of that gear. The best reference program of a candidate, and that of its supplier, is the one D-438 gives for its map.
  >
  > Where a program names in its gear or its list „Zabierz” a thing that the craftsman alone makes, the stock brings out its ingredients in its place, by the recipes, down to things of another make, and the instrument makes it from them, none where one lacks; its piece takes the middle of each interval of its kind (D-472), with no branch and no chance. On the map where the craftsman is met and on those before it such things leave the gear and the list (D-438).
- D-468 — How does the balance instrument compare a wall with and without the thing it asks for? — pierwszy akapit
  > In the comparison of a wall by the balance instrument, both rows — the best reference program without the thing the wall asks for and the program with it — are measured with the character that the check built for the wall, on the seeds of the check, and take the stock of their program by the same function as the check, from the same candidates, the maps before the wall in the order of the rows of the game maps' data that can be solved (D-438), each with its best program. The function that takes the stock brings out a candidate's supply by manual runs of the map that supplied the candidate's own stock where no one map completes the list „Zabierz” (D-477).
- D-466 — Where does a new map stand in the order of the game maps' data? — ten wpis zmienia się tylko o listę map
  > A new map stands in the order of the game maps' data right after the last map that the map opening it already opens and after the line of rungs (D-465) that grows from that last map, and, where the map opening it opens no map yet, right after the map opening it. The maps that one map opens stand in the order in which they were added, and the line of rungs that grows from a map stands after the maps that map opened before the line began and after their lines of rungs, so a line of rungs may stand apart from the map it grows from: the maps of Las stand as Skraj lasu, Las, Las — głębiej, Las — wataha, Las — głębiej II, Las — głębiej III, Las — głębiej IV, Las — wyręb, Las — wyręb II, Las — matecznik, Las — jar, Las — jar II, Las — jar III, Las — wataha II and Las — wataha III, the rungs of Las — głębiej standing after Las — wataha, which it opened before them, and those of Las — wataha after Las — jar, the last map that Las — wataha opens, and the maps behind it; and Zbocze, of the region „Zbocze”, which Las — głębiej opens, stands in the data after Pustkowie III and before Las — matecznik. The catalog of the screen Mapy, within the groups each of its views makes and after the place each view gives the solved maps among them (D-325, D-331, and for „Co daje” the rule of the screen Mapy in `guidelines/styleguide-browser-view.md`), and the end-of-run window show the maps in the order of the game maps' data, the buttons „Otwarte: {mapa} →” after a completion included.

Brzmienie zmian, wyprowadzone z odpowiedzi człowieka i przyjęte 2026-12-22 i 2026-12-23, poza pozycjami oznaczonymi „nowe”:

- D-136, *Verification*, *complies*, na końcu: "; a map whose data name, apart from its solving condition, the archetype with which the balance instrument measures it" (z definicji).
- D-438, *Verification*, *Rationale*, *Rejected* i *Meaning (pl)*: brzmienie z definicji, dopisane do tego, co zadanie 5 już wpisało.
- D-438, *Verification*, *violates*, nowe: "a map before that of the meeting measured with a thing of the craftsman in its stock" → "a map before that of the meeting measured with the mage and a thing of the craftsman in its stock". Bez tego przykład zadania 5 przeczyłby ostatniemu zdaniu czwartego akapitu.
- D-448, w akapicie o najlepszych programach („The best reference program of a map and that of the map that opens it are each…”), nowe zdanie na końcu: "Any difference is enough: a map is harder where its best program solves even one of the 500 map runs fewer, and no margin is asked."
- D-448, *Rationale*, nowe zdanie: "No margin is asked, since a fixed number of map runs weighs differently at each share, more at 98 % than at 50 %, and would overturn maps already in the game; a small difference is measured again on other seeds and told to the human instead, which turns down no map."
- D-448, *Rejected*, nowa pozycja: "a smallest difference in map runs that the balance instrument checks — one large enough to tell a difference from chance would have overturned maps already in the game, as Las — głębiej, whose difference was 6 of 500 when the question was settled, and a smaller one would not tell it;"
- D-448, nowy akapit na końcu: "Where a map's data name another archetype than the mage as the one that measures it, the one character on both maps is of that archetype, with the practice and the stock D-438 gives it. A map measured with more than one archetype has a best reference program for each of them, the best of the runs of a character of that archetype alone."
- D-477, nowy akapit na końcu: "A map measured only with characters of other archetypes than the mage is neither a candidate map nor a supplier for a map measured with the mage (D-438). A candidate or a supplier measured with the archetype of the measured map's character runs with a character of that archetype and the best program for it, and any other with the archetype it is measured with."
- D-477, ostatnie zdanie czwartego akapitu, które wpisało zadanie 5, zawężone do pomiaru magiem, bo przy pomiarze rzemieślnikiem przeczy mu D-438: "On the map where the craftsman is met and on those before it such things leave the gear and the list (D-438)." → "In a measurement with the mage, on the map where the craftsman is met and on those before it, such things leave the gear and the list, and in a measurement with the craftsman they stay in both there too (D-438)."
  - Długość: D-477 ma dziś 585 słów, a po obu zmianach 669, bez zdań zadania 8, przy granicy 600. Granica pęka już bez zadania 8, więc cykl przenosi nowy akapit i to zdanie do osobnej, nowej decyzji: „From which maps, and by whose runs, does the balance instrument take the stock of a measured map?”. D-477 dalej mówi, jak zapas powstaje, i odsyła do niej, a D-468 wskazuje ją zamiast D-477 tam, gdzie mówi o kandydatach. Gdy zadanie 8 już podzieliło D-477, cykl dopisuje oba miejsca do tej części, która mówi, skąd jest zapas. Treści przy podziale nie zmienia.
- D-477, *Verification*, nowe: "none where one lacks or on the meeting map" → "none where one lacks or, in a measurement with the mage, on the meeting map".
- D-477, *Rationale*, nowe: "No reference program is a craftsman's, and the mage makes no weapon, tool or clothing, so the instrument makes such a thing itself," → "The mage makes no weapon, tool or clothing, and the stock of a map comes also from maps measured with the mage alone, so the instrument makes such a thing itself,", bo to zadanie dodaje programy rzemieślnika.
- D-468, w pierwszym zdaniu: "that can be solved (D-438), each with its best program." → "that can be solved (D-438) and that D-477 takes as candidates for the wall's character, each with its best program."
- D-477 i D-468, *Rationale*, przy słowach, że zapas nie jest dany z góry: "The one stone for the flint that D-438 gives a craftsman, where no map before the measured one lays stone, is the only thing given so: without it the craftsman would go with no fire."
- D-466, w liście map lasu, nowe: "Las — wyręb II, Las — matecznik," → "Las — wyręb II, Las — polana, Las — polana II, Las — wilczy trop, Las — wilczy trop II, Las — matecznik,", a w *Verification* osiem nowych map po „Zbocze III” w kolejności z punktu 2 *To do*. Szczebla, który wypadł, lista nie wymienia. Zasada się nie zmienia.

Ekrany zamówień, licznik i listę rzeczy, których się nie wnosi, opisują D-131, D-133, D-179, D-188, D-302, D-327, D-329, D-439, D-469 i D-484 oraz niezmienniki `trip-transfer` i `trip-plan-progress` w brzmieniu, które wpisało zadanie 14. To zadanie ich nie zmienia; cykl czyta je przed oglądaniem ekranów (punkt 4).

Decyzje, których zadanie trzyma się bez zmiany:

- D-187 — How does a map cap equipment and loot?
  > A map's data can set two independent whole-piece caps from zero up, one for entry and one for exit, each optionally unset. The entry cap clips the trip plan when the character enters and the exit cap at completion; gathering during the run is bounded by the backpack's height (D-64), which the map's caps leave unchanged. The caps clip no gear: the gear of the character goes into a map run and out of it whole and counts toward neither cap.
  >
  > A map's data can also list items that do not go from the chest into a map run on it, each map with a list of its own or none, and the list keeps out no piece the gear holds. A thing the list keeps out takes no place in the entry cap or in the backpack.
- D-474 — In what order do the chest and the backpack keep pieces, and which piece does the game take where it picks?
  > The chest and the backpack keep the pieces of a kind kept piece by piece in the order they came into them, a piece that comes in taking the last place, and where the game itself picks a piece of such a kind it takes the first: at „Zabierz” (D-179), at the refill of an empty slot of the gear (D-457), at „Załóż — {rzecz}” (D-458) and at „Wyrzuć — {rzecz}” (D-484). At „Wynieś” the pieces that came first to the backpack go to the chest and the newer pieces beyond them are lost (D-179, D-183). The pick of a slot on the screen Postać and the chest of Siedziba show the pieces of one kind in that order (D-461, D-475).
  >
  > On a map that asks for pieces made there (D-136), „Wyrzuć — {rzecz}” takes a piece that does not count before one that counts, and among those the one that came first.
- D-24 — What is a game map made of?
  > A map is a grid of hexagonal tiles whose dimensions, entrance — fixed, or drawn by the map run —, cost of a move, attacking creatures with how often they attack, and resources stand in the map's data, each resource with its density, stock per tile and time to renew one piece, no time meaning a resource that does not renew. What is not on the map's list of resources cannot be gathered or revealed there. Which tile gets what is drawn by the map run from its seed, within the bounds the map sets.
  >
  > The region a map belongs to stands in the map's data, and the catalog of the screen Mapy groups the maps by it (D-325).
- D-120 — What does an archetype open to a character?
  > An archetype opens character skills, not actions: an action is open to a character when the character skill that its pair of verb and target grows is among the predispositions of the character's archetype and, for an action opened by a branch, the character has bought that branch. An action that no character skill grows, such as a move onto a neighbouring tile, is open to every character, and an archetype never filters items.
  >
  > On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them, as if the skill did not stand among the predispositions of its archetype, and a program rule with such an action is passed over as a rule outside the repertoire (D-126).
- D-325 — What does the screen Mapy show? — pierwszy akapit
  > Under `#/mapy` the screen Mapy shows the catalog of the game's maps, with the title „Mapy”, a search beside it and the tabs „Krainy”, „Co daje” and „Postęp”, and under `#/mapy/{map}` the page of that map in place of the catalog, with the link „← Mapy” above it, which leads back to `#/mapy` (D-327, D-329). The tab „Krainy” shows each region of the game's data in the order of the data, with its name as a section heading, a counter of its solved maps over all its maps in the game's data, those not yet opened included, a bar of that share, its fill in `positive` on a track in `highlight`, and under them the strip of the region, on which each map of the region stands as a circle (D-331, D-149). „Co daje” and „Postęp” are lists, „Co daje” of the open maps grouped by the resources they give and „Postęp” of the open maps of each region in the order of the data with an empty place with no name after them for each map not yet opened, a row of either list being a link to `#/mapy/{map}` with the state circle, the name and the short demand of the map.
- D-376 — What numbers does a condition on the body, the backpack, the campfire and the tile accept? — drugi akapit
  > The condition on the number of pieces of a thing in the backpack that making asks for, „mam co najmniej N sztuk”, holds while the count it reads is at the number or above it, its range and its step standing in its row of the game's data. It is „Mam co najmniej”, from 1 to 50 pieces in steps of 1, with 1 at first.
- D-455 — Is the gear a backpack? — pierwszy akapit
  > The gear is no backpack: a piece in the gear takes no room of the backpack's cap (D-64), is counted by no condition „Zapas poniżej” and by no badge of the backpack on the screen of a map run (D-311), and is taken by none of the actions that take pieces from the backpack — „Zasil”, „Zapal”, „Skrzesaj — ognisko”, „Skrzesaj”, „Wytwórz — ognisko”, „Wytwórz”, „Zjedz” and „Opatrz”. „Wyrzuć — {rzecz}” (D-484), which takes a piece from the backpack too, takes none from the gear.
- D-427 — Where do the reference programs stand?
  > The reference programs, the programs that the tests of the simulation and the balance instrument run to see how a map is solved, stand in one file of the tests of the simulation, `tests/sim/reference-programs.mjs`, and both read them from it. The balance instrument is the tool of the part `balance-tools` that runs the game's built simulation outside the browser; no test of the simulation and no file of the instrument holds a copy of a reference program of its own. Beside each program the file names the map it is written for, a map of the game maps' data, which the balance instrument reads where it chooses the best reference program of a map (D-438).
  >
  > The map a program is written for is the first map, in the order of the rows of the game maps' data, that the program was written or needed for: `forestBest`, written as the best program found for Las and needed on Skraj lasu by the first pass of a new account, is written for Skraj lasu, and `forestSettledWrap`, built on the settling program of Las and written for Las — głębiej, is written for Las — głębiej.
- D-428 — What does the map check of the balance instrument print?
  > For each game map an overlay adds and each reference program, the map check of the balance instrument prints the share of map runs solved on the seeds 1 to 500, the median game minutes of the solved map runs, the failures by cause and the balance of the earning loop, which is what a map run takes from the chest, what it puts into it and how often the character dies. The table holds no condition, action or rule of any program. It names each program by a label, `P1`, `P2` and so on, the program's place in the whole list of reference programs that the command `programs` prints, and never by the program's identifier, which can state the rules of its program in other words.
  >
  > The earning loop of the map check and the command of the loop start with the full number of uses of the resurrection, the switch `--no-resurrection` starts the loop with every use spent and the clock of the returns started at the start of the loop, after which the uses return as in the game, and the player of a campaign who waits for the resurrection before trying the next map tries when at least one use is left.
- D-449 — Which numbers of a map are requirements of the game?
  > A number of a map is a requirement of the game only where a decision or an invariant of the foundation names it, for that map or for every map, the order of maps that the decision on how a map may differ from the map that opens it gives and the solving that D-438 gives included. Beyond those, the share of a map's runs that is solved, with the thing a wall asks for or without it, and what its earning loop takes from the chest and puts into it are no requirement of the game. A map already in the game keeps its numbers when a new map overturns the check of D-438 or D-448 for it: the new map is retuned or, where it stands in a line of rungs, that line is shortened.
- D-464 — How does a rung stand in the game's data?
  > A rung stands in the game maps' data as a row of its own that names the map that opens it and gives only those numbers of the map's data in which the rung differs from that map — the grid, the entrance, the ambient temperature, the game minutes to enter a tile, the density, stock and renewal of a resource, the chance and cooldown of an attacker, the solving condition and the caps of what is carried in and out — and takes all the rest from that map save the figure of an archetype (D-541), which no rung carries; it changes no creature, whose data stay as they stand. A rung has the same resources in the same order, the same attackers and the same kinds of solving condition as the map that opens it, which its row matches by identifier and by kind and changes in their numbers alone, and a resource the rung is not to give takes the density 0, so that no map run places it. Its sentence of the solving condition (D-133), its one short sentence of what it demands (D-327) and its completion text (D-132) are written by hand in its row, the completion text naming the rung by the name the game composes (D-465), as „Las — głębiej II rozwiązany”.
  >
  > The page of a map and the tab „Co daje” of the catalog of the screen Mapy show every resource of the map's data, and the search of the catalog finds the map by each of them, a resource of density 0 included, which the page gives as „≈ 0 z {kafelki} kafelków” (D-327, D-325), so the change that brings the first rung whose row gives a resource the density 0 makes the view leave that resource out of the page, „Co daje” and the search.
- D-465 — What is a rung named?
  > The game composes the name of a rung in the code of the game maps' data (`src/browser/sim/data/maps.ts`), so that it stands in the maps' data as the name of every map does, and no row of the data writes it: the name of the first map of the rung's line of rungs that is no rung, a space and the Roman numeral of the rung's place in that line, the first rung taking II and each next one the numeral after that of the rung that opens it. A line of rungs is a map that is no rung together with the rung it opens and each rung that a rung of the line opens, so the rung that Las — głębiej opens is „Las — głębiej II”, the rung that one opens „Las — głębiej III” and the next „Las — głębiej IV”, never „Las — głębiej II II”.
- D-485 — How many rungs does a line of rungs have that grows from a wall or from a map with a new rule?
  > A line of rungs (D-465) that grows from a wall, or from a map that brings a new rule into its solving condition (D-448), has from one to three rungs.
- D-488 — May a map's best reference program hold a rule that the character built for the map cannot use?
  > In one measurement of the balance instrument in its mode `progression`, a map fails where its best reference program has in its content a rule whose action a branch opens that the character built for the map did not buy, whether or not that rule fires in a map run. This is a third condition beside the two of D-438 and D-448, which stay as they are, and it is checked, as they are, for each map whose row stands in the table that sets each map beside the map that opens it.
  >
  > Under the two tables of the measurement the mode always prints one line with the result of this check: how many maps it checked and how many failed, and, where any failed, their names. Neither the line nor its name names a branch or a skill, and the two tables stay as they are.
- D-489 — Whose first completion of a map pays practice?
  > A map opens for the whole account at its first completion by any of the account's characters, and a manual map run pays its practice to its character at that character's first completion of that map, once for each character and each map. A manual map run of a map its character has already completed pays no practice, whichever character completed the map first.
  >
  > The page of a map shows, for the character picked in its card „Wyślij na wyprawę” (D-329), whether its completion would still pay practice.
- D-490 — On which maps may a character run an earning loop?
  > A character runs an earning loop only on a map it has completed itself.
  >
  > „Puść w pętlę” stands in the card „Wyślij na wyprawę” of the page of a map only while such a character is picked there.
- D-581 — What do the branches of „Rzucanie czaru Żar” and „Rzucanie czaru Szron” give, and at what prices, apart from „Tańszy szron”?
  > Each rank of a branch below gives the effect named, and the ranks of a branch cost the points listed, in order: „Mocniejszy żar” +1 damage of the burning a turn, prices 1, 1; „Dłuższy żar” +1 turn of the burning, prices 1, 2; „Dłuższy szron” +2 turns of the slowing, prices 1, 2. „Podsycenie” and „Kruchy lód” cost 3 each and give no number: with „Podsycenie”, each „Iskra” that hits a burning creature and does not beat it adds one turn to the burning, with no limit, and with „Kruchy lód”, an „Iskra” that hits a slowed creature deals it 3 more damage, added to the damage of „Iskra” with the bought „Mocniejsza iskra”. These numbers stand in the data of the character skills (D-18).

## Settlements to record

Candidates: 13 shown, 13 accepted — 2026-12-23

Wiersze zachowują numery z dokumentu przyjętego w wersji sha256 310695ff4304, gdzie człowiek przyjął wszystkie 25; doradca dnia dla Mariusza, 2026-12-22: „Z9-PRZYJĘCIE a, zadanie 9 przyjęte w wersji sha256 b481efdf89a4, z 38 ustaleniami.” Wiersze 21–25 doszły 2026-12-23 z uwag przeglądu fundamentu, które przyjął Mariusz, i z Q17 i Q18. Wiersze 1, 3–7, 11–13, 16, 17 i 24 i połowę wiersza 25 wpisało zadanie 14. Tego, co mówią już D-136 i D-438 w brzmieniu z definicji, tabela nie powtarza. Progi 20 i 5 na 100, sześć pomiarów z punktu 2 i trzy z punktu 5 są wartościami jednego cyklu, więc wiersza nie mają.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 2 | Na liście czterech pierwszych zamówień i ich szczebli stoi cały materiał razem z półproduktami; jedzenie, krzesiwo, opatrunki i gotowe sztuki wchodzą. Wybór człowieka. | data or code: `src/browser/sim/data/maps.ts` | Q12, z *Not chosen* | listę bez sznura albo z krzesiwem |
| 8 | Mapę zamówienia i mapę, która ją otwiera, porównuje się rzemieślnikiem na obu. Wybór człowieka. | sentence of D-448 | Q4 (a), z *Not chosen* | porównanie z wynikiem maga na Zboczu |
| 9 | Zapas z mapy mierzonej tylko innym archetypem niż mag nie wchodzi do pomiaru map maga. Wybór człowieka. | sentence of D-477 i D-468 | Q9 (9.2 a), z *Not chosen* | zapas ze wszystkich map dla obu postaci |
| 10 | Cztery zamówienia — „Las — polana”, „Zbocze — rumowisko”, „Zbocze — przełęcz”, „Las — wilczy trop” — otwiera Zbocze; każde prosi też o passę i ma po jednym szczeblu, o ile wejdzie. Wybór człowieka. | data or code: `src/browser/sim/data/maps.ts` | Q5 (b), Q6 (b), Q10, Q11 (11.4), Q13 (a) i Q16 (a), z *Not chosen* | inne nazwy, łańcuch zamówień albo mapy bez passy |
| 14 | Zamówienie prosi tylko o rzecz, którą umie zrobić sam rzemieślnik; jedzenie, opał i opatrunki odpadają. | data or code: `src/browser/sim/data/maps.ts` | punkt 3 *To do*; Q3 (b) | zamówienie na suszone jagody, które zrobi też mag |
| 15 | Test danych rozwija przepisy rzeczy z zamówienia do surowców i pilnuje listy tylko na mapach, które sam wymienia. | data or code: test danych map | Q12, wskazówka; punkt 1 *To do* | test, który każe zadaniom 12 i 13 zakazać półproduktów |
| 18 | Skill przyrządu balansu mówi, że mapę mierzy archetyp z jej danych, skąd rzemieślnik ma wprawę i zapas, że zamówienia mierzy się bez zaklętych rzeczy i co robią pozostałe tryby. | skill or instruction file: `.claude/skills/loop2-balance/SKILL.md` i jego kopia w `.agents/skills/` | punkty 6 i 8 *To do* | pomiar następnej mapy rzemieślnika magiem |
| 19 | Mapa mierzona dwiema postaciami ma najlepszy program osobno dla każdej z nich, a warunki samej mapy sprawdza postać z jej danych. | sentence of D-448 i D-477 | Q4 (a) i Q9 (9.1 a); punkt 6 *To do* | program maga z „Otul” jako najlepszy program rzemieślnika na Zboczu |
| 20 | Kamień na krzesiwo jest jedyną rzeczą, którą przyrząd daje postaci z góry. | sentence of D-477 i D-468, *Rationale* | D-438 w definicji; punkt 6 *To do* | sprzeczność z zasadą, że zapas pochodzi tylko z przejść |
| 21 | Mapa jest trudniejsza od mapy, która ją otwiera, przy dowolnej różnicy w pomiarze 500 przejść, bez progu. Wybór człowieka. | sentence of D-448 | przegląd fundamentu, F-31, wariant b; nie wybrano: a) próg nie wyższy niż 6 przejść | różnicę 1–3 przejść jako obalony warunek i krótszą linię map |
| 22 | Parę map z różnicą mniejszą niż 20 przejść na 500 mierzy się drugi raz na ziarnach 501–1000, a opis prośby podaje obie liczby; o wyniku decydują ziarna 1–500. Wybór człowieka. | skill or instruction file: `.claude/skills/loop2-balance/SKILL.md` i jego kopia w `.agents/skills/` | Q17 (a), z *Not chosen* | drugi pomiar tylko w tym cyklu albo jako warunek, który blokuje mapę |
| 23 | Opis prośby mówi, gdy przewaga mapy stojącej już w grze spadła co najmniej o połowę, a przy przewadze mniejszej niż 20 dodaje, że to może być przypadek. Wybór człowieka. | skill or instruction file: `.claude/skills/loop2-balance/SKILL.md` i jego kopia w `.agents/skills/` | Q18 (a), z *Not chosen* | milczenie, bo pomiar dalej mówi „yes” |
| 25 | Test trzyma, że porównanie map bierze wprawę mapy otwierającej, a nie większą wprawę samej mapy. | data or code: `tests/balance/progression.test.mjs` | uwaga loop2#184-1; punkt 13 *To do* | że wystarczą dzisiejsze testy |

## Out of scope

- Wydobycie — nowa umiejętność, jej drzewo, nowy materiał i mapy, które o niego proszą — zadanie 12. Jego mapy mają własną listę rzeczy, których się nie wnosi (Q12, wskazówka). Czy wydobyty materiał trzeba mieć na koniec i czy zmiana programu zeruje jego licznik, rozstrzyga zadanie 12: D-136 mówi to tylko o sztukach zrobionych.
- Piec, praca przy nim, jej drzewo i rzeczy z pieca — zadanie 13. Na jego mapy wolno wnieść półprodukty i rzadkie składniki, a zakazane jest tylko to, wokół czego kręci się mapa (Q12, wskazówka).
- Nowe przedmioty, umiejętności i gałęzie; gałęzie, które nie są liczbą, w dzisiejszych drzewach — zadanie 11. Mapy, które pytają o te gałęzie — zadanie 10.
- Licznik zrobionych sztuk, lista rzeczy, których się nie wnosi, ich napisy i zapis gry — zrobiło je zadanie 14.
- Liczby map stojących już w grze, poza wyjątkiem z punktu 5, i liczby czarów, w tym „Szronu” (Q21).
- Pięć nowych map maga — zadanie 10. Zaklinanie — zadanie 8.
- Magiczne wydobycie dla maga — odłożone, nie odrzucone (`zadanie_magiczne_wydobycie_maga_loop2.md`).
- Obóz i jego budowle, myśliwy i chłop, kupcy i waluta (definicja, *Out of scope*).

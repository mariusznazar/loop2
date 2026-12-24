---
title: Gałęzie, które nie są liczbą — po jednej w siedmiu drzewach, po której program da się napisać inaczej
status: draft
created: 2026-12-22
updated: 2026-12-24
tags: [zadanie, loop2]
related: "a note in the author's private notes"
---

# Gałęzie, które nie są liczbą — po jednej w siedmiu drzewach, po której program da się napisać inaczej

Status: ready for cycle
Project relation: plan item: plan_projektu_3_loop2.md — galezie-nie-liczbowe
Defect introduced by: none

## Description

### Need

- Cel zadania w planie (wiersz 11, plan sha256 dbaa2a2d74d7): „W każdym z siedmiu drzew, które po zadaniu 2 nie mają gałęzi, która nie jest liczbą — „Wytwarzanie ogniska”, „Jedzenie”, „Walka bronią jednoręczną”, „Kopanie”, „Unik przed ciosem”, „Rzucanie czaru Wyczucie” i „Rzucanie czaru Odnowa” — gracz kupuje na ekranie Postać jedną gałąź bez linii „teraz → po kupnie” (D-199), po której program da się napisać inaczej, a nie tylko lepiej: nową czynność, nowy warunek programu albo zmianę reguły.”
- Dziś każda gałąź tych siedmiu drzew podnosi albo obniża jakąś liczbę (`src/browser/sim/data/skills.ts`, `BRANCHES`: każda ma pole `preview`), więc po kupnie ten sam program działa lepiej, ale gracz nie ma nic nowego do wpisania.
- Służy celowi projektu — „więcej różnorodności i kombinacji” (definicja, „Goal”) — i zasadzie koncepcji gry (§4, „Kierunek: rozwój postaci przez wprawę”): „**Każde drzewo powinno mieć co najmniej jedną gałąź, która nie jest liczbą** — taką, po której program da się napisać inaczej, a nie tylko lepiej.”

### To do

Treść siedmiu gałęzi wybrał człowiek (Q1–Q8). Cztery z nich opisują punkty 2–5, a trzy, które Mariusz wybrał 2026-12-22 — „Wielka odnowa”, „Rzut bronią” i „Przywołanie” — punkty 13–15; wspólny wzór długiej czynności stoi w punkcie 16. Siłę rzutu (Q13) i cenę „Przywołaj” (Q14) rozstrzygnął doradca dnia. Granicę „Wielkiej odnowy” (Q12) wybrał Mariusz. Szczegóły, które człowiek przyjął razem z dokumentem, wymienia punkt 10.

1. Każde z siedmiu drzew dostaje jedną gałąź, która nie jest liczbą, na końcu swojego rzędu w danych (`BRANCHES` w `src/browser/sim/data/skills.ts`): gałęzie drzewa stoją tam według rzędów i trzyma to test (`tests/sim/tiers.test.mjs`), więc w ognisku, walce bronią, Wyczuciu i Odnowie nowa gałąź staje przed gałęzią rzędu 5 albo 6. Definicje siedmiu gałęzi stoją w nowym pliku danych, bo w `skills.ts` nie ma na nie miejsca (punkt 18). Każda ma jeden stopień, cenę 3 i rząd od poziomu 4 (Q8 a):

   | Drzewo | Gałąź | Co daje | Opis na ekranie |
   |---|---|---|---|
   | „Wytwarzanie ogniska” | „Rozbiórka” | czynność „Rozbierz — ognisko” (punkt 2) | „Wygasłe ognisko da się rozebrać, a z niego wracają 3 patyki” |
   | „Jedzenie” | „Ciepły posiłek” | zmiana reguły stygnięcia (punkt 3) | „Posiłek zjedzony przy płonącym ognisku na godzinę spowalnia stygnięcie” |
   | „Kopanie” | „Kop w łapę” | czynność walki „Kopnij w łapę” (punkt 4) | „Kop bez obrażeń, po którym stworzenie do końca walki bije słabiej” |
   | „Unik przed ciosem” | „Czujność” | warunek programu „Napaść możliwa za mniej niż” (punkt 5) | „Program może pytać, czy zbliża się pora napaści” |
   | „Walka bronią jednoręczną” | „Rzut bronią” | czynność walki „Rzuć — {broń}” (punkt 14) | „Zrobioną bronią da się rzucić: rani dużo mocniej i przepada” |
   | „Rzucanie czaru Wyczucie” | „Przywołanie” | czynność „Przywołaj — {jedzenie}” (punkt 15) | „Jedzenie ze znanego kafelka w pobliżu przylatuje do plecaka” |
   | „Rzucanie czaru Odnowa” | „Wielka odnowa” | czynność „Wielka odnowa” (punkt 13) | „Jeden długi czar naprawia naraz broń i tarczę, najwyżej do połowy zużycia” |

2. „Rozbierz — ognisko” (Q4 a) — zwykła czynność postaci, poza walką, bez celu do wyboru:
   - Kiedy się wykonuje: na kafelku postaci stoi ognisko, które się nie pali — wygasłe albo postawione i jeszcze niezapalone. Trwa 10 minut gry i nic nie zużywa. Na końcu ognisko znika z kafelka, a do plecaka wracają **3 patyki**. Napaść w trakcie przerywa ją bez skutku, jak każdą czynność (D-71).
   - Gdy w plecaku jest wolne miejsce, ale mniej niż na 3 patyki, reszta przepada, jak łup, który się nie mieści (D-480), ale bez osobnego wpisu w kronice. Przy pełnym plecaku czynność się nie wykonuje.
   - Powody odmowy, w tej kolejności: „tu nie stoi ognisko” (jest dziś), „ognisko jeszcze płonie” (nowy), „plecak pełny” (jest dziś).
   - Po rozebraniu na tym kafelku da się postawić nowe ognisko. „Idź — ognisko” prowadzi do innego najbliższego ogniska, a gdy żadnego nie ma, reguła odmawia jak dziś, „nie ma ogniska” (D-26, D-380). Warunki o ognisku liczą się jak na mapie bez tego ogniska.
   - Rozwija „Wytwarzanie ogniska”: jedna skończona czynność to jedna wprawa, jak przy postawieniu ogniska (D-191).
   - Słowo stanu czynności w danych: „Rozbiera ognisko”; „Teraz” pokazuje zdanie reguły, jak przy każdej zwykłej czynności. Opis czynności: „Rozbiera na kafelku postaci ognisko, które się nie pali, i odzyskuje część patyków.”
   - Miejsce w wyborze czynności: grupa „Ogień”, na końcu, za „Zasil”.
   - Do Wiedzy wchodzi razem ze swoim drzewem, czyli przy pierwszym zebranym patyku (D-195), jak „Obchód” ze „Zbieraniem małych przedmiotów”.
   - Ikona: „Crowbar icon” (`https://game-icons.net/1x1/delapouite/crowbar.html`, autor Delapouite, CC BY 3.0).
   - Scena: postać idzie do miejsca ogniska, jak przy stawianiu (D-318). Po skończeniu ognisko znika ze sceny, z rysunku mapy i z listy odkrytych kafelków, bo wszystkie trzy biorą je z tej samej listy ognisk przebiegu (D-70, D-316). Patyki nie lecą na scenie, bo lot ikony należy do zbierania (D-365). Gdy w tym samym odczycie gry kończy się też zbieranie, scena nie pokazuje ani trafienia, ani pudła, jak przy czynnościach, które biorą coś z plecaka (D-367; lista `USES_BACKPACK` w `src/browser/view/scene-gathering.ts`): patyki z rozbiórki udawałyby trafienie.
   - Kronika: zwykły wpis o początku czynności, „Rozbierz — ognisko” (D-340). „Ognisko wygasło” się przy niej nie pisze, bo to wpis o wypaleniu (D-344).
   - Dlaczego 3 patyki. Rachunek z danych gry (postawienie 6 patyków i 20 minut, zapalenie 2 patyki, `src/browser/sim/data/campfire.ts`):

     | Wraca | Patyki za jedną wprawę, stawianie i rozbieranie w kółko | Pustkowie: 10 wniesionych − 8 na pierwszy ogień + zwrot | Drugie ognisko (6 patyków)? |
     |---|---|---|---|
     | 2 | 2 | 4 | nie |
     | **3** | **1,5** | **5** | **nie** |
     | 4 | 1 | 6 | tak, ale bez patyków na zapalenie |
     | 5 | 0,5 | 7 | tak, ale brakuje 1 patyka na zapalenie |
     | 6 | 0 | 8 | tak, z zapaleniem — ściana pada |

     Dzisiejsze najtańsze źródło tej samej wprawy to dorzucanie: 1 patyk i 5 minut za wprawę (1 minuta z całym „Szybkim dorzucaniem”). Stawianie i rozbieranie z trzema patykami kosztuje 1,5 patyka i 15 minut za wprawę, a z całą „Zgrabną konstrukcją” 7,5 minuty, więc zawsze więcej. Przy czterech kosztowałoby tyle samo patyków co dorzucanie. Trzy to największa liczba, przy której wprawa nie tanieje, a na Pustkowiu nie staje drugie ognisko.
   - Czego tabela nie mówi: trzy odzyskane patyki da się na końcu zapalić po jednym („Zapal — Patyk”) i każdy odsuwa marznięcie o około 5 minut. Na Pustkowiu samo „Rozbierz” przedłuża więc najdłuższy czas bez marznięcia ze 189 do 205 minut, ponad potrzebne 196. Cały rachunek stoi w punkcie 3, a odpowiedź człowieka w Q11: 3 patyki zostają.
   - Słaby punkt: postać z „Czystym płomieniem” (zapala bez patyków) na Pustkowiu ma po rozebraniu 10 − 6 + 3 = 7 patyków i raz przenosi obóz. Ściany to nie osłabia, bo taka postać już dziś zapala to samo ognisko bez końca.

3. „Ciepły posiłek” (Q5 a) — gałąź zmienia regułę, nie otwiera czynności:
   - Gdy postać z tą gałęzią kończy „Zjedz — {rzecz}”, z każdym jedzeniem, na kafelku z płonącym ogniskiem, jej ciało przez **60 minut gry stygnie o 50 % wolniej**, gdziekolwiek pójdzie. Liczy się ognisko, które płonie w chwili, gdy jedzenie się kończy. Palący się patyk albo pochodnia nie wystarcza.
   - Działa od następnej minuty gry, jak „Otul” (D-71). Minuty ubywają w kroku ciała, więc także przy ogniu, a w walce stoją, jak minuty Otuliny.
   - Drugi posiłek ustawia znowu pełne 60 minut. Nie dodaje minut ani procentów.
   - Z ubraniem: 50 % dodaje się do sumy izolacji ubrania pod tą samą granicą 70 % (D-58). Kaftan ze skóry (26 %) z posiłkiem daje więc 70 %, nie 76 %.
   - Z Otuliną: osobno. Otulina dalej dodaje 0,1 °C na minutę, a posiłek zmniejsza samo stygnięcie.
   - „Restart”, „Zakończ” i koniec przebiegu kasują posiłek. Każdy przebieg, także w pętli, zaczyna się bez niego.
   - Gdzie gracz to widzi: „bez ognia {n} min” pod temperaturą liczy już wolniejsze stygnięcie (D-337), a objaśnienie temperatury dostaje na końcu zdanie „Po ciepłym posiłku ciało jeszcze przez {n} min stygnie o 50 % wolniej.”; liczba stopni na minutę w tym objaśnieniu też je uwzględnia (D-450). Na mapie, która ciała nie chłodzi, zdania nie ma, bo stoi tam „ciało tu nie stygnie”; minuty posiłku płyną i tam. Obwódka komórki zostaje niebieskawa, bo posiłek nie grzeje. Pod Otuliną w komórce stoi dalej „otulina {n} min”.
   - Rachunek — ile minut od 37,0 °C bez ognia do marznięcia, z posiłkiem zjedzonym tuż przed wyjściem (minuty liczone jak w `minutesUntilChilled`, z zaokrągleniem gry):

     | Mapa | Bez ubrania | Z posiłkiem | Kaftan ze skóry | Kaftan ze skóry i posiłek |
     |---|---|---|---|---|
     | Las — głębiej (7 °C) | 33 | 63 | 45 | 80 |
     | Pustkowie — legowisko (5 °C) | 31 | 61 | 42 | 77 |
     | Pustkowie (−5 °C) | 23 | 47 | 32 | 67 |
     | Zbocze — grań (−20 °C) | 17 | 35 | 23 | 58 |

   - Dlaczego 50 % i 60 minut: 50 % to przykład z pytania, na który padła odpowiedź, a godzina to tyle, ile płonie zapalone ognisko i ile trwa Otulina. Krótszy czas kończyłby się w Lesie — głębiej, zanim postać zacznie marznąć (63 minuty).
   - Pustkowie: „Ciepły posiłek”, „Rozbierz” i oba razem. Najdłuższy czas bez marznięcia, gdy z 10 wniesionych rzeczy 6 idzie na ognisko, a reszta na dwa zapalenia; posiłek zjedzony przy każdym ogniu, a trzy patyki z rozbiórki spalone osobno na końcu. Jagody znalezione na mapie. Skrypt sprawdził wszystkie podziały tych 10 rzeczy na patyki, polana i pochodnie; liczby są górną granicą, bez pomyłek programu, a na legowisku bez walk:

     | Mapa, bez ubrania | Trzeba | Bez gałęzi | „Rozbierz” | „Ciepły posiłek” | Obie |
     |---|---|---|---|---|---|
     | Pustkowie | 196 | 189 | 205 | 237 | 259 |
     | Pustkowie II | 210 | 186 | 201 | 230 | 253 |
     | Pustkowie III | 225 | 183 | 198 | 227 | 250 |
     | Pustkowie — legowisko | 240 | 213 | 234 | 273 | 294 |
     | Pustkowie — legowisko II | 250 | 213 | 234 | 273 | 294 |

     Z kaftanem na Pustkowiu, w tej samej kolejności: z włókna 204, 223, 276, 295; ze skóry 216, 237, 286, 308. Pierwszy stopień „Oszczędnego dorzucania” (1 punkt) daje bez ubrania 196 już dziś, trzy stopnie 216; z obiema gałęziami 259 i 262.
   - Gdyby Mariusz uznał, że na tych mapach jest za łatwo, pierwsze do zmiany jest działanie „Ciepłego posiłku”, nie liczba patyków z „Rozbierz”, bo to posiłek daje najwięcej (Q11).
   - Co z tego wynika. Obie razem dokładają do samego posiłku 21–23 minuty i na żadnej z pięciu map nie otwierają drogi, której sam posiłek nie otwiera. Drugie ognisko dalej nie staje, bo po dwóch zapaleniach zostają 3 patyki z 6 potrzebnych. Zostaje cała reszta łamigłówki: przynieść drewno, rozpalić je jak najwcześniej, wrócić na drugie zapalenie i znaleźć na mapie co najmniej dwie jagody. Bez gałęzi pierwszy ogień płonie dopiero po 25 minutach (20 na postawienie, 5 na zapalenie), a ciało bez ubrania zaczyna marznąć w 23., więc postać chwilę marznie, a minuty bez marznięcia liczą się od nowa; liczby w tabeli zaczynają się po tym.
   - Gdzie para zmienia mapę: gdy postać wniesie jedną suszoną jagodę zamiast szukać jedzenia. Zostaje wtedy jedno zapalenie i jedno polano, a na jednej suszonej jagodzie nie da się przetrwać więcej niż około 232 minut bez głodu. Pustkowie (196) wychodzi tak:

     | Ubranie | Bez gałęzi | „Rozbierz” | „Ciepły posiłek” | Obie |
     |---|---|---|---|---|
     | żadne | 146 | 162 | 170 | 189 |
     | kaftan z włókna | 156 | 175 | 184 | 204 |
     | kaftan ze skóry | 164 | 185 | 190 | 212 |
     | kaftan z futra | 178 | 205 | 197 | 223 |

     Z parą i kaftanem z włókna postać przesiedzi więc Pustkowie bez szukania jagód. Na Pustkowiu II, III i na legowiskach para z kaftanem z włókna albo ze skóry na to nie wystarcza (najwyżej 207, 206 i 232 minuty). Na Pustkowiu II (210) wystarcza dopiero z kaftanem z futra (218) albo ze skóry i z całym „Oszczędnym dorzucaniem” (213).
   - Dlaczego to nie robi z Pustkowia zwykłej mapy: para kosztuje 6 punktów w dwóch drzewach na poziomie 4, a siedzieć tam bez szukania jedzenia umie już dziś mag z „Otul” i czterema jagodami (program wzorcowy `wastelandWrap`) i mag z „Czystym płomieniem” (`wastelandCleanFlame`). „Otul” daje więcej ciepła, niż mapa odbiera, więc ubranie ani ogień nie są mu potrzebne. Para jest kolejną nową rzeczą, o którą ściana prosi, a bez żadnej z nich mapa zostaje taka jak dziś. Najwięcej zyskuje rzemieślnik, który „Otul” nie ma.
   - „Ciepły posiłek” z „Przywołaj” (punkt 15, cena 35): postać siedzi przy ogniu z 10 wniesionych patyków, bez ubrania i innych gałęzi, a jagody przywołuje. Prosty program, więc to dolna granica; na legowiskach bez walk:

     | Mapa | Trzeba | „Przywołaj” bez posiłku | „Przywołaj” i posiłek |
     |---|---|---|---|
     | Pustkowie | 196 | 166 | wystarcza |
     | Pustkowie II | 210 | 164 | 208 |
     | Pustkowie III | 225 | 162 | 206 |
     | Pustkowie — legowisko | 240 | 213 | wystarcza |
     | Pustkowie — legowisko II | 250 | 213 | wystarcza |

     Para nie otwiera mapy, której sam posiłek nie otwiera (tabela wyżej), ale zdejmuje szukanie jagód. Z powodu przyjęcia posiłku, który stoi niżej, zostaje wtedy tylko połowa: ogień i drewno. Kosztuje 6 punktów w dwóch drzewach, a Wyczucie ma tylko mag.
   - Człowiek przyjął posiłek z tym słabym punktem: „Pustkowie zostaje ścianą, bo ogień i tak trzeba tam rozpalić i znaleźć jagody, a drugą drogę przez nie daje już dziś kaftan.” (2026-12-22). Pomiar tej gałęzi nie widzi (punkt 9).

4. „Kopnij w łapę” (Q6 a) — czynność walki bez celu i bez przedmiotu:
   - Nie zadaje obrażeń. Od następnego ciosu do końca walki cios stworzenia jest słabszy o **jedną trzecią siły ciosu z jego danych, zaokrągloną w dół**: wilk o 2 (z 7), lis o 2 (z 8), niedźwiedź o 4 (z 12). Ułamek stoi w danych czynności.
   - Kolejność odejmowania: najpierw czekające osłabienie następnego ciosu („Odskocz”, „Parowanie”, „Podcięcie”, D-144), potem tarcza, na końcu kop w łapę. **Kop w łapę sam nigdy nie zbija ciosu do zera**: cios, który po osłabieniu i tarczy zabiera jeszcze co najmniej 1, zabiera co najmniej 1.
   - To nie jest czekające osłabienie: cios go nie zużywa, a on żadnego nie zastępuje ani nie wypiera. Reguła, że słabsze osłabienie nie wypiera silniejszego (D-144), zostaje bez zmian.
   - Ze „Szronem”, „Zawieruchą” i „Żarem” nic go nie łączy: tamte zabierają tury albo zdrowie, a kop zmienia siłę ciosu, który padnie.
   - Nie składa się i nie da się go powtórzyć w tej samej walce. Reguła jest wtedy niewykonalna z powodem „trwa walka”, jak „Żar” i „Szron”, a program bierze następną. W kodzie to ta sama reguła w danych (`recast: "refused"` przy skutku, który zostaje, i `combatRefusal` w `src/browser/sim/program.ts`); nowe jest to, że skutek kopa nie ma liczby tur, bo trwa do końca walki (D-140 dostaje o tym zdanie). „Zawsze → Kopnij w łapę” na górze grupy walki daje więc jeden kop na walkę.
   - Rachunek jednego ciosu (dziś → po kopie w łapę):

     | Osłona | Wilk (7) | Lis (8) | Niedźwiedź (12) |
     |---|---|---|---|
     | żadna | 7 → 5 | 8 → 6 | 12 → 8 |
     | tarcza 2 | 5 → 3 | 6 → 4 | 10 → 6 |
     | najmocniejsza tarcza, 6 | 1 → 1 | 2 → 1 | 6 → 2 |
     | „Odskocz” (5) | 2 → 1 | 3 → 1 | 7 → 3 |
     | „Odskocz” i tarcza 2 | 0 → 0 | 1 → 1 | 5 → 1 |

     Zera w ostatnim wierszu są już dziś, bez tej gałęzi. Zwykły cios wilka nie spada do zera w żadnym wierszu, w którym nie spada dziś.
   - Rachunek całej walki, zaczyna stworzenie, postać bez gałęzi-liczb, w pierwszej turze kopie w łapę (stracone zdrowie, dziś → po zmianie):

     | Broń | Wilk | Lis | Niedźwiedź |
     |---|---|---|---|
     | patyk | 21 → 22 | 48 → 44 | 144 → 108 |
     | kamienny nóż | 21 → 22 | 40 → 38 | 108 → 84 |
     | tłuk | 14 → 17 | 24 → 26 | 72 → 60 |
     | włócznia | 14 → 17 | 24 → 26 | 60 → 52 |

     „Żar” i „Szron” bez gałęzi tych rachunków nie psują: rzucony obok kopa żaden z nich nie obniża straty na niedźwiedziu z tłukiem poniżej 60, bo sam zabiera turę. Rozwinięty „Szron” obniża ją więcej niż kop, rozwinięty „Żar” tyle samo, a każdy z nich najlepiej razem z kopem (niedźwiedź i tłuk, najlepsza kolejność):

     | Niedźwiedź, tłuk (dziś 72) | Bez kopa | Z kopem |
     |---|---|---|
     | bez czaru | 72 | 60 |
     | „Żar” albo „Szron” bez gałęzi | 72 | 60 |
     | „Żar” z „Mocniejszym żarem” i „Dłuższym żarem” (5 punktów; 5 obrażeń, 6 tur) | 60 | 52 |
     | „Szron” z „Dłuższym szronem” (3 punkty; 6 tur) | 48 | 44 |

     Kop opłaca się na niedźwiedzia, a na wilka nie, czyli tak, jak pokazywało pytanie: inne stworzenie, inne otwarcie. Stałe −3 zamiast jednej trzeciej dawałoby odwrotnie: na wilka z patykiem 19 zamiast 21, a na niedźwiedzia z tłukiem 66 zamiast 60.
   - Słaby punkt: z tarczą i „Parowaniem” suma jest duża. Niedźwiedź, tłuk, tarcza 2, „Parowanie” −4: 40 → 26. Najmocniejsza tarcza bez „Parowania”: 36 → 18. Obie pary wymagają punktów albo rzeczy z innych drzew.
   - Rozwija „Kopanie”; wprawę daje wykonany kop (D-150, D-191). Nie zużywa broni i nie daje wprawy „Unikowi przed ciosem”.
   - Akapit walki: „Mag kopie w łapę: niedźwiedź 70/70”, a następne ciosy piszą swoje mniejsze liczby jak dziś (D-147).
   - Słowo stanu czynności w danych: „Kopie w łapę”; z niego powstaje akapit walki. „Teraz” mówi w walce dalej „Walczy z niedźwiedziem” (D-147). Opis czynności: „W walce kopie stworzenie w łapę, bez obrażeń, tak że do końca walki bije ono słabiej.”
   - Miejsce w wyborze: grupa „Żywność i walka”, zaraz za „Kopnij”. Do Wiedzy wchodzi razem ze swoim drzewem, czyli przy pierwszej napaści dowolnego stworzenia.
   - Ikona: „Foot trip icon” (`https://game-icons.net/1x1/lorc/foot-trip.html`, autor Lorc, CC BY 3.0).
   - Nazwa: „Kopnij w łapę” zamiast roboczego „Okulaw”. Jest łagodniejsza, mówi, co postać robi, i nie myli się z „Podcięciem”. Słaby punkt: nie pasuje do stworzenia bez łap, którego gra dziś nie ma. Gdyby takie doszło, zadanie, które je wnosi, zmienia słowo w danych.

5. „Czujność” (Q7 a) — gałąź otwiera warunek programu, pierwszy taki w grze:
   - Warunek „Napaść możliwa za mniej niż {n} min” bierze liczbę: od 1 do 240 minut co 1, na początku 40. 240 to najdłuższa cisza po walce w danych map (Zbocze), a 40 minut trwa „Obchód”.
   - Co liczy: minuty gry do pierwszej minuty, w której mapa może wylosować napaść. Każda mapa z napaściami daje po starcie i po każdej walce czas ciszy (`cooldownMinutes`), a po ucieczce „Podmuchem” połowę. Warunek jest spełniony, gdy tych minut zostało mniej niż {n}, i zostaje spełniony, aż dojdzie do walki. Przy {n} = 1 znaczy „napaść jest możliwa już teraz”.
   - Czego nie mówi: kiedy napaść przyjdzie. Po ciszy mapa losuje ją co minutę, a warunek losu nie czyta i niczego nie losuje wcześniej, więc ziarno przebiegu daje te same napaści co dziś (D-22).
   - Nigdy nie jest spełniony w walce ani na mapie bez napaści. Gdy mapa ma kilka stworzeń, liczy się najkrótsza cisza.
   - Przykład w Lesie — głębiej (cisza 180 minut): „Napaść możliwa za mniej niż 40 min → Zbierz — Patyk”, a pod nią „Zawsze → Obchód — Patyk”. Postać robi obchody, póki żaden nie może zostać przerwany, a potem zbiera krótko.
   - Miejsce w wyborze warunków: grupa „Inne”, na końcu, po „Przeciwnik ma poniżej”. Opis: „Spełniony, gdy do chwili, od której stworzenie może napaść, zostało mniej minut, niż podano.” Odkrywa się razem z drzewem „Unik przed ciosem”, czyli przy pierwszej napaści dowolnego stworzenia, a pasek odkrycia nazywa go jak każdy nowy warunek (D-195).
   - Postać bez gałęzi: jeden wzór, ten sam co przy czynności z niekupionej gałęzi. Warunek leży poza repertuarem postaci, więc program pomija całą regułę albo ramkę, która go zawiera, także gdy jest tylko częścią warunku złożonego (D-126, D-127, D-491), a reguła zostaje w programie. Powód przy regule: „gałąź niewykupiona”. W wyborze komórka stoi wyszarzona z „gałąź niewykupiona”, a gdy gra nie ma przebiegu — z „wybierzesz w przejściu postaci, która ją kupiła” (D-289, D-310).
   - Znak ✓/✗ przy takim warunku u postaci bez gałęzi pokazuje zawsze ✗. Inaczej gracz odczytywałby za darmo to, co gałąź sprzedaje (D-300).
   - Gdy mapa wygasza umiejętność, z której drzewa pochodzi warunek, reguła odmawia jak przy czynności: „wygaszone na tej mapie” (D-120). Dziś żadna mapa nie wygasza „Uniku przed ciosem”.
   - W kodzie: nowy rodzaj skutku gałęzi „otwiera warunek”; repertuar (`repertoireOf` w `src/browser/sim/understanding.ts`) filtruje warunki tak jak czynności, a dziś przepuszcza wszystkie odkryte; `newlyRevealed` odsłania warunek razem z drzewem, co dziś robi tylko dla czynności; powód przy regule (`outsideReason` w tym samym pliku) dziś przy odkrytym warunku pyta już tylko o czynność, więc dostaje pytanie o warunek. Warunek czyta minutę przebiegu, początek ciszy i ostatnie starcie, których widok świata dla reguł (`RunView` w `src/browser/sim/program.ts`) dziś nie ma. Licznik ciszy jest ten sam, którego używa losowanie napaści (`attackCooldownPassed` w `src/browser/sim/combat-spells.ts`).
   - Słaby punkt: nazwa brzmi podobnie do „Czujnego kroku” z „Eksploracji” (Q7). Długości ciszy warunek nie zdradza: gracz czyta ją już dziś na stronie mapy, „{n} min spokoju od wejścia i po każdej walce” (D-327).

6. Progi siedmiu drzew (Q8 a), dwa nowe na końcu każdego; każdy odstęp jest większy od poprzedniego (D-191). Koszt drzewa liczy nową gałąź za 3:

   | Drzewo | Progi | Punkty / koszt drzewa | Udział | Wprawa na poziom 4 |
   |---|---|---|---|---|
   | Wytwarzanie ogniska | 20, 55, 110, 190, 300, 450, 650, **900, 1200** | 9 / 14 | 64 % | 110 |
   | Jedzenie | 15, 40, 80, 140, 230, **360, 540** | 7 / 10 | 70 % | 80 |
   | Walka bronią jednoręczną | 15, 40, 100, 300, 550, 870, **1270, 1760** | 8 / 12 | 67 % | 100 |
   | Kopanie | 10, 30, 60, 105, **170, 260** | 6 / 9 | 67 % | 60 |
   | Unik przed ciosem | 4, 15, 35, 65, **110, 175** | 6 / 9 | 67 % | 35 |
   | Rzucanie czaru Wyczucie | 10, 30, 70, 130, 220, 340, **500, 710** | 8 / 12 | 67 % | 70 |
   | Rzucanie czaru Odnowa | 5, 15, 35, 80, 140, **220, 325** | 7 / 11 | 64 % | 35 |

7. Ekrany. Ekran Postać pokazuje nową gałąź z ceną, bez „teraz → po kupnie” (D-199), a Wiedza z opisem, ceną i „od poziomu 4”, bez kafelków stopni (D-416), jak dziś „Obchód”. Obie decyzje mówią to już ogólnie, o gałęzi, której dane nie dają liczby (zrobiło to zadanie 5), więc cykl ich nie zmienia, a gałęzie tego zadania pokazują się tak same. Na mapie, która wygasza umiejętność, jej nowa gałąź nie działa (D-120); dziś dotyczy to „Rzucania czaru Wyczucie” i „Rzucania czaru Odnowa” w Martwej strefie, więc „Przywołaj” i „Wielka odnowa” tam nie działają, a „Rzuć” działa.
8. Zapis gry. Przebieg dostaje pole z minutami ciepłego posiłku, a Zrozumienie, programy i zapis ostatniego starcia nowe rodzaje czynności i warunku. Kształt zapisu się zmienia, więc wersja zapisu idzie w górę o jeden od tej, którą zastanie cykl (`SAVED_GAME_VERSION` w `src/browser/sim/saved-game.ts`, na `main` równe 29; podnoszą ją też cykle idące obok, zob. *Questions carried to cycle*). Zapis starszej wersji, od wersji 24 wzwyż, nie jest odrzucany: przenosi go czytnik (D-206). Cykl trzyma się reguły „Co robi autor zmiany kształtu zapisu” (`guidelines/coding-saved-game.md`, „Wersja podnoszona razem z kształtem”). Dla tego zadania wynika z niej:
   - **Nowe progi i kupione drzewa.** Żadne drzewo nie wraca przez to zadanie puste: dwa nowe progi stoją za dzisiejszymi, a dzisiejsze progi, rzędy i ceny się nie zmieniają, więc każdy kupiony stopień dalej da się mieć. Tak samo jest, gdy cykl poprawi nowe progi po pomiarze (punkt 9). Wprawa rośnie w grze także za ostatnim progiem, więc postać, która przekroczyła już nowy próg, ma jego punkt od razu, np. przy 900 wprawy w „Wytwarzaniu ogniska”.
   - **Nowe czynności i warunek.** Zrozumienie, które zna jedno z siedmiu drzew, dostaje przy przeniesieniu to, co otwiera jego nowa gałąź: „Rozbierz”, „Kopnij w łapę”, „Rzuć”, „Przywołaj”, „Wielka odnowa” albo warunek „Napaść możliwa za mniej niż {n} min” (D-206; `revealedByHeld` w `src/browser/sim/completed-understanding.ts` czyta z danych i czynności, i warunki, które odsłania drzewo, więc cykl daje nowym rzeczom takie `revealedBy` i niczego w czytniku nie dopisuje). Dane wiążą je z samym odkryciem drzewa, więc to nie domysł. Stają na końcu swoich list (D-531). Ekran Wiedza pokazuje nowe czynności jako nowe; warunek staje tylko w wyborze warunków, bo Wiedza warunków nie ma. Gałęzi nikt nie dostaje kupionej. Drzewo, które czytnik dopisuje przy tym samym przeniesieniu, liczy się jak znane: „Walkę bronią jednoręczną”, „Kopanie” i „Unik przed ciosem” dostaje tak każdy, kto zna jakiekolwiek stworzenie (D-143). Kto drzewa nie zna i przy przeniesieniu go nie dostaje, nie dostaje niczego i odkryje je razem z drzewem. Bez podniesienia wersji zapis ze znanym już drzewem nie dostałby ich nigdy, bo w grze wchodzą tylko w chwili odkrycia drzewa (`newlyRevealed` w `src/browser/sim/understanding.ts`).
   - **Minuty ciepłego posiłku** cykl wymienia jako pomijane, na liście pól przebiegu w `tests/sim/carried-fields.test.mjs`, która idzie pole po polu i ma tam już minuty Otuliny. Należą do przebiegu, a przy zmianie wersji każda wyprawa się kończy i każda pętla staje (D-546), więc nie ma postaci, która miałaby je dostać. Przy zwykłym wczytaniu gry tej samej wersji wracają w całości, jak minuty Otuliny.
   - **Rzeczy po „Wielkiej odnowie”** nie potrzebują niczego: czar zmienia tylko zużycie egzemplarza, które zapis już niesie, więc naprawiona broń i tarcza przechodzą ze swoim zużyciem. „Rzuć” i „Przywołaj” też nie dodają żadnego pola: zmieniają wyposażenie, plecak, zapas kafelka i energię natury. Osłabienie z kopa w łapę do zapisu nie wchodzi, bo żyje tylko w czasie liczenia walki.
   - **Walka z „Kopnij w łapę” albo „Rzuć”** w zapisie ostatniego starcia i minuty nowych zwykłych czynności w rekordzie wyprawy należą do przebiegu, więc przy zmianie wersji znikają razem z nim.
   - **Wiersza ze starą nazwą nie ma**, bo zadanie niczego z danych gry nie usuwa ani nie przemianowuje. Dawne programy przechodzą bez zmian i bez powodu „nie działa w tej wersji: …”. Komunikat po zmianie wersji nie dostaje własnego zdania.
   - **Zapisy w teście.** Pełny zapis bieżącej wersji dostaje przebieg z minutami ciepłego posiłku, walkę z „Kopnij w łapę” i „Rzuć”, siedem kupionych nowych gałęzi oraz program ze wszystkimi pięcioma czynnościami i warunkiem. Zapis wersji, która przestaje być bieżąca, zostaje w teście w całości; ma w nim być mag z kupionymi stopniami w siedmiu drzewach i z wprawą za pierwszym nowym progiem jednego z nich. Test przeniesienia sprawdza, że stopnie zostały, punkt doszedł, a pięć czynności i warunek weszły do Zrozumienia, i drugi przypadek: bez znanego drzewa jego czynności ani warunku nie ma. Oczekiwania zapisów wcześniejszych wersji, które znają te drzewa, zmieniają się tak samo.
9. Pomiar. Przed scaleniem cykl robi jeden pełny pomiar trybem `progression` przyrządu balansu, w którym każda mapa spełnia każdy warunek (`AGENTS.md` repozytorium; `.claude/skills/loop2-balance/SKILL.md`, „Changes that need a full measurement before the merge”), bo zmieniają się progi, rzędy i ceny. Nowe progi mogą dać postaci pomiaru więcej punktów na gałęzie, które programy już nazywają, więc wynik może się ruszyć. Gdy mapa nie przejdzie, cykl zmienia najpierw nowe progi, najmniejszą zmianą, i mówi o tym w opisie prośby. Tylko one mogą ruszyć wynik, bo pomiar nowych gałęzi nie kupuje; ich ceny, rzędy i skutki zostają. Gdy to nie wystarcza, staje w zablokowanej prośbie i pyta człowieka. Liczb map i programów wzorcowych nie rusza. Opis prośby mówi wprost, że pomiar nie kupuje żadnej z nowych gałęzi, bo żaden program wzorcowy ich nie używa ani nie nazywa, i prosi o ocenę w grze niedźwiedzia z „Kopnij w łapę”, tarczą i „Parowaniem”. O „Ciepłym posiłku” mówi osobno, słowami dla kogoś, kto będzie grał: „Pomiar balansu nie widzi „Ciepłego posiłku”, bo żaden program wzorcowy go nie kupuje. Z rachunku: Pustkowie wymaga 196 minut bez marznięcia. Z dziesięcioma wniesionymi patykami i bez ubrania postać wytrzyma najwyżej około 189 minut, z posiłkiem 237, z posiłkiem i „Rozbierz” 259; w kaftanie ze skóry bez tych gałęzi 216. W kaftanie z włókna, z obiema gałęziami i jedną wniesioną suszoną jagodą, postać wytrzyma 204 minuty bez szukania jedzenia. Zagraj Pustkowie z posiłkiem, a potem z obiema gałęziami i w kaftanie, i oceń, czy dalej jest ścianą. Z samym „Ciepłym posiłkiem”, przy ogniu i bez ubrania, dobry program może przejść wszystkie pięć map Pustkowia, a dziś samym ogniem, bez gałęzi i bez „Otul”, nie przechodzi żadnej. Gdy będzie za łatwo, pierwszy do zmiany jest czas działania posiłku (60 minut), nie liczba patyków.” Gdy cykl zmieni liczby, wstawia te, które z nich wychodzą.
   O trzech gałęziach z punktów 13–15 opis prośby mówi osobno, bo pomiar ich też nie widzi:
   - „Wielka odnowa” — prośba do Mariusza wprost, bo wybrał ją słowem „chyba”: „Wybrałeś „Wielką odnowę” z „chyba”. Najważniejsze pytanie: czy program z nią pisze się inaczej, czy tylko lepiej? Reguła „Zawsze → Wielka odnowa” na górze rusza sama, zwykle zaraz po walce, i wtedy prawie nic jej nie przerywa. Decyzją jest głównie to, gdzie postać przeczeka 40 minut, żeby nie zmarznąć. Naprawę tylko do połowy wybrałeś „na razie”. Tarcza na 20 ciosów pękała dotąd w czwartej walce z niedźwiedziem, a naprawiana po każdej walce prawie nigdy nie pęka. Zagraj kilka wypraw z tarczą na Las — głębiej albo legowisko i oceń, czy tak ma być, czy rzemieślnik traci przez to pracę. Gdy tarcza jest za trwała, pierwsza do rozważenia jest zmiana, w której każda naprawa zabiera jej na stałe ćwierć wytrzymałości, a broni nic. Dopiero gdy cały czar nie jest wart miejsca w programie, zmienia się gałąź.”
   - „Rzut bronią” — „Dwie włócznie kładą niedźwiedzia zawsze za 24 zdrowia, dwa tłuki początkującego rzemieślnika w 6 walkach na 10, a rzemieślnika z poziomem 4 zawsze. Kamiennych noży początkującego trzeba trzech, czasem czterech (36 albo 48 zdrowia). Rzemieślnikowi z „Ostrą krawędzią” wystarczą zwykle dwa noże (9 walk na 10, za 24 zdrowia), a nie trzy z przykładu, który czytałeś; na poziomie 4 bez tej gałęzi dwa wystarczą w co czwartej walce. Oceń, czy pełna skrzynka broni nie wygrywa walk sama.”
   - „Przywołaj” — „Jagoda kosztuje 35 energii natury. Zagraj wszystkie pięć map Pustkowia z „Tańszą otuliną” i osobno z „Ciepłym posiłkiem” przy ogniu. Mag może tam przesiedzieć prawie całą wyprawę w jednym miejscu; bez tej gałęzi umie to z czterema wniesionymi jagodami. Oceń, czy to nie za tanio (mag się nie rusza) i nie za drogo (nikt tego nie używa).”
10. Liczby, słowa i rozstrzygnięcia, które agent wyprowadził z odpowiedzi (powód stoi w punkcie). Człowiek przyjął 2026-12-22: posiłek 50 % na 60 minut, 3 patyki, „Kopnij w łapę” o jedną trzecią i warunek „Napaść możliwa za mniej niż {n} min”. Zastrzeżenie „o ile Mariusz nie powie inaczej” wygasło: Mariusz przeczytał o tych czterech gałęziach w paczce i żadnej nie skreślił (doradca dnia, 2026-12-22: „Czterech gałęzi z R1-R4 Mariusz nie skreślił, więc zostają.”). Resztę człowiek przyjął razem z dokumentem 2026-12-22 (słowa w *Settlements to record*):
    - „Rozbierz”: 3 patyki, 10 minut, nadmiar przepada, działa też na ognisko niezapalone, nazwa gałęzi „Rozbiórka” (punkt 2).
    - „Ciepły posiłek”: 50 %, 60 minut, wspólna granica 70 % z ubraniem, drugi posiłek odnawia czas (punkt 3).
    - Kop: nazwa „Kopnij w łapę”, jedna trzecia, na końcu odejmowania, nigdy sam do zera, raz na walkę z powodem „trwa walka” (punkt 4).
    - „Czujność”: warunek z liczbą, 1–240, na początku 40, mówi o możliwości napaści, nie o jej chwili; ✗ u postaci bez gałęzi (punkt 5).
    - „Wielka odnowa”: 30 energii natury, najwyżej do połowy zużycia (rozstrzygnięte, Q12 a), tylko to, co postać trzyma w rękach, bez patyka i bez narzędzi z pasa, nowy powód „zużycie poniżej połowy”, bez wpływu „Głębszej odnowy” i „Szybkiej odnowy” (punkt 13).
    - „Rzuć”: trzy razy obrażenia egzemplarza (rozstrzygnięte, Q13 a), bez „Mocniejszego ciosu” i „Parowania”, leci to, co w ręce, a z plecaka egzemplarz, który trafił tam pierwszy, nazwa gałęzi „Rzut bronią” (punkt 14).
    - „Przywołaj”: 35 energii natury (rozstrzygnięte, Q14 b), 5 minut, jedna sztuka, lot ikony na scenie jak przy „Zbierz”, zawsze trafia, zasięg „Wyczuj”, bez wymogu ogniska, nowy powód „{rzecz} leży za daleko”, nazwa gałęzi „Przywołanie” (punkt 15).
    - Pięć ikon (punkty 2, 4, 13, 14 i 15) i opisy w tabeli punktu 1.
11. Ikony. Wszystkie pięć (punkty 2, 4, 13, 14 i 15) dochodzi do `assets/icons/`, przygotowane jak dzisiejsze z tego źródła, z wpisem w podziękowaniach (D-27), faktem środowiska z tytułem ze strony ikony i miejscem w *Rests on* niezmiennika `icon-credits`. Warunek i zmiana reguły ikon nie mają.
12. Fundament: cykl zapisuje wiersze przyjęte w *Settlements to record* i w tej samej zmianie poprawia decyzje z *Decisions in play*. Żaden wpis nie przekracza 600 słów zdań wiążących; na `main` D-416 ma 590, D-144 587, D-145 565 i D-363 532. Kop w łapę, rzut, „Wielka odnowa” i „Przywołaj” dostają więc osobne wpisy, każdy z własnym pytaniem. W D-144 zostaje 13 słów na odesłania tego zadania i zadania 8, więc odesłanie do rzutu jest krótkie albo stoi tylko w *Relations*. Nowe wpisy mają numery D-770 do D-789. Słowa nowych odmów (punkty 2, 13 i 15) stoją w kodzie i w testach, a nie w D-380.

13. „Wielka odnowa” (Q1 a, granica: Q12 a) — zwykła czynność postaci, czar bez celu do wyboru:
   - Naprawia naraz broń w ręce głównej i tarczę w drugiej ręce. Trwa **40 minut gry** i kosztuje **30 energii natury**. Wystarczy, że jedna z tych dwóch rzeczy tego potrzebuje; druga zostaje wtedy bez zmiany.
   - Granica: naprawiona rzecz ma na końcu **zużytą połowę ciosów, które znosi jej egzemplarz, w dół**. Tarcza na 20 ciosów, która zniosła 17, ma po niej 10, a włócznia na 15 z 12 zużytymi ma 7. Rzeczy zużytej w połowie albo mniej czar nie rusza, więc powtarzanie go niczego nie dodaje.
   - Czego nie naprawia: ubrań (łata je rzemieślnik), narzędzi i rzeczy z pasa, rzeczy w plecaku i w skrzynce (D-451) ani patyka. Bronią jest tu każda broń, którą gra trzyma w egzemplarzach: tłuk, kamienny nóż, nóż z kła i włócznia. Zaklęta rzecz naprawia się jak każda inna.
   - Powody odmowy, w tej kolejności: „nic do naprawy” (jest dziś; w rękach nie ma ani takiej broni, ani tarczy), „zużycie poniżej połowy” (nowy; żadna z nich nie zużyła więcej niż połowę), „brak energii natury: {ma} z {trzeba}” (jest dziś).
   - Przerwanie: punkt 16.
   - „Głębsza odnowa” i „Szybka odnowa” jej nie zmieniają: dotyczą „Odnów”.
   - Rozwija „Rzucanie czaru Odnowa”: jedna skończona czynność to jedna wprawa, także gdy naprawiła dwie rzeczy (D-193).
   - Słowo stanu czynności w danych: „Odnawia broń i tarczę”; „Teraz” pokazuje zdanie reguły, jak przy każdej zwykłej czynności. Opis czynności: „Długi czar, który naprawia naraz broń i tarczę w rękach postaci, ale tylko do połowy zużycia.”
   - Miejsce w wyborze czynności: grupa „Czary”, zaraz za „Odnów”. Kolejność grupy razem z zadaniem 8: „Otul”, „Wyczuj”, „Przywołaj”, „Odnów”, „Wielka odnowa”, a po niej cztery czynności „Zaklnij”. Cena stoi przy nazwie: „Wielka odnowa (30 energii natury)” (D-363). Do Wiedzy wchodzi razem ze swoim drzewem (D-195).
   - Ikona: „Anvil impact icon” (`https://game-icons.net/1x1/lorc/anvil-impact.html`, autor Lorc, CC BY 3.0). Scena: postać zostaje na miejscu, jak przy „Odnów” (D-318). Kronika: zwykły wpis o początku czynności, „Wielka odnowa” (D-340).
   - Dlaczego 30 energii. „Odnów” kosztuje 15 energii i 10 minut za 4 ciosy, czyli 3,75 energii za cios, a z całą „Głębszą odnową” (10 ciosów) 1,5. „Wielka odnowa” na tłuku i tarczy po 20 ciosów oddaje najwyżej 9 + 9 = 18 ciosów za 30 energii, czyli około 1,7. Nie jest więc tańsza od rozwiniętego „Odnów”; daje to, czego „Odnów” nie umie: tarczę i noże, za jednym razem. Za 40 minut najedzona postać odzyskuje 20 energii.
   - Rachunek granicy — ile walk wytrzyma jedna rzecz, gdy każdy cios stworzenia trafia w tarczę, a każdy cios postaci zużywa broń (liczby ze środka przedziałów):

     | Zużycie na walkę | Rzecz na 20 ciosów, dziś | Z „Wielką odnową” po każdej walce |
     |---|---|---|
     | niedźwiedź, tłuk: 6 | pęka w 4. walce | nie pęka |
     | lis, tłuk: 3 | pęka w 7. walce | nie pęka |
     | wilk, tłuk: 2 | pęka w 10. walce | nie pęka |

   - Słaby punkt wobec celu „inaczej, a nie tylko lepiej”: czar sam odmawia, póki zużycie nie przekroczy połowy, więc reguła „Zawsze → Wielka odnowa” na górze programu rusza sama, zwykle zaraz po walce, gdy napaść prawie nigdy jej nie przerwie (punkt 16). Żaden warunek nie czyta zużycia, a spokojną chwilę zapisze dopiero „Czujność” z innego drzewa. Decyzja zostaje na zimnej mapie: 40 minut bez ognia ciało bez ubrania marznie, więc program musi najpierw zadbać o ciepło. To najważniejsza rzecz do oceny w grze (punkt 9).

   - Słaby punkt: rzecz nigdy nie wraca do pełni, ale postać, która naprawia po każdej walce, prawie nigdy nie musi jej wymieniać. Pęka najwyżej słabsza rzecz w długiej walce: tarcza na 17 ciosów ma po naprawie 9 wolnych, a niedźwiedź bity nożem oddaje 9 ciosów. Z „Kopnij w łapę” na początku niedźwiedź oddaje 10 ciosów, więc przy walce nożem pęka wtedy także tarcza na 20. Na najłatwiejszej mapie, gdzie nikt nie napada, robi to bez ryzyka. Tłuk i włócznię tak samo podtrzymuje już dziś zwykłe „Odnów”, bez żadnej granicy; nowe są tarcza i noże. To więcej, niż mówiła paczka („mag rzadziej potrzebuje nowej broni i tarczy”). Mariusz wybrał to na razie, widząc tę różnicę (Q12 a); ocenia ją w grze (punkt 9).

14. „Rzuć — {broń}” (Q2 a) — czynność walki z celem:
   - Cele: każda broń, którą gra trzyma w egzemplarzach — tłuk, kamienny nóż, nóż z kła, włócznia. Patykiem rzucić się nie da: wynika to z tej samej reguły, bo patyk gra liczy w sztukach. Nowego znaku w danych przedmiotów nie trzeba, ale lista celów czynności bierze dziś jedną własność z wiersza przedmiotu (`itemTargets` w `src/browser/sim/action-targets.ts`), a własność broni ma i patyk; dla „Rzuć” dochodzi tam drugi warunek, trzymanie w egzemplarzach (`keptPieceByPiece` w `src/browser/sim/pieces.ts`). „Przywołaj” bierze za cel surowiec, jak „Wyczuj”, więc jego lista to surowce, których rzecz jest jedzeniem.
   - Zadaje **trzy razy tyle obrażeń, ile ma egzemplarz**, który leci. Mnożnik stoi w danych czynności. „Mocniejszy cios” i „Parowanie” się nie liczą, bo dotyczą „Uderz”. Zużycie egzemplarza nie osłabia rzutu.
   - Broń przepada zawsze, także gdy stworzenie po rzucie dalej walczy albo odchodzi: nie wraca do plecaka, nie leży na kafelku i nie ma jej w skrzynce. Zaklęta przepada razem z zaklęciem.
   - Skąd leci: z ręki głównej, a gdy ręka jest pusta, broń przechodzi do niej z plecaka w tej samej turze, jak przy „Uderz” (D-457), najpierw egzemplarz, który trafił tam pierwszy (D-474). Po rzucie ręka jest pusta, więc następna reguła „Rzuć” albo „Uderz” sięga po następną broń bez „Załóż”.
   - Powody odmowy jak przy „Uderz”: „w ręku: {rzecz}” i „brakuje 1 × {rzecz}”, a poza walką „tylko w walce”. Bez broni do rzucenia program bierze następną regułę. Gdy gracz nie zna jeszcze żadnej broni do rzucenia, komórka czynności w wyborze stoi wyszarzona z „nie znasz jeszcze celu” (D-289); sam patyk się tu nie liczy.
   - Przykład grupy „Walka”: „Zawsze → Rzuć — Kamienny nóż”, pod nią „Zawsze → Uderz — Tłuk”, a tłuk w plecaku. Postać rzuca noże, póki je ma, a potem wyciąga tłuk. Po walce tłuk zostaje w ręce i w następnej rzut odpadłby z powodem „w ręku: tłuk”, bo broń z plecaka przechodzi tylko do pustej ręki. Dlatego poza walką stoi reguła „Zawsze → Załóż — Kamienny nóż” (1 minuta, D-458): chowa tłuk do plecaka i bierze nóż. Gdy nóż jest już w ręce albo noży zabrakło, program ją pomija.
   - Rozwija „Walka bronią jednoręczną”; jeden rzut to jedna wprawa (D-150, D-193).
   - Rachunek całej walki z bronią początkującego rzemieślnika: zaczyna stworzenie, postać bez gałęzi-liczb i bez tarczy, obrażenia ze środka przedziałów (stracone zdrowie):

     | Postać rzuca, a potem bije tłukiem | Wilk (24) | Lis (36) | Niedźwiedź (70) |
     |---|---|---|---|
     | niczym (sam tłuk) | 14 | 24 | 72 |
     | 1 kamienny nóż | 7 | 16 | 60 |
     | 2 kamienne noże | 7 | 16 | 48 |
     | 3 kamienne noże | 7 | 16 | 36 |
     | 2 noże z kła | 7 | 16 | 36 |
     | 1 tłuk | 7 | 8 | 48 |
     | 2 tłuki albo 2 włócznie | 7 | 8 | 24 |

   - Broń lepszego rzemieślnika. Każdy poziom wytwórcy do czwartego dodaje broni 1 obrażenie, razem +3 od 15 wprawy, a „Ostra krawędź” (od 40 wprawy) jeszcze 2, i rzut mnoży także to. Jak często dwa rzuty kładą niedźwiedzia, czyli walka kosztuje 24 zdrowia (z losowaniem obrażeń egzemplarza):

     | Dwa rzuty | Początkujący (+0) | Poziom 4 (+3) | Z „Ostrą krawędzią” (+5) |
     |---|---|---|---|
     | kamienny nóż | nigdy | 24 % | 88 % |
     | nóż z kła | 4 % | 88 % | zawsze |
     | tłuk | 60 % | zawsze | zawsze |
     | włócznia | zawsze | zawsze | zawsze |

     „Żar” i „Szron” bez gałęzi rzutom nie pomagają: dwa tłuki albo dwie włócznie kładą niedźwiedzia za 24, a trzy noże za 36, i żaden z tych czarów tego nie obniża, bo sam zabiera turę; rzucony przed bronią „Żar” kosztuje nawet jeden cios więcej.

     Gdy dwa noże rzemieślnika z poziomem 4 nie wystarczą, trzeci kładzie niedźwiedzia zawsze, za 36. Jednym rzutem nie kładzie go żadna broń: najmocniejszy rzut zadaje 63 z 70. Wprawa nie obniża więc straty poniżej 24, które dają już dwie włócznie początkującego; sprawia, że to samo robi tańsza broń.
   - Dlaczego trzy razy (Q13 a): to liczba z pytania. Przy dwóch razy trzy noże i tłuk zabierają niedźwiedziowi zdrowie o jedną turę szybciej niż sam tłuk (60 zamiast 72), a noże kosztują 6 kamieni i 30 minut rzemieślnika. Przy czterech już dwa noże dają 36.
   - Czego pierwsza tabela nie mówi: obrażenia noża początkującego losują się od 6 do 10, więc trzy noże wystarczają na niedźwiedzia w 58 % walk, a w 42 % trzeba czwartej tury i traci się 48 zdrowia.
   - Słaby punkt: kto ma pełną skrzynkę noży, wygra walkę samym zapasem. Dwa tłuki są jeszcze mocniejsze niż trzy noże, a rzemieślnikowi z „Ostrą krawędzią” zwykle wystarczą dwa noże (9 walk na 10): 4 kamienie i do 20 minut pracy; na poziomie 4 bez tej gałęzi dwa wystarczą w co czwartej walce. Hamują to praca rzemieślnika i plecak: na Pustkowiu, gdzie wnosi się 10 rzeczy, każdy nóż zajmuje miejsce patyka. Broń prawie zużytą warto rzucić zamiast czekać, aż pęknie; to zamierzona sztuczka.
   - Akapit walki: „Mag rzuca kamiennym nożem: niedźwiedź 46/70” (D-147, Q15), tak samo „tłukiem”, „nożem z kła” i „włócznią”. Narzędnik nazwy pochodzi z tego samego miejsca w danych przedmiotu, z którego bierze go zwykły cios „Mag uderza włócznią”; druga lista nie powstaje. Gdy broń wychodzi z plecaka, jej nazwa pada dwa razy: „Mag bierze kamienny nóż z plecaka do ręki · Mag rzuca kamiennym nożem: niedźwiedź 46/70”. Test sprawdza każdą z czterech broni. Słowo stanu czynności w danych: „Rzuca”, jak „Uderza” przy „Uderz”: akapit dokłada do niego narzędnik broni (`characterTurnWords` w `src/browser/view/combat-line.ts`), dziś tylko przy zwykłym ciosie; „Teraz” mówi w walce dalej „Walczy z niedźwiedziem” (D-147). Osobnego wpisu o stracie nie ma, a „{Przedmiot} pękł” się nie pisze, bo broń nie pękła (D-340).
   - Opis czynności: „W walce rzuca w stworzenie zrobioną bronią, która rani dużo mocniej niż cios i przepada.” Pytanie o cel: „Czym rzucić?”. Cena stoi przy celu: „Rzuć — Kamienny nóż (1 kamienny nóż)” (D-363), więc karta w Wiedzy nie ma wiersza „Zużywa”, tylko „Czas: tura”, jak przy każdej czynności, której cenę daje cel (D-416). Uwagi o plecaku pod celem nie ma, jak przy „Uderz” (D-306).
   - Miejsce w wyborze: grupa „Żywność i walka”, zaraz za „Uderz”. Do Wiedzy wchodzi razem ze swoim drzewem, czyli przy pierwszej napaści dowolnego stworzenia. Drzewo mają oba archetypy, więc rzuca też rzemieślnik.
   - Ikona: „Thrown knife icon” (`https://game-icons.net/1x1/lorc/thrown-knife.html`, autor Lorc, CC BY 3.0). Scena bez nowego obrazu: postać stoi, jak w każdej walce (D-318).

15. „Przywołaj — {jedzenie}” (Q3 a) — zwykła czynność postaci, czar z celem:
   - Cele: rzeczy, które leżą na mapie i są jedzeniem — dziś jagoda i grzyb. Patyka, kamienia ani ziół przywołać się nie da i wybór celu ich nie pokazuje: lista celów to surowce, które są jedzeniem, a nie wszystkie znane surowce jak przy „Wyczuj”. Gdy gracz nie zna jeszcze żadnego jedzenia z mapy, komórka czynności stoi wyszarzona z „nie znasz jeszcze celu” (D-289), także gdy zna patyk.
   - Zabiera **jedną sztukę** z najbliższego odkrytego kafelka, na którym leży, **w zasięgu „Wyczuj”**: 2 kroki od postaci i o krok więcej za każdy stopień „Dalszego wyczucia”. Kafelek postaci też się liczy, a z równie bliskich ten, który stoi wcześniej na liście kafelków mapy (jak w D-25). Sztuka trafia do plecaka. Czar zawsze trafia, inaczej niż „Zbierz”, a zapas kafelka maleje i odnawia się jak po zebraniu.
   - Trwa **5 minut gry** i kosztuje **35 energii natury** (Q14 b), pobrane na końcu; napaść przerywa go bez skutku i bez kosztu. „Tańsze wyczucie” jej nie obniża. Ogniska nie wymaga.
   - Powody odmowy, w tej kolejności: „nie znasz miejsca, gdzie leży {rzecz}” (jest dziś), „{rzecz} leży za daleko” (nowy), „plecak pełny” (jest dziś), „brak energii natury: {ma} z {trzeba}” (jest dziś).
   - Rozwija „Rzucanie czaru Wyczucie”, a „Zbierania małych przedmiotów” nie. Przywołana rzecz odsłania w Wiedzy to samo co zebrana (D-121).
   - Słowo stanu czynności w danych: „Przywołuje jedzenie”; „Teraz” pokazuje zdanie reguły, jak przy każdej zwykłej czynności. Opis czynności: „Czar, który sprowadza do plecaka jedzenie ze znanego kafelka w pobliżu.” Pytanie o cel: „Co przywołać?”. Pod celem stoi „leży na tej mapie”, jak przy „Wyczuj” (D-306). Cena stoi przy czynności: „Przywołaj (35 energii natury)”.
   - Miejsce w wyborze: grupa „Czary”, zaraz za „Wyczuj”. Do Wiedzy wchodzi razem ze swoim drzewem.
   - Ikona: „Magnet icon” (`https://game-icons.net/1x1/lorc/magnet.html`, autor Lorc, CC BY 3.0). Scena: postać zostaje na miejscu, jak przy „Wyczuj” (D-318), a na końcu ikona rzeczy leci do niej jak przy udanym „Zbierz” — jagoda od krzaka, grzyb spod stóp (D-365); pudła nie ma. Dla D-367 koniec „Przywołaj” liczy się jak koniec zbierania: gdy w jednym odczycie skończyło się i to, i to, scena nie pokazuje nic. Kronika: „Przywołaj — Jagoda”. Wiersz „Skąd” na karcie jagody i grzyba się nie zmienia (D-487).
   - Dlaczego 35 energii (Q14 b). Energia wraca tylko najedzonej postaci, 0,5 na minutę. Jagoda syci na 42 minuty, więc oddaje najwyżej 21 energii, a z całym „Pożywnym posiłkiem” 29. Czar tańszy niż to, co oddaje jagoda, byłby jedzeniem za darmo, a przy 30 różnica jest tak mała, że mag z całym „Pożywnym posiłkiem” nie widzi końca. Grzyb oddaje najwyżej 13, więc przywołuje się go tylko z głodu.
   - Jak długo postać wyżyje z samego przywoływania, z jagodami w zasięgu i bez walk (minuty; rachunek urwany na 1500):

     | Postać | 30 energii | **35 energii** | 40 energii |
     |---|---|---|---|
     | ciepła mapa, bez gałęzi-liczb | 533 | **408** | 325 |
     | ciepła mapa, cały „Pożywny posiłek” | ponad 1500 | **991** | 583 |
     | mróz Pustkowia, „Druga skóra” | 450 | **325** | 241 |
     | mróz Pustkowia, „Druga skóra” i cały „Pożywny posiłek” | ponad 1500 | **758** | 466 |

   - Zimne mapy: postać siedzi w miejscu, grzeje się czarem „Otul”, raz rzuca „Wyczuj” i żyje z przywołanych jagód. Bez wniesionych rzeczy, bez ubrania i bez walk; wynik najlepszego z wypróbowanych progów programu. Ile z pięciu map Pustkowia (Pustkowie, II, III, legowisko, legowisko II) tak przechodzi:

     | Gałęzie | 30 energii | **35 energii** | 40 energii |
     |---|---|---|---|
     | żadnych | 2 | **2** | 1 |
     | „Tańsza otulina” 1 | 5 | **2** | 2 |
     | „Tańsza otulina” 2 | 5 | **5** | 2 |
     | „Dłuższa otulina” 2 | 5 | **4** | 1 |
     | „Dłuższa otulina” 1 i „Tańsza otulina” 1 | 5 | **5** | 4 |
     | „Druga skóra” | 5 | **5** | 4 |
     | „Pożywny posiłek” 1 | 5 | **4** | 2 |
     | „Pożywny posiłek” 2 | 5 | **5** | 2 |

     Bez gałęzi przechodzą Pustkowie i legowisko, a z tanimi gałęziami, które mag i tak kupuje, wszystkie pięć. Koszt „na Pustkowiu mag prawie się nie rusza” Mariusz widział w pytaniu. Nie jest to też nowa droga: z czterema wniesionymi jagodami i samym „Otul” mag w tym samym rachunku przesiedzi każdą z pięciu map już dziś (na Pustkowiu robi to program `wastelandWrap`). „Przywołaj” oszczędza mu te cztery miejsca w plecaku.
   - Zysk na czasie: jagoda z kafelka o krok dalej kosztuje dziś około 24 minut (droga w obie strony i zbieranie z szansą 70 %), a przywołana 5 minut.
   - Słaby punkt: cena musi być trafiona, a ocenia się ją w graniu (punkt 9). Przy ogniu, na który drewno postać wniosła, jedzenie przestaje być powodem, żeby wstać.

16. Długa czynność, którą przerywa napaść — wspólny wzór dla „Wielkiej odnowy” i dla zaklinania (zadanie 8):
   - Skutek przychodzi w całości w ostatniej minucie. W trakcie nie ma części skutku ani pamięci o postępie.
   - Cena — energia natury i wszystko, co czynność zużywa — odchodzi razem ze skutkiem, w tej samej minucie. Na początku gra sprawdza tylko, czy postać ją ma.
   - Napaść przerywa czynność: przepada czas, a cena zostaje u postaci (D-71, D-140). Po walce program wybiera od nowa, a czynność zaczyna się od zera.
   - Ciało przez cały czas stygnie i głodnieje. Czterdzieści minut to 24 punkty sytości, a na mapie z mrozem dłużej, niż postać bez ubrania i bez ognia wytrzyma bez marznięcia (33 minuty w Lesie — głębiej, 23 na Pustkowiu). Spokojne miejsce to więc czas po walce i ciepło.
   - Tak działa dziś każda czynność poza walką, więc wzór nie wymaga nowego mechanizmu. Nowe jest to, że czynność jest długa:

     | Mapa | Cisza po walce | Szansa, że napaść przerwie 40 minut po ciszy | To samo dla 10 minut |
     |---|---|---|---|
     | Las — głębiej | 180 min | 33 % | 10 % |
     | Pustkowie — legowisko | 50 min | 55 % | 18 % |
     | Pustkowie — legowisko II | 42 min | 65 % | 23 % |
     | Las — wyręb II | 38 min | 43 % | 13 % |

     Zaczęte zaraz po walce 40 minut mieści się w ciszy na każdej z tych map poza Lasem — wyrębem II, gdzie wystaje o dwie minuty. Napaść jest więc ceną tylko dla programu, który zaczyna późno. Po ucieczce „Podmuchem” cisza trwa połowę i na obu legowiskach i na wyrębie już się nie mieści. „Czujność” pozwala to zapisać w programie: „Napaść możliwa za mniej niż 40 min” nad regułą z czynnością krótką, a pod nią „Wielka odnowa”.
   - **Sam czas nie jest ceną na mapie bez napaści** (Skraj lasu, Las). Obie czynności tego wzoru mają więc własną granicę, która działa także tam: „Wielka odnowa” — połowę zużycia; zaklinanie dostaje swoją, i własne minuty, w zadaniu 8.

17. Kolejność w minucie gry i jeden test, z przeglądu fundamentu:
   - D-71 dostaje kroki, które gra już robi, a wpis pomija: ubranie zwalnia stygnięcie ciała i w tym samym kroku zużywa się o minutę, a łup pokonanego stworzenia wchodzi do plecaka przed sprawdzeniem, czy mapa jest rozwiązana. Obok staje nowy krok tego zadania, minuta ciepłego posiłku (punkt 3). Kolejności dzisiejszych kroków w kodzie to nie zmienia.
   - Test trzyma, że na mapie, która prosi o sztuki przedmiotu w plecaku, łup z ostatniej walki liczy się w tej samej minucie. Dziś takiego testu nie ma, a żadna mapa w danych nie prosi o łup, więc cykl dopisuje go na mapie zmyślonej w teście, jak w `tests/sim/held-items.test.mjs`.
   - Test, że reguła „Obchód” na nieodkrytą rzecz stoi poza repertuarem, już jest (`tests/sim/repertoire.test.mjs`), więc cykl go nie pisze.

18. Miejsce w plikach. Kontrola jakości dopuszcza 800 wierszy kodu w pliku (bez pustych i bez komentarzy; `saved-game.ts` i testy są poza nią) i 200 w funkcji (D-425). Stan na `main` (6f6a61a5), liczony na boku tym samym sposobem, więc co do kilku wierszy: `src/browser/sim/data/skills.ts` 786, `program.ts` 758, `understanding.ts` 747, `run.ts` 649, funkcja `landUse` w `landing.ts` 178.
   - **Gałęzie.** Siedem definicji po 8–9 wierszy przekroczyłoby granicę w `skills.ts`. Stoją więc w nowym pliku, np. `src/browser/sim/data/branches-without-number.ts`, a `BRANCHES` bierze każdą jednym wierszem na jej miejscu w rzędzie, bo kolejność danych jest kolejnością na ekranie Wiedza. Razem z progami i parami „czynność → umiejętność” plik miałby wtedy około 795 wierszy.
   - **Wyniesienie części `skills.ts`.** Po tym zadaniu plik ma co najmniej 40 wolnych wierszy kodu, czyli najwyżej 760, bo zaraz po nim scala się zadanie 8 i dokłada swoje drzewo (doradca dnia, 2026-12-24). To zadanie wynosi więc do osobnego pliku danych, np. `src/browser/sim/data/branches-of-making.ts`, gałęzie trzech drzew wytwarzania: broni, narzędzi i ubrań (`weaponCrafting`, `toolCrafting`, `clothingCrafting`; w `BRANCHES` od `strongBinding` do `strongShield`, około 135 wierszy). `BRANCHES` włącza je jednym wierszem w tym samym miejscu, więc nazwy, treść i kolejność gałęzi zostają, a gra działa tak samo. W `skills.ts` zostaje około 660 wierszy. Same typy i stałe to za mało: około 30 wierszy. Tych gałęzi nie rusza ani reszta tego zadania, ani zadanie 8, które włącza swój plik na końcu obu list; końce list i tabela umiejętności zostają na miejscu.
   - Nowe rodzaje skutku gałęzi („otwiera warunek”, „ciepły posiłek”) dochodzą w `src/browser/sim/data/branch-effects.ts`.
   - **Odmowy i skutki.** `program.ts` i `understanding.ts` mają około 40–50 wolnych wierszy na oba cykle razem. Odmowy i skutki „Rozbierz”, „Wielkiej odnowy” i „Przywołaj” oraz skutek „Rzuć” stoją we własnym module, jak naprawa w `src/browser/sim/mending.ts`, a te pliki i `landUse` tylko go wołają. Wyjątek, żeby moduł i `program.ts` nie zależały od siebie w kółko: odmowa „Rzuć” zostaje w `combatRefusal`, a zasięg „Wyczuj” moduł dostaje jako argument. Zadanie 8 robi tak samo ze swoimi.

19. Rzeczy zrobione na mapie i rzeczy, których nie wolno wnieść (zadanie 14: D-136, D-327, `src/browser/sim/made-here.ts`). Nowe czynności tych reguł nie obchodzą i niczego w nich nie zmieniają:
   - „Rzuć”: rzucona broń zrobiona na tej mapie przestaje się liczyć, jak zużyta, złamana i wyrzucona (D-136 mówi to już dziś). Gra liczy znaki na egzemplarzach w plecaku i w wyposażeniu, więc dzieje się to samo. Rzut bierze egzemplarz, który trafił do plecaka pierwszy, także zrobiony na mapie; tylko „Wyrzuć” zaczyna od niezrobionych.
   - „Rozbierz” i „Przywołaj”: patyki i jedzenie nie są zrobione przez „Wytwórz”, więc nie liczą się jako zrobione na mapie. Liczą się jak zebrane tam, gdzie mapa prosi o sztuki w plecaku.
   - Lista rzeczy, których nie wolno wnieść, dotyczy tylko wejścia na mapę; żadna z trzech czynności niczego nie wnosi.
   - Test: rzut bronią zrobioną na mapie zmniejsza licznik zrobionych, a „Rozbierz” i „Przywołaj” go nie zmieniają.

### Questions to settle

Q1–Q3 rozstrzygnął Mariusz 2026-12-22, a Q4–Q8 doradca dnia w jego imieniu, tego samego dnia; Mariusz żadnej z tych czterech gałęzi nie skreślił. Q13 i Q14 rozstrzygnął doradca dnia 2026-12-22. Q12 rozstrzygnął Mariusz tego samego dnia. Q15 rozstrzygnął doradca dnia w imieniu Mariusza 2026-12-23. Żadne pytanie nie jest otwarte.

- Q1. Co daje gałąź „Rzucania czaru Odnowa”, która nie jest liczbą?
  - Answer: a — „Wielka odnowa”: „Jedna długa czynność, około 40 minut, naprawia naraz broń i tarczę. Ubrania dalej łata rzemieślnik. Napaść ją przerywa i praca przepada, więc program szuka spokojnej chwili: zaraz po walce, przy ogniu.” Koszt: „mag rzadziej potrzebuje nowej broni i tarczy od rzemieślnika”. Słaby punkt pokazany przy wyborze: „mag może wejść na najłatwiejszą mapę, naprawić wszystko i wyjść, więc naprawa musi mieć granicę, np. oddawać tylko część zużycia. Rzeczy zużywają się wolno, więc zysk widać dopiero po kilku wyprawach.” Cofnięcie później średnio trudne, „bo czynność znika z gotowych programów”. (Zdanie sprzed zadania o zapisach: po nim taka reguła zostałaby w programie, oznaczona „nie działa w tej wersji”, i byłaby pomijana.) Szczegóły w punkcie 13 *To do*, granica w Q12.
  - Not chosen:
    - b) „Zwykła Odnowa także dla tarczy i ubrań. Tanie, ale to tylko kolejna reguła naprawy.”
    - c) „Odnowa ciała. Mag leczy rany energią. Wygodne, ale opatrunki tracą u niego sens.”
    - d) „Energia z broni. Odradzam: żeby nie było energii bez końca, cały tłuk da niewiele więcej niż jedna jagoda.”
  - Source: human — Mariusz, 2026-12-22: „chyba a”. Doradca dnia, 2026-12-22: „6 a, ale „chyba”: rób, w opisie prośby o scalenie poproś o ocenę w grze.”
- Q2. Co daje taka gałąź „Walki bronią jednoręczną”?
  - Answer: a — „Rzut zrobioną bronią. Nóż, tłuk albo włócznia leci w stworzenie, rani dużo mocniej i przepada. Gdyby rzut bił trzy razy mocniej, trzy kamienne noże położyłyby niedźwiedzia za 36 zdrowia. Program decyduje, na kogo je wydać. Rzemieślnik robi je sam, mag dostaje je od niego.” Słaby punkt pokazany przy wyborze: „kto ma pełną skrzynkę noży, wygra walkę samym zapasem.” Cofnięcie później średnio trudne; przejście do b łatwe. Szczegóły w punkcie 14 *To do*.
  - Not chosen:
    - b) „Rzut także patykiem. Działa od pierwszej mapy, ale patyki odrastają i zastąpią broń rzemieślnika.”
    - c) „Zamach. Tura przygotowania, potem mocniejszy cios. Głównie dla maga, który umie zatrzymać stworzenie.”
    - d) „Ogłuszenie. Cios zabiera stworzeniu turę. Proste, ale mag ma już taki czar.”
  - Source: human — Mariusz, 2026-12-22: „a”.
- Q3. Co daje taka gałąź „Rzucania czaru Wyczucie”?
  - Answer: a — „Przywołanie jedzenia. Jagoda ze znanego kafelka w pobliżu przylatuje do plecaka za energię. Energia wraca tylko sytemu, więc program przywołuje, zanim mag zgłodnieje. Po patyki dalej chodzi.” Koszt: „wyprawa po jedzenie, ważna część łamigłówki zimnych map, znika. Na Pustkowiu, gdzie są tylko jagody, mag prawie się nie rusza.” Słaby punkt pokazany przy wyborze: „cena czaru musi być trafiona. Za tania daje darmowe jedzenie, za droga sprawi, że nikt jej nie użyje. Ocenisz to w graniu.” Cofnięcie później średnio trudne; przejście do b łatwe. Szczegóły w punkcie 15 *To do*.
  - Not chosen:
    - b) „Przywołanie także patyków i kamieni. Mocniejsze, ale mag może w ogóle nie wstać od ognia.”
    - c) „Znak. Program może wracać do zaznaczonego kafelka. Mały zysk, bo umie już iść do najbliższej rzeczy.”
    - d) „Wyczucie całej mapy. Tanie, ale zabiera odkrywanie.”
  - Source: human — Mariusz, 2026-12-22: „a”.
- Q4. Co daje taka gałąź „Wytwarzania ogniska”?
  - Answer: a — „Rozbierz — ognisko”: „z wygasłego ogniska na kafelku postaci wraca część patyków, a ognisko znika”. Warunek człowieka: „R1: ile patyków wraca, dobierz tak, żeby stawianie i rozbieranie tego samego ogniska nie dawało taniej wprawy, a Pustkowie zostało ścianą bez ognia. Jeśli nie da się obu naraz, przyślij pytanie z liczbami.” Da się: 3 patyki (rachunek w punkcie 2 *To do*). Koszt: ognisko pierwszy raz znika z mapy, zmienia się D-68. Cofnięcie później średnie.
  - Not chosen:
    - b) „Przysyp — ognisko”: ogień przestaje grzać i palić opał, a potem da się go rozgrzebać bez rozpalania. Nowy stan ogniska z własną ikoną, zapisem i drugą czynnością — najdroższa droga.
    - c) Ognisko grzeje też sąsiednie kafelki. Zmienia D-26, a niezmieniony program działa po prostu lepiej, więc brakuje do celu zadania.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-22, „R1 a”. Słowa człowieka przy przyjęciu, 2026-12-22: „„Rozbierz” z 3 patykami, „Kopnij w łapę” z osłabieniem o jedną trzecią i warunek „Napaść możliwa za mniej niż {n} min”: przyjęte, o ile Mariusz nie powie inaczej.” Trzy patyki potwierdza Q11.
- Q5. Co daje taka gałąź „Jedzenia”?
  - Answer: a — „Ciepły posiłek”: „po jedzeniu zjedzonym przy płonącym ognisku ciało przez pewien czas stygnie wolniej, także z dala od ognia”. Koszt: nowy stan, który trzeba zapisać w grze i pokazać, i reguła łączenia z ubraniem i Otuliną. Słaby punkt pokazany przy wyborze: na mapach bez ognia i na ciepłych nic nie daje, a kto i tak je przy ogniu, zyskuje trochę bez zmiany programu. Cofnięcie później średnie.
  - Not chosen:
    - b) Jedzenie w walce: postać oddaje turę i odzyskuje trochę zdrowia. Robi to samo co „Ucisk” opatrunkiem, a jagód jest dużo, więc leczenie tanieje.
    - c) „Uczta”: jedna długa czynność, po której postać najada się do pełna. Nowa czynność, a jedzenie trwa dziś 5 minut, więc zysk jest mały.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-22, „R2 a”. Słowa człowieka przy przyjęciu, 2026-12-22: „„Ciepły posiłek” a. Pustkowie zostaje ścianą, bo ogień i tak trzeba tam rozpalić i znaleźć jagody, a drugą drogę przez nie daje już dziś kaftan. Dokument i opis prośby o scalenie mają powiedzieć wprost, że pomiar tej gałęzi nie widzi, z rachunkiem minut i prośbą o ocenę w grze.”
- Q6. Czy gałęzią „Kopania” jest „Podetnij” z koncepcji i pod jaką nazwą, skoro gra ma już gałąź „Podcięcie”?
  - Answer: a — mechanika z koncepcji („cios bez obrażeń, trwale obniżający cios przeciwnika”) pod nową nazwą. Słowa człowieka: „R3: mechanika tak, nazwa „Okulaw” robocza. Jeśli znajdziesz słowo łagodniejsze i tak samo jasne, zaproponuj je w dokumencie. Łączenie z tarczą i czekającą osłoną rozstrzygnij tak, żeby zwykły cios wilka nie spadał do zera.” Propozycja nazwy, „Kopnij w łapę”, i łączenie stoją w punkcie 4 *To do*. Koszt: słowo inne niż w koncepcji i trzeci rodzaj osłabienia obok czekającego i tarczy.
  - Not chosen:
    - b) Mechanika i nazwa z koncepcji, a dzisiejsze „Podcięcie” dostaje inną nazwę. Zmiana nazwy w danych, testach i czterech decyzjach.
    - c) „Podetnij” obok „Podcięcia”. Bez dodatkowej pracy, ale gracz pomyli dwie rzeczy w jednym drzewie.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-22, „R3 a”. Słowa człowieka przy przyjęciu, 2026-12-22: „„Rozbierz” z 3 patykami, „Kopnij w łapę” z osłabieniem o jedną trzecią i warunek „Napaść możliwa za mniej niż {n} min”: przyjęte, o ile Mariusz nie powie inaczej.”
- Q7. Czy gałęzią „Uniku przed ciosem” jest „Czujność” z koncepcji, czyli warunek programu o nadchodzącej napaści?
  - Answer: a — tak, pierwszy warunek w grze, który trzeba kupić. Słowa człowieka: „R4: warunek kupowany w drzewie to nowa reguła edytora. Program postaci bez gałęzi ma zachowywać się tak jak dziś przy czynności z niekupionej gałęzi, bez drugiego wzoru.” Koszt: reguła, kto widzi taki warunek i z jakim powodem stoi wyszarzony; przyrząd balansu go sam nie kupi. Słabe punkty pokazane przy wyborze: dokument poprzedniej gry dawał „Czujność” myśliwemu, więc myśliwy będzie potrzebował czegoś innego; „Eksploracja” ma już „Czujny krok”, więc nazwy brzmią podobnie. Cofnięcie później średnie.
  - Not chosen:
    - b) „Wymknij się” w drzewie uniku, a „Czujność” czeka na myśliwego. Czynność kończy walkę ucieczką bez czarów, więc mag dostaje drugi raz to, co ma z „Podmuchem”, tylko za darmo.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-22, „R4 a”. Słowa człowieka przy przyjęciu, 2026-12-22: „„Rozbierz” z 3 patykami, „Kopnij w łapę” z osłabieniem o jedną trzecią i warunek „Napaść możliwa za mniej niż {n} min”: przyjęte, o ile Mariusz nie powie inaczej. Warunek jest uczciwy, bo mówi, co gra naprawdę wie.”
- Q8. Ile kosztuje nowa gałąź, od którego poziomu się otwiera i czy drzewa dostają nowe progi?
  - Answer: a — cena 3, od poziomu 4, dwa nowe progi na końcu każdego z siedmiu drzew (liczby w punkcie 6 *To do*); udział 64–70 %. Koszt: 14 nowych progów, dalekich, więc gracz dojdzie do nich późno. Słaby punkt pokazany przy wyborze: poziom 4 przychodzi w różnym tempie — w Uniku i Odnowie po 35 udanych użyciach, w ognisku po 110. Cofnięcie później tanie w kodzie, ale z drugim pełnym pomiarem.
  - Not chosen:
    - b) Cena 3, od poziomu 4, bez nowych progów. Udział spada do 44–50 %; siedem drzew ma inną miarę niż reszta i trzeba zmienić cel zapisany w D-493.
    - c) Cena 1, od poziomu 4, bez nowych progów. Udział 56–62,5 %, a gałąź za 1 punkt kupi każdy, więc przestaje być wyborem.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-22, „R5 a”.
- Q9. Jaki kształt mają drzewa? (Q1 zadania 2, wspólne dla wszystkich drzew planu.)
  - Answer: b — rzędy otwierane poziomem umiejętności: „gałęzie stoją w rzędach, a gałąź wyższego rzędu da się kupić dopiero od podanego poziomu umiejętności; mocne gałęzie, jak dziś „Obchód”, „Zwiad” czy „Czysty płomień”, stoją wysoko”.
  - Not chosen:
    - a) dłuższe i szersze, bez rzędów — koszt najmniejszy, ale nowy wygląd nie ma czego pokazać poza dłuższą listą.
    - c) rzędy otwierane punktami wydanymi w drzewie — cofnięcie stopnia trzeba by zablokować albo cofać łańcuchem, czego wpis o cofaniu nie przewiduje.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-10; a note in the author's private notes, *Questions to settle*, Q1.
- Q10. Ile drzewa kupują punkty ze wszystkich poziomów? (Q2 zadania 2, wspólne dla wszystkich drzew planu.)
  - Answer: mniej niż całe drzewo (reguła D-493); cel — b, około dwóch trzecich drzewa dla postaci, która przeszła ostatni próg.
  - Not chosen:
    - a) około połowy drzewa — wybór waży mocniej, a gracz częściej cofa stopnie.
    - c) bez celu, tylko „mniej niż całe drzewo” — dwie postacie mogą mieć prawie to samo drzewo, a zadania nie mają wspólnej miary.
  - Source: reguła — definicja, wpis rzutowany; cel — human, doradca dnia w imieniu Mariusza, 2026-12-10; a note in the author's private notes, *Questions to settle*, Q2.
- Q11. Czy „Rozbierz” dalej oddaje 3 patyki, skoro samo przedłuża najdłuższy czas na Pustkowiu ze 189 do 205 minut, ponad potrzebne 196?
  - Answer: a — 3 patyki zostają. Słowa człowieka: „Z11-Q11 a, 3 patyki zostają. Dobrze, że poprawiłeś rachunek. Pustkowie bez ubrania otwiera już dziś jeden punkt w „Oszczędnym dorzucaniu”, więc „Rozbierz” za 3 punkty nie łamie niczego nowego. Mój warunek „ściana bez ognia” dalej się trzyma, bo ogień trzeba rozpalić i wnieść drewno. Tabelę wstaw do dokumentu, a w prośbie o scalenie poproś o ocenę pary z kaftanem w grze. Gdyby Mariusz uznał, że jest za łatwo, pierwsze do zmiany jest działanie posiłku, bo to ono daje najwięcej, nie liczba patyków. Zapisz to obok tabeli.” Koszt: „Rozbierz” samo wystarcza na pierwsze Pustkowie, a postać z parą i kaftanem przesiedzi je w miejscu, czego pomiar nie zobaczy. Cofnięcie później tanie.
  - Not chosen:
    - b) Wraca 1 patyk: „Rozbierz” samo 195 minut, para 248. Gałąź za 3 punkty oddaje prawie nic, więc mało kto ją kupi.
    - c) Posiłek trwa 30 minut zamiast 60: para 235 minut. „Rozbierz” samo dalej ma 205, a posiłek słabnie na każdej zimnej mapie.
    - d) Rozebranie ogniska kończy ciepły posiłek: para 237 minut. Reguła, której gracz się nie domyśli, a „Rozbierz” samo dalej ma 205.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-22.
- Q12. Jaką granicę ma „Wielka odnowa”: czy rzecz pod stałą opieką maga ma kiedyś pęknąć?
  - Answer: a — naprawa tylko do połowy: „Tarcza wraca najwyżej do 10 wolnych ciosów. Naprawiana po każdej walce nie pęka. To więcej, niż mówiła paczka: tam mag miał „rzadziej” potrzebować nowej tarczy, a tu prawie nigdy.” Słaby punkt pokazany przy wyborze: „rzemieślnik robi tarczę raz, a potem tylko lepszą.” Cofnięcie później łatwe. Miara: tarcza na 20 ciosów, 6 ciosów w walce z niedźwiedziem; dziś pęka w 4. walce. Wybór jest na razie, więc prośba o scalenie prosi o ocenę w grze (punkt 9 *To do*). Szczegóły w punkcie 13 *To do*.
  - Not chosen:
    - b) „Naprawa do pełna, ale rzecz słabnie. Każda naprawa na stałe zabiera ćwierć wytrzymałości.” Tarcza pęka między 5. a 8. walką. Rzemieślnik zostaje potrzebny, ale czar psuje też tłuk, który zwykła „Odnowa” już dziś naprawia bez straty.
    - c) Odrzucona na teraz; dołożył ją doradca dnia: „broń naprawiana bez straty, jak dziś przez zwykłą „Odnowę”, a tylko tarcza traci po każdej naprawie ćwierć wytrzymałości.” Tarcza pęka w 7. albo 8. walce, gdy czar rusza dopiero rzecz zużytą ponad połowę, a broń nie pęka. Nic w decyzjach gry jej nie wyklucza; koszt to dwie zasady w jednym czarze. Pierwsza do rozważenia, gdy gra pokaże, że tarcza jest za trwała.
  - Source: human — Mariusz, 2026-12-22: „2. na razie chyba bym poszedł w a”. Doradca dnia, 2026-12-22: „Pytanie 4 (tarcza) a, naprawa „Wielką odnową” tylko do połowy; „na razie chyba”, więc w prośbie o scalenie poproś o ocenę w grze, a moją trzecią drogę zapisz jako odrzuconą na teraz.”
- Q13. Jak mocny jest rzut, skoro mnoży też premię wprawnego rzemieślnika?
  - Answer: a — trzy razy obrażenia egzemplarza, z premią. Koszt: „z „Ostrą krawędzią” zwykle wystarczą dwa noże, czyli 4 kamienie i do 20 minut pracy”. Słaby punkt pokazany przy wyborze: „Mariusz zgodził się na trzy noże, a wprawny rzemieślnik wyda dwa.” Rachunek to zawęża: zwykle dwa dopiero z „Ostrą krawędzią”. Gdy w grze okaże się to za łatwe, pierwsza do zmiany jest liczba 3. Cofnięcie później tanie, jedna liczba w danych. Szczegóły w punkcie 14 *To do*.
  - Not chosen:
    - b) Premia liczy się raz: obrażenia egzemplarza i dwa razy liczba jego rodzaju z danych. Trzy noże dają 36 u każdego (początkującemu w 84 % walk), ale zasady gracz sam nie odgadnie, a lepszy nóż prawie nic w rzucie nie zmienia.
    - c) Dwa razy zamiast trzech. Trzy noże początkującego i tłuk to zwykle 60 zdrowia zamiast 36, dużo mniej, niż pokazywał przykład Mariusza.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-22, „R10 a”; słowa człowieka: „R10: w prośbie o ocenę w grze podaj wprost, że wprawnemu rzemieślnikowi wystarczą zwykle dwa noże, a nie trzy.” Rachunek zawęża te słowa: dwa noże wystarczają zwykle (9 walk na 10) dopiero z „Ostrą krawędzią”, a na poziomie 4 bez niej w co czwartej walce; tak mówi prośba (punkt 9 *To do*).
- Q14. Ile energii natury kosztuje „Przywołaj”?
  - Answer: b — 35. Bez gałęzi to samo co 30, a jedzenie bez końca znika. Koszt: z rozwiniętą „Otuliną” dalej da się przesiedzieć wszystkie pięć map Pustkowia. Słaby punkt pokazany przy wyborze: „między 30 a 35 różnicę czuć dopiero z gałęziami, a rachunek zakłada, że jagody zawsze leżą w zasięgu. Prawdziwą cenę pokaże granie.” Cofnięcie później tanie, jedna liczba w danych. Szczegóły w punkcie 15 *To do*.
  - Not chosen:
    - a) 30. Najwygodniej dla gracza, ale z całym „Pożywnym posiłkiem” (4 punkty) jedzenie jest w praktyce darmowe.
    - c) 40. Siedzenie w miejscu wymaga już dobrych gałęzi, ale mag z pełną energią przywoła dwie jagody i czeka; łatwo o czar, którego nikt nie użyje.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-22, „R11 b”; słowa człowieka: „R11: przy 35 słabe punkty mieszczą się w tym, co Mariusz przyjął.”
- Q15. Czy opis walki nazywa rzuconą broń? (Zadanie 7 wprowadza przy zwykłym ciosie „Mag uderza włócznią: wilk 18/24”.)
  - Answer: a — „Mag rzuca kamiennym nożem: niedźwiedź 46/70”. Gracz widzi, którą broń stracił. Słaby punkt: gdy broń wychodzi z plecaka, jej nazwa pada dwa razy z rzędu. Cofnięcie później tanie. Szczegóły w punkcie 14 *To do*.
  - Not chosen:
    - b) „Mag rzuca bronią: niedźwiedź 46/70” — bez pracy, ale przy broni rzuconej z ręki opis nie mówi, co przepadło.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-23, „1 a”; słowa: „Mariusz przyjął dziś „Mag uderza włócznią”, więc rzut ma nazywać broń tak samo. Podwójną nazwę przy broni z plecaka przyjmuję. Weź odmienione nazwy z tego samego miejsca w danych, z którego bierze je zwykły cios; druga lista nie powstaje.”

## Context

- Reguła i lista siedmiu drzew są rozstrzygnięte w planie („Open questions”, ostatni punkt, i wiersz 11); treść wszystkich siedmiu wybrał człowiek (Q1–Q8).
- Wszystkie nazwy, liczby, miejsca w plikach i cytaty decyzji tego dokumentu pochodzą z `main` (6f6a61a5), na którym są już zadania 5, 7 i 14. Pełny pomiar zadania 7 przeszedł na 29 mapach z 29, więc liczby są ostateczne.
- Nowe drzewa zadań 5 i 7 mają już każde gałąź, która nie jest liczbą („Ostrzenie”, „Łatanie”, „Sucha hubka”, „Podsycenie”, „Kruchy lód”), więc siedem drzew zostaje siedmioma.
- Mariusz o „Szronie”, 2026-12-24: „no moim zdaniem to jest spoko kierunek, że na początku coś jest słabsze niż alternatywa, ale po podszkoleniu może dać przewagę”. Prowadzący zapisał: „Dotyczy to też następnych umiejętności (gałęzie, zaklinanie).” Gdy po graniu cykl albo kolejne zadanie zmienia liczby gałęzi, słaby początek sam nie jest usterką.
- Pięć z siedmiu drzew ma też rzemieślnik (definicja, „In scope” 1); drzew „Rzucanie czaru Wyczucie” i „Rzucanie czaru Odnowa” nie ma.
- Dzisiejsze punkty i ceny (`src/browser/sim/data/skills.ts`): ognisko 7 punktów z 11, jedzenie 5 z 7, broń 6 z 9, kopanie 4 z 6, unik 4 z 6, Wyczucie 6 z 9, Odnowa 5 z 8.
- Gałąź-warunek („Czujność”) jest pierwsza w grze. Dziś kupiona gałąź otwiera tylko czynność (D-119, D-120), a warunków archetyp ani gałąź nie filtrują.
- Przyrząd balansu sam kupuje gałąź tylko wtedy, gdy otwiera ona czynność użytą w programie (`balance/character.mjs`, `neededBranches`). Gałąź-warunek i gałąź zmieniającą regułę trzeba nazwać w potrzebach programu wzorcowego.
- Rzut i „Wielka odnowa” biorą egzemplarz z ręki tak jak „Uderz” i „Odnów” (`combatPiece` i `renewRefusal` w `src/browser/sim/program.ts`); „Przywołaj” szuka kafelka jak „Wyczuj” (`src/browser/sim/spells.ts`), ale po odkrytych. Czar, który nic nie znalazł, dziś i tak bierze energię tylko przy „Wyczuj” (D-25); „Przywołaj” bez kafelka w zasięgu w ogóle się nie zaczyna.
- Zadanie 9 zależy od tego zadania: jego mapy mogą pytać o nowe czynności i warunki.
- Wiersz 19 przeniesiony z zadania 5 słowami człowieka „wiersz 19 do zadania 11” (2026-12-10): „Każde drzewo umiejętności postaci ma co najmniej jedną gałąź, która nie jest liczbą — bez linii „teraz → po kupnie” (D-199), taką, po której program pisze się inaczej, a nie tylko lepiej.” Cel: decyzja, zdanie obok wpisu „Do the points of a character skill buy its whole tree?”, dziś D-493. Wyprowadził go agent doprecyzowujący zadanie 5 a człowiek przyjął 2026-12-22 razem z dokumentem; stoi jako wiersz 1 w *Settlements to record*. Bez niego zasada stoi tylko w koncepcji i w pytaniu planu, a drzewo dodane po projekcie mogłoby powstać z samych liczb.
- Dziś żadna reguła nie usuwa ogniska z przebiegu: lista ognisk tylko rośnie (`src/browser/sim/landing.ts`, `landUse`), a rozebranie ją skraca. Miejsca, które porównują ją przed minutą i po niej, tego nie psują: „Ognisko wygasło” porównuje ogniska wokół kroku świata, przed skutkiem czynności, a długość listy czyta tylko odkrycie po „Wytwórz — ognisko” (`src/browser/sim/understanding.ts`).
- Cios stworzenia liczy `creatureAction` w `src/browser/sim/combat.ts`: najpierw czekające osłabienie, potem tarcza. Kop w łapę dochodzi po nich. Skutki, które trwają, przepisuje co turę `startedTurn` w `combat-spells.ts` (dziś ogłuszenie, „Żar” i „Szron”), a składa je za każdym razem od pustego, więc cykl dopisuje tam kopa, inaczej skutek zniknie po jednej turze. Tarcza zużywa się jak dziś, od ciosu, który do niej dotarł.
- Nowe czynności i warunek wchodzą na zamknięte listy kodu, które wymieniają sąsiadów z nazwy: `types.ts`, `program.ts`, `program-check.ts`, `landing.ts`, `run.ts`, `understanding.ts` i `saved-game.ts` w `src/browser/sim/`, `condition-edits.ts`, `combat-line.ts`, `scene-actions.ts`, `scene-gathering.ts`, `rule-sentence.ts` i `scene-picture.ts` w `src/browser/view/`; po stronie testów trzyma je `tests/sim/program-closed-lists.test.mjs`.
- Samouczek (`src/browser/sim/data/hints.ts`) mówi, że ognisko się wytwarza, zapala i zasila. To zostaje prawdą, bo rozbieranie daje dopiero kupiona gałąź; krok o ognisku nie staje przy „Rozbierz” (D-482).
- „Czujność” i „Ciepły posiłek” nie otwierają czynności, więc dla przyrządu balansu są gałęziami biernymi (D-438: „those that open no action”): kupuje je tylko wtedy, gdy nazwie je program wzorcowy.
- Uwagi z przeglądu fundamentu, przyjęte przez Mariusza 2026-12-22, stoją w punktach 12 i 17 *To do*, w *Decisions in play* i w wierszu 18 *Settlements to record*. Dowody: `the author's private notes) Loop/_zadania/foundation_review_2026-12-22.md`, pozycje F-35 i F-42–F-44 oraz uwaga loop2#183-8.

## Questions carried to cycle

Dokument jest porównany z `main` (6f6a61a5), na którym jest już zadanie 7. Pytania o kod wcześniejszych zadań są rozstrzygnięte, a odpowiedzi stoją w *To do*, *Context* i *Decisions in play*.

### Co może się jeszcze ruszyć przed startem

- Zadanie 7 jest w `main` (prośba #248, 6f6a61a5), a cykl rusza prosto z `main`. Gdy wejdzie tam coś po 6f6a61a5, cykl sprawdza tylko pliki i decyzje, które ta zmiana ruszyła.
- Wersja zapisu gry: cykl bierze numer z `main` tuż przed scaleniem i podnosi go o jeden.
- Liczba wierszy z punktu 18 *To do* i liczba słów decyzji, gdy wcześniej scali się któryś z cykli idących obok.
- Gdy różnica zmienia to, co gra ma robić, cykl zgłasza ją przed kodem; samo brzmienie albo miejsce bierze z `main`.

### Równoległy cykl obok zadania 8

Zadania 11 i 8 (a note in the author's private notes) idą równolegle z tego samego commita. Źródło podziału: `.runs/project-refinement/podzial-11-8.md`. Doradca dnia, 2026-12-24: „Kolejność scalania przyjmuję: 11, potem 8, i pełny pomiar 8 po wciągnięciu 11.”

- **Kolejność i konflikty.** Najpierw 11, potem 8. Konflikt godzi cykl scalany drugi: wciąga `main`, łączy listy, decyzje i testy. Gdy 8 będzie gotowe pierwsze, kolejność się odwraca i nic innego się nie zmienia.
- **Pełny pomiar.** Scalany pierwszy robi go na swojej gałęzi, scalany drugi jeden raz, po wciągnięciu `main` z pierwszym.
- **Numery nowych decyzji:** to zadanie D-770 do D-789, zadanie 8 D-790 do D-809.
- **Wspólne zachowanie** pisze i testuje scalany drugi: rzut zaklętą bronią (czy jej moc przy nim działa, mówi dokument zadania 8), „Wielka odnowa” na zaklętym egzemplarzu, zdanie ciepłego ubrania przed zdaniem ciepłego posiłku i kolejność odejmowania od ciosu: czekające osłabienie, płomyk, tarcza, „Kopnij w łapę”.

| Plik | To zadanie | Zadanie 8 |
|---|---|---|
| `src/browser/sim/data/skills.ts` | nowe progi, siedem wierszy w `BRANCHES`, włączenie nowego pliku, wyniesienie gałęzi trzech drzew wytwarzania do osobnego pliku; zostaje co najmniej 40 wolnych wierszy (punkt 18 *To do*) | włączenie swojego drzewa z osobnego pliku na końcu list; istniejących drzew nie przenosi |
| `data/items.ts` | nic | opis kła; dane mocy w osobnym pliku |
| `data/actions.ts`, `data/conditions.ts` | swoje czynności i warunek na miejscach ich grup | cztery „Zaklnij” na końcu grupy „Czary” |
| `combat.ts` | kop w łapę i rzut | moc z broni, z osobnego modułu |
| `program.ts`, `understanding.ts` | wywołanie odmów z własnego modułu, repertuar i odkrycie warunku | wywołanie odmów z własnego modułu, odkrycia |
| `spells.ts`, `landing.ts`, `run.ts`, `body.ts` | „Wielka odnowa”, „Przywołaj”, „Rozbierz”, posiłek | „Zaklnij”, ciepło ubrania |
| `completed-understanding.ts`, `saved-game.ts`, `carried-team.ts` | minuty posiłku; rzeczy odsłaniane drzewem idą z danych | pole zaklęcia w egzemplarzu, dowód z „Odnów” |
| `src/browser/view/combat-line.ts`, `body-row.ts` | zdania kopa i rzutu, zdanie posiłku | swoje zdania |
| `tests/sim/reference-programs.mjs` | nie rusza | dwa nowe programy i kieł w dwóch wyrębach |

Decyzje, które ruszają oba: D-58, D-71, D-120, D-121, D-144, D-147, D-290, D-306, D-379, D-380, D-450, D-495 i D-496. Każde zadanie dopisuje osobne zdanie o swojej rzeczy i nie przepisuje istniejących, a granicy 600 słów pilnuje scalany drugi. Najciaśniej jest w D-144: zostało 13 słów na odesłania obu. Ubranie i łup w D-71 (punkt 17 *To do*) dopisuje to zadanie; zadanie 8 tylko wtedy, gdy scala się pierwsze. D-199 i D-416 nie rusza żadne.

### Trzeci cykl obok: podpowiedzi błędów programu

Równolegle rusza a note in the author's private notes (decyzje D-810 do D-829, bez pełnego pomiaru). D-305, którą zmienia, tego zadania nie dotyczy. Styk godzi cykl scalany później:

- Tamto zadanie każe każdemu rodzajowi czynności mówić w jednym miejscu, czy może dołożyć przedmiot do plecaka. „Rozbierz” (patyki) i „Przywołaj” (jedzenie) — tak; „Rzuć”, „Kopnij w łapę” i „Wielka odnowa” — nie: rzut bierze broń z plecaka do ręki i niczego nie odkłada.
- „Rzuć” i „Kopnij w łapę” są czynnościami walki, więc podpowiedź, że regułę zasłania inna stojąca wyżej, ich nie obejmuje.
- D-306: tamto zadanie zmienia zdanie o kliknięciu wiersza, to listę czynności i celów. Osobne zdania.
- Wersję zapisu podnosi każdy z trzech cykli, od numeru, który jest na `main` tuż przed scaleniem.

## Human actions

none

## Decisions in play

Wpis rzutowany, który zadanie realizuje („(new) — Do the points of a character skill buy its whole tree?”); zapisało go zadanie 2 jako D-493:

- **D-493** — „The points that all the levels of a character skill give buy less than its whole tree: a character specialises in the branches its player picks, so that two characters of one archetype differ by the branches they bought. The aim is that those points buy about two thirds of the tree.”
- Q1 zadania 2: gałęzie stoją w rzędach otwieranych poziomem umiejętności, a „mocne gałęzie, jak dziś „Obchód”, „Zwiad” czy „Czysty płomień”, stoją wysoko”. Q2 zadania 2: cel to „około dwóch trzecich drzewa dla postaci, która przeszła ostatni próg” (a note in the author's private notes, *Questions to settle*, tam też drogi niewybrane).

Obecne decyzje, które zadanie zmienia (brzmienie na `main`, 6f6a61a5):

- **D-68** — „A campfire that burns out stays on its tile, extinguished, and can be lit again.” Dochodzi: aż postać ją rozbierze „Rozbierz — ognisko”.
- **D-318** — „with „Wytwórz — ognisko”, „Zapal — ognisko”, „Skrzesaj — ognisko” and „Zasil” with every fuel to the place of the campfire”. Do miejsc, do których postać idzie, dochodzi „Rozbierz — ognisko” z miejscem ogniska. „Wielkiej odnowy”, „Przywołaj”, „Rzuć” ani „Kopnij w łapę” się nie dopisuje: obejmuje je zdanie ogólne „At every other action, and in a fight, it stays where it stands.” *Verification* dostaje test, że przy „Wielkiej odnowie” i „Przywołaj” postać stoi; walkę ma już dziś.
- **D-479** — „fuel „Wytwarzanie ogniska””. Dochodzi zdanie, że rozebranie ogniska rozwija tę samą umiejętność.
- **D-380** — „one about the state of things stands before one about a lack in the backpack”; wpis mówi już tylko o kolejności powodów. Dochodzi jedno zdanie o kolejności: przy „Rozbierz — ognisko” i „Przywołaj” powód o miejscu — ognisku na kafelku albo miejscu, gdzie leży rzecz — stoi przed „plecak pełny”. Energia natury stoi na końcu już według D-310. Słowa nowych odmów, „ognisko jeszcze płonie”, „zużycie poniżej połowy” i „{rzecz} leży za daleko”, stoją w punktach 2, 13 i 15 *To do*, nie we wpisie.
- **D-58** — „Worn clothing slows the cooling of the body: the insulation of each worn piece […] adds to that of the other worn pieces up to a cap in the body's data”. Dochodzi ciepły posiłek pod tą samą granicą.
- **D-71** — „the character's body cools by the map's ambient temperature and warms by what burns on its tile and by Otulina wherever the character stands, a minute of Otulina with no „Druga skóra” passing in that step” i „a creature defeated in those turns adds a beaten attack and death ends the run before completion is checked”. W pierwszym akapicie dochodzi, że noszone ubranie zwalnia to stygnięcie i w tym samym kroku zużywa się o minutę (D-481) i że ubywa w nim minuta ciepłego posiłku; w drugim — że łup pokonanego stworzenia wchodzi do plecaka przed sprawdzeniem rozwiązania (D-480) i że minuty ciepłego posiłku w walce stoją (punkt 17 *To do*). Dochodzą osobne zdania, bo dzisiejsze cytują testy, a *Verification* wymienia testy wszystkich trzech: minuty posiłku, zużycia ubrania i łupu przed rozwiązaniem. D-480 i D-481 dostają w *Relations* „derives from D-71”; kolejność w minucie stoi tylko w D-71, więc z jej powodu ich zdania się nie zmieniają.
- **D-450** — „the explanation of its value — its threshold, what happens to the character below it and how fast the value changes”. Dochodzi zdanie o ciepłym posiłku.
- **D-150** — „„Kopnij” grows „Kopanie””. Dochodzi „Kopnij w łapę”.
- **D-119** — „an action or item of a bought branch is open only to the character that bought it”. Dochodzi warunek.
- **D-120** — „an action is open to a character when the character skill that its pair of verb and target grows is among the predispositions of the character's archetype and, for an action opened by a branch, the character has bought that branch.” Dochodzi warunek otwierany gałęzią, także na mapie, która wygasza jego umiejętność.
- **D-195** — „together with any action a branch of that tree opens”. Dochodzi warunek.
- **D-289** — „a branch action the character of the map run has not bought, „gałąź niewykupiona””. Dochodzi warunek, oraz „Rzuć” i „Przywołaj” wśród czynności, które bez znanego celu stoją z „nie znasz jeszcze celu”, a „Przywołaj” także wśród tych, których celem nie jest rzecz spoza map („A thing that lies on no map, such as the bandage, is no target of „Idź”, „Zbierz”, „Obchód”, „Tu leży mniej niż” or „Wyczuj””).
- **D-300** — „✓ in `positive` stands beside each condition of the closed list that holds now and ✗ in `text-label` beside each that does not”. Dochodzi: warunek z niekupionej gałęzi ma zawsze ✗.
- **D-310** — „the reason of a rule outside the repertoire is „gałąź niewykupiona”, as of a greyed cell of the rule panel”. Dochodzi, że dotyczy to też warunku; dziś reguła z warunkiem spoza repertuaru ma taki powód tylko dla nieodkrytego.
- **D-376** — zakresy liczb warunków. Dochodzi „Napaść możliwa za mniej niż”: 1–240 minut co 1, na początku 40.
- **D-290** — grupy wyboru. „Ogień” zyskuje „Rozbierz — ognisko”, „Żywność i walka” — „Kopnij w łapę” za „Kopnij”, „Inne” — nowy warunek.
- **D-495** — dwa nowe progi w siedmiu drzewach (punkt 6 *To do*).
- **D-496** — rząd 4 nowych gałęzi.
- **D-379** — tytuł „What are the effects and prices of the branches of the character skills, apart from those that D-497, D-498, D-562 and D-581 give?” wymienia też nowy wpis ze skutkami i cenami nowych gałęzi.
- **D-140** — „An effect that lasts over turns (D-580) sits on the creature and counts the creature's turns from the first one after the cast, and it ends with the encounter at the latest.” Dochodzi skutek bez liczby tur, który trwa do końca walki: „Kopnij w łapę”.
- **D-145** — „The spell „Odnów — {rzecz}”, […] works outside combat on the piece in the main hand and gives back 4 blows of its wear.” Dochodzi odesłanie do wpisu „Wielkiej odnowy”, która naprawia też noże i tarczę. „[…] the piece breaks at the limit of blows of its own, leaving the main hand” — dochodzi rzut, po którym broń opuszcza rękę bez pęknięcia i przepada.
- **D-451** — „„Odnów — {rzecz}” renews the piece the main hand holds, and no club that lies in the backpack or the chest.” Dochodzi „Wielka odnowa”: broń i tarcza w rękach.
- **D-144** — „The character uses „Uderz — {rzecz}”, whose targets are the items the game's data describe as a weapon […]”. Dochodzi odesłanie do wpisu o rzucie; D-144 ma 587 słów z 600, więc sama treść rzutu stoi w nowym wpisie.
- **D-150** — „„Uderz — {rzecz}”, with every target, grows „Walka bronią jednoręczną””. Dochodzi „Rzuć — {broń}”.
- **D-147** — „A blow of „Uderz” names its weapon by the instrumental”. Dochodzi rzut, który nazywa broń tak samo, z tych samych danych przedmiotu: „Mag rzuca kamiennym nożem: …” (Q15).
- **D-25** — „„Wyczuj — {rzecz}” reveals the nearest unrevealed tile within 2 steps of the character”. Bez zmiany treści; dochodzi odesłanie do wpisu „Przywołaj”, który bierze ten sam zasięg.
- **D-121** — „the first gathered berry brings „Zjedz” and the condition „Sytość poniżej””. Dochodzi: przywołana rzecz odsłania to samo co zebrana, także „Wytwórz”, przy którym wpis wylicza dziś „by „Zbierz”, by „Obchód” or as the loot of a beaten creature”.
- **D-141** — „During M+1 through M+5 the needs, automatic health recovery, the return of nature energy and Otulina stand still”. Dochodzą minuty ciepłego posiłku.
- **D-143** — „The first attack of any creature brings „Uderz”, „Kopnij”, „Odskocz”, „Zdrowie poniżej” and „Przeciwnik ma poniżej” into the Understanding”. Do tego, co ona odkrywa, dochodzą „Kopnij w łapę”, „Rzuć” i „Napaść możliwa za mniej niż”.
- **D-481** — „A shield wears one blow at each blow of a creature that reaches it with damage above 0 (D-144).” Dochodzi: „Wielka odnowa” cofa zużycie tarczy, pierwsza czynność, która to robi.
- **D-365** — „When a gathering ends with a piece more in the backpack, the icon of the gathered resource […] flies in an arc from the prop of the resource to the mage”. Dochodzi koniec „Przywołaj”.
- **D-367** — „in which exactly one gathering ended and no action that takes pieces out of the backpack ended”. Dochodzi: „Przywołaj” liczy się jak zbieranie, a „Rozbierz”, które patyki dodaje, wyklucza efekt tak jak czynność, która coś bierze.
- **D-306** — „„Idź”, „Zbierz”, „Obchód” and „Wyczuj” count as seeking theirs on the map […] while „Uderz”, „Napraw”, „Naostrz”, „Załataj”, „Odnów”, „Ucisk” and „Wytwórz” count as neither”. Do pierwszych dochodzi „Przywołaj”, do drugich „Rzuć”.
- **D-363** — „An action whose price its target gives”. Dochodzi „Rzuć”: jedna sztuka celu.
- **D-290** — oprócz „Rozbierz” i kopa dochodzą trzy nowe czynności: grupa „Czary” to „Otul”, „Wyczuj”, „Przywołaj”, „Odnów”, „Wielka odnowa”, a za nimi cztery „Zaklnij” zadania 8, którekolwiek scali się pierwsze; w „Żywności i walce” „Rzuć” stoi za „Uderz”.
- **D-309** — „In a later turn of combat, a rule with „Żar” or „Szron” whose effect still lasts on the creature (D-582) has the reason „trwa walka” too”. Dochodzi „Kopnij w łapę”.

Decyzje, które miało zmienić to zadanie, a zmieniły je już wcześniejsze: **D-199** („a branch whose data give no number gives the price and omits numerical before-and-after values”) i **D-416** („A branch whose data give no number shows its description and its prices with no steps as tiles.”). Cykl ich nie rusza.

Obecne decyzje bez zmiany, na których zadanie stoi:

- **D-494** — „A character buys a rank of a branch only while its level of the branch's character skill reaches the level of the branch's tier, which D-496 gives […]”.
- **D-191** — „[…] each next level needs more practice than the one before.”
- **D-126**, **D-127**, **D-491** — reguła i ramka z warunkiem spoza repertuaru są pomijane w całości: „A program rule of which any part of the condition, or the target of that part, lies outside the character's repertoire is passed over whole, as one whose condition lies outside it.”
- **D-144** — „A shield in the second hand lowers the damage of each blow of a creature by the reduction of its piece, a fixed number, taken after any waiting reduction and never below zero.” Kop w łapę odejmuje się po obu; mówi o tym nowy wpis.
- **D-26** — „A tile holds at most one campfire, which warms only that tile.”
- **D-337** — „{n} is the whole game minutes, rounded down, left until the character starts to be chilled or to starve”. Zdanie obejmuje ciepły posiłek bez zmiany.
- **D-22** — „Every random draw of the simulation comes from generators seeded by the seed saved in the map run's state”. „Czujność” niczego nie losuje.
- **D-480** — „What the backpack cannot hold is lost”. Wzór dla nadmiaru patyków z „Rozbierz”.
- **D-443** — „An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data.” Stoją na tym „Rzuć” i „Przywołaj”. „Rozbierz — ognisko”, „Kopnij w łapę” i „Wielka odnowa” mieszczą się w stałym wyjątku: „An action on the campfire keeps a kind of its own, since the campfire is no item of the data, and so does an action with no target”. Zdania się nie zmieniają; *Verification* dostaje test, że broń i jedzenie z mapy dołożone w teście stają się celami „Rzuć” i „Przywołaj”, jak dziś przy „Ucisku”.
- **D-457** i **D-474** — pusta ręka bierze broń z plecaka w tej samej turze, najpierw egzemplarz, który trafił tam pierwszy. Rzut z tego korzysta.
- **D-177** i **D-140** — „the energy leaves when the spell takes place”; „an attack interrupts the action under way, which is lost”. Na nich stoi wzór długiej czynności (punkt 16 *To do*).
- **D-580** — „such an effect is a mechanism of combat that any combat action may use”. Liczbę tur wpis podaje przy skutkach czarów ofensywnych maga i nie wyklucza skutku innej czynności, który trwa do końca walki; mówi o nim D-140.
- **D-20** — „An attack interrupts the character's action still in progress, and that action is lost”. Na nim także stoi punkt 16 *To do*.
- **D-487** — skąd jest rzecz: „gathered from the tiles of maps by „Zbierz”, made by „Wytwórz” from the pieces of its recipe, left as the loot of a beaten attack by a creature”. „Rozbierz” i „Przywołaj” nie są nowym źródłem, więc karty się nie zmieniają.
- **D-340** — „The start of each action of the character gives an entry of the chronicle”. Nowe czynności dostają tylko ten wpis.
- **D-206** — „A saved game state of an older version, from 24 up, is carried into the game in parts, for every player” (punkt 8 *To do*).
- **D-136** — „a piece used up, broken or thrown away counts no more”. Obejmuje rzut bez zmiany (punkt 19 *To do*).
- **D-425** — granica 800 wierszy kodu w pliku i 200 w funkcji (punkt 18 *To do*).
- **D-531** — „A discovery adds a thing after the last thing of its kind in the Understanding, and nothing else changes the order of the things of a kind there”. Rzeczy dopisane przy przeniesieniu też stają na końcu.
- Niezmiennik **program-closed-lists** — „The simulation refuses a program holding a condition or an action of the character whose kind the data files of `src/browser/sim/data/` do not list.”

## Settlements to record

Candidates: 2 shown, 2 accepted — 2026-12-23

Linia wyżej liczy ostatnie doprecyzowanie: wiersz 18, z przeglądu fundamentu, który Mariusz przyjął 2026-12-22, i wiersz 19, który powtarza wybór człowieka między drogami pokazanymi (Q15). Cały dokument z tym doprecyzowaniem przyjął doradca dnia w imieniu Mariusza, 2026-12-23: „Przyjmuję cały dokument (e75cf3eb3b25), razem z trzema rzeczami, które dodałeś od siebie.” Wcześniejsze pokazało 17 wierszy i wszystkie 17 jest przyjętych. Wiersze 10–12 powtarzają wybór Mariusza między drogami, które mu pokazano (Q1–Q3). Wiersze 1–9 i 13–17 człowiek przyjął razem z dokumentem — doradca dnia w imieniu Mariusza, 2026-12-22: „Z11-PRZYJĘCIE a, zadanie 11 przyjęte w wersji sha256 4eced4864427, z 24 ustaleniami.” Te 24 ustalenia to 14 wierszy tabeli, siedem szczegółów z punktu 10 *To do* i trzy skutki dla starszych zapisów z punktu 8 *To do*. Do wiersza 7 człowiek dodał: „wykonawca może zmienić nowe progi, gdy pomiar nie przejdzie, i mówi o tym w prośbie”. Do wiersza 3: „„Ciepły posiłek” otwierający wszystkie pięć map Pustkowia przyjmuję jako ryzyko do oceny w grze.”

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Każde drzewo umiejętności postaci ma co najmniej jedną gałąź, która nie jest liczbą — bez linii „teraz → po kupnie” (D-199), taką, po której program pisze się inaczej, a nie tylko lepiej. | decision — zdanie obok D-493 | wiersz 19 zadania 5, przeniesiony słowami człowieka „wiersz 19 do zadania 11” (2026-12-10); koncepcja §4 | drzewo dodane po projekcie z samych liczb |
| 2 | „Rozbierz — ognisko”, otwierane gałęzią „Rozbiórka”, zabiera z kafelka postaci ognisko, które się nie pali, i oddaje 3 patyki; ognisko znika. | sentence of D-68 | Q4 (a); punkt 2 *To do* | liczbę patyków, przy której wprawa jest tania albo Pustkowie przestaje być ścianą |
| 3 | Jedzenie skończone przy płonącym ognisku spowalnia postaci z „Ciepłym posiłkiem” stygnięcie o 50 % na 60 minut, pod wspólną granicą z ubraniem; następne odnawia czas i nic nie dodaje. | sentence of D-58 | Q5 (a); punkt 3 *To do* | sumowanie posiłków albo osobną granicę, przy której ciało prawie nie stygnie |
| 4 | „Kopnij w łapę” osłabia do końca walki każdy cios stworzenia o jedną trzecią jego siły z danych, w dół, po czekającym osłabieniu i po tarczy, i sam nigdy nie zbija ciosu do zera; działa raz na walkę. | decision — nowy wpis | Q6 (a, ze słowami człowieka); punkt 4 *To do* | kolejność odejmowania, przy której cios wilka spada do zera, albo składanie się kopów |
| 5 | Gałąź może otwierać warunek programu; u postaci bez tej gałęzi reguła z takim warunkiem zachowuje się i pokazuje jak reguła z czynnością niekupionej gałęzi, a znak przy warunku to ✗. | sentence of D-120 | Q7 (a, ze słowami człowieka); punkt 5 *To do* | drugi wzór: warunek liczony jako niespełniony bez powodu albo widoczny dla każdego |
| 6 | „Napaść możliwa za mniej niż {n} min” mówi, ile zostało do pierwszej minuty, w której mapa może wylosować napaść, nigdy kiedy napaść przyjdzie. | sentence of D-376 | Q7 (a); punkt 5 *To do* | warunek, który zagląda do losu przebiegu |
| 7 | Dwa nowe progi w każdym z siedmiu drzew i rząd 4 ich nowych gałęzi, liczby z punktów 1 i 6 *To do*. | sentence of D-495 i D-496 | Q8 (a) | progi z własnego rachunku |
| 8 | Nowe gałęzie siedmiu drzew kosztują po 3 punkty i dają to, co opisuje tabela punktu 1 *To do*. | decision — nowy wpis na wzór D-498 | Q4–Q8 (a) | skutki i ceny bez miejsca w fundamencie, bo D-379 jest prawie pełny |
| 9 | Ekrany Postać i Wiedza pokazują bez wartości i bez kafelków stopni każdą gałąź, której dane nie dają liczby; decyzje nie wyliczają takich gałęzi. Zapisane już przez zadanie 5; cykl nic tu nie dopisuje. | sentence of D-199 i D-416 | punkt 7 *To do*; granica 600 słów wpisu | dopisywanie nazw, na które D-416 nie ma miejsca |
| 10 | „Wielka odnowa” to jedna długa czynność, która naprawia naraz broń i tarczę, a ubrań nie; napaść ją przerywa i praca przepada. Przyjęte: wybór człowieka. | decision — nowy wpis | Q1 (a, Mariusz) w *Questions to settle*, z *Not chosen* | naprawę także ubrań albo zwykłą „Odnowę” dla większej liczby rzeczy |
| 11 | „Rzuć — {broń}” rzuca zrobioną bronią, nigdy patykiem; broń rani dużo mocniej niż cios i przepada. Przyjęte: wybór człowieka. | decision — nowy wpis | Q2 (a, Mariusz) w *Questions to settle*, z *Not chosen* | rzut patykiem albo broń, którą da się podnieść |
| 12 | „Przywołaj — {jedzenie}” sprowadza do plecaka jedzenie ze znanego kafelka w pobliżu za energię natury; patyków ani kamieni nie. Przyjęte: wybór człowieka. | decision — nowy wpis | Q3 (a, Mariusz) w *Questions to settle*, z *Not chosen* | przywoływanie każdej rzeczy albo z całej mapy |
| 13 | „Wielka odnowa” trwa 40 minut, kosztuje 30 energii natury i zostawia rzeczy zużytą połowę ciosów jej egzemplarza; rzeczy zużytej w połowie albo mniej nie rusza; naprawia tylko to, co w rękach, bez patyka. | decision — wpis z wiersza 10 | Q12 (a); punkt 13 *To do* | naprawę do pełna, którą na najłatwiejszej mapie powtarza się bez kosztu |
| 14 | Rzut zadaje trzy razy obrażenia egzemplarza, bez „Mocniejszego ciosu” i „Parowania”; leci broń z ręki, a do pustej ręki przechodzi z plecaka w tej samej turze. | decision — wpis z wiersza 11 | Q2 (a), Q13 (a); punkt 14 *To do* | mnożenie także premii z gałęzi albo osłabienie następnego ciosu po rzucie |
| 15 | „Przywołaj” kosztuje 35 energii natury, trwa 5 minut, bierze jedną sztukę z zasięgu „Wyczuj” i zawsze trafia; cena stoi wyraźnie powyżej energii, którą oddaje jedna jagoda, także z całym „Pożywnym posiłkiem”. | decision — wpis z wiersza 12 | Q3 (a), Q14 (b); punkt 15 *To do* | cenę, przy której jedzenie jest darmowe |
| 16 | „Wielka odnowa” i zaklinanie mają każda własną granicę, która działa także na mapie bez napaści; sam czas ani przerwanie napaścią nią nie są. | decision — zdanie wpisu z wiersza 10 | słowa doradcy dnia, 2026-12-22: „na najłatwiejszej mapie nikt nie napada, więc sam czas tam nie wystarczy”; punkt 16 *To do* | sam czas jako jedyną cenę zaklinania albo naprawy |
| 17 | „Rozbierz — ognisko” rozwija „Wytwarzanie ogniska”, „Kopnij w łapę” „Kopanie”, „Rzuć” „Walkę bronią jednoręczną”, „Wielka odnowa” „Rzucanie czaru Odnowa”, a „Przywołaj” „Rzucanie czaru Wyczucie”, nie „Zbieranie małych przedmiotów”. | sentence of D-479 i D-150, a dla czarów zdania wpisów z wierszy 10 i 12 | punkty 2, 4 i 13–15 *To do* | wprawę zbierania za przywołaną jagodę |
| 18 | Kolejność w minucie gry obejmuje ubranie, które zwalnia stygnięcie i zużywa się w kroku ciała, i łup, który wchodzi do plecaka przed sprawdzeniem rozwiązania mapy. | sentence of D-71 | F-35 z przeglądu fundamentu, przyjęte przez Mariusza 2026-12-22; nie wybrano: zostawić — wpis, który ma być jedynym miejscem kolejności, jest niepełny; punkt 17 *To do* | dopisałby do D-71 sam ciepły posiłek, a zmiana kolejności według wpisu zepsułaby po cichu mapy, które liczą łup |
| 19 | Opis walki nazywa rzuconą broń w narzędniku, z tego samego miejsca w danych co zwykły cios. | sentence of D-147 | Q15 (a), z *Not chosen* | „Mag rzuca bronią” obok „Mag uderza włócznią” albo drugą listę odmienionych nazw |

## Out of scope

- Nowe gałęzie w drzewach innych niż siedem nazwanych.
- Wyważenie dzisiejszych gałęzi-liczb.
- Mapy, które pytają o nowe gałęzie — zadania 9 i 10.
- „Przysyp”, „Uczta”, jedzenie w walce i „Wymknij się” — drogi niewybrane (Q4, Q5, Q7).
- „Odnów” dla tarczy i ubrań, leczenie energią, energia z broni, rzut patykiem, zamach, ogłuszenie ciosem, przywoływanie patyków i kamieni, znak na kafelku i wyczucie całej mapy — drogi niewybrane (Q1–Q3).
- Zaklinanie — zadanie 8; stąd bierze tylko wzór długiej czynności (punkt 16 *To do*).
- Program wzorcowy, który używa nowych gałęzi.

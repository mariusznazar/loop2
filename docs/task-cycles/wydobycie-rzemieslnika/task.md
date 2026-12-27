---
title: Wydobycie rzemieślnika — ruda odłupywana kilofem, własne drzewo, pierwsza rzecz z rudy i mapy, które o rudę proszą
status: draft
created: 2026-12-26
updated: 2026-12-26
tags: [zadanie]
related: ["the project's note", "the project plan's note", "the project definition's note", "the note of the mage's extraction task"]
---

# Wydobycie rzemieślnika — ruda odłupywana kilofem, własne drzewo, pierwsza rzecz z rudy i mapy, które o rudę proszą

Status: ready for cycle
Project relation: plan item: plan_projektu_3_loop2.md — wydobycie-rzemieslnika
Defect introduced by: none

## Description

Rzemieślnik dostaje nową umiejętność „Wydobycie”: kilofem odłupuje rudę ze skały, ostrzy go i robi z rudy pierwszą rzecz, osełkę. Na wszystkie pytania są odpowiedzi; część dał doradca dnia za Mariusza, a czego Mariusz jeszcze nie potwierdził, mówi początek *Questions to settle*. Każda liczba nowej rzeczy, gałęzi i mapy jest **wartością startową**: ustala ją cykl, czyli praca nad kodem tego zadania aż do prośby o scalenie.

Nazwy, które wracają w całym dokumencie:

- **Żleb** — „Zbocze — żleb”, nowa mapa tego zadania. Kamienia do ostrzenia tam nie ma, trzeba go przynieść.
- **Odkrywka** — „Zbocze — odkrywka”, druga mapa z rudą, na której kamień leży na miejscu. **Robi ją osobne zadanie 15** (odkrywka-rzemieslnika); tutaj służy tylko do próby cen (To do 12).
- **Szczebel** — trudniejsza odmiana mapy, w nazwie z rzymską liczbą: żleb II, odkrywka II.
- **Osełka** — rzecz z rudy, która ostrzy zamiast kamienia.
- **Przyrząd balansu** — polecenie `npm run balance`, które rozgrywa mapy bez ekranu i liczy, ile przejść się udaje. Jego tryb `progression` mierzy każdą mapę postacią zbudowaną z tego, co dały mapy przed nią. Gra przy tym **programami wzorcowymi**, czyli programami napisanymi do pomiaru map.
- **Numery** D-… to decyzje w `foundations/decisions.md`. Q1–Q11 to pytania z *Questions to settle*, a K1–K9 to wiersze tabeli w *Settlements to record*.
- **R** to katalog rozmów o zadaniach: `.runs/project-refinement/`.

### Need

- Cel zadania w planie (wiersz 12): „Rzemieślnik nową umiejętnością, z własnym głębokim drzewem na ekranie Postać, odłupuje ze skały nowy materiał, którego mag nie zdobędzie, narzędziem, które się przy tym tępi, a program decyduje, kiedy je naostrzyć, i robi z tego materiału, bez pieca, jedną prostą nową rzecz, przydatną od razu; w katalogu map stoją mapy, które proszą o ten materiał i liczą tylko to, co postać wydobyła na nich w tym przejściu, a każda przed wejściem do gry przechodzi sprawdzenie przyrządem balansu, który mierzy ją rzemieślnikiem.”
- Dziś każdy materiał z ziemi zbiera się gołą ręką i zbierze go każda postać (`src/browser/sim/gathering.ts`, 51590dde). Rzemieślnik ma osiem map zamówień, na których robi rzeczy, ale żadnej, na której zdobywa coś, czego mag nie umie zdobyć.
- Toporek zużywa się tak wolno, że ostrzenie prawie nigdy nie jest potrzebne. Gracz może kupić gałąź „Ostrzenie”, ale żadna mapa o nią nie pyta.
- Ruda jest też materiałem dla pieca z zadania 13, które czeka na to zadanie.

### To do

1. **Materiał „ruda”.** Leży na kafelkach map jak inne zasoby, nie odrasta i ma w danych znak, że bierze się go tylko odłupywaniem. „Zbierz” i „Obchód” jej nie biorą. „Idź — ruda” i warunek „Na tym kafelku poniżej” działają z nią jak z każdym zasobem. Czas, szansa i zużycie narzędzia stoją przy materiale, żeby zadanie 13 albo późniejsza twardsza skała mogły mieć własne.
2. **Czynność „Odłup — ruda”** w grupie „Zbieranie”.
   - Start: 15 minut, trafia w 70 na 100 prób, trafiona daje 1 rudę, a każda próba, także chybiona, zabiera kilofowi 10 użyć. „Wprawne oko” i inne gałęzie zbierania na nią nie działają.
   - Próba, na którą kilofowi zostało mniej niż 10 użyć, odbywa się normalnie, a kilof po niej pęka.
   - Bez kilofa w ręce program pomija regułę i mówi dlaczego, słowami jak przy naprawie broni („w ręku: nic”, „w ręku: tłuk”). Czynność nie bierze kilofa z plecaka sama; robi to reguła „Załóż — kilof”.
   - Czynność rozwija nową umiejętność „Wydobycie”, którą ma tylko rzemieślnik. Trafiona próba daje 1 wprawy i „Rozłup” też 1, bez względu na liczbę rud, a chybiona nic (D-193). Uwaga dla cyklu: wspólna ścieżka kończenia czynności w `src/browser/sim/run.ts` daje wprawę zawsze, gdy zmienił się stan, a chybiona próba zmienia go, bo zużywa kilof. Mag wejdzie na mapę z rudą, ale rudy nie odłupie.
3. **Narzędzie „kilof”.** Trzymany sztuka po sztuce, **noszony w ręce głównej**, tam gdzie broń.
   - Skutek: na mapę wchodzi jeden kilof, bo ręka jest jedna. Z kilofem w ręce postać nie bije tłukiem ani patykiem, zostają jej kopniak i unik. Kto chce bić, trzyma broń w plecaku i ma w programie „Załóż”, co w walce kosztuje turę, a potem „Załóż — kilof”.
   - Start: 2 kamienie, 1 patyk, 1 sznur, **40 minut pracy**; 30 użyć. Czas pracy jest tym, co trzyma ostrzenie nad robieniem nowych kilofów na odkrywce: przy 20 minutach oba sposoby dawały tam w próbie prawie to samo (*Context*). Dlatego cenę kilofa sprawdza się także na roboczej odkrywce (To do 12).
   - Losowanie i premia za poziom wytwórcy jak przy toporku, więc kilof od wytwórcy na pierwszym poziomie ma 27–33 użyć (3 albo 4 próby), od czwartego poziomu 33–39 (4 próby), a z pełną gałęzią „Wytrzymałe narzędzia” 48–54 (5 albo 6 prób). Robienie go rozwija „Wytwarzanie narzędzi”, a gałęzie tego drzewa działają na niego tak jak na toporek, poza „Ostrzejszymi narzędziami”, bo kilof niczego nie skraca.
   - „Naostrz — kilof” otwiera ta sama gałąź „Ostrzenie” i ostrzy kilof w ręce. Jedno ostrzenie oddaje mu 20 użyć, czyli 2 próby, i jak dziś dopiero wtedy, gdy kilof tyle stracił. Opis gałęzi i czynności, które dziś mówią tylko o toporku w kieszeni i o kamieniu, mówią o obu narzędziach i o osełce. Gdy „Naostrz — kilof” nie może się wykonać, program podaje pierwszy powód z tej kolejności: „w ręku: nic” albo „w ręku: tłuk”, „za małe zużycie: {n} z 20 użyć”, „brakuje 1 × kamień” (D-380); osełki ten napis nie wymienia.
4. **Umiejętność „Wydobycie”** z drzewem na ekranie Postać, głębokim jak drzewo „Wytwarzanie narzędzi”: progi startowe 4, 10, 20, 32, 50, 72, 100, 132, 170. Daje to 9 punktów, a całe drzewo kosztuje 14.

   | Gałąź | Co daje | Stopnie i ceny na start | Od poziomu |
   |---|---|---|---|
   | „Pewny cios” | szansa trafienia +5 na 100 za stopień | 1, 1, 2 | 1 |
   | „Szybki cios” | odłupywanie krótsze o 2 minuty za stopień | 1, 1 | 1 |
   | „Lekka ręka” | próba zabiera kilofowi 2 użycia mniej za stopień | 1, 2 | 3 |
   | „Rozłupanie” | nowa czynność „Rozłup — ruda”: na pewno daje 2 rudy, ale kilof przy tym pęka; wymaga kilofa, któremu zostało co najmniej 20 użyć | 2 | 4 |
   | „Bogata żyła” | trafiona próba odłupywania daje 1 rudę więcej | 3 | 6 |

   - „Rozłupanie” jest gałęzią, która nie jest liczbą (D-770). Program dostaje nowy wybór: ostrzyć do końca albo ostatnie dwie rudy wziąć za cenę kilofa. Próg 20 użyć (dwie próby) sprawia, że rozłupanie kosztuje też pod koniec kilofa, a nie zastępuje ostrzenia. Przy kilofie za słabym program pomija regułę i mówi dlaczego. Nie powtarza żadnej gałęzi z zadania 11.
   - **Szczegóły „Rozłup — ruda”, wartości startowe.** Trwa tyle co „Odłup”, 15 minut, a „Szybki cios” skraca obie czynności. „Bogata żyła” i „Pewny cios” na nią nie działają: daje zawsze 2 rudy. Gdy na kafelku leży tylko 1 ruda albo plecak ma mniej niż 2 wolne miejsca, program pomija regułę i mówi dlaczego, więc kilof nigdy nie pęka za mniej niż 2 rudy. Powód pada pierwszy z tej kolejności: ręka („w ręku: nic”), kilof („za mało użyć: 10 z 20”), ruda („tu nie leży ruda”, a przy jednej „za mało rudy”), plecak („plecak pełny”, a przy jednym wolnym miejscu „za mało miejsca w plecaku: 1 z 2”).
   - „Bogata żyła” przy „Odłup” reguły nie blokuje: gdy na kafelku została 1 ruda albo w plecaku jest 1 wolne miejsce, trafiona próba daje 1, tak jak „Pełna garść” przy zbieraniu (D-197).
   - Zapowiedź następnego stopnia na ekranie Postać (D-199) pisze wartości końcowe w jednostkach, których gra już używa: „teraz 70 % → po kupnie 75 %”, a dalej 15 min → 13 min, 10 użyć → 8 użyć, 1 szt. → 2 szt. „Rozłupanie” pokazuje samą cenę.
   - Bez gałęzi odłupywanie jest wolne i kilof szybko się tępi, a rozwinięte drzewo daje przewagę. Taki kierunek Mariusz pochwalił przy „Szronie”.
   - **Dla kogo ostrzenie ma znaczyć.** Dla rzemieślnika bez gałęzi „Wydobycia” i dla każdego, kto kupił jedną z nich, w całości. Kto ma naraz „Bogatą żyłę” i pełne „Wytrzymałe narzędzia”, na żlebie dalej dużo na ostrzeniu zyskuje, a na odkrywce mniej (w próbie 41 wobec 35). Kto złoży kilka mocnych gałęzi naraz, może obejść się bez ostrzenia: to nagroda za rozwinięcie, nie błąd.
5. **Rzecz z rudy bez pieca: „osełka”.** Zastępuje kamień przy ostrzeniu i starcza na kilka razy.
   - Start: 2 rudy, 20 minut pracy, **4 ostrzenia**; liczba może się ruszyć razem ze strojeniem żlebu i po próbie cen (To do 12). Tyle znaczy na start „wiele razy” z odpowiedzi Mariusza o pierwszej rzeczy z rudy (Q1). W próbie przy 5 ostrzeniach osełka zrobiona na odkrywce dorównuje chodzeniu po kamień, a przy 8 z nim wygrywa. Jedno ostrzenie osełką oddaje narzędziu tyle samo co jedno ostrzenie kamieniem i trwa tyle samo. Po ostatnim osełka się rozpada.
   - Leży w plecaku, trzymana sztuka po sztuce, i pamięta, ile razy już ostrzyła. „Naostrz” bierze ją z plecaka, jak „Skrzesaj” bierze krzesiwo; nie zajmuje ręki ani kieszeni. Ile jej zostało, gracz czyta jak przy krzesiwie, w skrzynce w Siedzibie: „Osełka — {n}/{limit} użyć”; plecak w trakcie przejścia pokazuje tylko liczbę osełek (D-467).
   - **„Naostrz” najpierw zużywa kamień, a po osełkę sięga dopiero, gdy kamienia nie ma.** Przy odwrotnej kolejności kamienie zostają w plecaku i zabierają miejsce rudzie. Osobnej czynności na osełkę nie ma; program widzi ją warunkiem „Zapas poniżej — osełka”.
   - **Liczba ostrzeń jest stała:** nie losuje jej gra, nie podnosi jej poziom wytwórcy ani gałęzie „Wytrzymałe narzędzia” i „Ostrzejsze narzędzia”. Dziś „Wytrzymałe narzędzia” dodają po 5 użyć za stopień każdemu narzędziu tego drzewa, więc bez tego zdania osełka z pełną gałęzią starczałaby na 19 ostrzeń zamiast 4.
   - Robi ją rzemieślnik i rozwija to „Wytwarzanie narzędzi”; „Sprawne ręce” skracają pracę jak przy innych narzędziach.
   - **Kto ma z niej pożytek.** Tylko rzemieślnik z kupioną gałęzią „Ostrzenie” (3 punkty), bo tylko on ma czynność „Naostrz”. Mag nie dostaje z osełki nic wprost: nie zrobi jej i nie umie ostrzyć. Pośrednio rzemieślnik może naostrzyć toporek, którego używał mag, gdy ten wróci do wspólnej skrzynki, ale toporek rzadko tego wymaga. Pierwszą rzecz z rudy dla maga da dopiero piec z zadania 13.
6. **Warunek mapy: sztuki wydobyte na niej w tym przejściu.** Działa jak dzisiejszy licznik zrobionych sztuk (`src/browser/sim/made-here.ts`): liczy rudę, którą postać ma na koniec, a zmiana albo przełączenie programu zeruje licznik. Ruda zużyta na osełkę więc się nie liczy. Ruda jest liczona w sztukach, więc obowiązuje ją dzisiejsza zasada: gdy ubywa jej z plecaka, najpierw znika ta, która się nie liczy (D-484). Pasek wymagania, „Cel” na stronie mapy i ostrzeżenie przy wysyłaniu pokazują ją tak jak zamówienie, ale własnymi słowami, bo rudy się nie robi: pasek „Wydobyte tutaj: ruda {n}/{m}”, w „Celu” „Wydobyte tutaj: ruda”, a ostrzeżenie „Mag nie wydobywa rudy, więc tej mapy nie rozwiąże.”. Ostrzeżenie wynika z tego, co postać umie, nie z nazwy archetypu (D-327). Warunek nazywa rudę, nigdy kilof, czynność ani rzemieślnika, więc magiczne wydobycie maga może dojść później bez zmiany tej zasady.
7. **Dwie mapy: „Zbocze — żleb” i jej trudniejszy szczebel „Zbocze — żleb II”.** Żleb otwiera Zbocze, a żleb II otwiera żleb. Obie proszą też o passę 240 minut i są mierzone rzemieślnikiem.

   | Mapa | O czym jest | Start | Czego postać nie wniesie w plecaku |
   |---|---|---|---|
   | „Zbocze — żleb” | Kamienia tu nie ma. Gracz planuje w domu, ile miejsc w plecaku oddać kamieniom do ostrzenia, a ile jedzeniu i opałowi. | 7 °C, 8 rud | ruda, kilof |
   | „Zbocze — żleb II” | To samo, a ruda prosi o ostrzenie także od kogoś z „Bogatą żyłą”. | 7 °C, 9 rud | jak żleb |

   - **Gotową osełkę wolno wnieść na żleb i żleb II** (Q9 c; na odkrywkę nie, tego pilnuje zadanie 15). Zrobić osełkę z rudy odłupanej w tym przejściu też wolno.
   - Pierwsza osełka w skrzynce pojawia się dopiero po rozwiązaniu którejś mapy z rudą, bo śmierć, „Zakończ” i „Restart” zabierają wszystko z plecaka (D-183, D-190). Żleb pyta więc o zapas kamieni do tego czasu. Przyjęty koszt: gdy wejdzie odkrywka, którą też otwiera Zbocze, kto zacznie od niej, może przyjść na żleb już z osełką.
   - Szczebel bierze listę zakazów od swojej mapy i nie może mieć innej (D-464).
   - Kilof w ręce wchodzi, bo lista nie dotyczy tego, co postać ma na sobie (D-187); kilof na liście znaczy: żadnego zapasu w plecaku.
   - Kamień i sznur wolno wnieść, więc nowy kilof można zrobić na miejscu. To słabsza droga niż ostrzenie, ale dzięki niej mapa nie jest zamknięta dla kogoś bez gałęzi „Ostrzenie”.
   - Przyjęty koszt: na żlebie pętla zarabiania, czyli powtarzanie mapy przez postać bez gracza, słabnie, bo następne przejście zaczyna się ze zużytym kilofem, a kamieni żleb nie oddaje. W próbie następne przejścia wypadały najlepiej, gdy postać miała nosidło ze skóry i siedem kamieni (36*, potem średnio 32*; gwiazdkę objaśnia *Context*) albo wnosiła dwie osełki (44, potem średnio 32), ale nowe osełki zjadają wtedy mniej więcej całą przyniesioną rudę (*Context*).
   - Wspólne dane na start: siatka 5 × 5, wejście losowe, krok 8 minut; ruda na 0,5 kafelków po 15 sztuk; patyk 0,5 (8, odrasta co 40 minut); jagoda 0,4 (6, co 50); wilk 0,004 na minutę z przerwą 240 minut.
   - W danych stoją po ostatniej mapie zamówień: żleb, potem żleb II (D-466). Krajobraz obu opisuje *Pictures*.
   - Teksty na start; liczby idą za strojeniem:

     | Mapa | Zdanie warunku | Krótkie zdanie | Tekst po rozwiązaniu |
     |---|---|---|---|
     | „Zbocze — żleb” | „240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 8 rud wydobytych na tej mapie, które postać ma w chwili rozwiązania” | „Cztery godziny bez jednej zmiany programu i osiem rud odłupanych ze skały, na której nie ma czym ostrzyć.” | „Zbocze — żleb rozwiązane” |
     | „Zbocze — żleb II” | to samo z liczbą 9 | „Cztery godziny bez jednej zmiany programu i dziewięć rud odłupanych ze skały, na której nie ma czym ostrzyć.” | „Zbocze — żleb II rozwiązane” |

8. **Przyrząd balansu.** Mierzy te mapy rzemieślnikiem i umie robić kilof i osełkę z zapasu.
    - **Programy wzorcowe.** Każda z dwóch map dostaje program, który ostrzy, gdy tylko może, a przy pustej ręce robi na miejscu nowy kilof i go zakłada („Puste — Ręka główna”). Bez tej drugiej reguły pęknięty kilof kończy zarabianie w pętli, bo następne przejście zaczyna się z tym, co zostało w ręce (D-460), a zapasu w plecaku mapa nie wpuszcza. Program żlebu ostrzy kamieniami, bo żadna mapa przed nim nie daje rudy na osełkę. Program żlebu II bierze osełkę, a rudę na nią przyrząd bierze ze żlebu. Sprawdzenia, czy żleb II jest trudniejszy od żlebu (D-448), osełka nie psuje: przyrząd gra je z zapasem sprzed żlebu, w którym rudy jeszcze nie ma. Żaden z dwóch programów nie wymienia gałęzi „Wydobycia”, więc mapy stroi się dla kogoś, kto ich nie ma.
    - **Rzeczy z rudy w pomiarze map maga.** Ruda i rzeczy z niej liczą się w zapasie na każdej mapie mierzonej magiem oprócz map, których dane mówią, że się nie liczą (D-438, tekst w *Decisions in play*). Do czasu pieca z zadania 13 niczego to nie zmienia, bo żadna rzecz z rudy nie służy magowi.
    - **Znak „rzeczy z rudy się tu nie liczą”** stoi w danych czterech map: Las — wataha, Las — matecznik, Las — jar i Martwa strefa. Czyta go przyrząd balansu, a gra go nie używa. Szczeble tych map biorą go z mapy, która je otwiera, tak jak dziś biorą `measuredBy` (`composeRung` w `src/browser/sim/data/maps.ts`), a wiersz szczebla nie może go podać. Test, że mają go te mapy, ich szczeble i żadna inna, czyta mapy złożone, a nie wiersze danych.
    - **Okrężna droga też jest zamknięta.** Nowa mapa maga, która stanie w danych przed mapą ze znakiem, jest dla niej zwykłym źródłem zapasu, a jej program może używać rzeczy z rudy albo je wynosić, także gdy sam bierze zapas z mapy z rudą. Przyrząd nie wpuszcza tych rzeczy do zapasu mapy ze znakiem również tędy.
    - Mapy mierzy się bez zaklętych rzeczy, a że zadanie 8 jest już scalone, **opis prośby mówi o tym i prosi Mariusza o ocenę map w grze** (plan, *Change log*, PLAN-3).
9. **Zapis gry** dostaje nową wersję, bo dochodzi umiejętność, przedmioty i licznik. Postacie i programy graczy przechodzą do niej (`guidelines/coding-saved-game.md`).
10. **Rysunki** według *Pictures*.
11. **Kolejność strojenia i co może wypaść.** Najpierw żleb, potem próba cen (To do 12), na końcu żleb II. Gdy strojenie się przeciąga, żleb II wypada bez pytania. Umiejętność, kilof, osełka i żleb zostają zawsze; gdy żlebu nie da się ustawić, cykl staje z pytaniem do człowieka.
    - **Gdy żleb II wypadnie,** cel z planu, który mówi o „mapach”, spełnia żleb razem z odkrywką z zadania 15, a opis prośby mówi, że szczebla brakuje i dlaczego.
    - **„Nie da się ustawić”** znaczy: żadne z wypróbowanych ustawień liczb nie spełnia naraz D-438 (mapę da się rozwiązać), D-448 (jest trudniejsza od otwierającej) i *Acceptance criteria*. Pytanie do człowieka pokazuje wypróbowane ustawienia z wynikami.
    - **Zakres, w który celuje strojenie, na start: od 14 do 50 rozwiązanych przejść na 100** dla najlepszego programu mapy w pomiarze `progression`. Tyle mają dziś mapy zamówień: od 13,8 („Zbocze — rumowisko II”) do 49,8 („Las — polana II”), według `.runs/pomiary/full/progression-238c6ce5.txt`. Wynik poza zakresem sam nie zatrzymuje cyklu; opis prośby go podaje. Postać z przymiarki jest silniejsza od tej, którą buduje `progression` (na Zboczu 41 wobec 22), więc wyniki mogą wyjść niższe niż w *Context*.
12. **Próba cen na roboczej odkrywce.** Cena kilofa i liczba ostrzeń osełki działają na obu mapach z rudą, a po scaleniu ich zmiana kosztuje nowe strojenie żlebu. Dlatego cykl sprawdza je od razu na odkrywce dodanej tylko w pamięci przyrządu balansu; do gry ta mapa tu nie wchodzi, robi ją zadanie 15.
    - **Robocza odkrywka:** 7 °C, 7 rud, te same dane co żleb i do tego kamień na 0,5 kafelków po 15 sztuk; nie wpuszcza w plecaku rudy, kilofa, osełki ani kamienia. Program sam chodzi po kamień, w przymiarce najlepiej po dwa naraz. Do programów wzorcowych nie wchodzi, bo przyrząd odmawia programowi napisanemu dla mapy, której nie ma w danych. Program, dane roboczej mapy i tabela wyników stoją w opisie prośby, skąd bierze je zadanie 15.
    - **Kim:** rzemieślnikiem z wprawą i ubraniem, które dają mapy stojące przed roboczą odkrywką, z kupionym „Ostrzeniem”, a w porównaniu z „Rozłupaniem” także z tą gałęzią, dołożoną przez skrypt cyklu. Polecenie `progression` nie przyjmuje mapy dodanej w pamięci (nie ma flagi `--overlay`), więc postać buduje skrypt cyklu funkcjami przyrządu. Postać zbudowana dla Zbocza się nie nadaje: żadnej mapy przed Zboczem nie mierzy dziś rzemieślnik, więc nie ma ona wprawy, a bez niej „Ostrzenia” za 3 punkty nie kupi. Mapa dodana w pamięci stoi za wszystkimi mapami gry, więc jej postać może mieć trochę inny zapas niż ta, którą dostanie odkrywka w zadaniu 15.
    - **Próba jest zaliczona, gdy naraz:** (a) ostrzenie wygrywa z brakiem ostrzenia i z robieniem nowych kilofów przy równych miejscach w plecaku, dla postaci bez gałęzi „Wydobycia” i dla postaci z „Rozłupaniem” po obu stronach porównania; (b) osełka zrobiona na miejscu nie wygrywa z chodzeniem po kamień. „Wygrywa” znaczy to samo co w *Acceptance criteria*.
    - **Gdy nie jest zaliczona,** cykl zmienia czas albo cenę kilofa, a gdy to nie wystarcza, liczbę ostrzeń osełki, stroi żleb jeszcze raz i powtarza próbę. Gdy żadna para liczb nie pasuje do obu map, rozstrzyga żleb: opis prośby mówi o tym i pokazuje tabelę wyników, a sprawę przejmuje zadanie 15. Cykl nie czeka przy tym na człowieka.

### Pictures

Obrazki rzeczy wybiera wyłącznie Mariusz. Cykl na wybór nie czeka (D-415, *Questions to settle*, Q6): wkłada do gry rysunek zastępczy z kolumny „Co stoi do wyboru”, a warianty kładzie na stronie przeglądu rysunków (`assets/sprite-variants/`, D-601). Opis prośby pokazuje każdy zastępczy rysunek i mówi, że czeka na wybór.

| Rysunek | Rozmiar i stany | Co stoi do wyboru |
|---|---|---|
| Skała z rudą na mapie | około 17 × 13, 1 klatka | głazy `stones.png` (17 × 13) z przebarwionymi żyłami |
| Kilof w ręce | 2 klatki po 20 × 20, prosta i ukośna, bo postać trzyma go cały czas jak broń (`src/browser/sim/data/held-things.ts`) | toporek w ręce `held-hatchet.png` (10 × 17) z dorysowanym drugim ostrzem, wstawiony w obie klatki |
| Ruch odłupywania i rozłupania | ruch postaci, bez nowego obrazka | ruch pracy młotkiem z kilofem w ręce |
| Ostrzenie kilofa, kamieniem i osełką | ruch, bez nowego obrazka | dzisiejsze ostrzenie, z kilofem zamiast toporka; postać już dziś trzyma w nim osełkę (`held-whetstone.png`, 14 × 5) |
| Ikony: ruda, kilof, „Odłup”, „Rozłup”, osełka | pięć, po jednej; drzewa umiejętności ikon nie mają | ikony z game-icons.net, skąd gra bierze wszystkie (D-27); cykl proponuje po dwie, a w grze stoi pierwsza |

Krajobraz obu map jest rodzaju „slope”, jak Zbocze. Układ rzeczy w krajobrazie należy zawsze do jednej mapy (D-622), a wszystkie dzisiejsze są zajęte, więc cykl składa **dwa nowe układy**, `slope6` i `slope7`, z obrazków, które już są; nowego obrazka nie potrzeba. Każda mapa dostaje parę pory dnia i pogody wolną w tym rodzaju (D-621). Zajęte są: rano i lekki śnieg, popołudnie i pochmurno, południe i gęsty śnieg, zachód i pogodnie, zmierzch i mgła.

### Acceptance criteria

- **Jak się porównuje.** Oba programy grają te same przejścia: ziarna 1–1000, ucięcie po 4000 minutach gry, rzemieślnik z wprawą w pozostałych umiejętnościach i z ubraniem, które `progression` buduje dla tej mapy, i z kupionym „Ostrzeniem”. Gałęzie „Wydobycia” i osełkę w skrzynce, których porównanie wymaga, dokłada skrypt cyklu ponad to, co ta postać by miała; zapis cyklu mówi, co dołożono. Gdy kryterium nie mówi inaczej, kilof na wejściu i nowe kilofy są od wytwórcy na czwartym poziomie, jak w próbie; to samo dotyczy próby cen (To do 12). „Wygrywa” znaczy: co najmniej o 4 rozwiązane przejścia na 100 więcej. Gdy różnica wychodzi mniejsza, porównanie powtarza się na ziarnach 1–4000 i wystarczają 2 na 100. Liczby ziaren i marginesy są wartościami startowymi.
- **Czym się porównuje.** Przyrząd balansu robi rzeczy rzemieślnika ze środka przedziału i bez gałęzi, a żadna jego flaga nie ustawia liczb pojedynczej sztuki. Kilof od wytwórcy na pierwszym albo czwartym poziomie i z „Wytrzymałymi narzędziami” sprawdza więc osobny skrypt cyklu, który używa kodu gry i sam ustawia te liczby, a także gałęzie „Wydobycia” i osełkę w skrzynce. Zapis cyklu podaje skrypt i jego wyniki.
- **Ostrzenie znaczy.** Na żlebie i żlebie II program, który ostrzy, wygrywa z tym samym programem bez ostrzenia i z programem, który zamiast ostrzyć robi nowe kilofy i zajmuje tyle samo miejsc w plecaku. W tych porównaniach program z ostrzeniem i program bez niego nie robią nowych kilofów, tak jak w próbie; robi je tylko program, który robi to zamiast ostrzyć. Wynik programu wzorcowego, który umie jedno i drugie, zapis cyklu podaje osobno. Porównanie z nowymi kilofami powtarza się z „Rozłupaniem” po obu stronach. Porównanie z brakiem ostrzenia obejmuje kilof od wytwórcy na pierwszym i na czwartym poziomie, kilof z pełną gałęzią „Wytrzymałe narzędzia”, postać z każdą gałęzią „Wydobycia” kupioną osobno, w całości, oraz postać z „Bogatą żyłą” i pełnymi „Wytrzymałymi narzędziami” naraz. Dla innych zestawów gałęzi warunku nie ma, a opis prośby podaje, jak wypadają.
- **Osełka zrobiona na miejscu nie odbiera żlebowi jego pytania.** Na żlebie i żlebie II, bez osełki z domu: przy trzech kamieniach program, który dorabia osełkę, wygrywa z tym samym programem bez niej, a program z samą dorobioną osełką, bez kamieni, przegrywa z najlepszym zapasem kamieni. Gdy na żlebie II warunek nie wychodzi, a na żlebie wychodzi, cykl stroi żleb II albo go pomija (To do 11).
- **Osełka z domu jest przydatna.** Najlepszy zapas kamieni nie wygrywa (w znaczeniu z „Jak się porównuje”) na żlebie z jedną wniesioną osełką, a na żlebie II z dwiema osełkami ani z jedną i dwoma kamieniami. W próbie jedna sama dawała na żlebie II 25 wobec 28, więc tam sama wystarczyć nie musi.
- **Rzeczy z rudy w pomiarze maga.** Program maga, który bierze ze skrzynki rzecz z rudy, dostaje ją z zapasu na mapie bez znaku z To do 8, a na mapie ze znakiem jej nie dostaje, także wtedy, gdy wyniosłaby ją mapa maga stojąca przed nią. Sprawdza się to na mapach dodanych na próbę.
- Wyniki map maga nie zmieniają się wobec `main` z początku cyklu, bo żaden program wzorcowy maga nie wymienia rzeczy z rudy. Punkt odniesienia mierzy się wtedy od nowa: trudniejsza Martwa strefa może się scalić przed tym zadaniem (nigdy równolegle z nim), więc jej dzisiejsze wyniki niczego nie dowodzą.

### Questions to settle

Otwartych pytań nie ma. Przy każdej odpowiedzi stoi, kto jej udzielił. **Mariusz nie potwierdził jeszcze** Q10, Q11 (brzmienie K5, K6 i K8), a w Q5 późniejszych szczebli i brzmienia obu zdań; treść pierwszego zdania potwierdził ze skrótu. „Przymiarka” i „próba” to przejścia na zmienionej kopii gry, nie pomiar map (*Context*); liczby bez jednostki to rozwiązane przejścia na 100.

#### Osełka na mapach z rudą, podział pracy i brzmienie ustaleń

- Q9 (kierunek gry) — Czy gotową osełkę wolno wnieść na mapy z rudą?
  - Answer: na żleb tak, na odkrywkę nie. Obie mapy otwiera Zbocze, a szczeble mają te same zakazy co ich mapy. Osełka ma gdzie służyć, a odkrywka pyta o kamień na stałe. Na żlebie jedna osełka daje mniej więcej tyle co pięć kamieni (36 i 33), a zajmuje jedno miejsce zamiast pięciu. Przyjęty koszt: kto ma dwie osełki, na żlebie nie liczy już kamieni (44), dwie podobne mapy mają różne zakazy, a kto zacznie od odkrywki, może przyjść na żleb już z osełką i pytania o zapas kamieni nie zobaczyć wcale.
  - Not chosen:
    - nie, liczy się tylko osełka zrobiona na miejscu — zawęża wybór Mariusza z Q1; osełka przydaje się tylko w przejściu, w którym powstała, a przyniesiona do domu prawie do niczego nie służy
    - tak, wszędzie — obie mapy tracą swoje pytanie; na odkrywce z osełką nie trzeba iść po kamień i jest dużo łatwiej, 40 wobec 26
  - Przy każdej odpowiedzi: bez gałęzi „Ostrzenie” za 3 punkty osełka nic nie daje, a zmiana zdania po scaleniu kosztuje wiersz w danych mapy, nowe strojenie i nowy pomiar.
  - Source: Mariusz, 2026-12-26, przez doradcę dnia: „1. c” (R/wydobycie-rzemieslnika.md, Turn 20; pytanie w Turn 18)
- Q10 (szczegół) — Zrobić żleb i odkrywkę w jednym cyklu czy w dwóch?
  - Answer: w dwóch. Pierwszy, to zadanie: ruda, kilof, odłupywanie, drzewo „Wydobycie”, osełka i żleb ze szczeblem. Drugi, zadanie 15: odkrywka ze szczeblem. W żleb da się zagrać wcześniej, a piec z zadania 13 może ruszyć już po pierwszym. Koszt: drugi przegląd i drugi szybki pomiar map przed scaleniem, a cenę kilofa i osełki trzeba sprawdzić już tutaj na roboczej odkrywce (To do 12). Do drugiego cyklu wszystkie mapy z rudą są jednego rodzaju.
  - Ograniczenie, którego pytanie nie podało: uwagi Mariusza po graniu w żleb trafią do zadania 15 tylko wtedy, gdy przyjdą przed przyjęciem jego dokumentu; późniejsze idą do następnego projektu (plan, *Change log*, 2026-12-26).
  - Not chosen:
    - jeden cykl — jeden przegląd i jeden szybki pomiar, a wszystkie mapy stroi się razem, ale prośba do przeczytania jest duża, dłużej czeka się na granie, a piec czeka na całość
  - Source: doradca dnia za Mariusza, 2026-12-26, **niepotwierdzone przez Mariusza**: „2 a i 3 a (moje, za Mariusza, niepotwierdzone; K6 w brzmieniu zgodnym z odpowiedzią na 1)” (R/wydobycie-rzemieslnika.md, Turn 16); „2 a” to Q10, a „3 a” to Q11
- Q11 (szczegół) — Czy przyjąć nowe brzmienie trzech ustaleń, które zostają w grze na stałe: K5 (pierwsza rzecz z rudy), K6 (czego nie wolno wnieść) i K8 (czym się ostrzy)?
  - Answer: przyjąć wszystkie trzy, a K6 w brzmieniu zgodnym z odpowiedzią na Q9. Pełne zdania stoją w *Settlements to record*. Koszt: gracz nie wybierze sam, czy najpierw zużyć kamień, czy osełkę, choć gra ma właśnie dawać programowi takie decyzje; oddałaby ją osobna czynność na osełkę, za cenę jeszcze jednej pozycji na liście czynności.
  - Not chosen:
    - przyjąć z poprawką wskazanego zdania — koszt zależał od poprawki, a żadnej nie wskazano
  - Source: doradca dnia za Mariusza, 2026-12-26, **niepotwierdzone przez Mariusza**: ta sama wiadomość, „3 a”

#### Rozstrzygnięte przez Mariusza 2026-12-26

Słowa Mariusza o czterech pytaniach o kierunek gry, w całości: „1a / 2. b / 3. a / 4. b” (R/wydobycie-rzemieslnika.md, Turn 10). Koszty niżej stoją tak, jak podały je pytania.

- 1 (Q8, kierunek gry) — Gdzie rzemieślnik nosi kilof i ile kilofów wchodzi na mapę?
  - Answer: w ręce, tam gdzie broń. Ręka jest jedna, więc wchodzi jeden kilof, a gracz wybiera między kilofem a bronią. Przyjęty koszt: wyjęcie tłuka z plecaka zabiera turę walki, a kto nie weźmie broni, przegra częściej, o około 8 przejść na 100; trzeba dorobić ostrzenie i rysunek kilofa w ręce.
  - Not chosen:
    - w kieszeni pasa, najwyżej jeden — na ekranie Postać dochodzi zakaz drugiego kilofa, choć toporki wolno tam włożyć trzy, i znika wybór między kilofem a bronią
    - w kieszeniach, do trzech — ostrzyć prawie nie trzeba; w przymiarce trzy kilofy bez ostrzenia dawały 41 rozwiązanych przejść na 100
  - Source: Mariusz, 2026-12-26: „1a”
- 2 (Q2, kierunek gry) — O co mapy z rudą pytają gracza i ile ich jest?
  - Answer: cztery mapy: „Zbocze — żleb” i „Zbocze — odkrywka”, każda z trudniejszą odmianą; po podziale z Q10 żleb robi to zadanie, a odkrywkę zadanie 15. Na odkrywce kamień leży na miejscu, a program decyduje, kiedy przerwać kucie i po niego pójść. Koszt podany w pytaniu: „w przymiarce zrobienie nowego kilofa na miejscu dawało tyle samo co ostrzenie, 11 wobec 14 na 100. Trzeba by zabronić wnoszenia sznura, a wtedy bez gałęzi „Ostrzenie” tej mapy nie da się rozwiązać. Zadanie urosłoby pewnie do dwóch cykli.”
  - Późniejsza próba usunęła część tego kosztu: gdy robienie kilofa trwa 40 minut, ostrzenie wygrywa i sznura zabraniać nie trzeba (*Context*).
  - Not chosen:
    - sam żleb i jego trudniejsza odmiana, dwie mapy — całe wydobycie pyta na razie o jedną rzecz, a główna decyzja zapada w domu, nie na mapie
  - Source: Mariusz, 2026-12-26: „2. b”
- 3 (Q3, kierunek gry) — Jaki nowy wybór daje drzewo „Wydobycie” i czy całe drzewo jest dobrym startem?
  - Answer: „Rozłupanie”, razem z całą tabelą z *To do* 4 na start. Przyjęty koszt: nowa czynność do napisania i pokazania, a następne przejście w pętli zarabiania zaczyna się bez kilofa.
  - Not chosen:
    - „Oko do narzędzi”, nowy warunek „Narzędziu zostało mniej niż N użyć” — mało zmienia, bo gra i tak nie pozwala ostrzyć, zanim kilof dość się nie stępi
    - „Czucie ostrza”, ostry kilof trafia częściej, a tępy rzadziej — trzeba też zmienić zasadę, która wcześniejsze ostrzenie dziś blokuje, a gracz musi śledzić dodatkową liczbę
  - Source: Mariusz, 2026-12-26: „3. a”
- 4 (Q1, kierunek gry) — Czym jest pierwsza rzecz z rudy i komu pomaga?
  - Answer: osełka z rudy: zastępuje kamień przy ostrzeniu i starcza na wiele razy. Koszt podany w pytaniu: „mag nic z tego nie ma, a osełka rozwiązuje za gracza zagadkę nowych map, czyli ile kamieni zabrać.” Gdzie ta zagadka zostaje, rozstrzygnęło Q9.
  - Not chosen:
    - tłuk z rudą, broń dla rzemieślnika i maga — programy walki prawie się nie zmienią, a kto weźmie go na późniejsze mapy maga, będzie miał trochę łatwiej
    - obie rzeczy — dwie rzeczy do wyważenia i narysowania, a plan mówi o jednej
  - Source: Mariusz, 2026-12-26: „4. b”

#### Rozstrzygnięte przez doradcę dnia, potwierdzone przez Mariusza ze skrótu

Słowa doradcy dnia za Mariusza, 2026-12-26 (R/wydobycie-rzemieslnika.md, Turn 8): „5 a, 6 a, 7 a (moje, za Mariusza, niepotwierdzone; 6 i 7 tylko w zakresie zgodnym z odpowiedziami na 1–4). Rysunki według D-415: zgoda.” W tych słowach 5 to Q4, 6 to Q5, a 7 to wiersze K1–K9 w *Settlements to record*.

Mariusz potwierdził 5–7 tego samego dnia słowami „2. a” (Turn 10). Doradca dnia opisał, co Mariusz przy tym widział: „Pokazałem mu je w skrócie: liczy się ruda, którą postać ma na koniec, a zmiana programu zeruje licznik jak przy zamówieniach; przyszłe mapy maga są sprawdzane z założeniem, że gracz może mieć rzeczy z rudy; wynik zapisany jako stałe zasady, np. że na mapie z rudą ostrzenie ma się opłacać. Pełnego tekstu definicji ani tabeli K1–K9 nie czytał, więc tak to zapisz.” Drugą zmianę w definicji Mariusz potem ograniczył; mówi o tym Q5.

- Q4 (szczegół) — Czy rudę trzeba mieć na koniec i czy zmiana programu zeruje licznik?
  - Answer: tak jak przy zamówieniach: liczy się tylko ruda, którą postać ma na koniec, a zmiana programu zeruje licznik. Koszt: po późnej zmianie programu przejście na żlebie jest zwykle stracone, bo kilof jest zużyty, a kamienia tam nie ma; mapa nie poprosi też o więcej rudy, niż mieści plecak (15 miejsc, z nosidłem ze skóry 20).
  - Not chosen:
    - liczy się każda wydobyta ruda, także zużyta i wyrzucona, a zmiana programu zeruje licznik — dwie zasady do zapamiętania, a najlepszy program wyrzuca rudę, żeby zrobić miejsce
    - jak wybrana, ale zmiana programu nie zeruje licznika — gracz może prowadzić postać ręcznie, zmieniając program przy każdym kłopocie; przy zamówieniach ten wariant odpadł właśnie dlatego
  - Source: doradca dnia dla Mariusza, 2026-12-26: „5 a”; Mariusz, 2026-12-26: „2. a”, na podstawie skrótu
- Q5 (szczegół) — Jak zmieniają się dwa zdania definicji projektu: o liczeniu rudy (D-136) i o rzeczach z rudy w pomiarze map maga (D-438)?
  - Answer, zdanie pierwsze: przyjęte w brzmieniu z *Decisions in play*.
    - Not chosen: przyjąć z poprawką — pytanie nie podało kosztu, a poprawki nikt nie wskazał
    - Source: doradca dnia dla Mariusza, 2026-12-26: „6 a”; Mariusz, 2026-12-26: „2. a”, na podstawie skrótu, bez czytania pełnego tekstu, więc potwierdził treść, a nie brzmienie
  - Answer, zdanie drugie: rzeczy z rudy liczą się na przyszłych mapach maga, a na dzisiejszych nie. Koszt: kto przyjdzie na dzisiejsze mapy z rzeczami z rudy, może mieć łatwiej, niż pokazuje pomiar.
    - Not chosen: liczą się także na dzisiejszych mapach maga (Las — matecznik, Las — jar, Martwa strefa) — powód Mariusza stoi w cytacie niżej: te mapy i tak rozwiąże, zanim będzie miał rudę
    - Source: Mariusz, 2026-12-26, przez doradcę dnia: „2. wydaje mi się, że obecne mapy i tak będą rozwiązywałem przed dostępem do rudy, więc chyba nie brałbym rudy pod uwagę i wybrał bym b” (R/wydobycie-rzemieslnika.md, Turn 20)
  - Answer, późniejsze szczeble: szczeble dodane kiedyś do map Las — wataha, Las — matecznik, Las — jar i Martwa strefa też rzeczy z rudy nie liczą, a zdanie ma brzmienie z *Decisions in play*. Koszt: taki szczebel może być w grze łatwiejszy, niż pokazuje pomiar, więc zadanie, które go doda, sprawdzi to osobną próbą (plan, *Change log*, 2026-12-26). To zadanie żadnego takiego szczebla nie dodaje.
    - Not chosen: na późniejszych szczeblach te rzeczy się liczą — szczebel bierze dane z mapy, która go otwiera (D-464), więc trzeba by od tego wyjątku, a szczebel porównywałoby się z mapą zmierzoną bez tych rzeczy
    - Source: doradca dnia, decyzja za Mariusza, 2026-12-26, **niepotwierdzona przez Mariusza**: „przyszłe odmiany czterech wymienionych map też bez rudy. To wykracza poza słowa Mariusza („obecne mapy”), powiem mu o tym; gdy odwróci, zmieni się jedno zdanie i dane.” (R/ruda-definicja.md, Turn 7); tam też zatwierdzenie całego brzmienia: „2 a”

#### Zamknięte ze źródeł

- Q6 — Czy do wyboru Mariusza w grze stoją rysunki zastępcze?
  - Answer: "A thing with no picture in the scene, such as the prop of a new action or a new resource, the maker draws, and the merge does not wait for the human, who may have the drawing changed afterwards."
  - Source: `foundations/decisions.md`, D-415, akapit drugi, przy 51590dde; zgoda doradcy dnia dla Mariusza, 2026-12-26: „Rysunki według D-415: zgoda”
  - Zakres: rysunek zastępczy stoi tylko do wyboru; obrazki rzeczy wybiera Mariusz.
- Q7 — Jeden cykl czy dwa? Odpowiedź stoi przy Q10.

#### Rozstrzygnięte wcześniej

- Na czym polegają mapy rzemieślnika?
  - Answer: zamówienia i wydobycie. Wydobycie jest treścią tego zadania, a ostrzenie jest gałęzią do kupienia w drzewie narzędzi.
  - Not chosen:
    - same zamówienia — najtańsze, ale piętnaście map jednego rodzaju szybko się nudzi
    - także naprawianie miejsc — najdroższe, nowe rysunki, podobne do obozu z następnego etapu
  - Source: Mariusz, 2026-12-22: „1. b”; R/mapy-rzemieslnika.md, Turn 5 i 8. Słaby punkt podany przy pytaniu: „kto weźmie zapas narzędzi, nie musi ostrzyć. Skała musi tępić szybciej, niż starcza zapasu.”
- Jakie nowe umiejętności dostaje rzemieślnik?
  - Answer: wydobycie i praca przy piecu albo warsztacie. Tu powstaje pierwsza, druga w zadaniu 13.
  - Not chosen:
    - żadnej, tylko nowe przepisy — programy prawie się nie zmieniają i przeczy to definicji
    - samo wydobycie — jedno głębokie drzewo
    - rozbieranie rzeczy na części — możliwe później
  - Source: Mariusz, 2026-12-22: „2. c”; tamże
- Czy liczy się to, co postać przyniosła?
  - Answer: nie, tylko praca wykonana na tej mapie; mapy są dedykowane rzemieślnikowi.
  - Not chosen:
    - przyniesione rzeczy też się liczą — mag ma łatwiej
    - wydobycie otwarte dla maga z kilofami od rzemieślnika — dwie zasady i każda mapa balansowana osobno
    - mapa tłumi czary — mag i tak przynosi gotowe
  - Source: Mariusz, 2026-12-22: „3. powiedziałbym, że to zależy… może na ten moment zróbmy tak, że jednak liczy się tylko praca wykonana na danej mapie i będą dedykowane dla rzemieślnika”
- Kim mierzy się te mapy?
  - Answer: rzemieślnikiem.
  - Not chosen:
    - obiema postaciami na wszystkich mapach
    - tylko magiem
  - Source: doradca dnia dla Mariusza, 2026-12-22, wariant a
- Czego postać nie wniesie na mapę?
  - Answer: to ustawienie każdej mapy, nie stała zasada; zakazane jest to, wokół czego kręci się mapa.
  - Source: doradca dnia dla Mariusza, R/mapy-rzemieslnika.md, Turn 28, Q12: „to, czego nie da się wnieść, jest ustawieniem mapy w danych, a nie stałą zasadą zamówień”
- Ile nowych przedmiotów i umiejętności, i które? (pytanie, które plan przypisał temu zadaniu)
  - Answer: jedna umiejętność, „Wydobycie”, i trzy rzeczy: ruda, kilof i osełka. Drugą umiejętność, pracę przy piecu, i rzeczy z pieca ustala zadanie 13; zadanie 15 nie wnosi żadnej.
  - Source: Mariusz, 2026-12-22: „2. c” i 2026-12-26: „1a / 2. b / 3. a / 4. b”; plan, *Change log*, 2026-12-26
- Czy pierwsza rzecz z rudy może być słabsza niż rzeczy z pieca?
  - Answer: tak, ma być przydatna od razu, ale wyraźnie słabsza.
  - Source: plan, *Change log*, PLAN-2 a

## Context

- Kod w `main` przy 51590dde. Zasady gry i przyrząd balansu są w nim te same co przy 238c6ce5, na którym szła próba; ubyły tylko nieużywane rysunki schylania. Trudniejsza Martwa strefa może się scalić przed tym zadaniem, nigdy równolegle z nim, więc cykl czyta liczby od nowa z `main` na swoim początku. Dzisiejsze liczby rzeczy: `src/browser/sim/data/items.ts`; losowanie i premia wytwórcy: `src/browser/sim/pieces.ts`; gałęzie narzędzi: `src/browser/sim/data/branches-of-making.ts`; ostrzenie, dziś tylko w kieszeni i tylko kamieniem: `src/browser/sim/mending.ts`; mapy zamówień: `src/browser/sim/data/map-rows-orders.ts`; lista zakazów mapy: `keepsOut` w `src/browser/sim/data/map-defs.ts`.
- **Próba liczb, 2026-12-26.** To przymiarka, nie pomiar map. Szła na zmienionej kopii gry poza repozytorium: rudę udawał mech, kilof toporek noszony w ręce, osełkę rzecz leżąca bez działania w plecaku. Trafienie było równe 70 na 100, a kilofy losowała gra tak, jak robi je wytwórca na czwartym poziomie. Postać miała „Ostrzenie”, po jednym stopniu trzech gałęzi przetrwania i ubranie z włókna, a program był przerobionym programem zamówień. 7 °C, ruda na połowie kafelków, praca nad kilofem 40 minut.
- **Jak czytać liczby.** To rozwiązane przejścia na 100, po 1000 przejść na wiersz, uciętych po 4000 minutach gry, jak w przyrządzie balansu. **Różnica poniżej około 4 nic nie znaczy.** Liczby z gwiazdką (*) pochodzą ze starszej próby, uciętej po dobie gry, 500–1000 przejść na wiersz: są zaniżone tam, gdzie przejście trwa długo, więc porównuje się je tylko między sobą.
- **Ile kamieni zabrać na żleb** (8 rud, bez gałęzi „Wydobycia”): bez kamieni 0, dwa 4, trzy 18, cztery 30, pięć 33, sześć 29. Na żlebie II (9 rud) trzy dają 7, cztery 20, pięć 28.
- **Osełka zrobiona na mapie:**

  | Osełka | Żleb, bez kamieni | Żleb, 2 kamienie | Żleb, 3 kamienie | Odkrywka, 7 rud | Odkrywka II, 8 rud |
  |---|---|---|---|---|---|
  | bez osełki | 0 | 4 | 18 | 26 (chodzenie po 2 kamienie) | 22 (chodzenie po 2 kamienie) |
  | **2 rudy, 4 ostrzenia** | **21** | **25** | **29** | **23** | **19** |
  | 2 rudy, 5 ostrzeń | 25 | 31 | 31 | 27 | 23 |
  | 3 rudy, 5 ostrzeń | 8 | 22 | 25 | 11 | nie próbowano |

  - Na żlebie II osełka na 4 ostrzenia zrobiona na mapie daje 15 bez kamieni i 22 z trzema.
  - Na 8 ostrzeń osełka zrobiona na odkrywce wygrywa z chodzeniem po kamień, 30* wobec 19*. Za 1 rudę wygrywa tam też, 26* wobec 13* przy 8 rudach.
- **Osełka na 4 ostrzenia, wniesiona z domu:**

  | Co wnosi | Żleb | Żleb II | Odkrywka | Odkrywka II |
  |---|---|---|---|---|
  | najlepszy sposób bez osełki | 33 | 28 | 26 | 22 |
  | jedna | 36 | 25 | 40 | 33 |
  | jedna i 1 kamień | 41 | nie próbowano | nie dotyczy | nie dotyczy |
  | jedna i 2 kamienie | 41 | 36 | nie dotyczy | nie dotyczy |
  | dwie | 44 | 41 | nie próbowano | nie próbowano |

  - Większa liczba rudy tego nie zmienia: przy 10 rudach żleb daje 27 z osełką na 5 ostrzeń i 20 z kamieniami, a przy 12 obie mapy mają poniżej 8.
- **Ostrzenie wobec robienia nowych kilofów,** przy równych miejscach w plecaku; na żlebie 5 kamieni i jagoda wobec 4 kamieni i 2 sznurów:

  | Mapa | Bez „Rozłupania” | Z „Rozłupaniem” po obu stronach |
  |---|---|---|
  | żleb, 8 rud | 33 wobec 14 | 37 wobec 22 |
  | żleb II, 9 rud | 28 wobec 9 | 32 wobec 10 |
  | odkrywka, 7 rud | 26 wobec 19 | 34 wobec 24 |
  | odkrywka II, 8 rud | 22 wobec 11 | 29 wobec 18 |

  - Program, który i ostrzy, i przy pustej ręce robi nowy kilof, wobec tego samego programu bez ostrzenia: z 5 kamieniami i 1 sznurem 29 wobec 2 na żlebie i 23 wobec 0 na żlebie II, z 4 kamieniami i 1 sznurem 29 wobec 2 i 18 wobec 0. Z „Bogatą żyłą”, pełnymi „Wytrzymałymi narzędziami”, 3 kamieniami i 1 sznurem 47 wobec 27 i 45 wobec 22. Ostrzenie wygrywa więc i tu, ale sznur kosztuje miejsce: 5 kamieni bez niego daje 33 na żlebie i 28 na żlebie II.
  - Cena kilofa: przy 20 minutach pracy odkrywka dawała 19* wobec 17*, przy 40 minutach 19* wobec 12*, przy 60 minutach 19* wobec 7*, a żleb 33* wobec 17*, 12* i 4*. Stąd 40 minut.
  - Gdy postać i wytwórca są na pierwszym poziomie, nowe kilofy dają 7* na żlebie i 8* na odkrywce, więc mapy nie są zamknięte bez „Ostrzenia”.
- **Ostrzenie przy kupionych gałęziach,** bez ostrzenia → z ostrzeniem; na odkrywce chodzenie po 2 kamienie:

  | Rzemieślnik | Żleb, 8 rud, 4 kamienie | Żleb II, 9 rud, 4 kamienie | Odkrywka, 7 rud |
  |---|---|---|---|
  | bez gałęzi „Wydobycia” | 0 → 30 | 20 z ostrzeniem | 0 → 26 |
  | bez gałęzi, kilof od wytwórcy na pierwszym poziomie | 0 → 25* | 26 z ostrzeniem (5 kamieni) | 0 → 19* |
  | pełne „Wytrzymałe narzędzia” | 0 → 33* | 0 → 28 | 0 → 26 |
  | pełny „Pewny cios” (85 na 100) | 0 → 40* | 0 → 36 | 0 → 31 |
  | pełna „Lekka ręka” | 0 → 37* | 0 → 37 | 2 → 33 |
  | „Bogata żyła” | 15 → 47 | 0 → 45 | 13 → 40 |
  | „Bogata żyła” i pełne „Wytrzymałe narzędzia” | 38 → 51 (2 kamienie) | 18 → 48 (2 kamienie) | 35 → 40, a 41, gdy chodzi po jeden kamień |
  | „Lekka ręka”, „Bogata żyła” i jeden stopień „Pewnego ciosu” (7 punktów) | 47* → 45* | nie próbowano | nie próbowano |

  - Na odkrywce II „Bogata żyła” ma te same wyniki co przy 7 rudach, bo bierze rudę po dwie.
  - Próba nie podważa więc zasady K7 na żadnej mapie. Najmniejszy zapas ma „Bogata żyła” z pełnymi „Wytrzymałymi narzędziami” na odkrywkach, 5–6 na 100.
  - Odkrywka przy 6 rudach łamie tę zasadę: ta sama postać ma 48* bez ostrzenia i 44* z nim. Dlatego startuje od 7.
  - Zero na żlebie wynika z rachunku: jeden kilof bez ostrzenia ma najwyżej 4 próby, z „Wytrzymałymi narzędziami” 6, a z „Lekką ręką” 7, czyli mniej niż 8 rud.
- **Odkrywka musi zakazać kamienia:** z pięcioma wniesionymi daje 33* i nikt po kamień nie chodzi. Branie po jednym daje 18, po dwa 26.
- **Pętla zarabiania** (250 ciągów po 8 przejść; każde zaczyna się z wyposażeniem i zużyciem po poprzednim, także po śmierci, a skrzynka jest za każdym razem pełna). To przejścia ułożone jedno po drugim w przymiarce, nie kod pętli gry. **Dwa pojedyncze miejsca w ciągu różnią się przypadkiem nawet o około 8,** przy gwiazdce (150 ciągów, ucięcie po dwóch dobach) o około 10, więc kolumna „Ósme” pokazuje kierunek, nie wynik:

  | Mapa i co postać bierze | Pierwsze przejście | Średnio w następnych | Ósme |
  |---|---|---|---|
  | żleb, 5 kamieni | 31 | 17 | 10 |
  | żleb, 3 kamienie i osełka na 5 ostrzeń robiona na mapie | 28 | 17 | 17 |
  | żleb, dwie wniesione osełki na 4 ostrzenia | 44 | 32 | 28 |
  | żleb, jedna wniesiona osełka na 4 ostrzenia | 38 | 9 | 4 |
  | żleb, wniesiona osełka na 4 ostrzenia i 2 kamienie | 40 | 21 | 14 |
  | żleb, nosidło ze skóry i 7 kamieni | 36* | 32* | 31* |
  | żleb, sama osełka robiona na mapie | 22* | 4* | 0* |
  | żleb II, 5 kamieni | 23* | 10* | 6* |
  | odkrywka, chodzenie po 2 kamienie | 26 | 21 | 22 |
  | odkrywka, sama osełka robiona na mapie | 25* | 4* | 0* |
  | odkrywka II, chodzenie po 2 kamienie | 21* | 19* | 21* |
  | odkrywka, same nowe kilofy | 17* | 8* | 3* |

  - **Osełki w pętli nie dają zapasu rudy.** Rachunek dla dwóch osełek, na 100 przejść: 32 rozwiązane przynoszą 32 × 8 = 256 rud, a 68 śmierci zabiera 68 × 2 osełki po 2 rudy = 272 rudy. Pętla z osełkami obywa się bez kamieni do ostrzenia, ale rudę oddaje z powrotem.
  - Pojedyncze przejście z jedną nową osełką i świeżym kilofem zarabia: 36 × 8 = 288 rud wobec 64 × 2 = 128 straconych ze śmiercią, bez osełek zużytych w rozwiązanych przejściach.
  - W próbie nowe osełki leżały w skrzynce przed każdym przejściem. W grze trzeba je najpierw zrobić, i to na innej mapie: w domu nic się nie wytwarza, a rudy na mapy z rudą wnieść nie wolno.
- **Czego nie próbowano:** „Szybkiego ciosu”, „Rozłupania”, które program pomija przy jednej rudzie na kafelku, prawdziwego programu wzorcowego, pętli zarabiania w kodzie gry, pętli z programem, który i ostrzy, i robi na miejscu nowy kilof, osełki z kilofem od wytwórcy na pierwszym poziomie i odkrywki II przy każdej gałęzi osobno.
- Tłuk w plecaku i „Załóż” w walce daje na żlebie 30* wobec 27* bez broni (500 przejść, 4 kamienie).
- Zbocze tą samą postacią, bez ucięcia po dobie: 41 na 100, a żleb i odkrywka mają po 33 i 26, więc tą postacią są trudniejsze od Zbocza; szczeble mają jeszcze mniej, 28 i 22. D-448 porównuje żleb ze Zboczem inną postacią, zbudowaną dla Zbocza, bez wprawy i bez „Ostrzenia”; to sprawdza dopiero pomiar `progression`. Większość przegranych to śmierć, którą program obozu ponosi z rudą i bez niej.
- Plecak ma 15 miejsc, a z nosidłem ze skóry 20. Nosidło wchodzi na mapę, bo jest założone.
- W grze stoi 8 map zamówień; żleb i odkrywka ze szczeblami dają razem 12 map rzemieślnika, więc na zadanie 13 zostają około 3 z zapowiedzianych piętnastu.
- **Co przechodzi do zadania 15.** Odkrywka i odkrywka II z danymi, tekstami, programami wzorcowymi i strojeniem. Zadanie 15 nie ma jeszcze dokumentu, więc wartości startowe stoją tutaj:

  | Mapa | O czym jest | Start | Czego postać nie wniesie w plecaku | Krótkie zdanie |
  |---|---|---|---|---|
  | „Zbocze — odkrywka” | Kamień leży na miejscu. Program decyduje, kiedy przerwać kucie i po niego pójść, i ile go wziąć. | 7 °C, 7 rud, kamień na 0,5 kafelków po 15 sztuk, reszta jak żleb | ruda, kilof, osełka, kamień | „Cztery godziny bez jednej zmiany programu i siedem rud odłupanych ze skały, od której trzeba odchodzić po kamień.” |
  | „Zbocze — odkrywka II” | To samo przy większej liczbie rudy. | 8 rud | jak odkrywka | „Cztery godziny bez jednej zmiany programu i osiem rud odłupanych ze skały, od której trzeba odchodzić po kamień.” |

  - Odkrywkę otwiera Zbocze, w danych stoi po żlebie II, a sznur wnieść na nią wolno. Zdanie warunku obu map jest takie jak na żlebie, z liczbą 7 i 8. Każda potrzebuje własnego układu krajobrazu (D-622).
  - Z ustaleń: K6 w części o odkrywce i K7 na jej mapach, gdy pomiar ją tam potwierdzi. Warunek przyjęcia: osełka zrobiona na miejscu nie wygrywa z chodzeniem po kamień.
- „Kopanie” to w tej grze umiejętność kopniaka, więc teksty mówią o odłupywaniu i wydobyciu.
- Zmiana progów, cen gałęzi i nowych map wymaga przed scaleniem jednego pomiaru `progression` w trybie szybkim; pełny robi nocą doradca dnia (`AGENTS.md`).
- Zadanie 13 dostaje stąd: rudę jako materiał, „Wydobycie” jako wzór drugiego drzewa, wyjątek w D-438, który obejmuje też rzeczy z pieca, z mapami, na których się nie liczą, i całe miejsce na broń z rudy, bo to zadanie żadnej broni nie dodaje. Rozstrzyga też, czy inne składniki rzeczy z rudy muszą pochodzić z map, które liczą się dla maga; osełka bierze samą rudę, więc tutaj to pytanie nie działa.

## Questions carried to cycle

- Kiedy gracz poznaje kilof, czynność „Odłup” i drzewo „Wydobycie”; punkt wyjścia: kilof po zebraniu kamienia, jak toporek, a czynność po odsłonięciu kafelka z rudą, osełka po zebraniu pierwszej rudy.
- Która część mapy z rudą staje się mapą, z której przyrząd bierze zapas dla maga tam, gdzie rzeczy z rudy się liczą (D-982, D-477): czy sama ruda, a reszta łupu odpada, i czy taką mapę może zasilać inna mapa mierzona tylko rzemieślnikiem.
- Co panel reguł mówi na mapie z rudą (D-302): „licznik zamówienia” do niej nie pasuje, bo według słownika mapa zamówień prosi o rzeczy zrobione; nowe zdanie albo szersze hasło „order map”.
- Czy licznik wydobytych sztuk rozszerza dzisiejszy licznik zrobionych, czy stoi obok niego.

## Human actions

none

## Decisions in play

Numery nowych wpisów dla tego zadania: D-953 do D-969.

Definicja projektu ma odcisk 46958704 i jest zatwierdzona 2026-12-26 przez doradcę dnia za Mariusza. Dwa jej wpisy, D-136 i D-438, mówią teraz także o rudzie, i to zadanie wnosi te zmiany do gry; kto przyjął które zdanie, stoi przy Q5. **Cykl zmienia wpisy D-136 i D-438 w miejscu, w `foundations/decisions.md`:** wnosi zmienione zdania razem z ich powodami, drogami odrzuconymi i zapowiedzianymi testami z definicji, a nie wkleja całych wpisów, bo pozostałe pola są w fundamencie nowsze. Polskie znaczenie (*Meaning (pl)*) stoi tylko w definicji; wpisy fundamentu tego pola nie mają.

- **D-136, akapit drugi** — ruda liczy się jak sztuki zrobione, według odpowiedzi na Q4.
  - Przed: "Of the pieces of an item made there it counts those the character still has at the completion, in the backpack or in the gear, so that a piece used up, broken or thrown away counts no more; and every change or switch of the program that sets the streak to zero sets the count of these pieces to zero too, the pieces made before it staying with the character and counting nothing."
  - Po: "Of the pieces of an item made there, and of a material extracted there, it counts those the character still has at the completion, in the backpack or in the gear, so that a piece used up, broken or thrown away counts no more; and every change or switch of the program that sets the streak to zero sets the count of these pieces to zero too, the pieces made or extracted before it staying with the character and counting nothing."
  - Po polsku, z definicji: „a zrobione i wydobyte sztuki liczą się, póki postać je ma”.
- **D-438, akapit piąty** — wyjątek dla rzeczy z rudy i z pieca.
  - Przed: "The stock of a map measured only with characters of other archetypes than the mage does not count for a map measured with the mage."
  - Po: "The stock of a map measured only with characters of other archetypes than the mage does not count for a map measured with the mage, save a material that the game's data mark as taken by extraction alone and the pieces made from it, directly or through other pieces. These count on every map measured with the mage save those whose data say that they do not: Las — wataha, Las — matecznik, Las — jar, Martwa strefa and every rung that grows from them say so, and no other map does."
  - Po polsku, z definicji: „a zapas z map mierzonych tylko innym archetypem niż mag nie liczy się na mapach maga, poza materiałem, który według danych gry bierze się tylko wydobyciem, i rzeczami zrobionymi z niego wprost albo przez inne rzeczy; te liczą się na każdej mapie maga oprócz tych, których dane mówią, że się na nich nie liczą, a są to tylko Las — wataha, Las — matecznik, Las — jar, Martwa strefa i ich trudniejsze odmiany.”
  - Wyjątek nazywa materiał po znaku w danych, nie po tym, czego mag nie umie, więc magiczne wydobycie dla maga niczego w nim nie zmieni.
  - Bez drugiego znaku wyjątek objąłby też dzisiejsze mapy maga, bo mapy z rudą stoją w danych przed Las — matecznik (D-466). Dlatego cztery nazwane mapy mówią w danych, że rzeczy z rudy się na nich nie liczą, a ich szczeble biorą to od nich (To do 8).
- D-982 (z których map przyrząd bierze zapas) i D-477 idą za zmianą D-438 w cyklu. D-982 zamyka dziś taką mapę i jako źródło zapasu, i jako dostawcę, więc bez jego zmiany ruda do pomiaru maga nie wejdzie. Oba wpisy mówią po zmianie także, że na mapę ze znakiem „rzeczy z rudy się tu nie liczą” te rzeczy nie wchodzą żadną drogą, również przez mapę maga, która stoi przed nią (To do 8). Co dokładnie się otwiera, stoi w *Questions carried to cycle*.
- Za zmianą D-136 idą wpisy, które mówią dziś tylko o sztukach zrobionych na mapie: D-131, D-133, D-302, D-327, D-469, D-474, D-484 i niezmiennik `trip-plan-progress`.

Wpisy, które cykl zmienia albo których się trzyma, w brzmieniu z `foundations/decisions.md` przy 51590dde (początek każdego, a przy D-622 zdanie o układach; pełny tekst cykl czyta w pliku):

- D-24 — What is a game map made of? — ruda w danych mapy
  > A map is a grid of hexagonal tiles whose dimensions, entrance — fixed, or drawn by the map run —, cost of a move, attacking creatures with how often they attack, and resources stand in the map's data, each resource with its density, stock per tile and time to renew one piece, no time meaning a resource that does not renew. What is not on the map's list of resources cannot be gathered or revealed there. […]
- D-120 — What does an archetype open to a character? — umiejętność tylko rzemieślnika
  > An archetype opens character skills, not actions: an action is open to a character when the character skill that its pair of verb and target grows is among the predispositions of the character's archetype and, for an action opened by a branch, the character has bought that branch. […]
- D-131 — Which changes of the program a map run carries out reset its solving progress? — licznik na ekranie przejścia
  > Of the edits of the copy a map run carries out, an edit after which the copy's rules or rule groups differ from those before it, the discard of the copy's unsaved changes included, sets the streak and the number of beaten attacks of the map run in progress to zero — adding, deleting or reordering a program rule, changing its condition or action, and changing a rule group — also while the map run is paused; an act of […]
- D-133 — Where does the player see a map run's streak and a map's solving condition? — pasek z nowym tekstem „Wydobyte tutaj”
  > During a map run the header shows a bar with numbers for the requirements present in the map's solving condition: „Passa {streak}/{required}” for a streak, „Pokonane napaści {count}/{required}” for beaten attacks and „{Przedmiot} w plecaku {count}/{required}” for pieces of an item in the backpack, such as „Kamień w plecaku {count}/{required}”, in that order when more than one is present. […]
- D-145 — How do the wear of a weapon and of a tool and wound dressing work today? — zużycie narzędzia
  > Every weapon loses one blow of wear with each strike it deals. The wear of a weapon kept piece by piece counts at the piece, which keeps it wherever it stands, in the main hand, the backpack or the chest, and the piece breaks at the limit of blows of its own, leaving the main hand; the count of blows that the next sentence gives is that of a weapon counted in pieces alone, which breaks at the limit of blows the data […]
- D-187 — How does a map cap equipment and loot? — lista rzeczy, których się nie wnosi
  > A map's data can set two independent whole-piece caps from zero up, one for entry and one for exit, each optionally unset. The entry cap clips the trip plan when the character enters and the exit cap at completion; gathering during the run is bounded by the backpack's height (D-64), which the map's caps leave unchanged. […]
- D-193 — When and how much practice does an action add? — wprawa w „Wydobyciu” tylko za próbę, która dała rudę
  > An action ending in effect adds one practice to the character skill its pair of verb and target grows, in the game minute of that effect, even if the effect includes several pieces or tiles. […]
- D-302 — What does the rule panel of the copy say of the streak? — zdanie panelu reguł na mapie z rudą
  > The rule panel of the copy a map run carries out reads „Zmiana zeruje passę tego przejścia.”, or, on a map whose condition asks for pieces made there (D-136), „Zmiana zeruje passę i licznik zamówienia.”, and it says nothing of the firing counts.
- D-314 — What does the background of the scene show? — rodzaj krajobrazu żlebu; szczebel bierze go od niego
  > The background of the scene shows the landscape of the kind of place the map is, one of twelve: the edge of the forest, the forest, the deeper forest, the pack's ground, the clearcut, the lair, the ravine, Pustkowie, the den, Martwa strefa, Zbocze and the ridge. The game's data give each map its kind, and maps of one kind share its landscape in a layout of their own.
- D-327 — What does the page of a map hold? — strona mapy i ostrzeżenie przy wysyłaniu, ze słowami o wydobyciu
  > The page of a map opens with the picture of the map's region (D-272), on which stand the name of the map at the size of the title of a screen, beside it the tag of its state, „✓ rozwiązana” in `positive` once solved and „● czeka” in `accent` before, and under it the name of the region. […]
- D-380 — Which reason does a refused action name before another? — kolejność powodów przy „Naostrz”: miejsce, zużycie, potem brak kamienia; tak samo przy „Rozłup” stan rzeczy przed plecakiem
  > Among the reasons of the world and the backpack that refuse the action of a program rule, one about the state of things stands before one about a lack in the backpack. „Napraw” names the hand first, then the wear, then the lack of the rope. „Naostrz” and „Załataj” name the place of the gear first, then the wear, then the lack in the backpack. […]
- D-415 — Who picks the colours and the drawings of the scene, and who judges whether an effect is seen? — kto wybiera rysunki; na niej stoją rysunki zastępcze (Q6)
  > The maker of a change to the scene picks the colours of its light, its weather, its effects and its frost, and judges, from the numbers and the picture the request of the change shows, whether the colour of an effect stands out from the prop it stands at and whether another element of the scene covers it; the merge does not wait for the human, who may have any of it changed afterwards. […]
- D-448 — How may a map differ from the map that opens it? — mapa trudniejsza od otwierającej
  > A map may differ from the map that opens it by its numbers alone, and it gives the next stage of the progression. Only a wall asks for something new that improves the result; a map may also bring a new rule into its solving condition, which every player meets — combat, a number of pieces of an item in the backpack, or work done on the map (D-136) — and such a map is neither a wall nor a map that differs by its […]
- D-451 — Where does an action take the piece it uses from? — skąd czynność bierze narzędzie; kilof z ręki, a osełka z plecaka jako drugi wyjątek obok krzesiwa
  > A character has gear apart from its backpack: what it wears, what it wields and what it has at hand. An action that uses a piece of a kind kept piece by piece uses the piece the gear holds. „Odnów — {rzecz}” renews the piece the main hand holds, and no club that lies in the backpack or the chest.
- D-456 — Which slots does the gear have, and which item fits which? — miejsca wyposażenia; kilof w ręce głównej, choć nie jest bronią
  > The gear has nine slots, each holding one piece: „Ręka główna”, „Druga ręka”, „Głowa”, „Tułów”, „Nogi”, three pockets of the belt and „Plecy”, each slot being of one place, the three pockets of the place „Kieszeń”. The data of each item name the place it fits. „Uderz — {rzecz}” takes its weapon from the main hand and from no other slot.
- D-457 — When does an empty slot of the gear take a piece from the backpack? — puste miejsce i plecak; „Odłup” nie bierze kilofa z plecaka
  > An empty slot of the gear stays empty until a rule puts something on it or the character uses an action that takes a piece from that slot. That action then takes a fitting piece from the backpack into the slot itself and acts at once, with no time besides its own. Of several fitting pieces it takes the one that came first to the backpack (D-474).
- D-458 — Which action puts a piece on the gear, and what does it do? — „Załóż — kilof” i „Załóż — tłuk” zamieniają się miejscami z plecakiem
  > The action „Załóż — {rzecz}”, one for all slots, takes one piece of its item from the backpack into the slot the item fits, into the first empty pocket for an item of a pocket, and puts the piece that slot held, if any, into the backpack, so that the count of the backpack's pieces never rises. The piece it takes is the one that came first to the backpack, and the piece the slot held goes into the backpack as the last (D-474). […]
- D-460 — How is the gear of a character in an earning loop merged at the end of a map run? — w pętli następne przejście zaczyna się z kilofem po poprzednim
  > At the end of a map run of an earning loop the character's gear is merged slot by slot: a slot the player changed since that map run started keeps the player's choice, and the piece the map run left in it goes to the chest, or is lost where the chest has no room, as loot beyond the free room of the chest is; any other slot takes what the map run left. […]
- D-461 — How does the player change the gear on the screen Postać? — kilof do ręki ze skrzynki
  > The player changes the gear by touching the tile of a slot, which opens, beside the tiles of the slots in the computer layout and under them in the phone layout, a pick in the cells of the pick of an action in the program editor: the items of the chest that fit the slot, each with its icon, its name and the number of its pieces in the chest, and „Zdejmij” where the slot holds something. […]
- D-464 — How does a rung stand in the game's data? — szczeble
  > A rung stands in the game maps' data as a row of its own that names the map that opens it and gives only those numbers of the map's data in which the rung differs from that map — the grid, the entrance, the ambient temperature, the game minutes to enter a tile, the density, stock and renewal of a resource, the chance and cooldown of an attacker, the solving condition and the caps of what is carried in and out — […]
- D-466 — Where does a new map stand in the order of the game maps' data? — kolejność map; lista dostaje dwie nowe, żleb i żleb II
  > A new map stands in the order of the game maps' data right after the last map that the map opening it already opens and after the line of rungs (D-465) that grows from that last map, and, where the map opening it opens no map yet, right after the map opening it. […]
- D-467 — Where does the player read the wear of a piece of the gear and of a flint? — zużycie osełki czytane jak krzesiwa; kilof w ręce liczy użycia, nie ciosy
  > The player reads how many blows the weapon in the main hand of a character has left out of the limit its data give, in the form „{Przedmiot} — {n}/{limit} ciosów”, such as „Tłuk — 14/20 ciosów”. […]
- D-469 — Which items are single pieces with numbers of their own? — rzeczy sztuka po sztuce, znak ostrzenia; kilof i osełka
  > The game's data say of each kind of item whether it is counted or kept piece by piece. A piece of a kind kept piece by piece carries numbers of its own, so that two swords are two different swords; a counted item, such as a stick or a berry, is a count of pieces alike, beside which a map run on a map that asks for pieces of that item made there keeps how many of them were made there (D-136). […]
- D-472 — How do the maker's skill and chance set a number of a piece at its making? — losowanie i premia za poziom wytwórcy; stąd liczba prób kilofa; osełka ma liczbę stałą
  > The number the game's data give a kind kept piece by piece is the centre of an interval, and chance draws the number of the piece within it, the width of the interval standing in the game's data. Each level above the first, up to the fourth, of the character skill that the making of the item grows moves the interval up by a bonus that stands in the game's data, and no higher level moves it, so […]
- D-474 — In what order do the chest and the backpack keep pieces, and which piece does the game take where it picks? — którą sztukę gra bierze pierwszą
  > The chest and the backpack keep the pieces of a kind kept piece by piece in the order they came into them, a piece that comes in taking the last place, and where the game itself picks a piece of such a kind it takes the first: at „Zabierz” (D-179), at the refill of an empty slot of the gear (D-457), at „Załóż — {rzecz}” (D-458) and at „Wyrzuć — {rzecz}” (D-484). At „Wynieś” the pieces that came […]
- D-477 — How does the balance instrument bring out the stock of a program's list „Zabierz”? — zapas w pomiarze
  > In its mode `progression` the balance instrument brings out the stock of a program's list „Zabierz” by manual runs of solved candidate maps through the game's own functions: for each candidate, runs of its map by its best reference program from an empty chest until the chest holds the list or the bound of stock runs is reached, the stock being the attempt that holds the whole list with the fewest runs, the earliest […]
- D-479 — Which character skill do the making and the use of an item grow? — co rozwija robienie i używanie rzeczy
  > The making and the use of an item grow the character skill of its kind — food „Jedzenie”, healing „Opatrywanie małych ran”, fuel „Wytwarzanie ogniska” and the use of a weapon „Walka bronią jednoręczną” — and the making of weapons, of tools and of clothing grows three character skills, one for each of these kinds, which stand among the predispositions of the craftsman and not of the mage. […]
- D-484 — What does „Wyrzuć — {rzecz}” do? — „Wyrzuć” na mapie, która liczy sztuki
  > „Wyrzuć — {rzecz}” is an ordinary action of the character, carried out outside combat, that takes 1 game minute and takes one piece of its item out of the backpack, never out of the gear. The piece is lost: it is left on no tile and goes into no chest. Where the backpack holds no piece of the item, the program passes over a rule with „Wyrzuć — {rzecz}” and picks a later one.
- D-485 — How many rungs does a line of rungs have that grows from a wall or from a map with a new rule? — jeden do trzech szczebli
  > A line of rungs (D-465) that grows from a wall, or from a map that brings a new rule into its solving condition (D-448), has from one to three rungs.
- D-495 — What are the curves of practice of the twenty-one character skills? — drzewa umiejętności
  > The twenty-one character skills give a level and a point at each of these amounts of practice: „Zbieranie małych przedmiotów” at 30, 80, 160, 280, 450, 680 and 980; „Wytwarzanie ogniska” at 20, 55, 110, 190, 300, 450 and 650; „Rzucanie czaru Płomyk” at 2, 6, 14, 30 and 60; „Eksploracja” at 15, 45, 100, 200, 340, 540 and 820; „Walka bronią jednoręczną” at 15, 40, 100, 300, 550 and 870; „Kopanie” at 10, 30, 60 and […]
- D-496 — At which level of its skill does the tier of each branch open? — poziomy gałęzi; tu wchodzą poziomy nowego drzewa
  > Each branch stands in the tier of the level of its character skill given after its name: „Eksploracja” holds „Wprawny krok” 1, „Długi krok” 2, „Zwiad” 5 and „Czujny krok” 7; „Zbieranie małych przedmiotów” „Wprawne oko” 1, „Pełna garść” 4, „Obchód” 4 and „Zwinne palce” 6; „Wytwarzanie ogniska” „Oszczędne dorzucanie” 1, „Zgrabna konstrukcja” 2 and „Szybkie dorzucanie” 6; „Jedzenie” „Szybki posiłek” […]
- D-540 — Which figure does the scene show? — co postać ma w ręce na scenie; kilof widać jak broń
  > The scene shows the character of the map run by the frames of its archetype, which the game's data name for each archetype. What the decisions of the foundation give the mage as the figure of the scene, of the picture band of Siedziba and of the screen Postać — where it goes for an action, how it walks, what stands over its head, where it stands in the frame — holds for the figure of every […]
- D-561 — How does a flint wear, and how do „Naostrz” and „Załataj” give wear back? — „Naostrz”, dziś tylko toporek w kieszeni i tylko kamieniem
  > Each finished „Skrzesaj” takes one use from the flint of the backpack that it takes, the first of them to come there (D-23), and a flint whose borne uses reach the uses it withstands breaks and leaves the backpack. With the branch „Oszczędne krzesanie” bought, chance decides whether a finished „Skrzesaj” takes no use, by the chance its ranks give (D-562), from a random generator of its own (D-22).
- D-562 — What do the branches of the craftsman's four trees give, and at what prices? — gałęzie i ceny; „Wytrzymałe narzędzia” nie działają na osełkę
  > Each rank of a branch of „Wytwarzanie broni” gives the effect below, and the ranks of a branch cost the points listed, in order: „Mocne wiązanie” +5 blows that a weapon the game's data mark for binding withstands, prices 1, 1, 2; „Naprawa”, which opens „Napraw — {rzecz}” (D-145), price 3; „Ostra krawędź” +2 damage of every weapon made, price 2.
- D-601 — Where do the variants of a drawing wait, and when do they go? — warianty rysunków
  > Until the human chooses, the variants of a drawing stand in `assets/sprite-variants/`, outside `assets/sprites/`, and the present drawing stays in the game.
- D-622 — How does a landscape stand in the game's data, and what does a layout keep clear? — dwa nowe układy, po jednym na mapę
  > A layout belongs to one kind and to one map, and no two maps of one kind have the same elements in the same places. […]
- D-770 — Does every tree of a character skill have a branch that is no number? — gałąź, która nie jest liczbą
  > Every tree of a character skill has at least one branch that is no number, one that the screen Postać shows with no „teraz → po kupnie” (D-199), after which a program is written otherwise and not only better.
- D-982 — From which maps, and by whose runs, does the balance instrument take the stock of a measured map? — z których map zapas
  > A map measured only with characters of other archetypes than the mage is neither a candidate map nor a supplier for a map measured with the mage (D-438). A candidate or a supplier measured with the archetype of the measured map's character runs with a character of that archetype and the best program for it, and any other with the archetype it is measured with.

- Niezmiennik `trip-plan-progress` (`foundations/invariants.md`) — zmiana samego planu wyprawy nie rusza liczników; dochodzi licznik wydobytych sztuk
  > Editing or discarding changes to the copy's trip plan alone leaves the run's streak, count of beaten attacks, count of pieces made on the map (D-136) and program-rule firing counts as they stood.

## Settlements to record

Candidates: 9 shown, 9 accepted — 2026-12-26

Kto przyjął wiersze:

- K1, K2, K4, K7 i K9 — doradca dnia za Mariusza („7 a”), a Mariusz potwierdził je 2026-12-26 na podstawie skrótu, nie czytając tabeli („2. a”).
- K3 — tak samo, a potem zawężony: dzisiejsze mapy maga wyłączył Mariusz („2. … wybrał bym b”), późniejsze szczeble i brzmienie rozstrzygnął doradca dnia, bez potwierdzenia Mariusza (Q5).
- K5, K6 i K8 w brzmieniu z tabeli — doradca dnia za Mariusza („3 a”, Q11), **niepotwierdzone przez Mariusza**. To, że osełkę wnosi się na żleb, a na odkrywkę nie, wybrał sam Mariusz („1. c”, Q9).

Dwa wiersze dzielą się między zadania. Z **K6** to zadanie zapisuje dane żlebu i żlebu II, a zakazy odkrywki zapisuje zadanie 15. **K7** to zadanie zapisuje dla żlebu i żlebu II, a zadanie 15 rozszerza ją na odkrywkę, gdy pomiar ją tam potwierdzi. Drogi niewybrane stoją pod pytaniami, które nazywa kolumna *Source*.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| K1 | Rudę odłupuje się tylko czynnością „Odłup” z kilofem w ręce; każda próba, także chybiona, tępi kilof. | decision | pytanie 1 (Q8); To do 1–3 | „Zbierz — ruda” gołą ręką |
| K2 | Wydobyta ruda liczy się, póki postać ją ma; zmiana programu zeruje licznik. | sentence of D-136; sentence of D-131; sentence of D-302; sentence of D-484; invariant (`trip-plan-progress`) | Q4, Q5 | licznik wszystkiego, co wydobyto |
| K3 | Materiał brany tylko wydobyciem i rzeczy zrobione z niego wprost albo przez inne rzeczy liczą się w pomiarze każdej mapy maga oprócz tych, których dane mówią, że się na nich nie liczą, a są to tylko Las — wataha, Las — matecznik, Las — jar, Martwa strefa i ich trudniejsze odmiany. | sentence of D-438; sentence of D-982 | Q5; To do 8 | zapas bez rzeczy rzemieślnika albo bez rzeczy z półproduktów; dzisiejsze mapy maga mierzone z rzeczami z rudy |
| K4 | Drzewo „Wydobycie”: gałęzie, ceny, progi, „Rozłupanie” z kilofem, któremu zostało co najmniej 20 użyć. | decision; sentence of D-495; sentence of D-496 | pytanie 3 (Q3); To do 4 | gałęzie z samych liczb; rozłupanie każdym dobitym kilofem |
| K5 | Pierwszą rzeczą z rudy jest osełka. Przy „Naostrz” zastępuje kamień i starcza na stałą liczbę ostrzeń, której nie zmienia ani los, ani umiejętności wytwórcy. | decision; sentence of D-469; sentence of D-562 | pytanie 4 (Q1), Q11; To do 5 | „Wytrzymałe narzędzia” wydłużające osełkę z 4 do 19 ostrzeń |
| K6 | Mapy z rudą nie wpuszczają w plecaku rudy ani kilofa, a odkrywka także kamienia i osełki. Sznur wpuszczają wszystkie, kamień i osełkę tylko żleb. | data or code: dane map | pytanie 2 (Q2), Q9, Q11; To do 7; D-187 | osełkę wniesioną na odkrywkę, która odbiera jej pytanie |
| K7 | Na mapie z rudą ostrzenie wygrywa z brakiem ostrzenia i z robieniem nowych kilofów przy równych miejscach w plecaku, dla postaci bez gałęzi „Wydobycia”, a z „Rozłupaniem” po obu stronach także; z brakiem ostrzenia wygrywa przy każdej gałęzi kupionej osobno i przy „Bogatej żyle” z pełnymi „Wytrzymałymi narzędziami”. | decision | pytania 2 i 3 (Q2, Q3); *Acceptance criteria* | mapę, na której ostrzenie nic nie daje |
| K8 | „Ostrzenie” działa na toporek w kieszeni i na kilof w ręce, każdy z własną liczbą oddanych użyć. „Naostrz” zużywa najpierw kamień z plecaka, a po osełkę z plecaka sięga dopiero, gdy kamienia nie ma. | sentence of D-451; sentence of D-469; sentence of D-561; sentence of D-562 | To do 3 i 5, Q11 | osobną gałąź do kilofa; osełkę zużywaną przed kamieniem |
| K9 | Kilof nosi się w ręce głównej, choć nie jest bronią, więc wchodzi jeden. | sentence of D-456; sentence of D-457 | pytanie 1 (Q8); To do 3 | kieszeń, jak toporek |

Brzmienie, które K5, K6 i K8 zastąpiły:

- K5: „Pierwszą rzeczą z rudy jest tłuk z rudą, słabszy od broni z pieca.”
- K6: „Mapy z rudą nie wpuszczają kilofa w plecaku; kamień i sznur wpuszczają.”
- K8: „„Ostrzenie” działa na toporek w kieszeni i na kilof w ręce, każdy z własną liczbą oddanych użyć.”

## Out of scope

- „Zbocze — odkrywka” i jej szczebel, ich programy wzorcowe, strojenie i pomiar — zadanie 15; tutaj odkrywka jest tylko w próbie cen (To do 12).
- Piec, praca przy nim, jej drzewo i rzeczy z pieca — zadanie 13.
- Broń z rudy bez pieca — Mariusz wybrał osełkę (pytanie 4).
- Magiczne wydobycie dla maga — odłożone, nie odrzucone (`zadanie_magiczne_wydobycie_maga_loop2.md`).
- Nowe mapy maga, które pytają o rzeczy z rudy — zadanie 10.
- Liczby map stojących już w grze i liczby toporka.
- Druga ruda, twardsza skała, rozbieranie rzeczy na części.

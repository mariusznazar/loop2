---
title: "Zaklinanie — mag zaklina egzemplarz przedmiotu, który zrobił rzemieślnik"
status: draft
created: 2026-12-22
updated: 2026-12-24
tags: [zadanie, loop2]
related: ["a note of the author's backlog", "a note of the author's backlog", "a note of the author's backlog"]
---

# Zaklinanie — mag zaklina egzemplarz przedmiotu, który zrobił rzemieślnik

Status: ready for cycle
Project relation: plan item: plan_projektu_3_loop2.md — zaklinanie
Defect introduced by: none

## Description

### Need

- Cel zadania w planie (wiersz 8, plan sha256 c91aad3389f0): „Mag zaklina egzemplarz przedmiotu, który zrobił rzemieślnik, nową umiejętnością ze swoich predyspozycji, a zaklęty egzemplarz zachowuje to, co dało mu zaklęcie, i daje w przejściu więcej niż ten sam egzemplarz niezaklęty, a przyrząd balansu mierzy mapy także z zaklętymi przedmiotami.” Zadanie zależy od zadań 2, 5 i 7; zadanie 7 jest na `main` od commita 6f6a61a5.
- Zadanie niesie pozycję 5 zakresu definicji (zatwierdzonej 2026-12-22, odcisk 7bb02a96): „Zaklinanie przedmiotów — nowa umiejętność maga: mag wzmacnia przedmiot, który zrobił rzemieślnik. Wyczarowywania prostych przedmiotów w projekcie nie ma („na razie faktycznie a”).”
- Dziś mag nie ma żadnej czynności, która dodaje coś do gotowego przedmiotu; czar „Odnów” tylko oddaje zużytej broni część ciosów (D-145).
- Po zadaniu 5 mag nie robi już broni, narzędzi ani ubrań, a zaklinanie dostaje w zamian: „the craftsman makes a piece, the mage strengthens it, so the two archetypes help each other in both directions” (definicja, *Rationale* wpisu „Who enchants a piece of an item?”).
- Służy dwóm miarom sukcesu projektu (definicja, „Success”): „Współpraca dwóch postaci” i „Więcej kombinowania”, której obalenie wymienia wprost zaklęte przedmioty.

### To do

Na odpowiedź nie czeka żadne pytanie. Liczby, nazwy i szczegóły z dopiskiem „propozycja” ustaliło doprecyzowanie z rachunku albo z tego, jak działa dziś podobna rzecz; człowiek przyjął je razem z dokumentem 2026-12-22.

1. Mag ma nową umiejętność „Zaklinanie przedmiotów” (nazwa — propozycja) z własnym drzewem. Stoi wśród predyspozycji maga, za drzewami czarów z zadania 7 (wpis „Who enchants a piece of an item?”; D-120). Wprawę daje każde ukończone zaklęcie, po jednej (D-193), także to, które zastępuje „Płomyk”.
2. Mag zaklina na wyprawie, regułą programu, poza walką (Q2 a), egzemplarz przedmiotu, który zrobił rzemieślnik. Zaklęcie wkłada w rzecz moc czaru, która działa sama (Q1 b) i zostaje przy tym egzemplarzu.
   - Czynności są cztery, każda z celem-przedmiotem: „Zaklnij płomykiem — {broń}”, „Zaklnij żarem — {broń}”, „Zaklnij szronem — {broń}” i „Zaklnij ciepłem — {ubranie}” (propozycja: osobna czynność na moc, bo czynność ma w programie jeden cel, a mag wybiera, co wkłada). Stoją na końcu grupy „Czary” wyboru czynności, w tej kolejności, za „Wielką odnową” z zadania 11 (jego punkt 13 *To do*), a gdy ten cykl scala się pierwszy — za „Odnów” (D-290).
   - Cele: każda broń trzymana w egzemplarzach — dziś tłuk, kamienny nóż, włócznia i nóż z kła — oraz każde ubranie: czapka, trzy kaftany i nogawice. Toporka, krzesiwa, nosidła, sznura i patyka zakląć się nie da (propozycja: moc ma sens tam, gdzie postać walczy albo marznie). Tarczy też nie (Q9 a).
   - Mag zaklina broń, którą trzyma w ręce głównej, jak przy „Odnów” i „Napraw” (D-145), albo ubranie, które ma na sobie; z plecaka niczego nie bierze (propozycja).
   - Egzemplarz niesie jedno zaklęcie. Płomyk ustępuje żarowi i szronowi: broń z płomykiem da się zakląć raz jeszcze jednym z nich. Żar, szron i ciepło zostają na zawsze, a tej samej mocy drugi raz włożyć się nie da, także gdy mag kupił od tego czasu gałąź. Reguła, która tego chce, się nie wykonuje, z powodem „już zaklęte: {rzecz}”, na wzór „już założone: {rzecz}” przy „Załóż” (propozycja: jedną broń zaklina się więc najwyżej dwa razy, a ubranie raz; dwie reguły „Zawsze → Zaklnij” nie zastępują się bez końca i nie nabijają wprawy na jednej rzeczy. Koszt: kto chce szronu zamiast żaru, potrzebuje nowej broni od rzemieślnika).
   - Gdy w ręce głównej nie ma broni, której chce reguła, albo postać nie ma na sobie tego ubrania, powód brzmi „nic do zaklęcia”, na wzór „nic do naprawy” przy „Odnów”. Powody stoją w tej kolejności: „nic do zaklęcia”, „już zaklęte: {rzecz}”, „brakuje 1 × kieł wilka”, a na końcu „brak energii natury: {ma} z {trzeba}” (propozycja; słowa o kle i o energii gra ma już dziś). Słowa obu nowych powodów stoją w kodzie i w testach, a D-380 dostaje samą kolejność, bo spisu słów już w niej nie ma. Przed tymi czterema stoją, jak dziś przy każdej czynności, powody reguły spoza repertuaru postaci: „robi to mag” u rzemieślnika, „gałąź niewykupiona” i „wygaszone na tej mapie” (`judgeRule` w `src/browser/sim/program.ts` pyta najpierw `outsideReason`). Mag bez gałęzi „Żar w broni” i z pustą ręką czyta więc „gałąź niewykupiona”, a nie „nic do zaklęcia”. D-310 stawia niewykupioną gałąź po energii, inaczej niż kod; ta różnica idzie do przeglądu fundamentu, a to zadanie nie zmienia ani tej kolejności w kodzie, ani D-310.
   - Każda z czterech czynności ma w danych ikonę, tytuł ikony i jedno zdanie opisu (`src/browser/sim/data/actions.ts`, pola `icon`, `iconTitle`, `description`). Propozycja, wszystkie z game-icons.net, autor Lorc, CC BY 3.0, przygotowane i wpisane w podziękowania jak ikony zadania 7 (jego punkt 2 *To do*):

     | Czynność | Ikona | Opis |
     |---|---|---|
     | „Zaklnij płomykiem” | „Candle flame icon” (`https://game-icons.net/1x1/lorc/candle-flame.html`) | „Długi czar, który wkłada w broń płomyk: raz na walkę oślepia on stworzenie i osłabia jego cios.” |
     | „Zaklnij żarem” | „Flaming arrow icon” (`https://game-icons.net/1x1/lorc/flaming-arrow.html`) | „Długi czar, który wkłada w broń żar: raz na walkę podpala on stworzenie.” |
     | „Zaklnij szronem” | „Ice spear icon” (`https://game-icons.net/1x1/lorc/ice-spear.html`) | „Długi czar, który wkłada w broń szron: raz na walkę zabiera on stworzeniu turę.” |
     | „Zaklnij ciepłem” | „Sun icon” (`https://game-icons.net/1x1/lorc/sun.html`) | „Długi czar, który wkłada w ubranie ciepło: grzeje ono na początku wyprawy.” |

     Pasek stanu: „Zaklina”. Pytanie o cel: „Co zakląć?”. Pod celem nie ma uwagi o plecaku, jak przy „Odnów” (D-306). Postać zostaje na miejscu (D-318).
   - Zaklinanie trwa długo, a napaść je przerywa i praca przepada (dopisek Mariusza do Q2). To zwykła zasada gry, bez nowego mechanizmu: napaść kończy każdą czynność w toku (D-20), a energia i sztuki schodzą dopiero z jej końcem, więc przerwane zaklinanie kosztuje sam czas. Tak samo działa „Wielka odnowa” z zadania 11: wspólny wzór opisuje punkt 16 *To do* dokumentu `galezie_nie_liczbowe_loop2.md`, a minuty, energię i granicę każda czynność ma własne. Granicą zaklinania, która działa także na mapie bez napaści, jest kieł.
   - Cena (Q8 b): **1 kieł wilka, 40 energii natury i 60 minut gry**, ta sama dla każdej z czterech czynności, także gdy żar albo szron zastępuje płomyk. Godzina zabiera 36 sytości, więc kto zaczyna poniżej 66, kończy głodny i traci serię; na mrozie wymaga też ognia.
     - Kieł i energia schodzą razem w ostatniej minucie, razem ze skutkiem. Na początku gra sprawdza tylko, czy postać je ma. Napaść w trakcie zabiera więc sam czas, a kieł zostaje w plecaku (D-20, D-71).
     - Ubranie zużywa się także w minutach zaklinania (D-481). Gdy pęknie w trakcie, czynność kończy się bez skutku: kieł i energia zostają, a wprawa nie rośnie. Tak samo działa „Załataj” z zadania 5 (`wytwarzanie_rzemieslnika_loop2.md`, punkt 12 *To do*). Reguła rusza mimo to i o małej wytrzymałości nie uprzedza (propozycja; koszt: przepada do godziny gry).
     - Kieł musi leżeć w plecaku. Trafia tam ze skrzynki przez listę „Zabierz” planu wyprawy (D-179) albo prosto z wilka pokonanego w tym przejściu (D-480). Na mapę, która nie pozwala nic wnieść (Las — matecznik), kieł ze skrzynki nie wejdzie. Nowej drogi dla kła nie ma.
     - Edycja reguły pokazuje cenę przy czynności, bo nie zależy ona od celu: „Zaklnij płomykiem (1 kieł wilka, 40 energii natury)” (D-363). Karta czynności w Wiedzy ma „Czas: 60 min” i „Zużywa: 1 kieł wilka, 40 energii natury” (D-416).
     - Opis kła w danych, dziś „Ostry kieł, materiał na nóż.”, brzmi: „Ostry kieł, z którego robi się nóż i którym mag wiąże zaklęcie z rzeczą.” (propozycja; bez liczby i bez pochodzenia, D-487).
   - „Zaklnij płomykiem” odkrywa pierwsza wytworzona broń z listy celów, „Zaklnij ciepłem” — pierwsze wytworzone ubranie; z pierwszą z nich wchodzi do Zrozumienia drzewo, a z drzewem „Zaklnij żarem” i „Zaklnij szronem” (D-195) (propozycja).
3. Zaklęty egzemplarz daje w przejściu więcej niż ten sam niezaklęty, w rękach każdej postaci, także rzemieślnika (cel zadania w planie; D-120):
   - **Broń, każda moc:** działa raz na walkę, zwykle przy pierwszym ciosie „Uderz” zaklętą bronią, po obrażeniach ciosu, gdy stworzenie jeszcze żyje, także gdy broń od tego ciosu pęka. Liczy się tylko moc, która zadziałała (Q12 a): po niej druga zaklęta broń drugiej mocy w tej walce nie daje, a gdy moc pierwszej tylko czekała, moc drugiej działa i to ona zużywa ten jeden raz.
   - **Płomyk** — pierwsze zaklęcie, od początku drzewa: ogień oślepia stworzenie, więc jego najbliższy cios zadaje 4 obrażenia mniej (liczba i skutek — propozycja). Gdy stworzenie w swojej turze nie bije, bo robi unik albo traci turę, osłabienie czeka na jego najbliższy cios; schodzi z tym ciosem także wtedy, gdy cios i bez niego nic by nie zabrał, a z końcem walki przepada. Płomyk działa z chwilą ciosu, który go niesie: czeka wtedy osłabienie, a nie moc, więc druga zaklęta broń w tej walce już nic nie daje. Zasada, że moc czeka, płomyka nie dotyczy, bo jego osłabienie nie mija z turą, tylko zostaje do najbliższego ciosu stworzenia. Dodatkowe obrażenia zamiast tego nie wystarczały: 6 obrażeń nie zmieniało niczego w 6 z 12 par broni i stworzenia, a 4 mniej w ciosie pomaga w każdej (rachunek w *Context*).
     - Płomyk dodaje się do osłabienia, które już czeka z „Odskocz”, „Parowania” albo „Podcięcia”, ale **sam nigdy nie zbija ciosu do zera**: cios, który po tamtym osłabieniu zabiera jeszcze co najmniej 1, po płomyku też zabiera co najmniej 1 (Q11 a). To wyjątek od zasady z punktu 10 zadania 7, że czeka jedno osłabienie, silniejsze: płomyk żadnego nie zastępuje i żadne nie zastępuje jego.
     - Kolejność odejmowania: czekające osłabienie, płomyk, tarcza, na końcu „Kopnij w łapę” z zadania 11 (jego punkt 4 *To do*). Tarcza odejmuje swoje jak dziś, więc razem z nią cios może spaść do zera. Przykład, cios wilka 7: „Parowanie” 4 → 3, płomyk 4 → 1, tarcza 2 → 0.
   - **Żar** — stworzenie płonie: 5 obrażeń na turę przez 4 jego tury. Mocniej niż czar „Żar” (3 na turę przez 4 tury), bo przy 3 szron byłby z każdą bronią rzemieślnika co najmniej tak dobry (rachunek w *Context*).
   - **Szron** — stworzenie traci jedną turę, najbliższą. W kodzie to spowolnienie z zadania 7 na jedną turę stworzenia (`slow`, `turns: 1`), więc ta sama tura je zaczyna i kończy. „Kruchy lód” nic do niego nie dodaje, bo stworzenie otrząsa się, zanim mag rzuci następną „Iskrę”.
   - Żar i szron w broni to te same skutki, które wnosi zadanie 7 (D-140, D-580; `LastingEffects` w `src/browser/sim/combat-spells.ts`), z własnymi liczbami: czyta je „Podsycenie”, ich obrażenia liczą się jak cios, a gałęzie drzew „Żaru” i „Szronu” liczb w broni nie zmieniają. Moc czeka, gdy stworzenie jest już pod skutkiem, który zabiera to samo: żar — póki ono płonie, szron — póki jest spowolnione albo ogłuszone „Zawieruchą” (Q13). Moc, która czeka, nie jest zużyta: działa przy pierwszym ciosie tą samą bronią po ostatniej turze tego skutku. Gdy ta broń wcześniej pęknie albo poleci rzutem, jej moc przepada, ale jedna moc na walkę zostaje dla drugiej zaklętej broni. Przykład: mag rzuca „Zawieruchę”, niedźwiedź traci turę, cios tłukiem ze szronem (szron czeka), niedźwiedź traci drugą turę, cios (szron działa), niedźwiedź traci trzecią turę. Zasada zadania 7, że turę zabraną przez oba skutki stworzenie traci raz, zostaje bez zmian. Po czarze „Szron” bez gałęzi, który trwa 2 tury stworzenia: niedźwiedź traci turę, cios (szron czeka), niedźwiedź bije i otrząsa się, cios (szron działa), niedźwiedź traci turę. Żar na ogłuszonym stworzeniu nie czeka, bo ono płonie także w turze straconej. Póki trwa skutek z broni, tego samego czaru rzucić się nie da, a reguła z nim dostaje powód „trwa walka” i program bierze następną, jak przy samym czarze (D-582; `combatRefusal` w `src/browser/sim/program.ts` pyta tylko, czy skutek trwa, więc obejmuje i ten z broni).
   - **Ciepło** — ubranie grzeje ciało o 0,1 °C na minutę, jak „Otulina”, przez pierwsze 60 minut wyprawy (90 z „Dłuższym ciepłem”), póki postać je nosi. Czas liczy się od początku wyprawy, więc zdjęcie i ponowne założenie jej nie odnawia. Ciepło dwóch ubrań się nie sumuje — grzeje, póki trwa dłuższe z nich — ani nie dodaje do „Otuliny”, której minuty płyną wtedy jak zwykle (propozycja).
   - Działanie mocy nie daje wprawy żadnemu drzewu czarów. „Odnów”, „Napraw” i „Załataj” zaklęcia nie ruszają (propozycja).
   - Rzut bronią z zadania 11 liczy się jak cios tą bronią: moc działa, jeśli w tej walce żadna moc z broni jeszcze nie zadziałała, a stworzenie przeżyło rzut; akapit walki pisze ją tym samym zdaniem, a zaklęcie przepada razem z bronią. Dopisuje to ten cykl, który scala się drugi (propozycja).
4. Martwa strefa (Q10 a): „Zaklinanie przedmiotów” dochodzi do umiejętności, które mapa wygasza, a na mapie, która je wygasza, nie działa też moc w rzeczach, u każdej postaci, w broni i w ubraniu. Egzemplarz ją zachowuje i na innej mapie działa ona znowu. Gracz czyta to w trzech miejscach (miejsca i słowa — propozycja):
   - Strona mapy, sekcja „Odbiera”: „gasi: Zaklinanie przedmiotów” pojawia się samo, jak przy każdej wygaszonej umiejętności, a po liniach „gasi:” dochodzi linia „zaklęte rzeczy działają tu jak zwykłe”, też w roli `warning` (D-327). Bez niej gracz rzemieślnika nie wie, że mapa dotyczy i jego.
   - Ekran wyprawy na takiej mapie, plakietka broni w ręce: po mocy stoją słowa „tu nie działa”, np. „tłuk w ręku (Tłuk — 16/22 ciosów, 14 obrażeń, szron tu nie działa)”. Plakietka się łamie, więc mieści się przy 360 px. Skrzynka i ekran Postać tych słów nie mają, bo nie mówią o jednej mapie. Noszone ubranie nie ma na ekranie wyprawy żadnej plakietki (D-467), więc o nim mówi tylko strona mapy.
   - Reguła „Zaklnij” ma tam powód „wygaszone na tej mapie”, który gra już zna (D-310).
5. Drzewo „Zaklinanie przedmiotów” ma rzędy otwierane poziomem umiejętności (Q5), punkty ze wszystkich poziomów kupują około dwóch trzecich drzewa (Q6), a dwie gałęzie nie są liczbą (Q7). Treść — propozycja: progi 1, 3, 6, 10, 16, 24 → 6 punktów, drzewo kosztuje 9 → 67 %. Progi są niskie, bo każde zaklęcie to długa czynność z ceną, a jedna rzecz daje najwyżej dwie wprawy.
   - od poziomu 1: „Mocniejszy płomyk” — ceny 1, 1 — cios po płomyku słabszy o 1 więcej na stopień; opis „Płomyk w broni mocniej osłabia cios stworzenia”; podgląd „4 obrażenia mniej → 5 obrażeń mniej”. Każdy stopień oszczędza 1 zdrowia w każdej walce, w której stworzenie bije po pierwszym ciosie postaci, a płomyk z całą gałęzią nigdzie nie jest lepszy od szronu.
   - od poziomu 2 (1 wprawy): „Dłuższe ciepło” — cena 1 — ciepło ubrania działa o 30 minut dłużej; opis „Ciepło w ubraniu trwa dłużej”; podgląd „60 min → 90 min”.
   - od poziomu 3 (3 wprawy): „Żar w broni” (nie jest liczbą) — cena 2 — otwiera „Zaklnij żarem — {broń}”; opis „Pozwala zakląć broń żarem, który podpala stworzenie”.
   - od poziomu 4 (6 wprawy): „Szron w broni” (nie jest liczbą) — cena 2 — otwiera „Zaklnij szronem — {broń}”; opis „Pozwala zakląć broń szronem, który odbiera stworzeniu turę”.
   - od poziomu 5 (10 wprawy): „Tańsze zaklinanie” — ceny 1, 1 — każde zaklinanie tańsze o 5 energii natury na stopień (rodzaj skutku „tańszy czar”, `spellEnergy`); opis „Zaklinanie kosztuje mniej energii natury”; podgląd „40 energii natury → 35 energii natury”. Czasu nie skraca żadna gałąź: przy 40 minutach napaść nie przerwałaby zaklinania zaczętego zaraz po walce na żadnej mapie poza jedną.
   - Liczby mocy biorą się z gałęzi, które mag ma w chwili zaklinania, i egzemplarz je zachowuje, jak przy wytworzeniu (D-473). Mag nie musi mieć kupionego ani umieć rzucić czaru o tej samej nazwie.
   - Opisy gałęzi stoją w danych (D-199) i trzymają słowa opisów, które już tam są, np. „Iskra kosztuje mniej energii natury” (`src/browser/sim/data/skills.ts`), bez kropki na końcu (brzmienia — propozycja).
   - Obie gałęzie, które nie są liczbą, stoją na ekranach Postać i Wiedza bez „teraz → po kupnie” i bez kafelków stopni (D-199, D-416).
6. Gracz widzi zaklęcie słowami egzemplarza, wszędzie tam, gdzie stoją jego liczby (D-467, D-471, D-475), bez nowego znaku na kaflu i bez nowej barwy (propozycja): „Tłuk — 16/22 ciosów, 14 obrażeń, płomyk 4”, „…, żar 5 na turę”, „…, szron”, „Kaftan ze skóry — 480/900 min, −26 % chłodu, ciepło 60 min”. Te 60 minut to cały czas ciepła na wyprawę, nie to, co z niego zostało; resztę pokazuje komórka temperatury.
   - Akapit walki pisze moc osobnym zdaniem po ciosie: „Płomyk z broni oślepia niedźwiedzia”, „Broń podpala niedźwiedzia”, „Broń mrozi niedźwiedzia”; dalsze tury płonięcia, turę straconą i koniec skutku pisze zdaniami zadania 7, więc po szronie z broni stoi „Niedźwiedź grzęźnie w szronie”, a po nim „Niedźwiedź otrząsa się ze szronu”, a po ostatniej turze żaru „Niedźwiedź gaśnie” (jego punkt 5 *To do*). Gdy moc czeka, akapit nic o niej nie mówi. Gdy broń od tego ciosu pęka, zdanie mocy stoi zaraz po ciosie, a pęknięcie ma dalej osobny wpis kroniki po akapicie (D-340) (brzmienia — propozycja; odmiana nazwy stworzenia stoi w danych). Osłabiony cios pokazuje swoją mniejszą liczbę, jak dziś.
   - Dopisek pod temperaturą, póki grzeje ubranie: „ciepłe ubranie {n} min”, z minutami do końca ciepła; gdy ubraniu zostało mniej minut wytrzymałości, {n} to te minuty, jak przy „bez ognia {n} min” (D-337), a z dwóch ciepłych ubrań liczy się to, które będzie grzać dłużej. Stoi zaraz po dopiskach Otuliny, więc gdy działają obie, gracz czyta Otulinę. Obwódka komórki temperatury jest wtedy bursztynowa, jak przy ogniu i Otulinie (D-337, D-509) (propozycja: bez tego przez pierwszą godzinę stałoby „bez ognia {n} min”, a ciało by się grzało).
   - Objaśnienie temperatury (D-450) dostaje, póki grzeje ubranie, zdanie „Ciepłe ubranie ogrzewa ciało o 0,1 °C na minutę, jeszcze przez {n} min.”, z tym samym {n}. Stoi po zdaniu o ognisku, a przed zdaniem o ciepłym posiłku z zadania 11. Pod Otuliną zdania nie ma, bo ciepła się nie sumują, a na mapie, która ciała nie chłodzi, też nie (propozycja: bez niego objaśnienie podawałoby samo stygnięcie „w tym, co postać ma na sobie”, choć to ubranie grzeje; zadanie 11 robi tak samo przy posiłku).
7. Zapis gry. Wersja zapisu rośnie o jeden od tej, którą zastanie cykl, a starszy zapis przechodzi do niej według reguły „Co robi autor zmiany kształtu zapisu” z dokumentu `zadanie_loop2_postac_i_programy_miedzy_wersjami_zapisu.md` (ten sam katalog, *Context*). Reguła stoi już w `guidelines/coding-saved-game.md`. Na `main` przy 6f6a61a5 wersja to 29 (`SAVED_GAME_VERSION`); cykl podnosi tę, która jest na `main` tuż przed scaleniem. Dla tego zadania wynika z reguły:
   - **Zaklęcie w egzemplarzu** (rodzaj mocy i jej liczba) — czytnik je przenosi razem z egzemplarzem, gdziekolwiek ten leży: w skrzynce, w wyposażeniu i w plecaku wyprawy, która się przy tym kończy. Egzemplarz z zapisu, który tego pola nie ma, jest niezaklęty. Zła wartość zaklęcia zabiera ten jeden egzemplarz, jak zła liczba w nim, a postać zostaje. Czytnik składa dziś egzemplarz tylko z rodzaju, liczb i zużycia (`carriedPiece` w `src/browser/sim/carried-team.ts`), więc bez dopisania tego pola zaklęcie przepadłoby bez słowa. Pole dopisuje się też w ścisłym wczytaniu (`piece` w `saved-game.ts`) i w `copyPiece` (`character.ts`), które kopiuje osobno tylko liczby, oraz w `samePiece` (`pieces.ts`), które porównuje dziś tylko rodzaj, zużycie i liczby. Bez tego ostatniego broń zaklęta w wyprawie bez żadnego ciosu wracałaby niezaklęta, a kieł by przepadł: `teamAtRunEnd` (`gear.ts`) uznałby, że wyposażenie się nie zmieniło, i zostawił postaci dawny egzemplarz. Pilnuje tego test: broń zaklęta w wyprawie bez walki jest po jej końcu zaklęta u postaci. Gdy pole jest nieobowiązkowe jak `madeHere`, cykl poprawia w `guidelines/coding-saved-game.md` zdanie, że `madeHere` jest jedynym takim kluczem.
   - **Moc użyta w ciosie**, w zapisie ostatniego starcia — wymieniona jako pomijana: starcie należy do wyprawy, a trwająca wyprawa i pętle kończą się przy przeniesieniu.
   - **Umiejętność „Zaklinanie przedmiotów”** — mag ze starszego zapisu dostaje ją z wprawą 0 i pustym drzewem. Wprawa i kupione stopnie z zapisu, który już je ma, przechodzą jak przy każdej umiejętności.
   - **Zrozumienie** — „Zaklnij płomykiem”, drzewo, „Zaklnij żarem” i „Zaklnij szronem” dochodzą od razu graczowi, który zna już „Odnów”: dane odkrywają „Odnów” pierwszym wytworzonym tłukiem, a tłuk jest bronią z listy celów. Kto zrobił dotąd tylko inną broń, dostaje je z następną wytworzoną bronią, a gdy wcześniej zrobi ubranie, drzewo, żar i szron przyjdą z „Zaklnij ciepłem” (punkt 2). „Zaklnij ciepłem” przychodzi z następnym wytworzonym ubraniem, także gdy w skrzynce leży już kaftan, bo żadne dzisiejsze odkrycie nie mówi, że gracz zrobił ubranie, a przeniesienie nie domyśla się zdarzeń (propozycja).
     - Dziś czytnik tego nie robi: `revealedByHeld` w `src/browser/sim/completed-understanding.ts` nie uznaje zdarzenia `crafted`, a D-548 mówi, że takiego zdarzenia przeniesienie się nie domyśla. Cykl dopisuje więc jeden przypadek do czytnika i do D-548, na wzór istniejącego „napadło dowolne stworzenie”. Zdarzenie `crafted` nazywa jedną rzecz (`src/browser/sim/data/revelations.ts`), a „Zaklnij płomykiem” odkrywa każda broń z listy celów, więc kształt danych i czytnik obejmują obie postacie zdarzenia: jedną nazwaną rzecz i dowolną z listy. Dowód idzie tylko w jedną stronę: czynność odkrywana jedną nazwaną rzeczą dowodzi tej rzeczy, a więc i każdego zdarzenia, które ta rzecz spełnia; czynność odkrywana dowolną rzeczą z listy nie dowodzi żadnej konkretnej. Przeniesienie wnioskuje to z „Odnów”, więc pilnuje tego test (Q14), także w drugą stronę: „Zaklnij płomykiem” bez „Odnów” nie daje „Odnów”. Gdy ktoś zmieni w danych, co odkrywa czynność poznawaną przez wytworzenie rzeczy, albo doda drugą drogę jej poznania, test nie przechodzi, dopóki autor zmiany nie rozstrzygnie, czy ta czynność dalej dowodzi wytworzenia rzeczy.
   - **Programy** — cztery nowe czynności są nowymi elementami, których starszy program nie ma, więc nic w nim nie przestaje działać.
   - Zadanie niczego z danych gry nie usuwa ani nie przemianowuje, więc nie dopisuje żadnego wiersza ze starą nazwą. Kieł wilka zmienia tylko opis, a ciepło ubrania nie ma pola, bo liczy się z minuty wyprawy.
   - Nowe identyfikatory (cztery czynności, umiejętność, pięć gałęzi) cykl dopisuje do rejestru w `tests/sim/former-names.test.mjs` (D-549), a zapis wersji, która przestaje być bieżąca, zostawia w teście w całości.
8. Przyrząd balansu mierzy mapę z zaklętym przedmiotem (Q4 a). Gdy program wzorcowy nazywa zaklętą rzecz, przyrząd zaklina wyrób, który zrobił z zapasu, jak mag na pierwszym poziomie, bez gałęzi i bez losu. Na każde zaklęcie zużywa z zapasu 1 kieł, więc kieł dochodzi do rzeczy, których szuka zapas programu, tak jak składniki wyrobów po zadaniu 5; bez kła w zapasie zaklęcia nie ma, a program idzie z tym samym egzemplarzem niezaklętym. Dziś wyroby robi `balance/craftwork.mjs`, a program nazywa rzeczy w `REFERENCE_PROGRAM_NEEDS` samym identyfikatorem, więc dochodzi tam sposób nazwania zaklęcia. Energia zapasem nie jest. Umie więc płomyk i ciepło; żaru i szronu nie, bo otwierają je gałęzie.
   - Zadanie dopisuje dwa nowe programy wzorcowe, pisane raz, bez dobierania pod wynik (propozycja). Pierwszy to `forestLairClub` z tłukiem zaklętym płomykiem, dla Lasu — matecznika. Oczekiwany zysk jest mały: 4 zdrowia na niedźwiedziu, 68 zamiast 72, a gdy postać używa po drodze „Ucisku”, 92 zamiast 96 (model, tłuk 12 obrażeń, bez gałęzi walki). Drugi to `slopeRidgeTunic` bez „Drugiej skóry” (zostaje mu „Mocniejsza iskra”), z kaftanem zaklętym ciepłem, dla Zbocza — grani: z „Drugą skórą” Otulina nie mija z czasem, więc ciepło niczego by nie dodało. Oczekiwany zysk to jeden „Otul” mniej na początku wyprawy: 7 zamiast 8 przez 540 minut mapy (model stygnięcia, −20 °C, 26 % ocieplenia). Oba nowe programy dostają swoją mapę w `REFERENCE_PROGRAM_MAPS`.
   - Dziś żaden program nie wynosi kłów, a programy obu wyrębów i Zbocza je wyrzucają. Zadanie zmienia więc w nich jedną rzecz: `forestClearcutMaker` i `forestClearcut2Bandages` wynoszą 1 kieł, a regułę „Zawsze → Wyrzuć — kieł wilka” zastępuje „Mam co najmniej 2 — kieł wilka → Wyrzuć — kieł wilka” (`tests/sim/reference-programs.mjs`: grupa „Łup” stoi raz, we wspólnej funkcji `clearcutMakerGroups`, a `bring` w każdym programie osobno, dziś 4 skóry, w wyrębie II też 3 opatrunki) (propozycja). Kosztuje to 1 z 15 miejsc w plecaku. Innych dzisiejszych programów zadanie nie rusza.
   - Przed pełnym pomiarem cykl sprawdza, że zapas daje kieł razem z resztą: dla `forestLairClub` ze Zbocza II, któremu wyręb II dokłada opatrunki, a dla `slopeRidgeTunic` z wyrębu, z którego są skóry na kaftan. Zapas pochodzi z jednej mapy i najwyżej jej dostawcy (D-477), więc kieł z innej mapy by nie wystarczył.
   - Opis prośby o scalenie podaje dla obu programów wynik z zaklęciem i bez niego, na tym samym egzemplarzu. Brak różnicy w udziale rozwiązanych przejść nie zatrzymuje cyklu, bo zysk może być mniejszy niż rozrzut pomiaru; to, że zaklęta rzecz daje więcej, sprawdza rachunek walki z punktu 9 i test stygnięcia ciała.
   - Na Pustkowiu i w Pustkowiu — legowisku pomiar zaklętych rzeczy nie zobaczy: stoją w danych przed Zboczem, a do mapy spotkania rzemieślnika włącznie przyrząd mierzy bez jego wyrobów (D-438 w brzmieniu z zadania 5). Opis prośby o scalenie mówi to wprost, podaje minuty z rachunku i prosi o ocenę w grze.
9. Rachunek walki na kodzie gry, poza plikami, które śledzi git, jak w punkcie 7 *To do* zadania 7: cztery bronie rzemieślnika × wilk, lis i niedźwiedź × bez mocy, z płomykiem, żarem i szronem, na liczbach, które zostawił cykl zadania 7 (stworzenia i cztery bronie bez zmian; czar „Szron” trwa 2 tury zamiast 4). Sprawdza *Acceptance criteria*; gdy warunek się nie trzyma, cykl zmienia najpierw liczby mocy, a gdy to nie wystarcza, staje w zablokowanej prośbie i pyta. Tabela stoi w opisie prośby. Rachunek sprawdza też płomyk: zmniejsza stratę w każdej parze, w której stworzenie bije po pierwszym ciosie, i nigdzie nie jest lepszy od szronu, a z „Parowaniem” za 4 i bez tarczy cios wilka zabiera dalej co najmniej 1. Sprawdza też, że po „Zawierusze” broń ze szronem zabiera niedźwiedziowi trzecią turę z rzędu (Q13).
10. Przed scaleniem jeden pełny pomiar trybem `progression` przyrządu balansu, w którym każda mapa gry spełnia każdy warunek, bo zadanie dokłada krzywą, rzędy i ceny gałęzi (`AGENTS.md` repozytorium; `.claude/skills/loop2-balance/SKILL.md`, sekcja „Changes that need a full measurement before the merge”). Gdy mapa nie przejdzie, cykl zmienia najmniejszą zmianą liczby, które wnosi to zadanie; liczb map nie rusza. Gdy nie przejdzie wyręb przez kieł, który zostaje w plecaku, albo gdy zmiana liczb nie wystarcza, cykl staje w zablokowanej prośbie i pyta.
11. Fundament dostaje wpis „Who enchants a piece of an item?”, który plan przypisuje temu zadaniu (plan, *Projected entries*), zmiany decyzji z *Decisions in play* i wpisy z *Settlements to record*. Do D-318, która ma już zdanie ogólne, czynności „Zaklnij” się nie dopisuje. Trzy decyzje są prawie pełne, przy granicy 600 słów zdań wiążących: D-337 ma 598, D-144 587, D-477 585. Ich treść z tego zadania idzie więc w większości gdzie indziej, jak mówi *Decisions in play*.
    - D-71 dostaje ciepło ubrania. Gdy zadanie 11 nie jest jeszcze scalone albo tego nie dopisało, ten cykl dopisuje do D-71 także dwie rzeczy, które gra robi już dziś. Pierwsza: noszone ubranie spowalnia stygnięcie ciała, a minuta jego zużycia mija w tym samym kroku. Druga: łup z pokonanego stworzenia wchodzi do plecaka, zanim gra sprawdzi, czy mapa jest rozwiązana. D-480 i D-481 dostają wtedy relację „derives from D-71”. Kodu to nie zmienia, a dzisiejsze zdania D-71 zostają, więc cytaty w testach też. Każda z tych dwóch rzeczy ma mieć test; gdy go nie ma, cykl go dopisuje.
12. Opis prośby o scalenie prosi Mariusza o ocenę w grze, słowami dla kogoś, kto będzie grał:
   - „Tarczy nie da się zakląć. Rozstrzygnął to za Ciebie doradca dnia i możesz to zmienić. Zagraj postacią z tarczą i zaklętym tłukiem i powiedz, czy brakuje Ci zaklętej tarczy. Dodać ją później jest tanio.”
   - „W Martwej strefie zaklęte rzeczy działają jak zwykłe. To też rozstrzygnął doradca dnia i możesz to zmienić. Wejdź tam z bronią zaklętą szronem i powiedz, czy mapa jest przez to ciekawsza, czy tylko zabiera Ci to, co przygotowałeś. Pozwolić mocy tam działać da się łatwo, zabrać ją później trudniej.”
   - „Zaklęcie kosztuje kieł wilka. Powiedz, czy zostają Ci kły na noże, także gdy rzucasz nimi w walce.”
   - „Pełna wprawa w zaklinaniu to 24 zaklęcia: 24 kły, 24 godziny samego zaklinania i co najmniej 12 broni od rzemieślnika. Same kły to na watasze około 65 godzin gry, także w pętli zarobkowej. Powiedz, czy to nie za dużo.”
   - „Zaklęcia nie da się zmienić: tylko płomyk możesz zastąpić żarem albo szronem, a żar, szron i ciepło zostają w rzeczy na zawsze. Powiedz, czy Ci to przeszkadza.”

### Acceptance criteria

- Żar i szron mają swoje miejsce: dla każdej z tych dwóch mocy jest para broń rzemieślnika i stworzenie, w której postać bez gałęzi, bijąc samą bronią o środkowych obrażeniach, traci z nią mniej zdrowia niż z drugą i niż z płomykiem (Q1 b: granica ma zostawić wybór). Sposób sprawdzenia: punkt 9 *To do*.

### Questions to settle

- Q1. Co zaklęcie daje przedmiotowi i na których wyrobach rzemieślnika działa? (Pytanie otwarte planu, część pierwsza i trzecia.)
  - Answer: b — moc czaru w rzeczy. Mag wkłada w broń żar (podpala na 4 tury, mocniej niż sam czar) albo szron (zabiera stworzeniu turę). Granica: raz na walkę, a ubranie grzeje tylko pierwszą godzinę wyprawy. Pierwszym, słabym zaklęciem jest płomyk w broni. Koszt pokazany przy wyborze: osobna moc dla każdego rodzaju rzeczy, trudne wyważenie. Słaby punkt pokazany przy wyborze: mała moc; działa sama, także u rzemieślnika. Zmiana później: c można dołożyć do b, a wycofać b jest drogo. Na których wyrobach — broń i ubranie, punkt 2 *To do* (propozycja).
  - Not chosen:
    - a) mocniejsza liczba — tłuk bije o 3 mocniej; najtańsze, ale program się nie zmienia, a podobne premie daje rzemieślnik.
    - c) czar wyzwalany regułą programu, np. raz na wyprawę — najwięcej nowego w programie, ale czary rzuca wtedy także rzemieślnik; najdroższe.
  - Source: human — Mariusz, 2026-12-22, pytanie 4 paczki `.runs/project-refinement/runda-11-8-9-paczka-mariusz.md`: „b - i można też zacząć od włożenia do broni płomyka z jakimś małym efektem; pytanie tylko jaki byłby koszt takiego zaklinania”. Doradca dnia, tego dnia: „słabym początkiem może być „Płomyk” włożony w broń. Rozważ go jako pierwsze zaklęcie, dostępne przed „Żarem” i „Szronem”.”
- Q2. Gdzie i jak mag zaklina: czynnością programu na mapie czy przyciskiem w Siedzibie?
  - Answer: a — na wyprawie, regułą programu; mag płaci energią natury, a zaklinanie trwa długo i napaść je przerywa. Koszt pokazany przy wyborze: osobna wyprawa albo mniej energii na ogień i walkę; gdy mag zginie, włócznia z plecaka przepada zawsze, a z ręki wtedy, gdy nie ma już wskrzeszenia. Słaby punkt pokazany przy wyborze: mag może wejść na najłatwiejszą mapę z pełną energią, zakląć i wyjść, więc bez dobrze dobranej ceny a jest tylko dłuższą drogą do b. Zmiana później średnio trudna.
  - Not chosen:
    - b) w Siedzibie, przyciskiem — szybko i bez ryzyka, ale omija program, czyli główną zabawę gry; energię mag ma tylko na wyprawie, więc trzeba wymyślić inną cenę i inny sposób zdobywania wprawy.
  - Source: human — Mariusz, 2026-12-22, pytanie 5 tej samej paczki: „chyba a, ale może zaklinanie powinno wymagać jakiś odpowiednich warunków np. dużo czasu co sprawi, że na mapie z częstymi atakami zostanie przerwane”. Doradca dnia, tego dnia: „zaklinanie trwa długo i napaść je przerywa, więc spokojne miejsce jest częścią ceny. To ten sam wzór co przy „Wielkiej odnowie”, użyj jednego. Uwaga na słaby punkt z paczki: na najłatwiejszej mapie nikt nie napada, więc sam czas tam nie wystarczy.”
- Q3. Skąd bierze się siła zaklęcia: z samej umiejętności maga, także z losu, czy z ryzykiem, że się nie uda? (Pytanie otwarte planu, część druga, wobec D-470.)
  - Answer: a — zawsze to samo. „Liczbę dają tylko gałęzie maga: płomyk osłabia cios o 4, 5 albo 6. Gracz wie z góry, co wyjdzie.” Koszt pokazany przy wyborze: każde zaklęcie tego maga jest jednakowe, więc nie ma na co polować. Słaby punkt pokazany przy wyborze: dwaj magowie z tymi samymi gałęziami dają identyczne zaklęcia. Los broni zostaje: rzemieślnik dalej losuje jej obrażenia i ciosy. Cofnięcie tanie.
  - Not chosen:
    - b) liczba losowana w wąskim przedziale, np. płomyk 3–5, żar 4–6 na turę — osobny generator losowy w zapisie i pokusa powtarzania; przy płomyku gracz losu nie poczuje, przy żarze zmienia on stratę w 5 z 12 par, a szron nie ma czego losować. Cofnięcie tanie.
    - c) zaklęcie może się nie udać — po godzinie gry przepada cena, a początkujący mag traci ją najczęściej; ryzyko jest już w napaści. Cofnięcie tanie.
  - Source: human — doradca dnia za Mariusza, 2026-12-22, pozycja R6 paczki `.runs/project-refinement/runda-11-8-paczka-2-doradca.md`: „R6 a, R9 a, R10 a, R11 b.”
- Q4. Czy to zadanie uczy przyrząd balansu mierzyć mapę z zaklętym przedmiotem?
  - Answer: a — tak: gdy program wzorcowy nazywa zaklętą rzecz, przyrząd zaklina wyrób jak mag na pierwszym poziomie, bez gałęzi i bez losu, tak jak zadanie 5 robi same wyroby. Koszt pokazany przy wyborze: więcej kodu i testów przyrządu oraz dopisek do celu zadania 8 w planie. Słaby punkt pokazany przy wyborze: żadna mapa nie pyta o zaklęty przedmiot aż do zadania 10, więc kształt kodu może się okazać nietrafiony. Cofnięcie tanie. Przykład z pytania, legowisko niedźwiedzia, trzeba czytać jako Las — matecznik (punkt 8 *To do*).
  - Not chosen:
    - b) zadanie 10 — liczby zaklęcia wchodzą do gry bez pomiaru, a zadanie 10 niesie naraz pięć map i zmianę przyrządu.
    - c) nikt — mapy zadania 10 mierzy się bez rzeczy, o którą pytają, więc wynik nie powie, co daje zaklęty przedmiot.
  - Source: human — doradca dnia za Mariusza, „o ile on nie powie inaczej”, 2026-12-22, pozycja R7 paczki `.runs/project-refinement/runda-11-8-9-paczka-doradca.md`: „R7 a (z dopiskiem do celu zadania 8 w planie)”.
- Q5. Co czyni drzewo maga głębszym niż dziś? (Pytanie rundy, kanoniczne dla kształtu głębokości w zadaniach 2, 5, 7, 8 i 9.)
  - Answer: b — rzędy otwierane poziomem umiejętności: gałęzie stoją w rzędach, a gałąź wyższego rzędu da się kupić dopiero od podanego poziomu umiejętności; mocne gałęzie, jak dziś „Obchód”, „Zwiad” czy „Czysty płomień”, stoją wysoko. Poziom bierze się z wprawy, a nie z wydanych punktów, więc cofnięcie stopnia nigdy nie zamyka innej gałęzi i działa dokładnie tak, jak mówi przyjęty wpis o cofaniu. Gałąź, na której stoi program wzorcowy mapy, stoi w rzędzie, do którego dochodzi postać, którą przyrząd buduje dla tej mapy („Ucisk”, „Czysty płomień”, „Dłuższa otulina”, „Tańsza otulina”, „Mocniejsza iskra”, „Druga skóra”, a także „Obchód”).
  - Not chosen:
    - a) dłuższe i szersze, bez rzędów: więcej progów i więcej gałęzi albo stopni, każdą gałąź da się kupić od pierwszego punktu — koszt najmniejszy, ale nowy wygląd nie ma czego pokazać poza dłuższą listą.
    - c) rzędy otwierane punktami wydanymi w drzewie, jak drzewa talentów w grach RPG — jak b, a do tego cofnięcie stopnia, który trzyma kupioną wyżej gałąź, trzeba zablokować albo cofać łańcuchem; przyjęty wpis o cofaniu tego nie przewiduje, więc c wymaga zmiany zatwierdzonej definicji i ponownej bramki jej gotowości; cofnięcie później drogie.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-10, odpowiedź na pakiet rundy 1 (`.runs\project-refinement\round-1-package.md`, pozycja „T2 Q1”): „WSZYSTKIE REKOMENDACJE I WSZYSTKIE ODPOWIEDZI Z CZĘŚCI C PRZYJĘTE, POZA: […]” — T2 Q1 nie stoi wśród wyjątków, więc przyjęta rekomendacja b.
  - Przeniesione z: `specjalizacja_w_drzewach_loop2.md` (ten sam katalog), sha256 ca6a23fe8f00, Q1, pytanie kanoniczne dla zadań 2, 5, 7, 8 i 9.
- Q6. Ile całego drzewa kupują punkty ze wszystkich poziomów umiejętności? (Pytanie rundy, kanoniczne dla udziału w zadaniach 2, 5, 7, 8 i 9.)
  - Answer: reguła — cytat wpisu rzutowanego „(new) — Do the points of a character skill buy its whole tree?”: „The points that all the levels of a character skill give buy less than its whole tree: a character specialises in the branches its player picks, so that two characters of one archetype differ by the branches they bought.”; cel — b, około dwóch trzecich drzewa dla postaci, która przeszła ostatni próg; postać przed ostatnim progiem ma mniej punktów, więc kupuje mniej. Względem dziś wszystkie dziewięć drzew, w których dziś jest wybór, kończy luźniej, najmocniej „Opatrywanie małych ran” (29 → około 67 %) i „Wytwarzanie prostych narzędzi” (30 → 67, jeśli zadanie je pogłębia, a według Q4 nie pogłębia), najsłabiej „Zbieranie małych przedmiotów” (56 → 67); ciaśniej robi się w sześciu drzewach z jedną gałęzią, które dziś kupuje się w całości.
  - Not chosen:
    - a) około połowy drzewa — dwie w pełni wyćwiczone postacie mogą mieć prawie rozłączne połowy drzewa, wybór mocno waży, a gracz częściej cofa stopnie; pięć z dziewięciu drzew z wyborem kończy luźniej niż dziś, trzy bez zmiany, jedno ciaśniej.
    - c) bez celu, tylko „mniej niż całe drzewo” — drzewo może skończyć z brakiem jednego stopnia, a wtedy dwie postacie mają prawie to samo drzewo; zadania 5, 7, 8 i 9 nie mają wspólnej miary; nie polecane.
  - Source: reguła — definicja `definicja_projektu_3_loop2.md`, sha256 15ca430f6396, odcisk 46c8f5ca, zatwierdzona przez Mariusza 2026-12-10, wpis rzutowany „(new) — Do the points of a character skill buy its whole tree?”, zdanie wiążące (cytat przyjęty przez człowieka: część C pakietu rundy 1, „T2 Q2”); cel — human, doradca dnia w imieniu Mariusza, 2026-12-10, ta sama odpowiedź na pakiet („WSZYSTKIE REKOMENDACJE […] PRZYJĘTE”), pozycja „T2 Q2”, rekomendacja b; dzisiejsze udziały — fakt kodu, `src/browser/sim/data/skills.ts`, `SKILLS` i `BRANCHES`, przy 432adf8d.
  - Przeniesione z: `specjalizacja_w_drzewach_loop2.md` (ten sam katalog), sha256 ca6a23fe8f00, Q2, pytanie kanoniczne dla zadań 2, 5, 7, 8 i 9.
- Q7. Czy drzewo zaklinania ma mieć gałąź, która nie jest liczbą?
  - Answer: tak; „każde nowe drzewo zadań 5, 8 i 9 dostaje co najmniej jedną gałąź, która nie jest liczbą (koncepcja §4), a doprecyzowania tych zadań projektują po jednej na drzewo, które jej jeszcze nie ma”. Są to „Żar w broni” i „Szron w broni” (punkt 5 *To do*).
  - Not chosen:
    - b) nie, tylko siedem drzew z zadania 11 — nowe drzewa rzemieślnika i zaklinania mogą mieć same gałęzie-liczby, a zasada z koncepcji zostaje dla nich niespełniona; dopisanie później to kolejne zadanie takie jak 11.
    - c) każde z zadań 5, 8 i 9 pyta o to osobno w swoim doprecyzowaniu — trzy razy to samo pytanie, a odpowiedzi mogą się rozjechać.
  - Source: `plan_projektu_3_loop2.md`, sha256 576cc9746853, „Open questions”, pytanie o nowe drzewa zadań 5, 8 i 9, z odpowiedzią człowieka przez doradcę dnia, 2026-12-10; drogi niewybrane: `wytwarzanie_rzemieslnika_loop2.md`, sha256 90a0a2174249, Q13.2.
- Q8. Ile kosztuje zaklinanie: jaki warunek ma poza godziną i energią? (Pytanie Mariusza z odpowiedzi na Q1 i jego „odpowiednie warunki” z odpowiedzi na Q2.)
  - Answer: b — kieł wilka, obok godziny gry i 40 energii natury: „Około 220 minut: 160 na wilka i godzina zaklinania. Kieł bierzesz ze skrzynki, a zaklinasz bezpiecznie na Skraju lasu.” 220 minut dotyczy kła ze skrzynki; kto zaklina na watasze zaraz po walce kłem z tego wilka, mieści godzinę w ciszy i płaci około 160. Pętla zarobkowa robi to za gracza, rzadziej niż co trzy godziny. Zmiana później tania w każdą stronę. Czy kieł starczy też na nóż z kła — tak, rachunek w *Context*.
  - Not chosen:
    - a) wygrana walka (polecana): „Każde stworzenie pokonane na tej wyprawie pozwala zakląć jedną rzecz.” Koszt: „rzecz musi iść z magiem do walki i może przepaść, gdy mag zginie.” Słaby punkt: na 16 mapach godzina zaraz po walce zawsze się udaje.
    - c) nic więcej: „Kolejne zaklęcie co 60–80 minut na Skraju lasu, bez ryzyka. Najprostsze, ale to prawie to samo co przycisk w Siedzibie, tylko dłużej.”
    - Płonące ognisko jako warunek odpadło przed pytaniem: na Skraju lasu patyki leżą wszędzie.
  - Source: human — Mariusz, 2026-12-22, pytanie 1 paczki `.runs/project-refinement/runda-11-8-paczka-2-mariusz.md`: „1b”. Doradca dnia, tego dnia: „pytanie 1 (koszt zaklęcia) b, czyli kieł wilka, obok godziny gry i 40 energii. […] Do sprawdzenia przy b: kieł bierze się też na nóż z kła, więc policz, czy zaklinanie i nóż nie zabierają go sobie nawzajem tak, że jednego nikt nie zrobi.”
- Q9. Czy tarczę też da się zakląć?
  - Answer: a — nie, moc mają tylko broń i ubrania. Koszt pokazany przy wyborze: rzemieślnik robi tarczę, której mag nie umie wzmocnić. Zmiana później: z a do b tanio, z b do a drogo. Mariusz może to zmienić, więc prośba o scalenie pyta go o to w grze (punkt 12 *To do*).
  - Not chosen:
    - b) tak; w najmocniejszej wersji pierwszy cios w walce nie rani — z tłukiem ze szronem wilk zabiera wtedy 0, a niedźwiedź 40 (z niezaklętą tarczą 50, bez zaklęć 60). Możliwa jest słabsza moc. Koszt: jeszcze jedna czynność i gałąź, a przy mocnej wersji wilki przestają być groźne.
  - Source: human — doradca dnia za Mariusza, 2026-12-22, pytanie 2 paczki `.runs/project-refinement/runda-11-8-paczka-2-mariusz.md`: „Z paczki dla Mariusza rozstrzygam sam 2 a (tarczy się nie zaklina) i 3 a (w Martwej strefie moc milczy), bo z a do b przechodzi się w obu tanio; powiem mu o tym i może to zmienić.”
- Q10. Czy zaklęta broń działa w Martwej strefie?
  - Answer: a — nie, moc tam milczy i wraca na innych mapach; mapa dalej pyta o program bez magii. Koszt pokazany przy wyborze: moc traci też rzemieślnik, który nie czaruje, więc ekran musi to wyjaśnić (punkt 4 *To do*). Słaby punkt pokazany przy wyborze: dobrze przygotowany gracz nic z tego nie ma. Zmiana później: z a do b łatwo, z b do a odbiera graczom sposób na mapę. Mariusz może to zmienić, więc prośba o scalenie pyta go o to w grze (punkt 12 *To do*).
  - Not chosen:
    - b) tak, gasną czary, a nie rzeczy — nagradza przygotowanie i współpracę dwóch postaci, bez nowej zasady; koszt: najlepszą odpowiedzią na mapę bez magii staje się magia przyniesiona z zewnątrz.
  - Source: human — doradca dnia za Mariusza, 2026-12-22, pytanie 3 paczki `.runs/project-refinement/runda-11-8-paczka-2-mariusz.md`: „Z paczki dla Mariusza rozstrzygam sam 2 a (tarczy się nie zaklina) i 3 a (w Martwej strefie moc milczy), bo z a do b przechodzi się w obu tanio; powiem mu o tym i może to zmienić.”
- Q11. Jak płomyk w broni łączy się z „Parowaniem”, „Odskocz” i „Podcięciem”, które też osłabiają cios stworzenia?
  - Answer: a — „Sumuje się, ale sam nie zbija ciosu do zera […]. Tak samo działa „Kopnij w łapę”. Zaklęcie coś daje także postaci z gałęziami.” Koszt pokazany przy wyborze: wyjątek od zasady z zadania 7, który trzeba opisać. Słaby punkt pokazany przy wyborze: z tarczą cios wilka i tak może spaść do 1 albo do zera, bo tarcza odejmuje swoje osobno. Cofnięcie tanie.
  - Not chosen:
    - b) nie sumuje się, zostaje mocniejsze — jedna zasada na wszystko, ale u postaci z „Parowaniem” za 4 płomyk nic nie daje.
    - c) sumuje się bez granicy — wilk bywa niegroźny, a przy kopie człowiek prosił, żeby jego cios nie spadał do zera.
  - Source: human — doradca dnia za Mariusza, 2026-12-22, pozycja R9 paczki `.runs/project-refinement/runda-11-8-paczka-2-doradca.md`: „R6 a, R9 a, R10 a, R11 b.”
- Q12. Czy moc drugiej zaklętej broni działa, gdy moc pierwszej tylko czekała i nie zadziałała? (Nowe, z krytyki listy decyzji.)
  - Answer: a — działa; raz na walkę liczy się tylko moc, która zadziałała. Przykład: mag podpala niedźwiedzia czarem „Żar”, rzuca nożem z żarem, który nie działa, bo niedźwiedź już płonie, a potem uderza tłukiem ze szronem i szron zabiera niedźwiedziowi turę. Koszt pokazany przy wyborze: w kodzie taki sam jak przy b, walka pamięta jedną rzecz. Słaby punkt pokazany przy wyborze: gracz może celowo podpalać czarem, a turę zabierać bronią, ale to samo zrobi i bez pierwszej zaklętej broni. Zmiana później tania.
  - Not chosen:
    - b) nie działa — pierwszy cios albo rzut zaklętą bronią zużywa moc na całą walkę; zasada jest krótsza, ale w takiej walce nie działa żadna z dwóch mocy, a gra nie mówi dlaczego. Powód człowieka: „Przy b gracz traciłby obie moce i nie wiedział dlaczego.”
  - Source: human — doradca dnia za Mariusza, 2026-12-22, tura 17 `.runs/project-refinement/zaklinanie.md`, pytanie w turze 16: „Z8-Q12 a, liczy się tylko moc, która zadziałała.”

- Q13. Czy szron z broni czeka na koniec ogłuszenia z „Zawieruchy”? (Zmiana ustalenia 31, podana przy przyjęciu dokumentu.)
  - Answer: tak, tak samo jak żar czeka na koniec płonięcia. Powód człowieka: „Dziś dokument zostawia przypadek, w którym moc zawsze przepada, a gra o tym nie mówi, czyli to samo, co odrzuciliśmy w Z8-Q12.”
  - Not chosen:
    - nie czeka — pierwszy cios szronem zaraz po „Zawierusze” zawsze marnuje moc na tę walkę, a gra o tym nie uprzedza.
  - Source: human — doradca dnia za Mariusza, 2026-12-22, tura 21 `.runs/project-refinement/zaklinanie.md`: „31: szron z broni czeka też na koniec ogłuszenia z „Zawieruchy”, tak samo jak żar czeka na koniec płonięcia. Jedna zasada dla gracza: moc czeka, gdy w tej chwili nic by nie dała. […] Zasada zadania 7, że wspólną turę stworzenie traci raz, zostaje bez zmian. Chodzi tylko o to, kiedy moc uznaje się za użytą.”

- Q14. Kiedy gracz, który zna „Odnów” i wczytuje zapis sprzed zaklinania, dostaje „Zaklnij płomykiem”, skoro D-548 mówi, że przeniesienie zapisu nie domyśla się zdarzeń z gry?
  - Answer: a — od razu; D-548 i czytnik dostają jeden wyjątek: znana czynność, którą odkrywa wytworzenie rzeczy, dowodzi, że gracz tę rzecz zrobił. Koszt pokazany przy wyborze: mała zmiana kodu, test i zdanie w decyzji. Słaby punkt pokazany przy wyborze: kto później zmieni w danych, co odkrywa taką czynność, musi pamiętać o wyjątku; pilnuje tego test (punkt 7 *To do*).
  - Not chosen:
    - b) dopiero z następną wytworzoną bronią — D-548 bez zmiany i mniej kodu, ale gracz, który ma już broń, nie zobaczy zaklinania broni, dopóki rzemieślnik nie zrobi następnej.
  - Source: human — doradca dnia za Mariusza, 2026-12-23: „1 a, 2 a. Przyjmuję cały dokument (3bb8a3776391) z 21 ustaleniami. Dlaczego 1 a: to nie jest domysł, bo znajomość „Odnów” dowodzi zrobionego tłuka, a punkt 7 był już przyjęty. Dodaj do 1 a jedno: słaby punkt ma pilnować test.”

## Context

- Wyrób rzemieślnika to po zadaniu 5 każda broń poza patykiem, każde narzędzie i każde ubranie: mag ich nie robi, a gra nie daje egzemplarza inaczej niż przez wytworzenie (wpis D-479 z definicji; D-476).
- Definicja mówi o egzemplarzu, czyli o rzeczy trzymanej pojedynczo, z własnymi liczbami (D-469).
- Takie rzeczy to dziś tłuk, kamienny nóż, włócznia, nóż z kła, czapka, trzy kaftany, nogawice, tarcza i toporek (`src/browser/sim/data/items.ts`, `keeping: "piece-by-piece"`, `main` przy 6f6a61a5), a także krzesiwo.
- Sznur i nosidło ze skóry gra liczy w sztukach (tamże, `keeping: "counted"`), więc pojedyncza sztuka nie ma gdzie zapamiętać zaklęcia.
- Krzesiwo leży w plecaku, nie w wyposażeniu, i zużywa się przy rozpalaniu (`wytwarzanie_rzemieslnika_loop2.md`, punkt 4 *To do*); zakląć się go nie da (punkt 2 *To do*).
- Zaklętej rzeczy może użyć każda postać, także rzemieślnik: „an archetype never filters items” (D-120), a skrzynka należy do drużyny (D-50).
- Egzemplarz się zużywa i pęka (D-145, D-481), a zaklęcie zostaje przy egzemplarzu, więc znika razem z nim.
- Rzemieślnik ma po zadaniu 5 gałęzie, które podnoszą liczby wyrobu przy wytworzeniu, np. „Ostra krawędź” (obrażenia), „Ciepły splot” (ocieplenie) i „Mocna tarcza” (`wytwarzanie_rzemieslnika_loop2.md`, punkt 3 *To do*).
- Od zadania 7 zależą tu żar i szron w broni, ich gałęzie i zdania w akapicie walki. Jego kod trzyma na stworzeniu najwyżej jeden skutek każdego rodzaju: `stun` (ogłuszenie), `burn` (podpalenie) i `slow` (spowolnienie), każdy z liczbą tur, które zostały (`LastingEffects` w `src/browser/sim/combat-spells.ts`), więc moc z broni może sprawdzić, czy ma czekać. Obok stoi jedno czekające osłabienie (`pendingReduction`), a płomyk potrzebuje własnego pola. Zadanie czekało na 7 w całości (doradca dnia, 2026-12-22: „P4 a. […] P4: gdyby zadanie 7 utknęło, wrócimy do podziału z „Płomykiem”.”).
- Czar „Szron” po zadaniu 7 trwa 2 tury stworzenia zamiast 4: bez gałęzi zabiera mu jedną turę za jedną turę maga i 25 energii, a z „Dłuższym szronem” dwie albo trzy. Szron w broni zabiera jedną turę razem z ciosem, bez tury maga i bez energii, raz na walkę. Przyjęta moc nie zależy od liczby czaru, więc zostaje bez zmian, tak samo Q13 i tabela niżej. Mariusz o „Szronie”, 2026-12-24: „no moim zdaniem to jest spoko kierunek, że na początku coś jest słabsze niż alternatywa, ale po podszkoleniu może dać przewagę”. Zaklinanie idzie tą drogą: płomyk jest słabszy od żaru i szronu, które otwiera wprawa.
- Rachunek mocy: model, nie kod gry i nie pomiar balansu (`a directory outside the repository`). Przeliczony 2026-12-24 na liczbach gałęzi zadania 7, wynik ten sam. Zdrowie, które traci postać bez gałęzi, bijąc samą bronią o środkowych obrażeniach; stworzenie zaczyna:

  | Broń, obrażenia | Stworzenie | Bez mocy | Płomyk, cios słabszy o 4 | Żar 5 × 4 | Szron, 1 tura |
  |---|---|---|---|---|---|
  | kamienny nóż, 8 | wilk | 21 | 17 | 14 | 14 |
  | kamienny nóż, 8 | lis | 40 | 36 | 24 | 32 |
  | kamienny nóż, 8 | niedźwiedź | 108 | 104 | 84 | 96 |
  | nóż z kła, 10 | wilk | 14 | 10 | 14 | 7 |
  | nóż z kła, 10 | lis | 32 | 28 | 24 | 24 |
  | nóż z kła, 10 | niedźwiedź | 84 | 80 | 60 | 72 |
  | tłuk, 12 | wilk | 14 | 10 | 7 | 7 |
  | tłuk, 12 | lis | 24 | 20 | 24 | 16 |
  | tłuk, 12 | niedźwiedź | 72 | 68 | 60 | 60 |
  | włócznia, 14 | wilk | 14 | 10 | 7 | 7 |
  | włócznia, 14 | lis | 24 | 20 | 16 | 16 |
  | włócznia, 14 | niedźwiedź | 60 | 56 | 48 | 48 |

  Strata 100 i więcej to przegrana walka postaci z pełnym zdrowiem; stoi tu do porównania. Płomyk pomaga w 12 z 12 par i nigdzie nie jest lepszy od szronu, więc jest początkiem, a nie celem. Żar wygrywa z niedźwiedziem słabszą bronią, szron w krótkich walkach.
- Inne siły płomyka, które doprecyzowanie policzyło (ta sama tabela, w nawiasie liczba par, w których coś zmienia): 6 obrażeń (6 z 12), 8 (8 z 12), 10 (10 z 12), 12 (11 z 12). Dopiero 12 działa prawie zawsze, ale wtedy płomyk bywa lepszy od szronu (kamienny nóż na wilka: 7 wobec 14), więc nie jest małym początkiem.
- Kiedy napaść przerywa zaklinanie (dane map przy 6dfcbd7e; przy 6f6a61a5 liczby map i stworzeń są te same; `a directory outside the repository`). Gra ma 29 map; na 5 nikt nie napada (Skraj lasu, Las, trzy Pustkowia), a na 3 mag nie ma czarów (Martwe strefy). Na pozostałych 21 cisza po walce trwa zwykle dłużej niż godzina zaklinania, więc zaczęte zaraz po walce przerywa napaść tylko na 5 z nich:

  | Mapa | Cisza po walce | Zaklinanie zaraz po walce udaje się w | Zaczęte, gdy cisza już minęła |
  |---|---|---|---|
  | Las — wyręb | 40 min | 76 % | 44 % |
  | Las — wyręb II | 38 min | 74 % | 44 % |
  | Pustkowie — legowisko | 50 min | 83 % | 30 % |
  | Pustkowie — legowisko II | 42 min | 64 % | 21 % |
  | Las — wataha III | 55 min | 90 % | 22 % |

  Przy 90 minutach byłoby takich map 8, przy 120 — 12, ale dwie godziny zabierają 72 sytości. Po ucieczce „Podmuchem” cisza trwa połowę (D-142). „Czujność” z zadania 11 pozwala napisać „Napaść możliwa za mniej niż 60 min” nad regułą zaklinania.
- Czy zaklinanie i nóż z kła zabierają sobie kły: **nie, starcza na jedno i drugie**. Rachunek na danych map przy 6dfcbd7e, model, nie pomiar (`a directory outside the repository`; walka liczona na 5 minut). Kieł daje tylko pokonany wilk, zawsze jeden (`src/browser/sim/data/creatures.ts`, `loot`); lis, niedźwiedź i ucieczka nie dają żadnego.

  | Mapa | Wilk, czyli kieł, średnio co | Ilu wilków każe pokonać mapa |
  |---|---|---|
  | Las — głębiej, II, III, IV | 285, 255, 208, 176 min | 2, 3, 4, 5 |
  | Las — wataha, II, III | 162, 144, 100 min | 6, 7, 10 |
  | Las — wyręb, II | 116, 114 min | 6, 7 |
  | Zbocze, II, III | 495, 208, 155 min | — |
  | Zbocze — grań, II, III | 372 min | — |
  | Martwa strefa, II, III | 63, 61, 56 min | 3, 4, 5 |

  Pętla zarobkowa daje tyle samo, minuta gry na minutę prawdziwą: na watasze kieł co niecałe trzy godziny.

  | Na co idzie kieł | Ile | Na jak długo starcza |
  |---|---|---|
  | nóż z kła w ręce | 1 | 36 ciosów, około 12 wilków |
  | zaklęty tłuk | 1, a z żarem albo szronem po płomyku 2 | 20 ciosów, około 10 wilków |
  | zaklęty kaftan ze skóry | 1 | 900 minut, około 5 wilków na watasze |
  | nóż z kła do rzutu (zadanie 11) | 1 na rzut | jedna walka |
  | całe drzewo zaklinania | 24 zaklęcia, czyli 24 kły | raz na maga |

  - Zanim zużyje się zaklęty tłuk, wilki oddają około 10 kłów. Tłuk i nóż zabierają najwyżej 3, a zaklinane na bieżąco kaftany jeszcze około 2. Nikt poza nożem i zaklinaniem kłów nie używa.
  - Brakuje ich w dwóch chwilach. Pierwsza to początek z rzemieślnikiem: kto idzie do niego najkrótszą drogą, ma 2–3 kły (kto przeszedł najpierw wszystkie mapy, które stoją w danych przed Zboczem, pokonał co najmniej 33 wilki). Druga to program, który rzuca nożem z kła w każdego wilka: jeden rzut zabija wilka i oddaje jeden kieł, więc na zaklęcia nic nie zostaje. To wybór gracza, a nie strata jednej z rzeczy.
  - Co gracz oddaje, zaklinając: jeden nóż. Rzucony w niedźwiedzia oszczędza raz około 18 zdrowia, a ten sam kieł jako płomyk w tłuku 4 w każdej walce, razem około 40 na wilkach albo 13 na niedźwiedziach; żar około 40 na niedźwiedziach. Żadne nie wygrywa zawsze.
  - Słaby punkt noża jest starszy niż to zadanie: w ręce przegrywa z tłukiem i włócznią już dziś. Zostaje mu to, że nie potrzebuje kamienia ani sznura, najdłużej wytrzymuje, nadaje się do rzutu i tanio ćwiczy „Wytwarzanie broni”. Zaklinanie mu pomaga: z żarem jest na niedźwiedzia równy tłukowi z żarem (60).
- Rachunek ciepła (model stygnięcia, `a directory outside the repository`): w kaftanie ze skóry ciało na Pustkowiu zaczyna marznąć w minucie 33, z ciepłem 60 minut w 93, z „Dłuższym ciepłem” w 123, a mapa wymaga 196. Nawet przy największym ociepleniu, jakie dopuszcza gra (70 %), z „Dłuższym ciepłem” i bez ognia ciało marznie przed końcem na każdej zimnej mapie.
- Martwa strefa wygasza umiejętności wymienione z nazwy w danych mapy — dziś osiem drzew czarów maga — a wygaszona umiejętność nie daje tam ani czynności, ani gałęzi (D-120; `src/browser/sim/data/maps.ts`, `deadZone`, `suppresses`).
- D-120 nie mówi, co w Martwej strefie robi zaklęta rzecz.
- Mag zaczyna każde przejście z pełną energią natury (D-176), a wyposażenie zostaje przy postaci także po „Zakończ” (D-183).
- Mapy, które pytają o zaklęte przedmioty, robi zadanie 10 (plan, wiersz 10).
- Uwagi z przeglądu fundamentu, przyjęte przez Mariusza 2026-12-22, stoją w punktach 2 i 11 *To do*, w *Decisions in play* (D-71, D-318, D-380, D-467) i w wierszu 20 *Settlements to record*. Dowody: `a private note of the author`, pozycje F-35, F-42, F-44 i F-46.

## Questions carried to cycle

Dokument porównano 2026-12-24 z `main` przy 6f6a61a5, który ma już w sobie zadania 4, 5, 7 i 14 oraz przenoszenie zapisów. Stan z kodu stoi w *To do*, *Context* i *Decisions in play*. Zostaje to, co może się jeszcze ruszyć albo co sprawdza dopiero cykl. Żadne z tych pytań nie pyta o to, co gra ma robić.

### Do sprawdzenia na starcie i przed scaleniem

- Czy commit, z którego rusza cykl, różni się od 6f6a61a5 w plikach i decyzjach wymienionych w tym dokumencie. Gdy różni się tylko brzmienie albo miejsce, cykl idzie za nim; gdy różnica zmienia to, co gra ma robić, zgłasza ją przed kodem.
- Wersja zapisu na `main` tuż przed scaleniem (przy 6f6a61a5: 29).
- Czy zapas przyrządu daje kieł razem z resztą rzeczy obu nowych programów (punkt 8 *To do*).
- Czy ubranie i łup w kolejności minuty mają test (punkt 11 *To do*). D-71 przy 6f6a61a5 o żadnym z nich nie mówi.

### Miejsce w plikach

Granica to 800 wierszy kodu w pliku, bez komentarzy i pustych (D-425); pliki w `tests/` jej nie mają. Liczby przy 6f6a61a5:

- `src/browser/sim/data/skills.ts` ma 786, więc nowe drzewo nie wejdzie. Umiejętność i jej pięć gałęzi stoją w osobnym pliku danych, a `skills.ts` włącza je na końcu obu list: „Zaklinanie przedmiotów” stoi za „Rzucaniem czaru Szron”, tak samo na końcu predyspozycji maga (`data/archetypes.ts`).
- `src/browser/sim/program.ts` ma 758, a `understanding.ts` 747. Odmowy „Zaklnij” i odczyt mocy idą więc do osobnego modułu, a w tych plikach zostaje samo wywołanie.
- `src/browser/sim/data/items.ts` ma 623, `data/actions.ts` 446, `run.ts` 649, `carried-team.ts` 558, `combat.ts` 398: miejsce jest. Liczby mocy stoją w danych, obok drzewa.

### Równoległy cykl obok zadania 11

Zadania 11 (a note of the author's backlog) i 8 idą równolegle z tego samego commita. Źródło podziału: `.runs/project-refinement/podzial-11-8.md`; kolejność przyjął doradca dnia, 2026-12-24: „Kolejność scalania przyjmuję: 11, potem 8, i pełny pomiar 8 po wciągnięciu 11.”

- **Kolejność i konflikty.** Najpierw 11, potem 8. Konflikt godzi cykl scalany drugi: wciąga `main`, łączy listy, decyzje i testy. Gdy to zadanie będzie gotowe pierwsze, kolejność się odwraca.
- **Pełny pomiar.** Scalany pierwszy robi go na swojej gałęzi, scalany drugi jeden raz, po wciągnięciu `main` z pierwszym.
- **Nowe decyzje** tego zadania mają numery D-790 do D-809; zadanie 11 ma D-770 do D-789.
- **Wspólne zachowanie** pisze i testuje scalany drugi: rzut zaklętą bronią (punkt 3 *To do*), „Wielka odnowa” na zaklętym egzemplarzu, która zaklęcia nie rusza, zdanie ciepłego ubrania przed zdaniem ciepłego posiłku i kolejność odejmowania od ciosu: czekające osłabienie, płomyk, tarcza, „Kopnij w łapę”. Co to za czynności, mówi dokument zadania 11: „Rzuć” punkt 14, „Wielka odnowa” 13, „Kopnij w łapę” 4, ciepły posiłek 3 *To do*.

| Plik | To zadanie | Zadanie 11 |
|---|---|---|
| `src/browser/sim/data/skills.ts` | samo włączenie nowego pliku na końcu list | siedem gałęzi w istniejących drzewach; żadne z zadań nie przenosi istniejących drzew |
| `data/actions.ts` | cztery „Zaklnij” na końcu grupy „Czary” | swoje czynności na miejscach ich grup |
| `data/items.ts` | opis kła | nic, jeśli się da |
| `combat.ts` | moc z broni i płomyk przy ciosie stworzenia, z osobnego modułu | kop w łapę i rzut |
| `program.ts`, `understanding.ts` | wywołanie odmów z osobnego modułu, odkrycia | swoje odmowy i odkrycia; miejsca jest mało dla obu |
| `spells.ts`, `landing.ts`, `run.ts`, `body.ts` | skutek „Zaklnij”, ciepło ubrania w kroku ciała | „Wielka odnowa”, „Przywołaj”, „Rozbierz”, posiłek |
| `completed-understanding.ts`, `saved-game.ts`, `carried-team.ts` | pole zaklęcia, dowód z „Odnów” | rzeczy odkrywane drzewem, minuty posiłku |
| `src/browser/view/combat-line.ts`, `body-row.ts` | zdania mocy, dopisek, obwódka i objaśnienie temperatury | zdania kopa i rzutu, objaśnienie temperatury |
| `tests/sim/reference-programs.mjs`, `balance/craftwork.mjs`, `balance/character.mjs` | dwa programy, kieł w wyrębach, zaklinanie w przyrządzie | nie rusza |

Decyzje, które ruszają oba: D-58, D-71, D-120, D-121, D-144, D-147, D-290, D-306, D-379, D-380, D-450, D-495 i D-496. Każde zadanie dopisuje osobne zdanie o swojej rzeczy i nie przepisuje istniejących, a granicy 600 słów pilnuje scalany drugi. Najciaśniej jest w D-144: zostało 13 słów na odesłania obu zadań. Ubranie i łup w D-71 dopisuje zadanie 11; to zadanie tylko wtedy, gdy scala się pierwsze. D-199 i D-416 nie wyliczają już gałęzi bez liczby, więc żadne z zadań ich nie rusza.

### Trzeci cykl obok: podpowiedzi błędów programu

Równolegle rusza a note of the author's backlog (decyzje D-810 do D-829, bez pełnego pomiaru). D-305, którą zmienia, tego zadania nie dotyczy. Styk godzi cykl scalany później:

- Tamto zadanie każe każdemu rodzajowi czynności mówić w jednym miejscu, czy może dołożyć przedmiot do plecaka. Cztery „Zaklnij” — nie: zabierają kieł, a zaklęta rzecz zostaje w ręce albo na postaci. Kieł daje łup z wilka.
- „Zaklnij” nie jest czynnością walki, więc podpowiedź, że regułę zasłania „Wędruj” stojące wyżej, obejmuje ją jak każdą zwykłą czynność.
- D-306: tamto zadanie zmienia zdanie o kliknięciu wiersza, to listę czynności bez uwagi pod celem. Osobne zdania.
- Wersję zapisu podnosi każdy z trzech cykli, od numeru, który jest na `main` tuż przed scaleniem.

## Human actions

none

## Decisions in play

Cytaty z `foundations/decisions.md` na `main` przy 6f6a61a5 i z `definicja_projektu_3_loop2.md`, odcisk 7bb02a96.

### Wpis rzutowany, który zadanie realizuje i zapisuje

#### (new) — Who enchants a piece of an item?

> Enchanting is a character skill among the predispositions of the mage: the mage enchants a piece of an item that the craftsman made, and what the enchantment gives stays with that piece.

### Zdanie, które zapisało zadanie 5, a którego dotyka Q4

#### D-438 — May the progression require the player's absence? (czwarty akapit, pierwsze zdanie; resztę zmiany wpisuje zadanie 9)

> What the maps before a map gave holds also the pieces that a character of an archetype met on one of those maps makes from what they gave, so the balance instrument measures a map with such pieces in its stock beside what those maps brought out.

### Obecne decyzje, które zadanie zmienia

- D-470 — „The numbers of a piece come from its maker — the character skills and the branches the character holds at the moment the piece is made — and from chance at the moment it is made or won.” — zmiana: dochodzą liczby zaklęcia, z gałęzi maga, który zaklina, w chwili zaklinania, bez losu (Q3 a).
- D-471 — „Every number the game's data give a kind kept piece by piece is a number of the piece, drawn at its making or winning from its maker and chance (D-470)” — zmiana: egzemplarz niesie też zaklęcie, którego nie losuje się przy wytworzeniu.
- D-58 — „While Otulina lasts, the body gains 0.1 °C in each game minute, wherever the character stands.” — zmiana: to samo daje noszone ubranie zaklęte ciepłem w pierwszych 60 minutach wyprawy (90 z „Dłuższym ciepłem”), bez sumowania.
- D-71 — „warms by what burns on its tile and by Otulina wherever the character stands” — zmiana: dochodzi ciepło ubrania. Gdy nie dopisało tego zadanie 11, dochodzą też ubranie i łup, których wpis dalej nie ma: do pierwszego akapitu wolniejsze stygnięcie w noszonym ubraniu i minuta jego zużycia w tym samym kroku, do drugiego łup z pokonanego stworzenia, który wchodzi do plecaka przed sprawdzeniem, czy mapa jest rozwiązana (F-35).
- D-337 i D-509 — dopisek pod temperaturą i obwódka jej komórki, „while something burns on the character's tile or Otulina lasts” — zmiana: dochodzi „ciepłe ubranie {n} min” i bursztynowa obwódka, póki ono grzeje. D-337 ma 598 słów, więc jej zdanie o obwódce przechodzi w całości do D-509 (377 słów), która o tej obwódce już mówi, a zwolnione miejsce bierze nowy dopisek. Cytaty tego zdania w testach `tests/view/body-row*.test.mjs` przechodzą na D-509, bo `foundation_check.py` zgłasza cytat, którego nie ma w jego decyzji.
- D-450 — „how fast the value changes, with the numbers of the game's data” — zmiana: póki grzeje zaklęte ubranie, objaśnienie temperatury mówi, o ile i jak długo.
- D-144 — „deals the damage of the piece in the main hand where its weapon is kept piece by piece (D-471)” i „The encounter holds one pending reduction, which an action that sets one later replaces together with its source unless the new one is weaker” — zmiana: cios zaklętą bronią niesie też jej moc, raz na walkę, licząc moc, która zadziałała, a nie tę, która czekała (Q12 a, Q13); płomyk stoi obok czekającego osłabienia, dodaje się i sam nie zbija ciosu do zera (Q11 a). Odejmuje się przed tarczą. Wpis ma 587 słów, więc całość stoi w nowym wpisie o mocy w rzeczach, a D-144 dostaje samo krótkie odesłanie do niego.
- D-582 — „Neither is carried out while its effect lasts on the creature” — zmiana: obejmuje też skutek z broni; mówi o tym nowy wpis, a D-582 dostaje odesłanie.
- D-120 — „On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches” — zmiana: gdy mapa wygasza zaklinanie, nie działa też moc w rzeczach, u każdej postaci; zdanie „an archetype never filters items” zostaje.
- D-380 — „one about the state of things stands before one about a lack in the backpack” — zmiana: dochodzi sama kolejność powodów „Zaklnij”: najpierw brak broni w ręce albo ubrania na sobie, potem „już zaklęte”, na końcu brak kła; energia stoi po nich (D-310), a niewykupiona gałąź przed nimi wszystkimi, jak dziś w kodzie (punkt 2 *To do*). Słowa stoją w punkcie 2 *To do*, w kodzie i w testach, nie we wpisie, który trzyma już samą kolejność (F-42).
- D-306 — lista czynności, przy których cel nie ma uwagi — zmiana: dochodzą cztery czynności „Zaklnij”.
- Niezmiennik `icon-credits` (`foundations/invariants.md`) — zmiana: w *Rests on* dochodzą fakty środowiska z tytułami czterech nowych ikon (D-27).
- D-290 — „and Czary — „Otul”, „Wyczuj”, „Odnów”” — zmiana: dochodzą cztery czynności „Zaklnij”, na końcu grupy.
- D-327 — „„Odbiera” holds after the caps „gasi: {umiejętność}” in `warning` for each skill the map suppresses” — zmiana: dochodzi po nich linia o zaklętych rzeczach na mapie, która wygasza zaklinanie. Wpis ma 549 słów, więc dopisek mieści się w 50.
- D-467 — „the words of that piece give its damage beside its wear, as one number” — zmiana: po liczbach broni i ubrania stoi zaklęcie egzemplarza, a na ekranie wyprawy, na mapie, która je wygasza, po zaklęciu broni stoją słowa „tu nie działa”. Zużycie ubrań i tarczy wpis już ma, więc tego cykl nie dopisuje (F-46).
- D-147 — „after them it gives each action and its outcome in order” — zmiana: dochodzi zdanie mocy z broni.
- D-495 i D-496 — krzywe wprawy i rzędy gałęzi — zmiana: dochodzi „Zaklinanie przedmiotów”, więc umiejętności jest dwadzieścia jeden, także w pytaniu D-495; skutki i ceny jego gałęzi idą do wpisu z własnym pytaniem, poza „Tańszym zaklinaniem”. Numer tego wpisu dochodzi do pytania D-379, które wymienia wpisy z cenami gałęzi.
- D-497 — „Each rank of a branch below lowers the nature energy of the spell named, never below 0” — zmiana: dochodzi „Tańsze zaklinanie”, −5 dla każdej z czterech czynności „Zaklnij”, ceny 1, 1; pytanie wpisu wymienia, co tanieje, więc dochodzi w nim zaklinanie.
- D-121 — „the first club crafted „Odnów”” — zmiana: dochodzi to, co odkrywa cztery czynności „Zaklnij” (punkt 2 *To do*).
- D-548 — „Any other event is one of play, which carrying never supposes, so it adds nothing” — zmiana: dochodzi jeden przypadek: znana czynność, którą dane odkrywają wytworzeniem jednej nazwanej rzeczy, dowodzi, że gracz tę rzecz wytworzył, więc przeniesienie dopisuje też wszystko, co odkrywa jej wytworzenie. Czynność odkrywana dowolną rzeczą z listy nie dowodzi żadnej konkretnej rzeczy. Dla tego zadania: „Odnów” dowodzi pierwszego tłuka, a tłuk odkrywa „Zaklnij płomykiem” (punkt 7 *To do*).
- D-438 i D-477 — jak przyrząd zbiera zapas i mierzy mapę — zmiana: przyrząd zaklina wyrób, który nazywa program, i zużywa na to kieł z zapasu (Q4 a, Q8 b). D-477 ma 585 słów, więc zasada dostaje nowy wpis, a D-477 odesłanie; D-438 się nie zmienia.

### Obecne decyzje bez zmiany, na których zadanie stoi

#### D-318 — Where does the character go for each action?

Przy czynnościach „Zaklnij” postać zostaje na miejscu, więc nie wymagają dopisku (F-44):

> At every other action, and in a fight, it stays where it stands.

#### D-363 — Where does the player read what an action costs?

> The pieces an action uses up and the nature energy it takes stand with the names of the things in the form their count takes and the energy by its full name, such as „(2 patyki, 10 energii natury)” and „(1 jagoda)”, so the data of the game's things hold the plural forms of their names, and an action that uses up nothing has no price.

#### D-20 — What interrupts the character's action in progress?

> An attack interrupts the character's action still in progress, and that action is lost; a change of the program or the condition of another program rule leaves that action running. The program chooses again at the next free game minute, and before the character's action in each combat turn.

#### D-469 — Which items are single pieces with numbers of their own?

> The game's data say of each kind of item whether it is counted or kept piece by piece. A piece of a kind kept piece by piece carries numbers of its own, so that two swords are two different swords; a counted item, such as a stick or a berry, is a count of pieces alike, beside which a map run on a map that asks for pieces of that item made there keeps how many of them were made there (D-136). Clothing, shields and the hatchet, a tool, are kept piece by piece, as the club is, and loot, food, fuel and poultices are counted.
>
> The numbers the data give a kind kept piece by piece are those of a weapon, of a piece of clothing, of a shield or of a tool, those of a tool being the minutes by which it shortens the action it serves and the uses it withstands before it breaks.
>
> The data mark for binding (D-562) only a weapon kept piece by piece.

#### D-470 — Where do the numbers of an item's piece come from?

> The numbers of a piece come from its maker — the character skills and the branches the character holds at the moment the piece is made — and from chance at the moment it is made or won.

#### D-471 — Which numbers does a piece of a kind kept piece by piece carry?

> Every number the game's data give a kind kept piece by piece is a number of the piece, drawn at its making or winning from its maker and chance (D-470), such as the damage of a blow and the blows a weapon withstands. The wear of a piece, the blows, the minutes or the uses it has already borne, counts at the piece.

#### D-472 — How do the maker's skill and chance set a number of a piece at its making?

> The number the game's data give a kind kept piece by piece is the centre of an interval, and chance draws the number of the piece within it, the width of the interval standing in the game's data. Each level above the first, up to the fourth, of the character skill that the making of the item grows moves the interval up by a bonus that stands in the game's data, and no higher level moves it, so that a maker at the first level draws around the number of the kind.

#### D-473 — When does a branch of the tree that the making grows act on a piece?

> A branch of the tree of the skill that the making of an item grows, which raises a number of that item, acts at the making of the piece, from the ranks its maker holds at that moment: the piece keeps it for good, a rank bought later changes no piece already made, and a character that uses a piece another made gets the branch of the maker, not its own. A branch of combat acts at the blow, from the character that strikes (D-144).

#### D-120 — What does an archetype open to a character?

> An archetype opens character skills, not actions: an action is open to a character when the character skill that its pair of verb and target grows is among the predispositions of the character's archetype and, for an action opened by a branch, the character has bought that branch. An action that no character skill grows, such as a move onto a neighbouring tile, is open to every character, and an archetype never filters items.
>
> On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them, as if the skill did not stand among the predispositions of its archetype, and a program rule with such an action is passed over as a rule outside the repertoire (D-126).

#### D-175 — What does a mage pay for spells with?

> Each spell costs the mage nature energy, which comes back by itself only while the mage is well fed; empty nature energy closes the spells and takes no health. A character without nature energy has no spells and pays nothing for them, and in its map run the condition „Energia natury poniżej” never holds, whatever number it asks for, while the condition stays in its repertoire.

#### D-176 — With how much nature energy does a mage start a map run?

> A mage starts every map run, a new one and one started by „Restart”, with its nature energy at the cap.

#### D-580 — How do the offensive spells of the mage differ?

> The offensive spells of the mage differ by the effects they leave on the creature or on the character for the number of combat turns the game's data give, not by their damage alone, and such an effect is a mechanism of combat that any combat action may use.

#### D-191 — How does a character skill grow?

> A character skill grows by practice, which counts only its actions that ended in effect, and is never bought. A character skill has one practice counter and one curve, and what is saved of it is its practice and the ranks of branches bought, its level, free points and every effect being computed from these two. Each level gives points that buy ranks of branches of its own tree, at prices that differ from branch to branch, and each next level needs more practice than the one before.

#### D-493 — Do the points of a character skill buy its whole tree?

> The points that all the levels of a character skill give buy less than its whole tree: a character specialises in the branches its player picks, so that two characters of one archetype differ by the branches they bought. The aim is that those points buy about two thirds of the tree.

#### D-494 — Which branches of its tree may a character buy?

> A character buys a rank of a branch only while its level of the branch's character skill reaches the level of the branch's tier, which D-496 gives, and below that level the game refuses the rank as it refuses one that the points do not pay. The level comes from practice and never from the points spent, a skill whose first threshold the practice has not reached standing at level 1, so taking back a rank closes no other branch. A branch that acts on the action of another branch of its tree, as „Tańsza zawierucha” on „Zawierucha”, is bought without that branch and gives nothing until the character holds it.

## Settlements to record

Candidates: 21 shown, 21 accepted — 2026-12-23

Wszystkie 21 wierszy jest przyjętych; wiersz 21 powtarza wybór człowieka z 2026-12-23 (Q14). Wiersze 1–8 i 18 powtarzają wybór człowieka między drogami, które mu pokazano. Wiersze 9–17 i 19 człowiek przyjął razem z dokumentem — doradca dnia za Mariusza, 2026-12-22: „zadanie 8 przyjęte w wersji sha256 3e4eb661a566 z 26 ustaleniami, z jedną zmianą.” Zmiana stoi w wierszu 11 (Q13). Wiersz 20 doszedł z uwag przeglądu fundamentu, które Mariusz przyjął 2026-12-22, więc wszedł jako przyjęty. W wierszach 7, 8, 13 i 16 zmieniło się 2026-12-24 tylko miejsce zapisu, bo D-144, D-477 i D-337 są prawie pełne; treść ustaleń jest ta sama.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Zaklęcie wkłada w broń albo ubranie moc czaru, która działa sama, w rękach każdej postaci: w broni raz na walkę, w ubraniu przez pierwszą godzinę wyprawy. Wybór człowieka. | decision — nowy wpis | Q1 (b), z *Not chosen* | premię do liczb rzeczy albo czar wyzwalany regułą |
| 2 | Mag zaklina na wyprawie, regułą programu, poza walką; zaklinanie trwa długo, a napaść je przerywa i praca przepada. Wybór człowieka. | decision — nowy wpis | Q2 (a), z *Not chosen* | przycisk w Siedzibie |
| 3 | Zaklęcie kosztuje kieł wilka, godzinę gry i 40 energii natury. Wybór człowieka. | decision — zdanie wpisu z wiersza 2 | Q8 (b), z *Not chosen* | sam czas i energię, które na mapie bez napaści nie są granicą |
| 4 | Siłę zaklęcia dają tylko gałęzie maga w chwili zaklinania, nigdy los ani ryzyko porażki. Wybór człowieka. | sentence of D-470 | Q3 (a), z *Not chosen* | losowanie jak przy wytworzeniu |
| 5 | Tarczy się nie zaklina. Wybór człowieka. | decision — zdanie wpisu z wiersza 1 | Q9 (a), z *Not chosen* | tarczę wśród celów, bo też jest egzemplarzem |
| 6 | Na mapie, która wygasza zaklinanie, nie działa też moc w rzeczach, u każdej postaci; na innej mapie działa znowu. Wybór człowieka. | sentence of D-120 | Q10 (a), z *Not chosen* | moc działającą wszędzie, bo archetyp nie filtruje przedmiotów |
| 7 | Płomyk w broni dodaje się do czekającego osłabienia ciosu, ale sam nigdy nie zbija ciosu do zera. Wybór człowieka. | decision — zdanie wpisu z wiersza 1, z odesłaniem w D-144 | Q11 (a), z *Not chosen* | zasadę „zostaje silniejsze” albo cios wilka równy zeru |
| 8 | Przyrząd balansu zaklina wyrób, który nazywa program wzorcowy, jak mag na pierwszym poziomie, bez gałęzi, i zużywa na to kieł z zapasu. Wybór człowieka. | decision — nowy wpis, z odesłaniem w D-477 | Q4 (a) i Q8 (b), z *Not chosen* | pomiar bez zaklętych rzeczy albo kieł za darmo |
| 9 | Kieł i energia schodzą w ostatniej minucie zaklinania; przerwane, także pęknięciem ubrania, zabiera sam czas. | decision — zdanie wpisu z wiersza 2 | D-20, D-71; punkt 2 *To do* | kieł zabrany na początku, który przepada przy napaści |
| 10 | Egzemplarz niesie jedno zaklęcie na zawsze; tylko płomyk ustępuje żarowi albo szronowi, a tej samej mocy drugi raz włożyć się nie da. | decision — zdanie wpisu z wiersza 1 | punkt 2 *To do* | zaklęcia, które program zastępuje w kółko i nabija na nich wprawę |
| 11 | Żar i szron w broni to skutki walki z zadania 7 z własnymi liczbami; gałęzie czarów ich nie zmieniają, a póki trwa skutek jednego źródła, drugie tego samego rodzaju nie działa: czar odpada, a moc czeka na cios tą samą bronią. Szron czeka też na koniec ogłuszenia, a moc, która czeka, nie jest zużyta. | decision — zdanie wpisu z wiersza 1 | Q13; punkt 3 *To do* | dwa podpalenia naraz albo broń wzmacnianą gałęziami tego, kto bije |
| 12 | Noszone ubranie zaklęte ciepłem daje ciału 0,1 °C na minutę przez pierwsze 60 minut wyprawy, z „Dłuższym ciepłem” przez 90; dwa ubrania ani Otulina się z tym nie sumują. | sentence of D-58 | Q1 (b); punkt 3 *To do* | ciepło liczone od założenia, które zdjęcie i założenie odnawia |
| 13 | Drzewo „Zaklinanie przedmiotów”: progi, rzędy, ceny i skutki z punktu 5 *To do*. | sentence of D-495, D-496 i D-497; skutki i ceny pozostałych gałęzi — decision, nowy wpis na wzór D-498, wymieniony w pytaniu D-379 | Q5–Q7; punkt 5 *To do* | własny rachunek progów i cen |
| 14 | „Zaklnij płomykiem” odkrywa pierwsza wytworzona broń trzymana w egzemplarzach, a „Zaklnij ciepłem” pierwsze wytworzone ubranie. | sentence of D-121 | punkt 2 *To do* | odkrycie przy pierwszym kle, zanim jest co zaklinać |
| 15 | Zaklęcie stoi w słowach egzemplarza po jego liczbach; gdzie mapa wygasza zaklinanie, mówią to te słowa na ekranie wyprawy i linia w „Odbiera” na stronie mapy. | sentence of D-467 i D-327 | Q10 (a); punkty 4 i 6 *To do* | moc, która znika bez słowa |
| 16 | Póki grzeje zaklęte ubranie, komórka temperatury mówi „ciepłe ubranie {n} min” i ma bursztynową obwódkę, a objaśnienie temperatury podaje to ciepło i te minuty; Otulina stoi przed nim. | sentence of D-337, D-509 i D-450; zdanie o obwódce przechodzi z D-337 do D-509 | punkt 6 *To do* | „bez ognia {n} min” przy ciele, które się grzeje |
| 17 | „Zaklęcie” to moc włożona w egzemplarz przedmiotu; to, co mag rzuca, to „czar”. | glossary term | punkty 2 i 3 *To do* | oba słowa na jedno i drugie |
| 18 | Raz na walkę liczy się tylko moc z broni, która zadziałała: gdy moc pierwszej zaklętej broni tylko czekała, moc drugiej działa. Wybór człowieka. | decision — zdanie wpisu z wiersza 1 | Q12 (a), z *Not chosen* | moc zużytą pierwszym ciosem, także gdy nie zadziałała |
| 19 | Płomyk z broni działa z chwilą ciosu, który go niesie, także gdy osłabienie czeka na cios stworzenia, więc zużywa jedyną moc walki. | decision — zdanie wpisu z wiersza 1 | punkt 3 *To do*; Q12 (a) | czy czekające osłabienie pozwala zadziałać drugiej broni |
| 20 | W minucie gry noszone ubranie spowalnia stygnięcie i zużywa się w kroku ciała, a łup z pokonanego stworzenia wchodzi do plecaka przed sprawdzeniem, czy mapa jest rozwiązana. | sentence of D-71, gdy nie dopisało go zadanie 11 | F-35; punkt 11 *To do* | samo ciepło ubrania dopisane do kolejności, w której dalej brakuje zużycia ubrania i łupu |
| 21 | Przeniesienie zapisu uznaje, że gracz wytworzył rzecz, gdy zna czynność, którą odkrywa wytworzenie tej jednej, nazwanej rzeczy, i dopisuje też to, co odkrywa to samo wytworzenie; czynność odkrywana dowolną rzeczą z listy nie dowodzi żadnej konkretnej. | sentence of D-548 | Q14 (a), z *Not chosen*; punkt 7 *To do* | „Zaklnij płomykiem” dopiero z następną wytworzoną bronią, wbrew punktowi 7 |

## Out of scope

- Mapy, które pytają o zaklęte przedmioty — zadanie 10.
- Nowe przedmioty i umiejętności rzemieślnika — zadania 12 i 13.
- Zaklęta tarcza — droga b z Q9; da się ją dołożyć później.
- Sam czytnik starszych zapisów i komunikat po przeniesieniu — zadanie `zadanie_loop2_postac_i_programy_miedzy_wersjami_zapisu.md`; tu stoi tylko to, co wynika z niego dla zaklinania (punkt 7 *To do*).
- Czar w rzeczy, który wyzwala reguła programu — droga c z Q1; da się ją dołożyć później.

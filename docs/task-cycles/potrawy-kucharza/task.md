---
title: "Potrawy kucharza — gotowanie na mapie i w obozie, zupa jagodowa i wywar z mchu oraz drzewo „Gotowanie”"
status: draft
created: 2026-12-28
updated: 2026-12-28
tags: [zadanie]
related: ["a link to a note in the author's backlog", "a link to a note in the author's backlog", "a link to a note in the author's backlog", "a link to a note in the author's backlog", "a link to a note in the author's backlog", "a link to a note in the author's backlog"]
---

# Potrawy kucharza — gotowanie na mapie i w obozie, zupa jagodowa i wywar z mchu oraz drzewo „Gotowanie”

Status: ready for cycle
Project relation: plan item: plan_projektu_6_loop2.md — potrawy-kucharza
Defect introduced by: none

## Description

### Need

- Cel zadania w planie: „Kucharz gotuje, na mapie i w obozie, dwie pierwsze potrawy, zupę jagodową i gorący wywar z mchu, które może zjeść każda postać i których skutek widać w przejściu, a gotowanie rozwija jego własne drzewo.”
- Po zadaniu „kucharz” ta postać ma latarenkę, ale nic nie gotuje, a jedzenie daje tylko sytość.

### To do

Liczby są wartościami początkowymi w danych gry; ostateczne ustawia zadanie 15 planu.

1. **Gotowanie.** Nowa czynność „Ugotuj — {potrawa}” w grupie „Żywność” trwa 15 minut i daje jedną porcję. Umie ją tylko kucharz; w przejściu mapy u innych stoi wyszarzona z powodem „robi to kucharz”.
   - Rusza tylko wtedy, gdy na kafelku postaci w tej chwili pali się ognisko. Każde następne gotowanie sprawdza to od nowa. Palący się patyk ani pochodnia nie wystarczą.
   - Zgaśnięcie ognia w trakcie nie przerywa gotowania. Napaść przerywa je bez straty składników, a następne trwa znów pełny czas.
   - Gdy brakuje i ognia, i składników, reguła podaje najpierw brak ognia.
   - Składniki schodzą na końcu, a potrawa trafia do plecaka. Osobnego garnka nie potrzeba.
2. **Potrawy.** Kucharz umie od początku dwie:
   - „Zupa jagodowa”: 3 jagody. Daje 50 sytości, a przez 180 minut gry sytość spada o 50% wolniej. Je się ją 5 minut.
   - „Gorący wywar z mchu”: 3 mchy. Daje 10 sytości, a przez 240 minut gry ciało stygnie o 25% wolniej. Pije się go 5 minut.
   - Potrawy liczy się w sztukach, każda zajmuje jedno miejsce. Je je każda postać czynnością „Zjedz”, rośnie jej „Jedzenie”, a gałęzie „Szybki posiłek”, „Pożywny posiłek” i „Ciepły posiłek” działają jak przy innym jedzeniu.
   - Spowolnienie stygnięcia z wywaru dodaje się do ubrań i „Ciepłego posiłku”, pod tą samą granicą 70%.
3. **Czas działania.** Działa tylko ostatnio zjedzona potrawa, od chwili skończenia jedzenia. Druga porcja tej samej ustawia jej czas od nowa i nic nie dodaje, a inna potrawa zastępuje poprzednią. Zwykłe jedzenie działania nie przerywa. W minutach walki czas potrawy stoi, jak przy „Ciepłym posiłku”. Działanie kończy się razem z przejściem mapy.
4. **Co widać w przejściu.** Pod sytością stoi „zupa {n} min”, a pod temperaturą „wywar {n} min”. Jest to druga linia, pod dzisiejszym dopiskiem, więc „bez jedzenia {n} min” i „bez ognia {n} min” zostają widoczne i liczą już wolniejszy głód albo stygnięcie. Gdy potrawa zastąpi inną, jeszcze działającą, kronika mówi „Zupa jagodowa przestała działać” albo „Gorący wywar z mchu przestał działać”; gdy czas po prostu minie, wpisu nie ma. Objaśnienia sytości i temperatury, które otwiera kliknięcie wartości, podają działającą potrawę, jej minuty i o ile zwalnia głód albo stygnięcie.
5. **Warunek reguły „Działanie potrawy”** w grupie „Ciało”: poniżej albo co najmniej N minut, od 0 do 240, na początku 1. Czyta minuty, które zostały działającej potrawie, a gdy żadna nie działa, 0. Ma go każda postać, w programie na mapę i w obozowym.
   - W nowej regule (D-988) „Działanie potrawy” poniżej N otwiera przy wyborze czynności grupę „Żywność”, a co najmniej N nic nie podpowiada. „Zapas” potrawy poniżej N też otwiera „Żywność”, bo tam stoi gotowanie; dzisiejsze dane otworzyłyby „Walkę”.
6. **Gotowanie w obozie.** „Ugotuj — {potrawa}” i „Ugotuj garnek — {potrawa}” wchodzą do programu obozowego: składniki ze skrzynki, potrawa do skrzynki, przy wspólnym ognisku, które musi się palić na początku każdego gotowania, albo raz na żarze (punkt 7). Miejsce w skrzynce i składniki sprawdza się jak przy „Wytwórz”.
   - Na zamkniętych listach programu obozowego (D-992) obie czynności stoją na końcu, po „Wytwórz”, z opisem, który mówi o skrzynce i ognisku w obozie, a warunek „Działanie potrawy” dochodzi do grupy „Ciało”.
   - „Ugotuj garnek” da się wybrać w programie obozowym, gdy gałąź „Duży garnek” kupiła choć jedna postać gracza; wcześniej stoi wyszarzone z powodem „gałąź niewykupiona”. Po „Zacznij od nowa”, które zabiera gałęzie, reguła „Ugotuj garnek” zostaje w programie, a w obozie jest pomijana, jak każda reguła, której postać nie umie wykonać.
   - Regułę gotowania postać, która nie jest kucharzem albo nie ma tej gałęzi, pomija i sprawdza następną, jak na mapie (D-126).
   - Głód nie zatrzymuje gotowania, inaczej niż wytwarzania. Zgaszone ognisko zatrzymuje je dlatego, że samo gotowanie wymaga ognia (punkt 1), a jedna próba na żarze działa także wtedy, gdy ognisko nie płonie.
   - Postać bez programu obozowego zjada potrawę dopiero wtedy, gdy w skrzynce nie ma innego jedzenia.
   - Karta postaci pokazuje przy „W obozie” działającą potrawę i jej minuty, np. „W obozie · robi: suszone jagody · zupa 140 min”.
   - Potrawa zjedzona w obozie działa w obozie: jej minuty schodzą z każdą minutą obozu, a wyjście na mapę kończy działanie na stałe. Wywar w obozie daje tylko sytość, bo nie ma tam zimna.
7. **Drzewo „Gotowanie”**, umiejętność tylko kucharza. Rośnie o 1 od każdego skończonego gotowania, także gdy daje kilka porcji. Progi 3, 8, 15, 25, 40, 60, 85, 115 dają 8 punktów, a całe drzewo kosztuje 12, czyli punkty kupują 67%.
   - Od poziomu 1 „Szybkie gotowanie”, ceny 1, 1, 1: −2 minuty każdego gotowania na stopień.
   - Od poziomu 2 „Dodatkowa porcja”, ceny 1, 2: +15 punktów procentowych szansy na jedną porcję więcej, losowanej raz na gotowanie. Porcja, na którą nie ma miejsca, przepada.
   - Od poziomu 4 „Duży garnek”, cena 3: otwiera „Ugotuj garnek — {potrawa}”, 9 składników, 3 porcje, 25 minut.
   - Od poziomu 5 „Gotowanie na żarze”, cena 3: pozwala zacząć jedno gotowanie w ciągu 60 minut po zgaśnięciu ogniska. Tę jedną próbę zużywa sam start, także gotowania przerwanego napaścią. Należy ona do ogniska, nie do kucharza, więc we wspólnym ognisku obozu jest jedna dla wszystkich. Odnawia ją tylko rozpalenie ogniska; dołożenie opału, po którym ogień wraca, jej nie odnawia.
8. **Odkrycia.** Spotkanie kucharza odsłania gotowanie, obie potrawy, drzewo i warunek „Działanie potrawy”. Gracz, który poznał kucharza przed tą zmianą, dostaje je przy wczytaniu zapisu.
9. **Ikony:** gotowanie `delapouite/camp-cooking-pot`, zupa `lorc/cauldron`, wywar `delapouite/teapot-leaves`, wszystkie z game-icons.net, z autorem w „Autorzy grafiki”.
10. **Ruch.** Przy gotowaniu kucharz stoi przy ognisku i miesza w garnku; garnek i chochla są własnymi rysunkami rekwizytów. Jedzenie potrawy używa istniejącego ruchu jedzenia.
11. **Znika zdanie**, że kucharz jeszcze nie gotuje.
12. **Zapis gry i wybór rzeczy.** Gdy w grze jest już zadanie „wybór rzeczy w regule”, obie potrawy mają rodzaj „Jedzenie”. Działająca potrawa, jej minuty i ognisko, przy którym wykorzystano już żar, wchodzą do nowej wersji zapisu.
13. **Przyrząd do pomiaru balansu.** Potrawy nie zmieniają żadnego dotychczasowego wyniku. Pomiaru z potrawami uczy przyrząd zadanie 5.

### Acceptance criteria

- Po rozpaleniu ogniska za 2 patyki, bez dokładania i bez „Gotowania na żarze”, nie da się zacząć żadnego gotowania po upływie jego 60 minut, a z tą gałęzią da się zacząć dokładnie jedno.
- Przejście na mapie i pomiar programu wzorcowego bez potrawy dają z tego samego ziarna ten sam wynik co przed zmianą.

### Questions to settle

Rozstrzygnięte wcześniej, w planie:

- Jakie 6 potraw i co kucharz gotuje, zanim zdobędzie pierwszy przepis?
  - Answer: Sześć potraw z tabeli w `pytania_do_planu_projektu_6_loop2.md`; dwie znane od początku to zupa jagodowa i gorący wywar z mchu, pozostałe wnoszą zadania 5, 6 i 7.
  - Source: Mariusz, 2026-12-26, „spoko propozycje, biorę”, `plan_projektu_6_loop2.md`

Odpowiedzi na pytania wysłane do doradcy dnia 2026-12-28. Pełna treść z wariantami: `.runs\project-refinement\kucharz\pytania.md`. Pytania 18–20 powstały przy sprawdzeniu z programami obozowymi i z opisem pracy w obozie.

- 2. Które ikony mają gotowanie i potrawy?
  - Answer: a — kocioł nad ogniskiem, kociołek, czajnik z kubkiem. Słaby punkt: kocioł i kociołek w małym rozmiarze są trochę podobne.
  - Not chosen:
    - c — inny zestaw ikon z arkusza.
  - Source: Mariusz, 2026-12-28, przez doradcę dnia, „zgadzam się na rekomendacje”, 2 a
- 3. Czego potrzeba do gotowania i czy potrawę można zabrać?
  - Answer: a — palącego się ogniska i składników; porcję można zjeść, zabrać i dać innym. Słaby punkt: gotowanie jest podobne do wytwarzania, różni je głównie ogień.
  - Not chosen:
    - b — potrzebny też garnek w plecaku — zajmuje miejsce i ktoś musi go zrobić, a rzemieślnika gracz spotyka po kucharzu.
    - c — potrawę zjada się od razu przy ogniu — kucharz nic nie ugotuje magowi na wyprawę.
  - Source: Mariusz, 2026-12-28, przez doradcę dnia, „zgadzam się na rekomendacje”, 3 a
- 4. Jakie liczby mają zupa jagodowa i wywar z mchu?
  - Answer: a — wyraźne, jak w punkcie 2 „To do”. Słaby punkt: z tych samych 3 jagód zupa daje więcej niż suszona jagoda.
  - Not chosen:
    - b — łagodne: zupa działa 2 godziny, wywar spowalnia stygnięcie o 15% — skutek trudno zauważyć.
    - c — mocne i krótkie: na godzinę zupa zatrzymuje głód, a wywar zmniejsza stygnięcie o połowę — wywar działa jak gałąź „Ciepły posiłek”.
  - Source: Mariusz, 2026-12-28, przez doradcę dnia, „zgadzam się na rekomendacje”, 4 a
- 5. Co się dzieje, gdy postać zje obie potrawy?
  - Answer: a — działa tylko ostatnio zjedzona. Słaby punkt: zjedzenie drugiej za wcześnie marnuje pierwszą, więc gra to pokazuje.
  - Not chosen:
    - b — każda działa osobno, obie naraz — najlepszy program zawsze je wszystko, a przy sześciu potrawach premii robi się dużo.
  - Source: Mariusz, 2026-12-28, przez doradcę dnia, „zgadzam się na rekomendacje”, 5 a
- 6. Jakie własne drzewo ma kucharz?
  - Answer: a — jedno, „Gotowanie”, z dużym garnkiem i gotowaniem na żarze; żar daje jedną próbę na rozpalenie, do godziny po zgaśnięciu. Słaby punkt: do czasu mięsa kucharz ma tylko jedno własne drzewo.
  - Not chosen:
    - b — od razu dwa drzewa, „Zupy” i „Napary” — każde ma na początek jedną potrawę.
    - c — jedno drzewo z samymi liczbami — ulepszenia nie zmieniają sposobu pisania programu.
  - Source: Mariusz, 2026-12-28, przez doradcę dnia, „zgadzam się na rekomendacje”, 6 a, „z gotowaniem na żarze ograniczonym do jednej próby na rozpalenie, do godziny po zgaśnięciu”
- 7. Czy zadanie dzieli się na dwa?
  - Answer: Tak: najpierw „kucharz” (wiersz 4 planu), potem „potrawy kucharza” (wiersz 17). Między scaleniami gra mówi wprost, że kucharz jeszcze nie gotuje.
  - Not chosen:
    - Jedno zadanie — prośba o scalenie łączy rysunki całej postaci, nowy rodzaj przedmiotu, gotowanie, skutki w ciele i obóz, a błąd w potrawach wstrzymuje też postać.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-28, „7 a”
- 11. Co odsłania gotowanie i potrawy?
  - Answer: Spotkanie kucharza. Oprawianie i budowle rozstrzygają zadania 6 i 9, które je wnoszą.
  - Not chosen:
    - Każda potrawa osobno, po zebraniu składnika — zaraz po spotkaniu nie ma czego gotować.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-28, „11 a”
- 15. Co, gdy ogień zgaśnie w trakcie gotowania albo postać zostanie napadnięta?
  - Answer: Ogień musi się palić na początku każdego gotowania. Zgaśnięcie nie przerywa, a napaść przerywa bez straty składników.
  - Not chosen:
    - Ogień musi się palić do końca — program często traci kwadrans.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-28, „15 a”; „Każde następne gotowanie ma znów wymagać palącego się ognia.”
- 16. Jak gracz widzi działanie potrawy i jak pisze o nim regułę?
  - Answer: Dopisek pod sytością albo temperaturą i warunek „Działanie potrawy” dla każdej postaci.
  - Not chosen:
    - Sam dopisek — reguły „zjedz wywar, gdy poprzedni przestał działać” nie da się napisać.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-28, „16 a”
- 17. Co w tym zadaniu robi się z przyrządem do pomiaru balansu?
  - Answer: Tylko tyle, żeby dotychczasowe wyniki się nie zmieniły.
  - Not chosen:
    - Całość tutaj — nie ma jeszcze mapy kucharza, na której dałoby się to sprawdzić.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-28, „17 a”
- 18. Kiedy gracz może wybrać „Ugotuj garnek” w programie obozowym?
  - Answer: a — gdy gałąź „Duży garnek” kupiła choć jedna postać gracza. Słaby punkt: wyjątek od zasady, że czynność z gałęzi wybiera się tylko w przejściu postaci, która ją kupiła.
  - Not chosen:
    - b — od chwili poznania kucharza — gracz może napisać regułę, której nikt jeszcze nie wykona.
    - c — duży garnek tylko na mapie — gałąź za 3 punkty nic nie daje tam, gdzie gotuje się najwięcej.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-28, „1 a”
- 19. Czy postać bez programu obozowego sama zjada potrawy?
  - Answer: a — tylko gdy nie ma innego jedzenia. Słaby punkt: wyjątek od zasady „bierze to, czego jest najwięcej”.
  - Not chosen:
    - b — jak każde jedzenie — zapas zupy na wyprawę może zniknąć, dopóki gracz nie ustawi „zostaw co najmniej N”.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-28, „2 a”
- 20. Gdzie w obozie widać działającą potrawę?
  - Answer: a — na karcie postaci, przy „W obozie”. Słaby punkt: dłuższa linia na telefonie.
  - Not chosen:
    - b — nigdzie — reguła „Działanie potrawy” reaguje w obozie na liczbę, której gracz nie widzi.
  - Source: doradca dnia za Mariusza, niepotwierdzone przez Mariusza, 2026-12-28, „3 a”

## Context

- Zależy od `kucharz_loop2.md`, a przez nie od pracy w obozie, której w grze jeszcze nie ma.
- Programy obozowe są w grze (PR 281, e93e1c49, zapis wersji 35) i opis jest z nimi sprawdzony. Listy czynności i warunków programu obozowego stoją w `src/browser/sim/data/camp-programs.ts`, a podpowiedzi warunków w polu `suggests` w `src/browser/sim/data/conditions.ts`. Panel programu obozowego liczy wybór jak poza przejściem (`run: null` w `src/browser/view/program-panel.tsx`), stąd pytanie 18. Numer wersji zapisu bierze się o jeden wyższy od tego na `main` przy scalaniu.
- Darmowa droga sprawdzona na liczbach: rozpalenie kosztuje 2 patyki i daje 60 minut, więc bez dokładania mieszczą się w nich 4 gotowania po 15 minut, a z trzema stopniami „Szybkiego gotowania” 7 po 9 minut. „Gotowanie na żarze” dodaje jedno na każde rozpalenie. Składników schodzi zawsze 3 na porcję, z „Dużym garnkiem” 9 na 3 porcje, a jedyną darmową jest porcja z „Dodatkowej porcji”. W obozie jedno rozpalenie daje 8 godzin, czyli 32 gotowania po 15 minut na kucharza; tam granicą są składniki, a nie opał, tak samo jak przy wytwarzaniu.
- Rachunek potraw (dane `src/browser/sim/data/balance.ts`, bez pomiaru w grze): zupa to 50 sytości i 54 oszczędzonej, razem ok. 104, wobec 75 z suszonej jagody z tych samych 3 jagód. To najwięcej, ile zupa może dać: zjedzona powyżej 50 sytości część marnuje, a do tego wymaga ognia i 15 minut. Na mapie o temperaturze 7 °C ciało bez ubrania zaczyna marznąć po ok. 33 minutach, z wywarem po ok. 44.
- Grzyby i zioła leżą dopiero na mapach Zbocza, po spotkaniu kucharza, więc pierwsze potrawy używają jagód i mchu.
- Wzorem skutku po jedzeniu jest „Ciepły posiłek”: pole `warmMeal` w `src/browser/sim/landing.ts` (`mealEaten`), `run.ts` i `worn.ts`.
- Ikony: `.runs\project-refinement\kucharz\ikony-do-wyboru.png`, pliki SVG w `ic\` obok.
- `balance/craftwork.mjs`, `isCraftsmanThing`, uznaje za rzecz rzemieślnika każdą, której któryś archetyp nie umie zrobić, więc mogłaby objąć też potrawy.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Definicja `definicja_projektu_6_loop2.md`, odcisk 4e34c308.

- (new) — How does one dish differ from another? — zapisuje to zadanie:
  > Each dish is better than the others in a context of its own and none is the best for everything. Several dishes may give the same effect from different ingredients.
- (new) — In what state of body does a character enter a map run? — zapisuje to zadanie; pierwsze zdanie jest prawdziwe już po zadaniu 3, drugie po tym:
  > A character enters every map run with full satiety, body temperature and health, whatever its state at the camp was. The effect of a dish eaten at the camp does not go with it into a map run, so a dish that is to act on a map is carried there.
- D-479 — Which character skill do the making and the use of an item grow? — całość zapisuje zadanie 6; po tym zadaniu prawdziwa jest część o gotowaniu:
  > The making and the use of an item, the cooking of a dish and the dressing of a carcass apart, grow the character skill of its kind — food „Jedzenie”, healing „Opatrywanie małych ran”, fuel „Wytwarzanie ogniska” and the use of a weapon „Walka bronią jednoręczną” — and the making of weapons, of tools and of clothing grows three character skills, one for each of these kinds, which stand among the predispositions of the craftsman and not of the mage. The making of the rope, the making of the item that raises the backpack's height (D-64) and the repair of a weapon with a rope grow one of those three skills, as the game's data give, while the mage's spell „Odnów” stays a spell of the mage (D-145).
  >
  > A skill that grows by an action whatever its target, as „Rzucanie czaru Płomyk” does by a lighting and „Zbieranie małych przedmiotów” by a gathering, grows by it with every item.
  >
  > The taking apart of a campfire, „Rozbierz — ognisko”, grows „Wytwarzanie ogniska” too.
  >
  > The dressing of a carcass into meat and the cooking of a dish grow character skills of the cook, which stand among its predispositions and not among those of the mage or the craftsman. Eating anything and the making of simple food, such as the dried berry, grow „Jedzenie”, which the archetypes share.
- (new) — What does a character at the camp do, and what stops its work? — całość zapisuje zadanie 11; po tym zadaniu prawdziwe jest „and cooking”: ani głód, ani zgaszone ognisko nie zatrzymują gotowania jako pracy, a ognia wymaga ono samo, poza próbą na żarze.
- D-58 — What cools a character's body? — zmienia się: dochodzi wywar, pod tą samą granicą co ubrania i „Ciepły posiłek”.
- D-337 — dopiski pod sytością i temperaturą — zmienia się według punktu 4.
- D-380 — brak ognia przed brakiem składników — zostaje.
- D-992 — Which actions and conditions does a camp program hold? — zmienia się: na listę czynności wchodzą „Ugotuj” i „Ugotuj garnek”, a na listę warunków „Działanie potrawy”. Dziś, bez rozpalania latarenką, które dodaje zadanie „kucharz”:
  > A camp program (D-991) holds only the actions „Zjedz”, „Zapal — ognisko”, „Skrzesaj — ognisko”, „Zasil” and „Wytwórz”, that one with every thing that needs no furnace, and only the conditions „Zawsze”, „Sytość”, „Energia natury”, the stock and „Czas palenia ogniska”, with their directions and joined as in a map program; the program check refuses every other.
- D-289 — What does the rule panel show greyed, and with which reason? — zmienia się według pytania 18; dziś poza przejściem czynność z gałęzi stoi wyszarzona z powodem „wybierzesz w przejściu postaci, która ją kupiła”.
- D-988, D-989 — co warunek podpowiada w nowej regule — zostają; dane dostają podpowiedzi z punktu 5.
- D-126 — reguła spoza umiejętności postaci jest pomijana — zostaje, także w obozie.
- D-447 — co karta postaci mówi w obozie — zmienia się według pytania 20, po zmianie z zadania „praca w obozie”.
- D-376, D-290 — liczby warunków i grupy w panelu reguły — zmieniają się: dochodzą „Działanie potrawy” i gotowanie.
- D-121 — co odsłania czynności i rzeczy — zmienia się według punktu 8.
- D-495, D-496 — progi umiejętności i poziomy gałęzi — zmieniają się: dochodzi „Gotowanie”.
- D-493, D-770 — punkty kupują około dwóch trzecich drzewa, a każde drzewo ma gałąź, która nie jest liczbą — zostają.
- D-193 — jedna czynność daje jedną wprawę, także gdy daje kilka sztuk — zostaje.
- D-22 — losowość — zostaje w kształcie po zadaniu 3; „Dodatkowa porcja” jest nowym rodzajem losowania z własnym generatorem.
- D-68, D-69 — wypalone ognisko i dokładanie — zostają.
- D-711, D-720 — ruch i rekwizyt czynności — zostają; dochodzi ruch gotowania.
- D-206 — starsze zapisy — zostaje.
- D-438, D-477, D-982 — przyrząd do pomiaru balansu — zostają.

## Settlements to record

Candidates: 5 shown, 5 accepted — 2026-12-28

Wiersz 1 i jedna próba na żarze w wierszu 2 to wybory Mariusza. Resztę przyjął doradca dnia za Mariusza, niepotwierdzone przez Mariusza.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Działa tylko ostatnio zjedzona potrawa. | sentence wpisu „How does one dish differ from another?” | pytanie 5 (wybór Mariusza) | czy działanie dwóch potraw się sumuje |
| 2 | Ogień musi się palić na początku każdego gotowania; wyjątkiem jest jedna próba na żarze na rozpalenie, do godziny po zgaśnięciu. | decision | jedna próba na żarze: pytanie 6 (wybór Mariusza); ogień na początku każdego gotowania: pytanie 15 (doradca dnia za Mariusza, niepotwierdzone) | gotowanie bez końca na jednym rozpaleniu albo przerywane zgaśnięciem |
| 3 | Potrawy liczy się w sztukach i nie mają własnych liczb, więc gałęzie kucharza zmieniają gotowanie, a nie potrawę. | decision | „To do” 2 i 7 | premia kucharza zapisana w każdej porcji |
| 4 | Warunek „Działanie potrawy” ma każda postać. | sentence of D-376 | pytanie 16 | warunek tylko dla kucharza |
| 5 | Spotkanie kucharza odsłania gotowanie i obie pierwsze potrawy. | sentence of D-121 | pytanie 11 | odsłanianie po zebraniu składnika |

## Out of scope

- Przepisy i pozostałe potrawy (zadania 5, 6 i 7), oprawianie zwierząt (6), kuchnia (9).
- Osobny garnek jako rzecz w plecaku.
- Pełny pomiar map i ostateczne liczby (zadanie 15).

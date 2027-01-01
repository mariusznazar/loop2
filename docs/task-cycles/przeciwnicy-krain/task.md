---
title: "loop2: przeciwnicy krain — w podróży napadają, a im dalej od obozu, tym są silniejsi"
status: draft
created: 2027-01-01
updated: 2027-01-01
tags: [zadanie]
related: notes of the author's backlog
---

# loop2: przeciwnicy krain — w podróży napadają, a im dalej od obozu, tym są silniejsi

Status: ready for cycle
Project relation: plan item: plan_projektu_7_loop2.md — przeciwnicy-krain
Defect introduced by: none

## Description

### Need

- Po zadaniu pierwsza-podroz postaci w podróży nikt nie napada, a temperatura i zasoby są trudniejsze tylko do 40. kafelka od obozu. Nic więc nie stawia granicy temu, jak daleko postać dojdzie.
- Gracz ma poprawiać program po to, żeby dojść dalej. Tę granicę mają stawiać głównie przeciwnicy, którzy rosną z odległością bez końca.

### To do

1. **Przeciwnicy w danych krainy.** Każda kraina podróży ma w danych gry listę przeciwników: kto napada, od jakiej odległości od obozu, z jaką szansą na minutę gry i po jakim czasie spokoju. Kolejnego przeciwnika z katalogu gry dokłada się krainie samym wpisem w danych. Wszystkie liczby tego punktu oraz punktów 2 i 3 stoją w jednym miejscu w danych i są wartościami startowymi, które ustawi zadanie 15 planu:

   | Kraina | Przeciwnik | Od odległości | Szansa na minutę | Czas spokoju przy obozie |
   |---|---|---|---|---|
   | Las | lis | 0 | 1 % | 120 min |
   | Las | wilk | 10 | 1 % | 120 min |
   | Las | niedźwiedź | 25 | 0,5 % | 120 min |
   | Pustkowie | wilk | 0 | 1 % | 120 min |
   | Pustkowie | niedźwiedź | 20 | 0,5 % | 120 min |
   | Martwa strefa | wilk | 0 | 1 % | 120 min |

   Liczby napaści na mapach zostają, jakie są, i nie muszą pasować do liczb krainy.
2. **Napaść w podróży.** O napaści decydują kraina i odległość od obozu kafelka, na którym postać stoi w danej minucie.
   - Czas spokoju liczy się od wyruszenia i od końca każdej walki, jak na mapie. Jest o 2 minuty krótszy za każdy kafelek odległości, ale nie krótszy niż 40 minut. Szansa na minutę nie zależy od odległości.
   - Po ucieczce czarem „Podmuch” liczy się połowa czasu spokoju, także poniżej 40 minut.
   - W minucie, w której może napaść kilku przeciwników, ich szanse się dodają, a napada najwyżej jeden, tym częściej, im większą ma szansę.
   - Reszta jest jak na mapie: napaść przerywa trwającą czynność, pierwsza napaść danego przeciwnika jest odkryciem i zatrzymuje podróż, a w minucie wejścia na kafelek obozu podróż kończy się powrotem, bez napaści.
3. **Siła przeciwnika.** Zdrowie, każdy cios i kontratak rosną o 2 % liczb z map za każdy kafelek odległości od obozu, bez górnej granicy, zaokrąglone do całości, a równe połówki w górę: niedźwiedź 25 kafelków od obozu bije łapą za 11, a kontratakuje za 23.
   - Liczy się odległość kafelka, na którym zaczęła się walka, i zostaje ta sama do jej końca.
   - Kolejność ciosów, zapowiedzi, wytrzymałość, szansa na unik i łup są takie jak na mapie. Na mapach nic się nie zmienia.
4. **Warunek „Czas do możliwej napaści”** czyta w podróży czas dla kafelka, na którym postać teraz stoi, i dla tego z jego przeciwników, który może napaść najwcześniej. Innych kafelków nie sprawdza. Gdzie nikt nie napada, działa jak na mapie bez napaści. Gdy postać przejdzie na kafelek z dłuższym czasem spokoju, warunek może przestać być spełniony jeszcze przed walką. Jego zakres liczb się nie zmienia.
5. **Co gracz widzi w walce.** Pasek przeciwnika, opis walki w kronice i w oknie końca oraz scena działają w podróży jak na mapie i pokazują prawdziwe liczby tego przeciwnika: pełne zdrowie, zdrowie po każdej turze i siłę ciosów. Te same liczby czytają znaki przy regułach, które mówią, czy reguła ruszy: reguła „Zdrowie przeciwnika co najmniej 30” jest spełniona przeciw wilkowi 20 kafelków od obozu, bo ma on 34 zdrowia. Osobnego napisu o odległości nie ma.
6. **Strona podróży, sekcja „Krainy”.** Pod każdą krainą stoi linia o jej przeciwnikach, złożona z danych:
   - Las: „napada lis, od 10 kafelków wilk, od 25 kafelków niedźwiedź”;
   - Pustkowie: „napada wilk, od 20 kafelków niedźwiedź”;
   - Martwa strefa: „napada wilk”.

   Przeciwnicy stoją od najbliższego obozu, po przecinku, a przy tej samej odległości w kolejności z danych; gdy nikt nie napada od zera, linia zaczyna się „napada od 5 kafelków wilk”. Pod krainą bez przeciwników linii nie ma.

   Pod listą stoi zdanie „Im dalej od obozu, tym przeciwnicy są silniejsi i napadają częściej.”.
7. **Ekran Wiedza.** Na karcie przeciwnika „Skąd” wymienia po mapach także krainy, gdy podróże są otwarte: „w podróży: Las, Pustkowie, Martwa strefa”, każdą, w której ten przeciwnik napada, po przecinku za mapami albo samą, gdy żadna otwarta mapa go nie ma.
8. **Zapis gry.** Walka w podróży, trwająca i ostatnia, zapisuje odległość od obozu, na której się zaczęła, więc po wczytaniu gry toczy się i opisuje tymi samymi liczbami. Numer wersji zapisu rośnie do następnego; trwająca podróż ze starszego zapisu kończy się jak bezpieczny powrót, tak jak dziś.
9. **Skill `loop2-play`**, w opisie podróży, mówi o napaściach i o tym, jak obejrzeć walkę w podróży.

### Acceptance criteria

- Test pokazuje, że przejście każdej mapy z tym samym programem i ziarnem daje ten sam wynik co przed zmianą.
- Test dokłada krainie przeciwnika samymi danymi i ten przeciwnik napada od swojej odległości.
- W prawdziwej grze, na komputerze i na telefonie 360 × 740, agent ogląda w podróży walkę wygraną i śmierć w walce z przeciwnikiem silniejszym niż na mapie, a po wczytaniu gry w środku walki liczby się zgadzają.

### Questions to settle

- 1. Kto napada, gdy w tym samym miejscu krainy może napaść kilku przeciwników?
  - Answer: Gra losuje: każdy ma własną szansę na minutę, napada najwyżej jeden, a częściej ten, kto ma większą szansę. Przyjęty koszt: tam, gdzie przeciwników jest więcej, napaści są częstsze, a daleko od obozu czasem trafia się łatwy lis.
  - Not chosen:
    - zawsze najsilniejszy z możliwych — daleko w Lesie jest już tylko niedźwiedź, więc program nie musi odróżniać przeciwników
    - losowanie po równo — niedźwiedzia nie da się zrobić rzadszym od lisa
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „1 a”.
- 2. Od jakich liczb zaczynają przeciwnicy podróży?
  - Answer: Od liczb z punktów 1–3, które stoją w jednym miejscu w danych jako wartości startowe. Przyjęty koszt: są policzone na kartce, nikt nimi jeszcze nie grał.
  - Not chosen:
    - liczby wybiera agent, który pisze kod — poznaje się je dopiero po fakcie, w PR
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „2 a” i „liczby trzymaj w jednym miejscu w danych, jako wartości startowe, które ustawi zadanie 15”.
- 3. Czy gracz przed wyruszeniem czyta, kto w której krainie napada?
  - Answer: Tak, na stronie podróży, pod każdą krainą i w jednym zdaniu pod listą. Przyjęty koszt: trzy linie i zdanie więcej, a gracz zna niedźwiedzia, zanim go spotka.
  - Not chosen:
    - nie, gracz odkrywa to w podróży — pierwsza śmierć od niedźwiedzia wygląda na przypadek, a program trudno przygotować
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „3 a”.
- 4. Czy pasują rzeczy przyjęte bez wariantów: prawdziwe liczby w walce bez osobnego napisu, krainy na karcie w Wiedzy, warunek liczony dla kafelka postaci, „Podmuch” skracający spokój także poniżej 40 minut?
  - Answer: Tak, wszystkie cztery. Warunek czyta tylko kafelek, na którym postać stoi, bez liczenia czegokolwiek dla innych kafelków.
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „4 a–d tak” i „wystarczy kafelek, na którym postać stoi”.

## Context

- Cel w planie: „W podróży napadają przeciwnicy krainy, każdy od swojej odległości, a im dalej od obozu, tym mają więcej zdrowia i mocniejsze ciosy i napadają częściej, aż do najkrótszej przerwy.”
- Definicja projektu, „In scope”, punkty 3, 6, 16, 25 i 26, w częściach o przeciwnikach.
- Co dają liczby na start, policzone, nie sprawdzone w grze:
  - wilk (na mapie 24 zdrowia, najmocniejszy cios 10) ma 20 kafelków od obozu 34 i 14, a 40 kafelków 43 i 18;
  - niedźwiedź (na mapie 66 i 24) ma 25 kafelków od obozu 99 i 36;
  - napaść w Lesie wypada średnio co około 220 minut przy obozie, 130 minut 20 kafelków dalej i 80 minut od 40. kafelka. Na mapie „Las — głębiej” co około 90 minut.
- Ostateczne liczby ustawia zadanie 15 planu na podstawie prób w grze. Ich zmiana nie zmienia świata odtwarzanego z ziarna, więc sama nie wymaga nowej wersji zapisu.
- Zakres „Zdrowie przeciwnika” (0–100) i granica 40 rund zostają; oba pytania należą do zadania 15 planu.
- Kod odczytany 2027-01-01 na gałęzi `task/pierwsza-podroz` (`300cfd0d3`). Zadanie rusza po porządku (zadanie 6 planu), który może przesunąć miejsca w kodzie, więc cykl szuka ich po zachowaniu. Dziś:
  - napaść losuje koniec minuty gry i bierze tylko pierwszego przeciwnika mapy, a w podróży żadnego;
  - „Czas do możliwej napaści” w podróży nie jest nigdy spełniony w kierunku „poniżej”;
  - zdrowie i ciosy przeciwnika czytają wprost z katalogu osobno walka, znaki przy regułach w minutach walki, pasek przeciwnika i opis walki; scena bierze obrażenia z zapisu tur;
  - zapis trwającej walki trzyma nazwę przeciwnika i minuty, a rozstrzygniętej także przebieg tur, ale bez pełnego zdrowia przeciwnika.
- Podniesiony numer wersji: `guidelines/coding-saved-game.md`, „Wersja podnoszona razem z kształtem”. Zadanie nie idzie naraz z innym, które podnosi numer wersji, w tym z zadaniami 7 i 9 planu.
- Zadanie zmienia, jak gra się toczy, ale nie dodaje mapy, więc przed scaleniem nie ma pomiaru.
- Do zadania 9 planu powrót z podróży nie płaci wprawy, także za walkę.
- Zdrowie i ciosy przeciwnika tej walki podaje po tym zadaniu jedno miejsce w zasadach gry, a walka, znaki przy regułach, pasek przeciwnika i opis walki tylko je wołają; termin w tabeli „Znane powtórzenia” w the author's note on the frames of new mechanics (doradca dnia w imieniu Mariusza, 2027-01-01, niepotwierdzone przez Mariusza).
- Nowe decyzje tego zadania biorą numery od D-1510 do D-1529; D-1161 i D-1162 zostają pod swoimi.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Z definicji projektu, wpisy, które to zadanie czyni prawdziwymi i zapisuje w całości:

- D-1161, „Whose are the lands of a journey?”. Dochodzi: „A land holds as well its opponents on a journey: who attacks in it, how often each attacks before the distance adds to it and the distance from the camp from which it attacks, and no game map is bound by these. An opponent is added to a land by a change of the game's data alone.”
- D-1162, „What grows harder with the distance from the camp?”. Dochodzi: „The opponents of a journey grow with the distance from the camp of the tile on which they attack, without end: their health and the damage of their blows and of their counterattack pass every number, and their attacks come ever more often, toward a shortest time between two attacks that the data give. An opponent keeps its numbers for the whole fight, and its sequence of moves, its stamina, its chance of a dodge and its loot are those it has on a game map.”

Uzasadnienia i odrzucone drogi obu wpisów podaje definicja.

Obecne decyzje:

- D-142: „An attack uses the per-game-minute chance and cooldown in its map's data, with the cooldown counted from the start of the map run and from the end of each encounter”. Zmiana: wiersze 1 i 4 w *Settlements to record*; w podróży liczby należą do krainy i odległości, więc zdanie „two continuing runs on one seed meet their first attack in the same minute” zostaje tylko dla map.
- D-376: „reads the game minutes left to the first minute in which the map can draw an attack (D-142), the fewest among the creatures of the map” i „It goes on holding from then until an encounter”. Zmiana: wiersz 3; drugie zdanie zostaje tylko dla map.
- D-1240: „The fox has 30 health”, „The wolf has 24 health”, „The bear has 66 health”. Zmiana: w podróży są to liczby przy obozie, od których rosną zdrowie i ciosy (D-1162).
- D-22: „one generator for each kind of draw — attacks, gathering, the map's layout and wandering among them”. Bez zmiany; napaści podróży losuje ten sam rodzaj losowania z ziarna podróży. Tylko uzasadnienie wpisu, że dwa programy na jednym ziarnie spotykają napaści w tych samych minutach, mówi odtąd o mapach.
- D-71: „a continuing run tries an eligible attack before the ordinary program pick”. Bez zmiany; w podróży tak samo, po sprawdzeniu powrotu do obozu.
- D-143: „each creature comes into it at its own first attack, with the game paused after the attack minute and before the first combat turn”. Bez zmiany.
- D-146: „The current data limits an encounter to 40 rounds”. Bez zmiany.
- D-147: „before the turns it gives the creature's starting health and its whole sequence of moves (D-1240) with the kind of each”. Zmiana: wiersz 5.
- D-151: „both offer 0–100 in steps of 1”. Bez zmiany.
- D-416: „for a creature the open maps it attacks on, „Skąd””. Zmiana: wiersz 6.
- D-480: „A beaten attack leaves the loot the data of its creature give”. Bez zmiany.
- D-1261: „Whether a dodge succeeds depends on the seed of the map run, the minute of the attack, the round and the side that dodges”. Bez zmiany.
- D-1264: „right under the body row stand the health of the creature and, where it has a defence, its stamina”. Zmiana: wiersz 5.
- D-1470: „leads to the page of a journey with the card „Wyślij w podróż””. Zmiana: wiersz 2.

## Settlements to record

Candidates: 6 shown, 6 accepted — 2027-01-01

Wiersze 1 i 2 to wybory doradcy dnia między wariantami, a 3–6 rzeczy, które potwierdził w pytaniu 4; wszystkie w imieniu Mariusza, niepotwierdzone przez niego.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Gdy na kafelku podróży może napaść kilku przeciwników, ich szanse na minutę się dodają, a napada jeden, tym częściej, im większą ma szansę. | decision | pytanie 1 | zawsze pierwszego z listy albo najsilniejszego |
| 2 | Strona podróży mówi przy każdej krainie, kto w niej napada i od jakiej odległości, i że dalej od obozu przeciwnicy są silniejsi i napadają częściej. | sentence of D-1470 | pytanie 3 | stronę bez słowa o przeciwnikach |
| 3 | „Czas do możliwej napaści” czyta w podróży przeciwników kafelka, na którym postać stoi, i bierze tego, który może napaść najwcześniej. | sentence of D-376 | pytanie 4 | warunek liczony dla całej krainy albo dla drogi przed postacią |
| 4 | W podróży ucieczka czarem „Podmuch” skraca czas spokoju o połowę także poniżej najkrótszego. | sentence of D-142 | pytanie 4 | najkrótszą przerwę także po ucieczce |
| 5 | Walka w podróży pokazuje prawdziwe liczby przeciwnika w tych samych miejscach co na mapie, bez osobnego napisu o odległości. | sentence of D-1264 i D-147 | pytanie 4 | liczby z map albo dodatkowy napis |
| 6 | Karta przeciwnika na ekranie Wiedza wymienia w „Skąd” po mapach krainy podróży, w których napada, gdy podróże są otwarte. | sentence of D-416 | pytanie 4 | same mapy |

## Out of scope

- Nowe rodzaje przeciwników i nowe zachowania w walce.
- Ustawianie liczb na podstawie prób w grze, zakres „Zdrowie przeciwnika” i granica 40 rund — zadanie 15 planu.
- Warunki „Odległość od obozu” i „Jestem w” — zadanie 7; wprawa za walkę w podróży — zadanie 9; podróż w tle — zadanie 10.

---
title: "loop2: rekordy i wprawa — postać pamięta, jak daleko zaszła, a powrót płaci wprawę za dalszą drogę"
status: draft
created: 2027-01-01
updated: 2027-01-01
tags: [zadanie]
related: ["the project note", "a note of the author's backlog", "a note of the author's backlog", "a note of the author's backlog", "a note of the author's backlog"]
---

# loop2: rekordy i wprawa — postać pamięta, jak daleko zaszła, a powrót płaci wprawę za dalszą drogę

Status: ready for cycle
Project relation: plan item: plan_projektu_7_loop2.md — rekordy-i-wprawa
Defect introduced by: none

## Description

### Need

- Po zadaniu pierwsza-podroz powrót z podróży daje sam łup: postać nie rośnie od najtrudniejszej rzeczy w grze, a po zamknięciu okna końca nic nie mówi, jak daleko zaszła.
- To zadanie daje graczowi powód, żeby poprawić program i dojść dalej: dwa rekordy każdej postaci i wprawę za drogę dalej niż dotychczasowy najdalszy powrót.

### To do

1. **Dwa rekordy każdej postaci.**
   - „Najdalej” to największa odległość od obozu kafelka, na którym postać kiedykolwiek stała w podróży. Rośnie od razu w trakcie podróży i zostaje po każdym jej końcu: po powrocie, śmierci, „Zakończ”, „Restart” i wyzerowaniu gry, po którym postać zostaje.
   - „Najdalej z powrotem” to największe „Najdalej w tej podróży” z podróży, z których postać wróciła do obozu. Rośnie w minucie powrotu.
   - Nowa postać ma obie liczby równe 0.
2. **Zerowanie.** Śmierć, która kasuje całą wprawę postaci, ustawia „Najdalej z powrotem” na 0, a „Najdalej” zostawia. Tak samo działa taka śmierć w podróży, w ręcznym przejściu mapy i w pętli. Śmierć, po której wprawa zostaje, rekordów nie zmniejsza.
3. **Wprawa z podróży.**
   - Powrót do obozu wypłaca postaci wprawę za te czynności, które dały efekt na kafelku dalej od obozu niż jej „Najdalej z powrotem” na początku tej podróży, w drodze tam i z powrotem. Liczy się kafelek, na którym postać stoi w chwili efektu, a nie cel czynności. Liczą się te same czynności co na mapie, także ciosy i uniki w walce.
   - Kafelek w odległości równej progowi się nie liczy. Przy progu 0 liczy się wszystko poza kafelkiem obozu.
   - Śmierć, „Zakończ” i „Restart” przed powrotem nie dają żadnej wprawy.
   - Następna podróż, także po „Restart”, bierze próg z rekordu, jaki postać ma w chwili wyruszenia.
   - Czynność zrobiona bliżej niż próg odkrywa nowe rzeczy i drzewa umiejętności tak samo jak dziś, choć wprawy nie daje.
4. **Zmiana programu w trakcie podróży** nie zmienia ani rekordów, ani wprawy, ani łupu.
5. **Nowa wersja gry i wyzerowanie gry.**
   - Podróż, która trwa, gdy nowa wersja gry przenosi zapis, kończy się jak powrót także dla rekordów i wprawy: oba rekordy się liczą, a wprawa jest wypłacona jak w punkcie 3. Postacie zachowują oba rekordy. Zdanie „Podróż zakończyła się bezpiecznym powrotem do obozu.” zostaje bez dopisku.
   - Wyzerowanie gry, które zamyka podróż, nie daje wprawy ani „Najdalej z powrotem”.
   - Wyzerowanie samych „Map” nie kasuje rekordów. „Postacie” kasują je razem z postaciami.
6. **Karta postaci w Siedzibie** ma linię „Podróże: najdalej 31 kafelków, z powrotem 18”, gdy „Najdalej” postaci jest większe od 0. Linia stoi pod wszystkim, co karta mówi o bieżącym zajęciu postaci, z „Zatrzymaj” włącznie, a nad raportem i przyciskiem na dole. Liczba kafelków odmienia się jak na ekranie podróży. Na ekranie Postać rekordów nie ma.
7. **Pas „Podróż” na ekranie Mapy** pokazuje „{imię} · najdalej 31 kafelków · najdalej z powrotem 18” w miejscu napisu „Las · Pustkowie · Martwa strefa”:
   - postaci wybranej w przełączniku nad zakładkami;
   - przy „Cała drużyna”, a także gdy przełącznika nie ma, postaci z największym „Najdalej”, a przy równych pierwszej w kolejności drużyny;
   - gdy „Najdalej” pokazywanej postaci to 0, zostaje napis z nazwami krain.

   To zmienia ustalenie zadania pierwsza-podroz, że przełącznik postaci nie zmienia pasa. Wyszukiwarka dalej go nie zmienia, a przycisk pasa działa jak dotąd.
8. **Strona podróży** ma nad sekcją „Krainy” sekcję „{imię} w podróży” o postaci wybranej w karcie „Wyślij w podróż”:
   - dwa wiersze, „najdalej” i „najdalej z powrotem”, każdy z liczbą w postaci „18 kafelków od obozu”, także gdy jest to 0;
   - pod nimi zdanie „Wprawę daje tylko to, co {imię} zrobi dalej niż 18 kafelków od obozu, jeśli wróci.”, a przy progu 0 „Wprawę daje wszystko, co {imię} zrobi poza obozem, jeśli wróci.”;
   - gdy w karcie nie ma wybranej postaci, sekcji nie ma;
   - na telefonie sekcja stoi pod kartą wysyłania, nad „Krainy”.
9. **Ekran podróży** ma linię o wprawie tam, gdzie ekran przejścia mapy ma „Wprawa w tym przejściu: …”:
   - dopóki żadna czynność się nie policzyła, „Wprawa dopiero dalej niż 18 kafelków od obozu.”, a przy progu 0 nic. Liczba to próg z początku tej podróży, a zdanie zostaje także po jej końcu;
   - potem „Wprawa w tej podróży: Eksploracja +3 · …”, tylko z tym, co powrót wypłaci. Linia zostaje po końcu podróży, do „Restart” albo „Zakończ”, także po śmierci, jak na mapie.
10. **Okno końca podróży:**
    - do „Najdalej w tej podróży: 24 kafelki od obozu” dochodzi po powrocie „ · nowy rekord powrotu”, gdy podróż zaszła dalej niż próg z jej początku, a po śmierci „ · nowy rekord”, gdy zaszła dalej niż „Najdalej” sprzed podróży;
    - po powrocie przy linii o łupie dochodzi linia „Wprawa: Eksploracja +3 · …”, a gdy nic się nie policzyło, „Bez wprawy: liczy się tylko to, co postać zrobi dalej niż 18 kafelków od obozu.”, przy progu 0 „Bez wprawy: liczy się tylko to, co postać zrobi poza obozem.”;
    - po śmierci linii o wprawie nie ma, a gdy śmierć skasowała całą wprawę, okno nie mówi o wyzerowanym rekordzie;
    - okno mówi to samo po odświeżeniu strony i wczytaniu gry.
11. **Numer wersji zapisu** rośnie do następnego. Postacie ze starszego zapisu zaczynają od 0 i 0, a podróż, która w nim trwa, kończy się jak powrót: liczy oba rekordy i wypłaca całą zebraną w niej wprawę, także tę z kafelka obozu, bo starszy zapis nie mówi, gdzie ją zebrano. Podróż już zakończona, ale niezamknięta, nie daje ani rekordu, ani wprawy.
12. **Skill `loop2-play`** mówi, gdzie widać rekordy i kiedy podróż daje wprawę.
13. **Umiejętności w trakcie podróży.**
   - „Kup” na ekranie Postać działa u podróżującej postaci przez całą podróż, także bez pauzy, za punkty, które postać już ma. Kupiony stopień działa w tej podróży od następnej minuty gry.
   - „Cofnij” u tej postaci jest nieaktywne, dopóki podróż trwa, także w pauzie; po jej końcu działa jak dotąd.
   - Wprawa zebrana w tej podróży dalej przychodzi dopiero po powrocie, jak w punkcie 3, więc nie daje punktów w drodze.
   - „Restart” podróży wyrusza z umiejętnościami, które postać ma w tej chwili, z kupionymi po drodze stopniami i wypłaconą wprawą.
   - Zdanie w zakładce „Umiejętności” mówi podczas trwającej podróży: „Postać jest w podróży. Kupiony stopień działa od razu, a cofnąć go można dopiero po podróży.” Po jej końcu tego zdania nie ma.
   - Kupowanie u postaci na mapie i w pętli się nie zmienia.

### Acceptance criteria

- W prawdziwej grze, na komputerze i na telefonie 360 × 740: pierwszy powrót daje wprawę i rekord, powrót z bliższej podróży nie daje wprawy, a śmierć dalej niż „Najdalej” podnosi tylko „Najdalej”. Żaden z ekranów z punktów 6–10 nie przewija się w bok, a żaden napis nie wychodzi poza swoje miejsce.
- W prawdziwej grze postać z wolnym punktem kupuje stopień, gdy jej podróż idzie, a test pokazuje, że działa on w tej samej podróży. „Cofnij” jest wtedy nieaktywne, a ekran mówi dlaczego.
- Wprawa z przejścia mapy i z pętli oraz ich ekrany działają jak przed zmianą.

### Questions to settle

- 1. Kiedy i gdzie w Siedzibie widać rekordy postaci?
  - Answer: Jedna linia na karcie postaci, dopiero gdy postać była choć raz dalej niż obóz. Przyjęty koszt: gracz nie widzi liczb, zanim kogoś wyśle.
  - Not chosen:
    - ta sama linia u każdej postaci od otwarcia podróży, także z zerami — kilka kart z samymi zerami
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „1 a”.
- 2. Czyje rekordy pokazuje pas „Podróż” na ekranie Mapy?
  - Answer: Postaci z przełącznika, a przy „Cała drużyna” tej, która zaszła najdalej; dopóki pokazywana postać nigdzie nie była, zostają nazwy krain. Przyjęty koszt: przy całej drużynie nie widać pozostałych postaci.
  - Not chosen:
    - przy „Cała drużyna” linia dla każdej postaci — pas rośnie, a na telefonie spycha mapy w dół
    - przy „Cała drużyna” bez rekordów — w domyślnym widoku gracz ich nie widzi
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „2 a” i „zapisz w opisie jawnie, że zmienia ustalenie zadania 4 o przełączniku i pasie”.
- 3. Co ekran podróży mówi o wprawie w trakcie?
  - Answer: Najpierw zdanie o progu, a od pierwszej liczonej czynności listę tego, co powrót wypłaci. Przyjęty koszt: w drodze powrotnej, bliżej niż próg, lista stoi w miejscu bez wyjaśnienia.
  - Not chosen:
    - sama lista — gracz przez pół podróży nie wie, czemu wprawa nie rośnie
    - dodatkowa linia z wprawą, która się nie liczy — dwie podobne listy i dwa liczniki w zapisie
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „3 a”.
- 4. Co okno końca podróży mówi o rekordzie i wprawie?
  - Answer: Dopisek o nowym rekordzie, a po powrocie linię o wprawie albo o jej braku. Przyjęty koszt: okno po przejściu mapy wprawy nie pokazuje, więc oba okna się różnią.
  - Not chosen:
    - sam dopisek o rekordzie — po bliskim powrocie gracz nie wie, czemu nie dostał wprawy
    - nic nowego — gracz porównuje liczby sam, na innym ekranie
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „4 a”.
- 5. Czy wyzerowanie samych „Map” kasuje rekordy podróży?
  - Answer: Nie, oba zostają. Przyjęty koszt: mapy po takim wyzerowaniu znów płacą wprawę od początku, a podróż dopiero za dotychczasowym progiem.
  - Not chosen:
    - zerują się oba — postać z całą swoją wprawą dostaje ją za te same kafelki drugi raz, a „Najdalej” znika
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „5 a”.
- 6. Czy pasują rzeczy przyjęte bez wariantów?
  - Answer: Tak: „Najdalej” rośnie od razu i zostaje po każdym końcu podróży; sekcja „{imię} w podróży” jak na makiecie; rekordów nie ma na ekranie Postać; okno śmierci nie mówi o wyzerowanym rekordzie; starszy zapis zaczyna od 0 i 0, a trwająca w nim podróż kończy się jak powrót; zdanie po nowej wersji gry bez dopisku.
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „6 tak dla wszystkich liter” i „jeśli przeniesienie wprawy z podróży starszego zapisu okaże się drogie, wystarczy bezpieczny powrót bez wprawy, bo podróży jeszcze nikt nie gra”. Tego ustępstwa „To do” nie bierze: definicja każe wypłacić wprawę, a starszy zapis już ją przy podróży trzyma.
- 7. Czy umiejętności kupione w trakcie podróży działają w tej podróży?
  - Answer: Tak, od razu, za punkty, które postać już ma; „Cofnij” dopiero po podróży. Przyjęty koszt: opłaca się trzymać punkty na trudne miejsce, zamiast wydać je przed wyjściem.
  - Not chosen:
    - także wprawa z drogi liczona od razu — na listę pomysłów, bo trzeba ustalić śmierć i próg wprawy
    - stopień działający dopiero od następnego wyjścia — gracz nie może odpowiedzieć na to, co spotkało postać
  - Source: Mariusz, 2027-01-01: „a na teraz, b na listę pomysłów”. „Restart” z obecnymi umiejętnościami i treść zdania dobrał doradca dnia, niepotwierdzone przez Mariusza.

## Context

- Cel w planie: „Postać ma „Najdalej” i „Najdalej z powrotem” w Siedzibie i tam, skąd wysyła się ją w podróż, a powrót płaci wprawę tylko za to, co zrobiła dalej niż ten drugi rekord.”
- Definicja projektu, „In scope”, punkty 10, 17, 18, 30 i 33.
- Kierunek Mariusza: najpierw mechanika i podstawowe przykłady, bez komplikowania.
- Wzór wyglądu pasa i strony podróży: `a file in the author's private notes`, wybrany przez Mariusza; liczby są przykładowe.
- Zachowanie gry odczytane 2027-01-01 z gałęzi `task/pierwsza-podroz`, commit `300cfd0d3`. Zadanie 6 (porządek) może przesunąć miejsca w kodzie, więc cykl szuka ich po zachowaniu:
  - „Najdalej w tej podróży” liczy i zapisuje już gra, po każdej minucie;
  - podróż zbiera dziś wprawę za każdą czynność, bez względu na odległość, i nigdy jej nie wypłaca;
  - gra poznaje niektóre odkrycia po tym, że w danej minucie wzrosła zebrana wprawa (`practised` w `src/browser/sim/revealing-events.ts`). Samo niedoliczenie wprawy bliżej niż próg zgubiłoby te odkrycia, stąd ostatni podpunkt „To do” 3;
  - śmierć w podróży, w przejściu mapy i w pętli rozlicza jedna wspólna zasada (`teamAfterDeath` w `src/browser/sim/resurrection.ts`);
  - podróż zamyka i nowa wersja gry, i wyzerowanie gry; dziś oba bez wprawy.
- Okno końca porównuje podróż z rekordami sprzed niej, a rekordy postaci są już wtedy podniesione.
- Zadanie podnosi numer wersji zapisu, więc nie idzie naraz z żadnym innym, które go podnosi, w tym z zadaniem 8. Przepis: `guidelines/coding-saved-game.md`, „Wersja podnoszona razem z kształtem”.
- Zadanie zmienia, jak gra się toczy, ale nie dodaje mapy, więc przed scaleniem nie ma pomiaru.
- Po tym zadaniu gra nie poznaje żadnego odkrycia po wzroście zebranej wprawy, tylko po samym skutku czynności; termin w tabeli „Znane powtórzenia” w `ramy_mechanik_loop2.md` (doradca dnia w imieniu Mariusza, 2027-01-01, niepotwierdzone przez Mariusza).
- Nowe decyzje tego zadania biorą numery od D-1530 do D-1549.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Z definicji projektu, wpisy, które plan każe zapisać temu zadaniu, w całości:

- „What does a journey pay, and what does its end cost?”: „A journey ends well only when the character walks back to the camp, any step onto the tile of the camp ending it, and each such return brings its loot to the chest. A return pays practice only for what the character did farther from the camp than its „Najdalej z powrotem” stood at the start of the journey, on the way out and back.” · „A death on a journey costs what a death on a game map costs (D-190), a use of the resurrection included. „Zakończ” and „Restart” cost what they cost on a game map (D-183).” · „A journey going on when a saved game state is carried to a new version (D-206) ends as if the character had returned: with its loot, its practice and both its records. A reset (D-402) closes a journey as it closes a manual map run, with no practice and no record of a return.” Łup, koszt śmierci i „Zakończ” są prawdziwe już po zadaniach 2 i 3.
- „Which records of its journeys does a character keep?”: „Each character keeps two distances from the camp, each the fewest steps between a tile and the camp and never the steps the character made: „Najdalej”, the farthest it has been from the camp, a journey ended in death included, and „Najdalej z powrotem”, the farthest of the journeys it returned from, one ended by a new version of the saved game state included (D-206). A death that takes all the practice of the character sets „Najdalej z powrotem” to zero and leaves „Najdalej”. The player sees both at the character in Siedziba and where it is sent on a journey.”
- „What does a change of the program during a journey do to its result?”: „The player may change the program during a journey, and the change alters neither the records nor the practice nor the loot of the journey.”
- Niezmiennik `journey-practice`, metoda `test`: „The practice a journey adds to its character equals the practice of the actions the character did on it farther from the camp than its „Najdalej z powrotem” stood at the start where the journey ends at the camp or by the carrying of the saved game state, and is zero where it ends otherwise.” Jedyny wyjątek to podróż z zapisu sprzed tego zadania („To do” 11): wypłaca też wprawę z kafelka obozu. Cykl nazywa go w zdaniu, które zmienia w D-546, a test niezmiennika bierze podróże zaczęte po zmianie.

Obecne decyzje:

- D-190: „when the resurrection has no use left, it also takes all the character's practice”. Zmiana: dochodzi „Najdalej z powrotem”.
- D-193: „An action ending in effect adds one practice to the character skill its pair of verb and target grows, in the game minute of that effect”. Bez zmiany; podróż liczy z tego tylko czynności dalej niż próg.
- D-194: „A manual map run holds the practice it gathers separately by character skill and pays all of it once to the character”. Bez zmiany; podróż ma własną zasadę.
- D-200: „A character on a journey gets a branch rank bought in a pause of the journey or after its end alone” i „„Restart” of a journey takes the skills of the journey it replaces”. Zmiana: wiersz 9. W *Rejected* stoi tam stopień kupiony w dowolnej chwili i działający od następnej podróży; ten wybór jest inny, bo stopień działa od razu.
- D-287: „Podróż jest niezakończona. Kupiony stopień działa, a cofnięty przestaje działać od następnej podróży albo przejścia tej postaci”. Zmiana: wiersz 9, nowe zdanie.
- D-492 (cofanie ostatniego stopnia). Zmiana: wiersz 9, w trwającej podróży nieaktywne.
- D-201: „Below the body row the map-run view shows a line in the role `text`, „Wprawa w tym przejściu: {umiejętność} +{n} · …”, listing the skills with positive practice gathered in that run.” Zmiana: wiersz 3.
- D-206: „Carried are the characters with their gear, practice, branches and completed maps”. Zmiana: dochodzą oba rekordy.
- D-368: „says after a return and after a death how far from the camp the character went, and after a death also where it died”. Zmiana: wiersz 4.
- D-402: „„Mapy” leaves open the maps a new game opens, makes the characters forget which maps they completed and closes the map run and the loops as D-546 gives”. Zmiana: wiersz 5.
- D-447: „The card of a character on Siedziba shows that same line, always, under the character's name and archetype”. Zmiana: wiersz 1.
- D-489: „pays its practice to its character at that character's first completion of that map, once for each character and each map”. Bez zmiany; dotyczy map.
- D-546: „A journey that goes on ends at the carrying as a safe return to the camp, with no practice paid and no use of the resurrection taken”. Zmiana: wprawa jest wypłacona, a oba rekordy się liczą.
- D-1013: „the screen Mapy lets the player pick the whole team or one character, in a switch under the bar of tabs and over the content of every tab”. Zmiana: wiersz 2; przełącznik zmienia też pas „Podróż”.
- D-1470: „the strip „Podróż” with the pictures of the three lands stands above the regions of the screen Mapy and leads to the page of a journey with the card „Wyślij w podróż””. Zmiana: wiersz 2; karta dalej nie ma linii o wprawie, bo zdanie o niej stoi w sekcji postaci.

## Settlements to record

Candidates: 9 shown, 9 accepted — 2027-01-01

Wiersz 9 to wybór Mariusza. Wiersze 1–5 to wybory doradcy dnia między wariantami, wiersze 6–8 to rzeczy, na które się zgodził w pytaniu 6; wszystkie w imieniu Mariusza, niepotwierdzone przez niego. Cały opis przyjął tak samo doradca dnia, 2027-01-01: „opis przyjęty, razem z punktami 1–5 i ośmioma ustaleniami”.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Karta postaci w Siedzibie mówi oba rekordy w jednej linii, dopiero gdy postać była choć raz dalej niż obóz. | sentence of D-447 | pytanie 1 | linię z zerami u każdej postaci |
| 2 | Pas „Podróż” pokazuje rekordy postaci z przełącznika, a przy „Cała drużyna” tej, która zaszła najdalej, i nazwy krain, gdy ta postać nigdzie jeszcze nie była. | sentence of D-1470 i D-1013 | pytanie 2 | pas niezależny od przełącznika, jak po zadaniu 4 |
| 3 | Ekran podróży mówi, od jakiej odległości liczy się wprawa, a potem wymienia tylko tę, którą powrót wypłaci. | sentence of D-201 | pytanie 3 | listę całej zebranej wprawy |
| 4 | Okno końca podróży mówi o nowym rekordzie, a po powrocie także o wprawie albo o tym, czemu jej nie ma. | sentence of D-368 | pytanie 4 | samą odległość, bez porównania |
| 5 | Wyzerowanie samych „Map” zostawia postaciom oba rekordy podróży. | sentence of D-402 | pytanie 5 | zerowanie, bo mapy po nim znów płacą wprawę |
| 6 | „Najdalej” rośnie od razu w trakcie podróży i zostaje po każdym jej końcu, także po „Zakończ”, „Restart” i wyzerowaniu, po którym postać zostaje. | decision | pytanie 6; zdanie wpisu „Which records of its journeys does a character keep?” | rekord zapisywany dopiero przy powrocie albo śmierci |
| 7 | Strona podróży mówi o wybranej postaci oba rekordy i to, za co dostanie wprawę. | sentence of D-1470 | pytanie 6 | zdanie o wprawie w karcie wysyłania |
| 8 | Ekran Postać rekordów podróży nie pokazuje. | sentence of D-447 | pytanie 6 | rekordy także w nagłówku ekranu Postać |
| 9 | W trwającej podróży gracz kupuje stopnie za punkty, które postać ma, i działają one od razu; cofnąć je może po podróży, a „Restart” podróży wyrusza z obecnymi umiejętnościami postaci. | sentence of D-200, D-287 i D-492 | pytanie 7 | zakup tylko w pauzie, działający od następnej podróży |

## Out of scope

- Przeciwnicy krain — zadanie 8 planu; podróż w tle i znak o powrocie — zadanie 10; okolica postaci ze strzałką do obozu — zadanie 11.
- Wprawa z drogi liczona w tej samej podróży — lista pomysłów.
- Warunek programu, który czyta rekord postaci, i wspólny rekord całej drużyny.

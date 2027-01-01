---
title: "loop2: drogowskazy w programie — program mówi, dokąd iść w podróży i kiedy zawrócić"
status: draft
created: 2027-01-01
updated: 2027-01-01
tags: [zadanie]
related: ["the author's project note", "the project plan note", "the project definition note", "the note of the task of the first journey", "the note of the task of the lands on maps"]
---

# loop2: drogowskazy w programie — program mówi, dokąd iść w podróży i kiedy zawrócić

Status: ready for cycle
Project relation: plan item: plan_projektu_7_loop2.md — drogowskazy-w-programie
Defect introduced by: none

## Description

### Need

- Po zadaniu pierwsza-podroz program umie tylko wrócić do obozu. „Wędruj” w świecie bez granic krąży, a reguła nie wie, jak daleko od obozu i w jakiej krainie stoi postać, więc to, dokąd postać dojdzie, zależy bardziej od losu niż od programu.
- To zadanie daje graczowi słowa, którymi sam prowadzi podróż: kierunek „dalej od obozu” i dwa warunki. Dzięki nim poprawka programu może przesunąć postać dalej.

### To do

1. **„Wędruj” z kierunkiem.** W regule z „Wędruj” gracz wybiera, dokąd postać idzie: „Gdziekolwiek”, jak dziś, albo „Dalej od obozu”.
   - „Dalej od obozu” robi w podróży krok na sąsiedni kafelek, który leży o jeden krok dalej od obozu niż kafelek postaci: na nieodkryty, jeśli taki wśród nich jest, a inaczej na dowolny z nich. Między równie dobrymi gra losuje tak jak przy dzisiejszym „Wędruj”.
   - Na zwykłej mapie „Dalej od obozu” działa dokładnie jak „Gdziekolwiek”, także w pętli i w ocenie programu: ten sam program z tym samym ziarnem daje to samo przejście.
   - Czas kroku, „Długi krok”, wprawa, ikona i miejsce w podsumowaniu „W drodze” są wspólne dla obu.
   - Reguły, które gracz już ma, oraz nowa reguła z „Wędruj” mówią „Gdziekolwiek”.
2. **Wybór kierunku w edytorze.** Drugi krok wyboru czynności „Wędruj” pyta „Dokąd wędrować?” i ma dwie pozycje, z objaśnieniami tam, gdzie gra pokazuje objaśnienia:
   - „Gdziekolwiek” — „Na sąsiedni kafelek, najchętniej jeszcze nieodkryty.”;
   - „Dalej od obozu” — „W podróży na kafelek dalej od obozu, a na mapie gdziekolwiek.”.

   Reguła, kronika i „Teraz” piszą „Wędruj”, gdy jest „Gdziekolwiek”, i „Wędruj — dalej od obozu”, gdy jest „Dalej od obozu”. Objaśnienie samej czynności „Wędruj” w pierwszym kroku zostaje. Dopóki podróże są zamknięte, „Wędruj” nie ma drugiego kroku, jak dziś.
3. **Warunek „Odległość od obozu”** porównuje z liczbą najmniejszą liczbę kroków między kafelkiem postaci a obozem, tę samą, którą pokazuje nagłówek ekranu podróży.
   - Ma dwa kierunki, „poniżej” i „co najmniej”, liczby od 0 do 200 co 1, a na początku 10. Jednostki przy liczbie nie ma: „Odległość od obozu co najmniej 12”.
   - Na zwykłej mapie nie jest spełniony w żadnym kierunku.
   - Objaśnienie: „Porównuje z liczbą, ile kafelków dzieli w podróży postać od obozu; na mapie nigdy nie jest spełniony.”
   - Jego liczba może być zmienną w funkcji, jak liczba każdego warunku.
4. **Warunek „Jestem w”** nazywa jedną krainę podróży: „Las”, „Pustkowie” albo „Martwa strefa”, na przykład „Jestem w: Pustkowie”.
   - W podróży jest spełniony, gdy kafelek, na którym postać stoi, należy do tej krainy, a na mapie, gdy należy do niej mapa. Na mapach Zbocza nie jest spełniony nigdy.
   - Wszystkie trzy krainy da się wybrać od razu, także te, których postać jeszcze nie widziała; nowy warunek zaczyna od „Las”. Krainy stoją w wyborze pod samymi nazwami, bez objaśnień, a w funkcji kraina nie może być zmienną.
   - Przeciwnego kierunku, „nie jestem w”, nie ma.
   - Objaśnienie: „Sprawdza, czy postać jest w wybranej krainie; zna tylko trzy krainy podróży, bez Zbocza.”
5. **Oba warunki razem z resztą programu.**
   - Stoją w regule, w warunku grupy reguł i w regule funkcji, same albo złożone z innymi przez „wszystkie” i „którykolwiek”. Działają też w walce.
   - W wyborze warunku stoją na końcu grupy „Teren”: najpierw „Odległość od obozu”, potem „Jestem w”.
   - W nowej regule „Odległość od obozu” otwiera w wyborze czynności grupę „Ruch”, a „Jestem w” niczego nie podpowiada.
   - Do programu obozowego nie wchodzą.
6. **Poznawanie.** Kto otworzył podróże rozwiązaniem „Las — głębiej”, ten zna „Wędruj” z oboma kierunkami i oba warunki: od tej chwili, od wczytania starszego zapisu i po wyzerowaniu samych „Odkryć”, tak samo jak „Idź — obóz”.
   - Okno po rozwiązaniu tej mapy mówi: „Odkryto: Wędruj — dalej od obozu, Idź — obóz. W regułach można teraz sprawdzić: Odległość od obozu, Jestem w.”, razem z innymi odkryciami z tej minuty.
   - Ekran Wiedza nie dostaje osobnej pozycji dla kierunku, a warunków nie pokazuje, jak dziś.
   - Przy wczytaniu starszego zapisu i po wyzerowaniu „Odkryć” osobnego ogłoszenia nie ma.
7. **Znak przy regule, która na pewno nie ruszy.**
   - Dwa warunki „Jestem w” z różnymi krainami, które muszą być spełnione naraz, przeczą sobie i dają znak, w podróży i na mapie: „Ta reguła nigdy nie ruszy. Postać nie może być naraz w dwóch krainach: Las i Pustkowie.”. Gdy jedna kraina stoi w warunku grupy, a druga w regule, zostaje dzisiejsze zdanie o grupie i regule, a gdy obie stoją w warunku grupy, zdanie zaczyna się jak dziś od „W warunku jej grupy”. Przy większej liczbie krain zdanie wymienia pierwszą parę, która się wyklucza.
   - „Odległość od obozu poniżej” mniejszej i „co najmniej” większej albo równej liczby przeczą sobie tak jak przy innych warunkach z liczbą.
   - „Wędruj” stojące wyżej zasłania regułę tak samo przy obu kierunkach, a zdanie znaku cytuje je z kierunkiem, tak jak stoi w regule.
   - To, że na zwykłej mapie nowy warunek nie jest spełniony, znaku nie daje.
8. **Zapis gry** dostaje następny numer wersji. „Wędruj” ze starszego zapisu znaczy „Gdziekolwiek”, a podróż, która w nim trwa, kończy się tak, jak dziś każe przeniesienie zapisu.
9. **Skill `loop2-play`**, w opisie podróży, ma przykład jednego programu, który wychodzi i wraca, w miejscu dzisiejszej rady o przełączaniu programu w trakcie.
10. **Warunek „Najdalej w tej podróży”** (dopisany w trakcie cyklu) porównuje z liczbą największą odległość od obozu, na jaką postać doszła w trwającej podróży, tę samą, którą gra już liczy. Raz osiągnięta nie maleje, więc „co najmniej 12” zostaje spełnione także w drodze powrotnej.
    - Kierunki, liczby, początek, brak jednostki, działanie na mapie, w grupach, w funkcjach i w walce, podpowiadana grupa „Ruch” i poznawanie są takie jak przy „Odległości od obozu”. W wyborze stoi zaraz po niej, a okno odkrycia wymienia go między „Odległość od obozu” a „Jestem w”.
    - Objaśnienie: „Porównuje z liczbą, jak daleko od obozu postać doszła w tej podróży; na mapie nigdy nie jest spełniony.”
    - Przykład w skillu `loop2-play` wraca do obozu dzięki temu warunkowi.

### Acceptance criteria

- W prawdziwej grze, na komputerze i na telefonie 360 × 740, gracz układa w edytorze program z „Wędruj — dalej od obozu”, „Odległość od obozu” i „Jestem w” w regule i w warunku grupy, a postać z tym jednym programem, bez zmian w trakcie, dochodzi co najmniej 10 kafelków od obozu i wraca do niego. Żaden napis edytora nie wychodzi poza swoje miejsce.
- Program z dwóch reguł „Najdalej w tej podróży co najmniej 12 → Idź — obóz” i „Zawsze → Wędruj — dalej od obozu” dochodzi do dwunastego kafelka i wraca do obozu, bez krążenia przy dwunastym.
- Ten sam program przechodzi na zwykłej mapie minuty bez zatrzymania, a reguła z „Jestem w” działa na mapie tej krainy.
- Programy bez nowych słów dają na każdej mapie te same przejścia co przed zmianą.

### Questions to settle

- 1. Jak nazywa się w programie dzisiejsze „Wędruj”, gdy dochodzi drugi kierunek?
  - Answer: Zostaje „Wędruj”, a w całości pisze się tylko nowy kierunek, „Wędruj — dalej od obozu”. Przyjęty koszt: z samej reguły nie widać, że jest wybór, a definicja pisze „Wędruj — gdziekolwiek”.
  - Not chosen:
    - zawsze „Wędruj — gdziekolwiek” — wydłuża się każda stara reguła, także na telefonie i w kronice
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „1 a”.
- 2. Czy „Jestem w” ma też przeciwny kierunek, „nie jestem w”?
  - Answer: Nie. Przyjęty koszt: „nie w Martwej strefie” zajmuje jeden wiersz więcej, a przy kolejnych krainach obejście się wydłuży.
  - Not chosen:
    - przełącznik „jestem” i „nie jestem” — jeden element więcej w edytorze, „nie jestem w Lesie” spełnione też na mapach Zbocza, a zabranie tego później jest drogie, bo słowo trafia do programów graczy
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „2 a”.
- 3. Czy reguła z dwiema różnymi krainami naraz dostaje znak, że na pewno nie ruszy?
  - Answer: Tak, tym samym znakiem co przy sprzecznych warunkach. To, że nowy warunek nie działa na zwykłej mapie, znaku nie daje. Przyjęty koszt: trochę dodatkowej pracy, bo dziś gra porównuje tylko warunek z jego przeciwieństwem.
  - Not chosen:
    - bez znaku — gracz sam musi zauważyć, czemu reguła milczy
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „3 a”.
- 4. Czy gra ogłasza nowe słowa komuś, kto „Las — głębiej” rozwiązał wcześniej?
  - Answer: Nie, słowa po prostu są w edytorze, tak jak „Idź — obóz”. Przyjęty koszt: taki gracz może ich długo nie zauważyć.
  - Not chosen:
    - jedno zdanie nad grą po wczytaniu nowej wersji — widać je raz i dotyczy tylko dzisiejszych graczy
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „4 a”.
- 5. Czy pasują rzeczy przyjęte bez wariantów?
  - Answer: Tak: a) „Dalej od obozu” zawsze robi krok, który zwiększa odległość od obozu, wśród takich kafelków woli nieodkryty, a między równymi losuje; b) „Odległość od obozu” ma liczby od 0 do 200, na początku 10, kierunki „poniżej” i „co najmniej”, bez jednostki; c) oba warunki stoją na końcu grupy „Teren”, a w nowej regule „Odległość od obozu” otwiera czynności ruchu; d) wszystkie trzy krainy da się wybrać od razu; e) kto ma podróże otwarte, zna oba warunki i całe „Wędruj” także po wyzerowaniu samych „Odkryć”; f) oba warunki działają w walce i w funkcjach, a zmienną może być liczba, kraina nie; g) nie ma gotowego programu na podróż ani samouczka.
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „5 tak dla a–g”.
- 6. Czy program z samą parą „poniżej 12 idź dalej” i „od 12 idź do obozu”, który krąży przy dwunastym kafelku, dostaje pomoc?
  - Answer: Tak, warunek „Najdalej w tej podróży”, który zostaje spełniony w drodze powrotnej. Przyjęty koszt: jeden warunek więcej na liście.
  - Not chosen:
    - bez zmian — powrót trzeba oprzeć na czymś innym, na przykład na zapasie patyków, a gracz nie wie, czemu postać krąży
  - Source: Mariusz, 2027-01-01: „b”.

## Context

- Cel w planie: „Gracz układa w programie „Wędruj — dalej od obozu”, „Odległość od obozu” i „Jestem w: kraina”, także jako warunek grupy reguł, a program z nimi działa w podróży i na zwykłej mapie.”
- Definicja projektu, „In scope”, punkty 13, 14, 28 i 29; „Idź — obóz” z punktów 28 i 29 dowiozły już zadania przebieg-podrozy i pierwsza-podroz.
- Kierunek Mariusza: najpierw mechanika i podstawowe przykłady, bez komplikowania.
- Pięć odpowiedzi, których wymagają ramy mechanik (`ramy_mechanik_loop2.md`): to nowe słowa programu dla podróży, a nie osobny rodzaj mechaniki; w danych są napisy i zakres liczb, a w kodzie wybór kafelka dalej od obozu i odczyt odległości i krainy; da się napisać „do 12 kafelków idź dalej, a potem zbieraj i wracaj” oraz zasady tylko dla jednej krainy; nie uczy ich żadna mapa, bo opisują podróż, a otwiera je „Las — głębiej”; niczego nie zastępują.
- Zawrócenie nie jest stanem podróży (definicja, „By what does a program steer a journey?”). Program z samą parą „poniżej 12 idź dalej” i „co najmniej 12 idź do obozu” chodzi więc tam i z powrotem przy dwunastym kafelku i nie wraca. Do powrotu potrzeba warunku, który zostaje spełniony w drodze: „Najdalej w tej podróży” („To do” 10) albo na przykład „Zapas co najmniej 8 · Patyk → Idź — obóz”. Przykład w skillu i próby w grze biorą to pod uwagę.
- Zakres do 200: krok trwa 5 minut, a najdłuższa przewidziana podróż 1800 minut, więc w obie strony wychodzi 180 kafelków.
- Zachowanie gry odczytane 2027-01-01 z gałęzi `task/pierwsza-podroz`, commit `300cfd0d3`. Zadanie 6 (porządek) może przesunąć miejsca w kodzie, więc cykl szuka ich po zachowaniu:
  - „Wędruj” nie ma dziś celu, a jego drugi krok mówi „Ta czynność nie potrzebuje celu.”;
  - „Idź — obóz” dostaje ten, kto ma podróże otwarte, z jednego miejsca, z którego korzystają rozwiązanie mapy, przeniesienie starszego zapisu i wyzerowanie „Odkryć” (`src/browser/sim/journey-opening.ts`);
  - krainę mapy podaje `landOfMap`, a polskie nazwy krain stoją w ich danych (`src/browser/sim/data/lands.ts`);
  - wzorem warunku, który nazywa coś z krótkiej listy i nie ma liczby, jest „Przeciwnik szykuje”;
  - reguła o sprzecznych warunkach zna dziś tylko warunek i jego przeciwieństwo, a zdanie znaku układa osobne miejsce w widoku.
- Miejsca, które każdy nowy warunek musi mieć wypisane, podaje `guidelines/coding-simulation-module.md`, „Gdzie dochodzi nowa mechanika”. Numer wersji: `guidelines/coding-saved-game.md`, „Wersja podnoszona razem z kształtem”.
- Zadanie podnosi numer wersji zapisu, więc nie idzie naraz z żadnym innym, które go podnosi, w tym z zadaniami 8 i 9. Z zadaniem 8 dzieli też warunek „Czas do możliwej napaści”, którego to zadanie nie rusza.
- Makiety podróży nie pokazują edytora programu, więc nowe pozycje wyglądają jak dzisiejsze.
- Zadanie zmienia, jak gra się toczy, ale nie dodaje mapy, więc przed scaleniem nie ma pomiaru.
- Nowe decyzje tego zadania biorą numery od D-1575 do D-1594.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Z definicji projektu, wpis, który plan każe zapisać temu zadaniu, w całości:

- „By what does a program steer a journey?”: „A character moves on a journey by the actions it has on a game map, with two additions: „Idź” takes the camp as its target, and a rule with „Wędruj” says whether it goes anywhere or farther from the camp. The conditions „Odległość od obozu”, the fewest steps from the character's tile to the camp compared with a number, and „Jestem w: [kraina]” stand in a program rule and in a rule group. Turning back is no state of a journey, so a character that went toward the camp may go out again.” · „On a game map „Idź” to the camp is not feasible, „Wędruj” farther from the camp goes anywhere, „Odległość od obozu” is never met, and „Jestem w: [kraina]” is met on a map of that land. Every game map of a land of the journeys names that land to the player by the word this condition uses.” · „The player gets these actions and conditions at the solving of „Las — głębiej”, which opens the journeys, and where that map is already solved, at the load of the game.” Części o „Idź — obóz” i o nazwie krainy na mapach są prawdziwe już po zadaniach 2, 4 i 5; resztę czyni prawdziwą to zadanie.

Obecne decyzje:

- D-22: „A restart of a map run keeps its seed, any other map run outside an earning loop takes a new seed”. Bez zmiany; „Dalej od obozu” losuje z tego samego ciągu co „Wędruj”.
- D-26: „A program points at a thing of the world only as the nearest known one of its kind, counted in game minutes of walking, never by a number of its own.” Bez zmiany; kraina i kierunek od obozu nie wskazują miejsca.
- D-118: „The action „Idź — obóz” enters it too by the completion of „Las — głębiej”, which opens the journeys (D-1471), and whoever has that map solved holds the action after the load of an older saved game state and keeps it through a reset of „Odkrycia” alone.” Zmiana: wiersz 6.
- D-120: umiejętności wycisza miejsce, w którym stoi postać. Bez zmiany.
- D-126: „The simulation passes over a program rule whose condition, action or the target of either lies outside the character's repertoire to the next program rule”. Bez zmiany.
- D-289: „The pick of the rule panel holds nothing undiscovered”. Bez zmiany; stąd brak drugiego kroku „Wędruj” przed otwarciem podróży.
- D-290: „Teren — Tu leży, Czas palenia ogniska, Ognisko tutaj”, a po nich warunki pieca. Zmiana: wiersz 7.
- D-305: „Conditions can never hold together also where a condition stands with its own opposite and no value fulfils both”. Zmiana: wiersz 3.
- D-306: „where the action takes a target, „2” under the question its data give”. Zmiana: „Wędruj” dostaje drugi krok, wiersz 1.
- D-310: „In a journey a text of the game that says „na tej mapie” […] says „w tej krainie””. Bez zmiany.
- D-375: „„Wędruj” takes the character onto a neighbouring tile of the map: onto one of the neighbours not yet revealed where the character's tile has any, and onto any neighbour otherwise.” Zmiana: wiersz 5.
- D-376: „Where there is nothing to ask about, both directions of a condition are false”. Zmiana: dochodzi zakres „Odległości od obozu”, wiersz 8; na mapie działa przytoczone zdanie.
- D-443: „An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data.” Zmiana: „Wędruj” ma kierunek, który nie jest rzeczą, wiersz 1.
- D-486: „each cell of the pick of an action, a condition and an item in the editing of a rule or a rule group […] shows under its name the description its data give”. Bez zmiany; objaśnienia dostają też dwa kierunki „Wędruj”.
- D-487: „a description, one short sentence of what the thing is and what it is for, which holds no number”. Bez zmiany.
- D-491: „The condition of a program rule and of a rule group is one condition of the closed list, or several conditions of the closed list joined by AND and OR”. Bez zmiany.
- D-548: „It adds the action „Idź — obóz” too where the carried game has the map „Las — głębiej” solved (D-118).” Zmiana: wiersz 6.
- D-988: „A condition suggests an action only in a rule just added by „+ reguła””. Zmiana: „Odległość od obozu” otwiera „Ruch”, wiersz 7.
- D-1161: „The lands of a journey are Las, in which it starts, Pustkowie and Martwa strefa”. Bez zmiany.
- D-1166: „The distance between two tiles of a journey's world is the fewest steps between them”. Bez zmiany; tę odległość czytają kierunek i warunek.
- D-1205: „A variable that is a number belongs to one kind of condition”. Bez zmiany.
- D-1475: „In a journey the program editor marks a program rule that surely will not start as it does in a map run (D-305), but for two reasons alone”. Bez zmiany; pierwszy z nich obejmuje też dwie krainy.

## Settlements to record

Candidates: 8 shown, 8 accepted — 2027-01-01

Wiersze 1–4 to wybory doradcy dnia między wariantami, wiersze 5–8 to rzeczy, na które się zgodził w pytaniu 5; wszystkie w imieniu Mariusza, niepotwierdzone przez niego. Cały opis przyjął tak samo doradca dnia, 2027-01-01: „Opis przyjęty w całości razem z tabelą ośmiu ustaleń”.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | „Wędruj” ma drugi krok wyboru z kierunkiem, a w regule „Gdziekolwiek” pisze się samym „Wędruj”. | sentence of D-306 i D-443 | pytanie 1; „To do” 1 i 2 | dwie osobne czynności albo dłuższą nazwę w każdej starej regule |
| 2 | „Jestem w” nie ma przeciwnego kierunku. | decision | pytanie 2 | przełącznik „jestem” i „nie jestem”, jak przy „Ognisko tutaj” |
| 3 | Dwie różne krainy wymagane naraz przeczą sobie i dają regule znak, a to, że nowy warunek nie działa na mapie, znaku nie daje. | sentence of D-305 | pytanie 3; „To do” 7 | brak znaku albo znak przy każdej regule podróży na mapie |
| 4 | Poznania nowych słów przy wczytaniu starszego zapisu gra nie ogłasza. | sentence of D-118 | pytanie 4 | zdanie nad grą po nowej wersji |
| 5 | „Dalej od obozu” zawsze robi krok, który zwiększa odległość od obozu, a wśród takich kafelków woli nieodkryty. | sentence of D-375 | pytanie 5; „To do” 1 | nieodkryty kafelek przed kierunkiem |
| 6 | Kto ma podróże otwarte, zna też całe „Wędruj” i oba warunki, także po wyzerowaniu samych „Odkryć”. | sentence of D-118 i D-548 | definicja, punkt 29; „To do” 6 | po wyzerowaniu podróż bez kierunku i warunków |
| 7 | „Odległość od obozu” i „Jestem w” stoją w tej kolejności na końcu grupy „Teren”, a pierwszy z nich podpowiada grupę „Ruch”. | sentence of D-290 i D-988 | pytanie 5; „To do” 5 | inne miejsce albo nowa grupa „Podróż” |
| 8 | „Odległość od obozu” przyjmuje liczby od 0 do 200 co 1, na początku 10, bez jednostki. | sentence of D-376 | pytanie 5; „To do” 3 | inny zakres albo odmianę słowa „kafelek” |
| 9 | „Najdalej w tej podróży” porównuje największą odległość od obozu w trwającej podróży i nie przestaje być spełnione w drodze powrotnej; poza tym działa jak „Odległość od obozu”. | decision | Mariusz, pytanie 6; „To do” 10 | brak warunku, na którym da się oprzeć powrót |

## Out of scope

- Liczby i siła przeciwników — zadanie 8 planu; rekordy i wprawa — zadanie 9; rysunek okolicy ze strzałką do obozu — zadanie 11.
- Gotowy program na podróż, podpowiedź samouczka i mapa, która uczy nowych słów.
- „Wędruj” w stronę wybranej krainy i zapamiętana decyzja o zawróceniu.

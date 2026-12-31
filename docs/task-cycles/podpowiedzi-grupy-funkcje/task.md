---
title: "loop2: samouczek podpowiada grupy i funkcje wtedy, gdy program gracza ich potrzebuje"
status: draft
created: 2026-12-30
updated: 2026-12-30
tags: [zadanie]
related: ["the project's note", "the description of functions in the private notes"]
---

# loop2: samouczek podpowiada grupy i funkcje wtedy, gdy program gracza ich potrzebuje

Status: ready for cycle
Project relation: independent
Defect introduced by: https://github.com/mariusznazar/loop2/pull/223

## Description

### Need

- Samouczek tłumaczy, że program czyta się od góry, jak dodać pierwszą regułę i dlaczego reguła nie rusza. Nie mówi, po co dzielić program na grupy, a o funkcjach nie mówi nic.
- Odczuwa to gracz, którego program urósł i zaczyna się powtarzać: może nie odkryć grup ani funkcji i dalej kopiować reguły.
- Na telefonie ramka podpowiedzi, która stoi przy regule w trakcie przejścia, zasłania sąsiednie reguły i przewija się razem z nimi. Do „Rozumiem” gracz nie może ich dotknąć, choć przy takiej podpowiedzi wszystko na ekranie ma zostać w zasięgu.

### To do

Punkt 1 jest pierwszym, osobnym kawałkiem, bo usterka psuje grę już dziś.

1. Usterka na telefonie. Ramka podpowiedzi, która nie blokuje ekranu, w układzie telefonu stoi przyklejona do dołu okna, 8 px nad jego krawędzią, zamiast tuż pod podświetlonym elementem.
   - Od chwili, gdy ramka tam stanie, strona ma na końcu tyle pustego miejsca, że także ostatnią regułę i przyciski pod nią da się wysunąć nad ramkę. Miejsce zostaje, aż podpowiedź zniknie, także gdy ramka po przewinięciu stoi gdzie indziej.
   - Gdy podpowiedź pojawia się przy elemencie, który ramka przy dole okna by zasłoniła, strona przewija się raz, tylko tyle, by element znalazł się nad ramką. Późniejsze przewijanie należy do gracza.
   - Gdy na dole okna stoi otwarty panel albo przypięty pasek, ramka staje nad nim i nie zasłania ani jego, ani jego przycisków. Gdy nad panelem nie ma na nią miejsca, podpowiedź od razu czeka, aż gracz zamknie panel, i pokazuje się, jeśli jej chwila jeszcze trwa. Przy przypiętym pasku, którego zamknąć się nie da, ramka staje wtedy w pozostałych miejscach, które ma dzisiaj.
   - Ramka dalej nie zasłania elementu, o którym mówi. Gdy po przewinięciu przez gracza przyklejona by go zasłoniła albo gdy element jest na to za wysoki, staje w pozostałych miejscach, które ma dzisiaj.
   - Kroki pierwszych wizyt i pierwszego przejścia, okna samouczka i układ komputera zostają bez zmian.
2. Podpowiedź „Długa grupa” pada, gdy w jednej grupie programu stoi co najmniej osiem reguł. Reguła z funkcją liczy się jako jedna.
3. Podpowiedź „Te same reguły” pada, gdy reguły jednej grupy, co najmniej trzy, stoją też w drugim miejscu: pod rząd, w tej samej kolejności, z tymi samymi warunkami i czynnościami.
   - W programie na ekranie te reguły wypełniają całą grupę. W drugim miejscu mogą stać gdziekolwiek w grupie. Warunki obu grup mogą być różne.
   - Drugim miejscem jest inny program gracza tego samego rodzaju (na mapę albo obóz) albo inna grupa tego samego programu. Zapisany program, z którego pochodzi kopia w przejściu, nie jest innym programem.
   - Gdy miejsc jest kilka, podpowiedź wymienia pierwszy pasujący program z listy, a dopiero gdy nie pasuje żaden, pierwszą pasującą grupę tego samego programu.
   - Grupa, z której gra nie zrobi funkcji, bo używa już funkcji albo ma element, który nie działa w tej wersji, tej podpowiedzi nie dostaje.
4. Obie podpowiedzi sprawdza się w tej samej chwili co „Wspólny warunek”: gdy zamyka się edycja reguły albo grupy, na ekranie Programy i w przejściu, także w programie obozowym. Samo przeciągnięcie reguły ani wejście na ekran ich nie wywołuje. Przejście gra dalej.
5. Każda z nich pada raz w grze i wraca dopiero po „Pokaż podpowiedzi od nowa”. Gdy grupa, o której mówi, przestaje pasować, a pasuje inna, podpowiedź przechodzi do niej z poprawionym tekstem; gdy nie pasuje już żadna, znika sama. Tak samo tekst wymienia następne pasujące miejsce powtórzenia, gdy poprzednie przestało pasować.
6. Jedno zamknięcie edycji wywołuje najwyżej jedną z trzech podpowiedzi o układzie programu, w kolejności: „Wspólny warunek”, „Te same reguły”, „Długa grupa”. Pozostałe czekają na następne zamknięcie edycji. Podpowiedź już pokazana nie zajmuje miejsca następnej.
7. Obie podświetlają nagłówek grupy, o której mówią, także zwiniętej, a gdy pasuje kilka grup, pierwszej od góry. Mają mały nagłówek „Podpowiedź” i jeden przycisk „Rozumiem”. Niczego same w programie nie zmieniają.
8. Tekst „Długa grupa”:

   > W tej grupie jest już 8 reguł. Możesz ją podzielić: dodaj pod nią nową grupę z tym samym warunkiem i przenieś do niej ostatnie reguły w tej samej kolejności. Postać będzie działać tak samo, a program łatwiej się czyta.

   Liczba jest prawdziwą liczbą reguł, z odmianą: „jest już 8 reguł”, „są już 22 reguły”.
9. Tekst „Te same reguły”, na ekranie Programy, gdy powtórzenie stoi w innym programie:

   > Te trzy reguły masz już w programie „Eksperymenty”. Kliknij nagłówek tej grupy i wybierz „Zrób z tego funkcję”, a potem wstaw ją w tamtym programie zamiast tych reguł. Odtąd poprawisz je w jednym miejscu.

   - W przejściu, gdy gracz zmienia kopię programu do zapisania, środkowe zdanie brzmi: „Kliknij nagłówek tej grupy i wybierz „Zrób z tego funkcję”, zapisz program, a potem wstaw ją w tamtym programie zamiast tych reguł.” Gdy przejście pokazuje zapisany program, w którym zmiany wchodzą od razu, stoi brzmienie z ekranu Programy. (Źródło: doradca dnia w imieniu Mariusza, niepotwierdzone, 2026-12-30.)
   - Gdy powtórzenie stoi w tym samym programie, na obu ekranach: „Te trzy reguły masz już w grupie „Zapasy”. Kliknij nagłówek tej grupy i wybierz „Zrób z tego funkcję”, a potem wstaw ją w tamtej grupie zamiast tych reguł. Odtąd poprawisz je w jednym miejscu.” Grupę bez nazwy podaje jej numer: „w grupie 2”.
   - Odmiana: „Te trzy reguły”, „Te cztery reguły”, „Te 5 reguł”, „Te 22 reguły”.

### Acceptance criteria

- W oknie 360 × 740 przy programie z ośmioma regułami i podpowiedzi „Pomarańczowy pasek” każdą regułę, nagłówek grupy i przycisk „+ reguła” da się przewinąć w miejsce, w którym biorą dotyk na polu co najmniej 48 × 48 px.
- Przewinięcie strony przez podpowiedź, także to nowe z punktu 1, nie zamyka otwartego panelu na dole ekranu; przewinięcie przez gracza dalej go zamyka.
- Program po podziale grupy według tekstu z punktu 8 i po wstawieniu funkcji według tekstu z punktu 9 działa tak samo jak przedtem.

### Questions to settle

- 1. Przy ilu regułach w grupie pada podpowiedź o podziale?
  - Answer: Przy ośmiu; użycie funkcji liczy się jako jedna reguła.
  - Not chosen:
    - 6 — trafia też na grupy, które są w porządku
    - 10 — pada rzadko, często dopiero gdy program jest już nieczytelny
  - Source: doradca dnia za Mariusza, 2026-12-30: „1 a (osiem to przykład, który Mariusz przyjął, więc to blisko jego słów)”; samej liczby Mariusz nie potwierdził
- 2. Co znaczy „te same reguły”?
  - Answer: Co najmniej trzy reguły pod rząd, z tymi samymi warunkami i czynnościami, w tej samej kolejności. W programie na ekranie wypełniają całą grupę, w drugim miejscu mogą stać gdziekolwiek. Przyjęty koszt: grupa z trzema wspólnymi regułami i jedną własną podpowiedzi nie dostanie.
  - Not chosen:
    - w obu miejscach wystarczy fragment grupy — gracz musi najpierw wydzielić grupę, a wyjęcie reguł ze środka może zmienić działanie programu
    - tylko dwie jednakowe całe grupy — pomija kopie wklejone do dłuższej grupy
  - Source: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „2 a”
- 3. Czy liczy się powtórzenie w jednym programie?
  - Answer: Tak. Przyjęty koszt: „Kopiuj z regułami” od razu daje taką parę, więc podpowiedź może paść, zanim gracz zmieni kopię.
  - Not chosen:
    - tylko różne programy — gracz z jednym długim programem nie usłyszy o funkcjach
  - Source: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „3 a”
- 4. Kiedy gra to sprawdza, ile razy podpowiedź wraca i co, gdy pasuje kilka naraz?
  - Answer: Po zamknięciu edycji reguły albo grupy, na Programach i w przejściu, bez zatrzymywania gry; każda raz w grze. Po jednym zamknięciu najwyżej jedna: „Wspólny warunek”, potem funkcje, potem długa grupa. Przyjęty koszt: kto odruchowo kliknie „Rozumiem”, nie zobaczy jej drugi raz.
  - Not chosen:
    - wszystkie pasujące jedna po drugiej — do trzech ramek pod rząd
    - podpowiedź wraca przy każdej nowej długiej grupie — nudzi i łamie D-482
  - Source: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „4 a”
- 5. Czy podpowiedź tylko mówi, co zrobić, czy sama robi zmianę?
  - Answer: Tylko mówi, co kliknąć, i ma jeden przycisk „Rozumiem”. Przyjęty koszt: gracz sam trafia do przycisku w edycji grupy.
  - Not chosen:
    - drugi przycisk „Otwórz grupę” — trochę więcej pracy
    - przycisk, który sam dzieli grupę albo robi funkcję — gra zmienia program za gracza, a przy funkcji także drugi zapisany program
  - Source: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „5 a”
- 6. Jak naprawić zasłanianie reguł na telefonie?
  - Answer: Ramka przyklejona do dołu okna, z pustym miejscem na końcu strony; nie zasłania otwartego panelu na dole ekranu ani jego przycisków. Przyjęty koszt: ramka nie stoi już tuż przy regule, a po przewinięciu podświetlonej reguły może nie być widać.
  - Not chosen:
    - zostawić — reguły dalej są zasłonięte, a nowe podpowiedzi zasłaniałyby je tak samo
    - ramka zwijana do jednej linii — tekst trzeba otworzyć, a kontrolka jest nowa
  - Source: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „6 a”; „sprawdź, że przyklejona ramka nie zasłania otwartego panelu na dole ekranu ani jego przycisków”
- 7. Jakie są teksty i przy czym stoi ramka?
  - Answer: Teksty z punktów 8 i 9, przy nagłówku grupy.
  - Not chosen:
    - drugi tekst w dwóch zdaniach, bez drogi do przycisku — nie mówi, gdzie jest przycisk ani że w drugim programie trzeba reguły podmienić
  - Source: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „7 a z krótszym drugim tekstem”, z podanym brzmieniem
- 8. Co, gdy podpowiedź pojawia się przy elemencie na dole okna, tam, gdzie ma stanąć ramka?
  - Answer: Strona przewija się raz, tylko tyle, by element znalazł się nad ramką; to przewinięcie nie zamyka otwartego panelu na dole ekranu. Przyjęty koszt: ekran przesuwa się graczowi pod palcem.
  - Not chosen:
    - strona stoi, a ramka staje nad elementem — znów zasłania sąsiednie reguły, dopóki gracz nie przewinie
  - Source: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „1 a”; „przewinięcie wywołane przez podpowiedź nie może zamknąć otwartego panelu na dole ekranu”
- 9. Czy puste miejsce na końcu strony jest wyjątkiem od D-482, która mówi, że krok niczego nie przesuwa?
  - Answer: Tak, tylko w układzie telefonu i przy podpowiedziach, które nie blokują ekranu; miejsce zostaje, aż podpowiedź zniknie. Przyjęty koszt: na samym końcu strony po „Rozumiem” strona cofa się raz, najwyżej o wysokość ramki, około 220 px.
  - Not chosen:
    - bez pustego miejsca — ostatnia reguła i „+ reguła” zostają zasłonięte do „Rozumiem”
  - Source: doradca dnia za Mariusza, 2026-12-30, niepotwierdzone przez Mariusza: „2 a”

## Context

- Z wdrożenia zmiennych w funkcjach: między „Zrób z tego funkcję” a wstawieniem funkcji stoi krok wyboru zmiennych. Tekst podpowiedzi o funkcjach sprawdź na tym przejściu, już na kodzie po zmiennych.
- Z PR 309 (https://github.com/mariusznazar/loop2/pull/309), do poprawienia w pierwszym kawałku, bo to ta sama ramka na telefonie: okno samouczka (`src/browser/view/controls/react-tutorial-window.tsx`), inaczej niż krok, może przewinięciem strony zamknąć otwarty panel. Poprawka jednej linii, wzór w `tutorial-reach.ts`. Przy okazji zmierzyć przyciski tempa przejścia na telefonie: raz wyszło 48 na 24 px, choć test ekranu przechodzi.
- Z PR 312 (https://github.com/mariusznazar/loop2/pull/312), osobny drobny kawałek przy okazji: na mapie „Las — rozstaje” część drzew (układ `FOREST_AT_CROSSROADS` w `src/browser/sim/data/scene-landscape.ts`, linie 88–99) prawdopodobnie ginie we mgle. Obejrzeć mapę w grze i, jeśli to widać, przesunąć drzewa tak, jak w „Las — młodnik”.
- Z PR 315 (https://github.com/mariusznazar/loop2/pull/315), przy okazji pierwszego kawałka na telefonie: (1) nagłówek grupy w trakcie przejścia zajmuje raz dwie, raz trzy linie, zależnie od liczby reguł („20 reguł” i „21 reguł”), więc wiersze pod nim skaczą o 23 px; wysokość ma się nie zmieniać. (2) Obejrzeć bursztynową ramkę zmienionej reguły, gdy nad listą stoi krok samouczka.

- Mariusz ustalił sam 2026-12-30 kierunek: krótkie podpowiedzi w chwili, gdy program ich potrzebuje, zamiast jednej lekcji; grupy na przykład od ośmiu reguł, funkcje przy tych samych regułach w dwóch miejscach. Kto pisze krótkie programy, podpowiedzi nie zobaczy, i to jest w porządku. Reszta odpowiedzi to decyzje doradcy dnia za Mariusza.
- Doradca dnia przyjął cały dokument z góry w granicach swoich odpowiedzi, 2026-12-30: „Całość przyjmuję z góry w granicach tych odpowiedzi”. To nie jest przyjęcie Mariusza.
- Cykl zaczyna się od `main`, na którym jest już scalone the task of the fixes after the cook map. Jego punkt 4 zmienia to samo miejsce: przewijanie strony przez podpowiedź na telefonie, w `src/browser/view/controls/react-tutorial-step.tsx`, `tutorial-reach.ts` obok i `src/browser/view/over-screen.tsx`.
- Kod czytany na `main` b287155ad, po PR 308 z funkcjami.
- Pomiar usterki na kodzie b287155ad, Chromium, 360 × 740, program z jedną grupą i ośmioma regułami, przejście w pauzie. Bez podpowiedzi najniższy wiersz ma 51 px, więc zgłoszone „niższe niż wygodny cel dotyku” to skutek zasłonięcia, nie wysokości. Przy „Pomarańczowy pasek” ramka ma 209 px wysokości; gdy stoi pod regułą 1, zakrywa reguły 2–4 przy każdym dalszym przewinięciu. Pod ostatnią regułą strona ma około 130 px, za mało na taką ramkę.
- Zrzuty i skrypt pomiaru, poza gitem: `the files of the refinement, outside git in the main checkout`, `amber-end.png`, `phone.test.mjs`.
- Miejsce ramki liczą `stepPlace`, `standingScroll` i `laterScroll` w `src/browser/view/controls/react-tutorial-step.tsx`. Komentarz na górze tego pliku i opis kroku w `src/browser/styles.css` mówią, że ramka nie wydłuża strony, bo ruszałaby własne miejsce bez końca; ramka przyklejona do okna nie zależy od końca strony, więc puste miejsce tego nie wywoła. Oba komentarze trzeba poprawić.
- Panele na dole ekranu telefonu to arkusze `src/browser/view/over-screen.tsx` (skrzynka, „Autorzy grafiki”, Wiedza), do 80 % wysokości okna. Strefy, których ramka unika, oznacza dziś `data-tutorial-clear`, na przykład pasek z „Wejdź →” na stronie mapy.
- Wzorem jest „Wspólny warunek”: dane w `src/browser/sim/data/hints.ts` (`sharedCondition`), czytanie programu w `src/browser/sim/shared-condition.ts`, zgłaszanie zamkniętej edycji w `src/browser/view/program-panel.tsx`, śledzenie w `src/browser/view/tutorial-shared.ts` i `tutorial-tracker.ts`, odmiana liczby w `src/browser/view/shared-condition-words.ts`.
- Czy z grupy da się zrobić funkcję, mówi `makeRefusal` w `src/browser/sim/function-acts.ts`; porównanie reguł bez ich numerów daje `sameData` w `src/browser/sim/program-lookup.ts`.
- Funkcja zrobiona w przejściu istnieje do zapisu tylko w nim (D-1142), stąd „zapisz program” w tekście z punktu 9. W tym samym programie można jej użyć od razu.
- Dwie nowe nazwy podpowiedzi nie podnoszą numeru wersji zapisu: `guidelines/coding-saved-game.md` zalicza podpowiedzi samouczka do danych gry, a zmiana danych „nie podnosi więc wersji sama”. Tak samo dodano „Wspólny warunek” (commit 50cb1833f) i okna postaci (18dff0c49).
- Wybór grupy różni się od wzoru: `advisedGroup` w `src/browser/view/tutorial-shared.ts` bierze najpierw grupę niezwiniętą, bo świeci regułę. Nowe podpowiedzi świecą nagłówek, więc biorą pierwszą od góry, także zwiniętą.
- Opis funkcji (the description of functions in the private notes) trzyma podpowiedź o funkcjach poza swoim zakresem; to zadanie ją przejmuje.

## Questions carried to cycle

none

## Human actions

none

## Decisions in play

Cytaty z `foundations/decisions.md` na b287155ad. Nowe decyzje dostają numery od D-1190 do D-1199.

- D-482: „A step of a later moment lights up its element while the map run goes on and everything on the screen stays in reach, and it closes with its button or when its moment ends.” Bez zmiany; punkt 1 ją przywraca.
- D-482: „A hint counts as shown once it has stood on the screen”. Bez zmiany; dotyczy obu nowych podpowiedzi.
- D-482: „A step or a window lies over the screen (D-40) and moves nothing.” Zmiana: w układzie telefonu przy podpowiedzi późniejszej chwili strona dostaje na końcu puste miejsce, aż podpowiedź zniknie.
- D-536: „The frame of a step of the tutorial (D-501) stands at the first of these places at which it lies whole in the window and on neither its element nor a zone kept clear: 12 px under its element; in the phone layout (D-396), stuck to the bottom of the window, 8 px above its edge”. Zmiana: w układzie telefonu ramka podpowiedzi późniejszej chwili zaczyna od miejsca przy dole okna, a gdy zasłoniłaby tam swój element, strona przy pojawieniu się podpowiedzi przewija go nad ramkę. Otwarty panel na dole okna jest strefą, której ramka unika, a gdy nie ma nad nim miejsca, podpowiedź czeka.
- D-810: „When an editing of a program rule or of a rule group closes (D-288), a step of the tutorial (D-482) advises writing in the condition of a rule group the condition that at least three program rules standing directly one after another share”. Bez zmiany; ma pierwszeństwo przed nowymi podpowiedziami.
- D-525: „A step of a later moment of the tutorial (D-482) and the first play of the animation of the pick (D-518) stand only while their element is on the screen”. Bez zmiany; tu elementem jest nagłówek grupy.
- D-526: „One hint of the tutorial (D-482) stands at a time”. Bez zmiany; podpowiedź, która przegrała pierwszeństwo przy zamknięciu edycji, nie czeka w tej kolejce, tylko na następne zamknięcie.
- D-528: „every other hint at the next occurrence of its moment”. Bez zmiany.
- D-529: „at a step of a later moment it presses „Rozumiem””. Bez zmiany.
- D-1130: „A press on a step or a window of the tutorial, on its buttons or on any other place of it, is no click outside anything the player opened”. Bez zmiany; naciśnięcie ramki nad panelem go nie zamyka.
- D-530: „The character's name enters a text of the tutorial (D-482) only in the nominative, and the text holds no word that changes with the sex of the character or of the player”. Bez zmiany.
- D-396: „has a touch target at least 48 px high and 48 px wide”. Bez zmiany.
- D-1140: „A function is a named, ordered list of plain program rules, shared by all characters as the programs are (D-164), with no condition of its own, no rule group in it and no use of another function.” Bez zmiany.
- D-1141: „as though the function's rules stood in that place of the program”. Bez zmiany; dlatego podmiana reguł na funkcję nie zmienia działania programu.
- D-1142: „The button stands off, with a sentence why, where the group is empty, where it holds a use of a function and where it has an element that does not work in this version (D-547).” Bez zmiany; w takich grupach „Te same reguły” nie pada.
- D-1146: „Only programs of its kind use it”. Bez zmiany; dlatego porównuje się programy jednego rodzaju.
- D-206: „The version rises with every change of the shape”. Bez zmiany; to zadanie kształtu nie zmienia.

## Settlements to record

Candidates: 7 shown, 7 accepted — 2026-12-30

Wiersze przyjął doradca dnia, nie Mariusz. Wiersze 1–5 i 7 powtarzają wybory z pytań, wiersz 6 wyprowadził agent z jego słów w pytaniu 6.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Gdy przy zamknięciu edycji w jednej grupie stoi co najmniej osiem reguł, samouczek podpowiada, jak podzielić ją tak, żeby program działał jak przedtem; podpowiedź niczego sama nie zmienia. | decision | pytania 1, 4 i 5; To do 2, 7 i 8 | od ilu reguł i czy gra dzieli grupę sama |
| 2 | Gdy co najmniej trzy reguły, które wypełniają całą grupę, stoją pod rząd także w innym programie tego samego rodzaju albo w innej grupie tego samego programu, samouczek radzi zrobić z nich funkcję. | decision | pytania 2, 3 i 5; To do 3, 7 i 9 | czy wystarczy fragment grupy i czy liczy się jeden program |
| 3 | Jedno zamknięcie edycji wywołuje najwyżej jedną podpowiedź o układzie programu: najpierw „Wspólny warunek”, potem te same reguły, potem długa grupa. | decision | pytanie 4; To do 6 | czy podpowiedzi stają jedna po drugiej |
| 4 | Na telefonie ramka podpowiedzi późniejszej chwili stoi najpierw przy dole okna, a nie pod swoim elementem. | sentence of D-536 | pytanie 6; To do 1 | czy ramka dalej staje pod elementem |
| 5 | Na telefonie podpowiedź późniejszej chwili dodaje na końcu strony tyle pustego miejsca, że każdą regułę da się wysunąć nad ramkę; miejsce zostaje, aż podpowiedź zniknie. | sentence of D-482 | pytania 6 i 9; To do 1 | czy ostatnie reguły mogą zostać zasłonięte |
| 6 | Ramka nie zasłania otwartego panelu na dole ekranu ani jego przycisków; gdy nie ma nad nim miejsca, podpowiedź czeka na jego zamknięcie. | sentence of D-536 | pytanie 6, słowa doradcy dnia; To do 1 | czy ramka staje na panelu |
| 7 | Gdy ramka przy dole okna zasłoniłaby element, przy którym podpowiedź się pojawia, strona przewija się raz, tylko tyle, by element znalazł się nad ramką. | sentence of D-536 | pytanie 8; To do 1 | czy przesuwa się strona, czy ramka |

## Out of scope

- Osobna lekcja „Jak pisać programy” po pierwszej rozwiązanej mapie i lekcja w Wiedzy: gracz czytałby o funkcjach, zanim ma co powtarzać.
- Podpowiedź, że te same reguły są już gotową funkcją gracza.
- Reguły podobne, które różnią się rzeczą albo liczbą: to temat the task of the empty places in functions.

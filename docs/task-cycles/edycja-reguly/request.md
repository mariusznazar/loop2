**State: draft** — corrected for your remarks; the full test run of the repository (CI) is running on the corrected head and has not reported yet; item 1 of „Fix or let through” waits for your answer.

## What you will see

The rule editor of the program is rebuilt on both screens (the screen of a map run and the screen "Programy"), on a computer and on a phone. Clicking a rule — its text, its empty strip or its number — or the header of a rule group no longer opens a window under the row. The editing of that rule takes the place of the list of rules, in the column of the program, with „← Program” and a path such as „Grupa 1 „…” › Reguła 1.1” at the top, the rule written as one sentence, a section „Kiedy” for the condition and a section „Co robi” for the action, and „Usuń regułę” and „Gotowe” at the bottom. The world stays in sight on the screen of a map run, and the run goes on.

- **The condition** stands in frames: a switch „wszystkie / którykolwiek” with the line „muszą być spełnione naraz” or „wystarczy jeden” over a list of two parts or more, the words „i” and „lub” between rows, „+ warunek” and „+ nawias” under them, and a bracket as a frame set in the list, on its own lighter background with a dashed edge. During a manual map run, ✓ or ✗ stands beside each condition, taken from the same function that picks the rule.
- **A row opens its pick under itself**: the condition is picked among four named groups (Ciało, Plecak, Teren, Inne), the action in two steps (first the action, then its target, under a question such as „Co zebrać?”), and each pick changes the rule at once and moves nowhere by itself. Under the targets stand notes of the map run — „leży na tej mapie”, „{n} w plecaku”, „brak w plecaku — reguła poczeka”.
- **The switch „Objaśnienia”** (it was „Opisy”) stands in the header of the program on both screens, keeps the setting a player already had, and shows or hides the legend of the colours of the rules and the descriptions of the cells.
- **Rows and headers are sentences**: a condition of several parts reads like „A i (B lub C)”, there are no arrows and no deletion in a row or a header, „+ dodaj grupę” became „+ grupa”, and over the list stands „sprawdzany od góry — wygrywa pierwsza grupa i pierwsza reguła w niej, których warunek jest spełniony”.
- **A rule or a group moves by dragging its whole row or header**, with a line „tu wyląduje” where it will land; on a phone the finger has to hold for 0.4 s first, and a plain swipe scrolls.
- **Two small fixes from earlier requests**: the menu bar between 800 and 1279 px now keeps one line where its name, items and „Konto” fit; the suspected outline around a screen after a focus move was looked for in a real browser and was not found, so nothing changed there.

Screenshots of the running game (a made-up account only), on a computer and at 360 px:

![The editing in place of the list on the screen of a map run](https://github.com/mariusznazar/screenshots/blob/496f87566f0a6e251c05385ea7b611a311e9ff1f/loop2/edycja-reguly/slice21-run-editing-in-place-of-list.png?raw=true)

![The list with rows as sentences, the legend and „+ grupa” at 360 px](https://github.com/mariusznazar/screenshots/blob/4f28c6d38109ccf7280d1da7cbf56a963ab4a21f/loop2/edycja-reguly/slice-27-panel-360.png?raw=true)

![A rule lifted by its whole row, with the line where it will land, on a phone](https://github.com/mariusznazar/screenshots/blob/518657a8c6ccb3194e56731cd5545b62688839f1/loop2/edycja-reguly/slice26-drag-touch-360-run.png?raw=true)

The two screenshots the task asked for in its fourth criterion, taken at the head at 360 px — the pick of an action and the targets of „Wytwórz” with price and time in the cells. The cells do not break into two lines:

![The pick of an action at 360 px, with step 2 under it](https://github.com/mariusznazar/screenshots/blob/4597df6fcddd337fe2e61df506c217a902df365a/loop2/edycja-reguly/fix-phone-pick-of-action.png?raw=true)

![The targets of „Wytwórz” at 360 px with price and time](https://github.com/mariusznazar/screenshots/blob/4597df6fcddd337fe2e61df506c217a902df365a/loop2/edycja-reguly/fix-phone-targets-of-craft.png?raw=true)

The sideways scroll at 360 px is fixed after your remarks: a condition nested four, five or six lists deep keeps the page 360 px wide on both screens and both layouts (before, four lists already made it 374 px). In a real browser, with touch at 360 px and at 1280 px: a click on „Teraz” or „Potem” scrolls nothing while a rule is being edited and the editing stays open (with the editing closed the same click scrolls); the end-of-run window covers an open editing and gives it back with the same rule, the same open pick and the typed value, and the page stands at its top once the window closes. The marks ✓ and ✗ now have tests for the places where they must not stand (the screen „Programy”, a saved program, the earning loop).

![The five-level condition at 360 px: the top three lists](https://github.com/mariusznazar/screenshots/blob/803945ea8c221c55035806a67f7ec0136eb6d2c8/loop2/edycja-reguly/correction1-five-lists-360-top.png?raw=true)

![The five-level condition at 360 px: the fourth list and „poziom 5”, the page 360 px wide](https://github.com/mariusznazar/screenshots/blob/803945ea8c221c55035806a67f7ec0136eb6d2c8/loop2/edycja-reguly/correction1-five-lists-360-deep.png?raw=true)

### Underneath

The editor is split into smaller files (the head of the program, the state of the open rule, the picks as data, the row of a rule), the old window and its arrows are gone, the drag runs on the browser's own pointer events with no library, and the foundation of the repository (decisions, invariants, glossary, part map and the style guide) says the same as the code.

## For you to decide

### Needed from you

none

### Fix or let through

1. From the fourth list down, the rows of a condition on a 360 px phone have only about 92 px for their text during a map run (74 px for the cells of the pick of a deep row), so a long word such as „Temperatura” or „niedźwiedzia” breaks inside itself; no text crosses its frame and the page no longer scrolls sideways. Whoever writes a condition nested four lists or more on a phone sees the break. The fix that removes it, stopping the indent earlier on a phone, goes against the decision on how a rule is written, so it is yours to choose. Making a task of it costs a later session, with the decision to be changed first; letting it through accepts the break for deep conditions; undoing either later costs nothing. I recommend letting it through, since no text is lost. Its weak point: a word broken inside itself reads badly on exactly the conditions that are hardest to read. Make a task of it? (Findings outside the task's scope, 1)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

2. The frame of a bracket is a little lighter than the mockup's border colour (the lightest step that still reaches the required contrast), and the pick of a condition stands on the panel background in both layouts, as the task says. The other way — the mockup's exact colour — would fail the contrast rule of the style guide.
3. In the phone layout an open row of a condition unfolds under the row inside its own frame, without stepping back over the column of the words, as the task words it; cells in a bracket in a bracket are 160 px wide instead of 264 px. The code first did the opposite and was changed after the review.
4. The menu bar decides whether it fits in one line by measuring its layout in the browser, not by a new width limit, because the style guide forbids new limits above 1280 px; the style guide now states the behaviour between 800 and 1279 px.
5. While a rule is dragged, the lifted copy is placed by window units set through custom properties, because the repository's invariant refuses pixel lengths set from code; the copy lands right in a real browser at 1280 px and at 360 px with touch. The finger has to hold 0.4 s as the decision says (the mockup held 0.42 s).
6. The answers about targets in the pick follow the decisions as they stand: a target of „Idź”, „Zbierz”, „Obchód” or „Wyczuj” that is not on the map of the run stays grey and cannot be picked, and the notes stand as the task lists them; the questions of step two of the nine actions the mockup did not cover were written as the task gives them.
7. Cases of tests that read what no longer exists were deleted or rewritten (the old window under a row, the arrows, the pick moving to the next field, two cases of the field order of a condition's pick, two cases of the window's field buttons and the heading style of the old pick); the rule that keeps a search field and the row „ostatnio” out of the picks has its test again.
8. The two new rules the cycle wrote itself: the controls of a list of a condition (the shared switch and the shared „⋯” menu are used, „W nawias” stands in the top line of a list), and the hints of the tutorial while the editing stands (they neither stand nor count as shown and come back with the list). Both were split off because the rule on how a rule is written would have passed its length limit.
9. Smaller entries the cycle wrote: one line in the test of the names of the design tokens, one sentence of the part map about the switch „Objaśnienia”, and one sentence of a rationale that said „window”.
10. Two invariants were corrected: the contrast invariant now covers the two roles of a bracket (new pairs in its test), and the setting-reading invariant now names „Objaśnienia” (its test keeps every case); and about fifty test files had the quoted sentences of decisions brought to the current wording, with no change to what they check.
11. The screenshots of this request live in the public repository of screenshots of the product, under a branch of this task, as the product's rules say; they show only a made-up account.
12. This correction answered your answers to items of this request: the sideways scroll (fixed; the cycle judged the task required it), the walks and the missing tests for the marks (done; the cycle judged the task required them), the fresh reading of the 18 decisions (done; the cycle judged the task did not require it), and your remark on how to merge (done; the task did not require it). Nothing else was changed. The page of a map run at 360 px now stays 360 px wide for conditions nested four, five and six lists deep; four lists were also affected, not only five as this request first said.
13. The fresh reviewer of the correction read in full the 18 decisions (not 16: the earlier list held 18) that the review of the whole change had read only in part, and found every binding sentence kept; one of them (the accent of the browser view) holds only because another decision records that it narrows it.

## Cost

About 10 h 40 min of working time, 907 million tokens in all (cached input included): 416 million on the middle model, 338 million on the strongest and 153 million on the cheapest. Seven review rounds (one slice with a trust boundary, the whole change that failed once and passed after one fix, the return step, the fix of the red CI run, and the correction after your remarks), 35 slices of a plan, one slice retried once, and one correction. The table of stages is in the committed record: https://github.com/mariusznazar/loop2/blob/7c3c87fc13579e2aaa6977173d989785f310810a/docs/task-cycles/edycja-reguly/stages.md. Three working directories of agents were left in the ignored working folder of the task; nothing waits for them.

## How to merge

Merge with a merge commit that keeps the commits (the link to the record survives only then). Nothing else is needed after the merge. The foundation has waited for a review for 105 merges (the threshold is 60) since its last review; the review is the skill `the-way-review-foundation`, started in a session in this repository; nothing in this request waits for it. That review already stands as a task in your list of tasks, dated 2026-12-19 ("Przegląd fundamentu loop2"), so no other task is needed.

<details>
<summary>W Twoim języku</summary>

**Stan: wersja robocza** — poprawione według Twoich uwag; pełny przebieg testów repozytorium (CI) biegnie na poprawionej głowie i jeszcze nie odpowiedział; pozycja 1 w „Napraw albo przepuść” czeka na Twoją odpowiedź.

## Co zobaczysz

Edytor reguł programu jest przebudowany na obu ekranach (ekran przejścia po mapie i ekran „Programy”), na komputerze i na telefonie. Kliknięcie reguły — jej tekstu, pustego paska albo numeru — albo nagłówka grupy nie otwiera już okna pod wierszem. Edycja tej reguły zajmuje miejsce listy reguł w kolumnie programu: u góry „← Program” i ścieżka w rodzaju „Grupa 1 „…” › Reguła 1.1”, reguła zapisana jednym zdaniem, sekcja „Kiedy” z warunkiem i sekcja „Co robi” z czynnością, a na dole „Usuń regułę” i „Gotowe”. Na ekranie przejścia świat zostaje na widoku i przejście trwa.

- **Warunek** stoi w ramkach: przełącznik „wszystkie / którykolwiek” z linią „muszą być spełnione naraz” albo „wystarczy jeden” nad listą z co najmniej dwiema częściami, słowa „i” oraz „lub” między wierszami, pod nimi „+ warunek” i „+ nawias”, a nawias to ramka wstawiona w listę, na własnym jaśniejszym tle z przerywaną krawędzią. W czasie ręcznego przejścia przy każdym warunku stoi ✓ albo ✗, liczone tą samą funkcją, która wybiera regułę.
- **Wiersz rozwija wybór pod sobą**: warunek wybiera się spośród czterech nazwanych grup (Ciało, Plecak, Teren, Inne), czynność w dwóch krokach (najpierw czynność, potem jej cel, pod pytaniem w rodzaju „Co zebrać?”), a każdy wybór od razu zmienia regułę i sam nigdzie nie przechodzi. Pod celami stoją dopiski z przejścia: „leży na tej mapie”, „{n} w plecaku”, „brak w plecaku — reguła poczeka”.
- **Przełącznik „Objaśnienia”** (był „Opisy”) stoi w nagłówku programu na obu ekranach, zachowuje ustawienie, które gracz już miał, i pokazuje albo chowa legendę kolorów reguł oraz opisy komórek.
- **Wiersze i nagłówki to zdania**: warunek z kilku części czyta się jak „A i (B lub C)”, w wierszu ani w nagłówku nie ma strzałek ani usuwania, „+ dodaj grupę” zmieniło się w „+ grupa”, a nad listą stoi „sprawdzany od góry — wygrywa pierwsza grupa i pierwsza reguła w niej, których warunek jest spełniony”.
- **Regułę albo grupę przenosi się, przeciągając cały wiersz albo cały nagłówek**, z linią „tu wyląduje” tam, gdzie wyląduje; na telefonie palec musi najpierw poczekać 0,4 s, a zwykłe przesunięcie przewija.
- **Dwie drobne poprawki z wcześniejszych zgłoszeń**: pasek menu między 800 a 1279 px trzyma teraz jedną linię tam, gdzie mieszczą się nazwa, pozycje i „Konto”; podejrzewanej obwódki wokół ekranu po przeniesieniu fokusu szukano w prawdziwej przeglądarce i nie znaleziono, więc nic się tam nie zmieniło.

Zrzuty ekranu są wyżej, w części angielskiej (to zmyślone konto). Przewijanie na boki przy 360 px jest naprawione po Twoich uwagach: warunek zagnieżdżony na cztery, pięć albo sześć list trzyma stronę 360 px szeroką na obu ekranach i w obu układach (przedtem już cztery listy robiły ją 374 px szeroką). W prawdziwej przeglądarce, z dotykiem przy 360 px i przy 1280 px: kliknięcie „Teraz” albo „Potem” niczego nie przewija w czasie edycji reguły, a edycja zostaje otwarta (przy zamkniętej edycji to samo kliknięcie przewija); okno końca przejścia zakrywa otwartą edycję i oddaje ją z tą samą regułą, tym samym otwartym wyborem i wpisaną wartością, a po zamknięciu okna strona stoi u góry. Znaki ✓ i ✗ mają teraz testy tam, gdzie ich być nie powinno (ekran „Programy”, zapisany program, pętla zarobkowa).

### Pod spodem

Edytor podzielono na mniejsze pliki (nagłówek programu, stan otwartej reguły, wybory jako dane, wiersz reguły), stare okno i jego strzałki zniknęły, przeciąganie działa na zdarzeniach wskaźnika przeglądarki bez biblioteki, a fundament repozytorium (decyzje, niezmienniki, słownik, mapa części i przewodnik stylu) mówi to samo co kod.

## Do rozstrzygnięcia

### Potrzebne od Ciebie

none

### Napraw albo przepuść

1. Od czwartej listy w dół wiersze warunku na telefonie 360 px mają na tekst tylko ok. 92 px w czasie przejścia (74 px komórki wyboru głębokiego wiersza), więc długie słowo, takie jak „Temperatura” albo „niedźwiedzia”, łamie się w środku; żaden tekst nie wychodzi poza ramkę, a strona nie przewija się już na boki. Kto na telefonie napisze warunek zagnieżdżony na cztery listy albo więcej, zobaczy łamanie. Poprawka, która je usuwa, czyli wcześniejsze zakończenie wcięcia na telefonie, jest sprzeczna z decyzją o zapisie reguły, więc wybór należy do Ciebie. Zadanie osobno kosztuje późniejszą sesję, z decyzją do zmiany najpierw; przepuszczenie przyjmuje łamanie dla głębokich warunków; cofnięcie któregokolwiek później nic nie kosztuje. Polecam przepuścić, bo żaden tekst nie ginie. Słaby punkt: słowo złamane w środku czyta się źle właśnie w warunkach, które i tak czyta się najtrudniej. Zrobić z tego zadanie? (Ustalenia poza zakresem zadania, 1)

### Przyjmujesz przez scalenie

Scalenie przyjmuje te pozycje; jeśli któraś Ci nie odpowiada, powiedz która.

2. Ramka nawiasu jest nieco jaśniejsza niż kolor krawędzi z makiety (najjaśniejszy krok, który jeszcze daje wymagany kontrast), a wybór warunku stoi na tle panelu w obu układach, jak mówi zadanie. Inna droga — dokładny kolor makiety — nie spełniałaby zasady kontrastu z przewodnika stylu.
3. W układzie telefonu otwarty wiersz warunku rozwija się pod wierszem we własnej ramce, bez cofania o kolumnę słów, jak podaje zadanie; komórki w nawiasie w nawiasie mają 160 px zamiast 264 px. Kod najpierw robił odwrotnie i został zmieniony po przeglądzie.
4. Pasek menu rozstrzyga, czy mieści się w jednej linii, mierząc swój układ w przeglądarce, a nie nowym progiem szerokości, bo przewodnik stylu zabrania nowych progów powyżej 1280 px; przewodnik stylu opisuje teraz zachowanie między 800 a 1279 px.
5. Gdy reguła jest przeciągana, podniesiona kopia jest ustawiana w jednostkach okna przez własności CSS, bo niezmiennik repozytorium odrzuca długości w pikselach ustawiane z kodu; kopia ląduje dobrze w prawdziwej przeglądarce przy 1280 px i przy 360 px z dotykiem. Palec ma czekać 0,4 s, jak mówi decyzja (makieta czekała 0,42 s).
6. Odpowiedzi o celach w wyborze idą za decyzjami, jakie są: cel „Idź”, „Zbierz”, „Obchód” albo „Wyczuj”, którego nie ma na mapie przejścia, zostaje szary i nie da się go wybrać, a dopiski stoją tak, jak wylicza zadanie; pytania kroku drugiego dziewięciu czynności, których makieta nie obejmowała, napisano tak, jak podaje zadanie.
7. Przypadki testów, które czytały to, czego już nie ma, usunięto albo przepisano (stare okno pod wierszem, strzałki, wybór przechodzący do następnego pola, dwa przypadki kolejności pól wyboru warunku, dwa przypadki przycisków wartości pól okna i stylu nagłówków starego wyboru); zasada, że pola wyszukiwania i wiersza „ostatnio” w wyborach nie ma, ma znów swój test.
8. Dwie nowe zasady, które cykl zapisał sam: kontrolki listy warunku (używa się wspólnego przełącznika i wspólnego menu „⋯”, a „W nawias” stoi w górnej linii listy) oraz podpowiedzi samouczka w czasie edycji (nie stoją i nie liczą się jako pokazane, wracają z listą). Obie wydzielono, bo zasada o zapisie reguły przekroczyłaby swój limit długości.
9. Mniejsze wpisy, które zapisał cykl: jedna linia w teście nazw tokenów projektu graficznego, jedno zdanie mapy części o przełączniku „Objaśnienia” i jedno zdanie uzasadnienia, które mówiło „okno”.
10. Poprawiono dwa niezmienniki: niezmiennik kontrastu obejmuje teraz dwie role nawiasu (nowe pary w jego teście), a niezmiennik odczytu ustawienia nazywa „Objaśnienia” (test zachowuje każdy przypadek); ok. pięćdziesięciu plików testów dostało cytowane zdania decyzji w aktualnym brzmieniu, bez zmiany tego, co sprawdzają.
11. Zrzuty ekranu tego zgłoszenia leżą w publicznym repozytorium zrzutów produktu, na gałęzi tego zadania, jak mówią reguły produktu; pokazują tylko zmyślone konto.
12. Ta poprawka odpowiedziała na Twoje odpowiedzi do pozycji tego zgłoszenia: przewijanie na boki (naprawione; cykl uznał, że zadanie tego wymagało), przejścia w przeglądarce i brakujące testy znaków ✓ i ✗ (zrobione; cykl uznał, że zadanie tego wymagało), świeże czytanie 18 decyzji (zrobione; cykl uznał, że zadanie tego nie wymagało) i Twoją uwagę o scaleniu (zrobiona; zadanie jej nie wymagało). Nic innego nie zmieniono. Strona przejścia na 360 px zostaje teraz 360 px szeroka dla warunków zagnieżdżonych na cztery, pięć i sześć list; przewijały się też cztery listy, nie tylko pięć, jak to zgłoszenie podało na początku.
13. Świeży recenzent poprawki przeczytał w całości 18 decyzji (nie 16: poprzednia lista miała 18), które przegląd całości przeczytał tylko w części, i stwierdził, że każde zdanie wiążące jest zachowane; jedna z nich (akcent widoku przeglądarki) jest zachowana tylko dlatego, że inna decyzja zapisuje, że ją zawęża.

## Koszt

Około 10 godz. 40 min czasu pracy, w sumie 907 milionów tokenów (z wejściem z pamięci podręcznej): 416 milionów na średnim modelu, 338 milionów na najsilniejszym i 153 miliony na najtańszym. Siedem rund przeglądu (jeden kawałek z granicą zaufania, cała zmiana, która raz nie przeszła i przeszła po jednej poprawce, krok powrotu, naprawa czerwonego CI oraz poprawka po Twoich uwagach), 35 kawałków planu, jeden kawałek ponowiony raz i jedna poprawka. Tabela etapów jest w zatwierdzonym rekordzie (link w Przebiegu cyklu). Trzy katalogi robocze agentów zostały w ignorowanym folderze roboczym zadania; nic na nie nie czeka.

## Jak scalić

Scal commitem scalającym, który zachowuje commity (link do rekordu przeżywa tylko wtedy). Po scaleniu nic więcej nie jest potrzebne. Fundament czeka na przegląd od 105 scaleń (próg to 60) od ostatniego przeglądu; przegląd to skill `the-way-review-foundation`, uruchamiany w sesji w tym repozytorium; nic w tym zgłoszeniu na niego nie czeka. To zadanie już stoi na Twojej liście zadań z datą 2026-12-19 („Przegląd fundamentu loop2”), więc nie trzeba dodawać innego.

</details>

## Technical changes

The change is 35 slices after one block of foundation entries. In order:

1. **Data and marks (slices 1, 2).** The data of the conditions name the four groups of the pick and what a condition points at; the data of the 15 actions that take a target hold the question of step two; the function that picks the rule also says whether each condition holds now (the ✓ / ✗).
2. **Tokens and shared controls (slices 3, 4).** Two roles of a bracket (`bracket`, `bracket-border`) in the design tokens with their contrast test; the frame of a shared control reads a property that a place sets, so controls in a bracket stand in the bracket's frame; the kitchen-sink page shows them.
3. **Moves with no change of behaviour (slices 5, 6, 17, 25, 28).** The head of the program panel and the state of the open rule move out of the panel; the pick types stand in their own file; the window file is renamed to the file of the editing; the rows move out of the rule list; the re-exports, dead functions and the `section` field of the conditions go.
4. **The picks (slices 7, 11, 12).** The picks as data in `rule-picks.ts`; the pick under a row, two steps for an action, notes under the targets, descriptions under „Objaśnienia”.
5. **„Objaśnienia” (slices 8, 9, 10).** The switch moves to the header of the program; the comments of the setting at its trust boundary change, the key and the reading do not.
6. **The condition and the frame (slices 13–16).** Frames, brackets, ✓ / ✗, the „⋯” menu of a row; the frame of the editing with its bar held at the top, sentence, sections and bottom.
7. **The editing in place of the list (slices 18–21).** The panel draws the editing in place of the list on both screens; hints of the column and the copy's bar stand aside while it stands.
8. **Rows, drag and the list top (slices 22–27).** Rows and headers as sentences, the line over the list, the legend, „+ grupa”, the plaques in a column on the right; the drag of a whole row on pointer events.
9. **Small fixes and guidelines (slices 31–35).** The menu bar in one line where it fits (slice 32); the outline suspicion looked at and not found (slice 31, no change); the table of files, the testing guidelines' row and the style guide, whose four guideline files measure 126 596 tokens against the ceiling of 127 000.
10. **The one fix after the review of the whole change** (6 commits): the cited sentences of the new marks' tests, the removed test of the picks' content restored, the formatting of the hint samples, the mutation list of two test files, the pick of a condition on the panel background in both layouts, the menu bar's rule in the style guide, the open row of a condition under its row on a phone, the drag copy's position by custom properties, a custom property for the bar's offset, two samples of new control states on the kitchen-sink page, the test of the menu bar's look, and the removal of unused code and wrong comments.
11. **The return step** (2 commits): the parts of the pairs of examples that tests now hold went into the `tests:` lines of the decisions, comments and test names say „editing” where they said „window”, and the two copies of the game-playing skill say what the game does.

12. **Correction 1** (2 commits, after your remarks): in the phone layout the column of the word between rows is as wide as „lub” and a bracket is padded by the smallest step, so a condition of four lists or more fits 360 px; two new cases in the tests of the marks for a saved program, the screen „Programy” and the earning loop, and the verification of the decision on the marks names them.

## Checks

- **The final gate is the CI run on the last head** of this request (job `tests`); the cycle has no local time of it, and no full local run of the repository's tests was made (the day's advisor asked for CI as the gate).
  - First finished run, on head 82866e94: https://github.com/mariusznazar/loop2/actions/runs/50427598223 — `tests` **failed** after 5 min 14 s, one test: the case „the frame of the temperature cell is amber by a fire, also at 37,0 °C, and bluish away from fire on a map that cools the body” in `tests/view/body-row-cells.test.mjs`. It passes on the base and was broken by slice 4 (the plain button's frame now declares a place property); the test was fixed (commit 2fe5aa13) and the fix reviewed (PASS). The change's own review rounds had run only the changed test files, which is why this test, which the change does not touch, escaped them.
  - Second run, on head 14a949c7 (before the correction): https://github.com/mariusznazar/loop2/actions/runs/50428702142 — `tests` **passed**, 9 min 36 s.
  - Third run, on the corrected head: **result below once it ends** (pending when this was written).
- **Failing before the change:** not measured — no gate was run on the base; where CI is red the failing tests will be run on the base to tell a fault of the change from one already there.
- **Focused checks** by every agent, one test file at a time (each report gives its commands and exit codes); the foundation check without `--skip-test-citations` exits 0 at the head; the check of the instruction files exits 0 at the head; the walk through the running game was made for slices 9, 12, 14, 16, 21, 26, 27 and 32 and for the fix, in Chromium on a computer and at 360 px with touch (the console showed only the ordinary 401).
- **Correction 1:** the checks on the corrected tree were 27 related test files, each alone, 5 stylesheet tests and the foundation check, all exit 0; the new cases were seen failing on a deliberate break and passing after it was restored. The fresh reviewer of the correction (`PASS`) repeated both walks in a real browser and ran 87 test files that read the stylesheets or cite the 18 decisions, each alone, all exit 0; the final gate on the corrected head is the CI run below.
- **Failed and passed again:** the first case of the tests of the hints of the column was flaky in 2 of 4 runs and was fixed in slice 24 (the count of calls is taken right before the click).
- **Did not run:** the mutation tool, the kitchen-sink page in a browser, a real Android phone, Firefox and Edge.
- **Form check** of this description: `python -B .the-way/task-cycle/request_check.py .runs/task-cycles/edycja-reguly/request.md --task .runs/task-cycles/edycja-reguly/task-frozen.md`, exit 0 (3 runs); **private-path check** of this description, `python -B .the-way/task-cycle/private_paths_check.py .runs/task-cycles/edycja-reguly/request.md`, exit 0 (3 runs); on the copy of the record: `private_paths_check.py docs/task-cycles/edycja-reguly` exit 0 (2 runs), `image_files_check.py docs/task-cycles/edycja-reguly` exit 0 (2 runs; 3 screenshots of the walk of slice 14 were removed from the copy and stay in the ignored original), `remarks_check.py` exit 0 on the original (2 runs) and on the copy (2 runs), `record_form_check.py` exit 0 on the original (2 runs) and on the copy (2 runs).
- **Working copies left:** none that a report names as stuck; the ignored folder `.runs/` of the worktree holds the agents' scratch directories (`.runs/executor-1/`, `.runs/executor-1-retry/`, `.runs/executor-5/`, `.runs/executor-6/`, among them).
- **Directories of earlier tasks kept:** none.

## Foundation entries

Marked `row <n>` (a row of the task's settlements), `projected` (a decision or part of one of the approved project definition) or `the cycle's`.

- D-288 — projected: clicking a row or header puts the editing in place of the list; the condition is in frames; the bracket has its own roles; rows hold no arrows; the drag of a whole row.
- D-516 — the cycle's (rows 1, 4): the controls of a list of a condition and where „W nawias” stands.
- D-517 — the cycle's (row 3): the hints of the column while the editing stands; narrows D-482.
- D-306 — projected, row 7: the editing opens with no pick; two steps; notes under the targets by action.
- D-290 — projected: six named groups of actions and four of conditions.
- D-124 — projected: „+ reguła” opens the new rule's editing with the condition pick open.
- D-93 — projected: the line over the list.
- D-350 — projected: folding and the editing.
- D-300 — projected: ✓ / ✗ beside each condition.
- D-486 — projected: the switch „Objaśnienia” and the legend.
- D-308, D-396, D-296, D-297, D-166, D-303, D-304, D-336, D-507 — projected.
- D-311, D-515 — projected, the part the editing makes true (the wording of tasks 1 and 4 kept).
- D-171 — row 2: the bar of unsaved changes stands aside during the editing.
- D-40, D-42, D-499, D-501, D-274 — projected, the part of each the task gives or the code makes true.
- D-48 — the cycle's: the test of the token names reads the two roles of a bracket.
- D-511 — row 5: withdrawn, successor D-288.
- D-370 — the cycle's: one rationale sentence says „editing”.
- design-token-contrast, descriptions-setting-reading, rule-state-from-pick (the part the code makes true) — projected invariants; the first two have tests written or kept by slices 3 and 10.
- editing of a rule, switch of a setting — projected glossary terms.
- browser-view — the cycle's: one sentence of the part map about the switch „Objaśnienia”.
- Row 6 went to the style guide (the frame of a shared control in a bracket) by slice 35; rows 1, 3, 4 went to D-516 and D-517.
- Invariant tests altered: the contrast test (new pairs for the bracket) and the setting-reading test (comment and two quoted sentences). About fifty test files had their `decision:` lines brought to the current wording; none lists a corrected invariant sentence at the head (the foundation check lists nothing).

## Minor findings

1. A lifted row on a phone with a visible address bar (Android Chrome) may be drawn off the finger (the review's N-1): `src/browser/view/rule-drag.ts`, where the copy's top is divided by the window's inner height and measured in `vh`.
2. `tests/view/rule-panel-descriptions.test.mjs:174` still ends a test title with „no window of a rule holds one” although the return report says that file's titles were changed (the review of the return step, M-1).
3. In the decision on how a rule is written, the clause of tests no longer names the test that holds „the line at the left of its pick”, although `tests/view/condition-window.test.mjs:427-431` does (the review of the return step, M-2).
4. The „violates” example of the decision on the controls of a list of a condition describes a breach of the decision on browsers and sizes, not of its own sentence (the review of the return step, M-3).

## Findings outside the task's scope

1. In the phone layout, from the fourth list down, the rows of a condition have about 92 px for their text during a map run, so a long word breaks inside itself (correction 1's review, M-1; see item 1 of *Fix or let through*): `src/browser/program-panel.css`, the phone block of the frames of the condition. The alternative that removes it changes the decision on how a rule is written.
2. `src/browser/sim/run.ts` holds `export { meetsSolving, solvingRequirements } from "./solving.js";`, a re-export of the kind the task removed from the editor, in an area the task does not reach (the review of the whole change).
3. A test the change does not touch broke and was found only by CI (see Checks); the review of the whole change ran only the test files the change modified and says so. (The earlier finding that `tests/view/body-row-cells.test.mjs` fails on the base was wrong: it passed on the base and was fixed.)
4. Two stale remarks in tests named under **Defects left uncorrected** of the fix report, and the unused `countsNextFrame` parameter of the hints, kept because removing it failed two hint cases.

## Course of the cycle

- **Task and sources:** the task „Edycja reguły” (task 5 of project 4 of loop2: the editing of a rule on both screens), a member of the plan; sources: the approved project definition and plan of project 4 (kept outside the repository), the mockup of the program editor (variant E-C), `origin/main` at `d2bed2fb`.
- **Process pin:** `33adedc8` of the process repository, as the base's gitlink records it; the task did not move it.
- **Spec:** none; the task settles its design (points 1–21 and ten answered questions), point 22 lists details the cycle chose.
- **Route:** planned slices (35 slices after one block of foundation entries); the one fix after the review of the whole change was made by a fresh agent on the middle model.
- **Plan:** `plan.md` and its size report in the record; 35 slices plus the foundation entries; the plan was edited during the cycle to give the places earlier slices left (slices 1, 15, 18, 20, 21, 24, 27, 28, 35).
- **Choices:** 8 choices of the cycle beyond the task are in the questions table of the record (a slice's empty range accepted, the widened Change of slice 28, the two new decisions, the unread reading of two slices' guidelines).
- **Blocking findings left:** none; the fix removed all six blocking findings and its review passed (`reports/review-fix-report.md`).
- **Corrections:** correction 1, your remarks in the comment on the request (kept word for word in the record as `reports/correction-1-remarks.md`); no reset base, the code stood on its head; sources and kinds: item 8 · defect, item 4 · defect, item 14 · not-required, remark · not-required.
- **Record:** https://github.com/mariusznazar/loop2/blob/7c3c87fc13579e2aaa6977173d989785f310810a/docs/task-cycles/edycja-reguly/cycle.md (the record added by commit 7c3c87fc and removed by the next one); the table of stages: https://github.com/mariusznazar/loop2/blob/7c3c87fc13579e2aaa6977173d989785f310810a/docs/task-cycles/edycja-reguly/stages.md

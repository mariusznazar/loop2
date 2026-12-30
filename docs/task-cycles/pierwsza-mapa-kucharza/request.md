**State: ready** — three items under Fix or let through wait for your answer; none blocks the merge.

## What you will see

A new map, "Las — rozstaje" (Forest, the crossroads), opens after "Las — głębiej". It is the cook's first map. On one of its tiles two lost wanderers sit on a log: an old man and a girl. To solve the map the cook keeps their streak and keeps both of them fed for the same time, 240 minutes.

![The new map on the scene, the cook feeding the wanderers](https://github.com/mariusznazar/screenshots/blob/dff94d254f4e5eb9e7850693286f830a2557d2a7/loop2/pierwsza-mapa-kucharza/map-on-scene.png?raw=true)

- Two new actions, "Idź — wędrowcy" (go to the wanderers) and "Nakarm" (feed), and a new rule condition on their satiety.
- Each wanderer has their own satiety and dish, shown under the body row, on the drawing of the map and on the scene, fed or hungry.
- No food goes from the chest into this map: what they eat is gathered and cooked there.
- The first solving by hand gives the account the recipe of a new dish, mushrooms with berries, which doubles the return of nature energy while it works.
- After this update map runs and loops already going end, as they do at each change of the saved game.

![The wanderers fed](https://github.com/mariusznazar/screenshots/blob/dff94d254f4e5eb9e7850693286f830a2557d2a7/loop2/pierwsza-mapa-kucharza/wanderers-fed.png?raw=true)
![The wanderers hungry](https://github.com/mariusznazar/screenshots/blob/dff94d254f4e5eb9e7850693286f830a2557d2a7/loop2/pierwsza-mapa-kucharza/wanderers-hungry.png?raw=true)
![The header of the map run on a phone](https://github.com/mariusznazar/screenshots/blob/dff94d254f4e5eb9e7850693286f830a2557d2a7/loop2/pierwsza-mapa-kucharza/run-header-phone.png?raw=true)

Smaller changes you may notice: a running rule no longer shows a reason why it could not start, and the explanation of temperature shows at most two significant digits of a fraction.

Measured: the best program of the cook solves the new map in 85 % of the runs; no other of the 42 maps changed its result.

### Underneath

The game learned a new kind of goal, people to keep fed on a map, the saved game went to a new version, and the balance instrument learned to measure maps with the cook.

## For you to decide

### Needed from you

none

### Fix or let through

1. Nobody has played the new map on a real phone, or reached it by playing: every state was composed by the game's own functions in a browser set to the size of a phone. If touch or the phone's fonts break something, a player on a phone meets it first. Trying it now costs you about fifteen minutes; undoing that, nothing. A task for it leaves the map untried until someone plays it; undoing that, nothing. Merging now costs nothing today; a fault found later is a small correction. I recommend letting it through and looking on your phone after the deploy, since the layout was checked at 360 pixels; the weak point is that the first to meet a fault may be a player. Try it in this request, make a task of it, or let it through?
   1. Start the game on this computer or open the test server after the deploy, on your phone.
   2. Solve "Las — głębiej" or take an account that has it solved, and send the cook to "Las — rozstaje".
   3. Under the body row you should see two satieties; after "Nakarm" one of them rises.
2. On a phone, the "Program" tab of a map run grows wider than the screen when the program's name is long, so the clock and the "⋯" button run off the edge. This was there before this change and shows on old maps too. Make a task of it? (Findings outside the task's scope, 1)
3. Measuring all maps of the game, which shows that a change moved no other map, takes about 37 minutes on GitHub; run on this computer it was stopped unfinished after 30. Whoever changes the game's rules waits that long for the answer. No open task speeds it up. A task "speed up the measurement of all maps" costs its own cycle and starts by finding out whether the maps can be counted on several machines at once, which I do not know; undoing it, nothing. Without it every such change keeps waiting; undoing that, nothing. I recommend making the task, since the number of maps only grows; the weak point is that the wait is in the background and may not be worth a cycle. Make a task of it?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

4. The task said the cook's lantern is made from what the earlier maps gave. The measuring instrument now gives the cook the first lantern for nothing, because since the task was written the game itself leaves a met cook a lantern; a second one is still made from materials.
5. The map is solvable, but its best program does something you may not have meant: it first lets the wanderers go hungry, cooks seven soups, and only then keeps them fed, and it takes two lanterns. A program that feeds raw berries from the start solves it in at most 16 % of the runs. The numbers of the map stayed as the task gave them.
6. The wanderers have a fixed place on the scene that lies where herbs and mushrooms stand on other maps. This map has neither. A later map with people to feed and herbs or mushrooms will need the place moved; moving it now would have put them where a furnace stands.
7. On a map with the wanderers, the rule panel still says that changing the program resets the streak, and does not say that it also resets the count of the fed. The task did not ask for a new sentence.
8. Wordings no document fixed: the end window says "najdłużej najedzeni wędrowcy 60/240", a known recipe reads "Nagroda: przepis na grzyby z jagodami · poznany", "Do nakarmienia" and "Nagroda" stand at the end of "Cel", and the map's row in the catalogue counts minutes while the bar in the header counts as the streak does.
9. Rules the cycle wrote into the project's decisions that you did not see in the task, each in one sentence:
   - Those fed stand on one fixed tile seen from the entry, are fed there, and each has a satiety of its own that starts at 100 and falls as a character's.
   - „Nakarm” gives one portion to the one of lowest satiety, and a dish works on them as on a character.
   - No food and no dish goes from the chest into a map that asks for feeding.
   - The third dish and its numbers; it hastens nature energy at the camp as on a map.
   - The first minute on a map with those fed reveals the walk, the feeding and the condition, whatever the character.
   - A running rule names no reason why it could not start; the reason comes back once the action has ended.
   - Only its *Rationale* changes: the half sentence that a running rule may carry an amber reason is gone.
   - A map's data may hold those fed with their tile and the dish whose recipe it gives.
   - The satiety and the dish of those fed pass in the step of the character's satiety.
   - The entry onto a map with somebody to feed and a completion that gives a recipe are among what reveals.
   - The count of those fed falls to zero with every change of the program that resets the streak, and grows in combat too; the two counts do not touch each other.
   - The bar „Najedzeni wędrowcy” stands right after the streak, and the row of the map names the requirement.
   - The end window shows the longest stretch of those fed as a second bar and says the recipe in a sentence of its own.
   - The page of a map says how many there are to feed, where they stand, the reward and „poznany”.
   - „Idź — wędrowcy” joins „W drodze”.
   - The record of a manual map run holds the longest stretch of those fed too.
   - The places of the two actions and of the condition in the groups of the pick.
   - „Sytość wędrowców” reads the lowest satiety, 0 to 100, 50 at first, and holds in neither direction with nobody to feed.
   - „poniżej” opens „Żywność”, „co najmniej” suggests nothing.
   - The price of „Nakarm” is one piece of its target; three other phrases are shortened with the same meaning.
   - At „Nakarm” the missing wanderers stand before the missing portion.
   - With the dish working nature energy comes back by 1 in place of 0.5, under the same conditions.
   - The same doubling holds at the camp.
   - „grzyby {n} min” stands under nature energy, whose explanation names the dish.
   - The explanation of temperature writes at most two significant digits of a fraction.
   - „Las — rozstaje” stands after Zbocze III and before „Las — polana”.
   - A portion given is told in „Świat”, a hunger once at each fall below 30, in `danger` among the losses.
   - The satiety and the dish of each of those fed stand under the body row in both layouts, from the first minute.
   - The drawing of the map shows those fed on their tile, also unrevealed.
   - The scene shows those fed on their tile alone, each fed or hungry by its own satiety.
   - The layout of a map with those fed keeps their place and that of the character beside them clear.
   - „Nakarm” is shown at those fed, in a movement it may share; the walk is shown as the other walks.
   - The measured cook lights with a lantern made from what earlier maps gave and gets no stone.
   - With „Nakarm” the character goes to those fed, with „Idź — wędrowcy” to the right edge.
   - „Idź — wędrowcy” keeps a kind of its own; „Nakarm” takes its targets from the items' properties.
   - „Nakarm” counts as taking its target from the backpack.
   - „Nakarm” takes its portion from the backpack and none from the gear.
   - The icon of those fed stands on `tile-hidden` too.
   - Others kept fed on a map are among the new rules a solving condition may bring.
   - A later completion by hand brings the recipe back where the account lost it, for example after the player reset the discoveries.
   - "Those fed" means the people a map asks the player to feed, not people who have already eaten.
10. New and changed tests are tied to sentences of the decisions they check, so a later change of such a sentence shows which test must follow. No test that guards a standing rule of the product was changed.

## Cost

About 7 and a half hours of work, of which a little over 4 hours waiting for tools. 446.7 million tokens, 429.7 million of them read from the cache, on three models (the middle one 235 million, the smallest 150 million, the strongest 62 million). Every slice was made one after another; seven had a review of their own, four of those reviews failed once and passed after one fix, and the review of the whole change failed once and passed after its fix.

## How to merge

Merge with a merge commit, which keeps the commits: the link to the record of the cycle works only then.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — trzy punkty w „Naprawić albo przepuścić” czekają na Twoją odpowiedź; żaden nie blokuje scalenia.

## Co zobaczysz

Nowa mapa „Las — rozstaje” otwiera się po „Las — głębiej”. To pierwsza mapa kucharza. Na jednym z jej pól siedzi na pniu dwoje zagubionych wędrowców: starzec i dziewczynka. Żeby rozwiązać mapę, kucharz utrzymuje swoją passę i przez ten sam czas, 240 minut, pilnuje, żeby oboje byli najedzeni.

![Nowa mapa na scenie, kucharz karmi wędrowców](https://github.com/mariusznazar/screenshots/blob/dff94d254f4e5eb9e7850693286f830a2557d2a7/loop2/pierwsza-mapa-kucharza/map-on-scene.png?raw=true)

- Dwie nowe czynności, „Idź — wędrowcy” i „Nakarm”, oraz nowy warunek reguły na ich sytość.
- Każde z wędrowców ma własną sytość i potrawę, widoczne pod wierszem ciała, na rysunku mapy i na scenie, najedzone albo głodne.
- Na tę mapę nie wchodzi ze skrzynki żadne jedzenie: to, co jedzą, trzeba tam zebrać i ugotować.
- Pierwsze ręczne rozwiązanie daje kontu przepis na nową potrawę, grzyby z jagodami, która podwaja powrót energii natury, póki działa.
- Po tej aktualizacji trwające wyprawy i pętle kończą się, jak przy każdej zmianie zapisu gry.

![Wędrowcy najedzeni](https://github.com/mariusznazar/screenshots/blob/dff94d254f4e5eb9e7850693286f830a2557d2a7/loop2/pierwsza-mapa-kucharza/wanderers-fed.png?raw=true)
![Wędrowcy głodni](https://github.com/mariusznazar/screenshots/blob/dff94d254f4e5eb9e7850693286f830a2557d2a7/loop2/pierwsza-mapa-kucharza/wanderers-hungry.png?raw=true)
![Nagłówek wyprawy na telefonie](https://github.com/mariusznazar/screenshots/blob/dff94d254f4e5eb9e7850693286f830a2557d2a7/loop2/pierwsza-mapa-kucharza/run-header-phone.png?raw=true)

Drobniejsze zmiany, które możesz zauważyć: trwająca reguła nie pokazuje już powodu, dla którego nie mogłaby ruszyć, a objaśnienie temperatury pokazuje najwyżej dwie cyfry znaczące ułamka.

Pomiar: najlepszy program kucharza rozwiązuje nową mapę w 85 % przebiegów; żadna z pozostałych 42 map nie zmieniła wyniku.

### Pod spodem

Gra nauczyła się nowego rodzaju celu (ludzie, których trzeba utrzymać najedzonych), zapis gry dostał nową wersję, a przyrząd do pomiaru balansu umie mierzyć mapy kucharzem.

## Do Twojej decyzji

### Potrzebne od Ciebie

nic

### Naprawić albo przepuścić

1. Nikt nie grał na nowej mapie na prawdziwym telefonie ani nie doszedł do niej graniem: każdy stan był ułożony funkcjami samej gry w przeglądarce ustawionej na rozmiar telefonu. Jeśli dotyk albo czcionki telefonu coś psują, pierwszy zobaczy to gracz na telefonie. Sprawdzenie teraz kosztuje Cię około kwadransa; cofnięcie: nic. Zadanie na to zostawia mapę niesprawdzoną, aż ktoś zagra; cofnięcie: nic. Scalenie teraz nie kosztuje dziś nic; błąd znaleziony później to mała poprawka. Polecam przepuścić i zajrzeć na telefonie po wdrożeniu, bo układ był sprawdzony przy 360 pikselach; słaby punkt: pierwszy błąd może spotkać gracza. Sprawdzić w tym PR, zrobić z tego zadanie czy przepuścić?
   1. Uruchom grę na tym komputerze albo otwórz serwer testowy po wdrożeniu, na telefonie.
   2. Rozwiąż „Las — głębiej” albo weź konto, które ma ją rozwiązaną, i wyślij kucharza na „Las — rozstaje”.
   3. Pod wierszem ciała powinny być dwie sytości; po „Nakarm” jedna z nich rośnie.
2. Na telefonie zakładka „Program” na ekranie wyprawy robi się szersza niż ekran, gdy program ma długą nazwę, więc zegar i przycisk „⋯” wychodzą poza krawędź. Było tak przed tą zmianą i widać to też na starych mapach. Zrobić z tego zadanie? (Findings outside the task's scope, 1)
3. Pomiar wszystkich map gry, który pokazuje, że zmiana nie ruszyła innej mapy, trwa na GitHubie około 37 minut; na tym komputerze został przerwany po 30, niedokończony. Tyle czeka na odpowiedź każdy, kto zmienia zasady gry. Żadne otwarte zadanie go nie przyspiesza. Zadanie „przyspieszyć pomiar wszystkich map” kosztuje osobny cykl i zaczyna od ustalenia, czy mapy da się liczyć na kilku maszynach naraz, czego nie wiem; cofnięcie: nic. Bez niego każda taka zmiana dalej czeka; cofnięcie: nic. Polecam zrobić zadanie, bo map tylko przybywa; słaby punkt: czekanie idzie w tle i może nie być warte cyklu. Zrobić z tego zadanie?

### Przyjmujesz, scalając

Scalenie przyjmuje te punkty; jeśli któryś Ci nie pasuje, napisz który.

4. Zadanie mówiło, że latarenka kucharza powstaje z tego, co dały wcześniejsze mapy. Przyrząd pomiarowy daje teraz kucharzowi pierwszą latarenkę za darmo, bo od czasu spisania zadania sama gra zostawia latarenkę spotkanemu kucharzowi; drugą nadal robi się z materiałów.
5. Mapę da się przejść, ale jej najlepszy program robi coś, czego mogło nie być w Twoim zamyśle: najpierw pozwala wędrowcom zgłodnieć, gotuje siedem zup i dopiero potem trzyma ich najedzonych, i bierze dwie latarenki. Program karmiący od początku surowymi jagodami rozwiązuje ją w najwyżej 16 % przebiegów. Liczby mapy zostały takie, jak w zadaniu.
6. Wędrowcy mają na scenie stałe miejsce tam, gdzie na innych mapach stoją zioła i grzyby. Ta mapa nie ma ani jednych, ani drugich. Późniejsza mapa z karmionymi i ziołami albo grzybami będzie wymagała przesunięcia tego miejsca; przesunięcie teraz postawiłoby ich w miejscu pieca.
7. Na mapie z wędrowcami panel reguł nadal mówi, że zmiana programu zeruje passę, i nie mówi, że zeruje też licznik najedzenia. Zadanie nie prosiło o nowe zdanie.
8. Brzmienia, których żaden dokument nie ustalał: okno końca mówi „najdłużej najedzeni wędrowcy 60/240”, znany przepis brzmi „Nagroda: przepis na grzyby z jagodami · poznany”, „Do nakarmienia” i „Nagroda” stoją na końcu „Celu”, a wiersz mapy w katalogu liczy minuty, choć pasek w nagłówku liczy tak jak passa.
9. Zasady, które cykl zapisał w decyzjach projektu i których nie było w zadaniu, każda w jednym zdaniu:
   - Karmieni stoją na jednym stałym polu widocznym od wejścia, tam się ich karmi, a każdy ma własną sytość, która zaczyna od 100 i spada jak u postaci.
   - „Nakarm” podaje jedną porcję najbardziej głodnemu, a potrawa działa na niego jak na postać.
   - Na mapę, która prosi o karmienie, nie wchodzi ze skrzynki żadne jedzenie ani potrawa.
   - Trzecia potrawa z liczbami; przyspiesza powrót energii natury w obozie tak samo jak na mapie.
   - Pierwsza minuta na mapie z karmionymi odsłania „Idź — wędrowcy”, „Nakarm” i „Sytość wędrowców”, niezależnie od postaci.
   - Trwająca reguła nie pokazuje powodu, dla którego nie mogłaby ruszyć; powód wraca po zakończeniu czynności.
   - Zmienia się tylko uzasadnienie: wypada zdanie, że przy trwającej regule może stać powód.
   - Dane mapy mogą zawierać karmionych z ich polem i potrawę, której przepis mapa daje.
   - Sytość i potrawa karmionych schodzą w kroku sytości postaci.
   - Odsłania też wejście na mapę z karmionymi i rozwiązanie, które daje przepis.
   - Licznik karmionych zeruje każda zmiana programu, która zeruje passę; rośnie także w walce, a oba liczniki są niezależne.
   - Pasek „Najedzeni wędrowcy” stoi zaraz po passie, a wiersz mapy w katalogu nazywa ten wymóg.
   - Okno końca pokazuje drugi pasek z najdłuższym ciągiem najedzenia i osobne zdanie o przepisie.
   - Strona mapy mówi, ilu jest do nakarmienia, gdzie stoją, jaka jest nagroda i czy przepis jest już „poznany”.
   - „Idź — wędrowcy” liczy się do „W drodze”.
   - Zapis ręcznego przejścia trzyma też najdłuższy ciąg najedzenia karmionych.
   - Miejsca obu czynności i warunku w grupach wyboru.
   - „Sytość wędrowców” czyta najniższą sytość, od 0 do 100, na początku 50, a bez karmionych nie zachodzi w żadnym kierunku.
   - „Poniżej” otwiera „Żywność”, „co najmniej” nic nie podpowiada.
   - Ceną „Nakarm” jest jedna sztuka jedzenia.
   - Przy „Nakarm” brak wędrowców stoi przed brakiem porcji.
   - Z działającą potrawą energia natury wraca o 1 zamiast 0,5, na tych samych warunkach.
   - To samo podwojenie działa w obozie.
   - Pod energią natury stoi „grzyby {n} min”, a objaśnienie energii wymienia potrawę.
   - Objaśnienie temperatury pokazuje najwyżej dwie cyfry znaczące ułamka.
   - „Las — rozstaje” stoi po Zboczu III, a przed „Las — polana”.
   - Kronika zapisuje podanie porcji w „Świat”, a głód raz przy każdym spadku poniżej 30, wśród strat.
   - Sytość i potrawa każdego z karmionych stoją pod wierszem ciała w obu układach, od pierwszej minuty.
   - Rysunek mapy pokazuje karmionych na ich polu, także nieodsłoniętym.
   - Scena pokazuje karmionych tylko na ich polu, każdego najedzonego albo głodnego według jego własnej sytości.
   - Układ mapy z karmionymi zostawia wolne ich miejsce i miejsce postaci obok.
   - „Nakarm” widać przy karmionych, ruchem, który może być wspólny; droga do nich wygląda jak inne drogi.
   - Mierzony kucharz rozpala latarenką zrobioną z tego, co dały wcześniejsze mapy, i nie dostaje kamienia.
   - Przy „Nakarm” postać idzie do karmionych, przy „Idź — wędrowcy” do prawej krawędzi.
   - „Idź — wędrowcy” ma własny rodzaj, a „Nakarm” bierze cele z właściwości rzeczy.
   - „Nakarm” liczy się jako czynność biorąca cel z plecaka.
   - „Nakarm” bierze porcję z plecaka, nie z wyposażenia.
   - Ikona karmionych stoi też na polu nieodsłoniętym.
   - Karmienie innych należy do nowych zasad, które może wnieść cel mapy.
   - Późniejsze rozwiązanie mapy ręcznie oddaje przepis, gdy konto go nie ma, na przykład po wyzerowaniu odkryć.
   - „Those fed” (karmieni) to ludzie, których mapa prosi nakarmić, a nie ci, którzy już zjedli.
10. Nowe i zmienione testy są przypięte do zdań decyzji, które sprawdzają, więc późniejsza zmiana takiego zdania pokaże, który test musi za nią pójść. Żaden test pilnujący stałej reguły produktu nie został zmieniony.

## Koszt

Około 7,5 godziny pracy, z czego nieco ponad 4 godziny czekania na narzędzia. 446,7 miliona tokenów, z tego 429,7 miliona czytanych z pamięci podręcznej, na trzech modelach (średni 235 mln, najmniejszy 150 mln, najmocniejszy 62 mln). Kawałki powstawały jeden po drugim; siedem miało własny przegląd, cztery z tych przeglądów raz odrzuciły i przeszły po jednej poprawce, a przegląd całej zmiany odrzucił raz i przeszedł po poprawce.

## Jak scalić

Scal commitem scalającym, który zachowuje commity: tylko wtedy działa link do zapisu cyklu.

</details>

## Technical changes

- The third dish and its screens; a dish and the nouns of actions are read from one place, and a dish lists its ingredients.
- Those fed: state, satiety, dish and count in `src/browser/sim/fed.ts`, the condition `fedSatietyBelow`, the actions `walkToWanderers` and `feed`, the goal `fedStreak`, the recipe a map teaches, the map `forestCrossroads` with the landscape `forest4`, its screens, chronicle, scene, pictures and icons.
- Two repairs of the run screen: a running rule names no reason, and fractions of degrees keep two significant digits.
- Saved game version 43, with version 42 frozen as a carried version.
- The balance instrument measures the cook with a lantern; two reference programs of the cook.
- `main` was merged twice (the lantern of uses, the large map window, the manual start of the tests, the tutorial hint).
- Fixes of the whole-change review's findings: commits `dac7355ce`, `e0568516d`, `66c7890bb`. Return step: `6f7fdcdd9`, `0ffdf5bf5`.

## Checks

- The final gate is the CI run of the workflow `tests` on the request's last head; its result is added here. The cycle ran no full gate on the computer it worked on, by the human's rule; earlier runs of the same workflow on the branch succeeded on `54460ee1c`.
- `foundation_check.py` and `check_instructions.py`: 0 errors on `0ffdf5bf5`.
- Walk of the running product in both layouts, headless Chrome drawing on the graphics card (slice 26): no fault found in the change; a real phone and reaching the map by play were not tried.
- The frost ground of the new map was measured in the browser; the method reproduced the recorded row of another map exactly; contrast 3.09 to 3.10.
- Measurement of every map on GitHub: run 52669194668 on `main` (`c5b4d6638`, 36 minutes) and run 52669198269 on the branch (`0c2e4a280`, 37 minutes): the rows of the 42 maps of `main` are the same. A local run of the quick measurement was stopped after 30 minutes, unfinished, and replaced by these. The other gate runs beside them were not counted.
- Short check of `forestCrossroads`: solvable, 86 % on seeds 1-100; harder than the map that opens it.

## Foundation entries

- D-1090 (the cycle's): Those fed stand on one fixed tile seen from the entry, are fed there, and each has a satiety of its own that starts at 100 and falls as a character's.
- D-1091 (the cycle's): „Nakarm” gives one portion to the one of lowest satiety, and a dish works on them as on a character.
- D-1092 (the cycle's): No food and no dish goes from the chest into a map that asks for feeding.
- D-136 (projected, row 1): A map may ask that the people fed on it stay fed for a number of minutes in a row; a hunger only sets that count to zero.
- D-1006 (projected, row 6): The first completion of a map of the cook brings the recipe its data name, and its page names the recipe before that.
- D-1023 (the cycle's): The third dish and its numbers; it hastens nature energy at the camp as on a map.
- D-479 (row 2): Every character may feed, and each portion given grows „Jedzenie” by 1.
- D-121, D-1093 (the cycle's): The first minute on a map with those fed reveals the walk, the feeding and the condition, whatever the character.
- D-982 (row 9): A map measured with the cook alone gives no stock to a map measured with another archetype.
- D-308 (the cycle's): A running rule names no reason why it could not start; the reason comes back once the action has ended.
- D-527 (the cycle's): Only its *Rationale* changes: the half sentence that a running rule may carry an amber reason is gone.
- D-24 (the cycle's): A map's data may hold those fed with their tile and the dish whose recipe it gives.
- D-71 (the cycle's): The satiety and the dish of those fed pass in the step of the character's satiety.
- D-118 (the cycle's): The entry onto a map with somebody to feed and a completion that gives a recipe are among what reveals.
- D-131 (the cycle's): The count of those fed falls to zero with every change of the program that resets the streak, and grows in combat too; the two counts do not touch each other.
- D-133 (the cycle's): The bar „Najedzeni wędrowcy” stands right after the streak, and the row of the map names the requirement.
- D-135 (the cycle's): The end window shows the longest stretch of those fed as a second bar and says the recipe in a sentence of its own.
- D-1094 (D-327 unchanged) (the cycle's): The page of a map says how many there are to feed, where they stand, the reward and „poznany”.
- D-368 (the cycle's): „Idź — wędrowcy” joins „W drodze”.
- D-369 (the cycle's): The record of a manual map run holds the longest stretch of those fed too.
- D-290 (the cycle's): The places of the two actions and of the condition in the groups of the pick.
- D-376, D-1095 (the cycle's): „Sytość wędrowców” reads the lowest satiety, 0 to 100, 50 at first, and holds in neither direction with nobody to feed.
- D-988 (the cycle's): „poniżej” opens „Żywność”, „co najmniej” suggests nothing.
- D-363 (the cycle's): The price of „Nakarm” is one piece of its target; three other phrases are shortened with the same meaning.
- D-380 (the cycle's): At „Nakarm” the missing wanderers stand before the missing portion.
- D-377 (the cycle's): With the dish working nature energy comes back by 1 in place of 0.5, under the same conditions.
- D-1007 (the cycle's): The same doubling holds at the camp.
- D-1027 (the cycle's): „grzyby {n} min” stands under nature energy, whose explanation names the dish.
- D-1096 (D-450 unchanged) (the cycle's): The explanation of temperature writes at most two significant digits of a fraction.
- D-466 (the cycle's): „Las — rozstaje” stands after Zbocze III and before „Las — polana”.
- D-344 (the cycle's): A portion given is told in „Świat”, a hunger once at each fall below 30, in `danger` among the losses.
- D-311 (the cycle's): The satiety and the dish of each of those fed stand under the body row in both layouts, from the first minute.
- D-19 (the cycle's): The drawing of the map shows those fed on their tile, also unrevealed.
- D-1097 (D-316 unchanged) (the cycle's): The scene shows those fed on their tile alone, each fed or hungry by its own satiety.
- D-622 (the cycle's): The layout of a map with those fed keeps their place and that of the character beside them clear.
- D-720 (the cycle's): „Nakarm” is shown at those fed, in a movement it may share; the walk is shown as the other walks.
- D-1098 (D-477 unchanged) (the cycle's): The measured cook lights with a lantern made from what earlier maps gave and gets no stone.
- D-318 (the cycle's): With „Nakarm” the character goes to those fed, with „Idź — wędrowcy” to the right edge.
- D-443 (the cycle's): „Idź — wędrowcy” keeps a kind of its own; „Nakarm” takes its targets from the items' properties.
- D-306 (the cycle's): „Nakarm” counts as taking its target from the backpack.
- D-455 (the cycle's): „Nakarm” takes its portion from the backpack and none from the gear.
- D-512 (the cycle's): The icon of those fed stands on `tile-hidden` too.
- D-448 (the cycle's): Others kept fed on a map are among the new rules a solving condition may bring.
- D-1006 (the cycle's edit at the return step): A later completion by hand brings the recipe back where the account lost it, for example after the player reset the discoveries.
- Glossary, those fed (the cycle's): "Those fed" means the people a map asks the player to feed, not people who have already eaten.

No invariant and no invariant test changed; no surface of the part map changed. Tests that hold a sentence of a decision by a line `decision:` were added or changed in: `tests/balance/` craftwork, extraction-stock; `tests/sim/` carried-fields-42, carried-versions, data, dishes-data, fed, fed-condition, fed-goal, fed-map, feed, feed-skill, kept-out-items, map-recipe, mushrooms-with-berries, saved-game-fed; `tests/view/` action-suggestion, body-row-explanation, catalog-lines, chronicle-fed, doing-movements, fed-end-window, fed-header, fed-map-lines, fed-pictures, fed-row, fed-terrain, map-catalog, map-lines, mushrooms-dish, rule-fault-words, rule-picks, rule-running-reason, scene-fed, scene-props.

## Minor findings

- Some decisions the change touches still describe their tests in their Verification field, which the template no longer wants; nothing reads wrong today. "Three decisions this change touches still describe their tests in *Verification*": D-249, D-188 and D-332 in `foundations/decisions.md`.
- One test of a new sentence is not tied to it by a line. "The test that holds \"by hand\" in the new sentence of D-1006 has no `decision:` line for it": `tests/sim/map-recipe.test.mjs`, the earning-loop case.
- Only the look of some comments. "Some rewritten headers are broken unevenly": `tests/sim/feed.test.mjs:3`, `tests/sim/feed-skill.test.mjs:1-2`, and short lines in fed-goal, chronicle-fed, scene-fed.

## Findings outside the task's scope

1. On a phone a long program name makes the run screen wider than the screen: 392 to 410 px on 360 px, the select „Program:” in the head of the program; found by the walk of slice 26 and by the whole-change review, present before this change.
2. A crafted save with a satiety near 1e308 loads, and the next save of it is refused; only a forged file meets it. "The character's own satiety does the same": `src/browser/sim/saved-game.ts`.
3. A test header is out of date: `tests/sim/furnace-walk.test.mjs:2` says no map holds a furnace, while `main` has such maps.

## Course of the cycle

- **Task and sources:** the frozen task in the record, with its icon grids; goal: the cook's first map, two lost wanderers to feed and a recipe for a new dish.
- **Process pin:** `9614d4fdd5249fff1970fb3b9b08330b78cdff22`, unchanged.
- **Spec:** none; the task settled the design.
- **Route:** planned, the change being too large for one author.
- **Plan:** `plan.md` in the record, 26 slices made one after another; slices 24 to 26 after the merge of `main`.
- **Choices:** the other choices of the cycle stand in the questions table of `cycle.md` in the record.
- **Blocking findings left:** none.
- **Record:** added with the link by commit.

**State: ready** — three questions under "Fix or let through" wait for your answer.

## What you will see

A new map, „Las — młodnik”, stands in the game after „Las — polana II” and opens when „Las — polana” is solved. It asks for four hours without a change of the program and six ropes, at dusk, in light snow and at −8 °C, and its sticks do not grow back. Of food only dishes may be taken onto it: fiber, berries, dried berries and mushrooms stay in the chest. No text of the map says that a dish will help. Its scene is a row of young trees across the background, a few nearer at the sides and an empty clearing.

With four berry soups the map is solved twice as often as without a dish:

| Program | Dish | Solved, of 500 runs | Median minutes of a solved run |
|---|---|---|---|
| P66 | none | 30.6 % | 971 |
| P67 | berry soup, 4 portions | 62.6 % | 696 |

The map is harder than „Las — polana”: measured with the same character, its best program solves 37.2 % against 52.4 %. One number differs from the task: a tile with sticks holds 9 of them, not 11.

![The list of maps of Las with the new map, computer](https://github.com/mariusznazar/screenshots/blob/2eaa82dd59877b946b690240dade7bc8e206b58a/loop2/mapy-z-potrawa/strip-computer.png?raw=true)
![The page of the map, computer](https://github.com/mariusznazar/screenshots/blob/6a91228b6ea3483c42a8281ff0e3b6566a99d7e0/loop2/mapy-z-potrawa/map-computer.png?raw=true)
![The page of the map, phone](https://github.com/mariusznazar/screenshots/blob/6a91228b6ea3483c42a8281ff0e3b6566a99d7e0/loop2/mapy-z-potrawa/map-phone.png?raw=true)
![The scene of the map, computer](https://github.com/mariusznazar/screenshots/blob/59f5fbe956751b83a83ed27de14d87df2565c752/loop2/mapy-z-potrawa/entry-computer.png?raw=true)
![The scene of the map, phone](https://github.com/mariusznazar/screenshots/blob/59f5fbe956751b83a83ed27de14d87df2565c752/loop2/mapy-z-potrawa/entry-phone.png?raw=true)

### Underneath

The tool that measures the balance of the game can now cook a dish from the berries a character brought from earlier maps. The main branch with the new backpack branch is merged in, and the comparison above gave the same numbers after it.

## For you to decide

### Needed from you

none

### Fix or let through

1. Two things on the new map were never seen in the running game: a whole run played by a program up to the line that says the map is solved, and the plaque of a discovery coming out of the new trees. If either is wrong, a player meets it on their first run there. Checking them in this request costs a session of preparing a game and a round of review if something is wrong; undoing it, nothing. Making a task of it leaves them unseen until then; undoing it, nothing. Letting it through costs nothing now, and a fault would cost a small correction later. I recommend letting it through, since tests hold the places of the plaques and the window of a solved map was seen. Its weak point: the tests do not look at how a plaque reads against the trees. Check them in this request, make a task of it, or let it through?
   The steps of the check by hand, whose result you write down as a remark:
   1. Open the game with a craftsman who has solved „Las — polana” and has berry soups in the chest.
   2. Give the craftsman a program that lights a fire, gathers, twists ropes and eats soup, and send them to „Las — młodnik”.
   3. When a discovery appears, its plaque should be readable and should not hide the character or the fire.
   4. When the map is solved, you should see „Las — młodnik rozwiązany”.

2. An older map, „Las — rozstaje”, probably hides part of its trees in the fog, the same way the new map did before its fix. A player there would see fewer trees than the scene was meant to hold; this was read from the layout and not looked at in the game. Fixing it here means looking at that map and, if needed, moving its trees, with one round of review; undoing it, one revert. A task of its own costs a later session and leaves the scene as it is until then; undoing it, nothing. Letting it through leaves it as it has been. I recommend making a task of it, since it is another map and needs its own look. Its weak point: a small thing may wait long in the backlog. Fix it in this request, make a task of it, or let it through? (Findings outside the task's scope, 1)

3. One batch of 56 test files that an agent ran on this computer lasted 17 minutes; how many other test runs went beside it was not counted. The files ran one after another, the slow ones being the tests of the balance tool. A task "Speed up the batch of test files of the balance tool" would start by finding out whether they can run side by side; that is not known. Make a task of it?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

4. A tile with sticks holds 9 instead of 11. With 11 the soup gave 1.83 times the result without it, and the task asks for 2 times; with 9 it gives 2.05. This is the one change of one number that the task allows. The number 9 was not a blind try: a rough trial before the first measurement had already shown it as the best of 8, 9 and 10. The margin above 2 is small.
5. Three new written rules: onto a map that asks for a dish only dishes go of all food; its texts name the trouble and not the dish as the answer; the balance tool cooks dishes only for maps after the one where the player meets the cook. The third stands as a rule of its own, not as a sentence of the older rule about the tool's stock, which had no room left. It also says two things your settlement did not: up to that map a dish drops out of the program of the mage and the craftsman, and the list of what stays out of a map does not stop the tool using the berries for a soup. (Foundation entries)
6. New tests hold the sentences of these rules and of the order of the maps, and the test that lists the maps in order now quotes the new list. (Foundation entries)

## Cost

About 1 h 51 min of working time, 1 h 24 min of it waiting for tools, and 45 million tokens, 42 million of them read from the cache: one author, one review of the whole change, one fix with its review, and the review of the last step. Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing here waits for them.

## How to merge

Merge with a merge commit, which keeps the commits and the link to the record.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — na Twoją odpowiedź czekają trzy pytania w części „Poprawić czy przepuścić”.

## Co zobaczysz

W grze stoi nowa mapa „Las — młodnik”, po „Las — polana II”. Otwiera ją rozwiązanie „Las — polana”. Cel to cztery godziny bez zmiany programu i sześć sznurów, o zmierzchu, w lekkim śniegu, przy −8 °C, a patyki nie odrastają. Z jedzenia można na nią wnieść tylko potrawy: włókno, jagody, suszone jagody i grzyby zostają w skrzynce. Żaden tekst mapy nie mówi, że przyda się potrawa. Scena to rząd młodych drzewek w tle, kilka bliżej po bokach i pusta polana.

Z czterema zupami jagodowymi mapę udaje się przejść dwa razy częściej niż bez potrawy:

| Program | Potrawa | Wygrane z 500 przejść | Mediana minut wygranego przejścia |
|---|---|---|---|
| P66 | brak | 30,6% | 971 |
| P67 | zupa jagodowa, 4 porcje | 62,6% | 696 |

Mapa jest trudniejsza od „Las — polana”: ta sama postać wygrywa na niej najlepszym programem 37,2% wobec 52,4%. Jedna liczba różni się od zadania: na polu z patykami leży ich 9, a nie 11. Zrzuty są wyżej.

### Pod spodem

Narzędzie do pomiaru balansu umie teraz ugotować potrawę z jagód, które postać wyniosła z wcześniejszych map. Do gałęzi dołączona jest gałąź główna z nową gałęzią plecaka, a po tym porównanie dało te same liczby.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić czy przepuścić

1. Dwóch rzeczy na nowej mapie nikt nie widział w działającej grze: całego przejścia programu aż do napisu o rozwiązaniu mapy i tabliczki odkrycia wysuwającej się z nowych drzew. Jeśli któraś jest zła, gracz trafi na to przy pierwszym przejściu. Sprawdzenie teraz kosztuje sesję na przygotowanie gry i rundę przeglądu, jeśli coś wyjdzie; cofnięcie nic. Osobne zadanie zostawia to nieobejrzane do czasu jego zrobienia; cofnięcie nic. Przepuszczenie nic dziś nie kosztuje, a usterka oznaczałaby potem małą poprawkę. Polecam przepuścić, bo miejsca tabliczek pilnują testy, a okno rozwiązanej mapy było widziane. Słaby punkt: testy nie patrzą, jak tabliczka czyta się na tle drzew. Sprawdzić teraz, zrobić z tego zadanie czy przepuścić?
   Kroki sprawdzenia ręcznie, a wynik wpisz jako uwagę:
   1. Otwórz grę rzemieślnikiem, który rozwiązał „Las — polana” i ma w skrzynce zupy jagodowe.
   2. Daj mu program, który rozpala ogień, zbiera, skręca sznury i je zupę, i wyślij go na „Las — młodnik”.
   3. Gdy pojawi się odkrycie, tabliczka powinna być czytelna i nie zasłaniać postaci ani ognia.
   4. Gdy mapa zostanie rozwiązana, powinien pojawić się napis „Las — młodnik rozwiązany”.

2. Starsza mapa „Las — rozstaje” prawdopodobnie chowa część drzew we mgle, tak jak nowa mapa przed poprawką. Gracz widzi tam mniej drzew, niż miało być; wiadomo to z układu sceny, nikt tego nie oglądał w grze. Poprawka tutaj to obejrzenie tej mapy i w razie potrzeby przesunięcie drzew, z jedną rundą przeglądu; cofnięcie to jedno wycofanie. Osobne zadanie kosztuje późniejszą sesję i do tego czasu scena zostaje; cofnięcie nic. Przepuszczenie zostawia ją taką, jaka była. Polecam zrobić z tego zadanie, bo to inna mapa i wymaga własnego obejrzenia. Słaby punkt: drobiazg może długo czekać na liście. Poprawić teraz, zrobić zadanie czy przepuścić?

3. Jedna paczka 56 plików testów uruchomiona przez agenta na tym komputerze trwała 17 minut; ile innych przebiegów testów szło obok, nie liczono. Pliki szły jeden po drugim, a najwolniejsze to testy narzędzia do pomiaru balansu. Zadanie „Przyspieszyć paczkę testów narzędzia do pomiaru balansu” zaczęłoby od sprawdzenia, czy mogą iść obok siebie; tego nie wiadomo. Zrobić z tego zadanie?

### Przyjmujesz, scalając

Scalenie przyjmuje poniższe punkty; jeśli któryś Ci nie pasuje, napisz który.

4. Na polu z patykami leży ich 9 zamiast 11. Przy 11 zupa dawała 1,83 raza więcej wygranych, a zadanie wymaga 2 razy; przy 9 daje 2,05. To jedna zmiana jednej liczby, na którą zadanie pozwala. Dziewiątka nie była strzałem w ciemno: zgrubna próba przed pierwszym pomiarem już pokazała ją jako najlepszą z 8, 9 i 10. Zapas ponad 2 jest mały.
5. Trzy nowe zapisane reguły: na mapę, która prosi o potrawę, z jedzenia wchodzą tylko potrawy; jej teksty nazywają kłopot, a nie podpowiadają potrawy; narzędzie do pomiaru gotuje potrawy tylko na mapach stojących po tej, na której spotyka się kucharza. Trzecia stoi jako osobna reguła, a nie zdanie starszej reguły o zapasie narzędzia, bo tamtej zabrakło miejsca. Mówi też dwie rzeczy, których nie było w Twoim ustaleniu: do tamtej mapy potrawa wypada z programu maga i rzemieślnika, a lista rzeczy niewpuszczanych na mapę nie przeszkadza narzędziu zużyć jagód na zupę.
6. Nowe testy pilnują zdań tych reguł i kolejności map, a test wyliczający mapy po kolei cytuje teraz nową listę.

## Koszt

Około 1 h 51 min pracy, z czego 1 h 24 min to czekanie na narzędzia, i 45 milionów tokenów, w tym 42 miliony czytane z pamięci podręcznej: jeden autor, jeden przegląd całej zmiany, jedna poprawka z jej przeglądem i przegląd ostatniego kroku. Katalogi wcześniejszych zadań stoją nadal, bo skrypt nie mógł stwierdzić, że są niepotrzebne; nic tutaj na nie nie czeka.

## Jak scalić

Scal zwykłym commitem scalającym, który zachowuje commity i link do rekordu.

</details>

## Technical changes

- The map row, its layout of the landscape `forest5` and its words: `src/browser/sim/data/map-rows-orders.ts`, `maps.ts`, `scene-landscape.ts`, `landscape-words.ts` (84fc92c47), stick stock 9 (4d46006e1), the row of saplings out of the fog (9edd06185).
- The balance instrument cooks the dishes of a program's „Zabierz”, and two programs of the craftsman, `forestSaplingsRopes` (P66) and `forestSaplingsSoups` (P67): `balance/craftwork.mjs`, `character.mjs`, `progression.mjs`, `tests/sim/reference-programs.mjs`, both copies of the skill `loop2-balance` (cb94bc198, e85ad8c9a).
- Comments after the review and the return step (368d64818, 05729ecab).
- The main branch with pull request #311 merged in (82adf9b75).

## Checks

- The final gate is the CI run on the last head of this request; its result is written here once it ends.
- Measurements on GitHub, seeds 1-500, `--maps forestSaplings --thing-program forestSaplingsSoups`: run 52760978768 on 4d46006e1 and run 52763206429 on the merged head 82adf9b75, both 30.6 % and 62.6 %, solvable, harder than the opener. Before the fix, run 52759053566 on e85ad8c9a: 38 % and 69.4 %. Short check, seeds 1-100, run 52759048376 on e85ad8c9a: solvable.
- After the merge of main: 134 tests of the files both sides touched, all pass.
- Long run: a batch of 56 test files run by name by the author, about 17 minutes, on e85ad8c9a; other test runs beside it not counted.
- The invariant check of the foundation: 0 errors, no listed invariant.
- User interface: the list of maps, the page of the map and the scene, computer and phone, screenshots above; not seen in the game: a whole run of a program, the line of the completion and a discovery plaque on the new trees.
- Directories of earlier tasks left standing: testy-karty-i-python (task/testy-karty-i-python, uncommitted changes); base (detached, a base copy that goes with its directory); udzwig (task/udzwig, uncommitted changes, branch not merged at the time); walka-z-zapowiedzia (task/walka-z-zapowiedzia, commits not on origin, not merged); zmienne-w-funkcjach (task/zmienne-w-funkcjach, uncommitted changes, commits not on origin, not merged).
- The checks of this description and of the record: written here with the link to the record.

## Foundation entries

- D-1290 (`the cycle's`): of all food only dishes go onto a map that asks for a dish, and its keep-out list names every other food. Complies: "a second map that asks for a dish keeping out the berry, the dried berry and the mushroom, and letting the soup in". Violates: "a second such map that lets the dried berry in; a new food that is no dish left out of the list of one such map".
- D-1291 (`the cycle's`): the texts of such a map name the trouble and not the dish as its solution. Complies: "a sentence of the demand that says the fuel does not grow back on the map". Violates: "a sentence that tells the player to take something cooked along".
- D-1292 (`the cycle's`): the balance instrument cooks a dish of „Zabierz” from gathered ingredients only for maps after the cook's meeting map; up to it a dish leaves the list of the mage and the craftsman; the keep-out list binds the entry alone. It stands for the sentence the task asked for in D-477, which was at 596 of 600 words; D-477 now points to it (`the cycle's`, meaning unchanged).
- D-466 (`row 4`): „Las — młodnik” stands right after „Las — polana II” and before „Zbocze — rumowisko”.
- D-542: its *Verification* names the cook and „Las — młodnik” as checked; the binding sentence is unchanged.
- Tests that hold sentences: new tests of D-1290, D-1291, D-1292 and D-466; the existing line of D-466 quotes the new list of maps; the test of the order of meeting gained one assertion.
- No surface altered, no *Violated* mark set or cleared, no invariant test changed.

## Minor findings

1. The report of the return step names only one of the two parts of D-1292 that settlement row 3 does not give; both are named above. (Review of the return step.)
2. Some rewrapped comments break off mid-sentence with a stub line: `balance/progression.mjs`, `balance/stock.mjs` and the passage on the fed attempt in both copies of the balance skill. (Review of the return step.)

## Findings outside the task's scope

1. Older layouts may lose trees to the fog too: „`FOREST_AT_CROSSROADS` has trees on lines 88-99. Even in clear weather, line 93 and farther is at full fog. I did not look at that map in the game.” (`src/browser/sim/data/scene-landscape.ts`; review of the whole change.)

## Course of the cycle

- **Task and sources:** the map on which a dish pays off, plan item `mapy-z-potrawa` of the plan of project 6 of loop2 (`plan_projektu_6_loop2.md`), ready for cycle of 2026-12-30.
- **Process pin:** d1746f451396, not moved.
- **Spec:** none; the task left no open design choice.
- **Route:** one author without a plan; the change fits one agent.
- **Plan:** none.
- **Choices:** five rows in the table of questions of the record.
- **Blocking findings left:** none.
- **Record:** added by the commit linked here after the request opens.

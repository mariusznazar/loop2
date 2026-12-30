**State: ready** — one question under "Fix or let through" waits for your answer.

## What you will see

A new map, „Zbocze — hala”, stands in the game after „Zbocze — żleb II” and opens when „Zbocze” is solved. It asks the mage for four hours without a change of the program and five lanterns made there, at night, under a clear sky and at −12 °C. Its berries do not grow back. Of food only dishes may be taken onto it: berries, dried berries and mushrooms stay in the chest, and so do sticks and fiber. Ready lanterns may be taken but do not count. No text of the map says that a dish will help. Its scene is a high open meadow under snow with low dwarf pine at both sides, one pine by the right edge and nothing in the middle.

With four berry soups the map is solved about six times as often as without a dish:

| Program | Dish | Solved, of 500 runs | Median minutes of a solved run |
|---|---|---|---|
| P68 | none | 16.2 % | 1299 |
| P69 | berry soup, 4 portions | 98.8 % | 649 |

The map counts as harder than „Zbocze”: measured with the character who has just solved „Zbocze”, its best program solves 42.2 % against 81.6 % there. A character built for the new map itself, with later practice, solves it with soup almost every time, which is the weak point you accepted in the task. The numbers of the map are those of the task.

![The scene of the map, computer](https://github.com/mariusznazar/screenshots/blob/5c6e966c1bf78856b7999ee5f531a75261f15dd6/loop2/druga-mapa-z-potrawa/hala-scene-computer.png?raw=true)
![The scene of the map, phone](https://github.com/mariusznazar/screenshots/blob/5c6e966c1bf78856b7999ee5f531a75261f15dd6/loop2/druga-mapa-z-potrawa/hala-scene-phone.png?raw=true)
![The scene in four states, with and without a campfire](https://github.com/mariusznazar/screenshots/blob/5c6e966c1bf78856b7999ee5f531a75261f15dd6/loop2/druga-mapa-z-potrawa/hala-states-scene.png?raw=true)
![The list of maps of Zbocze with the new map, computer](https://github.com/mariusznazar/screenshots/blob/5c6e966c1bf78856b7999ee5f531a75261f15dd6/loop2/druga-mapa-z-potrawa/hala-strip-computer.png?raw=true)
![The page of the map, computer](https://github.com/mariusznazar/screenshots/blob/5c6e966c1bf78856b7999ee5f531a75261f15dd6/loop2/druga-mapa-z-potrawa/hala-page-computer.png?raw=true)
![The page of the map, phone](https://github.com/mariusznazar/screenshots/blob/5c6e966c1bf78856b7999ee5f531a75261f15dd6/loop2/druga-mapa-z-potrawa/hala-page-phone.png?raw=true)

### Underneath

One test was narrowed, as the task asked: the rule that a map never orders a thing only the mage can make now covers the maps meant for the craftsman, since the new map orders lanterns from the mage. The version of the saved game is unchanged.

## For you to decide

### Needed from you

none

### Fix or let through

1. Nobody has watched a whole run of a program on the new map in the running game; the last six minutes before the map is solved were watched, and the rest was only counted by the simulation. A player would be the first to see a whole run there, so a fault of the scene that shows only in the middle of a run would reach them. Watching it in this request costs a session of preparing a game and a round of review if something is wrong; undoing it, nothing. Making a task of it leaves it unwatched until then; undoing it, nothing. Letting it through costs nothing now, and a fault would cost a small correction later. I recommend letting it through, since the map uses only pictures and actions that other maps already show. Its weak point: the layout of this scene is new. Check it in this request, make a task of it, or let it through?
   The steps of the check by hand, whose result you write down as a remark:
   1. Open the game with a mage who has solved „Zbocze” and has berry soups in the chest.
   2. Give the mage a program that makes lanterns, gathers, lights a fire and eats soup, and send them to „Zbocze — hala”.
   3. Watch a whole run: the character, the fire and the plaques of discoveries should stay readable over the snow.
   4. When the map is solved, you should see „Zbocze — hala rozwiązana”.

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

2. The scene follows the mock you chose, with four things moved by a few points of the picture: in the mock's places one plant left the frame and another touched the specks of the ground.

## Cost

About 1 h 27 min of working time, 1 h 11 min of it waiting for tools, and 31 million tokens, 29 million of them read from the cache: one author, one review of the whole change, one fix with its review, and the review of the last step. Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing here waits for them.

## How to merge

Merge with a merge commit, which keeps the commits and the link to the record.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — na Twoją odpowiedź czeka jedno pytanie w części „Poprawić czy przepuścić”.

## Co zobaczysz

W grze stoi nowa mapa „Zbocze — hala”, po „Zbocze — żleb II”. Otwiera ją rozwiązanie „Zbocze”. Od maga chce czterech godzin bez zmiany programu i pięciu latarenek zrobionych na miejscu, nocą, przy bezchmurnym niebie i −12 °C. Jagody tu nie odrastają. Z jedzenia można na nią wnieść tylko potrawy: jagody, suszone jagody i grzyby zostają w skrzynce, tak samo patyki i włókno. Gotowe latarenki wchodzą, ale się nie liczą. Żaden tekst mapy nie mówi, że przyda się potrawa. Scena to wysoka, otwarta łąka pod śniegiem, niska kosodrzewina po bokach, jedna sosna przy prawej krawędzi i pusty środek. Zrzuty są wyżej.

Z czterema zupami jagodowymi mapę udaje się przejść około sześć razy częściej niż bez potrawy:

| Program | Potrawa | Wygrane z 500 przejść | Mediana minut wygranego przejścia |
|---|---|---|---|
| P68 | brak | 16,2% | 1299 |
| P69 | zupa jagodowa, 4 porcje | 98,8% | 649 |

Mapa liczy się jako trudniejsza od „Zbocza”: mierzona postacią, która dopiero rozwiązała „Zbocze”, daje najlepszym programem 42,2% wobec 81,6% tam. Postać zbudowana już pod nową mapę, z większą wprawą, z zupą wygrywa na niej prawie zawsze — to słaby punkt, który przyjąłeś w zadaniu. Liczby mapy są takie jak w zadaniu.

### Pod spodem

Jeden test został zawężony, tak jak chciało zadanie: reguła, że mapa nie zamawia rzeczy, którą umie zrobić tylko mag, obejmuje teraz mapy przeznaczone dla rzemieślnika, bo nowa mapa zamawia latarenki u maga. Wersja zapisu gry się nie zmienia.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić czy przepuścić

1. Nikt nie obejrzał w działającej grze całego przejścia programu na nowej mapie; widziane było ostatnie sześć minut przed rozwiązaniem, a resztę tylko policzyła symulacja. Gracz byłby pierwszy, który zobaczy całe przejście, więc usterka sceny widoczna tylko w środku przejścia trafi do niego. Obejrzenie teraz kosztuje sesję na przygotowanie gry i rundę przeglądu, jeśli coś wyjdzie; cofnięcie nic. Osobne zadanie zostawia to nieobejrzane do czasu jego zrobienia; cofnięcie nic. Przepuszczenie nic dziś nie kosztuje, a usterka oznaczałaby potem małą poprawkę. Polecam przepuścić, bo mapa używa tylko obrazków i czynności, które widać już na innych mapach. Słaby punkt: układ tej sceny jest nowy. Sprawdzić teraz, zrobić z tego zadanie czy przepuścić?
   Kroki sprawdzenia ręcznie, a wynik wpisz jako uwagę:
   1. Otwórz grę magiem, który rozwiązał „Zbocze” i ma w skrzynce zupy jagodowe.
   2. Daj mu program, który robi latarenki, zbiera, rozpala ogień i je zupę, i wyślij go na „Zbocze — hala”.
   3. Obejrzyj całe przejście: postać, ogień i tabliczki odkryć powinny być czytelne na tle śniegu.
   4. Gdy mapa zostanie rozwiązana, powinien pojawić się napis „Zbocze — hala rozwiązana”.

### Przyjmujesz, scalając

Scalenie przyjmuje poniższe punkty; jeśli któryś Ci nie pasuje, napisz który.

2. Scena idzie za wybraną przez Ciebie makietą, z czterema rzeczami przesuniętymi o kilka punktów obrazu: w miejscach z makiety jedna roślina wychodziła poza ramę, a druga wchodziła na cętki gruntu.

## Koszt

Około 1 h 27 min pracy, z czego 1 h 11 min to czekanie na narzędzia, i 31 milionów tokenów, w tym 29 milionów czytane z pamięci podręcznej: jeden autor, jeden przegląd całej zmiany, jedna poprawka z jej przeglądem i przegląd ostatniego kroku. Katalogi wcześniejszych zadań stoją nadal, bo skrypt nie mógł stwierdzić, że są niepotrzebne; nic tutaj na nie nie czeka.

## Jak scalić

Scal zwykłym commitem scalającym, który zachowuje commity i link do rekordu.

</details>

## Technical changes

- The map row `slopeAlp`, its layout of the landscape `slope11` and its words: `src/browser/sim/data/map-rows-ore.ts`, `maps.ts`, `landscape-slope.ts`, `landscape-words.ts` (587729598). The row stands in the file of the ore maps although it has no ore, because the order of the maps puts it there.
- Two programs of the mage, `slopeAlpLanterns` (P68) and `slopeAlpSoups` (P69), in `tests/sim/reference-programs.mjs`; tests extended to the new map; the narrowed test in `tests/sim/order-data.test.mjs` (587729598).
- Both copies of the skills `loop2-balance` and `loop2-scene-art` name the map and its programs (907a54de5).
- The main branch with pull request #313 merged in without conflict (a8ab165d0).
- The fix of the one Minor finding: the comment on the measured colours of the frost (f91b3e28a).
- The return step: texts that spoke of the maps of orders as all the craftsman's (453c9cb8c).

## Checks

- The final gate is the CI run on the last head of this request; its result is written here once it ends.
- Measurements on GitHub on a8ab165d0, the main branch merged: run 52788095552, short check, seeds 1-100: solvable; run 52788103847, `--maps slopeAlp --thing-program slopeAlpSoups`, seeds 1-500: 16.2 % without a dish, 98.8 % with soup, solvable, harder than the opener. The instrument gathered the ingredients in 7 manual runs.
- After the merge of the main branch: build, type check, foundation check, and 416 tests of the files the change touches, all pass.
- The invariant check of the foundation: 0 errors, no listed invariant.
- User interface: the list of maps, the page of the map, the entry, the window of the solved map and the scene in four states, computer and phone; not seen in the game: a whole run of a program from its entry to its end.
- Own-work check of the author: the requirement most at risk was the comparison of the acceptance criteria, which the measurement met.
- Directories of earlier tasks left standing: testy-karty-i-python (task/testy-karty-i-python, uncommitted changes); base (detached, a base copy that goes with its directory); walka-z-zapowiedzia (task/walka-z-zapowiedzia, uncommitted changes, commits not on origin, not merged); zmienne-w-funkcjach (task/zmienne-w-funkcjach, branch not merged at the time).
- The checks of this description and of the record: written here with the link to the record.

## Foundation entries

- D-466 (`row 1`): „Zbocze — hala” stands right after „Zbocze — żleb II” and before „Zbocze — stary piec”, which now stands right after it.
- D-542, D-1290, D-1291: the field *Verification* alone names „Zbocze — hala” beside „Las — młodnik” as checked; the binding sentences are unchanged.
- No new entry was needed.
- Tests that hold sentences of decisions were changed: the tests of the order of the maps quote the two new sentences of D-466, and the tests of D-1290, D-1291 and D-542 cover the new map.
- Invariant tests changed, each only extended by the new map: the tests of the tiles of a map run, of the identifiers of the content and of the former identifiers.
- No surface altered, no *Violated* mark set or cleared.

## Minor findings

1. Three rewritten comments speak of all the craftsman's maps of orders but leave out the three maps with a furnace, so a reader looking for all of them misses a file; no code rests on them (`tests/view/end-window-lines.test.mjs:494`, `src/browser/sim/data/map-rows-orders.ts:2`, `src/browser/sim/data/maps.ts:657`; review of the return step).

## Findings outside the task's scope

1. The comment that says how the colours of the frost were measured is untrue of „Las — młodnik” too: that map was also measured with the clock running and the body set to 38 °C (`tests/view/scene-frost-contrast.test.mjs`; review of the fix).
2. The rule that the texts of a map that asks for a dish name the trouble the player meets has no test of that half, and its field *Verification* does not say so (D-1291; return step).

## Course of the cycle

- **Task and sources:** the second map on which a dish pays off, plan item `druga-mapa-z-potrawa` of the plan of project 6 of loop2 (`plan_projektu_6_loop2.md`), ready for cycle of 2026-12-30.
- **Process pin:** d1746f451396, not moved.
- **Spec:** none; the task left no open design choice.
- **Route:** one author without a plan; the change fits one agent.
- **Plan:** none.
- **Choices:** two rows in the table of questions of the record.
- **Blocking findings left:** none.
- **Record:** added by the commit linked here after the request opens.

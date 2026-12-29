**State: ready** — the change is made, measured and reviewed; four items under *Fix or let through* wait for your answer, and merging also accepts Zbocze — grań at −26 °C instead of the −22 °C of the list you accepted.

## What you will see

- A character's body now cools only on a map colder than 20 °C, and the colder the map, the much faster: without fire and without anything that slows the cooling it lasts about 250 minutes at 10 °C, 83 at 0 °C, 41 at −10 °C and 20 at −25 °C.
- Every map has the temperature of its place. Where the scene shows snow, the map is now at 0 °C or colder; snow neither falls nor lies on a warmer map. The dead zone stays at 37 °C.
- The explanation of temperature on the expedition screen and the minutes without fire on a map's page follow the new rule. The bluish frame of the temperature cell now means that the map cools the body.
- Eight maps also changed another number, so that each can still be solved and is harder than the map that opens it: fewer sticks on two, more frequent or earlier wolves on four, a longer required time on two.
- Clothing, a warm meal, the moss brew, „Otul”, the campfire and the furnace work with the same numbers as before.
- A program judged before the change keeps showing its old result until it is judged again, as after any earlier change of balance.

![Zbocze — grań III with the new temperature and explanation](https://github.com/mariusznazar/screenshots/blob/c0153ab5940ce690a0c23ae0be910a18a534c63c/loop2/temperatury-a-snieg/ridge-brew.png?raw=true)

![Las at −1 °C](https://github.com/mariusznazar/screenshots/blob/c0153ab5940ce690a0c23ae0be910a18a534c63c/loop2/temperatury-a-snieg/forest.png?raw=true)

### Underneath

One rule in the game's data gives the cooling; the game, the expedition screen and the map page read the same one. All 42 maps were measured on 500 seeds each: every one can be solved and is harder than the map that opens it.

## For you to decide

### Needed from you

none

### Fix or let through

1. Part of the change was never looked at in the running game: the phone layout, the amber frame that a fire gives the temperature cell, a character wearing clothing, playing the changed maps by hand, and the page of Zbocze — grań at its final temperature. A player would be the first to see a flaw there.
   - Check it in this request: your time or one more round with its review, about half an hour; undoing it costs nothing.
   - Make a task of it: a later session; nothing to undo.
   - Let it through: costs nothing now; a flaw shows up in play and is then fixed by a new request.
   - I recommend letting it through, since tests hold these states and the measurement played every map. Its weak point: tests do not see the look of a screen.
   - Do it in this request, make a task of it, or let it through?
   1. Open the game on a phone and start an expedition on Las: the temperature cell should read „bez ognia 76 min” and fit the screen.
   2. Light a campfire and stand by it: the frame of that cell should turn amber.
   3. Wear any clothing and start again: the minutes without fire should be more than 76.
   4. Open the page of Zbocze — grań: it should give −26 °C and 19 minutes without fire.
2. The explanation of temperature now shows long numbers, such as 0,02604 °C a minute on Las, and up to six decimals with clothing; before it showed three or four. A player sees it whenever they open that explanation.
   - Round it in this request: one short round with its review; how many places to show is your choice; undoing it, one line.
   - Make a task of it: the same work later.
   - Let it through: costs nothing; the numbers stay exact and harder to read.
   - I recommend making a task of it, since this request is waited for. Its weak point: until then players read six decimals.
   - Do it in this request, make a task of it, or let it through?
3. The measurement of all maps is long: up to 35 minutes on GitHub, and 30 minutes for one partial run on the computer. Whoever changes a map waits that long.
   - Make a task „speed up the measurement of all maps”: the task starts by finding out whether it can run on several machines at once, which is not known; on GitHub it runs on one machine with four threads.
   - Let it through: costs nothing now; each full measurement stays about half an hour.
   - I recommend letting it through, since the measurement now runs off your computer. Its weak point: several requests waiting on it add up.
   - Make a task of it?
4. One batch of the tests of the game and the balance tools took 21 minutes on the computer, in two processes. Whoever runs that many tests locally waits that long.
   - Make a task „speed up the local run of the game's tests”: the task starts by finding the slowest files; the run is already parallel and was held at two processes to spare memory.
   - Let it through: costs nothing now; the run stays about 20 minutes, and the check on GitHub does not depend on it.
   - I recommend letting it through, since the limit on processes was yours. Its weak point: the time will grow with new maps.
   - Make a task of it?

### You accept by merging

Merging accepts the items below; say which one does not suit you.

5. **Zbocze — grań is at −26 °C, not the −22 °C of your list.** At −22 °C a character without „kaftan ze skóry” solved it as often as one with it (500 of 500), so the first map meant to ask for clothing did not ask for it. At −26 °C it is solved by 50 % without the coat and 100 % with it; the coat can be had before that map. The number is within the ridge's range, and the place explains it: a ridge at dawn under a clear sky. It was chosen by the day's coordinator on your behalf, and you have not confirmed it. Keeping −22 would have moved the need for clothing one map later.
6. **Other numbers that differ from your list or were changed with it:** Pustkowie is at −21 °C instead of −18, Pustkowie II and III at −22 instead of −20 and −22; fewer sticks on Las — głębiej and Zbocze — kuźnia pod granią; more wolves or earlier ones on Las — wyręb, wyręb II, wataha II and III; a longer required time on Pustkowie II (270 minutes) and III (360). Temperature was tried first; these are what was needed for each map to stay harder than the one before it.
7. **Entries of the project's decision log that you did not see in the task:** a new one on where a map's temperature comes from, with a pair of examples the author added; the numbers of Las and Las — głębiej; 0 °C for Skraj lasu; the meaning of the bluish frame; two entries no longer saying that snow lies on a map of 25 °C; an example now giving 53 minutes.
8. **Tests that guard a rule of the game were updated, none loosened:** those for splitting time into spans, for revealing tiles by exploring, for repeatable randomness and for the rules of the balance now expect the minutes the new cooling gives.

## Cost

About four and a half hours of work from start to request. Models: claude-opus-5-6 about 49 million tokens (author and reviewers), claude-sonnet-5-6 about 17 million (orchestration), most of them read from cache. Five reviews of the code, one of them failed on one wrong number, which was fixed. Table of stages: see the record.

## How to merge

Merge with a merge commit, not a squash, so that the link to the record keeps working.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — zmiana jest zrobiona, zmierzona i przejrzana; cztery punkty w *Napraw albo przepuść* czekają na Twoją odpowiedź, a scalenie przyjmuje też „Zbocze — grań” przy −26 °C zamiast −22 °C z przyjętej przez Ciebie listy.

## Co zobaczysz

- Ciało stygnie teraz tylko na mapie zimniejszej niż 20 °C, a im zimniej, tym dużo szybciej: bez ognia i bez rzeczy spowalniających stygnięcie postać wytrzymuje około 250 minut przy 10 °C, 83 przy 0 °C, 41 przy −10 °C i 20 przy −25 °C.
- Każda mapa ma temperaturę swojego miejsca. Tam, gdzie scena pokazuje śnieg, mapa ma najwyżej 0 °C; na cieplejszej śnieg ani nie pada, ani nie leży. Martwa strefa zostaje przy 37 °C.
- Objaśnienie temperatury na ekranie wyprawy i czas bez ognia na stronie mapy liczą nową regułą. Niebieska ramka komórki temperatury znaczy, że mapa chłodzi ciało.
- Na ośmiu mapach zmieniła się też inna liczba, żeby każda dalej była do przejścia i trudniejsza od otwierającej: mniej patyków na dwóch, częstsze albo wcześniejsze wilki na czterech, dłuższy wymagany czas na dwóch.
- Ubranie, ciepły posiłek, wywar z mchu, „Otul”, ognisko i piec działają tymi samymi liczbami co dotąd.
- Program oceniony przed zmianą pokazuje stary wynik, dopóki nie zostanie oceniony ponownie, jak po każdej wcześniejszej zmianie balansu.

Zrzuty ekranu stoją w części angielskiej wyżej.

### Pod spodem

Jedna reguła w danych gry daje stygnięcie; gra, ekran wyprawy i strona mapy czytają tę samą. Wszystkie 42 mapy zmierzone na 500 ziarnach: każda jest do przejścia i trudniejsza od tej, która ją otwiera.

## Do Twojej decyzji

### Potrzebne od Ciebie

brak

### Napraw albo przepuść

1. Części zmiany nikt nie obejrzał w działającej grze: układu na telefonie, bursztynowej ramki od ognia, postaci w ubraniu, ręcznego przejścia zmienionych map i strony „Zbocze — grań” z ostateczną temperaturą. Błąd w tym miejscu pierwszy zobaczyłby gracz.
   - Sprawdzić w tym PR: Twój czas albo jedna runda z przeglądem, około pół godziny; cofnięcie nic nie kosztuje.
   - Założyć zadanie: późniejsza sesja; nie ma czego cofać.
   - Przepuścić: teraz nic nie kosztuje; błąd wyjdzie w grze i będzie naprawiany osobnym PR.
   - Polecam przepuścić, bo te stany trzymają testy, a pomiar przegrał każdą mapę. Słaby punkt: testy nie widzą wyglądu ekranu.
   - Zrobić w tym PR, założyć zadanie czy przepuścić?
   1. Otwórz grę na telefonie i zacznij wyprawę na „Las”: komórka temperatury powinna pokazywać „bez ognia 76 min” i mieścić się na ekranie.
   2. Rozpal ognisko i stań przy nim: ramka tej komórki powinna być bursztynowa.
   3. Załóż dowolne ubranie i zacznij od nowa: czas bez ognia powinien być dłuższy niż 76 minut.
   4. Otwórz stronę „Zbocze — grań”: powinna podawać −26 °C i 19 minut bez ognia.
2. Objaśnienie temperatury pokazuje teraz długie liczby, na przykład 0,02604 °C na minutę na „Las”, a w ubraniu do sześciu miejsc po przecinku; wcześniej trzy–cztery. Gracz widzi je przy każdym otwarciu objaśnienia.
   - Zaokrąglić w tym PR: jedna krótka runda z przeglądem; liczbę miejsc wybierasz Ty; cofnięcie to jedna linia.
   - Założyć zadanie: ta sama praca później.
   - Przepuścić: nic nie kosztuje; liczby zostają dokładne i mniej czytelne.
   - Polecam założyć zadanie, bo na ten PR czekają inne prace. Słaby punkt: do tego czasu gracze czytają sześć miejsc.
   - Zrobić w tym PR, założyć zadanie czy przepuścić?
3. Pomiar wszystkich map jest długi: do 35 minut na GitHubie i 30 minut za jeden częściowy przebieg na komputerze. Tyle czeka każdy, kto zmienia mapę.
   - Założyć zadanie „przyspieszyć pomiar wszystkich map”: zaczyna się od ustalenia, czy da się go puścić na kilku maszynach naraz, czego nie wiadomo; dziś biegnie na jednej, na czterech wątkach.
   - Przepuścić: teraz nic nie kosztuje; pełny pomiar trwa dalej około pół godziny.
   - Polecam przepuścić, bo pomiar biegnie już poza Twoim komputerem. Słaby punkt: kilka PR czekających na niego się sumuje.
   - Założyć zadanie?
4. Jedna paczka testów gry i przyrządu balansu trwała na komputerze 21 minut, w dwóch procesach. Tyle czeka, kto puszcza tyle testów lokalnie.
   - Założyć zadanie „przyspieszyć lokalny przebieg testów gry”: zaczyna się od znalezienia najwolniejszych plików; przebieg jest równoległy i był trzymany na dwóch procesach ze względu na pamięć.
   - Przepuścić: teraz nic nie kosztuje; przebieg trwa dalej około 20 minut, a sprawdzenie na GitHubie od niego nie zależy.
   - Polecam przepuścić, bo limit procesów był Twój. Słaby punkt: czas będzie rósł z nowymi mapami.
   - Założyć zadanie?

### Przyjmujesz scalając

Scalenie przyjmuje poniższe; napisz, które Ci nie pasuje.

5. **„Zbocze — grań” ma −26 °C, a nie −22 °C z Twojej listy.** Przy −22 °C postać bez kaftana ze skóry przechodziła ją tak samo często jak w kaftanie (500 na 500), więc pierwsza mapa, która miała pytać o ubranie, nie pytała o nie. Przy −26 °C bez kaftana przechodzi 50 %, w kaftanie 100 %; kaftan da się mieć przed tą mapą. Liczba mieści się w przedziale grani, a miejsce ją tłumaczy: grań o świcie przy czystym niebie. Wybrał ją doradca dnia w Twoim imieniu, bez Twojego potwierdzenia. Zostawienie −22 przesunęłoby potrzebę ubrania o jedną mapę.
6. **Pozostałe liczby inne niż na liście albo zmienione razem z nią:** „Pustkowie” ma −21 °C zamiast −18, „Pustkowie II” i „III” −22 zamiast −20 i −22; mniej patyków na „Las — głębiej” i „Zbocze — kuźnia pod granią”; więcej albo wcześniej wilków na „Las — wyręb”, „wyręb II”, „wataha II” i „III”; dłuższy wymagany czas na „Pustkowie II” (270 minut) i „III” (360). Najpierw próbowana była temperatura; to jest to, czego trzeba było, żeby każda mapa została trudniejsza od poprzedniej.
7. **Wpisy dziennika decyzji, których nie było w zadaniu:** nowy o tym, skąd bierze się temperatura mapy, z parą przykładów dopisaną przez autora; liczby map „Las” i „Las — głębiej”; 0 °C dla „Skraj lasu”; znaczenie niebieskiej ramki; dwa wpisy nie mówią już, że śnieg leży na mapie z 25 °C; przykład podaje 53 minuty.
8. **Testy pilnujące reguł gry zostały zaktualizowane, żaden nie został poluzowany:** te od dzielenia czasu na odcinki, odsłaniania kafelków eksploracją, powtarzalnej losowości i reguł balansu oczekują minut, jakie daje nowe stygnięcie.

## Koszt

Około czterech i pół godziny od startu do PR. Modele: claude-opus-5-6 około 49 milionów tokenów (autor i recenzenci), claude-sonnet-5-6 około 17 milionów (prowadzenie), w większości z cache. Pięć przeglądów kodu, jeden nie przeszedł przez jedną błędną liczbę, którą poprawiono.

## Jak scalić

Zwykłym commitem scalającym, bez squasha, żeby odnośnik do zapisu przebiegu działał.

</details>

## Technical changes

- The cooling rule, its bound of 20 °C and two numbers in the game's data, `mapCooling` as the one function the game, the body row and the map page read; each map's temperature in its data row (`8d92a196e`, `571cf5559`).
- The tuned numbers of eight maps and their goal and solving texts (`8d92a196e`); test maps and `balance/overlays/example.json` kept cooling.
- Tests moved onto the new rule (`8d92a196e`, `80156930d`), among them a test that snow falls and lies only at 0 °C or less.
- Foundation and styleguide (`ae8defde9`, `8e63e2057`, `da4175483`, `f289e2c7b`).
- The fix of the review's Minor findings (`db5808ee2`): two comments, three wrappings, one constant's name.
- Merges of the target branch: `a10fc217f` (the cook's dishes; conflicts in the decision log and the body row resolved), `6181eb81d` (renumbered decision, new pin), `93798ceb0` (import cycles of the simulation).

## Checks

- The final gate is the CI run on the last head of this request; its result is added here when it ends.
- Full gate on the computer: not run, by your rule.
- Measurement of all maps on `571cf5559` (GitHub run 52564010896, 1823 s): every map can be solved and is harder than its opener; 42 maps with usable rules. The later commits change only a decision's text and merge the refactor of import cycles, before and after which two full measurements were identical.
- Narrow measurement of the ridge with and without the coat on `571cf5559` (run 52564015965, 215 s).
- Reviews: whole change PASS at `6181eb81d` (1223 tests of the touched files pass, 9 of 9 mutants of the cooling code killed); fix PASS at `db5808ee2`; return step FAIL at `da4175483`, its fix with the −26 °C change PASS at `f289e2c7b`; merge of `090605bd1`: PASS at `93798ceb0` (typecheck, build and the tests of both sides pass).
- Walk in the browser: Windows 11, Chromium without a window; map pages, bluish frame, explanation, brew and cap seen; not checked: see item 1.
- Screenshots: in the repository for screenshots, linked above.
- Long runs: full measurement on GitHub 35 min (on `6181eb81d`) and 30 min (on `571cf5559`), partial local measurements 30 min and 22 min, a batch of 8882 tests 21 min in two processes. Gate runs beside them were not counted.
- Form check of this description and check of private paths: run before publishing; their runs on the record are added with the record's link.
- Directories of earlier tasks left standing: `pomiar-map-na-githubie` (`task/pomiar-map-na-githubie`, commits not on origin then), `potrawy-kucharza` (`task/potrawy-kucharza`, uncommitted changes then), `testy-karty-i-python` (`task/testy-karty-i-python`, uncommitted changes), `base` (detached base copy), `testy-po-przegladzie` (`task/testy-po-przegladzie`, uncommitted changes).

## Foundation entries

- D-58 (`row 3`): only a map below 20 °C cools the body.
- D-387 (`row 2`): the colder the map, the faster the body cools, fitted to a table of how long one lasts without fire.
- D-1029 (`row 1`, `the cycle's` for its pair of examples): a map's temperature comes from the place, its hour and its weather, not from the difficulty the map needs.
  - complies: a new map deep in the forest given nearly the temperature of the maps beside it, a little lower since it stands in a blizzard at night, and made harder by its wolves
  - violates: a forest map given the temperature of the ridge so that it measures harder than the map that opens it; two maps of one region, one hour and one weather far apart in temperature
- Styleguide, snow rule (`row 4`): snow falls and lies only on maps of 0 °C or less.
- D-388 (`the cycle's`): Las is at −1 °C and Las — głębiej at −6 °C, with sticks on fewer tiles.
- D-398 (`the cycle's`): Skraj lasu is at 0 °C.
- D-509 (`the cycle's`): the bluish frame says that the map cools the body.
- D-314, D-372 (`the cycle's`): they no longer say that snow lies on a map of 25 °C.
- D-333 (`the cycle's`): its example gives 53 minutes.
- Changed invariant tests: those of `minute-span-split`, `exploring-reveal`, `simulation-randomness` and `first-map-balance` expect the new minutes; none loosened. The `decision:` lines of D-58 and D-387 in the tests quote the new sentences.

## Minor findings

- The explanation of temperature shows as many decimals as the rule gives: „the explanation of temperature shows as many decimals as the rule gives … The number is true and D-450 asks for the numbers of the game's data, so no entry is broken; it reads worse than before” (`src/browser/view/body-row.ts:447`).
- A measured share in a decision has no date, so a reader cannot tell how old it is: „The same paragraph gives no date and no moment of the game” (`foundations/decisions.md`, D-388, *Rationale*).

## Findings outside the task's scope

- A comment on the cap of insulation leaves out the brew, which the same cap holds: „the comment above `insulationCap`: names clothing, armour and a warm meal and leaves out the brew” (`src/browser/sim/data/balance.ts`; came from the target branch).

## Measurement of the maps

„Zbocze — grań III” is solved in 85.4 % of map runs before the change and 93.4 % after; no threshold is set, and the margin is yours to judge.

### Maps where another number than the temperature changed

Best share of solved map runs over 500 seeds; in brackets the share with the opener's character and the opener's best.

| Map | What changed | Before the task | With your table's temperatures | After |
|---|---|---|---|---|
| Las — głębiej | sticks on 0.6 of tiles, not 0.7 | 92.8 (92.8 / 94) | 95.6 (95.6 / 93.6), not harder | 92.2 (92.2 / 93.6) |
| Las — wyręb | wolf 0.018 a minute, not 0.014 | 83 (51 / 68.2) | 96.6 (78.8 / 73.6), not harder | 90 (55.4 / 66.4) |
| Las — wyręb II | wolf 0.018 | 80.8 (80.8 / 83) | 93.4 (93.4 / 96.6) | 87 (87 / 90) |
| Las — wataha II | wolf 0.024 after 60 min, not 0.017 after 80 | 100 (42 / 46.6) | 100 (83.4 / 61.4), not harder | 100 (58.8 / 61.4) |
| Las — wataha III | wolf 0.04 after 35 min, not 0.025 after 55 | 93 (93 / 100) | 100 (100 / 100), not harder | 90.8 (90.8 / 100) |
| Pustkowie II | −22 °C; required time 270, not 210 | 96.2 (96.2 / 100) | 100 (100 / 100), not harder | 99.6 (99.6 / 100) |
| Pustkowie III | −22 °C; required time 360, not 225 | 91.8 (91.8 / 96.2) | 100 (100 / 100), not harder | 99.4 (99.4 / 99.6) |
| Zbocze — kuźnia pod granią | sticks on 0.3 of tiles, not 0.5 | 57 (31.8 / 31) | 65.4 (43.6 / 32), not harder | 50 (29.2 / 32) |

Temperature alone, against your table: Pustkowie −18 → −21 °C (before 100 (86.4 / 94), table 100 (100 / 93.6), after 100 (90.2 / 93.6)); Zbocze — grań −22 → −26 °C (table 100 (47.4 / 81.6) and 100 % without the coat; after 100 (31.8 / 81.6) and 50 % without the coat).

### Temperatures and minutes without fire

| Map | °C | Minutes without fire |
|---|---|---|
| Skraj lasu | 0 | 83 |
| Las | -1 | 76 |
| Las — głębiej | -6 | 53 |
| Las — wataha | -6 | 53 |
| Las — głębiej II | -7 | 50 |
| Las — głębiej III | -8 | 46 |
| Las — głębiej IV | -9 | 44 |
| Las — wyręb | -7 | 50 |
| Las — wyręb II | -9 | 44 |
| Pustkowie | -21 | 23 |
| Pustkowie — legowisko | -13 | 35 |
| Pustkowie — legowisko II | -15 | 31 |
| Pustkowie II | -22 | 22 |
| Pustkowie III | -22 | 22 |
| Zbocze | -10 | 41 |
| Zbocze — grań | -26 | 19 |
| Zbocze — grań II | -28 | 17 |
| Zbocze — grań III | -31 | 16 |
| Zbocze II | -11 | 39 |
| Zbocze III | -13 | 35 |
| Las — polana | -5 | 57 |
| Las — polana II | -6 | 53 |
| Zbocze — rumowisko | -10 | 41 |
| Zbocze — rumowisko II | -11 | 39 |
| Zbocze — przełęcz | -16 | 30 |
| Zbocze — przełęcz II | -19 | 26 |
| Las — wilczy trop | -6 | 53 |
| Las — wilczy trop II | -6 | 53 |
| Zbocze — żleb | -11 | 39 |
| Zbocze — żleb II | -12 | 37 |
| Zbocze — stary piec | -10 | 41 |
| Zbocze — długi stok | -13 | 35 |
| Zbocze — kuźnia pod granią | -14 | 33 |
| Las — matecznik | -6 | 53 |
| Las — jar | -7 | 50 |
| Martwa strefa | 37 | none |
| Martwa strefa II | 37 | none |
| Martwa strefa III | 37 | none |
| Las — jar II | -7 | 50 |
| Las — jar III | -8 | 46 |
| Las — wataha II | -6 | 53 |
| Las — wataha III | -9 | 44 |

### Both tables of the measurement of all maps

| Map | Program | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Skraj lasu | P4 | 97 % | 712 | cold 15 | 0 |
| Las | P6 | 93.6 % | 480 | cold 32 | 0 |
| Las — głębiej | P28 | 92.2 % | 649 | combat 14, cold 25 | 0 |
| Las — wataha | P28 | 61.4 % | 981 | combat 180, cold 13 | 0 |
| Las — głębiej II | P28 | 89.4 % | 769 | combat 25, cold 28 | 0 |
| Las — głębiej III | P28 | 80.2 % | 836 | combat 73, cold 26 | 0 |
| Las — głębiej IV | P28 | 66.4 % | 904 | cold 17, combat 151 | 0 |
| Las — wyręb | P36 | 90 % | 780 | combat 50 | 0 |
| Las — wyręb II | P43 | 87 % | 840 | cold 49, combat 15, hunger 1 | 0 |
| Pustkowie | P33 | 100 % | 226 | none | 0 |
| Pustkowie — legowisko | P35 | 99.6 % | 240 | combat 1, cold 1 | 0 |
| Pustkowie — legowisko II | P35 | 94.8 % | 250 | combat 24, cold 2 | 0 |
| Pustkowie II | P33 | 99.6 % | 309 | hunger 2 | 0 |
| Pustkowie III | P33 | 99.4 % | 399 | hunger 3 | 0 |
| Zbocze | P37 | 81.6 % | 913 | cold 13, combat 1, hunger 2 | 76 |
| Zbocze — grań | P39 | 100 % | 540 | none | 0 |
| Zbocze — grań II | P39 | 99 % | 598 | cold 3, combat 2 | 0 |
| Zbocze — grań III | P39 | 93.4 % | 663 | hunger 19, cold 12, combat 2 | 0 |
| Zbocze II | P37 | 99.6 % | 540 | combat 2 | 0 |
| Zbocze III | P37 | 96 % | 570 | combat 6, hunger 14 | 0 |
| Las — polana | P49 | 52.4 % | 1486 | cold 157, combat 79, hunger 2 | 0 |
| Las — polana II | P53 | 52.6 % | 1567 | cold 164, combat 73 | 0 |
| Zbocze — rumowisko | P50 | 32.2 % | 1418 | cold 200, combat 139 | 0 |
| Zbocze — rumowisko II | P54 | 21 % | 1437 | combat 151, cold 244 | 0 |
| Zbocze — przełęcz | P51 | 26.4 % | 1216 | combat 113, cold 255 | 0 |
| Zbocze — przełęcz II | P51 | 31 % | 1178 | combat 102, cold 243 | 0 |
| Las — wilczy trop | P52 | 30.4 % | 348 | cold 94, combat 254 | 0 |
| Las — wilczy trop II | P55 | 24.2 % | 394 | cold 94, combat 285 | 0 |
| Zbocze — żleb | P56 | 45.2 % | 668 | combat 94, cold 175, hunger 5 | 0 |
| Zbocze — żleb II | P57 | 41 % | 751 | combat 97, cold 189, hunger 9 | 0 |
| Zbocze — stary piec | P58 | 32 % | 618 | hunger 70, cold 138, combat 132 | 0 |
| Zbocze — długi stok | P59 | 31 % | 2428 | hunger 53, combat 42, cold 185 | 65 |
| Zbocze — kuźnia pod granią | P61 | 50 % | 407 | cold 136, combat 73, hunger 41 | 0 |
| Las — matecznik | P42 | 79.4 % | 600 | combat 51, hunger 52 | 0 |
| Las — jar | P37 | 100 % | 540 | none | 0 |
| Martwa strefa | P62 | 84.6 % | 540 | combat 63, hunger 14 | 0 |
| Martwa strefa II | P63 | 70.2 % | 573 | combat 116, hunger 33 | 0 |
| Martwa strefa III | P63 | 52.8 % | 670 | combat 212, hunger 20 | 4 |
| Las — jar II | P37 | 99.6 % | 570 | combat 1, cold 1 | 0 |
| Las — jar III | P37 | 94 % | 600 | combat 24, cold 6 | 0 |
| Las — wataha II | P34 | 100 % | 726 | none | 0 |
| Las — wataha III | P37 | 90.8 % | 648 | combat 27, cold 19 | 0 |

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Skraj lasu | 97 % | yes | — | — | — | — |
| Las | 93.6 % | yes | Skraj lasu | 97 % | 66.4 % | yes |
| Las — głębiej | 92.2 % | yes | Las | 93.6 % | 92.2 % | yes |
| Las — wataha | 61.4 % | yes | Las — głębiej | 92.2 % | 61.4 % | yes |
| Las — głębiej II | 89.4 % | yes | Las — głębiej | 92.2 % | 89.4 % | yes |
| Las — głębiej III | 80.2 % | yes | Las — głębiej II | 89.4 % | 80.2 % | yes |
| Las — głębiej IV | 66.4 % | yes | Las — głębiej III | 80.2 % | 66.4 % | yes |
| Las — wyręb | 90 % | yes | Las — głębiej IV | 66.4 % | 55.4 % | yes |
| Las — wyręb II | 87 % | yes | Las — wyręb | 90 % | 87 % | yes |
| Pustkowie | 100 % | yes | Las | 93.6 % | 90.2 % | yes |
| Pustkowie — legowisko | 99.6 % | yes | Pustkowie | 100 % | 99.6 % | yes |
| Pustkowie — legowisko II | 94.8 % | yes | Pustkowie — legowisko | 99.6 % | 94.8 % | yes |
| Pustkowie II | 99.6 % | yes | Pustkowie | 100 % | 99.6 % | yes |
| Pustkowie III | 99.4 % | yes | Pustkowie II | 99.6 % | 99.4 % | yes |
| Zbocze | 81.6 % | yes | Las — głębiej | 92.2 % | 82.2 % | yes |
| Zbocze — grań | 100 % | yes | Zbocze | 81.6 % | 31.8 % | yes |
| Zbocze — grań II | 99 % | yes | Zbocze — grań | 100 % | 99 % | yes |
| Zbocze — grań III | 93.4 % | yes | Zbocze — grań II | 99 % | 93.4 % | yes |
| Zbocze II | 99.6 % | yes | Zbocze | 81.6 % | 75.6 % | yes |
| Zbocze III | 96 % | yes | Zbocze II | 99.6 % | 96 % | yes |
| Las — polana | 52.4 % | yes | Zbocze | 28.2 % | 17 % | yes |
| Las — polana II | 52.6 % | yes | Las — polana | 52.4 % | 38.4 % | yes |
| Zbocze — rumowisko | 32.2 % | yes | Zbocze | 28.2 % | 2.2 % | yes |
| Zbocze — rumowisko II | 21 % | yes | Zbocze — rumowisko | 32.2 % | 17.4 % | yes |
| Zbocze — przełęcz | 26.4 % | yes | Zbocze | 28.2 % | 0 % | yes |
| Zbocze — przełęcz II | 31 % | yes | Zbocze — przełęcz | 26.4 % | 22.2 % | yes |
| Las — wilczy trop | 30.4 % | yes | Zbocze | 28.2 % | 23 % | yes |
| Las — wilczy trop II | 24.2 % | yes | Las — wilczy trop | 30.4 % | 18.2 % | yes |
| Zbocze — żleb | 45.2 % | yes | Zbocze | 28.2 % | 0 % | yes |
| Zbocze — żleb II | 41 % | yes | Zbocze — żleb | 45.2 % | 41 % | yes |
| Zbocze — stary piec | 32 % | yes | Zbocze — żleb | 45.2 % | 32 % | yes |
| Zbocze — długi stok | 31 % | yes | Zbocze — stary piec | 32 % | 31 % | yes |
| Zbocze — kuźnia pod granią | 50 % | yes | Zbocze — stary piec | 32 % | 29.2 % | yes |
| Las — matecznik | 79.4 % | yes | Las — wataha | 61.4 % | 0 % | yes |
| Las — jar | 100 % | yes | Las — wataha | 61.4 % | 56 % | yes |
| Martwa strefa | 84.6 % | yes | Las — jar | 100 % | 84.6 % | yes |
| Martwa strefa II | 70.2 % | yes | Martwa strefa | 84.6 % | 69.4 % | yes |
| Martwa strefa III | 52.8 % | yes | Martwa strefa II | 70.2 % | 36.2 % | yes |
| Las — jar II | 99.6 % | yes | Las — jar | 100 % | 99.6 % | yes |
| Las — jar III | 94 % | yes | Las — jar II | 99.6 % | 94 % | yes |
| Las — wataha II | 100 % | yes | Las — wataha | 61.4 % | 58.8 % | yes |
| Las — wataha III | 90.8 % | yes | Las — wataha II | 100 % | 90.8 % | yes |

## Course of the cycle

- **Task and sources:** temperatures of the maps that fit their places and a new rule of freezing; an independent task, accepted on 2026-12-29.
- **Process pin:** `bc3ad67e` at start, `9614d4fd` after the merge of the target branch, which moved it.
- **Spec:** none; the task and its settlements left no open design choice.
- **Route:** one author without a plan: one rule, one table of data and their records.
- **Plan:** none.
- **Choices:** two autonomous or relayed answers, in the record's questions table.
- **Blocking findings left:** none.
- **Record:** added after the request opens.

**State: ready** — CI is green; no question blocks the merge, and five items under "Fix or let through" wait for your answer.

## What you will see

Each of seven skill trees gets one new branch that gives no number but opens something new to do. Each costs 3 points at level 4.

- **Take apart the campfire.** The character takes a campfire apart and gets 3 sticks back.
- **Warm meal.** Eating at a fire makes the body cool half as fast for 60 minutes.
- **Kick to the paw.** A kick that makes the animal's blows one third weaker, once a fight.
- **Alertness.** A new program condition: "an attack is possible in less than N minutes".
- **Great renewal.** One long spell that mends the weapon and the shield at once, up to half of their wear.
- **Throw a weapon.** The character throws a crafted weapon for three times its damage and loses it.
- **Summon food.** Food from a known tile nearby flies into the backpack for nature energy.

![Choosing a food for Summon on a phone](https://github.com/mariusznazar/screenshots/blob/0b0623d50841e915ca2be68323ad58b938ad1f42/loop2/galezie-nie-liczbowe/executor-16-pick-summon-phone.png?raw=true)
![The temperature explanation with a warm meal](https://github.com/mariusznazar/screenshots/blob/77d363e39e37ae9d537d30277fba174936abf5c5/loop2/galezie-nie-liczbowe/meal-explanation-desktop.png?raw=true)
![The character walking to the campfire to take it apart](https://github.com/mariusznazar/screenshots/blob/5b587bad3e26e6ab719a0017be4ebd7ff8632e00/loop2/galezie-nie-liczbowe/rozbierz-walk-computer.png?raw=true)

**The balance measurement does not see any of the new branches**, because no reference program buys or names one. Its result is byte-identical to the one before this change. Please judge these in play:

- **Kick to the paw:** the bear, with a shield and Parry.
- **Warm meal:** by calculation the Wasteland needs 196 minutes without freezing. With ten carried sticks and no clothing the character lasts at most about 189 minutes, with the meal 237, with the meal and taking apart the campfire 259; in a leather tunic without these branches 216. In a fibre tunic with both branches and one carried dried berry, 204 minutes without looking for food. Play the Wasteland with the meal, then with both branches and the tunic, and judge whether it is still a wall. With the meal alone, at a fire and without clothing, a good program can pass all five Wasteland maps; today fire alone passes none. If it is too easy, change the 60 minutes of the meal first, not the number of sticks.
- **Great renewal**, which you chose with "maybe": is a program with it written differently, or only better? The rule "Always → Great renewal" at the top starts by itself, usually right after a fight, and then almost nothing interrupts it. The decision is mostly where the character waits 40 minutes without freezing. A shield of 20 blows broke in the fourth bear fight until now; mended after every fight it almost never breaks. Play a few trips with a shield on the deeper forest or the den. If the shield lasts too long, first consider that every mending takes a quarter of its durability for good, from the shield only. Only if the whole spell is not worth a place in a program, change the branch.
- **Throw:** two spears always bring down the bear for 24 health, two hammerstones of a beginning craftsman in 6 fights of 10, and a level 4 craftsman's always. A beginner needs three stone knives, sometimes four (36 or 48 health). A craftsman with Sharp edge usually needs two knives (9 fights of 10, for 24 health), not the three of the example you read; at level 4 without that branch two are enough in one fight of four. Judge whether a full chest of weapons wins fights by itself.
- **Summon:** a berry costs 35 nature energy. Play all five Wasteland maps with Cheaper wrap and, separately, with Warm meal at a fire. The mage can sit almost the whole trip in one place; without this branch it can with four carried berries. Judge whether it is too cheap (the mage does not move) and not too dear (nobody uses it).

### Underneath

Five new actions, one condition and one saved field. The saved game moves to version 32; older saves are carried over and get the new actions of the trees they already know.

## For you to decide

### Needed from you

none

### Fix or let through

1. Nobody watched Great renewal being carried out in a running game, only in automated tests. If its picture or its progress on screen is wrong, you see it the first time a craftsman or mage casts it. Running it now costs one browser session, and a review only if something is found; a task costs a later session; letting it through costs nothing today. Undoing any of these costs nothing. I recommend letting it through, since tests hold its effect and you will play it anyway to judge it. The weak point: a wrong picture reaches players first. Check it now, make a task of it, or let it through? The check by hand:
   1. Start the game on your computer and open a map run with a character who bought Great renewal.
   2. Wear a weapon and a shield down past half of their durability.
   3. Put the spell at the top of the program and let it run for 40 game minutes.
   4. You should see the character casting, then both items at half of their wear.
2. The review of the whole change read 18 decisions of the game in full and the others it was handed only through their one-line summaries and the changes made to them. A contradiction with one of those could be missed. Having a fresh reviewer read them now costs one review session; a task costs a later one; letting it through costs nothing today; undoing any of these costs nothing. I recommend letting it through, since two later reviews of the merges and the automated tests passed. The weak point: a contradiction in a rarely read decision shows up only when someone builds on it. Read them now, make a task of it, or let it through?
3. The warm meal's sentence now shows only where the meal really slows the cooling. The day adviser decided this for you and you have not confirmed it. With clothing already at its limit the meal does nothing and the screen says nothing about it. Keeping it costs nothing; the other way, showing the sentence whenever a meal lasts, is a small change with a review, and undoing either later costs the same. I recommend keeping it, since the screen should not promise what does not happen. The weak point: a player may wonder why a meal shows no sentence. Keep it, or show the sentence always?
4. The thrown weapon now flies from the hand to the animal, and the kick to the paw leaves its own sign on the fore paw until the fight ends. The author of the merge chose both; the sign's final colour was looked at only on the wolf. Keeping them costs nothing; removing either is a small change with a review and can be undone the same way. I recommend keeping them, since without the sign a kick that does no damage is invisible. The weak point: the sign was not seen on the other animals. Keep them, or change one?
5. When the character throws a weapon, the animal flinches before the weapon reaches it. Whoever watches a fight sees the order the wrong way round, though nothing in the fight's result changes. Fixing it now is a small change with a review, about half an hour; a task costs a later session; letting it through costs nothing; undoing any of these costs nothing. I recommend making a task of it, since it is only a picture and this request is large already. The weak point: the first players of the throw see it. Fix it now, make a task of it, or let it through? (Minor findings, 7)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

6. Three sticks of taking the campfire apart are set on the action itself, not with the campfire's other numbers; changing it later is one number.
7. The day adviser moved this change behind three parallel ones, against the order you gave; this request joins all of them.
8. The full balance measurement ran before the last refresh from the main branch. Since then 24 files of the game's rules changed, and none of them can change what a map measures, as the merge's author argued file by file and a reviewer checked, also on a sample of 104 identical comparisons. It was not run again.

## Cost

About 12 hours of agent work, of which 9 were waiting for tools. About 445 million tokens, 428 million of them read from cache: Sonnet 250, Haiku 130, Opus 64 million. One fix round each on three slices, one on the whole change and one on a red CI run. The table of stages is in the record. Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing here waits for them and you may remove them by hand.

## How to merge

Merge with a merge commit, so that the link to the record survives. An open task of the backlog shortens the measurement of map difficulty, the one long check of this cycle (33 minutes, not counted against other runs). The foundation has waited for a review through 143 merges since the last one; the task of that review already stands in the backlog, and the review is the skill `the-way-review-foundation`, started in a session in this repository. Nothing here waits for it.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — CI jest zielone; żadne pytanie nie blokuje scalenia, i pięć pozycji w „Naprawić czy przepuścić” czeka na Twoją odpowiedź.

### Co zobaczysz

Każde z siedmiu drzew umiejętności dostaje jedną nową gałąź, która nie daje liczby, tylko otwiera coś nowego. Każda kosztuje 3 punkty od poziomu 4.

- **„Rozbierz — ognisko”.** Postać rozbiera ognisko i odzyskuje 3 patyki.
- **„Ciepły posiłek”.** Jedzenie przy ogniu sprawia, że przez 60 minut ciało stygnie o połowę wolniej.
- **„Kopnij w łapę”.** Kopniak, po którym ciosy stworzenia są o jedną trzecią słabsze, raz na walkę.
- **„Czujność”.** Nowy warunek programu: „Napaść możliwa za mniej niż {n} min”.
- **„Wielka odnowa”.** Jeden długi czar naprawia naraz broń i tarczę, najwyżej do połowy zużycia.
- **„Rzuć”.** Postać rzuca zrobioną bronią, rani trzy razy mocniej i ją traci.
- **„Przywołaj”.** Jedzenie ze znanego kafelka w pobliżu przylatuje do plecaka za energię natury.

**Pomiar balansu nie widzi żadnej z nowych gałęzi**, bo żaden program wzorcowy ich nie kupuje ani nie nazywa. Jego wynik jest co do bajtu taki sam jak przed tą zmianą. Proszę o ocenę w grze:

- **„Kopnij w łapę”:** niedźwiedź, z tarczą i „Parowaniem”.
- „Pomiar balansu nie widzi „Ciepłego posiłku”, bo żaden program wzorcowy go nie kupuje. Z rachunku: Pustkowie wymaga 196 minut bez marznięcia. Z dziesięcioma wniesionymi patykami i bez ubrania postać wytrzyma najwyżej około 189 minut, z posiłkiem 237, z posiłkiem i „Rozbierz” 259; w kaftanie ze skóry bez tych gałęzi 216. W kaftanie z włókna, z obiema gałęziami i jedną wniesioną suszoną jagodą, postać wytrzyma 204 minuty bez szukania jedzenia. Zagraj Pustkowie z posiłkiem, a potem z obiema gałęziami i w kaftanie, i oceń, czy dalej jest ścianą. Z samym „Ciepłym posiłkiem”, przy ogniu i bez ubrania, dobry program może przejść wszystkie pięć map Pustkowia, a dziś samym ogniem, bez gałęzi i bez „Otul”, nie przechodzi żadnej. Gdy będzie za łatwo, pierwszy do zmiany jest czas działania posiłku (60 minut), nie liczba patyków.”
- „Wybrałeś „Wielką odnowę” z „chyba”. Najważniejsze pytanie: czy program z nią pisze się inaczej, czy tylko lepiej? Reguła „Zawsze → Wielka odnowa” na górze rusza sama, zwykle zaraz po walce, i wtedy prawie nic jej nie przerywa. Decyzją jest głównie to, gdzie postać przeczeka 40 minut, żeby nie zmarznąć. Naprawę tylko do połowy wybrałeś „na razie”. Tarcza na 20 ciosów pękała dotąd w czwartej walce z niedźwiedziem, a naprawiana po każdej walce prawie nigdy nie pęka. Zagraj kilka wypraw z tarczą na Las — głębiej albo legowisko i oceń, czy tak ma być, czy rzemieślnik traci przez to pracę. Gdy tarcza jest za trwała, pierwsza do rozważenia jest zmiana, w której każda naprawa zabiera jej na stałe ćwierć wytrzymałości, a broni nic. Dopiero gdy cały czar nie jest wart miejsca w programie, zmienia się gałąź.”
- „Dwie włócznie kładą niedźwiedzia zawsze za 24 zdrowia, dwa tłuki początkującego rzemieślnika w 6 walkach na 10, a rzemieślnika z poziomem 4 zawsze. Kamiennych noży początkującego trzeba trzech, czasem czterech (36 albo 48 zdrowia). Rzemieślnikowi z „Ostrą krawędzią” wystarczą zwykle dwa noże (9 walk na 10, za 24 zdrowia), a nie trzy z przykładu, który czytałeś; na poziomie 4 bez tej gałęzi dwa wystarczą w co czwartej walce. Oceń, czy pełna skrzynka broni nie wygrywa walk sama.”
- „Jagoda kosztuje 35 energii natury. Zagraj wszystkie pięć map Pustkowia z „Tańszą otuliną” i osobno z „Ciepłym posiłkiem” przy ogniu. Mag może tam przesiedzieć prawie całą wyprawę w jednym miejscu; bez tej gałęzi umie to z czterema wniesionymi jagodami. Oceń, czy to nie za tanio (mag się nie rusza) i nie za drogo (nikt tego nie używa).”

Pod spodem: pięć nowych czynności, jeden warunek i jedno nowe pole zapisu. Zapis gry przechodzi na wersję 32; starsze zapisy są przenoszone i dostają nowe czynności drzew, które już znają.

### Do Twojej decyzji

#### Potrzebne od Ciebie

brak

#### Naprawić czy przepuścić

1. Nikt nie widział „Wielkiej odnowy” wykonywanej w uruchomionej grze, tylko w testach automatycznych. Jeśli jej obraz albo postęp na ekranie jest zły, zobaczysz to przy pierwszym rzuceniu czaru. Sprawdzenie teraz to jedna sesja przeglądarki (i przegląd, tylko gdy coś wyjdzie); zadanie to późniejsza sesja; przepuszczenie dziś nic nie kosztuje. Cofnięcie każdej z tych dróg nic nie kosztuje. Polecam przepuścić, bo testy pilnują skutku, a i tak będziesz ją ogrywać. Słaby punkt: zły obraz trafi najpierw do graczy. Sprawdzić teraz, zrobić z tego zadanie czy przepuścić? Sprawdzenie ręczne:
   1. Uruchom grę na swoim komputerze i otwórz wyprawę postacią z kupioną „Wielką odnową”.
   2. Zużyj broń i tarczę ponad połowę wytrzymałości.
   3. Ustaw czar na górze programu i pozwól mu działać 40 minut gry.
   4. Powinieneś zobaczyć czarowanie, a potem obie rzeczy zużyte do połowy.
2. Przegląd całej zmiany przeczytał w całości 18 decyzji gry, a pozostałe wybrane tylko ze streszczeń i zmian. Sprzeczność z którąś z nich mogła umknąć. Doczytanie przez świeżego recenzenta to jedna sesja przeglądu; zadanie to późniejsza; przepuszczenie nic dziś nie kosztuje; cofnięcie nic. Polecam przepuścić, bo dwa późniejsze przeglądy scaleń i testy przeszły. Słaby punkt: sprzeczność w rzadko czytanej decyzji wyjdzie dopiero, gdy ktoś na niej coś zbuduje. Doczytać teraz, zrobić zadanie czy przepuścić?
3. Zdanie o ciepłym posiłku pokazuje się teraz tylko tam, gdzie posiłek naprawdę spowalnia stygnięcie. Rozstrzygnął to doradca dnia za Ciebie i nie potwierdziłeś. Przy ubraniu na granicy ochrony posiłek nic nie daje i ekran o nim milczy. Zostawienie nic nie kosztuje; odwrotny wariant (zdanie zawsze, gdy posiłek trwa) to mała zmiana z przeglądem, i tak samo wraca się później. Polecam zostawić, bo ekran nie powinien obiecywać czegoś, co nie działa. Słaby punkt: gracz może się dziwić, czemu po posiłku nie ma zdania. Zostawić czy pokazywać zawsze?
4. Rzucona broń leci teraz od ręki do zwierzęcia, a „Kopnij w łapę” zostawia na przedniej łapie swój znak do końca walki. Oba wybrał autor scalenia; końcowy kolor znaku obejrzano tylko na wilku. Zostawienie nic nie kosztuje; usunięcie któregoś to mała zmiana z przeglądem, tak samo odwracalna. Polecam zostawić, bo bez znaku kopniaka bez obrażeń nie widać. Słaby punkt: znaku nie widziano na innych zwierzętach. Zostawić czy zmienić?
5. Przy rzucie bronią zwierzę wzdryga się, zanim broń do niego doleci. Kto ogląda walkę, widzi odwróconą kolejność, choć wynik walki się nie zmienia. Poprawka teraz to mała zmiana z przeglądem, około pół godziny; zadanie to późniejsza sesja; przepuszczenie nic nie kosztuje; cofnięcie każdej z dróg nic. Polecam zrobić z tego zadanie, bo to tylko obraz, a ta prośba i tak jest duża. Słaby punkt: zobaczą to pierwsi gracze z rzutem. Poprawić teraz, zrobić zadanie czy przepuścić?

#### Scalając, przyjmujesz

Scalenie przyjmuje te pozycje; jeśli któraś Ci nie pasuje, powiedz która.

6. Liczba 3 patyków z rozebranego ogniska stoi przy samej czynności, a nie przy innych liczbach ogniska; zmiana to jedna liczba.
7. Kolejność scalania: doradca dnia przesunął tę zmianę za trzy równoległe, wbrew kolejności z Twojego polecenia; ta prośba dołącza wszystkie.
8. Pełny pomiar map szedł przed ostatnim dołączeniem głównej gałęzi. Od tamtej pory zmieniły się 24 pliki reguł gry i żaden nie może zmienić wyniku mapy, co autor scalenia uzasadnił plik po pliku, a recenzent sprawdził, także próbą 104 identycznych porównań. Nie powtarzałem go.

### Koszt

Około 12 godzin pracy agentów, w tym 9 czekania na narzędzia. Około 445 mln tokenów, z czego 428 mln z pamięci podręcznej: Sonnet 250, Haiku 130, Opus 64 mln. Katalogi wcześniejszych zadań nadal stoją, bo skrypt nie mógł stwierdzić, że są już niepotrzebne; nic tu na nie nie czeka, możesz je usunąć ręcznie.

### Jak scalić

Zwykłym merge commitem, żeby link do zapisu cyklu nie zniknął. Jedyne długie sprawdzenie to pomiar map (33 minuty); skraca go otwarte zadanie z listy. Fundament czeka na przegląd od 143 scaleń; zadanie tego przeglądu już stoi na liście, a przegląd to skill `the-way-review-foundation` uruchomiony w sesji w tym repozytorium. Nic w tej prośbie na niego nie czeka.

</details>

## Technical changes

- Foundation entries D-770 to D-775 and environment facts for the new icons (`foundations/`).
- Seven branches without a number in `src/browser/sim/data/branches-without-number.ts`; the actions they open in `src/browser/sim/branch-actions.ts`; the quiet before an attack in `src/browser/sim/attack-cooldown.ts`.
- Saved game version 32, warm-meal minutes on a map run, carried-over saves (`src/browser/sim/saved-game.ts`, `completed-understanding.ts`).
- View: picks, rule sentences, paragraphs of a fight, the temperature explanation, scene movements and pictures, five icons.
- Tests of the closed lists and new behaviour.
- Two merges of `main` (enchanting, shorter checks, then the program hints and the fight blow by blow), with the behaviours where they meet: throwing an enchanted weapon, Great renewal on an enchanted piece, the order of subtraction from a blow.
- Minor findings of the review of the whole change fixed in e0a8323b and 467cec9c; a red CI test moved from the simulation tests to the view tests (4811edff).

## Checks

- The final gate is CI on the last head. On d463e7f5 it passed (run https://github.com/mariusznazar/loop2/actions/runs/51606067395: parts 1-4 in 4m16s, 5m55s, 6m54s, 4m11s, and `tests`); the result on the head with the record is filled in with the record's link. An earlier run on f50e8bf1 was red for one test (part map) and was fixed.
- Full `progression` measurement on f50e8bf1, 29 maps: every map can be solved and is harder than its opener, the check of rules names none; byte-identical to the measurement of `main` after enchanting. Run by hand with a memory guard, 1955 s, lowest free memory 11.5 GB.
- On nearly the last head, run locally by the merge: simulation tests 2894, view 4020, balance 243, invariants 207 (2 expected failures), quality 31, all pass. A browser walk of one fight with a throw and one with a kick at 1280 px and 360 px, no console errors.
- Unchecked: Great renewal carried out in a browser; the final colour of the kick's sign on animals other than the wolf.
- Directories of earlier tasks left standing: krajobrazy-map (task/krajobrazy-map, commits not on origin, branch not merged), nastepcy-dzisiejszych-rzeczy (branch not merged), podpowiedzi-bledow-programu (branch not merged), testy-karty-i-python (uncommitted changes), base (detached, a base copy named for no task), testy-na-kilku-maszynach (branch not merged), zaklinanie (branch not merged), zbieranie-kazdego-zasobu (branch not merged).
- The longest check: the full `progression` measurement, 33 minutes, run by hand on f50e8bf1; other runs beside it were not counted.

## Foundation entries

- D-770, row 1: every tree of a character skill has one branch that gives no number.
- D-771, row 4: what "Kick to the paw" does in combat.
- D-772, row 8: the seven branches, one rank, 3 points, tier 4.
- D-773, rows 10, 13 and 16: what "Great renewal" mends and at what price.
- D-774, rows 11 and 14: what "Throw" does with a weapon.
- D-775, rows 12 and 15: what "Summon" brings, from where and at what price.
- D-58, D-68, D-71, D-119, D-120, D-121, D-140, D-141, D-143, D-144, D-145, D-147, D-150, D-195, D-196, D-290, D-305, D-306, D-376, D-379, D-380, D-387, D-450, D-495, D-496, D-791, D-832, D-833: updated for the new things, the cycle's where they were not projected.
- D-450, the cycle's: the sentence of the warm meal shows only where the meal slows the cooling.
- Five environment facts and the icon credits for the new icons.
- Changed invariant tests: `save-version` and `saved-game-reader` (version 32), the closed lists of `program-closed-lists`, `icon-credits` and `icons`. No invariant weakened.

## Minor findings

- The last fight of the full saved-game fixture is one the game cannot make: the second strike breaks a fresh stick, and the message of e0a8323b says otherwise. The reader takes it, so only the shape is tested. `tests/sim/saved-game-fixture.mjs`.
- A quotation of D-71 in the warm-meal test claims the wear of clothing, which that case does not assert. `tests/sim/warm-meal.test.mjs`.
- Two decisions name D-71 twice in their relations (D-480, D-481), `foundations/decisions.md`.
- A comment above `THROWS` says the play gives the hand the thrown weapon, `src/browser/sim/data/movements-branches.ts`.
- The header of `tests/sim/carried-documents.mjs` counts the documents it holds wrongly.
- D-791 rests on D-774 and D-771 without naming them in its relations.
- The flinch of the creature at "Throw" ends before the thrown weapon lands (second merge review).

## Findings outside the task's scope

- The balance instrument gathers no hammerstone for the dead zone, a defect already on `main`: programs with a hammerstone reach about 2 % there.

## Course of the cycle

- **Task and sources:** seven branches that give no number, from the human's task document; entries drawn from main at 6f6a61a5.
- **Process pin:** the-way at 49639a42, not moved.
- **Spec:** none, every design choice was settled in the task.
- **Route:** planned slices, since the change is larger than one agent.
- **Plan:** 25 slices and 30 foundation rows, in the record.
- **Choices:** 13 rows of the questions table, in the record.
- **Blocking findings left:** none.
- **Record:** added by the next edit.

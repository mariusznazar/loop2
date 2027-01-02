# Report — executor of slice 4

**Status:** done with concerns. All four checks have a result. No number was changed and no commit was made on
the task branch; the checks ran on 0fd7dc1c5. The four questions below are answered in the section "Answers":
change no number. The concerns are the weak points named at each question.

| Check | Threshold | Result |
|---|---|---|
| Practice at the camp | camp more than 2 times faster | **crossed** for every skill but `fireStriking`; no number of project 6 changes the ratio (question 2) |
| Food at the camp, berries alone | more than 1 fed | not crossed: 0.97 at the most |
| Food at the camp, everything | more than 3 fed | not crossed by a loop that lasts (2.75 at the most); **crossed over 24 h alone**, 3.37, by loops that use up a sword, a shield and a breastplate (question 3) |
| „Pemikan” on `forestSaplings` and `slopeAlp` | solved as often as the opener | **crossed** on both; the numbers that end it make `wastelandWreck` unsolvable (question 1) |
| Backpack on `slope`, `slope2`, `slope3` | not harder than the opener | **crossed** on `slope` at 17, 18 and 19 places (question 4, for the day's advisor) |

**Files changed and commits:** none on `task/balans-projektu-6`. Trial branch `task/balans-projektu-6-trial`,
commit 355c65148, one file, `tests/sim/reference-programs.mjs` +35 −6; local, not pushed. No changed number
reaches the map runs, since none changed.

## 1. Practice at the camp

Real minutes to each threshold, from a new character with no rank, chest set to the same content each real
hour. Camp: the fastest of the ways tried, to the minute. Loop: every map with every reference program of
the archetype on one seed for 7 real days, then the three fastest pairs of each threshold on seeds 1-9, the
median, in steps of 10 minutes. The loop wears the gear its program names, renewed each hour, which favours the loop.
"≥" stands where the loop does not reach the threshold in 10080 minutes: the least the ratio can be.

| Skill, archetype | Camp way | Thresholds | Camp, min | Loop, min | Loop : camp | Fastest loop |
|---|---|---|---|---|---|---|
| `eating`, mage | mushrooms | 15 / 40 / 80 / 140 / 230 / 360 / 540 | 46 / 121 / 241 / 421 / 691 / 1081 / 1621 | 640 / 1680 / 3340 / 5840 / 9590 / – / – | 14 / 14 / 14 / 14 / 14 / ≥9 / ≥6 | `forestEdge` `forestBest`, then `forestCrossroads` `forestLoopWithStock` |
| `eating`, cook | the same | the same | the same | 440 / 1050 / 5570 / 9860 / – / – / – | 10 / 9 / 23 / 23 / ≥15 / ≥9 / ≥6 | `forestUprooted` `forestUprootedMeat`, then `forestPack` `forestDeepSoup` |
| `eating`, craftsman | the same | the same | the same | 630 / 1720 / 3480 / 6090 / 10010 / – / – | 14 / 14 / 14 / 14 / 14 / ≥9 / ≥6 | `forestEdge` `slopeScreeHatchets`, then `forestWolfTrailKnives` |
| `campfireCrafting`, mage | feeding sticks | 20 / 55 / 110 / 190 / 300 / 450 / 650 / 900 / 1200 | 116 / 316 / 626 / 1081 / 1706 / 2561 / 3696 / 5116 / 6821 | 2980 / – from the second | 26 / ≥32 / ≥16 / ≥9 / ≥5.9 / ≥3.9 / ≥2.7 / ≥2.0 / ≥1.5 | `forest` `slopeToporekKeeper` |
| `campfireCrafting`, cook | the same | the same | 111 / 311 / 621 / 1076 / 1701 / 2556 / 3691 / 5111 / 6816 | 1490 / 4360 / 8680 / – from the fourth | 13 / 14 / 14 / ≥9 and on as the mage | `forestEdge` `forestDeepSoup`, then `forestUprootedMeat` |
| `campfireCrafting`, craftsman | the same | the same | as the mage | 5100 / – from the second | 44 / as the mage | `forestEdge` `slopeFlintCamp` |
| `tending`, mage | bandages | 10 / 28 / 60 / 110 / 180 / 275 / 400 / 560 / 760 | 116 / 321 / 691 / 1266 / 2071 / 3161 / 4601 / 6441 / 8736 | 500 / 3000 / 9760 / – from the fourth | 4.3 / 9 / 14 / ≥8 / ≥4.9 / ≥3.2 / ≥2.2 / ≥1.6 / ≥1.2 | `forest` `deadZoneSevenBandages`, then `forestDeep2` `forestClearcut2Bandages` |
| `tending`, cook and craftsman | the same | the same | the same | never: no reference program of theirs tends | ≥87 at the first | – |
| `flameSpell`, mage | lanterns | 2 / 6 / 14 / 30 / 60 | 21 / 131 / 457 / 1046 / 2209 | 110 / 370 / 1230 / 2510 / 5130 | 5.2 / 2.8 / 2.7 / 2.4 / 2.3 | `forestEdge` `measureFireOnlyWithSticks`; `slope`, `slopePass2` `forestDeepSparkBest`; `forestCrossroads` `forestDeepBest` |
| `weaponCrafting`, craftsman | stone knives | 3 / 8 / 15 / 25 / 40 / 60 / 85 / 115 | 36 / 91 / 171 / 286 / 456 / 691 / 976 / 1321 | 220 / 1080 / 2230 / 3840 / 6020 / 9480 / – / – | 6 / 12 / 13 / 13 / 13 / 14 / ≥10 / ≥8 | `deadZone3` `forestWolfTrailKnives`, then `forestPack2`, `forestRavine`, `forestWolfTrail` `forestWolfTrailSixKnives` |
| `toolCrafting`, craftsman | rope | 5 / 12 / 22 / 35 / 55 / 80 / 110 / 145 / 185 | 61 / 141 / 251 / 401 / 631 / 916 / 1266 / 1666 / 2126 | 600 / 1630 / 2980 / 4600 / 7460 / – from the sixth | 10 / 12 / 12 / 11 / 12 / ≥11 / ≥8 / ≥6 / ≥5 | `forest` `forestSaplingsSoups` |
| `clothingCrafting`, craftsman | fiber caps | 3 / 8 / 15 / 25 / 40 / 60 / 85 / 115 / 150 / 190 | 36 / 91 / 171 / 286 / 456 / 691 / 976 / 1321 / 1726 / 2186 | 1160 / 3360 / 7410 / – from the fourth | 32 / 37 / 43 / ≥35 / ≥22 / ≥15 / ≥10 / ≥8 / ≥6 / ≥5 | `forest` `slopePassClothes` |
| `fireStriking`, craftsman | lighting the campfire | 2 / 6 / 14 / 30 / 60 | 491 / 2431 / 6314 / – / – | 170 / 570 / 1310 / 3000 / 6310 | 0.35 / 0.23 / 0.21 / below 0.3 / below 0.63 | `forestPack` `forestWolfTrailKnives`, `slope` the same |
| `cooking`, cook | berry soup | 3 / 8 / 15 / 25 / 40 / 60 / 85 / 115 | 51 / 136 / 256 / 426 / 691 / 1036 / 1461 / 1986 | 260 / 790 / 1640 / 2630 / 4260 / 6370 / 9210 / – | 5.1 / 5.8 / 6.4 / 6.2 / 6.2 / 6.1 / 6.3 / ≥5 | `forestEdge` `forestCrossroadsSoups` |
| `dressing`, cook | wolf carcasses | 2 / 5 / 10 / 17 | 41 / 111 / 221 / 381 | 190 / 450 / 900 / 5970 | 4.6 / 4.1 / 4.1 / 16 | `forestUprooted` `forestUprootedMeat`, then `forestRavine` the same |

Thresholds neither side reaches in 7 real days: none.

Why no number of project 6 suffices: the two sides share the thresholds and the minutes of cooking and
dressing, so those numbers move both alike; `CAMP.fuelFactor` and `CAMP.lightMinutes` slow only
`fireStriking`, which is not crossed. The camp is faster because a character there does nothing else while
its material lasts, and on a map it walks, warms itself and gathers.

What holds the camp back is material, which this check gives without end. `campfireCrafting` to 1200 takes a
stick an act, `eating` to 540 a mushroom or berry an act. The berries a loop leaves are 10 to 13 a day with a
measured character and about 32 a day at the very most (table 2); from 32 a day, 540 berries are 17 days.

## 2. Food at the camp

One character at the camp, a day, eating below 30 satiety, to stay out of hunger: 34.6 berries · 57.6
mushrooms · 11.9 dried berries · 17.3 dried meat · 8.6 berry soups · 14.4 stews · 19.3 mushrooms with
berries · 3.14 „pemikan”.

"Fed" is what the loop of one mage leaves beyond its own use, divided by that need, means of seeds 1-100. With everything, berries
and meat go into „pemikan” first, the rest into soups and dried meat; fuel and the cook's time are not
counted, so the figure is an upper bound. *own*: each measured start of the mage on its map; *new*: no
practice, `forestEdge` and `forest`; *late*: the character of `slopeBlizzard` with the gathering and eating
branches, on every map with each program measured there. The pair was chosen on seeds 1-5, with everything on
seeds 1-2, over 24 h; the next best pairs stood below those given.

| Flow | Map, program, carcasses on the list „Wynieś” | 24 h | 72 h | Fed 24 h | Fed 72 h | Loops stopped |
|---|---|---|---|---|---|---|
| own, berries | `forestLair` `forestClearcutMaker` | 11.4 berries | 40.8 | 0.33 | 0.39 | 0 |
| new, berries | `forestEdge` `forestBest` | 2.8 | 11.0 | 0.08 | 0.11 | 0 |
| late, berries | `wasteland` `forestLairClub` | 31.5 | 100.1 | 0.91 | **0.97** | 0 |
| own, all | `forestLair` `slopeStoneCarrier`, 2 | 8.6 berries, 3.2 bears | 28.7, 10.9 | 1.52 | 1.70 | 0 |
| late, all, lasting | `wastelandDen` `forestLairClub`, 2 | 17.6 berries, 3.9 bears | 61.1, 14.3 | 2.33 | **2.75** | 0 |
| late, all, spending gear | `wastelandDen2` `forestHidesCarrier`, 3 | −7 berries, 11.6 bears | −7, 12.2 | **3.37** | 1.18 | 100 of 100, hour 22 to 48 |
| late, all, spending gear | `wastelandDen` `forestHidesCarrier`, 3 | −7 berries, 11.2 bears | −7, 13.5 | **3.23** | 1.30 | 99 of 100 |

On seed 1 the loop of the sixth row had used up its sword, shield and breastplate by hour 24 and stopped in
hour 26. Started again each hour without new gear it brings 12.5 bears in 72 h in place of 12.2.

The same loops and a camp in one game (a cook who dresses, cooks and eats, the others only eat), seeds 1-30,
share of the time a camp character is below 25 satiety:

| Loop | Hours | 1 fed | 2 | 3 | 4 |
|---|---|---|---|---|---|
| own, berries (row 1) | 24-72 | 63 % | 85 % | – | – |
| own, all (row 4), no wood given | 24-72 | 81 % | 94 % | 98 % | 99 % |
| late lasting (row 5), 10 sticks given | 24-72 | 3 % | 34 % | 69 % | 84 % |
| late spending (row 6), 10 sticks given | 6-24 | 8 % | 10 % | 15 % | 27 % |
| late spending, started again each hour, 10 sticks given | 24-72 | 1 % | 59 % | 84 % | 93 % |

So the joint game feeds fewer than the arithmetic: one character well, a second in part. Row 4 stays hungry with meat in
the chest; the loop brings no stick, so I take it, unverified, that the camp had no fire to dry on.

## 3. „Pemikan” on „Las — młodnik” and „Zbocze — hala”

Opener's character, printed start of the soup program, soups taken out, seeds 1-500. The best of four ways
of eating for each number of portions:

| Map | Soups | 1 portion | 2 | 3 | 4 | Opener |
|---|---|---|---|---|---|---|
| `forestSaplings` | 37.2 % | 44 % | 73.2 % | **80 %** | 74.6 % | `forestGlade` 56.4 % |
| `slopeAlp` | 42.2 % | 29 % | 90 % | 88.6 % | **96.4 %** | `slope` 76.8 % |

The search of the smallest change, written satiety / percent slower / minutes (now 80/75/480). The shares of
both maps are of seeds 1-150, or 1-500 where marked *; `wastelandWreck` is its `wastelandWreckPemmican` with its
own character on seeds 1-500, and its figure is the same or within 1.2 points with the opener's character.

| Numbers | `forestSaplings` (below 56.4 wanted) | `slopeAlp` (below 76.8 wanted) | `wastelandWreck` (now 46.6) |
|---|---|---|---|
| 80/75/360 | 80.0 | not played | 46.6 |
| 80/75/240 | 73.3 | 100 | 18 |
| 80/75/180 | not played | 92.0 | not played |
| 80/60/480 | 68.0 | 81.3 | 18 |
| 80/55/480 | not played | 80.7 | 0 |
| 80/50/480 | 62.2 * | 80.0 | 0 |
| 80/50/420 | 62.7 | 76.0 | not played |
| 80/50/360 | 63.3 | 72.0 | not played |
| 80/50/300 | 60.0 | 63.3 | not played |
| **80/45/480** | **53.6 \*** | **72.8 \*** | **0** |
| 80/40/480 | 45.3 | 65.3 | not played |
| 60/75/480 | 79.3 | 97.3 | 46.6 |
| 50/75/480 | not played | 76.7 | not played |
| 40/75/480 | 72.7 | not played | 46.6 |
| 60/50/480 | 52.7 | 80.0 | 0 |
| 60/50/360 | 50.7 | not played | not played |
| 50/75/240 | 72.7 | not played | not played |
| 50/50/180 | 41.3 | not played | not played |

80/45/480 is the smallest change of one number found below both openers. It changes the map runs, and `wastelandWreck`
goes from 46.6 % to 0 % under it, which D-438 does not allow. Two, three and four portions with twelve, eleven and ten
sticks, given below 80 and below 55 satiety, all give 0 % there at 80/45, 60/50 and 80/50. The satiety alone keeps
`wastelandWreck` and does not help: at 40 the saplings still stand at 72.7 %.

## 4. Backpack on `slope`, `slope2` and `slope3`

Map and opener with the opener's character and that rank of `strongBack`, seeds 1-500. The best program is
`slopeStoneCarrier` everywhere but on `forestDeep`, where it is `forestDeepSparkBest`. The practice of
„Zbieranie małych przedmiotów” of the map's own character, 297, 371 and 392, buys 4 ranks on each map, so 15 to 19 count.

| Places | `slope` / `forestDeep` | `slope2` / `slope` | `slope3` / `slope2` |
|---|---|---|---|
| 15 | 82.6 / 90.8 | 54.2 / 76.8 | 96.2 / 99.8 |
| 16 | 85 / 90.8 | 64.4 / 80.4 | 97.4 / 99.6 |
| 17 | **98.4 / 90.8** | 70.8 / 80.8 | 99.2 / 100 |
| 18 | **98.4 / 90.8** | 77 / 84 | 99.6 / 100 |
| 19 | **98.4 / 90.8** | 81.8 / 85.4 | 99.8 / 100 |
| 20-23, information | 98.4 / 90.8, not harder | 96.6 / 98.6, harder | 100 / 100, not harder |

## Questions

1. **„Pemikan” makes „Las — młodnik” and „Zbocze — hala” easier than their openers, and the number that ends
   it (75 % to 45 %) makes „Pustkowie — rozbity wóz” unsolvable. What changes?**
   - a — nothing (**recommended**). The ladder is measured without „pemikan” on both maps, so it stands; D-1023
     says a dish is worth most where there is no time to gather, which is these maps. Cost: who brings
     three or four portions passes both maps more easily than their openers. Weak point: the openers were not
     played with „pemikan”, so how much easier the maps are for the same prepared player is not known.
   - b — keep „pemikan” out of the two maps by their list of D-187. Cost: two rows of maps change, which asks
     for the short check of both, and a player meets a ban with no reason in the world of the game.
   - c — 45 %, and „Pustkowie — rozbity wóz” set anew. Cost: a map outside this slice, its program and a new measurement.
2. **Work at the camp grows nearly every skill 2 to 44 times faster than the fastest loop, with material given
   without end. Does it change?**
   - a — nothing (**recommended**). D-1003 accepts this growth because what someone has to bring holds it
     back, and the flows above are small beside what the thresholds eat. Weak point: the flow was measured for
     food alone, not for sticks, fiber, stone or moss, so for the making skills this rests on reasoning.
   - b — a divisor of practice at the camp. Cost: a new number and a new rule against D-1003, and work at the
     camp pays less where material is already scarce.
3. **Over 24 h alone a late mage with sword, shield and breastplate brings meat for 3.37 characters; the loop
   then stops with its gear used up, and over 72 h it is 1.18. Does this count as crossed?**
   - a — no, nothing changes (**recommended**). No loop that lasts passes 2.75, and in the joint game not even
     two are kept out of hunger over 24-72 h. Weak point: a player with spare swords repeats the day.
   - b — yes: a bear gives 4 pieces of meat and not 5; by calculation 2.7 and not played. Cost: it reaches
     the map runs of the cook, and its row lies outside this slice's *Change*.
4. **For the day's advisor: with a backpack of 17, 18 or 19 places „Zbocze” is solved on 98.4 % of its map
   runs and its opener „Las — głębiej” on 90.8 %, so it is not harder. Its own character can buy those places.
   Mariusz chose the 8 ranks of „Mocne plecy”. What changes?**
   - a — nothing, and the fact stands in the request (**recommended**). The ladder is measured without these ranks
     and holds; `slope2` and `slope3` stay harder at every height that counts. Cost: who puts the practice
     into the backpack first finds „Zbocze” easy. Weak point: 17 places need only 2 ranks, so many players may.
   - b — „Zbocze” set harder. Cost: a round of its numbers and a measurement of it and the maps after it.
   - c — fewer or dearer ranks. Cost: reverses Mariusz's choice, and 17 places come at the second rank, so only a dearer start would help.

## Answers

From the day's advisor for the human, passed on by the orchestrator; not confirmed by the human.

1. a — „Pemikan” keeps its numbers.
2. a — practice at the camp does not change.
3. a — the 24 h figure of 3.37 does not count as crossed; nothing changes.
4. a — the backpack and „Zbocze” do not change, and the fact stands in the request.

After these checks the orchestrator merged `origin/main` into the task branch (4836552c6); by its word nothing
was run again on that state.

## Checks

Commands from the worktree's root, `P` = `.runs/task-cycles/balans-projektu-6/reports/executor-4-probes`,
`T` = `tests/sim/reference-programs.mjs` of a worktree of the trial branch. The probes read
`.runs/measure/M4/measurement.txt` and the built `dist/` of 0fd7dc1c5. `practice.mjs` in parts writes its
screening to `.runs/executor-4/`, which has to exist.

- `node P/practice.mjs camp`; `… loop cook`; `… loop craftsman`; `… loop elementalMage 1/4` to `4/4`, then
  `0/4` — exit 0.
- `node P/food.mjs need`; `… flow own berries`; `… flow own all`; `… flow new berries 3`; `… flow late berries 4`;
  `… flow late all 4`; `… one late wastelandDen2 forestHidesCarrier 3`, also with `RESTART=1`;
  `… joint own forestLair slopeStoneCarrier 2 all`; `… joint own forestLair forestClearcutMaker 0 berries`;
  `STICKS=10 … joint late wastelandDen forestLairClub 2 all`; `STICKS=10 HOURS=6-24` and
  `RESTART=1 STICKS=10 … joint late wastelandDen2 forestHidesCarrier 3 all` — finished;
  `node P/den-stop.mjs` — the stop on seed 1.
- `node P/pemmican.mjs T`; `node P/pemmican-sweep.mjs T <map> <quick|full> <numbers>...`;
  `node P/wreck.mjs <numbers>...` — finished; `node P/wreck-portions.mjs 80/75/480 80/45/480 60/50/480 80/50/480 80/60/480`
  — I stopped it in its last triple, 80/60.
- `node P/backpack.mjs slope,slope2,slope3 <first rank> <last rank>` — finished.
- Control: starts replayed on seeds 1-500 give the table's figure: `forestEdge` 97, `forestLair` 99.8,
  `slope` 76.8 and 82.6 with the opener's character, `forestGlade` 56.4, `slope2` 54.2, `slope3` 96.2,
  `forestSaplings` 37.2, `slopeAlp` 42.2, `wastelandWreck` 46.6 and 45.4. The practice and food figures have no
  known figure of their own; their control is the start alone.
- `python -B .the-way/elements/common/foundation_check.py` — 0 errors.
- `git status --short` — empty: no trial program on the task branch.
- Not run, since no number changed: `npm test -- tests/sim/camp-data.test.mjs`, `dishes-data`, `dish-effect`,
  `npx eslint`, `npx prettier --check`. No invariant test was touched.
- Ran over 15 minutes: `practice.mjs loop craftsman`, about 28, on one core; it can run in parts, as the
  mage's did, about 12 minutes a part.
  Stopped: a first sweep of „pemikan” on all its cells, replaced by the quick one, and one `flow own all` on 5 seeds, replaced by 2.

**Own work:** the requirement is a comparison of what each threshold names. The slice's arithmetic of food was
checked against the camp and the loop in one game: it is an upper bound, as the joint table shows. The sweep's
deciding cell, 80/45/480, was played again on all 500 seeds in every way of eating.

**Walk:** the change alters nothing a user sees, since no file of the product changed.

**Reaches beyond the dispatch:** probes of `wastelandWreck` under the changed numbers, to see whether the change keeps the map solvable.

**Working copies:** `.runs/executor-4/` with the
worktree `trial/` in it; both removed, `git worktree prune` run. The trial branch stays.

**Other places that state what changed:** none, nothing changed. Were the numbers of „pemikan” changed, they
stand in D-1023, `src/browser/sim/data/item-rows-dishes.ts`, `tests/sim/dishes-data.test.mjs`,
`tests/sim/dish-effect.test.mjs`, and outside the slice's *Change* in `tests/view/broth-and-pemmican.test.mjs`
and the comment of `wastelandWreckPemmican` in `tests/sim/reference-programs.mjs`.

**Unread material:** `guidelines/coding.md`, `guidelines/coding-content-data.md` and `guidelines/testing.md`
were read in part, as no product file or test changed.

**Searches not found or unclear:** the plan does not say whether the food threshold counts over 24 h, over 72 h
or both (question 3).

**Choices made**
- No ranks are bought on either side of the practice check; buying them would change minutes on both sides. Cost if
  wrong: other ratios, not their order of size.
- The loop's practice is read while it waits to be collected; collecting it does not change its sum.
- The quick sweep played three and four portions, earlier two to four, on seeds 1-150; cost if wrong: another
  cell lies closer to the present numbers, but every cell under both openers has to slow hunger by less than
  `wastelandWreck` needs, as its row at 55 % already gives 0 %. Not every pair of two numbers was tried.

**Problems:** none open.

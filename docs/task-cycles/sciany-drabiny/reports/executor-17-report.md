# Report — executor of Slice 17 (task cycle `sciany-drabiny`)

**Status:** done with concerns

**Note:** On seeds 1-500 every map of the game can be solved and is harder than the map that opens it, after seven numbers of five maps changed and one decision changed with them (D-388, the berries of Las and Las — głębiej, marked the cycle's); Zbocze, Zbocze — grań, Las — matecznik and Pustkowie — legowisko still pass with the carrier, the tunic, the club and the bandages in their stocks; on the tuning seeds 1-100 Las — wyręb alone reads not harder (100 % against 98 %).

## Concerns, in order of weight

1. **Las — wyręb passes on seeds 1-500 and not on seeds 1-100** (C19 says tune on 1-100, report on 1-500). On 1-500: 98.8 % against Las — głębiej IV's 99.2 %, 2 seeds of margin. On 1-100: 100 % against 98 %, not harder. Every variant I tried that brought the maker (P36) below 100 % on seeds 1-100 either made another program the best of Las — wyręb or left the maker's runs bringing out too few berries for the tunic stock of Zbocze — grań (see *Choices*). With P36 no longer best, Zbocze — grań falls to 40.4 % (no tunic) — measured in my first full ladder, below.
2. **Thin margins on seeds 1-500.** Las against Skraj lasu: 99.6 % against 100 %, 2 seeds (deterministic: a new character starves on the same 2 seeds whatever program; both seeds lie in 1-100). Las — głębiej against Las: 99.8 % against 100 %, 1 seed. Pustkowie against Las: 99.8 % against 100 %, 1 seed. Las — wyręb: 2 seeds. II: 4 seeds (99 % against 99.8 %). III: 6 (98.2 % against 99.4 %). IV: 5 (97.2 % against 98.2 %). A reference program added later that is better on one of these maps can undo a check.
3. **Pustkowie changed** (streak 196 → 480), though answer 5 a says the task does not change it; question 10.1 a allows it as far as the check needs. Its comment still holds: „Otul” 99.4 % (P33), wood with „Czysty płomień” 94.6 % (P22). Pustkowie — legowisko keeps passing (98 % against 99.8 %).
4. **The stock of the carrier, the tunic and the bandages still hangs on `forestClearcutMaker` (P36) being the best program of Las — wyręb**, now by 20 seeds (98.8 % against P38's and P39's 94.8 %, P37 93.4 %) where it was 1 seed. Its tunic stock for Zbocze — grań needs the maker's manual runs to bring out at least 7 berries as well; at Las — wyręb with 7 beaten attacks they did not, so I kept 6.
5. **Tests outside my *Change* changed**, each because the change of Las's layout or of Pustkowie's streak broke its precondition, named under *Tests changed*. Five view test files fail on this branch and on the base with the same failing tests (`map-lines`, `maps-screen`, `catalog-lines`, `map-catalog`, `maps-record`), not mine.
6. `foundation_check.py` still reports the 5 D-188 errors the handoff leaves to other slices.

## Commits

Branch `task/sciany-drabiny`, base `cff31917`, head `1cf52127`, nothing pushed, worktree clean.

- `b61fa346` feat: Las and Las — głębiej lay berries at a density of 0.35, the rungs of Las — głębiej at 0.3, 0.25 and 0.3, Las — wyręb lies at 4 °C with a streak of 900 game minutes and Pustkowie asks for 480 (D-388, D-438, D-448); with the change of D-388 and the tests
- `876484c6` docs: the comment of `slopeStoneKeeper`
- `1cf52127` docs: the comment of Martwa strefa on the berries of Las

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/data/maps.ts` | 18 | 14 |
| `foundations/decisions.md` | 3 | 3 |
| `tests/sim/reference-programs.mjs` | 2 | 2 |
| `tests/sim/data.test.mjs` | 1 | 1 |
| `tests/sim/layout.test.mjs` | 2 | 2 |
| `tests/sim/map-card.test.mjs` | 3 | 3 |
| `tests/sim/acceptance.test.mjs` | 2 | 2 |
| `tests/sim/loop.test.mjs` | 10 | 4 |
| `tests/sim/judging.test.mjs` | 6 | 9 |
| `tests/sim/saved-game-suppression.test.mjs` | 2 | 2 |
| `tests/view/map-lines.test.mjs` | 3 | 3 |
| `tests/view/maps-screen.test.mjs` | 1 | 1 |
| `tests/balance/progression.test.mjs` | 4 | 2 |
| `tests/invariants/test_minute_span_split.py` | 1 | 1 |
| `tests/invariants/test_simulation_inputs.py` | 1 | 1 |
| `tests/invariants/test_walk_target.py` | 1 | 1 |
| `tests/invariants/test_exploring_reveal.py` | 2 | 2 |

`tests/invariants/test_map_run_tiles.py` is unchanged: no stock changed, and its three single-tile starts on Las still hold (it passes).

## For the request's description

### Each changed number of a map already in the game

| Map | Number | Before | After | The check that required it |
|---|---|---|---|---|
| Las | density of berries | 0.5 | 0.35 | Las harder than Skraj lasu: with Skraj lasu's character (a new one) Las read 100 % against 100 %; now 99.6 % against 100 % |
| Las — głębiej | density of berries | 0.5 | 0.35 | Las — głębiej harder than Las: with Las's character 100 % against 100 %; now 99.8 % against 100 % |
| Las — głębiej II | density of berries (its row; it took 0.5 from Las — głębiej) | 0.5 | 0.3 | II harder than Las — głębiej: 100 % against 100 %; now 99 % against 99.8 % |
| Las — głębiej III | density of berries (its row) | 0.5 | 0.25 | III harder than II: 100 % against 100 %; now 98.2 % against 99.4 % |
| Las — głębiej IV | density of berries (its row) | 0.5 | 0.3 | IV harder than III: 100 % against 100 %; now 97.2 % against 98.2 %; 0.3, not III's 0.25, so that IV's own share (99.2 %) leaves room for Las — wyręb below it |
| Las — wyręb | ambient temperature | 7 °C | 4 °C | Las — wyręb harder than IV: 100 % against 100 %; now 98.8 % against 99.2 % |
| Las — wyręb | streak | 780 | 900 | the same check |
| Pustkowie | streak | 196 | 480 | Pustkowie harder than Las: 100 % against 100 %; now 99.8 % against 100 % |

With the numbers the texts of the cards: Las — wyręb „900 minut … oraz sześć pokonanych napaści wilka”, „Piętnaście godzin bez zmiany programu i sześć pokonanych wilków.”; Pustkowie „480 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu”, „Osiem godzin bez jednej zmiany programu, na mrozie i bez jednego patyka.” The number of beaten attacks of Las — wyręb (6), every wolf number and every other resource number stay.

### The full measurement (seeds 1-500, every map, every reference program)

`npm run --silent balance -- progression --jobs 18 --out .runs/executor-17/ladder2-500.md`, exit 0, 04:13:20 to 04:22:04 (8 min 44 s), on the content of `b61fa346`. The whole output, both tables and the sentence, stands word for word in *Appendix* below and in `executor-17-probe-ladder-500.md`. The second table:

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Skraj lasu | 100 % | yes | — | — | — | — |
| Las | 100 % | yes | Skraj lasu | 100 % | 99.6 % | yes |
| Las — głębiej | 99.8 % | yes | Las | 100 % | 99.8 % | yes |
| Las — wataha | 93.6 % | yes | Las — głębiej | 99.8 % | 93.6 % | yes |
| Las — głębiej II | 99.4 % | yes | Las — głębiej | 99.8 % | 99 % | yes |
| Las — głębiej III | 98.2 % | yes | Las — głębiej II | 99.4 % | 98.2 % | yes |
| Las — głębiej IV | 99.2 % | yes | Las — głębiej III | 98.2 % | 97.2 % | yes |
| Las — wyręb | 98.8 % | yes | Las — głębiej IV | 99.2 % | 98.8 % | yes |
| Pustkowie | 99.8 % | yes | Las | 100 % | 99.8 % | yes |
| Pustkowie — legowisko | 98 % | yes | Pustkowie | 99.8 % | 98 % | yes |
| Zbocze | 99.4 % | yes | Las — głębiej | 99.8 % | 81.8 % | yes |
| Zbocze — grań | 98.8 % | yes | Zbocze | 99.4 % | 98.8 % | yes |
| Las — matecznik | 54.8 % | yes | Las — wataha | 93.6 % | 0 % | yes |
| Las — jar | 99.8 % | yes | Las — wataha | 93.6 % | 23 % | yes |
| Martwa strefa | 45.4 % | yes | Las — jar | 99.8 % | 45.4 % | yes |

The sentence under the first table:

Each map was measured with the practice and ranks from the first solvings of the maps before it, each by that map's best program, and with the stock its program takes and the gear it names, put on from that stock, both brought out by manual runs of solved maps (Skraj lasu: no manual run; Las: 4 manual runs; Las — głębiej: 4 manual runs; Las — wataha: 4 manual runs; Las — głębiej II: 4 manual runs; Las — głębiej III: 4 manual runs; Las — głębiej IV: 100 manual runs, the stock not gathered in full; Las — wyręb: 5 manual runs; Pustkowie: 5 manual runs; Pustkowie — legowisko: 3 manual runs; Zbocze: 4 manual runs; Zbocze — grań: 5 manual runs; Las — matecznik: 9 manual runs; Las — jar: 4 manual runs; Martwa strefa: 9 manual runs).

Against the ladder of Slice 16 on `cff31917`: the seven maps that read „no” read „yes”; Las — wataha, Pustkowie — legowisko, Zbocze, Zbocze — grań, Las — matecznik, Las — jar and Martwa strefa keep their best shares and verdicts (Zbocze — grań 98.8 % as before, Las — matecznik 54.8 %, Martwa strefa 45.4 %).

The same command on the tuning seeds 1-100 (`--seeds 1-100 --out …ladder2-100.md`, exit 0, 05:04:22 to 05:09:12, kept as `executor-17-probe-ladder-100.md`), second table:

| Map | Best share (seeds 1-100) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Skraj lasu | 100 % | yes | — | — | — | — |
| Las | 100 % | yes | Skraj lasu | 100 % | 98 % | yes |
| Las — głębiej | 99 % | yes | Las | 100 % | 99 % | yes |
| Las — wataha | 94 % | yes | Las — głębiej | 99 % | 94 % | yes |
| Las — głębiej II | 99 % | yes | Las — głębiej | 99 % | 98 % | yes |
| Las — głębiej III | 97 % | yes | Las — głębiej II | 99 % | 97 % | yes |
| Las — głębiej IV | 98 % | yes | Las — głębiej III | 97 % | 95 % | yes |
| Las — wyręb | 100 % | yes | Las — głębiej IV | 98 % | 100 % | no |
| Pustkowie | 99 % | yes | Las | 100 % | 99 % | yes |
| Pustkowie — legowisko | 97 % | yes | Pustkowie | 99 % | 97 % | yes |
| Zbocze | 100 % | yes | Las — głębiej | 99 % | 82 % | yes |
| Zbocze — grań | 98 % | yes | Zbocze | 100 % | 97 % | yes |
| Las — matecznik | 50 % | yes | Las — wataha | 94 % | 0 % | yes |
| Las — jar | 100 % | yes | Las — wataha | 94 % | 24 % | yes |
| Martwa strefa | 45 % | yes | Las — jar | 100 % | 45 % | yes |

### The comparisons (seeds 1-500, on `1cf52127`, whose data are those of `b61fa346`)

All five outputs stand word for word in `executor-17-probe-comparisons-500.md`. Each command ran with `--jobs 18` and exit 0.

**Las — wyręb** (04:40:36 to 04:43:10): `npm run --silent balance -- progression --jobs 18 --maps forestClearcut --thing-program forestClearcutRoam --holder-programs forestOldAcceptance,forestDecent,forestBest,forestDeepNaive,forestDeepDecent,deadZoneNoFire,slopeStoneKeeper,deadZoneClubAndBandages,slopeToporekKeeper,wastelandWrap,wastelandDenFight,wastelandDenGust,forestClearcutMaker,slopeStoneCarrier,slopeRidgeFire,slopeRidgeTunic,forestLairClub --out <file>`

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Las — wyręb | 98.8 % | yes | Las — głębiej IV | 99.2 % | 98.8 % | yes |

| Map | Program | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Las — wyręb | P2 | 0 % | — | combat 438, cold 31, hunger 31 | 0 |
| Las — wyręb | P32 | 42.2 % | 1044 | cold 190, hunger 45, combat 54 | 0 |

Each map of the last table was measured twice with the character its check built, on the same seeds, first with its best program other than P32 and the programs named with it (P1, P3, P4, P8, P9, P21, P25, P29, P30, P33, P34, P35, P36, P37, P38, P39, P40) and then with P32, both with the stock their program takes, brought out by manual runs of the maps before it, each with its best program, a map that cannot be solved left out (Las — wyręb, the stock from Skraj lasu, Las, Las — głębiej, Las — wataha, Las — głębiej II, Las — głębiej III, Las — głębiej IV: P2 no manual run, P32 4 manual runs).

What the rows stand for: P2 the best program that stays at its field (every other non-holder solves 0 %, P2 the first of equals); P32 the settling program that goes further when its field empties. Holders: the programs of Slice 14's list and of Slice 15's (`forestClearcutMaker`, `slopeStoneCarrier`, `slopeRidgeFire`, `slopeRidgeTunic`), and `forestLairClub` (P40), which wanders for berries and sticks too (Slice 16, concern 6).

**Pustkowie — legowisko** (04:43:10 to 04:46:25): `… progression --jobs 18 --maps wastelandDen --thing-program wastelandDenGust --out <file>`

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Pustkowie — legowisko | 98 % | yes | Pustkowie | 99.8 % | 98 % | yes |

| Map | Program | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Pustkowie — legowisko | P39 | 22.6 % | 240 | combat 387 | 0 |
| Pustkowie — legowisko | P35 | 98 % | 240 | combat 9, cold 1 | 0 |

Each map of the last table was measured twice with the character its check built, on the same seeds, first with its best program other than P35 and then with P35, both with the stock their program takes, brought out by manual runs of the maps before it, each with its best program, a map that cannot be solved left out (Pustkowie — legowisko, the stock from Skraj lasu, Las, Las — głębiej, Las — wataha, Las — głębiej II, Las — głębiej III, Las — głębiej IV, Las — wyręb, Pustkowie: P39 5 manual runs, P35 3 manual runs).

What the rows stand for: P39 the best program without „Podmuch” (the tunic program of Zbocze — grań, which fights with „Iskra”), P35 the program of the legowisko with „Podmuch”.

**Zbocze — grań** (04:46:25 to 04:51:09): `… progression --jobs 18 --maps slopeRidge --thing-program slopeRidgeTunic --out <file>`

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Zbocze — grań | 98.8 % | yes | Zbocze | 99.4 % | 98.8 % | yes |

| Map | Program | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Zbocze — grań | P38 | 40.4 % | 752 | cold 202, combat 50, hunger 46 | 0 |
| Zbocze — grań | P39 | 98.8 % | 569 | hunger 1, cold 4, combat 1 | 0 |

Each map of the last table was measured twice with the character its check built, on the same seeds, first with its best program other than P39 and then with P39, both with the stock their program takes, brought out by manual runs of the maps before it, each with its best program, a map that cannot be solved left out (Zbocze — grań, the stock from Skraj lasu, Las, Las — głębiej, Las — wataha, Las — głębiej II, Las — głębiej III, Las — głębiej IV, Las — wyręb, Pustkowie, Pustkowie — legowisko, Zbocze: P38 4 manual runs, P39 5 manual runs).

What the rows stand for: P38 without clothing (Otul and a campfire), P39 the same rules in „kaftan ze skóry”.

**Pustkowie: „Otul” and wood** (answer 5 a; 04:51:09 to 04:54:09): `… progression --jobs 18 --maps wasteland --thing-program wastelandWrap --holder-programs forestSettledWrap,forestClearcutStay,forestClearcutRoam,wastelandDenFight,wastelandDenGust,forestClearcutMaker,slopeStoneCarrier,slopeRidgeFire,slopeRidgeTunic,forestLairClub --out <file>`

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Pustkowie | 99.8 % | yes | Las | 100 % | 99.8 % | yes |

| Map | Program | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Pustkowie | P22 | 94.6 % | 561 | cold 27 | 0 |
| Pustkowie | P33 | 99.4 % | 480 | hunger 3 | 0 |

Each map of the last table was measured twice with the character its check built, on the same seeds, first with its best program other than P33 and the programs named with it (P27, P31, P32, P34, P35, P36, P37, P38, P39, P40) and then with P33, both with the stock their program takes, brought out by manual runs of the maps before it, each with its best program, a map that cannot be solved left out (Pustkowie, the stock from Skraj lasu, Las, Las — głębiej, Las — wataha, Las — głębiej II, Las — głębiej III, Las — głębiej IV, Las — wyręb: P22 3 manual runs, P33 3 manual runs).

What the rows stand for: P22 (`wastelandCleanFlame`) carries wood in and relights with „Czysty płomień”, which it names and holds (rank 1); P33 (`wastelandWrap`) lives with „Otul”, naming „Dłuższa otulina” and „Tańsza otulina” and holding 2 and 1 ranks of them (own-work probe below). The holders are every other program that casts „Otul”, so the first row is the best program without „Otul”. The comment of Pustkowie („Pustkowie asks for Otul … Without Otul the map is passed with wood carried in”) still holds and stays; its sentence on the streak changed with the number.

**Martwa strefa: the club** (answer 4 a; 04:54:09 to 05:00:36): `… progression --jobs 18 --maps deadZone --thing-program deadZoneClubAndBandages --holder-programs ravineClub,forestLairClub --out <file>`

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Martwa strefa | 45.4 % | yes | Las — jar | 99.8 % | 45.4 % | yes |

| Map | Program | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Martwa strefa | P10 | 2.8 % | 540 | combat 486 | 0 |
| Martwa strefa | P29 | 1.8 % | 540 | combat 471, hunger 20 | 0 |

Each map of the last table was measured twice with the character its check built, on the same seeds, first with its best program other than P29 and the programs named with it (P26, P40) and then with P29, both with the stock their program takes, brought out by manual runs of the maps before it, each with its best program, a map that cannot be solved left out (Martwa strefa, the stock from Skraj lasu, Las, Las — głębiej, Las — wataha, Las — głębiej II, Las — głębiej III, Las — głębiej IV, Las — wyręb, Pustkowie, Pustkowie — legowisko, Zbocze, Zbocze — grań, Las — matecznik, Las — jar: P10 4 manual runs, P29 1 manual run).

What the rows stand for: P10 the best program without the club (the settling program with a fight of stick and kick); P29 (`deadZoneClubAndBandages`), the program written for Martwa strefa that makes the club from two stones it takes and dresses with bandages. Beside them, from the full table: P40 (`forestLairClub`), which goes in with the club in the hand and bandages in the pockets, is the map's best program at 45.4 %, and P26 (`ravineClub`) 2.6 %. Nothing was tuned to these numbers (D-449).

## The change of D-388 (marked the cycle's)

D-388 is changed in place, by its *Changing a decision* rule: in its first paragraph „berries 0.5, 8 and 40” reads „berries 0.35, 8 and 40”; its *Rationale* says the numbers are the old game's but the density of berries, and why 0.35 (the measurements above); its *Rejected* adds the old density, a lower stock or slower renewal, and 0.3. *Verification* and *Relations* stay. No test quotation moved: the lines `decision: D-388` quote sentences that stay word for word. D-142 (the wolf of Las — głębiej) is untouched. Marked **the cycle's**: no row of *Settlements to record* carries it; the plan's *Goal* orders it written so.

- Meaning (English): Las and Las — głębiej lay berries on 35 % of their tiles, not the 50 % of the old game, so that each is harder than the map that opens it.
- Meaning (Polish): Las i Las — głębiej mają jagody na 35 % pól zamiast 50 % ze starej gry, żeby każda z tych map była trudniejsza od mapy, która ją otwiera.

No other decision or invariant names a number this change altered (searched below).

## Tests changed

| Test | Why | Before the change / after it |
|---|---|---|
| `tests/sim/data.test.mjs` (Las's resources) | holds D-388's density; brought to 0.35 | pass / pass |
| `tests/sim/layout.test.mjs` (golden stocks of Las, seed 1) | two tiles (2 and 9) lose their berries: their berry draws are 0.363 and 0.413, between 0.35 and 0.5, read from the game's generator alone (probe in `executor-17-probe-seeds.txt`, `golden.mjs`) | pass / pass |
| `tests/sim/map-card.test.mjs`, `tests/view/map-lines.test.mjs`, `tests/view/maps-screen.test.mjs` | „≈ 8 z 16” becomes „≈ 6 z 16” (0.35 × 16 = 5.6) | map-card pass / pass; the two view files fail one unrelated case each on the base and after |
| `tests/sim/acceptance.test.mjs` | the best program of Las no longer solves Las on the named seed (it dies of cold in minute 243); a new moment `1760000801000`, seed `1655193133`, found by trying moments | pass / pass |
| `tests/sim/loop.test.mjs` | the program that „lives through” Las dies at minute 258 on the old seed, and the load of a dead earning loop's map run is refused, so the case's precondition broke; the case takes a moment of its own, `SURVIVING_REAL_MS = 1_760_000_801_000`; the comment of `COLD_REAL_MS` no longer points at the acceptance test's seed | pass / pass |
| `tests/sim/judging.test.mjs` | no judging seed of `forestDeepDecent` on Las — głębiej now wins a fight and dies in a later one; the case takes `forestClearcutStay`, seed 6 (three won, death in the fourth), with a precondition on the three; the exception of seed 11 in the case before it is gone | pass / pass |
| `tests/sim/saved-game-suppression.test.mjs` | Pustkowie's streak of 480 moves the completion; the walk-ending case takes seed 230 in place of 10 | pass / pass |
| `tests/balance/progression.test.mjs` (comparison with the opener's practice and stock) | on seeds 1-8 the stock no longer changes the best share; the case takes seeds 17-24, on which both preconditions hold | pass / pass |
| `tests/invariants/test_minute_span_split.py` | `ALIVE_REAL_MS` 1760000800000 → 1760000807000 (the program died at 258; the new moment lives 480 minutes and feeds a campfire) | pass / pass |
| `tests/invariants/test_simulation_inputs.py` | `T` 1760000800000 → 1760000808000 (no campfire within 240 minutes, so the driver found none to copy) | pass / pass |
| `tests/invariants/test_walk_target.py` | the control looks for a far going over T, T_OTHER and MORE, not T and T_OTHER alone | pass / pass |
| `tests/invariants/test_exploring_reveal.py` | the long run of „go to berry” takes T_OTHER (on T it explored 5 times, the control asks more than 5); docstring says so | pass / pass |

On a worktree of `cff31917` I ran the four Python tests, `judging` and `progression`: exit 0 each. The others I did not run on the base: each failed first with the changed data (Las's density alone, or Pustkowie's streak), its failure naming the changed number or the changed outcome of its seed, and Slice 16 reports `data.test.mjs` passing on `cff31917`. Each expectation changed for a cause in the data, named above; no assertion was weakened; the seeds and moments were found by probes kept in `executor-17-probe-seeds.txt`.

## Checks

Run from the worktree's root. Each `npm test -- <file>` builds first. The full gate was not run, by the handoff.

| Command | Exit |
|---|---|
| progression, every map, seeds 1-500 (final, above) | 0 |
| progression, every map, seeds 1-500, first try (wyręb at 900/7) | 0 — Zbocze — grań read 40.4 % (no tunic), so I changed wyręb again |
| progression, every map, seeds 1-100 | 0 |
| the five comparisons | 0 each |
| `npm test -- tests/invariants/test_map_run_tiles.py` | 0 (6 OK) |
| `npm test -- tests/sim/data.test.mjs` | 0 (66) |
| `npm test -- tests/sim/dead-zone-program.test.mjs` | 0 (2) |
| `npm test -- tests/sim/acceptance.test.mjs` | 1 before the new moment (1 of 5 failed), then 0 (5) |
| `npm test -- tests/sim/first-map-balance.test.mjs` | 0 (5) |
| `npm test -- tests/sim/new-account-first-pass.test.mjs` | 0 (3) |
| `npm test -- tests/balance/agreement.test.mjs` | 0 (21) |
| `npm test --` `tests/sim/layout`, `loop`, `map-card`, `judging`, `saved-game-suppression`, `tests/balance/progression` | 1 each before its change above, then 0 |
| `npm test --` `tests/sim/catch-up` (35), `judging-record` (16), `completion` (27), `streak` (19), `world` (12), `gather` (16), `discovery` (56), `tests/balance/progression-character` (9), `progression-feed` (14), `cli` (31), `campaign` (19), `engine` (10), `loop` (9), `trace` (4) | 0 each |
| `npm test --` `tests/view/map-lines`, `maps-screen`, `catalog-lines`, `map-catalog`, `maps-record` | 1 each (1, 1, 6, 4, 7 failing); on a worktree of `cff31917` the same failing tests by name: none is this slice's |
| `npm test -- tests/invariants/` `test_minute_span_split.py`, `test_simulation_inputs.py`, `test_walk_target.py`, `test_exploring_reveal.py` | 1 each before its change, 0 after; on the base 0 each |
| `npm test -- tests/invariants/` `test_walk_feasibility.py`, `test_map_run_layout.py`, `test_move_reach.py`, `test_terrain_drawing_numbers.py`, `test_streak_program_change.py`, `test_action_in_progress.py`, `test_map_run_repeatability.py`, `test_restart_seed.py` | 0 each |
| `python -B .the-way/elements/common/foundation_check.py` | 1, 5 errors, all „the quotation stands in no binding sentence of `D-188`” (`tests/view/end-window.test.mjs:634`, `maps-screen.test.mjs:976`, `run-header.test.mjs:383`, `trip.test.mjs:157`, `:158`), left to other slices by the handoff; nothing on D-388 |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 (0 error, 0 warn) |
| `npx prettier --check` on the changed TS/JS files, `npx eslint` on them, `ruff format --check` and `ruff check` on the changed Python files | 0 each (`prettier` on the glob `tests/sim/*.mjs` also warned about `tests/sim/actions.test.mjs`, which this slice does not touch) |

No single command ran longer than 15 minutes. The longest: the full ladder on 1-500, 8 min 44 s on 18 threads; the five comparisons, run one after another by one script, 20 min together (2.5 to 6.5 min each). Each counts on threads (`--jobs 18`).

## Own-work check

- **Requirement judged most likely unmet:** answer 5 a's measurement of Pustkowie „programem z Otulem (z gałęziami Otula) i programem z wniesionym drewnem (z „Czystym płomieniem”)”: the branches are bought only as far as the practice of the maps before Pustkowie reaches, and my change altered the best programs and so the practice of five maps before it (Slice 14's concern 2: „Czysty płomień” needed 14 of Płomyk practice and had 16).
- **Check:** `node .runs/task-cycles/sciany-drabiny/reports/executor-17-probe-ownwork.mjs` after a build (Slice 14's probe on 18 threads): the mode `progression` on the game's data, seeds 1-500, the practice before Pustkowie and the ranks `skillsFor` buys for P22 and P33; it prints the best program of each map before Pustkowie too.
- **Showed:** exit 0, 3 min 29 s (`executor-17-probe-ownwork.log`): practice `flameSpell` 23, `wrapSpell` 45; `wastelandCleanFlame` holds `cleanFlame` 1; `wastelandWrap` holds `longerWrap` 2 and `cheaperWrap` 1; best of Las — wyręb `forestClearcutMaker` 98.8 %. The requirement is met.
- A second reading on the same requirement set: the tuning seeds 1-100 (C19) for every check — the 1-100 ladder above; Las — wyręb fails there (concern 1).

## Walk through the running product

The change alters what the cards and the catalog of the screen Mapy show for Las, Las — głębiej, II, III, IV, Las — wyręb and Pustkowie, and how those maps play. Windows 11, Git Bash; the browser of `playwright-cli` 0.1.22, page area 1280 × 720; local start of `npm run local` at `https://127.0.0.1:49337`; made-up account `walk17@example.test`; a state composed by `executor-17-probe-walk-compose.mjs` (Las — głębiej IV and the maps before it solved, one character „Agent”), sent by the page's own save request (`200 {"revision":1}`): a walk aid, not a state reached by play. The cards were read by the page's text (`executor-17-probe-walk-cards.txt`).

| Case | By what | Verdict |
|---|---|---|
| The card of Las gives berries „≈ 6 z 16 kafelków · po 8 · +1 co 40 min” and the rest as before | page text of `#/mapy/forest`, and a screenshot | pass |
| Las — głębiej „≈ 9 z 25” (0.35 × 25 = 8.75), wolf 1 % and 180 min unchanged | page text | pass |
| II „≈ 8 z 25” (7.5), III „≈ 6 z 25” (6.25), IV „≈ 8 z 25” (7.5); their wolves and streaks unchanged | page text | pass |
| Las — wyręb: „Piętnaście godzin … i sześć pokonanych wilków.”, passa 15 h, „900 minut … oraz sześć pokonanych napaści wilka”, „bez ognia 30 min — otoczenie 4 °C” (2 / (0.002 × 33) = 30.3), berries „≈ 13 z 25 · nie odnawia się” | page text and a screenshot | pass |
| Pustkowie: passa 8 h, „480 minut …”, „Osiem godzin bez jednej zmiany programu, na mrozie i bez jednego patyka.”, „wnosisz najwyżej 10” | page text | pass |
| The catalog rows: „Las — wyręb 15 h · 6 do pokonania · bez ognia 30 min”, „Pustkowie 8 h · ⊘ wnosisz 10 · bez ognia 31 min” | page text | pass |
| side observation | console (`playwright-cli console error`: 0 messages), the screen | no error; the line „Coś w grze się zepsuło” absent |

Screenshots, published by D-418 and D-419 to `mariusznazar/screenshots`, branch `loop2/sciany-drabiny`, commit `1228eead34cd3ec4d1bd5a63c526a1fcb4fae143`:

![Card of the map Las — wyręb at 4 °C with its streak of 900 minutes](https://github.com/mariusznazar/screenshots/blob/1228eead34cd3ec4d1bd5a63c526a1fcb4fae143/loop2/sciany-drabiny/card-wyreb-4C-900.png?raw=true)

![Card of the map Las with berries on about 6 of 16 tiles](https://github.com/mariusznazar/screenshots/blob/1228eead34cd3ec4d1bd5a63c526a1fcb4fae143/loop2/sciany-drabiny/card-las-berries-035.png?raw=true)

**What I did not check:** a map run on any of the changed maps in the browser (how often berries lie is a matter of seeds, which `test_map_run_tiles.py`, `layout.test.mjs` and the measurement hold; a solved run of 480 to 900 game minutes); the phone layout (no layout changed); the card of Martwa strefa (only a comment changed). **Errors outside the task's scope:** none found on the screens walked. No requirement of my slice is left to a later slice.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| Las: density of berries 0.35. Measured on Las alone with every program (seeds 1-500, the character of Skraj lasu / Las's own): 0.5 100 / 100; 0.4 99.8 / 100; **0.35 99.6 / 100** (1-100: 98 / 100); 0.3 99.4 / 99.8 | A lower stock or slower renewal, which keeps the layouts: stock 3 renew 60 99.4 / 100, stock 2 renew 40 99.4 / 100, stock 4 renew 80 99.8 / 100, but none fails on 1-100 (every pair of stock 3-5 and renew 40-80: 100 % on 1-100). Temperature 7 °C: 100 / 100. 0.3: Las's own share falls too, so głębiej and Pustkowie would have to be harder | The layout of every seed of Las changed, so tests that named seeds changed (above) |
| Las — głębiej: the same 0.35, so D-388's „resources of both maps” stays one sentence; its rungs take it | Its wolf (D-142 names 0.01 and 180, with tests of minutes 181 and E+91) | none found |
| The rungs by berries in their rows: II 0.3, III 0.25, IV 0.3 (seeds 1-500: II 99 vs 99.8, III 98.2 vs 99.4, IV 97.2 vs 98.2) | The wolves of II (0.012/150, 0.01/120, 0.012/120, 0.015/120 gave 99, 98, 99, 97 % on 1-100 against głębiej's 99: noisy); all three at 0.3 (III 99.6 vs II 99.4, no); III and IV at 0.25 (IV's own 97.8 %, too low for Las — wyręb under it) | IV holds more berries than III, though more wolves |
| Las — wyręb: 4 °C and a streak of 900 (P36 98.8 %, P37 93.4 %, P38 94.8 %) | Every hardening at 7 °C made P37 best (7 beaten attacks: P36 99 / P37 99.8; wolf 0.012: 99.4 / 99.8; streak 900: 99.4 / 99.8; step 6: 99.2 / 99.6); lower berries made P37 best (0.35: 94 / 99 on 1-100); 3 °C: 94.0 / 93.8, one seed; 4 °C with 7 beaten attacks (98.4 / 93.8) passed in my first full ladder but the maker's runs no longer brought out 7 berries with the tunic, so Zbocze — grań fell to 40.4 %; 4 °C alone 99.6 %, above IV's 99.2 % | Concern 1 |
| Pustkowie: streak 480, the predecessor game's (with Las's character: 99.8 % on 1-500, 99 % on 1-100) | Temperature: -3 °C 99.6 % on 1-500 but 100 % on 1-100, -4 °C 98 % on 1-100, -6 °C 52 %, -8 °C 2 %: a cliff; streaks 300, 360, 420: still 100 % for P36; carry-in cap 4: 100 % | One margin seed (concern 2) |
| Tuning on seeds 1-500 where 1-100 could not show a difference (Las variants by stock, Las — wyręb), and on 1-100 where it could (Las's density, the rungs, Pustkowie) | Tuning on 1-100 alone, as C19 gives | The choice of Las — wyręb is tuned to the reported seeds |
| Tests that named a seed or moment of Las take another one, found by a probe; the control of `test_walk_target.py` looks over all its moments | Changing the layout contract or deleting the cases | none found |

## Adaptations

- *Change* lists `tests/invariants/test_map_run_tiles.py`; no stock changed, so it is unchanged and passes.
- The *Goal* asks the needs of the Pustkowie and Martwa strefa programs named in `REFERENCE_PROGRAM_NEEDS` where Slices 14-16 did not: all are named (`wastelandWrap`: `longerWrap`, `cheaperWrap`; `wastelandCleanFlame`: `cleanFlame`); `deadZoneClubAndBandages` has no entry: the branch it uses, „Ucisk”, opens an action, which the instrument buys without a name, and it wears nothing it does not make, so I added nothing.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-142 (whole), to see whether the wolf of Las — głębiej is named; a search of the log for numbers of Las — wyręb, the rungs and Pustkowie (none).
- `.the-way/elements/decisions/skill/SKILL.md`, `decide_entry.md`, `read.md`, `template.md` (fields, binding sentences, changing a decision, verification), `elements/common/way_of_working.md`, `task-cycle/skill/foundation_step.md`, `task-cycle/change/walkthrough.md`, `ui_check.md`: the foundation step and the walk.
- Simulation: `spells.ts`, `body.ts`, `data/balance.ts`, `data/actions.ts` (spells), `data/skills.ts` (branches), `data/creatures.ts`, `data/items.ts` (berry, tunic, carrier), `layout.ts`, `map-card.ts` (`expectedTiles`), `view/map-lines.ts`; instrument: `balance/progression.mjs`, `overlay.mjs`, parts of `cli.mjs`, `engine.mjs`.
- Reports of Slices 14, 15 (second) and 16 and Slice 15's lab and Slice 14's own-work probe, which the handoff allows.
- Tests read to change them: those of *Tests changed*; `tests/sim/judging.test.mjs`, `loop.test.mjs`, `saved-game-suppression.test.mjs` helpers in part.

## Working copies

- `.runs/executor-17/`: the lab and job scripts, overlays, probe scripts, logs and outputs, the walk's composer; a worktree of the base at `.runs/executor-17/base` with a junction to the worktree's `node_modules` (the junction removed with `rmdir`, the worktree with `git worktree remove --force`, then `git worktree prune`). Removed whole.
- `.playwright-cli/`: the composed state, the send file, the scripts of the walk and the screenshots. Removed whole. The local start was ended with `npm run local:stop` („Local starts stopped: 1”); its database under `.runs/local-start/` is the product's own. The browser was closed.
- `.runs/screenshots/`: the clone of the screenshots repository. Removed whole.
- `tests/invariants/__pycache__/`, made by my reading of a test's programs with Python: removed.
- Kept beside this report: `executor-17-probe-ladder-500.md`, `-ladder-100.md`, `-comparisons-500.md`, `-ownwork.mjs`, `-ownwork.log`, `-lab.mjs` (`node <copy in .runs/executor-17>/lab.mjs --maps <ids> --ladder <ids> --seeds 1-100 --overlay <files> --capture <map> --out <file>`), `-jobs.mjs` (`--base <capture> --programs <ids> --variants "name=files;…" --seeds … --out …`), `-stock.mjs`, `-tuning.txt` (the sweeps behind *Choices*), `-seeds.txt` (the probes that found the new seeds and moments of the tests, and the generator check of the golden layout), `-walk-compose.mjs`, `-walk-cards.txt`. The scripts import `../../balance/…`, so they run from a directory two levels under the worktree's root.
- I put no file into the session's scratch directory or the system's temporary directory; the harness keeps the output of background commands there by itself, and the existing tests make and remove their own temporary directories.

## Other places that state what changed

Searched the repository without `.the-way`, `.runs`, `dist` and `node_modules` for the old numbers and texts: „196 minut”, „196 game minutes”, „streak of 196”, „Trzy godziny i szesnaście”, „780 minut”, „780 game”, „Trzynaście godzin”, „berries 0.5”, „density: 0.5, stock: 8, renewMinutes: 40”, „≈ 8 z 16”, „those of Las”, the moments `1760000800000` / `1_760_000_800_000` and the seed `1946377216`; and `foundations/`, `.claude/`, `.agents/`, `guidelines/` for Las — wyręb, the rungs and Pustkowie with their numbers.

- Changed, in my *Change*: `src/browser/sim/data/maps.ts` — the comments of Las — wyręb (its air of 4 °C), Pustkowie (its streak, the predecessor game's) and Martwa strefa (its berries against those of Las); `foundations/decisions.md` — D-388; `tests/sim/reference-programs.mjs` — the comment of `slopeStoneKeeper`.
- Changed outside my *Change*, as the handoff allows for a test that held a changed number: the tests of *Tests changed*.
- Not changed, still true: `tests/sim/saved-game-suppression.test.mjs` comment of `COMPLETING` (seed 2 still completes on Pustkowie, probed); the other uses of `1760000800000` in `tests/sim/catch-up.test.mjs`, `judging-record.test.mjs`, `tests/invariants/test_walk_feasibility.py` (they pass); D-397's and D-448's *Rationale* figures of Las (measurements of their day); D-438's *Rejected* figures of Pustkowie.
- Named, not changed, **outside my *Change***, as earlier slices named: `.claude/skills/loop2-balance/SKILL.md:121` and `.agents/skills/loop2-balance/SKILL.md:121` say „35 programs”; there are 40. Section „Timing” of both says a run of `progression` over every map has no measured time; here 8 min 44 s on seeds 1-500 and 4 min 50 s on 1-100, 18 threads, 40 programs.

## Unread material

none — `guidelines/testing.md` read whole in four parts.

## Searches not found or unclear

- The handoff's C19 („Tune on seeds 1-100, report on 1-500”) and the check, which the *Checks* set on seeds 1-500: for Las — wyręb no variant I found is harder on both seed sets while the maker stays its best program and brings out what the walls after it need.
- The *Goal* names „Martwa strefa measured with its program with the club”: the reference programs hold two that strike with the club there, `deadZoneClubAndBandages` (written for the map) and `forestLairClub` (the map's best); I made the first the thing program and named the second a holder, and give both figures.
- No card of the game states how many berries a map run actually lays; the walk read the card's expected count only.

## Appendix: the full measurement on seeds 1-500, word for word

| Map | Program | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Skraj lasu | P1 | 0 % | — | cold 497, hunger 3 | 0 |
| Skraj lasu | P2 | 16.8 % | 840 | hunger 415, cold 1 | 0 |
| Skraj lasu | P3 | 96.4 % | 975 | cold 17, hunger 1 | 0 |
| Skraj lasu | P4 | 97 % | 712 | cold 15 | 0 |
| Skraj lasu | P5 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P6 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P7 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P8 | 96.4 % | 975 | cold 17, hunger 1 | 0 |
| Skraj lasu | P9 | 97 % | 712 | cold 15 | 0 |
| Skraj lasu | P10 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P11 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P12 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P13 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P14 | 0 % | — | hunger 499, cold 1 | 0 |
| Skraj lasu | P15 | 0 % | — | hunger 499, cold 1 | 0 |
| Skraj lasu | P16 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P17 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P18 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P19 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P20 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P21 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P22 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P23 | 97.4 % | 733 | cold 13 | 0 |
| Skraj lasu | P24 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P25 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P26 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P27 | 100 % | 480 | none | 0 |
| Skraj lasu | P28 | 94.6 % | 754 | cold 27 | 0 |
| Skraj lasu | P29 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P30 | 0 % | — | cold 500 | 0 |
| Skraj lasu | P31 | 100 % | 480 | none | 0 |
| Skraj lasu | P32 | 100 % | 480 | none | 0 |
| Skraj lasu | P33 | 100 % | 480 | none | 0 |
| Skraj lasu | P34 | 100 % | 480 | none | 0 |
| Skraj lasu | P35 | 100 % | 480 | none | 0 |
| Skraj lasu | P36 | 100 % | 480 | none | 0 |
| Skraj lasu | P37 | 100 % | 480 | none | 0 |
| Skraj lasu | P38 | 100 % | 480 | none | 0 |
| Skraj lasu | P39 | 100 % | 480 | none | 0 |
| Skraj lasu | P40 | 100 % | 480 | none | 0 |
| Las | P1 | 0 % | — | cold 499, hunger 1 | 0 |
| Las | P2 | 6 % | 823 | hunger 320, cold 150 | 0 |
| Las | P3 | 36.2 % | 900 | hunger 251, cold 67 | 1 |
| Las | P4 | 53.8 % | 754 | cold 231 | 0 |
| Las | P5 | 46 % | 775 | cold 270 | 0 |
| Las | P6 | 84 % | 591 | cold 80 | 0 |
| Las | P7 | 84.2 % | 591 | cold 79 | 0 |
| Las | P8 | 36.2 % | 900 | hunger 251, cold 67 | 1 |
| Las | P9 | 84.4 % | 480 | cold 78 | 0 |
| Las | P10 | 96.8 % | 586 | cold 16 | 0 |
| Las | P11 | 46 % | 775 | cold 270 | 0 |
| Las | P12 | 0 % | — | cold 500 | 0 |
| Las | P13 | 0 % | — | cold 492, hunger 8 | 0 |
| Las | P14 | 0 % | — | hunger 350, cold 150 | 0 |
| Las | P15 | 0 % | — | hunger 351, cold 149 | 0 |
| Las | P16 | 0 % | — | cold 500 | 0 |
| Las | P17 | 84 % | 591 | cold 80 | 0 |
| Las | P18 | 84 % | 591 | cold 80 | 0 |
| Las | P19 | 47.6 % | 643 | cold 261, hunger 1 | 0 |
| Las | P20 | 84 % | 591 | cold 80 | 0 |
| Las | P21 | 0 % | — | cold 500 | 0 |
| Las | P22 | 0 % | — | cold 500 | 0 |
| Las | P23 | 84.2 % | 591 | cold 79 | 0 |
| Las | P24 | 96.8 % | 586 | cold 16 | 0 |
| Las | P25 | 90.6 % | 480 | hunger 27, cold 19 | 1 |
| Las | P26 | 93.6 % | 617 | cold 31, hunger 1 | 0 |
| Las | P27 | 97.6 % | 480 | hunger 5, cold 7 | 0 |
| Las | P28 | 96.8 % | 586 | cold 16 | 0 |
| Las | P29 | 0 % | — | cold 500 | 0 |
| Las | P30 | 85.6 % | 480 | cold 22, hunger 49 | 1 |
| Las | P31 | 99.4 % | 480 | cold 3 | 0 |
| Las | P32 | 100 % | 480 | none | 0 |
| Las | P33 | 100 % | 480 | none | 0 |
| Las | P34 | 100 % | 480 | none | 0 |
| Las | P35 | 100 % | 480 | none | 0 |
| Las | P36 | 100 % | 480 | none | 0 |
| Las | P37 | 100 % | 480 | none | 0 |
| Las | P38 | 100 % | 480 | none | 0 |
| Las | P39 | 100 % | 480 | none | 0 |
| Las | P40 | 75.6 % | 480 | cold 122 | 0 |
| Las — głębiej | P1 | 0 % | — | combat 382, cold 118 | 0 |
| Las — głębiej | P2 | 0 % | — | combat 277, cold 88, hunger 135 | 0 |
| Las — głębiej | P3 | 0 % | — | combat 356, cold 41, hunger 103 | 0 |
| Las — głębiej | P4 | 0 % | — | combat 361, cold 139 | 0 |
| Las — głębiej | P5 | 0 % | — | combat 357, cold 143 | 0 |
| Las — głębiej | P6 | 0 % | — | combat 428, cold 71, hunger 1 | 0 |
| Las — głębiej | P7 | 0 % | — | combat 429, cold 70, hunger 1 | 0 |
| Las — głębiej | P8 | 2 % | 865 | cold 112, combat 223, hunger 155 | 0 |
| Las — głębiej | P9 | 26 % | 586 | cold 262, combat 108 | 0 |
| Las — głębiej | P10 | 80.4 % | 654 | cold 54, combat 44 | 0 |
| Las — głębiej | P11 | 1 % | 852 | cold 341, combat 154 | 0 |
| Las — głębiej | P12 | 0 % | — | combat 160, cold 340 | 0 |
| Las — głębiej | P13 | 0 % | — | cold 378, combat 122 | 0 |
| Las — głębiej | P14 | 0 % | — | combat 252, cold 113, hunger 135 | 0 |
| Las — głębiej | P15 | 0 % | — | combat 395, cold 59, hunger 46 | 0 |
| Las — głębiej | P16 | 0 % | — | combat 160, cold 340 | 0 |
| Las — głębiej | P17 | 0 % | — | combat 428, cold 71, hunger 1 | 0 |
| Las — głębiej | P18 | 0 % | — | combat 428, cold 71, hunger 1 | 0 |
| Las — głębiej | P19 | 0 % | — | combat 348, cold 151, hunger 1 | 0 |
| Las — głębiej | P20 | 0 % | — | combat 428, cold 71, hunger 1 | 0 |
| Las — głębiej | P21 | 0 % | — | cold 385, combat 115 | 0 |
| Las — głębiej | P22 | 0 % | — | combat 374, cold 126 | 0 |
| Las — głębiej | P23 | 0 % | — | combat 428, cold 71, hunger 1 | 0 |
| Las — głębiej | P24 | 80.4 % | 654 | cold 54, combat 44 | 0 |
| Las — głębiej | P25 | 17.6 % | 1285 | cold 138, hunger 137, combat 137 | 0 |
| Las — głębiej | P26 | 62.4 % | 680 | cold 99, combat 89 | 0 |
| Las — głębiej | P27 | 0 % | — | combat 497, hunger 2, cold 1 | 0 |
| Las — głębiej | P28 | 82 % | 654 | cold 44, combat 46 | 0 |
| Las — głębiej | P29 | 0 % | — | cold 389, combat 111 | 0 |
| Las — głębiej | P30 | 16 % | 1435 | cold 168, hunger 135, combat 117 | 0 |
| Las — głębiej | P31 | 99 % | 548 | combat 4, cold 1 | 0 |
| Las — głębiej | P32 | 99.8 % | 562 | cold 1 | 0 |
| Las — głębiej | P33 | 0 % | — | combat 500 | 0 |
| Las — głębiej | P34 | 98.6 % | 542 | cold 3, combat 4 | 0 |
| Las — głębiej | P35 | 0 % | — | cold 3, combat 1 | 496 |
| Las — głębiej | P36 | 98 % | 581 | cold 8, combat 2 | 0 |
| Las — głębiej | P37 | 99.8 % | 611 | cold 1 | 0 |
| Las — głębiej | P38 | 99.8 % | 540 | cold 1 | 0 |
| Las — głębiej | P39 | 99.8 % | 540 | cold 1 | 0 |
| Las — głębiej | P40 | 64.6 % | 611 | cold 158, combat 19 | 0 |
| Las — wataha | P1 | 0 % | — | combat 485, cold 15 | 0 |
| Las — wataha | P2 | 0 % | — | combat 456, cold 17, hunger 27 | 0 |
| Las — wataha | P3 | 0 % | — | combat 474, cold 12, hunger 14 | 0 |
| Las — wataha | P4 | 0 % | — | combat 479, cold 21 | 0 |
| Las — wataha | P5 | 0 % | — | combat 485, cold 15 | 0 |
| Las — wataha | P6 | 0 % | — | combat 498, cold 2 | 0 |
| Las — wataha | P7 | 0 % | — | combat 498, cold 2 | 0 |
| Las — wataha | P8 | 0 % | — | cold 205, combat 236, hunger 59 | 0 |
| Las — wataha | P9 | 32.6 % | 972 | cold 192, combat 145 | 0 |
| Las — wataha | P10 | 45 % | 1018 | cold 24, combat 251 | 0 |
| Las — wataha | P11 | 0 % | — | combat 166, cold 334 | 0 |
| Las — wataha | P12 | 0 % | — | cold 411, combat 89 | 0 |
| Las — wataha | P13 | 0 % | — | combat 284, cold 216 | 0 |
| Las — wataha | P14 | 0 % | — | combat 447, cold 26, hunger 27 | 0 |
| Las — wataha | P15 | 0 % | — | combat 488, cold 9, hunger 3 | 0 |
| Las — wataha | P16 | 0 % | — | combat 426, cold 74 | 0 |
| Las — wataha | P17 | 0 % | — | combat 498, cold 2 | 0 |
| Las — wataha | P18 | 0 % | — | combat 498, cold 2 | 0 |
| Las — wataha | P19 | 0 % | — | combat 480, cold 20 | 0 |
| Las — wataha | P20 | 0 % | — | combat 498, cold 2 | 0 |
| Las — wataha | P21 | 0 % | — | combat 149, cold 351 | 0 |
| Las — wataha | P22 | 0 % | — | combat 483, cold 17 | 0 |
| Las — wataha | P23 | 0 % | — | combat 498, cold 2 | 0 |
| Las — wataha | P24 | 45 % | 1018 | cold 24, combat 251 | 0 |
| Las — wataha | P25 | 4.4 % | 1095 | hunger 64, combat 288, cold 126 | 0 |
| Las — wataha | P26 | 25.4 % | 1018 | combat 319, cold 54 | 0 |
| Las — wataha | P27 | 0 % | — | combat 500 | 0 |
| Las — wataha | P28 | 46.6 % | 1015 | cold 19, combat 248 | 0 |
| Las — wataha | P29 | 0 % | — | combat 152, cold 348 | 0 |
| Las — wataha | P30 | 2.4 % | 1108 | cold 124, combat 281, hunger 83 | 0 |
| Las — wataha | P31 | 93.6 % | 963 | combat 32 | 0 |
| Las — wataha | P32 | 39.6 % | 1042 | cold 37, combat 263, hunger 2 | 0 |
| Las — wataha | P33 | 0 % | — | combat 500 | 0 |
| Las — wataha | P34 | 62.4 % | 1011 | combat 143, cold 45 | 0 |
| Las — wataha | P35 | 0 % | — | combat 107, cold 9 | 384 |
| Las — wataha | P36 | 57.8 % | 1026 | combat 144, cold 67 | 0 |
| Las — wataha | P37 | 56 % | 1034 | cold 67, combat 153 | 0 |
| Las — wataha | P38 | 54.6 % | 1026 | combat 186, cold 41 | 0 |
| Las — wataha | P39 | 54.6 % | 1026 | combat 186, cold 41 | 0 |
| Las — wataha | P40 | 49 % | 1073 | cold 186, combat 69 | 0 |
| Las — głębiej II | P1 | 0 % | — | combat 387, cold 113 | 0 |
| Las — głębiej II | P2 | 0 % | — | combat 331, cold 66, hunger 103 | 0 |
| Las — głębiej II | P3 | 0 % | — | combat 372, cold 35, hunger 93 | 0 |
| Las — głębiej II | P4 | 0 % | — | combat 379, cold 121 | 0 |
| Las — głębiej II | P5 | 0 % | — | combat 370, cold 130 | 0 |
| Las — głębiej II | P6 | 0 % | — | combat 423, cold 76, hunger 1 | 0 |
| Las — głębiej II | P7 | 0 % | — | combat 423, cold 76, hunger 1 | 0 |
| Las — głębiej II | P8 | 0.6 % | 1210 | combat 192, cold 142, hunger 163 | 0 |
| Las — głębiej II | P9 | 22.4 % | 760 | cold 268, combat 120 | 0 |
| Las — głębiej II | P10 | 69.6 % | 777 | cold 85, combat 67 | 0 |
| Las — głębiej II | P11 | 0.2 % | 877 | cold 357, combat 142 | 0 |
| Las — głębiej II | P12 | 0 % | — | combat 237, cold 263 | 0 |
| Las — głębiej II | P13 | 0 % | — | cold 400, combat 100 | 0 |
| Las — głębiej II | P14 | 0 % | — | combat 314, cold 83, hunger 103 | 0 |
| Las — głębiej II | P15 | 0 % | — | combat 422, cold 48, hunger 30 | 0 |
| Las — głębiej II | P16 | 0 % | — | combat 257, cold 243 | 0 |
| Las — głębiej II | P17 | 0 % | — | combat 423, cold 76, hunger 1 | 0 |
| Las — głębiej II | P18 | 0 % | — | combat 423, cold 76, hunger 1 | 0 |
| Las — głębiej II | P19 | 0 % | — | combat 363, cold 136, hunger 1 | 0 |
| Las — głębiej II | P20 | 0 % | — | combat 423, cold 76, hunger 1 | 0 |
| Las — głębiej II | P21 | 0 % | — | cold 418, combat 82 | 0 |
| Las — głębiej II | P22 | 0 % | — | combat 497, cold 3 | 0 |
| Las — głębiej II | P23 | 0 % | — | combat 423, cold 76, hunger 1 | 0 |
| Las — głębiej II | P24 | 69.6 % | 777 | cold 85, combat 67 | 0 |
| Las — głębiej II | P25 | 12.2 % | 1317 | cold 129, hunger 148, combat 162 | 0 |
| Las — głębiej II | P26 | 49.6 % | 809 | cold 139, combat 113 | 0 |
| Las — głębiej II | P27 | 0 % | — | combat 496, hunger 2, cold 2 | 0 |
| Las — głębiej II | P28 | 71.2 % | 777 | cold 75, combat 69 | 0 |
| Las — głębiej II | P29 | 0 % | — | cold 413, combat 87 | 0 |
| Las — głębiej II | P30 | 9.2 % | 1498 | cold 132, combat 144, hunger 178 | 0 |
| Las — głębiej II | P31 | 98.4 % | 773 | cold 5, combat 3 | 0 |
| Las — głębiej II | P32 | 99.4 % | 825 | cold 2, combat 1 | 0 |
| Las — głębiej II | P33 | 0 % | — | combat 500 | 0 |
| Las — głębiej II | P34 | 98.2 % | 746 | cold 7, combat 2 | 0 |
| Las — głębiej II | P35 | 0 % | — | combat 4, cold 5 | 491 |
| Las — głębiej II | P36 | 96.6 % | 799 | combat 6, cold 11 | 0 |
| Las — głębiej II | P37 | 99.4 % | 847 | cold 3 | 0 |
| Las — głębiej II | P38 | 99.2 % | 741 | hunger 1, cold 3 | 0 |
| Las — głębiej II | P39 | 99.2 % | 741 | hunger 1, cold 3 | 0 |
| Las — głębiej II | P40 | 56.4 % | 781 | cold 187, combat 30, hunger 1 | 0 |
| Las — głębiej III | P1 | 0 % | — | combat 434, cold 66 | 0 |
| Las — głębiej III | P2 | 0 % | — | combat 396, cold 46, hunger 58 | 0 |
| Las — głębiej III | P3 | 0 % | — | combat 419, cold 21, hunger 60 | 0 |
| Las — głębiej III | P4 | 0 % | — | combat 425, cold 75 | 0 |
| Las — głębiej III | P5 | 0 % | — | combat 425, cold 75 | 0 |
| Las — głębiej III | P6 | 0 % | — | combat 449, cold 50, hunger 1 | 0 |
| Las — głębiej III | P7 | 0 % | — | combat 449, cold 50, hunger 1 | 0 |
| Las — głębiej III | P8 | 0.2 % | 966 | cold 160, combat 205, hunger 134 | 0 |
| Las — głębiej III | P9 | 18.6 % | 880 | combat 127, cold 280 | 0 |
| Las — głębiej III | P10 | 49 % | 841 | cold 131, combat 124 | 0 |
| Las — głębiej III | P11 | 0 % | — | cold 383, combat 117 | 0 |
| Las — głębiej III | P12 | 0 % | — | cold 339, combat 161 | 0 |
| Las — głębiej III | P13 | 0 % | — | combat 116, cold 384 | 0 |
| Las — głębiej III | P14 | 0 % | — | combat 389, cold 53, hunger 58 | 0 |
| Las — głębiej III | P15 | 0 % | — | combat 461, cold 29, hunger 10 | 0 |
| Las — głębiej III | P16 | 0 % | — | combat 356, cold 144 | 0 |
| Las — głębiej III | P17 | 0 % | — | combat 449, cold 50, hunger 1 | 0 |
| Las — głębiej III | P18 | 0 % | — | combat 449, cold 50, hunger 1 | 0 |
| Las — głębiej III | P19 | 0 % | — | combat 411, cold 88, hunger 1 | 0 |
| Las — głębiej III | P20 | 0 % | — | combat 449, cold 50, hunger 1 | 0 |
| Las — głębiej III | P21 | 0 % | — | cold 439, combat 61 | 0 |
| Las — głębiej III | P22 | 0 % | — | combat 497, cold 3 | 0 |
| Las — głębiej III | P23 | 0 % | — | combat 449, cold 50, hunger 1 | 0 |
| Las — głębiej III | P24 | 49 % | 841 | cold 131, combat 124 | 0 |
| Las — głębiej III | P25 | 6.8 % | 1306 | cold 117, combat 185, hunger 164 | 0 |
| Las — głębiej III | P26 | 31.4 % | 863 | cold 185, combat 158 | 0 |
| Las — głębiej III | P27 | 0 % | — | combat 498, cold 2 | 0 |
| Las — głębiej III | P28 | 52.8 % | 833 | cold 119, combat 117 | 0 |
| Las — głębiej III | P29 | 0 % | — | cold 438, combat 62 | 0 |
| Las — głębiej III | P30 | 3.2 % | 1430 | combat 195, cold 111, hunger 178 | 0 |
| Las — głębiej III | P31 | 93 % | 874 | combat 12, cold 21, hunger 2 | 0 |
| Las — głębiej III | P32 | 96.8 % | 1000 | combat 4, cold 8, hunger 4 | 0 |
| Las — głębiej III | P33 | 0 % | — | combat 500 | 0 |
| Las — głębiej III | P34 | 94.8 % | 837 | cold 23, combat 3 | 0 |
| Las — głębiej III | P35 | 0 % | — | cold 20, combat 4, hunger 1 | 475 |
| Las — głębiej III | P36 | 90.2 % | 889 | combat 13, hunger 2, cold 34 | 0 |
| Las — głębiej III | P37 | 96.4 % | 929 | cold 14, combat 4 | 0 |
| Las — głębiej III | P38 | 98.2 % | 841 | combat 1, cold 7, hunger 1 | 0 |
| Las — głębiej III | P39 | 98.2 % | 841 | combat 1, cold 7, hunger 1 | 0 |
| Las — głębiej III | P40 | 46.8 % | 876 | cold 219, combat 47 | 0 |
| Las — głębiej IV | P1 | 0 % | — | combat 460, cold 40 | 0 |
| Las — głębiej IV | P2 | 0 % | — | combat 432, cold 35, hunger 33 | 0 |
| Las — głębiej IV | P3 | 0 % | — | combat 449, cold 15, hunger 36 | 0 |
| Las — głębiej IV | P4 | 0 % | — | combat 452, cold 48 | 0 |
| Las — głębiej IV | P5 | 0 % | — | combat 457, cold 43 | 0 |
| Las — głębiej IV | P6 | 0 % | — | combat 472, cold 28 | 0 |
| Las — głębiej IV | P7 | 0 % | — | combat 472, cold 28 | 0 |
| Las — głębiej IV | P8 | 0 % | — | combat 196, cold 204, hunger 100 | 0 |
| Las — głębiej IV | P9 | 19.8 % | 925 | cold 254, combat 147 | 0 |
| Las — głębiej IV | P10 | 43.8 % | 897 | cold 85, combat 196 | 0 |
| Las — głębiej IV | P11 | 0 % | — | combat 116, cold 384 | 0 |
| Las — głębiej IV | P12 | 0 % | — | cold 395, combat 105 | 0 |
| Las — głębiej IV | P13 | 0 % | — | combat 220, cold 280 | 0 |
| Las — głębiej IV | P14 | 0 % | — | combat 429, cold 38, hunger 33 | 0 |
| Las — głębiej IV | P15 | 0 % | — | combat 475, cold 22, hunger 3 | 0 |
| Las — głębiej IV | P16 | 0 % | — | combat 401, cold 99 | 0 |
| Las — głębiej IV | P17 | 0 % | — | combat 472, cold 28 | 0 |
| Las — głębiej IV | P18 | 0 % | — | combat 472, cold 28 | 0 |
| Las — głębiej IV | P19 | 0 % | — | combat 448, cold 52 | 0 |
| Las — głębiej IV | P20 | 0 % | — | combat 472, cold 28 | 0 |
| Las — głębiej IV | P21 | 0 % | — | combat 84, cold 416 | 0 |
| Las — głębiej IV | P22 | 0 % | — | combat 499, cold 1 | 0 |
| Las — głębiej IV | P23 | 0 % | — | combat 472, cold 28 | 0 |
| Las — głębiej IV | P24 | 43.8 % | 897 | cold 85, combat 196 | 0 |
| Las — głębiej IV | P25 | 2.6 % | 1255 | combat 254, cold 122, hunger 111 | 0 |
| Las — głębiej IV | P26 | 26.4 % | 899 | cold 126, combat 242 | 0 |
| Las — głębiej IV | P27 | 0 % | — | combat 500 | 0 |
| Las — głębiej IV | P28 | 46 % | 897 | cold 76, combat 194 | 0 |
| Las — głębiej IV | P29 | 0 % | — | combat 87, cold 413 | 0 |
| Las — głębiej IV | P30 | 1.2 % | 1276 | cold 119, combat 231, hunger 144 | 0 |
| Las — głębiej IV | P31 | 95.4 % | 906 | cold 10, hunger 2, combat 11 | 0 |
| Las — głębiej IV | P32 | 87.8 % | 1047 | cold 29, combat 21, hunger 11 | 0 |
| Las — głębiej IV | P33 | 0 % | — | combat 500 | 0 |
| Las — głębiej IV | P34 | 96.2 % | 875 | combat 8, cold 11 | 0 |
| Las — głębiej IV | P35 | 0 % | — | combat 30, cold 13 | 457 |
| Las — głębiej IV | P36 | 97.4 % | 909 | combat 7, hunger 6 | 0 |
| Las — głębiej IV | P37 | 99.2 % | 889 | combat 4 | 0 |
| Las — głębiej IV | P38 | 98.4 % | 905 | hunger 6, combat 2 | 0 |
| Las — głębiej IV | P39 | 98.4 % | 905 | hunger 6, combat 2 | 0 |
| Las — głębiej IV | P40 | 56.8 % | 905 | cold 165, combat 51 | 0 |
| Las — wyręb | P1 | 0 % | — | combat 472, cold 28 | 0 |
| Las — wyręb | P2 | 0 % | — | combat 438, cold 31, hunger 31 | 0 |
| Las — wyręb | P3 | 0 % | — | combat 459, cold 22, hunger 19 | 0 |
| Las — wyręb | P4 | 0 % | — | combat 470, cold 30 | 0 |
| Las — wyręb | P5 | 0 % | — | combat 472, cold 28 | 0 |
| Las — wyręb | P6 | 0 % | — | combat 490, cold 10 | 0 |
| Las — wyręb | P7 | 0 % | — | combat 490, cold 10 | 0 |
| Las — wyręb | P8 | 0 % | — | combat 202, cold 252, hunger 46 | 0 |
| Las — wyręb | P9 | 0 % | — | cold 347, combat 153 | 0 |
| Las — wyręb | P10 | 0 % | — | cold 311, combat 189 | 0 |
| Las — wyręb | P11 | 0 % | — | combat 119, cold 381 | 0 |
| Las — wyręb | P12 | 0 % | — | combat 133, cold 262, hunger 105 | 0 |
| Las — wyręb | P13 | 0 % | — | cold 292, combat 208 | 0 |
| Las — wyręb | P14 | 0 % | — | combat 426, cold 39, hunger 35 | 0 |
| Las — wyręb | P15 | 0 % | — | combat 475, cold 22, hunger 3 | 0 |
| Las — wyręb | P16 | 0 % | — | combat 399, cold 101 | 0 |
| Las — wyręb | P17 | 0 % | — | combat 490, cold 10 | 0 |
| Las — wyręb | P18 | 0 % | — | combat 490, cold 10 | 0 |
| Las — wyręb | P19 | 0 % | — | combat 468, cold 32 | 0 |
| Las — wyręb | P20 | 0 % | — | combat 490, cold 10 | 0 |
| Las — wyręb | P21 | 0 % | — | combat 103, cold 397 | 0 |
| Las — wyręb | P22 | 0 % | — | combat 500 | 0 |
| Las — wyręb | P23 | 0 % | — | combat 490, cold 10 | 0 |
| Las — wyręb | P24 | 0 % | — | cold 311, combat 189 | 0 |
| Las — wyręb | P25 | 0 % | — | hunger 42, combat 209, cold 249 | 0 |
| Las — wyręb | P26 | 0 % | — | cold 293, combat 206, hunger 1 | 0 |
| Las — wyręb | P27 | 0 % | — | combat 500 | 0 |
| Las — wyręb | P28 | 0 % | — | combat 175, cold 325 | 0 |
| Las — wyręb | P29 | 0 % | — | combat 106, cold 394 | 0 |
| Las — wyręb | P30 | 0 % | — | hunger 98, combat 190, cold 212 | 0 |
| Las — wyręb | P31 | 0 % | — | cold 303, hunger 65, combat 132 | 0 |
| Las — wyręb | P32 | 42.2 % | 1044 | cold 190, hunger 45, combat 54 | 0 |
| Las — wyręb | P33 | 0 % | — | combat 500 | 0 |
| Las — wyręb | P34 | 81.2 % | 1090 | hunger 38, cold 26, combat 30 | 0 |
| Las — wyręb | P35 | 0 % | — | cold 91, combat 54, hunger 11 | 344 |
| Las — wyręb | P36 | 98.8 % | 1082 | combat 4, hunger 2 | 0 |
| Las — wyręb | P37 | 93.4 % | 1318 | combat 33 | 0 |
| Las — wyręb | P38 | 94.8 % | 1090 | combat 16, hunger 10 | 0 |
| Las — wyręb | P39 | 94.8 % | 1090 | combat 16, hunger 10 | 0 |
| Las — wyręb | P40 | 75.8 % | 1116 | cold 72, hunger 13, combat 36 | 0 |
| Pustkowie | P1 | 0 % | — | cold 500 | 0 |
| Pustkowie | P2 | 0 % | — | cold 500 | 0 |
| Pustkowie | P3 | 0 % | — | cold 500 | 0 |
| Pustkowie | P4 | 0 % | — | cold 500 | 0 |
| Pustkowie | P5 | 0 % | — | cold 500 | 0 |
| Pustkowie | P6 | 0 % | — | cold 500 | 0 |
| Pustkowie | P7 | 0 % | — | cold 500 | 0 |
| Pustkowie | P8 | 0 % | — | cold 500 | 0 |
| Pustkowie | P9 | 0 % | — | cold 500 | 0 |
| Pustkowie | P10 | 0 % | — | cold 500 | 0 |
| Pustkowie | P11 | 0 % | — | cold 500 | 0 |
| Pustkowie | P12 | 0 % | — | cold 500 | 0 |
| Pustkowie | P13 | 0 % | — | cold 500 | 0 |
| Pustkowie | P14 | 0 % | — | cold 500 | 0 |
| Pustkowie | P15 | 0 % | — | cold 500 | 0 |
| Pustkowie | P16 | 0 % | — | cold 500 | 0 |
| Pustkowie | P17 | 0 % | — | cold 500 | 0 |
| Pustkowie | P18 | 0 % | — | cold 500 | 0 |
| Pustkowie | P19 | 0 % | — | cold 500 | 0 |
| Pustkowie | P20 | 0 % | — | cold 500 | 0 |
| Pustkowie | P21 | 0 % | — | cold 500 | 0 |
| Pustkowie | P22 | 94.6 % | 561 | cold 27 | 0 |
| Pustkowie | P23 | 0 % | — | cold 500 | 0 |
| Pustkowie | P24 | 0 % | — | cold 500 | 0 |
| Pustkowie | P25 | 0 % | — | cold 500 | 0 |
| Pustkowie | P26 | 0 % | — | cold 500 | 0 |
| Pustkowie | P27 | 0 % | — | cold 484, hunger 16 | 0 |
| Pustkowie | P28 | 0 % | — | cold 500 | 0 |
| Pustkowie | P29 | 0 % | — | cold 500 | 0 |
| Pustkowie | P30 | 0 % | — | cold 500 | 0 |
| Pustkowie | P31 | 0 % | — | cold 481, hunger 19 | 0 |
| Pustkowie | P32 | 97.6 % | 866 | hunger 6, cold 6 | 0 |
| Pustkowie | P33 | 99.4 % | 480 | hunger 3 | 0 |
| Pustkowie | P34 | 98.6 % | 480 | cold 7 | 0 |
| Pustkowie | P35 | 98.6 % | 480 | cold 7 | 0 |
| Pustkowie | P36 | 99.8 % | 480 | hunger 1 | 0 |
| Pustkowie | P37 | 99.8 % | 480 | hunger 1 | 0 |
| Pustkowie | P38 | 99.8 % | 480 | hunger 1 | 0 |
| Pustkowie | P39 | 99.8 % | 480 | hunger 1 | 0 |
| Pustkowie | P40 | 98 % | 480 | hunger 10 | 0 |
| Pustkowie — legowisko | P1 | 0 % | — | combat 494, cold 6 | 0 |
| Pustkowie — legowisko | P2 | 0 % | — | combat 487, cold 13 | 0 |
| Pustkowie — legowisko | P3 | 0 % | — | combat 496, cold 4 | 0 |
| Pustkowie — legowisko | P4 | 0 % | — | combat 496, cold 4 | 0 |
| Pustkowie — legowisko | P5 | 0 % | — | combat 488, cold 12 | 0 |
| Pustkowie — legowisko | P6 | 0 % | — | combat 488, cold 12 | 0 |
| Pustkowie — legowisko | P7 | 0 % | — | combat 488, cold 12 | 0 |
| Pustkowie — legowisko | P8 | 0 % | — | combat 496, cold 4 | 0 |
| Pustkowie — legowisko | P9 | 0 % | — | combat 496, cold 4 | 0 |
| Pustkowie — legowisko | P10 | 0 % | — | combat 493, cold 7 | 0 |
| Pustkowie — legowisko | P11 | 0 % | — | combat 488, cold 12 | 0 |
| Pustkowie — legowisko | P12 | 0 % | — | combat 484, cold 16 | 0 |
| Pustkowie — legowisko | P13 | 0 % | — | combat 491, cold 9 | 0 |
| Pustkowie — legowisko | P14 | 0 % | — | combat 484, cold 16 | 0 |
| Pustkowie — legowisko | P15 | 0 % | — | combat 494, cold 6 | 0 |
| Pustkowie — legowisko | P16 | 0 % | — | combat 484, cold 16 | 0 |
| Pustkowie — legowisko | P17 | 0 % | — | combat 488, cold 12 | 0 |
| Pustkowie — legowisko | P18 | 0 % | — | combat 488, cold 12 | 0 |
| Pustkowie — legowisko | P19 | 0 % | — | combat 488, cold 12 | 0 |
| Pustkowie — legowisko | P20 | 0 % | — | combat 488, cold 12 | 0 |
| Pustkowie — legowisko | P21 | 0 % | — | combat 496, cold 4 | 0 |
| Pustkowie — legowisko | P22 | 0.2 % | 287 | combat 499 | 0 |
| Pustkowie — legowisko | P23 | 0 % | — | combat 488, cold 12 | 0 |
| Pustkowie — legowisko | P24 | 0 % | — | combat 493, cold 7 | 0 |
| Pustkowie — legowisko | P25 | 0 % | — | combat 499, cold 1 | 0 |
| Pustkowie — legowisko | P26 | 0 % | — | combat 493, cold 7 | 0 |
| Pustkowie — legowisko | P27 | 0 % | — | combat 500 | 0 |
| Pustkowie — legowisko | P28 | 0 % | — | combat 493, cold 7 | 0 |
| Pustkowie — legowisko | P29 | 0 % | — | combat 496, cold 4 | 0 |
| Pustkowie — legowisko | P30 | 0 % | — | combat 487, cold 13 | 0 |
| Pustkowie — legowisko | P31 | 1.6 % | 240 | combat 455, hunger 21, cold 16 | 0 |
| Pustkowie — legowisko | P32 | 16.8 % | 240 | combat 412, hunger 3, cold 1 | 0 |
| Pustkowie — legowisko | P33 | 2.4 % | 240 | combat 488 | 0 |
| Pustkowie — legowisko | P34 | 22.4 % | 240 | combat 388 | 0 |
| Pustkowie — legowisko | P35 | 98 % | 240 | combat 9, cold 1 | 0 |
| Pustkowie — legowisko | P36 | 21.6 % | 240 | combat 392 | 0 |
| Pustkowie — legowisko | P37 | 21.6 % | 240 | combat 392 | 0 |
| Pustkowie — legowisko | P38 | 21.6 % | 240 | combat 392 | 0 |
| Pustkowie — legowisko | P39 | 22.6 % | 240 | combat 387 | 0 |
| Pustkowie — legowisko | P40 | 16 % | 240 | combat 396, hunger 24 | 0 |
| Zbocze | P1 | 0 % | — | cold 312, combat 188 | 0 |
| Zbocze | P2 | 0 % | — | hunger 212, cold 230, combat 58 | 0 |
| Zbocze | P3 | 0 % | — | hunger 127, cold 201, combat 172 | 0 |
| Zbocze | P4 | 0 % | — | cold 297, combat 203 | 0 |
| Zbocze | P5 | 0 % | — | cold 350, combat 150 | 0 |
| Zbocze | P6 | 0 % | — | cold 163, combat 337 | 0 |
| Zbocze | P7 | 0 % | — | cold 161, combat 338, hunger 1 | 0 |
| Zbocze | P8 | 0 % | — | hunger 136, cold 246, combat 117 | 1 |
| Zbocze | P9 | 0 % | — | cold 437, combat 62 | 1 |
| Zbocze | P10 | 0 % | — | combat 121, hunger 295, cold 84 | 0 |
| Zbocze | P11 | 0 % | — | cold 364, combat 113, hunger 23 | 0 |
| Zbocze | P12 | 0 % | — | cold 419, hunger 53, combat 28 | 0 |
| Zbocze | P13 | 0 % | — | combat 175, cold 141, hunger 184 | 0 |
| Zbocze | P14 | 0 % | — | hunger 225, cold 254, combat 21 | 0 |
| Zbocze | P15 | 0 % | — | combat 148, cold 214, hunger 138 | 0 |
| Zbocze | P16 | 0 % | — | cold 500 | 0 |
| Zbocze | P17 | 0 % | — | cold 162, combat 337, hunger 1 | 0 |
| Zbocze | P18 | 0 % | — | cold 162, combat 337, hunger 1 | 0 |
| Zbocze | P19 | 0 % | — | cold 474, combat 26 | 0 |
| Zbocze | P20 | 0 % | — | cold 162, combat 337, hunger 1 | 0 |
| Zbocze | P21 | 0 % | — | cold 405, combat 95 | 0 |
| Zbocze | P22 | 0 % | — | combat 492, cold 8 | 0 |
| Zbocze | P23 | 0 % | — | cold 162, combat 337, hunger 1 | 0 |
| Zbocze | P24 | 0 % | — | combat 121, hunger 295, cold 84 | 0 |
| Zbocze | P25 | 0.2 % | 2202 | hunger 156, cold 243, combat 87 | 13 |
| Zbocze | P26 | 0 % | — | combat 115, hunger 293, cold 92 | 0 |
| Zbocze | P27 | 0 % | — | combat 470, cold 30 | 0 |
| Zbocze | P28 | 0 % | — | combat 109, hunger 201, cold 190 | 0 |
| Zbocze | P29 | 0 % | — | cold 405, combat 95 | 0 |
| Zbocze | P30 | 0.2 % | 1739 | hunger 161, cold 247, combat 78 | 13 |
| Zbocze | P31 | 0 % | — | cold 409, hunger 55, combat 36 | 0 |
| Zbocze | P32 | 0 % | — | cold 136, hunger 11, combat 8 | 345 |
| Zbocze | P33 | 0 % | — | combat 500 | 0 |
| Zbocze | P34 | 0 % | — | hunger 1, cold 22, combat 6 | 471 |
| Zbocze | P35 | 0 % | — | cold 9 | 491 |
| Zbocze | P36 | 0 % | — | none | 500 |
| Zbocze | P37 | 99.4 % | 480 | hunger 3 | 0 |
| Zbocze | P38 | 0 % | — | hunger 6 | 494 |
| Zbocze | P39 | 0 % | — | hunger 6 | 494 |
| Zbocze | P40 | 0 % | — | hunger 4, combat 2 | 494 |
| Zbocze — grań | P1 | 0 % | — | combat 185, cold 315 | 0 |
| Zbocze — grań | P2 | 0 % | — | cold 430, combat 70 | 0 |
| Zbocze — grań | P3 | 0 % | — | cold 315, combat 184, hunger 1 | 0 |
| Zbocze — grań | P4 | 0 % | — | combat 199, cold 301 | 0 |
| Zbocze — grań | P5 | 0 % | — | combat 119, cold 381 | 0 |
| Zbocze — grań | P6 | 0 % | — | combat 184, cold 316 | 0 |
| Zbocze — grań | P7 | 0 % | — | combat 184, cold 316 | 0 |
| Zbocze — grań | P8 | 0 % | — | cold 332, combat 167, hunger 1 | 0 |
| Zbocze — grań | P9 | 2 % | 825 | cold 410, combat 80 | 0 |
| Zbocze — grań | P10 | 7.6 % | 872 | cold 283, combat 176, hunger 3 | 0 |
| Zbocze — grań | P11 | 0 % | — | combat 101, cold 399 | 0 |
| Zbocze — grań | P12 | 0 % | — | cold 484, combat 16 | 0 |
| Zbocze — grań | P13 | 0 % | — | cold 304, combat 196 | 0 |
| Zbocze — grań | P14 | 0 % | — | cold 484, combat 16 | 0 |
| Zbocze — grań | P15 | 0 % | — | combat 164, cold 290, hunger 46 | 0 |
| Zbocze — grań | P16 | 0 % | — | cold 484, combat 16 | 0 |
| Zbocze — grań | P17 | 0 % | — | combat 184, cold 316 | 0 |
| Zbocze — grań | P18 | 0 % | — | combat 184, cold 316 | 0 |
| Zbocze — grań | P19 | 0 % | — | combat 72, cold 428 | 0 |
| Zbocze — grań | P20 | 0 % | — | combat 184, cold 316 | 0 |
| Zbocze — grań | P21 | 0 % | — | cold 344, combat 156 | 0 |
| Zbocze — grań | P22 | 5 % | 635 | combat 441, cold 34 | 0 |
| Zbocze — grań | P23 | 0 % | — | combat 184, cold 316 | 0 |
| Zbocze — grań | P24 | 7.6 % | 872 | cold 283, combat 176, hunger 3 | 0 |
| Zbocze — grań | P25 | 0 % | — | cold 282, combat 182, hunger 36 | 0 |
| Zbocze — grań | P26 | 6.2 % | 817 | cold 284, combat 178, hunger 7 | 0 |
| Zbocze — grań | P27 | 0 % | — | combat 119, cold 381 | 0 |
| Zbocze — grań | P28 | 14.4 % | 1191 | cold 280, combat 143, hunger 5 | 0 |
| Zbocze — grań | P29 | 0 % | — | cold 344, combat 156 | 0 |
| Zbocze — grań | P30 | 0 % | — | combat 194, cold 259, hunger 47 | 0 |
| Zbocze — grań | P31 | 23.8 % | 1318 | cold 302, combat 78, hunger 1 | 0 |
| Zbocze — grań | P32 | 14.4 % | 795 | cold 340, combat 87 | 1 |
| Zbocze — grań | P33 | 0 % | — | combat 238, cold 262 | 0 |
| Zbocze — grań | P34 | 0 % | — | cold 428, combat 72 | 0 |
| Zbocze — grań | P35 | 0 % | — | cold 473, combat 27 | 0 |
| Zbocze — grań | P36 | 0 % | — | cold 425, combat 75 | 0 |
| Zbocze — grań | P37 | 0 % | — | cold 438, combat 62 | 0 |
| Zbocze — grań | P38 | 40.4 % | 752 | cold 202, combat 50, hunger 46 | 0 |
| Zbocze — grań | P39 | 98.8 % | 569 | hunger 1, cold 4, combat 1 | 0 |
| Zbocze — grań | P40 | 0 % | — | cold 428, combat 72 | 0 |
| Las — matecznik | P1 | 0 % | — | combat 382, cold 118 | 0 |
| Las — matecznik | P2 | 0 % | — | combat 263, cold 133, hunger 104 | 0 |
| Las — matecznik | P3 | 0 % | — | combat 350, hunger 80, cold 70 | 0 |
| Las — matecznik | P4 | 0 % | — | combat 380, cold 120 | 0 |
| Las — matecznik | P5 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P6 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P7 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P8 | 0 % | — | combat 350, hunger 80, cold 70 | 0 |
| Las — matecznik | P9 | 0 % | — | combat 380, cold 120 | 0 |
| Las — matecznik | P10 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P11 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P12 | 0 % | — | combat 223, cold 261, hunger 16 | 0 |
| Las — matecznik | P13 | 0 % | — | combat 223, cold 261, hunger 16 | 0 |
| Las — matecznik | P14 | 0 % | — | combat 216, cold 180, hunger 104 | 0 |
| Las — matecznik | P15 | 0 % | — | combat 216, cold 180, hunger 104 | 0 |
| Las — matecznik | P16 | 0 % | — | combat 160, cold 340 | 0 |
| Las — matecznik | P17 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P18 | 0 % | — | combat 330, cold 170 | 0 |
| Las — matecznik | P19 | 0 % | — | combat 287, cold 213 | 0 |
| Las — matecznik | P20 | 0 % | — | combat 330, cold 170 | 0 |
| Las — matecznik | P21 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P22 | 0 % | — | combat 362, cold 138 | 0 |
| Las — matecznik | P23 | 0 % | — | combat 367, cold 133 | 0 |
| Las — matecznik | P24 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P25 | 0 % | — | combat 343, cold 157 | 0 |
| Las — matecznik | P26 | 0 % | — | combat 336, cold 164 | 0 |
| Las — matecznik | P27 | 0 % | — | combat 492, cold 8 | 0 |
| Las — matecznik | P28 | 0 % | — | combat 353, cold 147 | 0 |
| Las — matecznik | P29 | 0 % | — | combat 375, cold 125 | 0 |
| Las — matecznik | P30 | 0 % | — | combat 343, cold 157 | 0 |
| Las — matecznik | P31 | 14.6 % | 600 | combat 378, hunger 9, cold 40 | 0 |
| Las — matecznik | P32 | 13.8 % | 600 | combat 404, cold 20, hunger 7 | 0 |
| Las — matecznik | P33 | 0 % | — | combat 500 | 0 |
| Las — matecznik | P34 | 29.6 % | 600 | combat 351, cold 1 | 0 |
| Las — matecznik | P35 | 0 % | — | combat 48, cold 1 | 451 |
| Las — matecznik | P36 | 19.4 % | 600 | combat 378, hunger 25 | 0 |
| Las — matecznik | P37 | 29.2 % | 600 | combat 352, hunger 2 | 0 |
| Las — matecznik | P38 | 24.4 % | 600 | combat 371, hunger 7 | 0 |
| Las — matecznik | P39 | 25.2 % | 600 | combat 368, hunger 6 | 0 |
| Las — matecznik | P40 | 54.8 % | 600 | combat 186, hunger 40 | 0 |
| Las — jar | P1 | 0 % | — | combat 485, cold 15 | 0 |
| Las — jar | P2 | 0 % | — | combat 456, cold 17, hunger 27 | 0 |
| Las — jar | P3 | 0 % | — | combat 474, cold 12, hunger 14 | 0 |
| Las — jar | P4 | 0 % | — | combat 479, cold 21 | 0 |
| Las — jar | P5 | 0 % | — | combat 485, cold 15 | 0 |
| Las — jar | P6 | 0 % | — | combat 498, cold 2 | 0 |
| Las — jar | P7 | 0 % | — | combat 498, cold 2 | 0 |
| Las — jar | P8 | 0 % | — | cold 279, combat 205, hunger 16 | 0 |
| Las — jar | P9 | 5.6 % | 586 | cold 114, combat 358 | 0 |
| Las — jar | P10 | 8.6 % | 586 | combat 389, cold 68 | 0 |
| Las — jar | P11 | 0 % | — | cold 303, combat 197 | 0 |
| Las — jar | P12 | 0 % | — | cold 187, combat 269, hunger 44 | 0 |
| Las — jar | P13 | 1.6 % | 620 | combat 382, cold 110 | 0 |
| Las — jar | P14 | 0 % | — | combat 447, cold 26, hunger 27 | 0 |
| Las — jar | P15 | 0 % | — | combat 488, cold 9, hunger 3 | 0 |
| Las — jar | P16 | 0 % | — | combat 426, cold 74 | 0 |
| Las — jar | P17 | 0 % | — | combat 498, cold 2 | 0 |
| Las — jar | P18 | 0 % | — | combat 498, cold 2 | 0 |
| Las — jar | P19 | 0 % | — | combat 480, cold 20 | 0 |
| Las — jar | P20 | 0 % | — | combat 498, cold 2 | 0 |
| Las — jar | P21 | 0 % | — | cold 347, combat 153 | 0 |
| Las — jar | P22 | 0 % | — | combat 500 | 0 |
| Las — jar | P23 | 0 % | — | combat 498, cold 2 | 0 |
| Las — jar | P24 | 8.6 % | 586 | combat 389, cold 68 | 0 |
| Las — jar | P25 | 0.2 % | 760 | combat 429, cold 57, hunger 13 | 0 |
| Las — jar | P26 | 3.8 % | 586 | combat 338, cold 143 | 0 |
| Las — jar | P27 | 0 % | — | combat 500 | 0 |
| Las — jar | P28 | 8.8 % | 586 | combat 398, cold 58 | 0 |
| Las — jar | P29 | 0 % | — | cold 348, combat 152 | 0 |
| Las — jar | P30 | 0 % | — | combat 388, cold 68, hunger 44 | 0 |
| Las — jar | P31 | 97.2 % | 540 | combat 13, cold 1 | 0 |
| Las — jar | P32 | 96.6 % | 540 | combat 17 | 0 |
| Las — jar | P33 | 0 % | — | combat 500 | 0 |
| Las — jar | P34 | 99.6 % | 540 | combat 1, cold 1 | 0 |
| Las — jar | P35 | 0 % | — | combat 270, cold 5 | 225 |
| Las — jar | P36 | 97 % | 540 | combat 14, cold 1 | 0 |
| Las — jar | P37 | 92.2 % | 540 | combat 39 | 0 |
| Las — jar | P38 | 99.8 % | 540 | combat 1 | 0 |
| Las — jar | P39 | 99.8 % | 540 | combat 1 | 0 |
| Las — jar | P40 | 76 % | 540 | cold 76, combat 33, hunger 11 | 0 |
| Martwa strefa | P1 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P2 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P3 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P4 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P5 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P6 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P7 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P8 | 0 % | — | combat 421, hunger 79 | 0 |
| Martwa strefa | P9 | 1.6 % | 540 | combat 397, hunger 95 | 0 |
| Martwa strefa | P10 | 2.8 % | 540 | combat 486 | 0 |
| Martwa strefa | P11 | 0.4 % | 540 | combat 488, hunger 10 | 0 |
| Martwa strefa | P12 | 0 % | — | combat 321, hunger 179 | 0 |
| Martwa strefa | P13 | 2.4 % | 540 | combat 481, hunger 7 | 0 |
| Martwa strefa | P14 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P15 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P16 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P17 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P18 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P19 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P20 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P21 | 1.4 % | 540 | combat 473, hunger 20 | 0 |
| Martwa strefa | P22 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P23 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P24 | 2.8 % | 540 | combat 486 | 0 |
| Martwa strefa | P25 | 2.6 % | 540 | combat 487 | 0 |
| Martwa strefa | P26 | 2.6 % | 540 | combat 484, hunger 3 | 0 |
| Martwa strefa | P27 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P28 | 2.8 % | 540 | combat 486 | 0 |
| Martwa strefa | P29 | 1.8 % | 540 | combat 471, hunger 20 | 0 |
| Martwa strefa | P30 | 2.6 % | 540 | combat 475, hunger 12 | 0 |
| Martwa strefa | P31 | 2.8 % | 540 | combat 486 | 0 |
| Martwa strefa | P32 | 2.8 % | 540 | combat 485, hunger 1 | 0 |
| Martwa strefa | P33 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P34 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P35 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P36 | 2.2 % | 540 | combat 489 | 0 |
| Martwa strefa | P37 | 0 % | — | combat 500 | 0 |
| Martwa strefa | P38 | 2.8 % | 540 | combat 486 | 0 |
| Martwa strefa | P39 | 2.8 % | 540 | combat 486 | 0 |
| Martwa strefa | P40 | 45.4 % | 540 | hunger 142, combat 131 | 0 |

Each map was measured with the practice and ranks from the first solvings of the maps before it, each by that map's best program, and with the stock its program takes and the gear it names, put on from that stock, both brought out by manual runs of solved maps (Skraj lasu: no manual run; Las: 4 manual runs; Las — głębiej: 4 manual runs; Las — wataha: 4 manual runs; Las — głębiej II: 4 manual runs; Las — głębiej III: 4 manual runs; Las — głębiej IV: 100 manual runs, the stock not gathered in full; Las — wyręb: 5 manual runs; Pustkowie: 5 manual runs; Pustkowie — legowisko: 3 manual runs; Zbocze: 4 manual runs; Zbocze — grań: 5 manual runs; Las — matecznik: 9 manual runs; Las — jar: 4 manual runs; Martwa strefa: 9 manual runs).

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Skraj lasu | 100 % | yes | — | — | — | — |
| Las | 100 % | yes | Skraj lasu | 100 % | 99.6 % | yes |
| Las — głębiej | 99.8 % | yes | Las | 100 % | 99.8 % | yes |
| Las — wataha | 93.6 % | yes | Las — głębiej | 99.8 % | 93.6 % | yes |
| Las — głębiej II | 99.4 % | yes | Las — głębiej | 99.8 % | 99 % | yes |
| Las — głębiej III | 98.2 % | yes | Las — głębiej II | 99.4 % | 98.2 % | yes |
| Las — głębiej IV | 99.2 % | yes | Las — głębiej III | 98.2 % | 97.2 % | yes |
| Las — wyręb | 98.8 % | yes | Las — głębiej IV | 99.2 % | 98.8 % | yes |
| Pustkowie | 99.8 % | yes | Las | 100 % | 99.8 % | yes |
| Pustkowie — legowisko | 98 % | yes | Pustkowie | 99.8 % | 98 % | yes |
| Zbocze | 99.4 % | yes | Las — głębiej | 99.8 % | 81.8 % | yes |
| Zbocze — grań | 98.8 % | yes | Zbocze | 99.4 % | 98.8 % | yes |
| Las — matecznik | 54.8 % | yes | Las — wataha | 93.6 % | 0 % | yes |
| Las — jar | 99.8 % | yes | Las — wataha | 93.6 % | 23 % | yes |
| Martwa strefa | 45.4 % | yes | Las — jar | 99.8 % | 45.4 % | yes |

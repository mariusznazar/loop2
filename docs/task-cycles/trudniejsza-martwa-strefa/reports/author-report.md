# Author report: trudniejsza-martwa-strefa

**Status:** done with concerns

Concerns:

1. The trial (próba) with poultices puts II 12.0 and III 25.4 points over the chosen results at the kept numbers 7 and 8. Per point 10 and question 7 of the task it changes nothing; Mariusz decides.
2. At 1280 x 720, paused, on „Martwa strefa III”, „Zakończ” of the run header wraps to a second line (see the walk). Not changed.

## Outcome numbers (for the merge request description)

Asked bandages (final): Martwa strefa 6, II 7, III 8.

| Map (chosen) | No poultices, at 6/7/8 (quick measurement, final) | Trial (próba) with three poultices, at 6/7/8 | No poultices at raised numbers (history, not applied) |
| --- | --- | --- | --- |
| Martwa strefa (84.6 %) | 84.6 % (0.0) | 89.6 % (+5.0) | never raised |
| Martwa strefa II (70.2 %) | 70.2 % (0.0) | 82.2 % (+12.0) | at 8: 50.4 % (-19.8) |
| Martwa strefa III (52.8 %) | 52.8 % (0.0) | 78.2 % (+25.4) | at 9: 35.8 % (-17.0) |

Base (main at e5d4158a, no goal of bandages), quick measurement: 80.4 % (-4.2), 71 % (+0.8), 38 % (-14.8). Differences over 5 points against the chosen: in the final measurement none; in the base III -14.8; in the trial II +12.0 and III +25.4 (I +5.0 is not over 5).

**Conditions D-438, D-448, D-488** on the final table (6/7/8): every map „Can be solved” yes and „Harder than the opener” yes; „39 maps checked, none failed”. No best result is more than 10 points over the choice, so point 9 raises nothing.

**History.** I first read the trial as raising the numbers too and made II 8 and III 9 (commit `38f8873e`), measured again, and reported it. The coordinator then sent the changed task (question 7: only a measurement raises a number; by the day's advisor, not confirmed by Mariusz), and commit `b0966fa4` returned 7 and 8. The measurement at 6/7/8 was not repeated: after it, neither the game's code nor the reference programs changed beyond the reverted numbers (`maps.ts` shows against the base only the 6/7/8 data and comments; `reference-programs.mjs` was last written at 07:55:39, before the measurement started at 07:56:18, and has no diff since its commit).

`deadZoneSevenBandages` in the trial: I 84.6 % (89.6 % with poultices), II 69.4 % (82.2 %), III 0 % (it holds up to 7, III asks 8); `deadZoneTenBandages`: I 83.2 % (87.4 %), II 70.2 % (81 %), III 52.8 % (78.2 %).

**How the trial (próba) was done.** `author-trial.mjs` beside this report, run from `.runs/author/` with `python -B <main checkout>/.runs/heavy/heavy.py --free 10 -- node .runs/author/trial.mjs` (exit 0, both times). It takes `deadZoneSevenBandages` and `deadZoneTenBandages`, adds „Zdrowie poniżej 50 → Ucisk — Okład z ziół” above „Ucisk — Opatrunek”, puts poultices in place of the three bandages of the pockets, gives the chest from above with exactly what the program's list names, takes the practice of the character from the quick measurement of the three maps, and plays seeds 1-500. The control rows (the unchanged program with bandages, given the same way) reproduce the measurement's best results exactly. Output lines: map | program | variant | share solved | deaths | gear worn.

### Trial at 6/7/8 (próba)

```
asked: 6 / 7 / 8
deadZone | deadZoneSevenBandages | control: bandages | 84.6 % | combat 63, hunger 14 | {"mainHand":"club","secondHand":"hideShield","head":null,"torso":null,"legs":null,"pocket1":"bandage","pocket2":"bandage","pocket3":"bandage","back":null}
deadZone | deadZoneSevenBandages | poultices | 89.6 % | combat 47, hunger 5 | {"mainHand":"club","secondHand":"hideShield","head":null,"torso":null,"legs":null,"pocket1":"poultice","pocket2":"poultice","pocket3":"poultice","back":null}
deadZone | deadZoneTenBandages | control: bandages | 83.2 % | hunger 21, combat 63 | {"mainHand":"club","secondHand":"hideShield","head":null,"torso":null,"legs":null,"pocket1":"bandage","pocket2":"bandage","pocket3":"bandage","back":null}
deadZone | deadZoneTenBandages | poultices | 87.4 % | combat 45, hunger 18 | {"mainHand":"club","secondHand":"hideShield","head":null,"torso":null,"legs":null,"pocket1":"poultice","pocket2":"poultice","pocket3":"poultice","back":null}
deadZone2 | deadZoneSevenBandages | control: bandages | 69.4 % | combat 135, hunger 18 | {"mainHand":"club","secondHand":"hideShield","head":null,"torso":null,"legs":null,"pocket1":"bandage","pocket2":"bandage","pocket3":"bandage","back":null}
deadZone2 | deadZoneSevenBandages | poultices | 82.2 % | combat 81, hunger 8 | {"mainHand":"club","secondHand":"hideShield","head":null,"torso":null,"legs":null,"pocket1":"poultice","pocket2":"poultice","pocket3":"poultice","back":null}
deadZone2 | deadZoneTenBandages | control: bandages | 70.2 % | combat 116, hunger 33 | {"mainHand":"club","secondHand":"hideShield","head":null,"torso":null,"legs":null,"pocket1":"bandage","pocket2":"bandage","pocket3":"bandage","back":null}
deadZone2 | deadZoneTenBandages | poultices | 81 % | combat 80, hunger 15 | {"mainHand":"club","secondHand":"hideShield","head":null,"torso":null,"legs":null,"pocket1":"poultice","pocket2":"poultice","pocket3":"poultice","back":null}
deadZone3 | deadZoneSevenBandages | control: bandages | 0 % | combat 466, hunger 20 | {"mainHand":"club","secondHand":"hideShield","head":null,"torso":null,"legs":null,"pocket1":"bandage","pocket2":"bandage","pocket3":"bandage","back":null}
deadZone3 | deadZoneSevenBandages | poultices | 0 % | combat 470, hunger 12 | {"mainHand":"club","secondHand":"hideShield","head":null,"torso":null,"legs":null,"pocket1":"poultice","pocket2":"poultice","pocket3":"poultice","back":null}
deadZone3 | deadZoneTenBandages | control: bandages | 52.8 % | combat 212, hunger 20 | {"mainHand":"club","secondHand":"hideShield","head":null,"torso":null,"legs":null,"pocket1":"bandage","pocket2":"bandage","pocket3":"bandage","back":null}
deadZone3 | deadZoneTenBandages | poultices | 78.2 % | hunger 20, combat 89 | {"mainHand":"club","secondHand":"hideShield","head":null,"torso":null,"legs":null,"pocket1":"poultice","pocket2":"poultice","pocket3":"poultice","back":null}
measured best: deadZone 84.6, deadZone2 70.2, deadZone3 52.8
```

### Trial at 6/8/9 (próba, history, not applied)

```
asked: 6 / 8 / 9
deadZone | deadZoneSevenBandages | control: bandages | 84.6 % | combat 63, hunger 14 | {"mainHand":"club","secondHand":"hideShield","head":null,"torso":null,"legs":null,"pocket1":"bandage","pocket2":"bandage","pocket3":"bandage","back":null}
deadZone | deadZoneSevenBandages | poultices | 89.6 % | combat 47, hunger 5 | {"mainHand":"club","secondHand":"hideShield","head":null,"torso":null,"legs":null,"pocket1":"poultice","pocket2":"poultice","pocket3":"poultice","back":null}
deadZone | deadZoneTenBandages | control: bandages | 83.2 % | hunger 21, combat 63 | {"mainHand":"club","secondHand":"hideShield","head":null,"torso":null,"legs":null,"pocket1":"bandage","pocket2":"bandage","pocket3":"bandage","back":null}
deadZone | deadZoneTenBandages | poultices | 87.4 % | combat 45, hunger 18 | {"mainHand":"club","secondHand":"hideShield","head":null,"torso":null,"legs":null,"pocket1":"poultice","pocket2":"poultice","pocket3":"poultice","back":null}
deadZone2 | deadZoneSevenBandages | control: bandages | 0 % | combat 481, hunger 19 | {"mainHand":"club","secondHand":"hideShield","head":null,"torso":null,"legs":null,"pocket1":"bandage","pocket2":"bandage","pocket3":"bandage","back":null}
deadZone2 | deadZoneSevenBandages | poultices | 0 % | combat 491, hunger 9 | {"mainHand":"club","secondHand":"hideShield","head":null,"torso":null,"legs":null,"pocket1":"poultice","pocket2":"poultice","pocket3":"poultice","back":null}
deadZone2 | deadZoneTenBandages | control: bandages | 50.4 % | combat 215, hunger 33 | {"mainHand":"club","secondHand":"hideShield","head":null,"torso":null,"legs":null,"pocket1":"bandage","pocket2":"bandage","pocket3":"bandage","back":null}
deadZone2 | deadZoneTenBandages | poultices | 71.8 % | combat 126, hunger 15 | {"mainHand":"club","secondHand":"hideShield","head":null,"torso":null,"legs":null,"pocket1":"poultice","pocket2":"poultice","pocket3":"poultice","back":null}
deadZone3 | deadZoneSevenBandages | control: bandages | 0 % | combat 466, hunger 20 | {"mainHand":"club","secondHand":"hideShield","head":null,"torso":null,"legs":null,"pocket1":"bandage","pocket2":"bandage","pocket3":"bandage","back":null}
deadZone3 | deadZoneSevenBandages | poultices | 0 % | combat 470, hunger 12 | {"mainHand":"club","secondHand":"hideShield","head":null,"torso":null,"legs":null,"pocket1":"poultice","pocket2":"poultice","pocket3":"poultice","back":null}
deadZone3 | deadZoneTenBandages | control: bandages | 35.8 % | combat 296, hunger 21 | {"mainHand":"club","secondHand":"hideShield","head":null,"torso":null,"legs":null,"pocket1":"bandage","pocket2":"bandage","pocket3":"bandage","back":null}
deadZone3 | deadZoneTenBandages | poultices | 66.4 % | hunger 20, combat 147 | {"mainHand":"club","secondHand":"hideShield","head":null,"torso":null,"legs":null,"pocket1":"poultice","pocket2":"poultice","pocket3":"poultice","back":null}
measured best: deadZone 84.6, deadZone2 50.4, deadZone3 35.8
```

## Measurement, base (main at e5d4158a), verbatim

| Map | Program | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Skraj lasu | P4 | 97 % | 712 | cold 15 | 0 |
| Las | P7 | 94 % | 480 | cold 30 | 0 |
| Las — głębiej | P28 | 92.8 % | 654 | combat 23, cold 13 | 0 |
| Las — wataha | P28 | 46.6 % | 1015 | cold 19, combat 248 | 0 |
| Las — głębiej II | P28 | 90 % | 761 | combat 32, cold 18 | 0 |
| Las — głębiej III | P28 | 81.8 % | 830 | cold 24, combat 67 | 0 |
| Las — głębiej IV | P28 | 68.2 % | 897 | cold 16, combat 143 | 0 |
| Las — wyręb | P36 | 83 % | 780 | combat 82, hunger 3 | 0 |
| Las — wyręb II | P43 | 80.8 % | 840 | cold 78, combat 18 | 0 |
| Pustkowie | P33 | 100 % | 227 | none | 0 |
| Pustkowie — legowisko | P35 | 98 % | 240 | combat 9, cold 1 | 0 |
| Pustkowie — legowisko II | P35 | 94.8 % | 250 | combat 24, cold 2 | 0 |
| Pustkowie II | P33 | 96.2 % | 259 | cold 14, hunger 5 | 0 |
| Pustkowie III | P22 | 91.8 % | 312 | cold 41 | 0 |
| Zbocze | P37 | 80.6 % | 926 | combat 2, cold 17, hunger 2 | 76 |
| Zbocze — grań | P39 | 99 % | 571 | combat 1, cold 3, hunger 1 | 0 |
| Zbocze — grań II | P39 | 94.2 % | 630 | hunger 14, cold 13, combat 2 | 0 |
| Zbocze — grań III | P39 | 85.4 % | 731 | hunger 39, combat 16, cold 18 | 0 |
| Zbocze II | P37 | 99.4 % | 540 | combat 2, hunger 1 | 0 |
| Zbocze III | P37 | 95.8 % | 570 | combat 7, hunger 14 | 0 |
| Las — polana | P49 | 43.2 % | 1591 | combat 94, cold 186, hunger 4 | 0 |
| Las — polana II | P53 | 49.8 % | 1591 | combat 88, cold 163 | 0 |
| Zbocze — rumowisko | P50 | 21.8 % | 1421 | combat 173, cold 218 | 0 |
| Zbocze — rumowisko II | P54 | 13.8 % | 1495 | cold 249, combat 182 | 0 |
| Zbocze — przełęcz | P51 | 25.4 % | 1255 | combat 112, cold 260, hunger 1 | 0 |
| Zbocze — przełęcz II | P51 | 21.8 % | 1337 | combat 116, cold 275 | 0 |
| Las — wilczy trop | P52 | 23 % | 336 | cold 53, combat 331, hunger 1 | 0 |
| Las — wilczy trop II | P55 | 17.8 % | 407 | cold 53, combat 357, hunger 1 | 0 |
| Zbocze — żleb | P56 | 43.4 % | 690 | combat 96, cold 186, hunger 1 | 0 |
| Zbocze — żleb II | P57 | 40 % | 751 | combat 101, cold 198, hunger 1 | 0 |
| Las — matecznik | P42 | 79 % | 600 | combat 53, hunger 52 | 0 |
| Las — jar | P37 | 99.8 % | 540 | combat 1 | 0 |
| Martwa strefa | P24 | 80.4 % | 540 | combat 82, hunger 16 | 0 |
| Martwa strefa II | P24 | 71 % | 570 | hunger 28, combat 117 | 0 |
| Martwa strefa III | P24 | 38 % | 600 | combat 271, hunger 39 | 0 |
| Las — jar II | P37 | 94 % | 570 | combat 25, cold 5 | 0 |
| Las — jar III | P37 | 83.6 % | 600 | cold 16, combat 66 | 0 |
| Las — wataha II | P31 | 100 % | 993 | none | 0 |
| Las — wataha III | P37 | 93 % | 999 | combat 35 | 0 |

Each map was measured with the practice and ranks from the first solvings of the maps before it that were measured with a character of the same archetype, each by that map's best program for that archetype, the best of the programs written for that archetype and for that map or a map before it in the order of the game maps' data, and with the stock its program takes and the gear it names, put on from that stock, both brought out by manual runs of solved maps, a craftsman's thing as its ingredients, from which it is made (Skraj lasu: no manual run; Las: 2 manual runs; Las — głębiej: 4 manual runs; Las — wataha: 4 manual runs; Las — głębiej II: 4 manual runs; Las — głębiej III: 4 manual runs; Las — głębiej IV: 4 manual runs; Las — wyręb: 5 manual runs; Las — wyręb II: 5 manual runs; Pustkowie: 3 manual runs; Pustkowie — legowisko: 3 manual runs; Pustkowie — legowisko II: 3 manual runs; Pustkowie II: 3 manual runs; Pustkowie III: 3 manual runs; Zbocze: 17 manual runs; Zbocze — grań: 19 manual runs; Zbocze — grań II: 19 manual runs; Zbocze — grań III: 19 manual runs; Zbocze II: 19 manual runs; Zbocze III: 19 manual runs; Las — polana: 15 manual runs; Las — polana II: 15 manual runs; Zbocze — rumowisko: 15 manual runs; Zbocze — rumowisko II: 15 manual runs; Zbocze — przełęcz: 15 manual runs; Zbocze — przełęcz II: 15 manual runs; Las — wilczy trop: 15 manual runs; Las — wilczy trop II: 15 manual runs; Zbocze — żleb: 29 manual runs; Zbocze — żleb II: 29 manual runs; Las — matecznik: 20 manual runs; Las — jar: 19 manual runs; Martwa strefa: 30 manual runs; Martwa strefa II: 30 manual runs; Martwa strefa III: 30 manual runs; Las — jar II: 19 manual runs; Las — jar III: 19 manual runs; Las — wataha II: 4 manual runs; Las — wataha III: 19 manual runs).

Worn enchanted: Las — matecznik, P42: tłuk (flame).

Measured with the craftsman: Zbocze (beside the character of the tables, best share 22 %), Las — polana, Las — polana II, Zbocze — rumowisko, Zbocze — rumowisko II, Zbocze — przełęcz, Zbocze — przełęcz II, Las — wilczy trop, Las — wilczy trop II, Zbocze — żleb, Zbocze — żleb II.

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Skraj lasu | 97 % | yes | — | — | — | — |
| Las | 94 % | yes | Skraj lasu | 97 % | 71.8 % | yes |
| Las — głębiej | 92.8 % | yes | Las | 94 % | 92.8 % | yes |
| Las — wataha | 46.6 % | yes | Las — głębiej | 92.8 % | 46.6 % | yes |
| Las — głębiej II | 90 % | yes | Las — głębiej | 92.8 % | 90 % | yes |
| Las — głębiej III | 81.8 % | yes | Las — głębiej II | 90 % | 81.8 % | yes |
| Las — głębiej IV | 68.2 % | yes | Las — głębiej III | 81.8 % | 68.2 % | yes |
| Las — wyręb | 83 % | yes | Las — głębiej IV | 68.2 % | 51 % | yes |
| Las — wyręb II | 80.8 % | yes | Las — wyręb | 83 % | 80.8 % | yes |
| Pustkowie | 100 % | yes | Las | 94 % | 86.4 % | yes |
| Pustkowie — legowisko | 98 % | yes | Pustkowie | 100 % | 98 % | yes |
| Pustkowie — legowisko II | 94.8 % | yes | Pustkowie — legowisko | 98 % | 94.8 % | yes |
| Pustkowie II | 96.2 % | yes | Pustkowie | 100 % | 96.2 % | yes |
| Pustkowie III | 91.8 % | yes | Pustkowie II | 96.2 % | 91.8 % | yes |
| Zbocze | 80.6 % | yes | Las — głębiej | 92.8 % | 81.8 % | yes |
| Zbocze — grań | 99 % | yes | Zbocze | 80.6 % | 23.8 % | yes |
| Zbocze — grań II | 94.2 % | yes | Zbocze — grań | 99 % | 94.2 % | yes |
| Zbocze — grań III | 85.4 % | yes | Zbocze — grań II | 94.2 % | 85.4 % | yes |
| Zbocze II | 99.4 % | yes | Zbocze | 80.6 % | 64.8 % | yes |
| Zbocze III | 95.8 % | yes | Zbocze II | 99.4 % | 95.8 % | yes |
| Las — polana | 43.2 % | yes | Zbocze | 22 % | 9.6 % | yes |
| Las — polana II | 49.8 % | yes | Las — polana | 43.2 % | 31 % | yes |
| Zbocze — rumowisko | 21.8 % | yes | Zbocze | 22 % | 1.4 % | yes |
| Zbocze — rumowisko II | 13.8 % | yes | Zbocze — rumowisko | 21.8 % | 11.2 % | yes |
| Zbocze — przełęcz | 25.4 % | yes | Zbocze | 22 % | 0 % | yes |
| Zbocze — przełęcz II | 21.8 % | yes | Zbocze — przełęcz | 25.4 % | 11.2 % | yes |
| Las — wilczy trop | 23 % | yes | Zbocze | 22 % | 12 % | yes |
| Las — wilczy trop II | 17.8 % | yes | Las — wilczy trop | 23 % | 14 % | yes |
| Zbocze — żleb | 43.4 % | yes | Zbocze | 22 % | 0 % | yes |
| Zbocze — żleb II | 40 % | yes | Zbocze — żleb | 43.4 % | 40 % | yes |
| Las — matecznik | 79 % | yes | Las — wataha | 46.6 % | 0 % | yes |
| Las — jar | 99.8 % | yes | Las — wataha | 46.6 % | 37.6 % | yes |
| Martwa strefa | 80.4 % | yes | Las — jar | 99.8 % | 80.4 % | yes |
| Martwa strefa II | 71 % | yes | Martwa strefa | 80.4 % | 71 % | yes |
| Martwa strefa III | 38 % | yes | Martwa strefa II | 71 % | 38 % | yes |
| Las — jar II | 94 % | yes | Las — jar | 99.8 % | 94 % | yes |
| Las — jar III | 83.6 % | yes | Las — jar II | 94 % | 83.6 % | yes |
| Las — wataha II | 100 % | yes | Las — wataha | 46.6 % | 42 % | yes |
| Las — wataha III | 93 % | yes | Las — wataha II | 100 % | 93 % | yes |

Every rule of the best program usable by the character built for its map: 39 maps checked, none failed.

## Measurement, change at 6/7/8 (final), verbatim

| Map | Program | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Skraj lasu | P4 | 97 % | 712 | cold 15 | 0 |
| Las | P7 | 94 % | 480 | cold 30 | 0 |
| Las — głębiej | P28 | 92.8 % | 654 | combat 23, cold 13 | 0 |
| Las — wataha | P28 | 46.6 % | 1015 | cold 19, combat 248 | 0 |
| Las — głębiej II | P28 | 90 % | 761 | combat 32, cold 18 | 0 |
| Las — głębiej III | P28 | 81.8 % | 830 | cold 24, combat 67 | 0 |
| Las — głębiej IV | P28 | 68.2 % | 897 | cold 16, combat 143 | 0 |
| Las — wyręb | P36 | 83 % | 780 | combat 82, hunger 3 | 0 |
| Las — wyręb II | P43 | 80.8 % | 840 | cold 78, combat 18 | 0 |
| Pustkowie | P33 | 100 % | 227 | none | 0 |
| Pustkowie — legowisko | P35 | 98 % | 240 | combat 9, cold 1 | 0 |
| Pustkowie — legowisko II | P35 | 94.8 % | 250 | combat 24, cold 2 | 0 |
| Pustkowie II | P33 | 96.2 % | 259 | cold 14, hunger 5 | 0 |
| Pustkowie III | P22 | 91.8 % | 312 | cold 41 | 0 |
| Zbocze | P37 | 80.6 % | 926 | combat 2, cold 17, hunger 2 | 76 |
| Zbocze — grań | P39 | 99 % | 571 | combat 1, cold 3, hunger 1 | 0 |
| Zbocze — grań II | P39 | 94.2 % | 630 | hunger 14, cold 13, combat 2 | 0 |
| Zbocze — grań III | P39 | 85.4 % | 731 | hunger 39, combat 16, cold 18 | 0 |
| Zbocze II | P37 | 99.4 % | 540 | combat 2, hunger 1 | 0 |
| Zbocze III | P37 | 95.8 % | 570 | combat 7, hunger 14 | 0 |
| Las — polana | P49 | 43.2 % | 1591 | combat 94, cold 186, hunger 4 | 0 |
| Las — polana II | P53 | 49.8 % | 1591 | combat 88, cold 163 | 0 |
| Zbocze — rumowisko | P50 | 21.8 % | 1421 | combat 173, cold 218 | 0 |
| Zbocze — rumowisko II | P54 | 13.8 % | 1495 | cold 249, combat 182 | 0 |
| Zbocze — przełęcz | P51 | 25.4 % | 1255 | combat 112, cold 260, hunger 1 | 0 |
| Zbocze — przełęcz II | P51 | 21.8 % | 1337 | combat 116, cold 275 | 0 |
| Las — wilczy trop | P52 | 23 % | 336 | cold 53, combat 331, hunger 1 | 0 |
| Las — wilczy trop II | P55 | 17.8 % | 407 | cold 53, combat 357, hunger 1 | 0 |
| Zbocze — żleb | P56 | 43.4 % | 690 | combat 96, cold 186, hunger 1 | 0 |
| Zbocze — żleb II | P57 | 40 % | 751 | combat 101, cold 198, hunger 1 | 0 |
| Las — matecznik | P42 | 79 % | 600 | combat 53, hunger 52 | 0 |
| Las — jar | P37 | 99.8 % | 540 | combat 1 | 0 |
| Martwa strefa | P58 | 84.6 % | 540 | combat 63, hunger 14 | 0 |
| Martwa strefa II | P59 | 70.2 % | 573 | combat 116, hunger 33 | 0 |
| Martwa strefa III | P59 | 52.8 % | 670 | combat 212, hunger 20 | 4 |
| Las — jar II | P37 | 94 % | 570 | combat 25, cold 5 | 0 |
| Las — jar III | P37 | 83.6 % | 600 | cold 16, combat 66 | 0 |
| Las — wataha II | P31 | 100 % | 993 | none | 0 |
| Las — wataha III | P37 | 93 % | 999 | combat 35 | 0 |

Each map was measured with the practice and ranks from the first solvings of the maps before it that were measured with a character of the same archetype, each by that map's best program for that archetype, the best of the programs written for that archetype and for that map or a map before it in the order of the game maps' data, and with the stock its program takes and the gear it names, put on from that stock, both brought out by manual runs of solved maps, a craftsman's thing as its ingredients, from which it is made (Skraj lasu: no manual run; Las: 2 manual runs; Las — głębiej: 4 manual runs; Las — wataha: 4 manual runs; Las — głębiej II: 4 manual runs; Las — głębiej III: 4 manual runs; Las — głębiej IV: 4 manual runs; Las — wyręb: 5 manual runs; Las — wyręb II: 5 manual runs; Pustkowie: 3 manual runs; Pustkowie — legowisko: 3 manual runs; Pustkowie — legowisko II: 3 manual runs; Pustkowie II: 3 manual runs; Pustkowie III: 3 manual runs; Zbocze: 17 manual runs; Zbocze — grań: 19 manual runs; Zbocze — grań II: 19 manual runs; Zbocze — grań III: 19 manual runs; Zbocze II: 19 manual runs; Zbocze III: 19 manual runs; Las — polana: 15 manual runs; Las — polana II: 15 manual runs; Zbocze — rumowisko: 15 manual runs; Zbocze — rumowisko II: 15 manual runs; Zbocze — przełęcz: 15 manual runs; Zbocze — przełęcz II: 15 manual runs; Las — wilczy trop: 15 manual runs; Las — wilczy trop II: 15 manual runs; Zbocze — żleb: 29 manual runs; Zbocze — żleb II: 29 manual runs; Las — matecznik: 20 manual runs; Las — jar: 19 manual runs; Martwa strefa: 26 manual runs; Martwa strefa II: 26 manual runs; Martwa strefa III: 26 manual runs; Las — jar II: 19 manual runs; Las — jar III: 19 manual runs; Las — wataha II: 4 manual runs; Las — wataha III: 19 manual runs).

Worn enchanted: Las — matecznik, P42: tłuk (flame).

Measured with the craftsman: Zbocze (beside the character of the tables, best share 22 %), Las — polana, Las — polana II, Zbocze — rumowisko, Zbocze — rumowisko II, Zbocze — przełęcz, Zbocze — przełęcz II, Las — wilczy trop, Las — wilczy trop II, Zbocze — żleb, Zbocze — żleb II.

| Map | Best share (seeds 1-500) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Skraj lasu | 97 % | yes | — | — | — | — |
| Las | 94 % | yes | Skraj lasu | 97 % | 71.8 % | yes |
| Las — głębiej | 92.8 % | yes | Las | 94 % | 92.8 % | yes |
| Las — wataha | 46.6 % | yes | Las — głębiej | 92.8 % | 46.6 % | yes |
| Las — głębiej II | 90 % | yes | Las — głębiej | 92.8 % | 90 % | yes |
| Las — głębiej III | 81.8 % | yes | Las — głębiej II | 90 % | 81.8 % | yes |
| Las — głębiej IV | 68.2 % | yes | Las — głębiej III | 81.8 % | 68.2 % | yes |
| Las — wyręb | 83 % | yes | Las — głębiej IV | 68.2 % | 51 % | yes |
| Las — wyręb II | 80.8 % | yes | Las — wyręb | 83 % | 80.8 % | yes |
| Pustkowie | 100 % | yes | Las | 94 % | 86.4 % | yes |
| Pustkowie — legowisko | 98 % | yes | Pustkowie | 100 % | 98 % | yes |
| Pustkowie — legowisko II | 94.8 % | yes | Pustkowie — legowisko | 98 % | 94.8 % | yes |
| Pustkowie II | 96.2 % | yes | Pustkowie | 100 % | 96.2 % | yes |
| Pustkowie III | 91.8 % | yes | Pustkowie II | 96.2 % | 91.8 % | yes |
| Zbocze | 80.6 % | yes | Las — głębiej | 92.8 % | 81.8 % | yes |
| Zbocze — grań | 99 % | yes | Zbocze | 80.6 % | 23.8 % | yes |
| Zbocze — grań II | 94.2 % | yes | Zbocze — grań | 99 % | 94.2 % | yes |
| Zbocze — grań III | 85.4 % | yes | Zbocze — grań II | 94.2 % | 85.4 % | yes |
| Zbocze II | 99.4 % | yes | Zbocze | 80.6 % | 64.8 % | yes |
| Zbocze III | 95.8 % | yes | Zbocze II | 99.4 % | 95.8 % | yes |
| Las — polana | 43.2 % | yes | Zbocze | 22 % | 9.6 % | yes |
| Las — polana II | 49.8 % | yes | Las — polana | 43.2 % | 31 % | yes |
| Zbocze — rumowisko | 21.8 % | yes | Zbocze | 22 % | 1.4 % | yes |
| Zbocze — rumowisko II | 13.8 % | yes | Zbocze — rumowisko | 21.8 % | 11.2 % | yes |
| Zbocze — przełęcz | 25.4 % | yes | Zbocze | 22 % | 0 % | yes |
| Zbocze — przełęcz II | 21.8 % | yes | Zbocze — przełęcz | 25.4 % | 11.2 % | yes |
| Las — wilczy trop | 23 % | yes | Zbocze | 22 % | 12 % | yes |
| Las — wilczy trop II | 17.8 % | yes | Las — wilczy trop | 23 % | 14 % | yes |
| Zbocze — żleb | 43.4 % | yes | Zbocze | 22 % | 0 % | yes |
| Zbocze — żleb II | 40 % | yes | Zbocze — żleb | 43.4 % | 40 % | yes |
| Las — matecznik | 79 % | yes | Las — wataha | 46.6 % | 0 % | yes |
| Las — jar | 99.8 % | yes | Las — wataha | 46.6 % | 37.6 % | yes |
| Martwa strefa | 84.6 % | yes | Las — jar | 99.8 % | 84.6 % | yes |
| Martwa strefa II | 70.2 % | yes | Martwa strefa | 84.6 % | 69.4 % | yes |
| Martwa strefa III | 52.8 % | yes | Martwa strefa II | 70.2 % | 36.2 % | yes |
| Las — jar II | 94 % | yes | Las — jar | 99.8 % | 94 % | yes |
| Las — jar III | 83.6 % | yes | Las — jar II | 94 % | 83.6 % | yes |
| Las — wataha II | 100 % | yes | Las — wataha | 46.6 % | 42 % | yes |
| Las — wataha III | 93 % | yes | Las — wataha II | 100 % | 93 % | yes |

Every rule of the best program usable by the character built for its map: 39 maps checked, none failed.

The measurement at 6/8/9 (history, not applied) is in `author-measurement-689.md` beside this report.

## Files and commits

- `38f8873e` feat: the dead zone maps ask for bandages in the backpack
  - `src/browser/sim/data/maps.ts` (+32 -11)
  - `tests/sim/saved-game-suppression.test.mjs` (+62 -6)
  - `tests/view/map-lines.test.mjs` (+5 -1)
  - `tests/view/map-page.test.mjs` (+4 -2)
- `9139a9c7` test: reference programs that hold bandages for the goal
  - `tests/sim/reference-programs.mjs` (+90 -0)
  - `.claude/skills/loop2-balance/SKILL.md` (+12 -9)
  - `.agents/skills/loop2-balance/SKILL.md` (+12 -9)
- `b0966fa4` feat: ask for 7 and 8 bandages on the harder dead zones
  - `src/browser/sim/data/maps.ts` (7 lines changed; line counts of the whole change against the base stay as above)

Not pushed. No foundation entry written (the settlements are recorded in the data's comments and the skill).

**Changed existing tests, each for a cause in the requirement:**

- `saved-game-suppression`: its cases complete Martwa strefa, which the program `LIVING` can no longer do (no bandages in the backpack). Martwa strefa now gets a program `BANDAGING` (club and hide shield, drops the loot, makes 6 bandages from moss), with seeds found by search (completion 8, walk-ending 1827).
- `map-lines`, `map-page`: „Odbiera” now starts with „Na tę mapę nie wniesiesz: opatrunek, mech, okład z ziół, zioło.” (the map's new `keepsOut`), so the expected lists and the count of warning lines (10 to 11) changed.

No invariant test changed. No new test: the change is data, and existing tests of `keepsOut` and of the backpack goal cover the mechanisms.

## Checks

- `npm run build`: exit 0.
- `python -B .../heavy.py --free 10 -- node --test --test-concurrency=6 "tests/sim/*.test.mjs" "tests/view/*.test.mjs" "tests/balance/*.test.mjs"`, first run before the test edits: failed, 7559 pass, 5 fail (two in saved-game-suppression, one in map-lines, two in map-page, all from the requirement).
- `node --test` on the three edited test files: exit 0, 40 pass.
- The same full sim/view/balance command with `--test-concurrency=2`, after the raise and the edits: exit 0, 7564 pass, 0 fail.
- `npx prettier --check` on the changed source and test files: first exit 1 on `reference-programs.mjs`, fixed with `--write`; final exit 0.
- `npx eslint` on the same files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 error, 0 warn, 132 info.
- `npm test -- tests/quality/test_function_and_file_size.py` and `test_quality_invariants.py`: exit 0.
- `npm test -- tests/agent_workflow/test_*.py` (each file): exit 0. The same loop also passed the helper `scene_art_support.py`, which the command refuses (exit 2, not a test file).
- `node balance/cli.mjs progression --jobs 6 --saved <main checkout>/.runs/pomiary/saved` (quick): base exit 0, change at 6/7/8 exit 0, change at 6/8/9 exit 0.
- After the return to 6/7/8: `npm run build` exit 0; `node --test` on the 26 test files that name the dead zone maps (through `heavy.py`, 6 processes): exit 0, 364 pass, 0 fail; `npx prettier --check` on those files and `maps.ts`, and `npx eslint` on `maps.ts`: exit 0. The full sim/view/balance run above was made at 8 and 9 and was not repeated.

**Not run:** the whole `npm test` locally (the handoff leaves it to CI); `progression --full` (the handoff forbids it; the night advisor makes it); e2e tests.

**Checks over 15 minutes:** the quick `progression` of base and of the change at 6/7/8, run at the same time with `--jobs 6` each: 07:56 to 08:23, about 27 minutes. The instrument has `--jobs`, so more threads can be given. The repeat at 6/8/9, alone and reusing saved results, took about 6 minutes.

## Own-work check

- Requirement most likely unmet, point 2 (the chest gives none of the four, pockets still go in): in the running game, a map run on Martwa strefa with a chest holding bandage, moss, poultice and herb, all named in the take list beside 7 berry and 3 stick, started with „Plecak 10/15”, which is the berries and sticks alone. Passed.
- Point 5, the programs equal the trial programs of the task: the measurement at 8 and 9 gave II 50.4 % and III 35.8 %, exactly the task's trial values for 7/8/9, and at 7 and 8 gives the chosen 70.2 % and 52.8 %. Passed.

## Walk of the running product

Where: Windows 11, headless Chrome through `playwright-cli`, `npm run local` at https://127.0.0.1:61742, made-up account at example.test, saved state composed with the built simulation; computer 1280 x 720 and phone 360 x 740.

| Case | Verdict |
| --- | --- |
| Map pages of I, II, III: goal sentence and long sentence with 6, 7, 8, bar „Opatrunek w plecaku 0 / n”; „Odbiera” sentence (computer; „Odbiera” seen before the return to 7 and 8, which did not touch it) | pass |
| Catalog by resources, row of Martwa strefa (seen before the return to 7 and 8, its number unchanged) shows „9 h · 3 do pokonania · 6 × Opatrunek” (phone) | pass |
| Map page of III on the phone | pass, nothing over its frame, no sideways scroll |
| Header of a map run with three bars, phone (III, paused) | pass; two labels break into two lines, nothing over its frame |
| Header of a map run with three bars, computer (III, paused) | bars right; „Zakończ” wraps to a second line, nothing overlaps or is cut |
| Entry into Martwa strefa: the four kept-out things do not enter the backpack (walked before the return to 7 and 8) | pass |
| Side observation: on the phone map page of III the link „Wróć do niego i je zakończ…” of the send card stands inside a sentence (flagged by `phone-measure.js`); the change does not touch it | outside the task |

About the wrap (inference, not measured): the header is `flex-wrap: wrap`, and the free space in the first line was a few pixels short; the longest map name and the „(pauza)” of the clock contribute, so running or on a wider window it probably fits.

What I did not check: the completion of the goal in the running interface (covered by the simulation tests); the catalog rows of II and III; the header of I and II, and of III while running; the pockets' bandages on the run screen (pocket bandages are exercised by the measurement and the trial); windows wider than 1280.

Screenshots at 6/7/8 (public screenshots repository, commit 17986137, only the made-up account; the earlier ones showing 9 are out of date):

- https://github.com/mariusznazar/screenshots/blob/1798613760d6ae12445952723dc3515f47f1c748/loop2/trudniejsza-martwa-strefa/run-desktop.png?raw=true
- https://github.com/mariusznazar/screenshots/blob/1798613760d6ae12445952723dc3515f47f1c748/loop2/trudniejsza-martwa-strefa/run-phone.png?raw=true
- https://github.com/mariusznazar/screenshots/blob/1798613760d6ae12445952723dc3515f47f1c748/loop2/trudniejsza-martwa-strefa/map-phone.png?raw=true

The consoles of the passes held only the 401 of `/api/account` before login.

## Reaches beyond the dispatch

- A branch `loop2/trudniejsza-martwa-strefa` pushed to `mariusznazar/screenshots` (the way the walk shows screenshots to the human); the task branch was not pushed.
- Read product code outside the changed files (`gear.ts`, `pieces.ts`, `skills.ts`, view lines and run header styles) to repair the test and judge the layout.
- `npm ci` in the base working copy, so that it could measure.

## Working copies

All stood under `.runs/` or ignored directories of the task's worktree and are removed: `.runs/author/base` (git worktree of e5d4158a, removed with `git worktree remove --force` and `git worktree prune`), `.runs/author/` (scripts, logs, tables), `.runs/screenshots` (clone), `.playwright-cli/` (browser files), `.runs/checks/walk-console.txt`. For the return to 6/7/8, `.runs/author/`, `.runs/screenshots` and `.playwright-cli/` were made again at the same places and removed. Kept beside this report: `author-trial.mjs`, `author-trial-678.txt`, `author-trial-689.txt`, `author-measurement-base.md`, `author-measurement-678.md`, `author-measurement-689.md`.

## Other places that state what changed

- Searched for „Martwa strefa”, „deadZone”, „57 programs”, the sentences of the conditions, and the group-order rule („below every group”, „built on a base program”, „takes time from survival”, „keeps out of the chest”).
- Changed: both copies of the balance skill (count 57 to 59, the order rule), the comments in `maps.ts`.
- Only named: `foundations/decisions.md` near line 6757 (the mark of the ore, still true), the styleguide near line 1314 (look of the scene, unaffected), `README` (graphics, unaffected), the docblock of `deadZoneClubAndBandages` in `reference-programs.mjs` (its own order of groups, still true).

## Unread material

- The foundation entries D-136, D-187, D-427, D-438, D-448, D-449, D-455, D-464, D-488: the output of the lookup was large and only its start was shown at that reading; D-438, D-448, D-464 and D-488 were read again in the parts that bear on the conditions, not whole.
- `tests/sim/reference-programs.mjs`: read in the changed and related ranges, not whole.
- `progression-5bbcecf1.txt` (last full measurement): its head only.

## Searches not found or unclear

- None.

## Choices

- `BANDAGING` in the suppression test is a test program of its own rather than a reference program, so the test does not move with a change of the references; cost if wrong: a second place to repair when the map's goal changes.
- The trial gives the chest from above and takes the practice from the quick measurement; rejected: a trial on the stock brought out of the earlier maps, which the task's wording („z zapasem danym z góry”) excludes. Cost if wrong: the trial numbers Mariusz decides on would differ.
- „Best result of the trial” is the best share over the two programs and both variants of a map.
- Group names „Łup” and „Głód” stand with Polish letters, where the trial diff wrote them without; behaviour is the same.
- The header wrap was left as it is; rejected: a change of the header's styles, which the task does not ask and the styleguide part would own. Cost if wrong: one button on a second line at the narrowest computer width.

## Problems observed

- The first base measurement failed: the base working copy had no `node_modules`, which `scripts/build.mjs` reaches by a relative path; verified by running `npm ci` there, after which it passed.

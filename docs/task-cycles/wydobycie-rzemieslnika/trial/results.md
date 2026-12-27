# „Zbocze — żleb” — the trial and its results (slice 27)

The rung „Zbocze — żleb II” (slice 29) stands at the end of this file, and before it the trial of prices. The trial of prices on the working „Zbocze — odkrywka” (slice 28) has the map, its program and its table for task 15.

**Chosen:** whetstone 6 uses (was 4); sticks on 0.4 of the tiles of the map (was 0.5). Setting `w6 k0.4`. Everything else of the map, the ore, the pickaxe and the reference program stays.

## How it is played

- `node prepare.mjs <saved results>` builds the character by `measureProgression` and writes `character.json`; `node compare.mjs <suite> --settings "<name>"` plays a suite of `suites.mjs`; the numbers of a setting are laid in memory (`settings.mjs`). All from the worktree's root, with the game built. `results.jsonl` holds every result with the numbers it was played with.
- Seeds 1-1000, cut at 4000 game minutes; 1-4000 where said. No run reached the cap.
- **The character is that of `progression`:** the practice the craftsman's maps before the gully pay (`toolCrafting` 36, level 5; `extraction` 0), the branches „Ostrzenie”, `keenEye`, `quickMeal`, `quickFlint`, the pickaxe and the hide carrier. `progression` buys „Ostrzenie” itself, so nothing was added for it.
- **Added by the script:** the ranks of „Wydobycie” and „Wytrzymałe narzędzia” a case names, laid over the character without points; the whetstone in the chest; for each seed an entrance pickaxe drawn by the game's `drawPiece` from a maker of level 4 (or 1), with „Wytrzymałe narzędzia” where the case has them. A pickaxe made on the map comes from the character, whose level is 5; the bonus of a maker stops at level 4.
- **The program** is the reference program with its list and the rules a case changes. Each list has a flint, 8 sticks and 4 berries where the case does not say otherwise; the backpack holds 20.

## The criteria at the chosen setting

| Criterion | Result | Holds |
| --- | --- | --- |
| Sharpening against none, maker of level 1 | 44.4 % against 0 % | yes |
| the same, maker of level 4 | 45.1 % against 0 % | yes |
| full „Wytrzymałe narzędzia” | 45.9 % against 0 % | yes |
| „Pewny cios” in full | 46.3 % against 0 % | yes |
| „Szybki cios” in full | 46.1 % against 0 % | yes |
| „Lekka ręka” in full | 46.7 % against 0 % | yes |
| „Rozłupanie”, split for the last two ores | 46 % against 0 % | yes |
| „Bogata żyła” | 48 % against 11 % | yes |
| „Bogata żyła” and full „Wytrzymałe narzędzia” | 48 % against 32 % | yes |
| Sharpening against new pickaxes, 6 places | 45.1 % against 30.4 % | yes |
| the same, 9 places | 42 % against 35.7 % | yes |
| with „Rozłupanie” on both sides, 6 places | 46 % against 33 % | yes |
| with „Rozłupanie” on both sides, 9 places, the best use on each side | 42.3 % against 35.7 % | yes |
| 3 stones and a whetstone made there against 3 stones | 44.7 % against 18.1 % | yes |
| The best stock of stones (7) against a whetstone made there and no stone | 46 % against 37.1 % at the best | yes |
| The best stock of stones (7) does not win over one whetstone brought | 46 % against 45.1 %, or 46.8 % with berries in the freed places; repeated on 1-4000: 43.3 % against 42.3 %, or 43.6 %, under the 2 that would count | yes |

A program that always splits breaks its only pickaxe at the first ore and solves nothing with or without sharpening, so „Rozłupanie” is compared by its best use.

## Every setting tried

Solved in 100. `before` is the data before this slice; a name gives what differs from it: w whetstone uses, p pickaxe uses, t temperature, o ore asked, c wolves in 1000 minutes (4), k, b, d the density of sticks (0.5), berries (0.4) and ore (0.5).

Columns: s3-s7 so many stones; wb, wb7 one whetstone brought, with 4 and 7 berries; s3wm 3 stones and a whetstone made; wm, wm7 a whetstone made and no stone; rvst- and rvst+ „Bogata żyła” with full „Wytrzymałe narzędzia” without and with sharpening; np 4 stones and 2 ropes for new pickaxes; npsp and s6sp the same and 6 stones with „Rozłupanie”.

```
setting                         s3    s4    s5    s6    s7    wb   wb7  s3wm    wm   wm7 rvst- rvst+    np  npsp  s6sp
before (1-1000)               20.6  39.4  48.6  52.1  53.2  39.4  40.6  51.1  37.9    39  37.2  55.5  35.5  38.8  53.2
w5 (1-1000)                   20.6  39.4  48.6  52.1  53.2  48.6  50.1    52  40.8  41.8  37.2  55.5  35.5  38.8  53.2
w6 (1-1000)                   20.6  39.4  48.6  52.1  53.2  52.1  53.5  51.9    42  42.9  37.2  55.5  35.5  38.8  53.2
t6 (1-1000)                   20.3  39.1  48.1  51.6  52.7  39.1  40.2  50.6  37.4  38.9  36.6  54.7  34.8  37.8  52.7
p35 (1-1000)                  27.7  42.7  49.8  52.5  53.2  42.7  44.1  51.1    41    42  41.7  55.5  44.3    46  53.4
p40 (1-1000)                  32.6  45.4  50.9  52.8  53.2  45.4  46.8  51.1  42.7  43.5  46.5  55.5  46.8  47.8  53.7
w5 t6 (1-1000)                20.3  39.1  48.1  51.6  52.7  48.1  49.5  51.6  40.4  41.4  36.6  54.7  34.8  37.8  52.7
w5 p35 (1-1000)               27.7  42.7  49.8  52.5  53.2  49.8  51.2    52    44  45.1  41.7  55.5  44.3    46  53.4
w5 p35 t6 (1-1000)            27.4  42.4  49.3    52  52.7  49.3  50.6  51.6  43.5  44.7  40.9  54.7  43.1  45.1  52.9
t5 (1-1000)                   20.3    39    48  51.5  52.6    39  40.2  50.4  37.4  38.9  36.6  54.6  34.6  37.7  52.5
w5 t5 (1-1000)                20.3    39    48  51.5  52.6    48  49.3  51.2  40.4  41.3  36.6  54.6  34.6  37.7  52.5
w5 p33 (1-1000)                 24  41.6  48.9  52.3  53.2  48.9  50.4    52  42.4  43.5  41.7  55.5  40.2  42.8  53.3
w6 c5 (1-1000)                19.9  38.5  47.3  50.5  51.6  50.5  51.4  49.9  40.1  41.3  36.9  54.6  34.1  37.3  51.6
w6 c6 (1-1000)                19.4  37.9  46.4  49.5  50.4  49.5  49.9  48.2  38.1  39.3  36.4  53.6  32.9  36.4  50.4
w6 k0.45 (1-1000)             19.4  36.7    45  48.4  49.3  48.4  50.1  48.1  38.9  39.8  34.7  51.5  33.1  35.9  49.4
w6 k0.4 (1-1000)              18.1  34.2  41.9  45.1    46  45.1  46.8  44.7  36.1  37.1    32    48  30.4    33    46
w6 b0.35 (1-1000)             18.8  36.5  44.9  48.2    49  48.2  49.3  48.1    39  39.3  34.3  50.9  32.9    36  48.9
w6 d0.4 (1-1000)              17.5  33.7  41.3  44.3  45.2  44.3  45.6  43.9  35.8  36.5  31.9  47.7  30.4  32.9  45.2
w6 t5 (1-1000)                20.3    39    48  51.5  52.6  51.5  52.7  51.3  41.6  42.7  36.6  54.6  34.6  37.7  52.5
o7 (1-1000)                   35.6  47.9  52.1  53.3  53.5  47.9  49.8  51.8  41.3  41.7  37.2  55.5  43.9  46.2  54.2
w5 o7 (1-1000)                35.6  47.9  52.1  53.3  53.5  52.1    54  52.3  42.2  43.2  37.2  55.5  43.9  46.2  54.2
w5 t6 o7 (1-1000)             35.3  47.4  51.6  52.8    53  51.6  53.2  51.9  41.7  42.9  36.6  54.7  42.9  45.1  53.7
t6 o7 (1-1000)                35.3  47.4  51.6  52.8    53  47.4    49  51.4  40.7  41.5  36.6  54.7  42.9  45.1  53.7
o6 (1-1000)                   46.3    52  53.8  54.2  54.2    52  54.3  52.9  42.4    43  50.4  56.1    48  48.9  55.3
o6 k0.4 (1-1000)                40  44.7  46.5  46.8  46.8  44.7  47.2  45.5  36.6  37.3  43.8  48.7  41.1  42.2  47.9
w6 o9 (1-1000)                 9.5    27  42.3  49.5  52.1  49.5  50.7  51.2    41  41.7  16.6  54.8  24.3  27.5  51.3
p40 o9 (1-1000)                 17  35.4  46.6  51.5  52.5  35.4  36.4  49.3    38    39  31.2  54.8  42.4  44.5  52.3
w5 p40 o9 (1-1000)              17  35.4  46.6  51.5  52.5  46.6    48  50.9  43.5  45.7  31.2  54.8  42.4  44.5  52.3
o7 (1-4000)                      -     -     -     -  51.8  45.9    47     -     -     -     -     -     -     -     -
w5 o7 (1-4000)                   -     -     -     -  51.8  50.2  51.3     -     -     -     -     -     -     -     -
```

What the settings show:

- **4 uses fail** at 8 ores: the best stones win over one whetstone, 53.2 % against 40.6 %, since the hide carrier gives room for 6 or 7 stones; the trial of the task had none.
- **5 uses fail** too. On 1-1000 the difference is under 4, so it was repeated on 1-4000, where 2 suffice:

| Setting | Case | Solved |
| --- | --- | --- |
| w5 | 7 stones | 51% |
| w5 | 1 whetstone brought | 46.6% |
| w5 | 1 whetstone brought, 7 berries | 47.5% |
| w5 k0.4 | 7 stones | 43.3% |
| w5 k0.4 | 1 whetstone brought | 39.4% |
| w5 k0.4 | 1 whetstone brought, 7 berries | 40.5% |
| w5 o7 | 7 stones | 51.8% |
| w5 o7 | 1 whetstone brought | 50.2% |
| w5 o7 | 1 whetstone brought, 7 berries | 51.3% |

- **6 uses hold** in every setting tried with them.
- **7 ores** with 4 uses fail: on 1-4000 51.8 % against 47 %. With 5 uses 7 ores hold, `w5 o7` 51.8 % against 51.3 % on 1-4000, but the map asks for less and 5 uses change the whetstone all the same.
- **6 ores** and 4 uses hold every column, with small margins: „Bogata żyła” with „Wytrzymałe narzędzia” 50.4 % against 56.1 %, or 43.8 % against 48.7 % with fewer sticks. The map would ask for fewer ores than the „odkrywka” (7) and its texts would change.
- **The temperature** from 7 to 5 °C moves the share by under 1; the sticks move it most.
- **Sticks at 0.4** bring the reference program on seeds 1-500 from 50.8 % to 45 % (47.6 % at 0.45), inside the 14-50 the task aims at; no comparison changes its side.

`progression` at the chosen setting, whose pickaxe has the middle 30 uses: 43.4 % on its default seeds 1-500, Zbocze 22 %; 40 % and 25 % on 1-100; 0 % with the character of Zbocze, so the map is harder than its opener. Before the slice it gave 45 % on 1-100.

## The chosen setting in full (`w6 k0.4`)

### stones

| Case | Solved | Median minutes | Deaths |
| --- | --- | --- | --- |
| 0 stones | 0% | null | combat 276, cold 723, hunger 1 |
| 1 stones | 0% | null | combat 267, cold 731, hunger 2 |
| 2 stones | 3.1% | 480 | combat 251, cold 716, hunger 2 |
| 3 stones | 18.1% | 566 | combat 217, cold 601, hunger 1 |
| 4 stones | 34.2% | 622 | combat 198, cold 458, hunger 2 |
| 5 stones | 41.9% | 663 | combat 180, cold 400, hunger 1 |
| 6 stones | 45.1% | 690 | combat 174, cold 374, hunger 1 |
| 7 stones | 46% | 696 | combat 173, cold 366, hunger 1 |
| 8 stones, 3 berries | 44.8% | 702 | combat 121, cold 404, hunger 27 |
| 9 stones, 2 berries | 42% | 722 | cold 486, combat 89, hunger 5 |

### sharpening

| Case | Solved | Median minutes | Deaths |
| --- | --- | --- | --- |
| maker of level 1: does not sharpen | 0% | null | combat 284, cold 715, hunger 1 |
| maker of level 1: sharpens | 44.4% | 684 | combat 176, cold 379, hunger 1 |
| maker of level 4: does not sharpen | 0% | null | combat 276, cold 723, hunger 1 |
| maker of level 4: sharpens | 45.1% | 690 | combat 174, cold 374, hunger 1 |
| sturdyTools full: does not sharpen | 0% | null | combat 281, cold 718, hunger 1 |
| sturdyTools full: sharpens | 45.9% | 692 | combat 173, cold 367, hunger 1 |
| sureBlow full: does not sharpen | 0% | null | combat 275, cold 724, hunger 1 |
| sureBlow full: sharpens | 46.3% | 580 | combat 171, cold 365, hunger 1 |
| quickBlow full: does not sharpen | 0% | null | combat 286, cold 712, hunger 2 |
| quickBlow full: sharpens | 46.1% | 563 | combat 166, cold 372, hunger 1 |
| lightHand full: does not sharpen | 0% | null | combat 279, cold 719, hunger 2 |
| lightHand full: sharpens | 46.7% | 628 | combat 168, cold 364, hunger 1 |
| splitting, not used: does not sharpen | 0% | null | combat 276, cold 723, hunger 1 |
| splitting, not used: sharpens | 45.1% | 690 | combat 174, cold 374, hunger 1 |
| splitting, for the last two: does not sharpen | 0% | null | combat 276, cold 723, hunger 1 |
| splitting, for the last two: sharpens | 46% | 583 | combat 169, cold 370, hunger 1 |
| splitting, always: does not sharpen | 0% | null | combat 275, cold 724, hunger 1 |
| splitting, always: sharpens | 0% | null | combat 275, cold 724, hunger 1 |
| richVein: does not sharpen | 11% | 349 | combat 250, cold 639, hunger 1 |
| richVein: sharpens | 48% | 407 | combat 155, cold 364, hunger 1 |
| richVein and sturdyTools full: does not sharpen | 32% | 352 | combat 193, cold 486, hunger 1 |
| richVein and sturdyTools full: sharpens | 48% | 407 | combat 155, cold 364, hunger 1 |

### newPickaxes

| Case | Solved | Median minutes | Deaths |
| --- | --- | --- | --- |
| 6 stones: sharpens | 45.1% | 690 | combat 174, cold 374, hunger 1 |
| 4 stones and 2 ropes: new pickaxes | 30.4% | 822 | combat 227, cold 467, hunger 2 |
| 9 stones, 2 berries: sharpens | 42% | 722 | cold 486, combat 89, hunger 5 |
| 6 stones and 3 ropes, 2 berries: new pickaxes | 35.7% | 917 | cold 516, combat 115, hunger 12 |
| splitting (finish), 6 stones: sharpens | 46% | 583 | combat 169, cold 370, hunger 1 |
| splitting (finish), 4 stones and 2 ropes: new pickaxes | 33% | 814 | combat 221, cold 447, hunger 2 |
| splitting (finish), 9 stones, 2 berries: sharpens | 42.3% | 612 | cold 486, combat 86, hunger 5 |
| splitting (finish), 6 stones and 3 ropes, 2 berries: new pickaxes | 35.3% | 999 | cold 516, combat 116, hunger 15 |
| splitting (always), 6 stones: sharpens | 0% | null | combat 275, cold 724, hunger 1 |
| splitting (always), 4 stones and 2 ropes: new pickaxes | 0% | null | combat 296, cold 697, hunger 7 |
| splitting (always), 9 stones, 2 berries: sharpens | 0% | null | cold 812, combat 180, hunger 8 |
| splitting (always), 6 stones and 3 ropes, 2 berries: new pickaxes | 35.7% | 793 | cold 512, combat 122, hunger 9 |

### whetstone

| Case | Solved | Median minutes | Deaths |
| --- | --- | --- | --- |
| 3 stones | 18.1% | 566 | combat 217, cold 601, hunger 1 |
| 3 stones and a whetstone made, late | 44.6% | 912 | combat 187, cold 365, hunger 2 |
| 3 stones and a whetstone made, early | 44.7% | 918 | combat 185, cold 367, hunger 1 |
| a whetstone made, no stone | 36.1% | 1084 | combat 202, cold 436, hunger 1 |
| a whetstone made, no stone, 7 berries | 37.1% | 1066 | combat 252, cold 377 |
| 1 whetstone brought | 45.1% | 690 | combat 174, cold 374, hunger 1 |
| 1 whetstone brought, 7 berries | 46.8% | 694 | combat 216, cold 316 |
| 1 whetstone and 2 stones brought | 46.1% | 696 | combat 173, cold 365, hunger 1 |
| 2 whetstones brought | 46.1% | 696 | combat 173, cold 365, hunger 1 |

### told

| Case | Solved | Median minutes | Deaths |
| --- | --- | --- | --- |
| the reference program: sharpens and makes a new pickaxe | 45.1% | 690 | combat 174, cold 374, hunger 1 |
| the reference program without sharpening | 3% | 564 | combat 279, cold 688, hunger 3 |
| sureBlow 1, lightHand 2, richVein: does not sharpen | 43.7% | 383 | combat 166, cold 395, hunger 2 |
| sureBlow 1, lightHand 2, richVein: sharpens | 48.5% | 383 | combat 150, cold 364, hunger 1 |
| lightHand 2, richVein: does not sharpen | 39% | 383 | combat 176, cold 432, hunger 2 |
| lightHand 2, richVein: sharpens | 48.4% | 383 | combat 151, cold 364, hunger 1 |
| lightHand 2 and sturdyTools full: does not sharpen | 10% | 475 | combat 231, cold 666, hunger 3 |
| lightHand 2 and sturdyTools full: sharpens | 46.7% | 628 | combat 168, cold 364, hunger 1 |

`quarry` is a first look at the working „odkrywka” of the next trial: 7 ores, stone on 0.5 of the tiles, none brought, everything else as on the gully, the best of either side:

| Setting | Fetches stones | Makes a whetstone there |
| --- | --- | --- |
| q0.5 o7 | 47.0 % | 38.8 % |
| q0.5 w5 o7 | 47.0 % | 39.9 % |
| q0.5 w6 o7 | 47.0 % | 40.6 % |
| q0.5 w6 k0.4 o7 | 41.4 % | 35.4 % |

A whetstone made there does not win at any of them. The character is that of the gully, so this is no verdict of that trial, which stands at the end of this file.

## The data before the slice in full (`before`)

### stones

| Case | Solved | Median minutes | Deaths |
| --- | --- | --- | --- |
| 0 stones | 0% | null | combat 282, cold 717, hunger 1 |
| 1 stones | 0% | null | combat 266, cold 732, hunger 2 |
| 2 stones | 3.4% | 496 | combat 265, cold 699, hunger 2 |
| 3 stones | 20.6% | 562 | combat 218, cold 575, hunger 1 |
| 4 stones | 39.4% | 620 | combat 189, cold 415, hunger 2 |
| 5 stones | 48.6% | 663 | combat 166, cold 347, hunger 1 |
| 6 stones | 52.1% | 684 | combat 161, cold 317, hunger 1 |
| 7 stones | 53.2% | 691 | combat 159, cold 308, hunger 1 |
| 8 stones, 3 berries | 51.9% | 693 | combat 115, cold 340, hunger 26 |
| 9 stones, 2 berries | 48.9% | 703 | cold 418, combat 87, hunger 6 |

### sharpening

| Case | Solved | Median minutes | Deaths |
| --- | --- | --- | --- |
| maker of level 1: does not sharpen | 0% | null | combat 293, cold 706, hunger 1 |
| maker of level 1: sharpens | 51.2% | 675 | combat 162, cold 325, hunger 1 |
| maker of level 4: does not sharpen | 0% | null | combat 282, cold 717, hunger 1 |
| maker of level 4: sharpens | 52.1% | 684 | combat 161, cold 317, hunger 1 |
| sturdyTools full: does not sharpen | 0% | null | combat 291, cold 708, hunger 1 |
| sturdyTools full: sharpens | 53.1% | 688 | combat 159, cold 309, hunger 1 |
| sureBlow full: does not sharpen | 0% | null | combat 281, cold 718, hunger 1 |
| sureBlow full: sharpens | 53.6% | 579 | combat 156, cold 307, hunger 1 |
| quickBlow full: does not sharpen | 0% | null | combat 300, cold 698, hunger 2 |
| quickBlow full: sharpens | 52.9% | 557 | combat 155, cold 315, hunger 1 |
| lightHand full: does not sharpen | 0% | null | combat 297, cold 701, hunger 2 |
| lightHand full: sharpens | 53.8% | 623 | combat 155, cold 306, hunger 1 |
| splitting, not used: does not sharpen | 0% | null | combat 282, cold 717, hunger 1 |
| splitting, not used: sharpens | 52.1% | 684 | combat 161, cold 317, hunger 1 |
| splitting, for the last two: does not sharpen | 0% | null | combat 282, cold 717, hunger 1 |
| splitting, for the last two: sharpens | 53.2% | 579 | combat 154, cold 313, hunger 1 |
| splitting, always: does not sharpen | 0% | null | combat 285, cold 714, hunger 1 |
| splitting, always: sharpens | 0% | null | combat 285, cold 714, hunger 1 |
| richVein: does not sharpen | 13.2% | 349 | combat 251, cold 616, hunger 1 |
| richVein: sharpens | 55.5% | 383 | combat 138, cold 306, hunger 1 |
| richVein and sturdyTools full: does not sharpen | 37.2% | 349 | combat 189, cold 438, hunger 1 |
| richVein and sturdyTools full: sharpens | 55.5% | 383 | combat 138, cold 306, hunger 1 |

### newPickaxes

| Case | Solved | Median minutes | Deaths |
| --- | --- | --- | --- |
| 6 stones: sharpens | 52.1% | 684 | combat 161, cold 317, hunger 1 |
| 4 stones and 2 ropes: new pickaxes | 35.5% | 821 | combat 222, cold 419, hunger 4 |
| 9 stones, 2 berries: sharpens | 48.9% | 703 | cold 418, combat 87, hunger 6 |
| 6 stones and 3 ropes, 2 berries: new pickaxes | 41.5% | 916 | cold 453, combat 118, hunger 14 |
| splitting (finish), 6 stones: sharpens | 53.2% | 579 | combat 154, cold 313, hunger 1 |
| splitting (finish), 4 stones and 2 ropes: new pickaxes | 38.8% | 813 | combat 213, cold 395, hunger 4 |
| splitting (finish), 9 stones, 2 berries: sharpens | 49.2% | 606 | cold 418, combat 84, hunger 6 |
| splitting (finish), 6 stones and 3 ropes, 2 berries: new pickaxes | 41% | 994 | cold 455, combat 119, hunger 16 |
| splitting (always), 6 stones: sharpens | 0% | null | combat 285, cold 714, hunger 1 |
| splitting (always), 4 stones and 2 ropes: new pickaxes | 0% | null | combat 308, cold 684, hunger 8 |
| splitting (always), 9 stones, 2 berries: sharpens | 0% | null | cold 795, combat 195, hunger 10 |
| splitting (always), 6 stones and 3 ropes, 2 berries: new pickaxes | 41.6% | 787 | cold 450, combat 123, hunger 11 |

### whetstone

| Case | Solved | Median minutes | Deaths |
| --- | --- | --- | --- |
| 3 stones | 20.6% | 562 | combat 218, cold 575, hunger 1 |
| 3 stones and a whetstone made, late | 50.7% | 950 | combat 180, cold 310, hunger 3 |
| 3 stones and a whetstone made, early | 51.1% | 960 | combat 175, cold 312, hunger 2 |
| a whetstone made, no stone | 37.9% | 1168 | combat 207, cold 411, hunger 3 |
| a whetstone made, no stone, 7 berries | 39% | 1153 | combat 263, cold 347 |
| 1 whetstone brought | 39.4% | 620 | combat 189, cold 415, hunger 2 |
| 1 whetstone brought, 7 berries | 40.6% | 622 | combat 233, cold 361 |
| 1 whetstone and 2 stones brought | 52.1% | 684 | combat 161, cold 317, hunger 1 |
| 2 whetstones brought | 53.3% | 691 | combat 159, cold 307, hunger 1 |

### told

| Case | Solved | Median minutes | Deaths |
| --- | --- | --- | --- |
| the reference program: sharpens and makes a new pickaxe | 52.1% | 684 | combat 161, cold 317, hunger 1 |
| the reference program without sharpening | 3.2% | 544 | combat 285, cold 680, hunger 3 |
| sureBlow 1, lightHand 2, richVein: does not sharpen | 50.5% | 349 | combat 153, cold 340, hunger 2 |
| sureBlow 1, lightHand 2, richVein: sharpens | 55.9% | 383 | combat 134, cold 306, hunger 1 |
| lightHand 2, richVein: does not sharpen | 45.1% | 349 | combat 163, cold 384, hunger 2 |
| lightHand 2, richVein: sharpens | 55.8% | 383 | combat 135, cold 306, hunger 1 |
| lightHand 2 and sturdyTools full: does not sharpen | 11.2% | 450 | combat 243, cold 642, hunger 3 |
| lightHand 2 and sturdyTools full: sharpens | 53.8% | 623 | combat 155, cold 306, hunger 1 |

# The working „Zbocze — odkrywka” — the trial of prices (slice 28)

**The trial passes at the numbers of slice 27, so no number changed:** the pickaxe has 30 uses and takes 2 stones, a stick, a rope and 40 minutes; the whetstone holds **6** sharpenings and takes 2 ores and 20 minutes. „Zbocze — żleb” was not tuned again.

For task 15: this section holds the data of the map, the character, the program and the results. They stand as code in `working-pit.mjs`, beside `compare.mjs`.

## What was tried

- **The map** is „Zbocze — żleb” as tuned (sticks on 0.4 of the tiles) with 7 °C, 7 ores, and stone on 0.5 of the tiles by 15. It keeps out ore, pickaxe, whetstone and stone. It stands in memory only, after every map of the game, so its character may differ a little from the one task 15 will give it. Its layout, time and weather are those of the gully; task 15 gives it its own.
- **The character** is built by `measureProgression` for this map (`node prepare.mjs <saved results> pit`, written to `character-pit.json`): the practice the craftsman's maps before it pay, „Zbocze — żleb” included. It buys „Ostrzenie”, `keenEye`, `quickMeal` and `quickFlint`, and wears the gear the program of the gully names: the pickaxe and the hide carrier, no clothing beside them. It bought no branch of „Wydobycie”.
- **Added by the script:** the rank of „Rozłupanie”, laid over the character without points; for each seed an entrance pickaxe drawn from a maker of level 4. A pickaxe made on the map comes from the character. The flint, sticks, berries and ropes of the list stand in the chest.
- **The program** is that of the gully, walking for the stone. It takes 2 stones at a time and chips only while it holds one. The program of new pickaxes walks for stones the same way, 2 or 4 at a time, while it has a rope, and does not sharpen.
- **Equal places:** ropes stand against berries in the same number of places of „Zabierz”. Flint and 8 sticks are in every list.
- **„Rozłupanie”** is played two ways: `finish` splits for the last two ores, `always` whenever it can. Each side counts by its better way.
- Seeds 1-1000, cut at 4000 game minutes; no run reached the cap. Every difference that decides is at least 4 in 100, so nothing was repeated on 1-4000.
- To play it again: `node compare.mjs pit`, `pitTold` or `pitPrices`, with `--settings "m30"` and the like for other prices.

## The verdict

| Criterion | Sharpening or walking | The other | Difference | Holds |
| --- | --- | --- | --- | --- |
| (a) sharpening against none, no branch | 41.4 % | 0 % | 41.4 | yes |
| (a) sharpening against none, „Rozłupanie” | 43.5 % | 0 % | 43.5 | yes |
| (a) against new pickaxes, 15 places, no branch | 41.3 % | 31.9 % | 9.4 | yes |
| (a) the same, 16 places | 40.9 % | 33.5 % | 7.4 | yes |
| (a) against new pickaxes, 15 places, „Rozłupanie” on both sides | 43.5 % | 34.2 % | 9.3 | yes |
| (a) the same, 16 places | 43.4 % | 35.2 % | 8.2 | yes |
| (b) a whetstone made there does not win over walking for a stone | 41.4 % | 35.4 % | walking leads by 6.0 | yes |

The other side is always its best case at that number of places. A whetstone made there with walking for stones as well gives 37.6 %, so it does not win either.

What the other prices show, on this map alone:

- **The time of the pickaxe decides comparison (a).** At 20 minutes new pickaxes come to 39.3 % against 40.9 %, and at 30 to 36.8 %, a lead of 4.1 that barely counts. At 40 the lead is 7.4, at 60 it is 17.8.
- **The uses of the pickaxe** matter less: at 40 uses the lead over new pickaxes falls to 4.2, and a whetstone made there comes to 40.4 % against 40.9 %.
- **The sharpenings of the whetstone** hardly matter here: 4, 5, 6 and 8 give 33.8, 34.9, 35.4 and 35.6 %. The gully alone sets that number.

### The map in full

```json
{
 "name": "Zbocze — odkrywka",
 "region": "Zbocze",
 "kind": "slope",
 "layout": "slope6",
 "time": "noon",
 "weather": "overcast",
 "width": 5,
 "height": 5,
 "entrance": null,
 "ambientTemperature": 7,
 "stepMinutes": 8,
 "resources": [
  {
   "id": "ore",
   "density": 0.5,
   "stock": 15
  },
  {
   "id": "stick",
   "density": 0.4,
   "stock": 8,
   "renewMinutes": 40
  },
  {
   "id": "berry",
   "density": 0.4,
   "stock": 6,
   "renewMinutes": 50
  },
  {
   "id": "stone",
   "density": 0.5,
   "stock": 15
  }
 ],
 "attackers": [
  {
   "id": "wolf",
   "chancePerMinute": 0.004,
   "cooldownMinutes": 240
  }
 ],
 "solving": {
  "streak": 240,
  "extractedHere": {
   "item": "ore",
   "count": 7
  }
 },
 "solvingText": "240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 7 rud wydobytych na tej mapie, które postać ma w chwili rozwiązania",
 "goalText": "Cztery godziny bez jednej zmiany programu i siedem rud odłupanych ze skały, od której trzeba odchodzić po kamień.",
 "completionText": "Zbocze — odkrywka rozwiązane",
 "opensAfter": "slope",
 "keepsOut": [
  "ore",
  "pickaxe",
  "whetstone",
  "stone"
 ],
 "measuredBy": "craftsman"
}
```

### The practice of the character

```json
{"exploration":32,"smallItemGathering":637,"campfireCrafting":10,"eating":256,"oneHandedCombat":94,"toolCrafting":41,"fireStriking":119,"clothingCrafting":8,"weaponCrafting":11,"extraction":8}
```

### The program that walks for the stone and sharpens

Case „no branch, sharpens, 2 at a time, 6 berries”. Each line is a rule: its condition, then its action.

```
tripPlan {"take":[{"item":"flint","count":1},{"item":"stick","count":8},{"item":"berry","count":6}],"bring":[{"item":"ore","count":15}]}
Jedzenie when {"kind":"always"}
  {"kind":"satietyBelow","value":35} -> {"kind":"eat","item":"driedBerry"}
  {"kind":"satietyBelow","value":60} -> {"kind":"eat","item":"berry"}
Walka when {"kind":"always"}
  {"kind":"always"} -> {"kind":"strike","item":"stick"}
  {"connective":"all","parts":[{"kind":"opponentHealthBelow","value":100},{"kind":"itemAtLeast","item":"stick","value":1}]} -> {"kind":"equip","item":"stick"}
  {"kind":"always"} -> {"kind":"kick"}
Miejsce w plecaku when {"kind":"always"}
  {"kind":"always"} -> {"kind":"drop","item":"wolfHide"}
  {"kind":"always"} -> {"kind":"drop","item":"wolfFang"}
Miejsce na ognisko when {"connective":"all","parts":[{"kind":"itemAtLeast","item":"stick","value":8},{"kind":"awayFromCampfire"}]}
  {"kind":"always"} -> {"kind":"explore"}
  {"kind":"hereBelow","resource":"stick","value":1} -> {"kind":"wander"}
  {"kind":"hereBelow","resource":"berry","value":1} -> {"kind":"wander"}
  {"kind":"hereBelow","resource":"ore","value":1} -> {"kind":"wander"}
  {"kind":"always"} -> {"kind":"craftCampfire"}
Zimno when {"kind":"temperatureBelow","value":36}
  {"kind":"always"} -> {"kind":"flintCampfire"}
  {"kind":"itemBelow","item":"stick","value":2} -> {"kind":"gather","resource":"stick"}
  {"kind":"temperatureBelow","value":35.5} -> {"kind":"walkToCampfire"}
Bez ognia when {"connective":"all","parts":[{"kind":"temperatureBelow","value":36},{"kind":"campfireLeftBelow","value":1}]}
  {"kind":"itemAtLeast","item":"stick","value":8} -> {"kind":"craftCampfire"}
  {"kind":"itemBelow","item":"stick","value":8} -> {"kind":"gather","resource":"stick"}
  {"kind":"always"} -> {"kind":"walkToCampfire"}
  {"kind":"itemBelow","item":"stick","value":8} -> {"kind":"walkTo","resource":"stick"}
  {"kind":"always"} -> {"kind":"explore"}
  {"kind":"itemBelow","item":"stick","value":8} -> {"kind":"wander"}
Głód when {"connective":"all","parts":[{"kind":"satietyBelow","value":50},{"connective":"all","parts":[{"kind":"itemBelow","item":"berry","value":1},{"kind":"itemBelow","item":"driedBerry","value":1}]}]}
  {"kind":"always"} -> {"kind":"gather","resource":"berry"}
  {"kind":"itemBelow","item":"stick","value":2} -> {"kind":"gather","resource":"stick"}
  {"kind":"always"} -> {"kind":"walkTo","resource":"berry"}
  {"kind":"always"} -> {"kind":"explore"}
  {"kind":"always"} -> {"kind":"wander"}
Zamówienie when {"kind":"always"}
  {"kind":"itemAtLeast","item":"pickaxe","value":1} -> {"kind":"equip","item":"pickaxe"}
  {"kind":"always"} -> {"kind":"sharpen","item":"pickaxe"}
Suszenie when {"connective":"all","parts":[{"kind":"itemAtLeast","item":"berry","value":4},{"kind":"itemBelow","item":"driedBerry","value":2}]}
  {"kind":"always"} -> {"kind":"craft","item":"driedBerry"}
Najpierw when {"kind":"always"}
  {"kind":"itemBelow","item":"stick","value":2} -> {"kind":"gather","resource":"stick"}
  {"kind":"itemBelow","item":"berry","value":1} -> {"kind":"gather","resource":"berry"}
Materiał when {"kind":"itemBelow","item":"ore","value":7}
  {"connective":"all","parts":[{"kind":"itemBelow","item":"ore","value":7},{"kind":"itemBelow","item":"stone","value":2}]} -> {"kind":"gather","resource":"stone"}
  {"connective":"all","parts":[{"kind":"itemBelow","item":"ore","value":7},{"kind":"itemAtLeast","item":"stone","value":1}]} -> {"kind":"chip","resource":"ore"}
Zapasy when {"kind":"always"}
  {"kind":"itemBelow","item":"stick","value":3} -> {"kind":"gather","resource":"stick"}
  {"kind":"itemBelow","item":"berry","value":3} -> {"kind":"gather","resource":"berry"}
Droga when {"connective":"any","parts":[{"kind":"itemBelow","item":"ore","value":7},{"kind":"itemBelow","item":"stick","value":2}]}
  {"kind":"always"} -> {"kind":"explore"}
  {"kind":"itemBelow","item":"stick","value":2} -> {"kind":"walkTo","resource":"stick"}
  {"kind":"itemBelow","item":"berry","value":1} -> {"kind":"walkTo","resource":"berry"}
  {"connective":"all","parts":[{"kind":"itemBelow","item":"ore","value":7},{"kind":"itemBelow","item":"stone","value":1}]} -> {"kind":"walkTo","resource":"stone"}
  {"connective":"all","parts":[{"kind":"itemBelow","item":"ore","value":7},{"kind":"itemAtLeast","item":"stone","value":1}]} -> {"kind":"walkTo","resource":"ore"}
  {"connective":"any","parts":[{"kind":"itemBelow","item":"stick","value":2},{"kind":"itemBelow","item":"berry","value":1},{"kind":"itemBelow","item":"ore","value":7}]} -> {"kind":"wander"}
Obóz when {"kind":"always"}
  {"kind":"always"} -> {"kind":"walkToCampfire"}
```

### The program that makes new pickaxes instead

Case „no branch, new pickaxes, 3 ropes, 4 stones at a time, 4 berries”. Each line is a rule: its condition, then its action.

```
tripPlan {"take":[{"item":"flint","count":1},{"item":"rope","count":3},{"item":"stick","count":8},{"item":"berry","count":4}],"bring":[{"item":"ore","count":15}]}
Jedzenie when {"kind":"always"}
  {"kind":"satietyBelow","value":35} -> {"kind":"eat","item":"driedBerry"}
  {"kind":"satietyBelow","value":60} -> {"kind":"eat","item":"berry"}
Walka when {"kind":"always"}
  {"kind":"always"} -> {"kind":"strike","item":"stick"}
  {"connective":"all","parts":[{"kind":"opponentHealthBelow","value":100},{"kind":"itemAtLeast","item":"stick","value":1}]} -> {"kind":"equip","item":"stick"}
  {"kind":"always"} -> {"kind":"kick"}
Miejsce w plecaku when {"kind":"always"}
  {"kind":"always"} -> {"kind":"drop","item":"wolfHide"}
  {"kind":"always"} -> {"kind":"drop","item":"wolfFang"}
Miejsce na ognisko when {"connective":"all","parts":[{"kind":"itemAtLeast","item":"stick","value":8},{"kind":"awayFromCampfire"}]}
  {"kind":"always"} -> {"kind":"explore"}
  {"kind":"hereBelow","resource":"stick","value":1} -> {"kind":"wander"}
  {"kind":"hereBelow","resource":"berry","value":1} -> {"kind":"wander"}
  {"kind":"hereBelow","resource":"ore","value":1} -> {"kind":"wander"}
  {"kind":"always"} -> {"kind":"craftCampfire"}
Zimno when {"kind":"temperatureBelow","value":36}
  {"kind":"always"} -> {"kind":"flintCampfire"}
  {"kind":"itemBelow","item":"stick","value":2} -> {"kind":"gather","resource":"stick"}
  {"kind":"temperatureBelow","value":35.5} -> {"kind":"walkToCampfire"}
Bez ognia when {"connective":"all","parts":[{"kind":"temperatureBelow","value":36},{"kind":"campfireLeftBelow","value":1}]}
  {"kind":"itemAtLeast","item":"stick","value":8} -> {"kind":"craftCampfire"}
  {"kind":"itemBelow","item":"stick","value":8} -> {"kind":"gather","resource":"stick"}
  {"kind":"always"} -> {"kind":"walkToCampfire"}
  {"kind":"itemBelow","item":"stick","value":8} -> {"kind":"walkTo","resource":"stick"}
  {"kind":"always"} -> {"kind":"explore"}
  {"kind":"itemBelow","item":"stick","value":8} -> {"kind":"wander"}
Głód when {"connective":"all","parts":[{"kind":"satietyBelow","value":50},{"connective":"all","parts":[{"kind":"itemBelow","item":"berry","value":1},{"kind":"itemBelow","item":"driedBerry","value":1}]}]}
  {"kind":"always"} -> {"kind":"gather","resource":"berry"}
  {"kind":"itemBelow","item":"stick","value":2} -> {"kind":"gather","resource":"stick"}
  {"kind":"always"} -> {"kind":"walkTo","resource":"berry"}
  {"kind":"always"} -> {"kind":"explore"}
  {"kind":"always"} -> {"kind":"wander"}
Zamówienie when {"kind":"always"}
  {"kind":"itemAtLeast","item":"pickaxe","value":1} -> {"kind":"equip","item":"pickaxe"}
  {"kind":"emptyPlace","place":"mainHand"} -> {"kind":"craft","item":"pickaxe"}
Suszenie when {"connective":"all","parts":[{"kind":"itemAtLeast","item":"berry","value":4},{"kind":"itemBelow","item":"driedBerry","value":2}]}
  {"kind":"always"} -> {"kind":"craft","item":"driedBerry"}
Najpierw when {"kind":"always"}
  {"kind":"itemBelow","item":"stick","value":2} -> {"kind":"gather","resource":"stick"}
  {"kind":"itemBelow","item":"berry","value":1} -> {"kind":"gather","resource":"berry"}
Materiał when {"kind":"itemBelow","item":"ore","value":7}
  {"connective":"all","parts":[{"kind":"itemBelow","item":"ore","value":7},{"kind":"itemAtLeast","item":"rope","value":1},{"kind":"itemBelow","item":"stone","value":4}]} -> {"kind":"gather","resource":"stone"}
  {"connective":"all","parts":[{"kind":"itemBelow","item":"ore","value":7},{"connective":"any","parts":[{"kind":"itemAtLeast","item":"stone","value":2},{"kind":"itemBelow","item":"rope","value":1}]}]} -> {"kind":"chip","resource":"ore"}
Zapasy when {"kind":"always"}
  {"kind":"itemBelow","item":"stick","value":3} -> {"kind":"gather","resource":"stick"}
  {"kind":"itemBelow","item":"berry","value":3} -> {"kind":"gather","resource":"berry"}
Droga when {"connective":"any","parts":[{"kind":"itemBelow","item":"ore","value":7},{"kind":"itemBelow","item":"stick","value":2}]}
  {"kind":"always"} -> {"kind":"explore"}
  {"kind":"itemBelow","item":"stick","value":2} -> {"kind":"walkTo","resource":"stick"}
  {"kind":"itemBelow","item":"berry","value":1} -> {"kind":"walkTo","resource":"berry"}
  {"connective":"all","parts":[{"kind":"itemBelow","item":"ore","value":7},{"kind":"itemAtLeast","item":"rope","value":1},{"kind":"itemBelow","item":"stone","value":2}]} -> {"kind":"walkTo","resource":"stone"}
  {"connective":"all","parts":[{"kind":"itemBelow","item":"ore","value":7},{"connective":"any","parts":[{"kind":"itemAtLeast","item":"stone","value":2},{"kind":"itemBelow","item":"rope","value":1}]}]} -> {"kind":"walkTo","resource":"ore"}
  {"connective":"any","parts":[{"kind":"itemBelow","item":"stick","value":2},{"kind":"itemBelow","item":"berry","value":1},{"kind":"itemBelow","item":"ore","value":7}]} -> {"kind":"wander"}
Obóz when {"kind":"always"}
  {"kind":"always"} -> {"kind":"walkToCampfire"}
```

### Every case of the trial

| Case | Solved | Median minutes | Deaths |
| --- | --- | --- | --- |
| no branch, does not sharpen | 0% | none | cold 705, combat 295 |
| splitting (finish), does not sharpen | 0% | none | cold 705, combat 295 |
| splitting (always), does not sharpen | 0% | none | cold 696, combat 302, hunger 2 |
| no branch, sharpens, 2 at a time, 4 berries | 41.4% | 960 | cold 373, combat 213 |
| splitting (finish), sharpens, 2 at a time, 4 berries | 43.5% | 785 | cold 367, combat 198 |
| splitting (always), sharpens, 2 at a time, 4 berries | 0% | none | cold 696, combat 302, hunger 2 |
| no branch, sharpens, 2 at a time, 6 berries | 41.3% | 941 | combat 269, cold 318 |
| splitting (finish), sharpens, 2 at a time, 6 berries | 43.5% | 776 | combat 251, cold 314 |
| splitting (always), sharpens, 2 at a time, 6 berries | 0% | none | combat 354, cold 646 |
| no branch, sharpens, 2 at a time, 7 berries | 40.9% | 951 | combat 270, cold 321 |
| splitting (finish), sharpens, 2 at a time, 7 berries | 43.4% | 777 | combat 250, cold 316 |
| splitting (always), sharpens, 2 at a time, 7 berries | 0% | none | cold 648, combat 352 |
| no branch, new pickaxes, 2 ropes, 2 stones at a time, 4 berries | 31.6% | 1000 | cold 417, combat 261, hunger 6 |
| splitting (finish), new pickaxes, 2 ropes, 2 stones at a time, 4 berries | 33.8% | 1000 | cold 401, combat 254, hunger 7 |
| splitting (always), new pickaxes, 2 ropes, 2 stones at a time, 4 berries | 0% | none | cold 686, combat 311, hunger 3 |
| no branch, new pickaxes, 2 ropes, 4 stones at a time, 4 berries | 31.8% | 1055 | cold 420, combat 257, hunger 5 |
| splitting (finish), new pickaxes, 2 ropes, 4 stones at a time, 4 berries | 34.2% | 1041 | cold 402, combat 251, hunger 5 |
| splitting (always), new pickaxes, 2 ropes, 4 stones at a time, 4 berries | 0% | none | cold 687, combat 309, hunger 4 |
| no branch, new pickaxes, 3 ropes, 2 stones at a time, 3 berries | 31.6% | 1076 | cold 456, hunger 30, combat 198 |
| splitting (finish), new pickaxes, 3 ropes, 2 stones at a time, 3 berries | 34.1% | 1037 | cold 446, hunger 28, combat 185 |
| splitting (always), new pickaxes, 3 ropes, 2 stones at a time, 3 berries | 28.3% | 1216 | combat 177, cold 516, hunger 24 |
| no branch, new pickaxes, 3 ropes, 4 stones at a time, 3 berries | 31.9% | 1128 | cold 447, hunger 29, combat 205 |
| splitting (finish), new pickaxes, 3 ropes, 4 stones at a time, 3 berries | 32.8% | 1126 | cold 444, hunger 28, combat 200 |
| splitting (always), new pickaxes, 3 ropes, 4 stones at a time, 3 berries | 30.7% | 1224 | cold 495, hunger 24, combat 174 |
| no branch, new pickaxes, 3 ropes, 2 stones at a time, 4 berries | 33.3% | 1049 | cold 392, combat 269, hunger 6 |
| splitting (finish), new pickaxes, 3 ropes, 2 stones at a time, 4 berries | 35.2% | 1030 | cold 385, combat 255, hunger 8 |
| splitting (always), new pickaxes, 3 ropes, 2 stones at a time, 4 berries | 29.1% | 1160 | cold 451, combat 258 |
| no branch, new pickaxes, 3 ropes, 4 stones at a time, 4 berries | 33.5% | 1133 | cold 397, combat 263, hunger 5 |
| splitting (finish), new pickaxes, 3 ropes, 4 stones at a time, 4 berries | 34.2% | 1092 | cold 392, combat 261, hunger 5 |
| splitting (always), new pickaxes, 3 ropes, 4 stones at a time, 4 berries | 31.7% | 1173 | cold 439, combat 241, hunger 3 |
| a whetstone made, 4 berries | 34.8% | 920 | cold 431, combat 221 |
| a whetstone made, 6 berries | 35.3% | 874 | combat 269, cold 378 |
| a whetstone made, 7 berries | 35.4% | 878 | combat 267, cold 379 |

### Told without a condition

| Case | Solved | Median minutes | Deaths |
| --- | --- | --- | --- |
| sharpens, 1 at a time, 6 berries | 39.8% | 945 | cold 323, combat 279 |
| sharpens, 3 at a time, 6 berries | 41.4% | 966 | combat 267, cold 319 |
| sharpens, 4 at a time, 6 berries | 41.1% | 985 | combat 271, cold 318 |
| a whetstone made after stones fetched, 6 berries | 37.6% | 1197 | combat 291, cold 333 |
| sharpens and makes a new pickaxe, 1 rope, 5 berries | 41.5% | 949 | combat 266, cold 319 |
| no branch, new pickaxes, 4 ropes, 2 stones at a time, 3 berries | 31% | 1071 | cold 461, hunger 29, combat 200 |
| splitting (finish), new pickaxes, 4 ropes, 2 stones at a time, 3 berries | 34.1% | 1037 | cold 446, hunger 28, combat 185 |
| splitting (always), new pickaxes, 4 ropes, 2 stones at a time, 3 berries | 28.3% | 1216 | combat 177, cold 516, hunger 24 |
| no branch, new pickaxes, 4 ropes, 2 stones at a time, 4 berries | 32.8% | 1046 | cold 393, combat 273, hunger 6 |
| splitting (finish), new pickaxes, 4 ropes, 2 stones at a time, 4 berries | 35.1% | 1025 | cold 386, combat 255, hunger 8 |
| splitting (always), new pickaxes, 4 ropes, 2 stones at a time, 4 berries | 29.1% | 1160 | cold 451, combat 258 |
| no branch, sharpens, 2 at a time, 8 berries | 41.9% | 954 | combat 261, cold 320 |
| splitting (finish), sharpens, 2 at a time, 8 berries | 43.9% | 774 | combat 245, cold 316 |
| splitting (always), sharpens, 2 at a time, 8 berries | 0% | none | cold 647, combat 353 |

### Other prices, told

w uses of the whetstone (6), m minutes of making a pickaxe (40), p uses of the pickaxe (30). Solved in 100.

| Case | asCommitted | w4 | w5 | w8 | m20 | m30 | m60 | p35 | p40 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| no branch, sharpens, 2 at a time, 7 berries | 40.9 | 40.9 | 40.9 | 40.9 | 40.9 | 40.9 | 40.9 | 40.9 | 40.9 |
| splitting (finish), sharpens, 2 at a time, 7 berries | 43.4 | 43.4 | 43.4 | 43.4 | 43.4 | 43.4 | 43.4 | 43.4 | 43.4 |
| no branch, new pickaxes, 3 ropes, 2 stones at a time, 4 berries | 33.3 | 33.3 | 33.3 | 33.3 | 39.3 | 36.6 | 22.6 | 35.8 | 36.7 |
| splitting (finish), new pickaxes, 3 ropes, 2 stones at a time, 4 berries | 35.2 | 35.2 | 35.2 | 35.2 | 41 | 38.3 | 25.3 | 37.2 | 37.9 |
| splitting (always), new pickaxes, 3 ropes, 2 stones at a time, 4 berries | 29.1 | 29.1 | 29.1 | 29.1 | 36 | 32.6 | 18.3 | 29.1 | 29.1 |
| no branch, new pickaxes, 3 ropes, 4 stones at a time, 4 berries | 33.5 | 33.5 | 33.5 | 33.5 | 38.4 | 36.8 | 23.1 | 35.3 | 36.4 |
| splitting (finish), new pickaxes, 3 ropes, 4 stones at a time, 4 berries | 34.2 | 34.2 | 34.2 | 34.2 | 39.8 | 38.3 | 21.7 | 35.8 | 36.5 |
| splitting (always), new pickaxes, 3 ropes, 4 stones at a time, 4 berries | 31.7 | 31.7 | 31.7 | 31.7 | 38.1 | 35.4 | 19.3 | 31.7 | 31.7 |
| a whetstone made, 7 berries | 35.4 | 33.8 | 34.9 | 35.6 | 35.4 | 35.4 | 35.4 | 38.6 | 40.4 |
| a whetstone made after stones fetched, 6 berries | 37.6 | 37.6 | 37.6 | 37.6 | 37.6 | 37.6 | 37.6 | 37.6 | 37.6 |

# „Zbocze — żleb II” — the rung and its results (slice 29)

**Every comparison holds at the numbers the task gives, so nothing was tuned:** 7 °C, 9 ores, every other number from „Zbocze — żleb” as slice 27 left it. **The reference program is that of the gully with nine ores and no whetstone:** `progression` cannot give the craftsman a whetstone made of ore of „Zbocze — żleb”, as „The reference program” below shows. The orchestrator chose this way, decided by the day's advisor and not confirmed by the human.

## How it is played

- `node prepare.mjs <saved results> rung` writes `character-rung.json`; `node compare.mjs <suite> --map slopeGully2` plays the suites of slice 27 on the rung. The setting is `asCommitted`; no other was tried.
- The character is that of `progression` for the rung: the practice the craftsman's maps before it pay, „Zbocze — żleb” included (`toolCrafting` 41, `extraction` 8), with the branches and the gear the program of the gully names. Added by the script: what „How it is played” of slice 27 lists, and here also the whetstones and stones in the chest.
- Seeds 1-1000, cut at 4000 game minutes; 1-4000 where said. No run reached the cap.

## The criteria

| Criterion | Result | Holds |
| --- | --- | --- |
| Sharpening against none, maker of level 1 | 41.1 % against 0 % | yes |
| the same, maker of level 4 | 42.6 % against 0 % | yes |
| full „Wytrzymałe narzędzia” | 44.6 % against 0 % | yes |
| „Pewny cios” in full | 46.1 % against 0 % | yes |
| „Szybki cios” in full | 43.9 % against 0 % | yes |
| „Lekka ręka” in full | 46.3 % against 0 % | yes |
| „Rozłupanie”, split for the last two ores | 44.3 % against 0 % | yes |
| „Bogata żyła” | 47.4 % against 0 % | yes |
| „Bogata żyła” and full „Wytrzymałe narzędzia” | 47.4 % against 14.4 % | yes |
| Sharpening against new pickaxes, 6 places | 42.6 % against 20.5 % | yes |
| the same, 9 places | 41.8 % against 32.5 % | yes |
| with „Rozłupanie” on both sides, 6 places | 44.3 % against 23.3 % | yes |
| with „Rozłupanie” on both sides, 9 places | 42.1 % against 33.5 % | yes |
| 3 stones and a whetstone made there against 3 stones | 43.9 % against 8.6 % | yes |
| The best stock of stones (7) against a whetstone made there and no stone | 44.8 % against 36.1 % at the best | yes |
| The best stock of stones (7) does not win over two whetstones brought | 44.8 % against 45.6 %; on 1-4000 41.8 % against 42.7 % | yes |
| nor over one whetstone with two stones | 44.8 % against 45.5 %; on 1-4000 41.8 % against 42.5 % | yes |

One whetstone alone need not suffice: on 1-4000 it gives 39.3 %, or 40.7 % with berries in the freed places, against 41.8 % for the stones.

The rung asks more than its opener: with 3, 4, 5, 6 and 7 stones it gives 8.6, 23, 36.4, 42.6 and 44.8 % against 18.1, 34.2, 41.9, 45.1 and 46 % on „Zbocze — żleb”. The two columns are played with the character of each map.

## The reference program

`progression` on the default seeds 1-500, quick, by the list „Zabierz” of a program that differs from that of the gully in nine ores and in this list alone. A flint, 8 sticks and 4 berries stand in each list. The opener gives 43.4 %.

| What he sharpens with | Rung solved | Can be solved | With the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- |
| 1 whetstone | 0 % | no | 0 % | yes |
| 1 whetstone, 2 stones | 0 % | no | 0 % | yes |
| **6 stones, 1 rope (the list of the gully), chosen** | 40 % | yes | 40 % | yes |
| 7 stones, 1 rope | 42.4 % | yes | 42.4 % | yes |
| 7 stones | 44.4 % | yes | 44.4 % | no |

Why a list with a whetstone gives 0 %: its stock is never gathered in full, so the character goes without what the list and the gear name. A fed attempt (D-477) on „Zbocze — żleb” needs its supplier to bring the fiber of the ropes in the pickaxe and the hide carrier. That supplier is Zbocze II, whose map lays no fiber; in the gully's own measurement the fiber came from the supplier of Zbocze II, Las — wyręb II. D-477 feeds one level deep, so the fill never ends full, the gully is never entered and no ore comes out: 200 runs, 14 stones in the chest, no fiber and no ore.

The last row says „no” because the program of the gully, with 6 stones and a rope, is not the best list for its own map.

## With a whetstone from home, on both maps

Both maps played by the same character, that of the rung (`character-rung.json`), with the same entrance pickaxe for each seed and the same seeds: `node compare.mjs home --map <map> --character character-rung.json`. A flint and 8 sticks stand in each list. Every number of stones that fits the 20 places was played, with 4 and with 7 berries; with a whetstone 7 berries are better at every number, so the table gives those.

| What he brings to sharpen with | „Zbocze — żleb”, 1-1000 | „Zbocze — żleb II”, 1-1000 | „Zbocze — żleb”, 1-4000 | „Zbocze — żleb II”, 1-4000 |
| --- | --- | --- | --- | --- |
| `progression`, the reference program: 6 stones, 1 rope (seeds 1-500) | 43.4 % | 40 % | — | — |
| 6 stones, 4 berries | 45.1 % | 42.6 % | 42.3 % | 39.3 % |
| 7 stones, 4 berries (the best stones) | 46 % | 44.8 % | 43.3 % | 41.8 % |
| 1 whetstone, 7 berries | 46.8 % | 44.1 % | 43.6 % | 40.7 % |
| 1 whetstone, 1 stone, 7 berries | 47.8 % | 46.3 % | 44.5 % | 43.1 % |
| 1 whetstone, 2 stones, 7 berries | 47.9 % | 47 % | 44.7 % | 43.9 % |
| 1 whetstone, 3 stones, 7 berries (the best with one) | 47.9 % | 47.1 % | 44.8 % | 44.1 % |
| 2 whetstones, 7 berries (the best with two; 1 or 2 stones more change nothing) | 47.9 % | 47.1 % | 44.8 % | 44.1 % |

**Verdict: with a whetstone the rung does not come out easier than the gully with a whetstone.** At the best list of each, with one whetstone or with two, it gives 44.1 % against 44.8 % on 1-4000. The rung is lower in every row, but this difference of 0.7 is under the 2 that count, so for a player with a good whetstone list the two maps are about equally hard: the measure does not show the rung harder either.

What the whetstone gives on the rung, on 1-4000: 44.1 % against 41.8 % for the best stones, 2.3 more, and against 39.3 % for 6 stones, 4.8 more. On the gully the same steps give 1.5 and 2.5. So a whetstone helps more on the rung and closes most of the gap between the maps: with 6 stones on both the rung is 3 lower.

With `character.json`, the character of the gully, the results of 1-1000 at 7 berries are the same on both maps.

## Every case, seeds 1-1000

| Case | Solved | Median minutes | Deaths |
| --- | --- | --- | --- |
| 0 stones | 0% | none | combat 276, cold 723, hunger 1 |
| 1 stones | 0% | none | combat 267, cold 731, hunger 2 |
| 2 stones | 0% | none | combat 262, cold 736, hunger 2 |
| 3 stones | 8.6% | 610 | combat 243, cold 670, hunger 1 |
| 4 stones | 23% | 647 | combat 221, cold 546, hunger 3 |
| 5 stones | 36.4% | 728 | combat 194, cold 440, hunger 2 |
| 6 stones | 42.6% | 752 | combat 184, cold 389, hunger 1 |
| 7 stones | 44.8% | 774 | combat 179, cold 372, hunger 1 |
| 8 stones, 3 berries | 44.2% | 784 | combat 126, cold 405, hunger 27 |
| 9 stones, 2 berries | 41.8% | 818 | cold 486, combat 91, hunger 5 |
| 3 stones and a whetstone made, late | 43.7% | 997 | combat 196, cold 365, hunger 2 |
| 3 stones and a whetstone made, early | 43.9% | 999 | combat 193, cold 367, hunger 1 |
| a whetstone made, no stone | 35.1% | 1188 | combat 211, cold 437, hunger 1 |
| a whetstone made, no stone, 7 berries | 36.1% | 1163 | combat 262, cold 377 |
| 1 whetstone brought | 42.6% | 752 | combat 184, cold 389, hunger 1 |
| 1 whetstone brought, 7 berries | 44.1% | 761 | combat 224, cold 335 |
| 1 whetstone and 2 stones brought | 45.5% | 776 | combat 178, cold 366, hunger 1 |
| 2 whetstones brought | 45.6% | 777 | combat 178, cold 365, hunger 1 |
| maker of level 1: does not sharpen | 0% | none | combat 284, cold 715, hunger 1 |
| maker of level 1: sharpens | 41.1% | 749 | combat 183, cold 405, hunger 1 |
| maker of level 4: does not sharpen | 0% | none | combat 276, cold 723, hunger 1 |
| maker of level 4: sharpens | 42.6% | 752 | combat 184, cold 389, hunger 1 |
| sturdyTools full: does not sharpen | 0% | none | combat 281, cold 718, hunger 1 |
| sturdyTools full: sharpens | 44.6% | 771 | combat 179, cold 374, hunger 1 |
| sureBlow full: does not sharpen | 0% | none | combat 275, cold 724, hunger 1 |
| sureBlow full: sharpens | 46.1% | 650 | combat 173, cold 365, hunger 1 |
| quickBlow full: does not sharpen | 0% | none | combat 286, cold 712, hunger 2 |
| quickBlow full: sharpens | 43.9% | 620 | combat 172, cold 388, hunger 1 |
| lightHand full: does not sharpen | 0% | none | combat 279, cold 719, hunger 2 |
| lightHand full: sharpens | 46.3% | 702 | combat 172, cold 364, hunger 1 |
| splitting, not used: does not sharpen | 0% | none | combat 276, cold 723, hunger 1 |
| splitting, not used: sharpens | 42.6% | 752 | combat 184, cold 389, hunger 1 |
| splitting, for the last two: does not sharpen | 0% | none | combat 276, cold 723, hunger 1 |
| splitting, for the last two: sharpens | 44.3% | 664 | combat 176, cold 380, hunger 1 |
| splitting, always: does not sharpen | 0% | none | combat 275, cold 724, hunger 1 |
| splitting, always: sharpens | 0% | none | combat 275, cold 724, hunger 1 |
| richVein: does not sharpen | 0% | none | combat 270, cold 729, hunger 1 |
| richVein: sharpens | 47.4% | 451 | combat 161, cold 364, hunger 1 |
| richVein and sturdyTools full: does not sharpen | 14.4% | 349 | combat 245, cold 610, hunger 1 |
| richVein and sturdyTools full: sharpens | 47.4% | 451 | combat 161, cold 364, hunger 1 |
| 6 stones: sharpens | 42.6% | 752 | combat 184, cold 389, hunger 1 |
| 4 stones and 2 ropes: new pickaxes | 20.5% | 823 | combat 244, cold 548, hunger 3 |
| 9 stones, 2 berries: sharpens | 41.8% | 818 | cold 486, combat 91, hunger 5 |
| 6 stones and 3 ropes, 2 berries: new pickaxes | 32.5% | 1024 | cold 532, combat 130, hunger 13 |
| splitting (finish), 6 stones: sharpens | 44.3% | 664 | combat 176, cold 380, hunger 1 |
| splitting (finish), 4 stones and 2 ropes: new pickaxes | 23.3% | 823 | combat 242, cold 522, hunger 3 |
| splitting (finish), 9 stones, 2 berries: sharpens | 42.1% | 698 | cold 486, combat 88, hunger 5 |
| splitting (finish), 6 stones and 3 ropes, 2 berries: new pickaxes | 33.5% | 1067 | cold 524, combat 126, hunger 15 |
| splitting (always), 6 stones: sharpens | 0% | none | combat 275, cold 724, hunger 1 |
| splitting (always), 4 stones and 2 ropes: new pickaxes | 0% | none | combat 296, cold 697, hunger 7 |
| splitting (always), 9 stones, 2 berries: sharpens | 0% | none | cold 812, combat 180, hunger 8 |
| splitting (always), 6 stones and 3 ropes, 2 berries: new pickaxes | 0% | none | cold 785, combat 203, hunger 12 |
| the reference program: sharpens and makes a new pickaxe | 42.6% | 752 | combat 184, cold 389, hunger 1 |
| the reference program without sharpening | 0% | none | combat 286, cold 711, hunger 3 |
| sureBlow 1, lightHand 2, richVein: does not sharpen | 31.9% | 367 | combat 197, cold 482, hunger 2 |
| sureBlow 1, lightHand 2, richVein: sharpens | 48% | 400 | combat 155, cold 364, hunger 1 |
| lightHand 2, richVein: does not sharpen | 25.4% | 383 | combat 211, cold 533, hunger 2 |
| lightHand 2, richVein: sharpens | 47.9% | 417 | combat 156, cold 364, hunger 1 |
| lightHand 2 and sturdyTools full: does not sharpen | 1.9% | 455 | combat 250, cold 728, hunger 3 |
| lightHand 2 and sturdyTools full: sharpens | 46.3% | 702 | combat 172, cold 364, hunger 1 |

## Repeated on 1-4000

| Case | Solved | Median minutes | Deaths |
| --- | --- | --- | --- |
| 7 stones | 41.8% | 779 | combat 739, cold 1587, hunger 1 |
| 8 stones, 3 berries | 41.2% | 787 | combat 553, cold 1733, hunger 65 |
| 2 whetstones brought | 42.7% | 782 | combat 738, cold 1553, hunger 1 |
| 1 whetstone brought | 39.3% | 762 | combat 768, cold 1658, hunger 1 |
| 1 whetstone brought, 7 berries | 40.7% | 766 | combat 915, cold 1458, hunger 1 |
| 1 whetstone and 2 stones brought | 42.5% | 781 | combat 739, cold 1561, hunger 1 |

# For the request — the final state (slice 33)

## The measurement before the merge

One quick `progression` of every map on the branch, 6 threads, `measurements/progression-after.md`. 39 maps: every „Can be solved” and „Harder than the opener” is `yes`, and „Every rule of the best program usable by the character built for its map: 39 maps checked, none failed.”

| Map | Best share (seeds 1-500) | Its opener | With the opener's character, against the opener's share |
| --- | --- | --- | --- |
| Zbocze — żleb | 43.4 % (P56) | Zbocze 22 % | 0 % against 22 % |
| Zbocze — żleb II | 40 % (P57) | Zbocze — żleb 43.4 % | 40 % against 43.4 % |

Both lie inside the 14 to 50 the tuning aimed at.

## Against the base

Compared with `measurements/progression-base.txt`, the full measurement of the base: the second table of all 37 maps of the base is the same to the character, so is each one's best row of the first table, and so are the manual runs of each one's stock in the sentence under it; the two ore maps are new (29 manual runs each). The maps of the mage therefore measure as on the base: best program, best share and stock. The quick measurement does not print the practice; the equal shares and runs stand for it. The line „Worn enchanted” is shorter only because the quick measurement lists the best rows alone.

## Close pairs, measured again on the seeds 501-1000

`measurements/progression-close-pairs.md`. The margin is the opener's best share less the share with the opener's character, times 5. The seeds 1-500 alone decide.

| Pair | Margin, seeds 1-500 | Margin, seeds 501-1000 |
| --- | --- | --- |
| Las — głębiej after Las | 6 | 7 |
| Las — głębiej II after Las — głębiej | 14 | 12 |
| Las — wyręb II after Las — wyręb | 11 | -1 (not harder on these seeds) |
| Pustkowie — legowisko after Pustkowie | 10 | 7 |
| Pustkowie — legowisko II after Pustkowie — legowisko | 16 | 10 |
| Pustkowie II after Pustkowie | 19 | 10 |
| Zbocze III after Zbocze II | 18 | 22 |
| Zbocze — żleb II after Zbocze — żleb | 17 | 25 |

Only the last pair is new. The others are as on the base, so no margin of a map already in the game fell.

## The comparisons of slices 27 and 29

Not repeated: no number changed after them. Since the commit of the tuning (`97fc638e`) the data of the game and the simulation gained only the rung with its own layout and words, and the icon credit of ore; the numbers of the gully, the ore, the pickaxe and the whetstone are those the comparisons were played with, and the rung's numbers are those of slice 29. The trial of prices (slice 28) stands on the same numbers. So the tables above are the final ones. D-959 is written from them.

## What the request says from this record

- The reference program of „Zbocze — żleb II” brings stones and no whetstone, against To do 8; why, under „The reference program” of slice 29. That a whetstone from home is useful is shown by the cycle's script alone.
- With a whetstone from home the rung is about as hard as the gully: 44.1 % against 44.8 % on the seeds 1-4000 (slice 29).
- The reference program, which sharpens and makes a new pickaxe, told apart: 45.1 % on the gully and 42.6 % on the rung on seeds 1-1000 with 6 stones.
- The maps with ore are measured without enchanted things, since their programs name none; the request asks the human to judge these maps in the game.

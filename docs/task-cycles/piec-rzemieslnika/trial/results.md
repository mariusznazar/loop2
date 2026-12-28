# „Zbocze — stary piec” — the trial and its results (slice 30)

**Chosen:** ore on 0.75 of the tiles by 3 (was 0.6 by 15); sticks on 0.4 of the tiles (was 0.5); the reference program takes 6 berries (was 12). Nothing else changed: the sword, the furnace, the tree, the pickaxe, „Wydobycie” and the times and costs of the task stand as they were.

## The short check at the chosen numbers

`npm run --silent balance -- progression --maps slopeFurnace --tuning-seeds 1-100 --jobs 6 --saved <main>/.runs/pomiary/saved --out <file>`

| Map | Program | Solved (seeds 1-100) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Zbocze — stary piec | P58 | 35 % | 351 | cold 24, combat 32, hunger 9 | 0 |

Each map was measured with the practice and ranks from the first solvings of the maps before it that were measured with a character of the same archetype, measured on seeds 1-500, each by that map's best program for that archetype, the best of the programs written for that archetype and for that map or a map before it in the order of the game maps' data, and with the stock its program takes and the gear it names, put on from that stock, both brought out by manual runs of solved maps, a craftsman's thing as its ingredients, from which it is made (Zbocze — stary piec: 29 manual runs).

Measured with the craftsman: Zbocze — stary piec.

| Map | Best share (seeds 1-100) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Zbocze — stary piec | 35 % | yes | Zbocze — żleb | 40 % | 35 % | yes |

Every rule of the best program usable by the character built for its map: 1 map checked, none failed.

Time: 8 min on 6 threads (09:47:18 to 09:55:16) in the first run of this slice, on the numbers before the tuning, which had to count the maps before this one; 8 to 20 s once their results were saved. On the seeds 1-500 (no `--tuning-seeds`), told beside the check: this map 31 %, the opener 43.4 %, this map with the opener's character 31 %, harder: yes.

## Why the numbers changed

1. **Berries 12 to 6.** With 12 the check gave 0 %, `Can be solved` no: the stock runs brought out no stone for this list, so the character had no pickaxe. The backpack holds 20 with the hide carrier, so only 6 of the 12 berries ever went in. With 6 the stock of the earlier maps gives all the gear the program names: pickaxe, hide carrier, leather tunic, fibre cap, fibre leggings.
2. **Ore 0.6 by 15 to 0.75 by 3.** At 15 one tile gives all six ores. With „Rozłupanie” the program of new pickaxes, which splits three times there, solved 73.6 % against 71.9 % for the best program that sharpens, so D-959 failed. At 3 a split leaves an odd ore and three splits need three tiles. The higher density keeps ore near the furnace.
3. **Sticks 0.5 to 0.4,** as on „Zbocze — żleb”. With ore on 0.7 by 3 and sticks on 0.5 the check gave 40 % against the opener's 40 %, `Harder than the opener` no.

## The criteria of D-959

Seeds 1-1000, cut at 4000 game minutes; no run reached the cap. Every difference is at least 4 in 100, so nothing was repeated on 1-4000. With „Rozłupanie” each side counts by its best use of it.

| Criterion | Sharpens | The other | Difference | Holds |
| --- | --- | --- | --- | --- |
| against none, no branch, maker of level 1 | 31.5 % | 0.0 % | 31.5 | yes |
| the same, maker of level 4 | 31.7 % | 0.0 % | 31.7 | yes |
| against none, „Pewny cios” in full | 45.5 % | 0.0 % | 45.5 | yes |
| „Szybki cios” in full | 40.2 % | 0.0 % | 40.2 | yes |
| „Lekka ręka” in full | 30.6 % | 12.7 % | 17.9 | yes |
| „Rozłupanie”, split for the last two ores | 45.0 % | 0.0 % | 45.0 | yes |
| „Bogata żyła” | 49.8 % | 17.8 % | 32.0 | yes |
| „Bogata żyła” and „Wytrzymałe narzędzia” in full | 49.8 % | 44.9 % | 4.9 | yes |
| against new pickaxes, 3 places, no branch | 30.8 % | 14.9 % | 15.9 | yes |
| against new pickaxes, 4 places, no branch | 31.7 % | 14.9 % | 16.8 | yes |
| against new pickaxes, 5 places, no branch | 27.2 % | 12.4 % | 14.8 | yes |
| against new pickaxes, 6 places, no branch | 22.9 % | 12.6 % | 10.3 | yes |
| the same with „Rozłupanie” on both sides, 3 places | 43.6 % | 35.6 % | 8.0 | yes |
| the same with „Rozłupanie” on both sides, 4 places | 45.0 % | 32.5 % | 12.5 | yes |
| the same with „Rozłupanie” on both sides, 5 places | 40.9 % | 26.6 % | 14.3 | yes |
| the same with „Rozłupanie” on both sides, 6 places | 33.3 % | 26.6 % | 6.7 | yes |

A program that sharpens and splits whenever it can breaks its only pickaxe at the first ore and solves nothing, with or without sharpening, as in the trial of the ore.

## How it is played

- `node compare.mjs prepare <saved results>` writes the practice `progression` gives the character to `character.json`. `node compare.mjs <suite> --settings "<parts>"` plays a suite. `node stock.mjs <saved results>` shows the gear and chest the stock really gave. All from the worktree's root, with the game built. `results.jsonl` holds every result.
- The character is that of `progression`: its practice, „Ostrzenie”, `keenEye`, `quickMeal`, `quickFlint` and the five pieces of gear.
- Added by the script: the ranks a case names, laid over the character without points, and an entrance pickaxe drawn for each seed from a maker of level 4 (or 1).
- The program is the reference program with its stones and ropes and the rules a case changes; it has 4 stones where a case does not say.
- Equal places: 3 stones against 2 stones and a rope, 4 against 2 and 2, 5 against 3 and 2, 6 against 4 and 2. One rope more, for the sword, is in every list. Berries, at most 6, take what is left of the 20 places on both sides.
- „Rozłupanie” is played four ways: `finish` splits for the last two ores, `tile` splits a tile's last two ores too, `always` splits whenever it can and chips otherwise, `only` never chips.

## Every setting tried

Solved in 100, seeds 1-1000. d and D are the density and the stock of ore, k the density of sticks, b that of berries; a letter not named has the number before the tuning. A dash was not played. Every row but `before`, `D8`, `D5`, `D4` and `D2` has ore by 3.

s3-s5: so many stones, sharpening; np3, np6: new pickaxes in 3 and 6 places; sp3, sp4: 3 and 4 stones with „Rozłupanie” (`finish`); npf, npt, npa, npo: new pickaxes with „Rozłupanie” `finish`, `tile`, `always`, `only`, in so many places; rvst- and rvst+: „Bogata żyła” with full „Wytrzymałe narzędzia” without and with sharpening; rv-: „Bogata żyła” alone, without.

```
setting                         s3    s4    s5   np3   np6   sp3   sp4  npf3  npt3  npa6  npt6  npo6  npa9 rvst- rvst+   rv-
before: d0.6 D15 k0.5 b0.4    51.9  56.2  49.6    32  29.3  67.4  71.9  44.7  44.7  73.6  46.3  73.6  28.3  79.2  86.2  48.5
D8                            51.9  56.2  49.6    32  29.3  67.4  71.9  44.7     -  73.6     -     -  28.3  79.2  86.2  48.5
D5                            23.7  24.6  23.2  13.1  14.4  24.9  26.2  13.4     -  23.9     -     -  15.4  27.3  39.5   5.2
D4                            22.8  24.5  21.4  13.1  13.9  32.5  33.9  18.1     -  30.3     -     -  19.6  49.2  47.1  33.9
D3                            26.3  27.3    24  12.5  11.5  35.4  36.5    17     -  17.8     -     -  11.6  37.8    41  14.8
D2                             7.1     7   5.8   4.3   2.6   9.3   9.3   6.1     -   6.6     -     -   3.2  19.3  16.6  15.5
D3 d0.7                       32.4  33.6  29.3  15.3  14.4  43.8  45.5  20.1    35    21  27.3     0  14.7  44.3  49.1    17
D3 d0.8                       37.7  38.9  33.9  17.8    16  50.4  52.1  23.4  40.4  23.2  32.2     0  16.9  49.2    58    19
D3 b0.5                       28.8    30  26.5  13.9  13.2  37.8  39.4     -     -     -     -     -     -     -     -     -
D3 d0.7 k0.45                 30.3  31.4  27.2  14.7  13.3  41.5    43  18.5  33.2  19.4  26.3     0  13.2  43.5  46.9  16.9
D3 d0.7 k0.4                  28.7  29.6  25.5  14.1  12.1  40.2  41.6  17.8  32.7  17.6    25     0     -     -     -     -
D3 d0.7 b0.35                 29.9  31.2  26.5  13.3  12.5    42  43.7    18  33.8  18.1    25     0    13  43.7  47.9    17
D3 d0.8 k0.4                  33.3  34.2  29.5  15.9  13.1  46.6  48.1  20.1    38  18.9  29.1     0  13.4  47.1  54.8    19
D3 d0.75 k0.4 (chosen)        30.8  31.7  27.2  14.9  12.6  43.6    45  18.3  35.6    18  26.6     0  12.7  44.9  49.8  17.8
D3 d0.75 b0.35                32.6  33.8  28.4  14.3  13.3  45.5  47.1  18.9  36.3  18.9    27     0  13.9  46.2  51.8     -
```

## The chosen numbers in full

### stones

| Case | Solved | Median minutes | Runs with a sword | Deaths |
| --- | --- | --- | --- | --- |
| 1 stones | 6.5% | 305 | 7.7% | cold 482, combat 291, hunger 162 |
| 2 stones | 24.2% | 354 | 33.2% | hunger 147, combat 268, cold 343 |
| 3 stones | 30.8% | 416 | 45.7% | cold 290, combat 250, hunger 152 |
| 4 stones | 31.7% | 457 | 48.5% | cold 300, combat 233, hunger 150 |
| 5 stones | 27.2% | 683 | 44.3% | cold 304, hunger 178, combat 246 |
| 6 stones | 22.9% | 824 | 39.1% | hunger 165, cold 341, combat 265 |
| 7 stones | 19.8% | 933 | 35.6% | combat 267, cold 340, hunger 195 |

### sharpening

| Case | Solved | Median minutes | Runs with a sword | Deaths |
| --- | --- | --- | --- | --- |
| maker of level 1: does not sharpen | 0% | — | 0% | cold 537, combat 296, hunger 167 |
| maker of level 1: sharpens | 31.5% | 455 | 47.9% | cold 303, combat 233, hunger 149 |
| no branch: does not sharpen | 0% | — | 0% | cold 534, combat 290, hunger 176 |
| no branch: sharpens | 31.7% | 457 | 48.5% | cold 300, combat 233, hunger 150 |
| sureBlow full: does not sharpen | 0% | — | 0% | cold 528, combat 299, hunger 173 |
| sureBlow full: sharpens | 45.5% | 341 | 61% | cold 258, hunger 117, combat 170 |
| quickBlow full: does not sharpen | 0% | — | 0% | hunger 168, cold 517, combat 315 |
| quickBlow full: sharpens | 40.2% | 368 | 57.8% | hunger 137, cold 274, combat 187 |
| lightHand full: does not sharpen | 12.7% | 277 | 14.6% | cold 453, combat 292, hunger 128 |
| lightHand full: sharpens | 30.6% | 675 | 49.9% | hunger 172, combat 229, cold 293 |
| splitting, not used: does not sharpen | 0% | — | 0% | cold 534, combat 290, hunger 176 |
| splitting, not used: sharpens | 31.7% | 457 | 48.5% | cold 300, combat 233, hunger 150 |
| splitting, for the last two: does not sharpen | 0% | — | 0% | cold 534, combat 290, hunger 176 |
| splitting, for the last two: sharpens | 45% | 336 | 60.1% | combat 189, cold 240, hunger 121 |
| splitting, always: does not sharpen | 0% | — | 0% | cold 528, combat 274, hunger 198 |
| splitting, always: sharpens | 0% | — | 0% | cold 528, combat 274, hunger 198 |
| richVein: does not sharpen | 17.8% | 240 | 19.8% | combat 276, cold 409, hunger 137 |
| richVein: sharpens | 49.8% | 298 | 68% | hunger 107, cold 239, combat 156 |
| richVein and sturdyTools full: does not sharpen | 44.9% | 282 | 52.5% | combat 177, cold 272, hunger 102 |
| richVein and sturdyTools full: sharpens | 49.8% | 298 | 68% | hunger 107, cold 239, combat 156 |

### newPickaxes

| Case | Solved | Median minutes | Runs with a sword | Deaths |
| --- | --- | --- | --- | --- |
| no branch, 3 places: sharpens | 30.8% | 416 | 45.7% | cold 290, combat 250, hunger 152 |
| no branch, 3 places: new pickaxes | 14.9% | 745 | 27.1% | hunger 188, combat 260, cold 403 |
| no branch, 4 places: sharpens | 31.7% | 457 | 48.5% | cold 300, combat 233, hunger 150 |
| no branch, 4 places: new pickaxes | 14.9% | 745 | 27.1% | hunger 188, combat 260, cold 403 |
| no branch, 5 places: sharpens | 27.2% | 683 | 44.3% | cold 304, hunger 178, combat 246 |
| no branch, 5 places: new pickaxes | 12.4% | 825 | 22.3% | cold 387, combat 291, hunger 198 |
| no branch, 6 places: sharpens | 22.9% | 824 | 39.1% | hunger 165, cold 341, combat 265 |
| no branch, 6 places: new pickaxes | 12.6% | 969 | 24.8% | cold 390, combat 288, hunger 196 |
| splitting (finish), 3 places: sharpens | 43.6% | 334 | 57% | combat 196, cold 245, hunger 123 |
| splitting (finish), 3 places: new pickaxes | 18.3% | 742 | 34.2% | hunger 180, combat 261, cold 376 |
| splitting (finish), 4 places: sharpens | 45% | 336 | 60.1% | combat 189, cold 240, hunger 121 |
| splitting (finish), 4 places: new pickaxes | 18.3% | 742 | 34.2% | hunger 180, combat 261, cold 376 |
| splitting (finish), 5 places: sharpens | 40.9% | 359 | 56.6% | cold 277, combat 190, hunger 124 |
| splitting (finish), 5 places: new pickaxes | 16.8% | 725 | 29.4% | cold 373, combat 276, hunger 183 |
| splitting (finish), 6 places: sharpens | 33.3% | 572 | 51.6% | cold 290, hunger 154, combat 223 |
| splitting (finish), 6 places: new pickaxes | 17.7% | 908 | 30.8% | cold 372, hunger 186, combat 265 |
| splitting (tile), 3 places: sharpens | 0% | — | 0% | cold 506, combat 338, hunger 156 |
| splitting (tile), 3 places: new pickaxes | 35.6% | 333 | 46.5% | combat 231, cold 294, hunger 119 |
| splitting (tile), 4 places: sharpens | 8.1% | 290 | 9.7% | cold 466, combat 308, hunger 145 |
| splitting (tile), 4 places: new pickaxes | 32.5% | 340 | 44.6% | combat 239, cold 313, hunger 123 |
| splitting (tile), 5 places: sharpens | 8.1% | 290 | 9.5% | hunger 142, combat 314, cold 463 |
| splitting (tile), 5 places: new pickaxes | 26.6% | 447 | 39.9% | combat 248, cold 330, hunger 156 |
| splitting (tile), 6 places: sharpens | 6.8% | 335 | 9.3% | hunger 148, cold 493, combat 291 |
| splitting (tile), 6 places: new pickaxes | 26.6% | 581 | 40.2% | combat 247, hunger 152, cold 335 |
| splitting (always), 3 places: sharpens | 0% | — | 0% | cold 528, combat 274, hunger 198 |
| splitting (always), 3 places: new pickaxes | 0% | — | 0% | cold 502, hunger 156, combat 342 |
| splitting (always), 4 places: sharpens | 0% | — | 0% | cold 528, combat 274, hunger 198 |
| splitting (always), 4 places: new pickaxes | 0% | — | 0% | cold 502, hunger 156, combat 342 |
| splitting (always), 5 places: sharpens | 0% | — | 0% | cold 520, combat 281, hunger 199 |
| splitting (always), 5 places: new pickaxes | 0% | — | 0% | hunger 166, combat 325, cold 509 |
| splitting (always), 6 places: sharpens | 0% | — | 0% | hunger 187, combat 308, cold 505 |
| splitting (always), 6 places: new pickaxes | 18% | 830 | 32.4% | hunger 207, combat 260, cold 353 |
| splitting (only), 3 places: sharpens | 0% | — | 0% | cold 528, combat 274, hunger 198 |
| splitting (only), 3 places: new pickaxes | 0% | — | 0% | hunger 163, cold 515, combat 322 |
| splitting (only), 4 places: sharpens | 0% | — | 0% | cold 528, combat 274, hunger 198 |
| splitting (only), 4 places: new pickaxes | 0% | — | 0% | hunger 163, cold 515, combat 322 |
| splitting (only), 5 places: sharpens | 0% | — | 0% | cold 520, combat 281, hunger 199 |
| splitting (only), 5 places: new pickaxes | 0% | — | 0% | hunger 183, cold 506, combat 311 |
| splitting (only), 6 places: sharpens | 0% | — | 0% | cold 505, combat 308, hunger 187 |
| splitting (only), 6 places: new pickaxes | 0% | — | 0.3% | cold 476, hunger 219, combat 305 |

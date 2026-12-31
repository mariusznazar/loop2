# Author's second report — nowe-mapy-maga

**Status:** done

The numbers of Las — łowisko changed, so the full measurement on 762ab9255 no longer describes the branch and has to be ordered again on fa0839a37.

**Commits**, pushed to `task/nowe-mapy-maga`:

- 05e22f4bf fix: move the den of Las — trzy niedźwiedzie out from behind the bear's signs
- fa0839a37 feat: ask for fifteen wolf hides on Las — łowisko

**Files:** `src/browser/sim/data/landscape-lair.ts` +18 −14; `src/browser/sim/data/map-rows-mage.ts` +5 −4; `tests/view/scene-frost-contrast.test.mjs` +1 −1.

All shares below, except the short check, come from my harness, the one of the first report. On the seeds 1-100 it gives the instrument's share for each of the five maps.

## 1. Las — trzy niedźwiedzie (analysis, nothing changed)

| Program on the bears map | Seeds 1-100 | Seeds 1-500 |
|---|---|---|
| written for the bears | 91 % | 89 % (446 of 500) |
| written for naganka | 91 % | 89 % (447 of 500) |

**In what they differ:** one group, „Łup”. Naganka's program throws out wolf hides and fangs, the bears' one throws out bear furs. Fight, food, „Otul” and supplies are the same rules with the same numbers. So by the project's own sign the map does fail today: the person passes it with the program of the map before, with nothing changed in it.

**What an answer to the counterattack is worth today:** one more rule in the bears' program, "the opponent prepares a defence: dodge", gives 94 % on both sets of seeds. „Iskra” or „Żar” in that place gives 0 % and 3 %.

**Changes of the map, on trial, seeds 1-100:**

| Change | Naganka's program | With the dodge rule |
|---|---|---|
| none | 91 % | 94 % |
| „Opatrywanie” switched off on the map | 76 % | 90 % |
| counterattack 20 instead of 15 | 42 % | 71 % |
| counterattack 25 | 21 % | 30 % |
| bears at 0.08 a minute, 30 min | 75 % | 85 % |
| bears at 0.05, 20 min | 59 % | 59 % |
| streak 900 instead of 540 | 9 % | 16 % |
| 15 bears instead of 3 | 2 % | 17 % |
| „Opatrywanie” off and bears at 0.05, 20 min | 24 % | 36 % |
| „Opatrywanie” off and streak 900 | 0 % | 4 % |

None of these forces another program in the full sense, where the old one fails and a fitted one still wins comfortably. A map gives only numbers and switched-off skills, and both programs share everything else.

**The one change I would propose: a counterattack of 20 on this map** (42 % against 71 %, the widest gap).

- *Cost:* today the counterattack belongs to the bear, not to the map. Raising it for the bear itself is one number, but it also changes Las — matecznik and Pustkowie — legowisko, which would need measuring. Keeping it to this map needs a new field in the map's data, its handling in the fight and in the text about the bear, tests, a decision and a short check: a task of its own.
- *Cheaper way:* „Opatrywanie” off (76 % against 90 %) is one entry in the map's data, its goal sentence and a short check. It only leans on the player, since the old program still wins three runs in four.
- *Leaving it:* costs nothing now. The map stays a harder naganka that teaches no new rule.

## 2. Las — łowisko: kept, first try of two

**The number:** hides in the backpack at the solving, 12 → **15**. The second try is not used.

| | Seeds 1-100, with / without the carrier | Seeds 1-500, with / without |
|---|---|---|
| before, 12 hides | 93 % / 92 % | 94 % / 93 % |
| after, 15 hides | 93 % / 14 % | 94 % / 20 % |

- **Why 15:** a new character's backpack holds 15 pieces, so 15 hides fill it and leave no room for food; the carrier adds 5. With 13 the result without the carrier stays 92 %, with 14 it is 91 %. With 16 or more it is 0 %, so the map could not be solved without the carrier or a bigger backpack at all.
- **Not only the carrier helps.** The branch „Mocne plecy” raises the backpack too: with it and no carrier the same program wins 93 %. So the map now asks for room, which the player gets from the craftsman or by paying with skill points.
- **Without either**, the best program I tried (one berry kept instead of three) wins 42 %.
- **Sentences** follow the number: goal „…i piętnaście skór wilka w plecaku.”, demand „…oraz 15 skór wilka w plecaku w chwili rozwiązania”.

**The short check** on fa0839a37, run 52926565098, 2906 s (48 min), exit code 0. Both tables as printed:

| Map | Program | Solved (seeds 1-100) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Las — łowisko | P73 | 93 % | 600 | combat 4, cold 3 | 0 |
| Zbocze — zamieć | P74 | 73 % | 660 | cold 27 | 0 |

| Map | Best share (seeds 1-100) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Las — łowisko | 93 % | yes | Las — wataha III | 99 % | 0 % | yes |
| Zbocze — zamieć | 73 % | yes | Las — łowisko | 93 % | 73 % | yes |

Every rule of the best program usable by the character built for its map: 2 maps checked, none failed.

This replaces the łowisko and zamieć tables of the first report. Zamieć stays at 73 % with the things and 62 % without them (seeds 1-100), and 77 % and 66 % (1-500). „Żar” on łowisko still equals „płomyk”: 93 % and 94 %. The other three maps stand before łowisko in the data, so their results do not move.

## 3. The sign on Las — trzy niedźwiedzie: mended by the layout

The sign stood in front of the big root plate of the den. In the new layout the den is in the left corner, the smaller root plate falls between the places of the signs, and the fallen trunks lie to the right. The sign now stands over the mist and the far trees. I looked at seven fights at the desktop size, with the bear on either side of the berry bush, and at two on the phone.

**What is left:** when a fight starts at the moss or the fiber, at the far left, the sign can still come over the den. By the computed places this is rarer, and I did not see it in the seven fights. The den now stands on the left, as on Las — matecznik, though the rest is laid out otherwise.

The ground under the frost was measured anew for the new layout: at least 3.09:1, above the 3:1 of D-271.

**Screenshots replaced**, local and pushed. I also took the two of Las — łowisko anew, since they showed "6/12". Repository `mariusznazar/screenshots`, branch `loop2/nowe-mapy-maga`, commit `e310b0527d3fe59829603e48bdce53a1135865c9`. Use this commit for all ten links; the old commit still holds the old pictures.

- `.runs\checks\nowe-mapy-maga\forestThreeBears-desktop.png`
- `.runs\checks\nowe-mapy-maga\forestThreeBears-phone.png`
- `.runs\checks\nowe-mapy-maga\forestHides-desktop.png`
- `.runs\checks\nowe-mapy-maga\forestHides-phone.png`

## Checks

Each as `npm test -- <file>`, exit 0:

- `tests/view/`: scene-landscape, scene-frost-contrast, map-landscape, map-lines, scene-host, scene-props, catalog-lines, end-window-lines
- `tests/sim/`: data, map-landscapes, kept-out-items, rule-faults-reference, unusable-rules, catalog-maps, order-data
- `tests/balance/`: fingerprint, craftwork, progression-character
- `tests/quality/test_function_and_file_size.py`

`scene-landscape` failed once with exit 1 (the den and the snapped trunk left the frame) and passed after both were moved. ESLint and Prettier on the changed files are clean; `foundation_check.py` gives 0 errors, `check_instructions.py` 0 errors and 0 warnings.

**Not run:** the full gate and `tests/browser/`, as in the first report.

**Longer than 15 minutes:** the short check, 48 min, with `--jobs 4`.

**Left to the orchestrator:** `gh workflow run measure-progression.yml -R mariusznazar/loop2 --ref task/nowe-mapy-maga -f flags="--full"` on fa0839a37. It has to show every map as solvable.

## Walk and own-work check

- Las — łowisko in the browser, desktop and phone: the counter reads "7/15" in the middle of the run, the run completes at 15/15 and opens Zbocze — zamieć; no error in the console; the phone measure is clean on the run and on the map's page.
- Point 1: analysis given, map untouched. Point 2: one number, kept by both conditions. Point 3: mended, pictures replaced.

## Choices

- **15 hides, not less room.** A cap of 5 pieces carried in gave 96 % with the carrier and 89 % without, a much weaker difference.
- **Den to the left corner.** Rejected: further right, where it would still stand behind the fights at the berry bush.
- **The reference program of łowisko left as it is.** With four berries kept instead of three it would win 99 %; that is tuning the program, which nobody asked for, and it would bring the map level with its opener's 99 %.

**Foundation entries:** none new and none changed.

**Reaches beyond the dispatch:** the two new pictures of Las — łowisko.

**Other places that state what changed:** searched `łowisko` and `forestHides` in tests, sources, foundation and skills; no other place gives the number of hides. The first report gives the old numbers of łowisko, the old frost colours and the old screenshot commit; this one replaces them.

**Unread material:** none. **Searches not found or unclear:** none.

## Working copies

- `.runs/author/` and the clone `.runs/screenshots/` of this worktree: removed.
- Branch `task/nowe-mapy-maga-run-2`: deleted on GitHub after the run. `task/nowe-mapy-maga-run-1` is not mine and stands.
- Added to `reports/probes/`: `bears.mjs`, `bears2.mjs`, `hides.mjs`, `hides2.mjs`, `hides3.mjs`, `signs.mjs`, `signshots.mjs`, `compare-100-after.txt`, `compare-500-after.txt`, `short-check-52926565098.txt`. They run from `.runs/author/` as `node .runs/author/<file>`; `hides2.mjs` and `hides3.mjs` take the word `lib`.
- Kept until the pictures are sent on: `.runs/checks/nowe-mapy-maga/`.

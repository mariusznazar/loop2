# Report: executor of slice 7

**Status:** done with concerns. Both maps are in the game and play. The broken word on the phone is fixed in a second commit, section „Fix of the broken word”. Two things are left for the orchestrator: `fed-map.test.mjs` is in no later slice's *Change*, and I changed one file outside my *Change* because nothing compiled without it.

## For the orchestrator

1. **Fixed in `c14c3c59a`: a word broken in the middle on the 360 px phone.** What follows is how it stood before. With three people fed, each tile is about 109 px wide. A working dish longer than „zupa 118 min” breaks as „grzyby 100 mi / n”; I saw it with „grzyby 100 min”. I expect the same of „pemikan 480 min”, not tried. The cause, read in the code: `dishWords` of `src/browser/view/camp-lines.ts` joins all three words with no-break spaces, and `.fed-value` of `src/browser/fed-row.css` has `overflow-wrap: anywhere`. `phone-measure.js` does not report it. Not corrected: neither file is in my *Change*, and `tests/view/fed-row.test.mjs:95` holds the no-break spaces. Proposed fix: an ordinary space between the dish's word and its minutes in the line of those fed, the number and „min” still joined, with that test changed. Left as it is, every fed resident of the hut shows the broken word on a phone, since the map asks for „Grzyby z jagodami”.
2. **`tests/sim/fed-map.test.mjs` fails in two cases** (9 of 9 pass on the base, 7 of 9 now). The slice's *Checks* name it, and Slice 9's *Change* does not. The cause is the two new rows: one case expects „Las — polana” right after „Las — rozstaje”; the other sends a character to every map with „Las — rozstaje” left out of the solved maps, and `slopeHut` is then closed. I take both as the lists of maps in `tests/sim` that the *Goal* leaves until Slice 9, whose *Goal* takes such files up to ten.
3. **`src/browser/drawings/drawings-list.ts` changed outside my *Change*** (+5): its table of words asks by type for a word for every background, so the build fails without „chata” („okno świeci”, „okno ciemne”) and „wóz”. The words are mine.

## Commit and files

`6d71a1554` on `task/kolejne-mapy-kucharza-s7`.

| File | + | - |
|---|---|---|
| `src/browser/drawings/drawings-list.ts` (outside *Change*) | 5 | 0 |
| `src/browser/sim/data/fed-people.ts` | 51 | 0 |
| `src/browser/sim/data/landscape-slope.ts` | 28 | 0 |
| `src/browser/sim/data/landscape-wasteland.ts` | 32 | 3 |
| `src/browser/sim/data/landscape-words.ts` | 2 | 0 |
| `src/browser/sim/data/map-rows-cook.ts` | 93 | 0 |
| `src/browser/sim/data/scene.ts` | 62 | 9 |
| `src/browser/view/stage-things.ts` (comment) | 2 | 2 |
| `tests/sim/hut-and-wreck-maps.test.mjs` (new) | 310 | 0 |
| `tests/view/fed-pictures.test.mjs` | 125 | 31 |

`tests/sim/map-landscapes.test.mjs` and `tests/sim/map-recipe.test.mjs` needed no change: they read every map of the data.

## Berry density of the wasteland after the measurement

Asked for by the orchestrator. Commit `43b94b082` on `task/kolejne-mapy-kucharza-s7`, not yet in the task branch: the berry of „Pustkowie — rozbity wóz” has density 0.2 in place of 0.3, one line in `src/browser/sim/data/map-rows-cook.ts` and one in `tests/sim/hut-and-wreck-maps.test.mjs`. Stock 6 and the rest of the row stay.

**Cause of the changed expectation:** the orchestrator's measurement, which I did not see or repeat: the map was solved on 45 % of the seeds against 28 % on „Zbocze — chata”; density 0.2 gives 30 %, stock 4 gives 45 %. At 30 % the map still solves more often than the hut, by 2 points.

On the map's page the number of tiles expected to hold berries, worked out from the density, falls from 8 to 5 of 25. Read from the code, not looked at in the browser.

| `npm test -- <file>` | Exit | Result |
|---|---|---|
| `tests/sim/hut-and-wreck-maps.test.mjs`, test changed, data not | 1 | 11 of 12; the case of the map's numbers fails |
| the same, after the data | 0 | 12 |
| `tests/sim/layout-kept.test.mjs` | 0 | 1 |
| `tests/balance/craftwork.test.mjs` | 0 | 42; the program `wastelandWreckPemmican` still solves a seed of 1 to 40 |
| `tests/balance/meat-stock.test.mjs` | 0 | 9 |
| `tests/sim/map-run-tiles.test.mjs` | 0 | 6 |
| `tests/sim/kept-out-items.test.mjs` | 0 | 24 |
| `tests/sim/data.test.mjs` | 0 | 94 |
| `tests/sim/map-card.test.mjs` | 0 | 11 |
| `tests/view/fed-map-lines.test.mjs` | 0 | 11 |
| `tests/view/map-lines.test.mjs` | 0 | 27 |
| `tests/view/scene-frost-contrast.test.mjs` | 0 | 4 |

`eslint`, `prettier` and `foundation_check.py` pass. Not run: `tests/quality`, the full suite, the other test files that name the map (names, order and opening only, by search).

Searched the foundation, guidelines, skills and the comments of `src/browser` and of the reference programs for 0.3 and 0,3: none states it for this map. Working copies in `wt-7/.runs/executor-7/`: removed.

## Fix of the broken word

Asked for by the orchestrator after the merge of `6d71a1554`. Commit `c14c3c59a` on `task/kolejne-mapy-kucharza-s7`, not yet in the task branch. All three files are outside my original *Change*; `fed-lines.ts` is also not among the files the orchestrator named, and is changed because it is where only the row of those fed asks for the words.

| File | + | - |
|---|---|---|
| `src/browser/view/camp-lines.ts` | 9 | 6 |
| `src/browser/view/fed-lines.ts` | 2 | 1 |
| `tests/view/fed-row.test.mjs` | 2 | 2 |

`dishWords` takes the space after the dish's word as an argument, by default the no-break one. The row of those fed gives an ordinary space, so the line may break between „grzyby” and „100 min”; the number and „min” stay joined. The camp line and the body row are unchanged. `fed-row.css` needed no change.

**Changed expectation:** the helper `dish` of `fed-row.test.mjs`, used by three cases, now expects an ordinary space after the dish's word. Cause: the words of D-311, „zupa {n} min”, name no kind of space, and the old one broke the line inside a word.

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/fed-row.test.mjs`, test changed, code not | 1 | 3 of 8 fail, the three cases with a dish |
| the same, after the code | 0 | 8 |
| `npm test -- tests/view/mushrooms-dish.test.mjs` | 0 | 4; holds the no-break form of `dishWords` |
| `npm test -- tests/view/camp-lines.test.mjs` | 0 | 9 |
| `npm test -- tests/view/body-row-dish.test.mjs` | 0 | 10 |
| `npx eslint`, `npx prettier --check` on the three files | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | |

No test catches a break inside a word itself: the tests have no layout of lines, and `phone-measure.js` does not look for it. The tests hold the kind of space only.

Walk, same browser setup, on composed states with the longest dishes. The lines were read from the page by the position of each letter, and I looked at the picture of the first row:

| Case | Lines of the dish | Verdict |
|---|---|---|
| 360 × 740, three residents hungry, tiles of 109 px | „grzyby / 100 min”, „pemikan / 480 min”, „polewka / 240 min” | right |
| 360 × 740, three residents fed | „pemikan / 480 min”, „grzyby / 180 min”, „zupa 118 min” in one line | right |
| 360 × 740, two traders hungry, tiles of 168 px | „grzyby 100 min”, „pemikan 480 min”, each in one line | right |
| 1440 × 900, the same three | every dish in one line | right |
| `phone-measure.js` at 360 × 740, on the traders' state | its lists are empty | right |

![Three hungry residents on the phone with the longest dishes](https://github.com/mariusznazar/screenshots/blob/fd9031683da6ec180d64a368a14aba760edf1bea/loop2/kolejne-mapy-kucharza/phone-fed-long-dish.png?raw=true)

Not checked in the browser: the camp line and the body row, whose words did not change; „wywar” and „gulasz”, both shorter than „pemikan”. Not run: `tests/quality` and the full suite.

Working copies of this fix, `wt-7/.runs/executor-7/`, `wt-7/.playwright-cli/` and `wt-7/.runs/screenshots/`: removed. The browser is closed and the local game stopped.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/hut-and-wreck-maps.test.mjs`, before the code | 1 | 12 of 12 fail by assertion: the maps or the people are not in the data |
| the same, first run after the code | 1 | 11 of 12: my test named the walk `walkToFed`; the action is `walkToWanderers` |
| the same, final | 0 | 12 |
| `npm test -- tests/sim/map-landscapes.test.mjs` | 0 | 12 |
| `npm test -- tests/sim/map-recipe.test.mjs` | 0 | 7 |
| `npm test -- tests/sim/layout-kept.test.mjs` | 0 | 1, so the old maps draw as before |
| `npm test -- tests/sim/fed-map.test.mjs` | 1 | 7 of 9, point 2 above |
| `npm test -- tests/view/fed-pictures.test.mjs` | 0 | 8 |
| `npm test -- tests/view/scene-fed.test.mjs` | 0 | 9 |
| `npm test -- tests/view/scene-landscape.test.mjs`, first run | 1 | the left plaque of `slope13` lay on no element at equal scale; moved to 44, 60 |
| the same, final | 0 | 27 |
| `git grep -n 'SCENE_FED\.log' -- src tests` | 1 | finds nothing |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `npx eslint` and `npx prettier` on the changed files | 0 | |

Run beside the *Checks*, to see what the slice leaves failing:

| File | On the base | Now |
|---|---|---|
| `tests/view/drawings-list.test.mjs` | passes, 37 | 36 of 37: the list of map names lacks „Zbocze — chata” |
| `tests/view/scene-pictures.test.mjs` | passes, 14 | 2 of 14; I read one failure, a written-out list of files |
| `tests/view/icons.test.mjs` | fails, 46 of 47 | fails, 46 of 47: traders and wanderers share an icon, left to Slice 20 |
| `tests/view/fed-row.test.mjs` | not run | passes, 8 |
| `tests/sim/layout.test.mjs` | not run | passes, 14 |

I tried `tests/view/stage-light.test.mjs`; no such file exists (exit 2).

Not run: `tests/quality` (not in the *Checks*), so the size of `drawings-list.ts` against D-425 is unmeasured; the other announced failures (`tests/balance/craftwork.test.mjs`, the saved game, the remaining lists); the full suite. I waited for 5 GB of memory and of disk before tests and 6 GB before browsers. `npm test -- <file>` runs one process, and its switch for two is not offered. No check ran longer than 15 minutes.

**Left to the orchestrator:** the short check of both maps, on GitHub (`loop2-balance`, „The short check of a new or changed map”). It has to say that each map can be solved. It needs the reference programs of a later slice; I did not read that skill.

## Own-work check

Requirement most likely missed: „In no draw lies a berry, mushroom or herb on the tile of those fed”. The case over seeds 1 to 200 passes: on the hut's tile only sticks ever lie, on the wagon's nothing, and each resource does grow elsewhere. I did not break the mark on purpose to see this case fail.

## Walk

Where: Windows 11, Chromium through Playwright CLI, drawn by the NVIDIA card (D3D11), `https://127.0.0.1:<port>` of `local-start`, at 1280 × 720 and 360 × 740 with touch. The states were composed by the script `executor-7-states.mjs` beside this report, accepted by `loadSavedGame` and sent by the ordinary save request. It imports by relative paths from a directory two levels under the worktree's root, after `npm run build`. Most scenes come from such states, not from play from the entry.

| Case | By what | Verdict |
|---|---|---|
| Hut: fed, one hungry, all hungry; the window lit, then dark in both hungry cases | scene, both layouts | right |
| Hut with a campfire and sticks, at night; neither covers anyone | scene, both layouts | right |
| Wagon: fed, one hungry, all hungry, at dawn; reads as a broken wagon on the phone | scene, both layouts | right |
| Wagon with a campfire | scene, both layouts; I looked at the computer's | right |
| Another tile of each map: no people, hut or wagon; props at their places | scene; the hut's other tile looked at on the computer only | right |
| Walk to those fed and „Nakarm”, at equal satiety in the order given | game played at 16×, chronicle: Dziadek, Matka, Córka, Dziadek; stojący, siedzący, stojący, siedzący | right |
| Header: „Najedzeni mieszkańcy”, „Najedzeni handlarze” | page text | right |
| Page of each map: sentences, „Do nakarmienia: 3 mieszkańców”, „2 handlarzy”, the reward, what may not be brought in | page text, both layouts | right; the six dishes are absent from the wagon's list |
| The hut opens the wagon | end window „Otwarte: Pustkowie — rozbity wóz →”; before that its page led back to Siedziba | right |
| Solved by hand: the sentence and the recipe | end window, chronicle; states one minute short of the goal | right |
| Drawing of the map: the hut's icon and the wanderers' icon on the middle tile, seen from another tile too | drawing | right |
| Lists: „Krainy” in both layouts, „Co daje” and „Postęp” on the computer | page text | right |
| „Handlarz stojący”, „Handlarz siedzący” fit under the bars at 360 × 740, hungry and with a dish | screenshot, `phone-measure.js` | they fit; the names stay |
| Three residents under the bars at 360 × 740, hungry and with a dish | screenshot | was wrong (point 1); right after `c14c3c59a` |
| `phone-measure.js` on the run screen | script, on the last state shown, the wagon's | its lists are empty |
| Side observation | console | no message in either layout |

**What I did not check:** carrying each dish from the chest in the running game (the test holds it by `letsIn`); the page „Rysunki” with the two new groups; an earning loop on either map in the browser; the effect of „pemikan” and „polewka ziołowa”, which are other slices'; the ground colours under the frost (Slice 10); `phone-measure.js` on the hut's state and on the map pages.

## Screenshots

Pushed to the public repository of screenshots, branch `loop2/kolejne-mapy-kucharza`, commit `adff42d7736fa9dd4186944597853ff7a045911b`:

- ![The hut: fed, one hungry, all hungry, campfire, another tile](https://github.com/mariusznazar/screenshots/blob/adff42d7736fa9dd4186944597853ff7a045911b/loop2/kolejne-mapy-kucharza/hut-scenes.png?raw=true)
- ![The wagon: the same five](https://github.com/mariusznazar/screenshots/blob/adff42d7736fa9dd4186944597853ff7a045911b/loop2/kolejne-mapy-kucharza/wreck-scenes.png?raw=true)
- ![Both maps on the phone](https://github.com/mariusznazar/screenshots/blob/adff42d7736fa9dd4186944597853ff7a045911b/loop2/kolejne-mapy-kucharza/phone-scenes.png?raw=true)
- ![Bars, drawing of the map and end window on the phone; shows the broken word](https://github.com/mariusznazar/screenshots/blob/adff42d7736fa9dd4186944597853ff7a045911b/loop2/kolejne-mapy-kucharza/phone-bars-drawing-end.png?raw=true)
- ![The screen Mapy](https://github.com/mariusznazar/screenshots/blob/adff42d7736fa9dd4186944597853ff7a045911b/loop2/kolejne-mapy-kucharza/maps.png?raw=true)

## Choices

- **No tree on the right of the hut**, though `wybrane.png` has a pine there. The layout rule keeps columns 160 to 294 clear, and the narrowest slope drawing, 58 px at equal scale, does not fit in the 41 left. The pine stands on the left, behind the creeping pine. Rejected: an exception to the rule. Cost if wrong: one line of the layout.
- **The right plaque of `wasteland5` comes from the twigs at the horizon** (216, 71), the only thing on that side besides the wagon. Rejected: a third tree, which would stand in the kept place.
- **Two trees on the wasteland**, as in `wybrane.png`; the comment that said three stand on a map now says no more than three.
- **`fed-pictures.test.mjs` counts the columns for the group of the map**, not for all groups at once: the hut and the wagon reach over the berry bush, which „Las — rozstaje” may have on its tile. It also skips marked resources, with a new case that an unmarked one is still found. The check of the log moved into a new case over the backgrounds of every group.
- **The hut, the wagon and the sitting trader have their own lines** (130, 148, 137) from Slice 4's table, and the comment over `SCENE_FED` says so.

## Other places that state what changed

Searched for `slope12`, `wasteland4`, „wanderers' log”, `fed-log`, „log lies there only” and „rysunki tła grupy” outside the foundation. Changed: the comments of `scene.ts`, `stage-things.ts` and `landscape-wasteland.ts`. Only named, outside my *Change*:

- `.claude/skills/loop2-scene-art/SKILL.md:621-626` and its copy under `.agents/skills/`: „`slope1` to `slope12` each belong to a map”, and the taken pairs of time and weather; now also `slope13`, `night` with `lightSnow`.
- The same files, line 614: names only the log among the backgrounds.

No code was taken over.

## Reach beyond the dispatch

- `plan.md`, by search: Slices 3, 9 and 11, for who owns the words of the backgrounds and the failing tests.
- D-1350 and D-1092 in `foundations/decisions.md`: the settlements my tests quote; their ranges were not in the handoff.
- `tests/view/layout-rules.mjs`, `map-checks.ts`, `map-food.ts`, `fed.ts`, `trip.ts`, `saved-game.ts` (in part), `fed-row.css`, `fed-lines.ts`: for the rules of a layout, the chest, the composed states and the broken word.

## Working copies

- `wt-7/.runs/executor-7/` (scripts, states, screenshots, logs): removed.
- `wt-7/.runs/executor-7/base`, a worktree of `ddfe86b88` for the base runs: removed with `git worktree remove --force` and `git worktree prune`; the link to `node_modules` in it was removed first.
- `wt-7/.playwright-cli/` and the clone `wt-7/.runs/screenshots/`: removed. The browser is closed and the local game stopped.
- Left: `node_modules` of `wt-7`, and the two console files `executor-7-*-console.txt` in `wt-7/.runs/checks/`, which the skill keeps until the end of the cycle.

**Unread material:** `guidelines/testing.md`: lines 158-450 (trust boundaries, mutation and flaky tests) opened only at their start, and long lines after 451 cut at 600 characters. `guidelines/styleguide-browser-view.md`: only the lines a search found, though I changed a comment and two words of `browser-view`.

**Searches not found or unclear:** the slice's *Change* does not name `drawings-list.ts`, which the new backgrounds need to compile. The plan gives no slice for `fed-map.test.mjs`.

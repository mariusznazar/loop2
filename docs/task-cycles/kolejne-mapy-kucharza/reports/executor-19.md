# Executor 19 — the whole change is walked

**Status:** done with concerns. Every case of the walk passed, and no fault was found that could be pinned on a slice. The concern: one run on the wreck failed once in a way I could not reproduce or explain (section "Problems as observed").

## Files and commits

| File | Lines | Commit |
| --- | --- | --- |
| `tests/view/scene-look.test.mjs` | +1 −0 | `eec647257` `test(view): :white_check_mark: hold the light of a night with light snow` |

Branch `task/kolejne-mapy-kucharza-s19`, on `1b96cc6e5` (merge of slice 18). Not pushed, not merged.

## Checks

| Command | Exit code |
| --- | --- |
| `npm ci` (through `heavy.py`) | 0 |
| `npm test -- tests/view/scene-look.test.mjs`, before the change | 1 — 11 pass, 1 fail: „no case holds Zbocze — chata” (expected) |
| `npm test -- tests/view/scene-look.test.mjs`, after the change | 0 — 12 pass |
| `npm test -- tests/sim/hut-and-wreck-maps.test.mjs` | 0 — 12 pass |
| `npm test -- tests/view/scene-fed.test.mjs` | 0 — 9 pass |
| `npm test -- tests/view/broth-and-pemmican.test.mjs` | 0 — 5 pass |
| Prettier check of the changed file | 0 |

All ran on my branch, which does not hold the fix `43b94b082`. Not run: the whole suite, `tests/quality`, `foundation_check.py` and `check_instructions.py`, as the dispatch forbids a full gate here. No check took over 15 minutes. No long measurement is left to the orchestrator.

**Own-work check.** The new row is `night` + `lightSnow`; its expected values were reckoned by hand from the data (70·0.9·0.5 = 31.5; 7 + 31.5 = 38.5; 0.3·0.75 = 0.225; blue 20·0.9 = 18), not copied from the output. The test failed without the row and passes with it.

## The walk

**Where.** Local start (`npm run local`, own database), Chromium headless with the GPU configuration, Windows; renderer "ANGLE (NVIDIA GeForce RTX 3070 Ti Laptop GPU, Direct3D11)". Computer 1280×720 by clicks, phone 360×740 by taps. Made-up `example.test` accounts.

**Which code.** Three builds, and this matters for reading the verdicts:

- **A** = my branch, `1b96cc6e5`. It holds the newest `main` (`62b15e56e`, PR 335) but **not** the later fix of the wreck's berry density, `43b94b082`.
- **B** = `59559d2a9`, the cycle's branch with that fix. Only the wreck cases were repeated on it, because the fix changes only the wreck's data row and its test.
- **M** = `main`, `62b15e56e`, for the comparison of the two older maps and for the old save.

**How much of it is composed.** Saves were composed through the game's own simulation functions and sent to the server. The entry moments of the two full runs were picked beforehand in Node, out of 200 (hut) and 60 (wreck) tried, as the fastest run that solves the map. So these runs show that the maps can be solved and that the screens are right; they say nothing about how often a player solves them. Between the camp and the wreck the cook got fresh clothes in the save, because the long hut run had worn them out; without them the Node runs solved the wreck 0 times. A player has to make or bring clothes there.

| # | Case | Build | Computer | Phone | What was seen |
| --- | --- | --- | --- | --- | --- |
| 1 | Page of „Zbocze — chata” | A | pass | pass | Goal, „Do nakarmienia: 3 mieszkańców”, „Nagroda: przepis na pemikan”, all food and dishes named as staying out |
| 2 | „Zbocze — chata” from the entrance to the end | A | pass | pass | Solved in minute 982; both dishes cooked; fed in the order Dziadek, Matka, Córka; „Poznano przepis: pemikan.”; the chronicles of both layouts are identical |
| 3 | „Ugotuj — Pemikan” at the camp | A | pass | pass | Computer: meat 4 → 0, berries 8 → 2, 2 pemikans. Phone: pemikan appears in the chest; the counts were not read there |
| 4 | Page of the wreck, six dishes and a berry in the plan | A, B | pass | pass | „Wejdzie” lists the six dishes and the sticks; berry, dried berry, mushroom and meat stay out, both on the page and in the saved backpack; the page says „≈ 5 z 25” berries on B, „≈ 8 z 25” on A |
| 5 | Each of the six dishes is eaten by a trader | A | pass | not done | Six feedings in minutes 10–35, the two traders in turn |
| 6 | The wreck fed with two pemikans to the end | A, B | pass | pass on A; on B 1 failed run, then 3 passed | Fed in minutes 50 and 55, solved in minute 360, „Poznano przepis: polewka ziołowa.” See "Problems as observed" |
| 7 | Reward of a solved map | A | pass | not looked at | „przepis na polewkę ziołową · poznany” |
| 8 | „Polewka ziołowa” on „Martwa strefa” with a wolf | A | pass | pass | Eaten in minute 25: health +0,25 a minute instead of +0,05; in the fight (minutes 34–38) the minutes stand at 231 and health does not return; after it both go on; „polewka {n} min” under health; the explanation „Polewka ziołowa działa jeszcze przez 231 min i dodaje do tego powrotu 0,2 na minutę.” |
| 9 | Scenes of both new maps, fed and hungry | A, B | pass | pass | The hungry one crouches; the hut's window is dark when any resident is hungry. The character is readable at night on the phone. On B the two computer scenes of the wreck are byte-equal to those of A |
| 10 | „Las — rozstaje” and „Las — wykrot” unchanged | A against M | pass | scenes seen, not compared | Same save, same held clock, fed and hungry: all 4 scene pictures byte-equal to `main`. Two of the 4 whole-page pictures differ by at most 2 of 255 in a colour, in the area of the rows of body and fed |
| 11 | A save made before the change | M → A | not done | pass | Version 52, mid-run on „Las — wykrot”, in a new account: accepted, „Gra ma nową wersję. Twoje postacie, skrzynka i programy zostały. Trwające wyprawy i pętle zostały zakończone.”; „Zbocze — chata” is open; a run there starts and is saved as version 53. The run under way is lost, as the message says |
| 12 | The three icons | A | pass | pass | Dishes at 16 (backpack), 32 (chest, „Wiedza”) and 40 (details, computer); the hut on the map drawing and the enlarged drawing; the wreck's drawing has the wanderers' icon. The hut is very small on the computer's small drawing but reads as a snowed hut |
| 13 | The journey from PR 335 | A | pass | pass | The page opens and a journey starts |
| 14 | Side observation | A | — | — | No sideways scroll, no cut text and no touch area under 48 px on the phone screens measured; no console messages in the runs saved |

**The 24-pixel size.** None of the three icons appears in the circle of a map. The circle shows only attackers, and both new maps have none, so it shows a dot. This agrees with point 11 of the task, which puts the hut only on the map drawing. There was nothing to check at 24.

**Not checked:** a dish replaced by another while the broth works; the broth running out; death or a lost run on the new maps; a browser other than Chromium; a real phone; how often the maps are solved. Cases 1–3, 5, 7–8 and 10–13 were not repeated on B.

No requirement is left to a later slice. No error outside the task's scope was found.

## Problems as observed

**One run on the wreck failed once, cause unknown.** Build B, phone. The page said „Wejdzie: latarenka 1, pemikan 2” without „patyk 12”, though the save sent held 18 sticks. The run fed both traders, but the streak without loss of health stopped at 118 of 360 and the map was not solved.

- The same sequence passed 2 of 2 times with the full play script, and once more with the clock set before the save was sent.
- Three shorter repeats, stopped before the entry and with the chest read, all kept the 18 sticks.
- I guessed that the camp had burned the sticks over a jump of my held clock. Two tests of this guess did not confirm it: the sticks stayed.
- The state of the failed run was overwritten by the repeats, so it cannot be examined any more.

It may be my way of sending saves and moving the clock, or a rare fault of the product; I have evidence for neither. Cost if it is the product: a player enters without supplies the page should have named. Recommendation: do not hold the merge for it, but name it in the request. `executor-19-probes/` holds the scripts and the save.

## Screenshots for the request

Branch `loop2/kolejne-mapy-kucharza` of the public repository `mariusznazar/screenshots`, commit `656d43cba162c2570926059e49d2fb2828aaccf1`. One address was opened and returned a PNG. Each address is the base, the name and `?raw=true`:

`https://github.com/mariusznazar/screenshots/blob/656d43cba162c2570926059e49d2fb2828aaccf1/loop2/kolejne-mapy-kucharza/<name>?raw=true`

| Name | What it shows |
| --- | --- |
| [hut-fed-computer.png](https://github.com/mariusznazar/screenshots/blob/656d43cba162c2570926059e49d2fb2828aaccf1/loop2/kolejne-mapy-kucharza/hut-fed-computer.png?raw=true) | The hut, computer, all three fed: the window is lit |
| [hut-hungry-computer.png](https://github.com/mariusznazar/screenshots/blob/656d43cba162c2570926059e49d2fb2828aaccf1/loop2/kolejne-mapy-kucharza/hut-hungry-computer.png?raw=true) | The hut, computer, Córka hungry: she crouches, the window is dark |
| [hut-fed-phone.png](https://github.com/mariusznazar/screenshots/blob/656d43cba162c2570926059e49d2fb2828aaccf1/loop2/kolejne-mapy-kucharza/hut-fed-phone.png?raw=true) | The hut, phone, all three fed, with their rows |
| [hut-hungry-phone.png](https://github.com/mariusznazar/screenshots/blob/656d43cba162c2570926059e49d2fb2828aaccf1/loop2/kolejne-mapy-kucharza/hut-hungry-phone.png?raw=true) | The hut, phone, Córka hungry, „głoduje” in red |
| [wreck-fed-computer.png](https://github.com/mariusznazar/screenshots/blob/656d43cba162c2570926059e49d2fb2828aaccf1/loop2/kolejne-mapy-kucharza/wreck-fed-computer.png?raw=true) | The wreck, computer, both traders fed |
| [wreck-hungry-computer.png](https://github.com/mariusznazar/screenshots/blob/656d43cba162c2570926059e49d2fb2828aaccf1/loop2/kolejne-mapy-kucharza/wreck-hungry-computer.png?raw=true) | The wreck, computer, the standing trader hungry |
| [wreck-fed-phone.png](https://github.com/mariusznazar/screenshots/blob/656d43cba162c2570926059e49d2fb2828aaccf1/loop2/kolejne-mapy-kucharza/wreck-fed-phone.png?raw=true) | The wreck, phone, both traders fed |
| [wreck-hungry-phone.png](https://github.com/mariusznazar/screenshots/blob/656d43cba162c2570926059e49d2fb2828aaccf1/loop2/kolejne-mapy-kucharza/wreck-hungry-phone.png?raw=true) | The wreck, phone, the standing trader hungry |
| [icons-chest-computer.png](https://github.com/mariusznazar/screenshots/blob/656d43cba162c2570926059e49d2fb2828aaccf1/loop2/kolejne-mapy-kucharza/icons-chest-computer.png?raw=true) | Pemikan and polewka among the dishes in the chest, 32 px, computer |
| [icons-chest-phone.png](https://github.com/mariusznazar/screenshots/blob/656d43cba162c2570926059e49d2fb2828aaccf1/loop2/kolejne-mapy-kucharza/icons-chest-phone.png?raw=true) | The same chest, phone |
| [icons-backpack-and-drawing-wreck-computer.png](https://github.com/mariusznazar/screenshots/blob/656d43cba162c2570926059e49d2fb2828aaccf1/loop2/kolejne-mapy-kucharza/icons-backpack-and-drawing-wreck-computer.png?raw=true) | The six dishes in the backpack, 16 px, and the traders' icon on the map drawing |
| [icons-backpack-phone.png](https://github.com/mariusznazar/screenshots/blob/656d43cba162c2570926059e49d2fb2828aaccf1/loop2/kolejne-mapy-kucharza/icons-backpack-phone.png?raw=true) | The six dishes in the backpack, phone |
| [icons-drawing-hut-computer.png](https://github.com/mariusznazar/screenshots/blob/656d43cba162c2570926059e49d2fb2828aaccf1/loop2/kolejne-mapy-kucharza/icons-drawing-hut-computer.png?raw=true) | The hut's icon on the map drawing, computer |
| [icons-drawing-hut-enlarged-computer.png](https://github.com/mariusznazar/screenshots/blob/656d43cba162c2570926059e49d2fb2828aaccf1/loop2/kolejne-mapy-kucharza/icons-drawing-hut-enlarged-computer.png?raw=true) | The hut's icon on the enlarged drawing |
| [icons-drawing-hut-phone.png](https://github.com/mariusznazar/screenshots/blob/656d43cba162c2570926059e49d2fb2828aaccf1/loop2/kolejne-mapy-kucharza/icons-drawing-hut-phone.png?raw=true) | The hut's icon on the map drawing, phone |
| [broth-in-fight-computer.png](https://github.com/mariusznazar/screenshots/blob/656d43cba162c2570926059e49d2fb2828aaccf1/loop2/kolejne-mapy-kucharza/broth-in-fight-computer.png?raw=true) | Polewka in a fight with a wolf: „polewka 231 min” and its explanation |
| [broth-after-fight-phone.png](https://github.com/mariusznazar/screenshots/blob/656d43cba162c2570926059e49d2fb2828aaccf1/loop2/kolejne-mapy-kucharza/broth-after-fight-phone.png?raw=true) | Polewka after the fight, phone, 213 min left |

Taken on build A. Runs in them are composed, with the character placed by those fed.

## Reaches beyond the dispatch

- Worktree at `59559d2a9`, built and walked: the fix of the wreck landed after my branch was made, and without it the wreck's verdicts would not hold for what is merged.
- Worktree of `main`, for the comparison and the old save.
- Read for composing the saves: `tests/sim/reference-programs.mjs`, `tests/browser/known-game.mjs`, `src/browser/sim/data/map-rows-cook.ts` and neighbouring simulation files.

## Working copies

- `.runs/executor-19/main` in my worktree (first `main`, then `59559d2a9`): removed, pruned.
- `.runs/screenshots` (clone), `.runs/executor-19/`, `.playwright-cli/`: removed.
- Left: `.runs/checks/` in my worktree, the chronicles and consoles of the runs, until the cycle ends; `.runs/local-start/`, which the local start makes. Both are ignored by git.
- Kept beside this report: `executor-19-probes/`.

## Other places that state what changed

None: a row was added to a test and nothing states it elsewhere.

## Unread material

`plan.md` was not opened beyond the section copied into the handoff. The rest the handoff names was read whole.

## Searches not found or unclear

- The plan names the size 24 in the circle of a map for the three icons; no screen shows any of them there (see above).

## Choices and adaptations

- The plan speaks of cases of both new pairs in `scene-look.test.mjs`. Only one row was added: the wreck is `dawn` + `clear`, which already had a case. A second row would repeat it.
- The broth was walked on „Martwa strefa”, not in a forest: its heat kept cold out of the change of health. Cost if wrong: none seen; the rule does not depend on the map.
- No decision number was used.

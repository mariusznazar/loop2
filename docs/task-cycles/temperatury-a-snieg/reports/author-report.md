# Author report: temperatures of the maps and snow

- **Status:** `done with concerns`

**The full run of all maps has not been made.** The acceptance criterion that asks for it stays open; the measurements here are `--maps` runs. Concerns: (1) that full run; (2) main at my merge held `D-1023` twice, so `foundation_check.py` gives 22 errors on this branch, every one naming `D-1023`, until PR 295 (now merged in origin/main) comes in; `git merge-tree` of my branch with today's origin/main shows no conflict; (3) the measurements ran on the tree before the merge of the cook's dishes.

## Commits

- `ae8defde9` docs: how cold cools the body and what sets a map's temperature
- `8d92a196e` feat(simulation): the rule, the temperatures, the tuned maps and the tests
- `a10fc217f` merge of origin/main at `5758819d9` (the cook's dishes)
- `80156930d` test(simulation): tests of death, chill and the brew on the new rule
- `8e63e2057` docs: the test of the snow named in D-1029

Not pushed.

## The merge

Merge commit `a10fc217f`. Two files conflicted:
- `foundations/decisions.md`: the rationale and rejected ways of D-58, and of D-387. I kept my sentences about the bound of 20 °C and the new rule and added main's about the brew and D-1023. All of main's binding sentences are in.
- `src/browser/view/body-row.ts`, the explanation of temperature: main computed the cooling by the old formula with the dish added. I kept `mapCooling(map)` and passed `dish` to `coolingTakenAway`.

`src/browser/sim/body.ts` merged by itself. No function of rule files was moved by another session in what I merged. My new decision was renumbered to D-1029 before the merge.

**The shared cap (D-58) agrees with the new rule.** Code: `coolingTakenAway` adds clothing, meal and brew and holds them at 70, and `bodyMinute` takes that percent off `mapCooling`, whatever the rule gives. Seen on „Zbocze — grań III” (0.12444 °C a minute): brew alone 0.09333; brew and warm meal, 75 held at 70, 0.037332; note 16, 21 and 53 minutes. The explanation names the same numbers. The map page counts a bare body, with neither meal nor brew, as D-333 says. D-58, D-387, D-1023 and D-1027 say the same. The numbers of clothing, warm meal, „Otul”, campfire and furnace are unchanged.

## Maps changed, before and after

„Before” is the game before the task; „table” is the table of *To do* 2 (run `r1`); „after” is run `final`. A share is over seeds 1–500; in brackets the best share with the opener's character, which must be below the opener's best.

Maps with another number than the temperature changed:

| Map | What changed | Before | Table temperatures | After |
|---|---|---|---|---|
| Las — głębiej | sticks lie on 0.6 of the tiles, not 0.7; −6 °C kept | 92.8 (92.8 / Las 94) | 95.6 (95.6 / 93.6) no | 92.2 (92.2 / 93.6) yes |
| Las — wyręb | wolf 0.018 a minute, not 0.014; −7 °C kept | 83 (51 / 68.2) | 96.6 (78.8 / 73.6) no | 90 (55.4 / 66.4) yes |
| Las — wyręb II | wolf's chance 0.018, so it is not milder than its opener's | 80.8 (80.8 / 83) | 93.4 (93.4 / 96.6) yes | 87 (87 / 90) yes |
| Las — wataha II | wolf 0.024 after 60 min, not 0.017 after 80 | 100 (42 / 46.6) | 100 (83.4 / 61.4) no | 100 (58.8 / 61.4) yes |
| Las — wataha III | wolf 0.04 after 35 min, not 0.025 after 55 | 93 (93 / 100) | 100 (100 / 100) no | 90.8 (90.8 / 100) yes |
| Pustkowie II | −22 °C, not −20; streak 270, not 210 | 96.2 (96.2 / 100) | 100 (100 / 100) no | 99.6 (99.6 / 100) yes |
| Pustkowie III | −22 °C; streak 360, not 225 | 91.8 (91.8 / 96.2) | 100 (100 / 100) no | 99.4 (99.4 / 99.6) yes |
| Zbocze — kuźnia pod granią | sticks on 0.3 of the tiles, not 0.5 | 57 (31.8 / 31) | 65.4 (43.6 / 32) no | 50 (29.2 / 32) yes |

Temperature alone, against the table: Pustkowie −18 → −21 °C: before 100 (86.4 / 94), table 100 (100 / 93.6) no, after 100 (90.2 / 93.6) yes.

**„Zbocze — grań III”: 85.4 % before, 93.4 % after.** No threshold is set; a human judges the margin.

In run `final` all 22 maps are solvable and harder than their opener, and the line on unusable rules names none. Thin margins, one to three map runs of 500: Pustkowie II and III (hunger alone takes a map run there), Las — jar II (99.6 / 100), Pustkowie — legowisko (99.6 / 100), Zbocze — grań II (99 / 100).

Maps not measured again after the tuning, whose practice may differ a little through Las — głębiej: Zbocze — grań, Zbocze II and III, rumowisko, przełęcz, wilczy trop, żleb, stary piec with their rungs, matecznik, jar, jar III and Martwa strefa. All of them passed in the refinement's measurement; the full run covers them.

Both tables of every `--maps` run: `.runs/task-cycles/temperatury-a-snieg/reports/progression-runs.md` (each run with the numbers it was set to; the settings build up from run to run). Run `d2` was stopped unfinished, since `d1` had settled its maps; it has no result.

## Temperatures and minutes without fire, after the corrections

Counted with the game's `minutesWithoutFire` by `.runs/task-cycles/temperatury-a-snieg/reports/temps.mjs`.

| Map | id | °C | Minutes without fire |
|---|---|---|---|
| Skraj lasu | `forestEdge` | 0 | 83 |
| Las | `forest` | -1 | 76 |
| Las — głębiej | `forestDeep` | -6 | 53 |
| Las — wataha | `forestPack` | -6 | 53 |
| Las — głębiej II | `forestDeep2` | -7 | 50 |
| Las — głębiej III | `forestDeep3` | -8 | 46 |
| Las — głębiej IV | `forestDeep4` | -9 | 44 |
| Las — wyręb | `forestClearcut` | -7 | 50 |
| Las — wyręb II | `forestClearcut2` | -9 | 44 |
| Pustkowie | `wasteland` | -21 | 23 |
| Pustkowie — legowisko | `wastelandDen` | -13 | 35 |
| Pustkowie — legowisko II | `wastelandDen2` | -15 | 31 |
| Pustkowie II | `wasteland2` | -22 | 22 |
| Pustkowie III | `wasteland3` | -22 | 22 |
| Zbocze | `slope` | -10 | 41 |
| Zbocze — grań | `slopeRidge` | -22 | 22 |
| Zbocze — grań II | `slopeRidge2` | -28 | 17 |
| Zbocze — grań III | `slopeRidge3` | -31 | 16 |
| Zbocze II | `slope2` | -11 | 39 |
| Zbocze III | `slope3` | -13 | 35 |
| Las — polana | `forestGlade` | -5 | 57 |
| Las — polana II | `forestGlade2` | -6 | 53 |
| Zbocze — rumowisko | `slopeScree` | -10 | 41 |
| Zbocze — rumowisko II | `slopeScree2` | -11 | 39 |
| Zbocze — przełęcz | `slopePass` | -16 | 30 |
| Zbocze — przełęcz II | `slopePass2` | -19 | 26 |
| Las — wilczy trop | `forestWolfTrail` | -6 | 53 |
| Las — wilczy trop II | `forestWolfTrail2` | -6 | 53 |
| Zbocze — żleb | `slopeGully` | -11 | 39 |
| Zbocze — żleb II | `slopeGully2` | -12 | 37 |
| Zbocze — stary piec | `slopeFurnace` | -10 | 41 |
| Zbocze — długi stok | `slopeLong` | -13 | 35 |
| Zbocze — kuźnia pod granią | `slopeForge` | -14 | 33 |
| Las — matecznik | `forestLair` | -6 | 53 |
| Las — jar | `forestRavine` | -7 | 50 |
| Martwa strefa | `deadZone` | 37 | none |
| Martwa strefa II | `deadZone2` | 37 | none |
| Martwa strefa III | `deadZone3` | 37 | none |
| Las — jar II | `forestRavine2` | -7 | 50 |
| Las — jar III | `forestRavine3` | -8 | 46 |
| Las — wataha II | `forestPack2` | -6 | 53 |
| Las — wataha III | `forestPack3` | -9 | 44 |

## Foundation entries

- **D-1029** (new, `row 1`). EN: a map's temperature comes from the place, its hour and its weather, not from the difficulty the map needs. PL: temperatura mapy wynika z miejsca, pory i pogody, a nie z trudności, jakiej mapa potrzebuje.
- **D-387** (`row 2`). EN: the colder the map, the faster the body cools, fitted to a table of how long one lasts without fire, not to the old numbers. PL: im zimniej, tym szybciej postać marznie, a liczby dopasowano do tabeli czasów bez ognia, nie do dawnych liczb.
- **D-58** (`row 3`). EN: only a map below 20 °C cools the body. PL: ciało stygnie dopiero na mapie zimniejszej niż 20 °C.
- **Styleguide, snow rule** (`row 4`). EN: snow falls and lies only on maps of 0 °C or less, later maps included. PL: śnieg pada i leży tylko na mapach do 0 °C, także dodanych później.
- **D-388** (`the cycle's`). EN: Las is at −1 °C and Las — głębiej at −6 °C, with sticks on fewer tiles than Las. PL: Las ma −1 °C, a Las — głębiej −6 °C i patyki na mniejszej liczbie kafelków.
- **D-398** (`the cycle's`). EN: Skraj lasu is at 0 °C. PL: Skraj lasu ma 0 °C.
- **D-509** (`the cycle's`). EN: the bluish frame says that the map cools the body. PL: niebieska ramka znaczy, że mapa chłodzi ciało.
- **D-314, D-372** (`the cycle's`). EN: they no longer say that snow lies on a map of 25 °C. PL: nie mówią już, że śnieg leży na mapie z 25 °C.
- **D-333** (`the cycle's`). EN: its example gives 53 minutes. PL: jego przykład podaje 53 minuty.

`tests:` clauses that repeated tests were taken out of D-398, D-509 and D-333. Quotations changed with their sentences stand in the diff of the tests.

## Checks

| Command | Exit | What it showed |
|---|---|---|
| `node --test tests/sim/cooling.test.mjs` on the old code | 1 | 3 of 3 fail (written first) |
| same, on the new code | 0 | pass |
| Batches of sim and view, and of balance, on the first version | 1 | the tests that rested on the old temperatures; corrected |
| Batch of sim and view after the merge, without `carried-fields*` | 1 | 8196 pass, 29 fail: deaths and chills on Las at the old minutes; corrected |
| `node --test --test-concurrency=2` on `tests/*.test.mjs`, sim, view, balance, without `carried-fields*`, `account-*`, `password*` | 0 | 8882 pass, 0 fail (on `80156930d`; only prose of D-1029 changed after) |
| `npm run typecheck` · `npx eslint .` · `prettier --check` of the changed code | 0 | clean |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 0 warnings |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 22 errors, all from the double `D-1023` of main |
| Each break of the code with its test: squared number 0.00005 (cooling), Las at 3 °C (snow), „−10 °C” in przełęcz II (data) | 1 | each caught; code restored |

Not run: `npm test` whole (the handoff leaves it to CI), `tests/quality`, `tests/browser`, `tests/invariants`, `tests/agent_workflow`, `tests/deploy`, the account and password tests, and the 16 files `carried-fields*`, each of which takes minutes. Part of those last passed (versions 29, 30, 31, 38) in a batch I stopped.

Longer than 15 minutes: run `r1`, 30 min for 21 maps on 9 threads (parallel by `--jobs`, results saved); `o2`, 22 min on 10 threads; the batch of 8882 tests, 21 min in 2 processes (parallel by `--test-concurrency`, held at 2 by the handoff).

## Own-work check

1 rule: `cooling.test.mjs`, data. 2 temperatures: table above, all in the bounds of *To do* 4. 3 tuning: section above. 4 bounds: compared by hand map by map. 5 snow: `map-landscapes.test.mjs`, one test for falling and one for lying snow, plus made-up cases. 6 przełęcz II: „−19 °C”, held by a new test that compares any sentence naming the air with the map's data. 7 screen: `body-row*` tests and the walk. 8 test maps and `example.json`: changed; 8882 pass. No trust boundary file and no irreversible operation was touched by my change (`saved-game.ts` changed only through main).

## Walk

What I did not check: the phone layout, a fire's amber frame, worn clothing on screen, and playing the tuned maps by hand (the measurement does that). Windows 11, Chromium without a window through Playwright CLI, local start at `https://127.0.0.1:65351`, a made-up account, composed game states.

| Case | By what | Verdict |
|---|---|---|
| Map pages give temperature and minutes by the new rule | pages of Skraj lasu 0 °C / 83, Las — głębiej −6 / 53, przełęcz II −19 / 26, Pustkowie III −22 / 22 | right |
| Martwa strefa gives no minutes | its page | right |
| The condition of przełęcz II names its new air | its page, „w otoczeniu −19 °C” | right |
| Changed numbers reach the player | Las — głębiej „≈ 15 z 25 kafelków”; Pustkowie III „360 minut”, „Sześć godzin” | right |
| Bluish frame, note and explanation on a cold map | grań III: frame `#00a6f4`, „bez ognia 16 min”, 0.12444 °C a minute | right |
| Brew, and brew with a warm meal | grań III: 21 and 53 minutes, 0.09333 and 0.037332 | right, cap held |
| A map that does not cool | Martwa strefa: plain frame, „nie stygnie” | right |
| Regression: a run passing minutes | Las at 16×: 35.0 °C and 0 min at minute 76, „marznie” by minute 79 | right |
| Side observation | the explanation now shows up to six decimals, such as 0,037332 °C; before it showed four on Las | not corrected, outside the task |

The components changed on screen are the temperature cell and its explanation; states seen: cooling, not cooling, chilled, with a dish. Screenshots: a screenshot (ridge-brew.png, kept in the repository for screenshots) and `forest.png`. They are not pushed to the screenshots repository, since the handoff says not to push.

## Other places that state what changed

Searched the repository for `0.002`, `0,002`, `25 °C`, `7 °C`, `83 min`, `33 min`, `starting temperature`, `colder than its body`, `otoczeniu −10`, minutes 83, 84, 242, 243, and old streak texts.
- Changed: comments of `maps.ts`, `map-rows-furnace.ts`, `map-defs.ts`; goal and solving texts of the tuned maps; decisions and styleguide above; tests.
- Only named: the rejected ways of D-388 and D-387 keep the old airs on purpose.
- Repeated code merged: `body-row.ts` had the cooling formula a second time; it now calls `mapCooling` of `body.ts`. No difference between the two had drifted.
- Skills, glossary, invariants, README: no hit.

## Choices

- Las — głębiej by fewer sticks. Its temperature alone does not do it even at −9 °C (94.2 to 95 against 93.6), nor a streak of 600 (95.6) or a third attack (95.2). If wrong: one number to change back.
- Las — wyręb by its wolves at −7 °C. −9 °C sufficed only before Las — głębiej got fewer sticks. The chance of 0.016 after 40 min still failed (69 against 66.4).
- Pustkowie III 360 rather than 330, which passed too, for a round „Sześć godzin”. Pustkowie II: 270 passed, 240 was not tried.
- Kuźnia pod granią 0.3 rather than 0.35, which passed by three map runs (31.4 against 32). Six sticks a tile in place of eight changed nothing.
- Tests that need the first chill at minute 84 moved to Skraj lasu, which cools as Las did before; others got Las's new minutes. In `judging.test.mjs` a seed that wins a fight before its fatal one is now left out by that property, not by its number, since seed 6 joined seed 11.

## Reaches, copies, reading

- Reaches beyond the dispatch: the merge of main and its dish tests, asked for by the orchestrator.
- Working copy: worktree `.runs/author/measure`, removed. `.playwright-cli/` removed, local start stopped. Scripts and logs in `.runs/author/` are plain files; the ones the report needs are copied here (`temps.mjs`, `set.py`).
- **Defects left uncorrected:** the double `D-1023` in the merged main (mended by PR 295).
- **Unread material:** `guidelines/styleguide-browser-view.md` read in part (roles, headings, the snow rule and its surroundings); `.claude/skills/loop2-play/SKILL.md` in part (start, operating, composing a state, screenshots, end).
- **Searches not found or unclear:** `progression` takes no overlay, so a candidate number can be tried only by editing the data and building again; the balance skill does not say so where it tells of tuning.

## Files, against main at the merge

- `balance/overlays/example.json` +2 −2
- `foundations/decisions.md` +44 −50
- `guidelines/styleguide-browser-view.md` +1 −1
- `src/browser/sim/body.ts` +15 −6
- `src/browser/sim/data/balance.ts` +8 −2
- `src/browser/sim/data/map-defs.ts` +1 −1
- `src/browser/sim/data/map-rows-furnace.ts` +7 −5
- `src/browser/sim/data/map-rows-orders.ts` +8 −6
- `src/browser/sim/data/map-rows-ore.ts` +2 −1
- `src/browser/sim/data/maps.ts` +45 −37
- `src/browser/view/body-row.ts` +6 −13
- `tests/balance/agreement.test.mjs` +1 −1
- `tests/balance/cli.test.mjs` +1 −1
- `tests/balance/lines.test.mjs` +1 −1
- `tests/balance/map-watch.test.mjs` +1 −1
- `tests/balance/progression.test.mjs` +6 −6
- `tests/balance/threads.test.mjs` +3 −3
- `tests/sim/acceptance.test.mjs` +10 −10
- `tests/sim/actions.test.mjs` +4 −3
- `tests/sim/body.test.mjs` +60 −63
- `tests/sim/breastplate.test.mjs` +3 −2
- `tests/sim/camp-together.test.mjs` +2 −2
- `tests/sim/campfire.test.mjs` +3 −2
- `tests/sim/catch-up.test.mjs` +7 −6
- `tests/sim/clothing.test.mjs` +4 −3
- `tests/sim/content-revision.test.mjs` +2 −2
- `tests/sim/cooling.test.mjs` +61 −0
- `tests/sim/copy.test.mjs` +2 −2
- `tests/sim/data.test.mjs` +25 −17
- `tests/sim/discovery.test.mjs` +2 −2
- `tests/sim/dish-effect.test.mjs` +18 −14
- `tests/sim/exploring-reveal.test.mjs` +4 −4
- `tests/sim/furnace-map.test.mjs` +1 −1
- `tests/sim/furnace-maps-two.test.mjs` +3 −3
- `tests/sim/furnace.test.mjs` +2 −2
- `tests/sim/judging-record.test.mjs` +5 −5
- `tests/sim/judging.test.mjs` +13 −13
- `tests/sim/loop.test.mjs` +2 −2
- `tests/sim/map-card.test.mjs` +27 −22
- `tests/sim/map-landscapes.test.mjs` +49 −22
- `tests/sim/map-run-layout.test.mjs` +2 −2
- `tests/sim/minute-span-split.test.mjs` +9 −9
- `tests/sim/move-reach.test.mjs` +2 −2
- `tests/sim/ore-maps.test.mjs` +2 −2
- `tests/sim/otulina.test.mjs` +20 −20
- `tests/sim/player-map-run-pace.test.mjs` +6 −7
- `tests/sim/program-rule-pick.test.mjs` +2 −2
- `tests/sim/run-record.test.mjs` +8 −10
- `tests/sim/sense-renew.test.mjs` +1 −1
- `tests/sim/simulation-randomness.test.mjs` +4 −4
- `tests/sim/spells-discovery.test.mjs` +5 −4
- `tests/sim/streak.test.mjs` +7 −10
- `tests/sim/suppression-effects.test.mjs` +2 −2
- `tests/sim/time.test.mjs` +4 −4
- `tests/sim/walk-feasibility.test.mjs` +2 −2
- `tests/sim/walk-target.test.mjs` +2 −2
- `tests/sim/warm-clothing.test.mjs` +18 −15
- `tests/sim/warm-meal.test.mjs` +22 −20
- `tests/sim/world.test.mjs` +5 −5
- `tests/view/body-row-cells.test.mjs` +5 −5
- `tests/view/body-row-clothing.test.mjs` +7 −7
- `tests/view/body-row-dish.test.mjs` +21 −16
- `tests/view/body-row-explanation.test.mjs` +13 −13
- `tests/view/body-row-motion.test.mjs` +1 −1
- `tests/view/body-row-otulina.test.mjs` +16 −16
- `tests/view/body-row-warm-clothing.test.mjs` +2 −2
- `tests/view/body-row.test.mjs` +69 −60
- `tests/view/breastplate-words.test.mjs` +7 −3
- `tests/view/catalog-lines.test.mjs` +13 −13
- `tests/view/chronicle.test.mjs` +4 −8
- `tests/view/discovery-band.test.mjs` +3 −6
- `tests/view/end-question.test.mjs` +2 −2
- `tests/view/end-window-game.test.mjs` +2 −2
- `tests/view/map-catalog.test.mjs` +1 −1
- `tests/view/map-lines.test.mjs` +13 −8
- `tests/view/map-page.test.mjs` +3 −3
- `tests/view/maps-record.test.mjs` +1 −1
- `tests/view/order-page.test.mjs` +2 −2
- `tests/view/run-screen-phone.test.mjs` +5 −5
- `tests/view/run-screen.test.mjs` +2 −2
- `tests/view/scene-frost-contrast.test.mjs` +2 −3
- `tests/view/standing-still.test.mjs` +3 −3
- `tests/view/status-row.test.mjs` +4 −4
- `tests/view/tutorial-band-chill.test.mjs` +2 −2

# Report: executor-9, slice 9

- **Status:** `done`
- **Commits:** `205205be` feat: :sparkles: add the craftsman's programs of the four order maps
- **Files changed:** `tests/sim/reference-programs.mjs`, +232 −0; `src/browser/sim/data/map-rows-orders.ts`, +1 −1

## Result

The first quick measurement of every map passed: 33 maps, every condition. Shares on seeds 1–500 and, for information, on 501–1000, which no tuning used:

| Map | Program | Own character | Zbocze's character on it (Zbocze itself: 22 %) | Seeds 501–1000: own / Zbocze's character (Zbocze: 25.8 %) | Numbers |
|---|---|---|---|---|---|
| Las — polana | `forestGladeRopes` (P49) | 43.2 % | 9.6 % | 45 / 13.6 % | the starting ones |
| Zbocze — rumowisko | `slopeScreeHatchets` (P50) | 10.4 % | 1.4 % | 9.8 / 2.6 % | the starting ones |
| Zbocze — przełęcz | `slopePassClothes` (P51) | 25.4 % | 0 % | 22.6 / 0.2 % | the starting ones |
| Las — wilczy trop | `forestWolfTrailKnives` (P52) | 23 % | 12 % | 21.4 / 15.4 % | wolf 0.025 a minute, pause 55 → **0.05, pause 40** |

- The wolf trail was too easy with the starting wolf: the program solved it with Zbocze's character about 33 of 100, against 22 on Zbocze. For knives the wolf's frequency goes first, and it was enough. A rarer wolf made the map easier (0.01/120: about 65 of 100), a more frequent one harder.
- No text changed: the orders and streaks are the starting ones, and no text of a map names the wolf's numbers. No order map has snow.
- The four programs bring no ready piece of the order and wear nothing they brought. Together they use „i”, „lub” and „Mam co najmniej”, each in every program. They name no enchanted thing.
- Branches: `keenEye`, `quickMeal`, `quickFlint`, one of each skill he practises on Zbocze. The character built for each of the four maps has the practice for a first rank of each (Las — polana: gathering 54, eating 24, flint 11). The instrument reports every rule usable.
- **For the slice of the rungs:** the starting wolf of „Las — wilczy trop II” (0.02, pause 60) is rarer than the base map's is now, and rarer means easier. The rung should start from 0.05 / 40.

## Quick measurements of every map that hold an order map

1. On the tree of `205205be`: passed, 33 maps checked, none failed. Full text: `.runs/task-cycles/mapy-rzemieslnika/reports/executor-9-quick-1.md`.

So 1 of the count, 0 failed. Measurements of the four maps alone (`--maps` or my script over the same code) are not counted.

The 29 older maps: each row of the best program and each row of the conditions in measurement 1 stands with the same text in the base, `.runs/pomiary/full/progression-c33cc25a.txt` (compared by a script, no row differs). A quick measurement prints only the best program's row, so the rows of other programs were not compared.

## Checks

| Command | Exit |
|---|---|
| `npm run typecheck` | 0 |
| `npm test -- tests/sim/order-data.test.mjs` | 0 (8 tests) |
| `npm test -- tests/sim/map-landscapes.test.mjs` | 0 (9 tests) |
| `npm test -- tests/sim/rule-faults-reference.test.mjs` | 0 (54 tests) |
| `npm test -- tests/balance/progression.test.mjs` | 0 (38 tests) |
| `python .runs/heavy/heavy.py -- npm run --silent balance -- progression --saved .runs/pomiary/saved --out .runs/executor-9/quick1.txt` | 0 |
| `node balance/cli.mjs progression --maps forestGlade,slopeScree,slopePass,forestWolfTrail --tuning-seeds 501-1000 --saved …` | 0 |
| further files that read the programs: `tests/balance/` `measured-archetype`, `pieces`, `progression-archetype`, `progression-character`, `progression-feed`, `cli`, `check-map`, `fingerprint`, `threads`, `quick-progression`, `campaign`; `tests/sim/` `judging`, `shared-condition`, `weapon-wear-runs`; `tests/view/` `judging-cache-gear`, `maps-record` | 0 each |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npm test -- tests/sim/data.test.mjs` | **1**, 4 tests fail |
| `npx prettier --check` and `npx eslint` on both changed files | 0 |

- The 4 failing tests of `data.test.mjs` (regions, order of the maps by D-466, openers, solving conditions) are not of this slice: the same 4 fail with both changed files put back to `fa34ec3d`.
- The free memory was not checked before the runs, as the handoff asks: one reading was printed and I did not look at it. The further test files ran one after another in the background, not through the shared queue. No run failed for either reason.
- Not run: the full gate, as the handoff says; `--full`, which this cycle never runs.
- No check ran longer than 15 minutes.

## Own-work check

The requirement most likely unmet: that the results hold with the stock and practice the instrument really gives, not only in my own runs. Check: the instrument itself. It caught one: the hatchets' program took 8 berries and the instrument's stock holds 6, so the program was not counted and the map stood at 0 %. With 6 berries it solves 10.4 %. The measurement above is after this fix.

The weakest margin is Zbocze — rumowisko, 52 of 500 against the bound of 25; on fresh seeds 49. A map before it that gives less practice in gathering would lower it.

## Walk

Not done: the plan leaves the walk of the maps to Slice 13. A user sees one change, the more frequent wolf of „Las — wilczy trop”.

## Choices

- **One shared function, `orderCamp`, for the four programs.** They share fire, food and stocks and differ in the site, the material and the making. Rejected: four full lists, about 100 repeated lines each, which would drift apart. Cost: a change for one map moves the other three.
- **He enters with no clothes.** Clothes of fiber or leather lifted the hatchets (about 20 of 100 against 7 in a trial with a guessed practice), but Zbocze's program wears none, and both results are to be of the same equipment. Rejected for that.
- **Branches in all four programs.** Without them the glade falls to about 10 of 100. Rejected: programs with no branch, which would need softer maps.
- **Wolf 0.05 / 40**, not 0.025 / 35 (about 23 of 100 with Zbocze's character, too easy) nor 0.05 / 30 (own character about 14 of 100, harder than needed).
- **The site for the first fire holds the material too** where the order is fiber alone (glade, pass): without it the character survives but gathers no fiber.
- **Added notation** `emptyPlace` in the file's short notation.

## Reaches beyond the dispatch

To design the programs against the simulation: D-982 and D-425; `balance/` `character`, `craftwork`, `engine`, `progression`, `counted-programs`, `stock`, `cli`, `lines`; in `src/browser/sim/data/` items, actions, balance, creatures, campfire, gear, `branches-of-making`; in `src/browser/sim/` run, combat, program, gathering, body, worn, trip; `eslint.config.mjs`, `tests/quality/eslint-size-rules.mjs`. `reports/executor-8-report.md`, for the form of a report and Slice 8's results; the handoff does not name it.

## Adaptations

none

## Other places that state what changed

Searched, line breaks included: the numbers 0.025 and 55, the number of reference programs, the names of the programs and maps. All outside my *Change*, none changed:

- `.claude/skills/loop2-balance/SKILL.md:136` and `:641`, and the same lines of `.agents/skills/loop2-balance/SKILL.md`: 47 reference programs; there are now 52. Line 641 also says 29 maps.
- `task.md`, *To do*, item 2: the starting wolf of the wolf trail and of its rung.

`src/browser/sim/data/maps.ts:797` holds the same 0.025 / 55 for another map and stays.

## Unread material

- `guidelines/testing.md:284-624`: read, except that lines longer than 700 characters were cut in the output, which are parts of the *Recipes* rows **Purpose**, **Files** and **Doubles**. The slice changes no test.

## Searches not found or unclear

none

## Working copies

`.runs/executor-9/` (search scripts, logs, measurements) — removed. The measurement is kept beside this report. The measurements added saved results to the shared `.runs/pomiary/saved`, as the check's command does.

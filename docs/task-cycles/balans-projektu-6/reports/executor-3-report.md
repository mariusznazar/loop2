# Executor of slice 3 — report

**Status:** done with concerns

After one round every map passes its three conditions except „Las — wataha” and „Las — wataha II”, the agreed exceptions. No forest map went back to its old numbers, so slice 5 has no new exception to write into D-448.

## Commits and files

- `b2799b715` fix(maps): `src/browser/sim/data/maps.ts` (+2 −2), `src/browser/sim/data/map-rows-orders.ts` (+1 −1)
- `0fd7dc1c5` test: `tests/sim/reference-programs.mjs` (+17 −11), `tests/balance/craftwork.test.mjs` (+2 −1, outside my *Change*, see "Reach beyond the dispatch")

`foundations/decisions.md`, the other map rows, `hut-and-wreck-maps.test.mjs` and `map-run-tiles.test.mjs` did not change.

## Numbers changed

Only `chancePerMinute`. Every `cooldownMinutes` stays (40, 38, 40, 40).

| Map | Before | After | Map's best share with the opener's character, before → after | Opener's best own share, before → after | Map's own best share, before → after |
|---|---|---|---|---|---|
| Las — wyręb | 0.018 | 0.03 | 92.4 % → 53.6 % | 57.4 % → 57.4 % | 94.4 % → 67.8 % |
| Las — wyręb II | 0.018 | 0.027 | 91.2 % → 67.2 % | 94.4 % → 67.8 % | 91.2 % → 67.2 % |
| Las — wilczy trop | 0.05 | 0.172 | 42.6 % → 29.6 % | 29.8 % → 29.8 % | 48.2 % → 35.4 % |
| Las — wilczy trop II | 0.05 (inherited) | 0.172 (inherited) | 44.6 % → 33.6 % | 48.2 % → 35.4 % | 46 % → 36 % |

- Before = M3, after = round 1 (M4). The figures of Las — wyręb II with its opener's character and of its own character are equal because both play the same seeds to the same result.
- Each number is the first sufficient step of 0.001. Every step between the old number and the new one was played on seeds 1-500 (`w1.out`, `w2.out`; the steps from 0.101 of the wolf trail in `w1.out`). The step before each: wyręb 0.029 → 290 of 500 against the opener's 287; wyręb II 0.026 → 351 against 339; wilczy trop 0.171 → 149 against 149.
- The round gave the numbers the local replays had given.

## The program change, apart from the numbers

`slopeHutTwoDishes` was replaced in place; number of programs and labels stay (still P67).

- Why the old one was weak: it looked for a tile with berries before making a campfire, and 68 of the first 200 seeds died around minute 230 with no fire ever lit.
- New rules: the campfire stands where sticks and mushrooms lie; at half health he makes it where he stands; he walks to the residents only with 2 sticks left; he eats a soup himself below 50 satiety (before: 40); he feeds a resident a soup below 75 (before: 60); he keeps 3 berries instead of 5 and gathers them before the mushrooms; he walks for sticks below 4 (before: 2), and for berries before mushrooms.
- New start: 12 sticks instead of 10; the leather tunic enchanted with `warmth` instead of the fibre tunic; the branch `neatConstruction` added.

| Map | M3 | Round 1 |
|---|---|---|
| Zbocze — chata, own character | 29.6 % | 51.8 % |
| Zbocze — chata, character of Las — rozstaje (opener 83.8 %) | 16.6 % | 19.6 % |
| Pustkowie — rozbity wóz, own character | 46.6 % | 46.6 % |
| Pustkowie — rozbity wóz, character of the hut | 45.4 % | 45.4 % |

- On seeds 501-1000, which the search did not use, the new program solves 285 of 500 (57 %) against 259 on 1-500, so the gain is not fitted to the seeds.
- On the wreck the new program solves 0 of 500 with either character.
- The berries of the hut did not change, because the program alone made the wreck harder than the hut. So D-1350's comparison with a soup-only program did not become due and I did not run it.

## Other points

- Point 6: „Las — trzy niedźwiedzie” passes, 89.4 % against 92.4 %. No question.
- Point 7: no other map fails.
- „Las — wataha” 98.8 % against 90.8 %; „Las — wataha II” 100 % against 98.8 %. Unchanged from M3.

## Rounds used: 1 of 2

Run https://github.com/mariusznazar/loop2/actions/runs/53193668392 on `9a91efa7` (HEAD `0fd7dc1c5` with the states commit on top), success, 94 minutes. Result: `reports/M4-quick.txt`; result and standard error also in `.runs/measure/M4/`. Line of the rules: "53 maps checked, none failed". The branch `task/balans-projektu-6-run-4` is deleted; the task branch was not pushed.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/sim/hut-and-wreck-maps.test.mjs` | 0 (12 passed) |
| `npm test -- tests/sim/map-run-tiles.test.mjs` | 0 (6) |
| `npm test -- tests/sim/data.test.mjs` | 0 (94) |
| `npm test -- tests/sim/order-data.test.mjs` | 0 (11) |
| `npm test -- tests/balance/craftwork.test.mjs` | 0 (43), with the adapted expectation |
| `npm test -- tests/balance/dishes.test.mjs` (added by me) | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` through `heavy.py` | 0 |
| `npx eslint src/browser/sim/data tests/sim` | 0 |
| `npx prettier --check src/browser/sim/data tests/sim tests/balance/craftwork.test.mjs` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| last round | passes but for the agreed exceptions |

- `npx eslint tests/balance/craftwork.test.mjs` (added by me): 0. Not run: the whole test set, as the handoff forbids.
- The old expectation of `craftwork.test.mjs` was not run against the new program; I changed it together with the program.
- Longer than 15 minutes: the measurement on GitHub (94 minutes). I saw nothing of whether it can run in more processes. No long measurement is left to you from this slice.

## Own-work check

The requirement most likely unmet was that each rise is the *first* sufficient step: my first search had jumped over steps. I then played every skipped step of the three maps; none of them suffices earlier. The second was whether the better hut program also lifts the wreck; played from the wreck's printed starts, it solves nothing there.

## The walk

The change alters what the player reads on the card of a map. Checked on Windows 11, in the Playwright CLI browser, at `https://127.0.0.1:57302` (`npm run local`), with a composed save in which every map is solved.

| Case | By what | Verdict |
|---|---|---|
| Las — wyręb shows the new odds | text of `#/mapy/forestClearcut` | right: „3 % szansy na minutę, 40 min spokoju … średnio co ≈ 73 min” |
| Las — wyręb II shows its own | text of `#/mapy/forestClearcut2` | right: „2,7 % … 38 min … ≈ 75 min” |
| Las — wilczy trop shows the new odds | text of `#/mapy/forestWolfTrail` | right: „17,2 % … 40 min … ≈ 46 min” |
| Las — wilczy trop II inherits them | text of `#/mapy/forestWolfTrail2` | right: the same line |
| side observation | the same pages and the console | no console entry; the card of Las — wyręb II names a slightly longer mean gap between attacks (75 min) than Las — wyręb (73 min), though it is the harder rung |

Not checked: how often attacks come in a map run on the screen (the measurement plays the same simulation), the phone layout (only digits of one line changed), a screenshot. Nothing fell wrong. No requirement is left to a later slice.

## Concerns

1. The chance on „Las — wilczy trop” is over three times the old one (5 % → 17.2 % a minute). It is the smallest step that suffices, because the quiet time of 40 minutes limits most of what the chance can do, and the difference from Zbocze is one map run of 500 (148 against 149).
2. Margins are thin: wilczy trop 1 seed, wyręb II 3 seeds. A later change of the fight or of the programs of these maps can turn them.
3. 154 of the hut's 500 map runs now end at the cap of 4000 minutes, against 45 before. They count as not solved; the program survives but does not feed the residents long enough at once.

## Reach beyond the dispatch

- `tests/balance/craftwork.test.mjs`, the test of the program of Zbocze — chata, is outside my *Change*. It asserted that the cook wears the three fibre clothes. That is a property of the old program and no requirement of D-1350, so I adapted it to the new needs and added the check of the enchantment. The test still asserts two things brought, no food, a solved map and both dishes fed. Revert risk if you disagree: the program in fibre clothes, measured with the same rules, solves 234 of 500, which also exceeds the wreck's 227 but leaves 7 seeds of margin.

## Working copies

- `.runs/executor-3/` (probe scripts and outputs) and in it the worktree `.runs/executor-3/run4`: both removed.
- `.playwright-cli/` of the walk: removed. `dist/` was rebuilt and is ignored by git.
- Kept in `reports/executor-3-probes/`: the scripts, their inputs and outputs. They ran from `.runs/executor-3/` and read `starts.jsonl`, the start lines of `.runs/measure/M3/measurement.txt`; their relative paths start there. Examples: `node scan.mjs forestWolfTrail slope 40 101 200 149 w1.out forestWolfTrailKnives`; `node full.mjs '{"sticks":12,"berry":3,"selfSoup":50,"place":"two","emH":50,"goSticks":2,"order":"sbm","walkSticks":4,"feed60":75}' warm 0 1 500`; `node wreck.mjs`.

**Other places that state what changed:**

- Searched tracked files for the old numbers with the names of the four maps, and for `slopeHutTwoDishes`.
- `.claude/skills/loop2-balance/SKILL.md:313-317`, and its copy `.agents/skills/loop2-balance/SKILL.md`, outside my *Change*, only named: they say that `slopeHutTwoDishes` takes "ten sticks, wears the cap, the tunic and the leggings of fiber and names the branches `keenEye`, `quickMeal` and `extraPortion`". Now it is twelve sticks, the leather tunic enchanted with `warmth` and the fourth branch `neatConstruction`. It has to be corrected, in both copies.
- The comment of the program in `tests/sim/reference-programs.mjs` was rewritten with it. No decision states the changed numbers.

**Unread material:** none of the handoff. Of the passages it names, several were read before my context was summarized; I did not read them again.

**Searches not found or unclear:** none

## Choices

- Gear: the warm leather tunic rather than the fibre one (rejected: 234 of 500, 7 seeds of margin over the wreck). Cost if wrong: one line of needs and the test's expectation.
- The hut's rules were found by a search over parameters on seeds 1-240 and then checked on 1-1000. Rejected: eating mushrooms raw before the first hunger, which solved less and worked against the two dishes of D-1350.

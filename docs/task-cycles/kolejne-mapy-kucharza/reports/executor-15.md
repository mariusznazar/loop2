# Report: executor of slice 15

**Status:** done with concerns

Concern: the wasteland is not harder than the map that opens it. Seeds 1-100: „Zbocze — chata” 28, „Pustkowie — rozbity wóz” 44. The opener of the wasteland is the hut (`opensAfter: "slopeHut"`). Both maps can be solved and both are harder than „Las — rozstaje” (84). I changed no number of a map.

## Files and commit

- Commit `f1f457fed` on the branch of `.runs/wt-15`.
- `tests/sim/reference-programs.mjs` +202 −0: `slopeHutTwoDishes`, `wastelandWreckPemmican`, their rows in the four tables. No line of an older program changed.
- `tests/balance/craftwork.test.mjs` +85 −1: two tests, one for each program, each from the stock the instrument makes.
- `tests/balance/trace.test.mjs`: not changed. It lists no programs of the cook; the hut's test in `craftwork.test.mjs` reads the trace of a solved run.
- `balance/`: not changed, the stock rule is not widened. The wasteland is solved without the carrier.

## Shares, seeds 1-100

Counted in two halves side by side through the shared queue. Each run starts as the instrument starts it: things made from a raw list that is full, and the practice of the first solvings of the cook's maps before.

| map | program | solved | of these, seeds 1-50 / 51-100 | not solved |
| --- | --- | --- | --- | --- |
| Las — rozstaje (opener) | `forestCrossroadsSoups` | 84 | 39 / 45 | no end in 4000 min 12, cold 3, hunger 1 |
| Zbocze — chata | `slopeHutTwoDishes` | 28 | 12 / 16 | cold 57, no end in 4000 min 8, hunger 7 |
| Zbocze — chata | `forestCrossroadsSoups`, soup alone | 0 | 0 / 0 | cold 62, hunger 27, no end 11 |
| Pustkowie — rozbity wóz | `wastelandWreckPemmican` | 44 | 20 / 24 | cold 46, hunger 10 |

The median solved run takes 1926 minutes on the hut and 360 on the wasteland, which is its shortest possible time.

- `slopeHutTwoDishes` takes 2 lanterns and 10 sticks, wears `fiberCap`, `fiberTunic`, `fiberLeggings`, branches `keenEye`, `quickMeal`, `extraPortion`. I picked its numbers on seeds 1-140 and 101-180, so 1-100 is not an untouched sample; its close relatives gave about 25 % on 101-180.
- `wastelandWreckPemmican` takes 1 lantern, 2 „pemikan” and 12 sticks (exactly 15 places), wears `leatherTunic` with `warmth`, branches `keenEye`, `quickMeal`. Its form was tuned on seeds 101-220 too; 93-96 of 220 seeds (42-44 %) solved.
- The wasteland was played with the practice the cook has before the hut, without what the hut pays. The real measurement adds that, so its share may move.

I ordered no measurement. The one of the two maps on GitHub is yours: `gh workflow run measure-progression.yml --ref <branch> -f flags="--maps slopeHut,wastelandWreck --tuning-seeds 1-100"`. It has to show `Can be solved` yes for both, both lists complete, and the shares near those above.

## Stock of the lists

- Wasteland: complete in 24 runs of `forestPackCook` on „Las — wataha”, fed by „Skraj lasu”: 2 carcasses, 6 berries, 12 sticks, 2 hides, 1 fang.
- Hut: 16 sticks and 20 fiber. Complete in 158 runs in one probe (`forestWorkingS6B3M3F3` on „Las”, practice of the mage). Not checked with the candidates and best programs the real measurement picks. If that list stays incomplete there, the clothes are what goes missing: with cap and leggings alone an earlier form of the program solved 9 of 60 against 13.

## Checks

| command | exit |
| --- | --- |
| `npm test -- tests/balance/craftwork.test.mjs` (42 tests, again after the last edit) | 0 |
| `npm test -- tests/balance/trace.test.mjs` | 0 |
| `npm test -- tests/balance/agreement.test.mjs` | 0 |
| `npm test -- tests/sim/program-world-reference.test.mjs` | 0 |
| `npm test -- tests/sim/rule-faults-reference.test.mjs` | 0 |
| `npm test -- tests/sim/fed-program-kept.test.mjs` (added by me) | 0 |
| `npx eslint` and `npx prettier --check` of both files | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (one earlier run: 1 error, a quotation of D-1352 that did not begin a sentence; corrected) |
| `node balance/cli.mjs sweep` of the hut, 1-50 and 51-100 (what `npm run balance` runs after the build), with `--ranks keenEye=2,quickMeal=2,extraPortion=2` | 0; 12 and 16 solved, the same as above |
| the same for the wasteland | 0; 0 solved, see below |

- The `sweep` command cannot hold an enchanted piece, so it plays the wasteland with a cold tunic and gives 0 of 100 by construction. The 44 comes from the probe, which starts the runs by the instrument's own `wornFromStock` and `runOnce`. This also shows that the program rests on „Ciepło”.
- The first sweep of the hut by the command, without `--ranks`, gave 1 of 100; the ranks were missing, not the map.
- The tests came after the programs, so there was no failing run first. I broke the code once for each: without the cooking of „grzyby z jagodami” the hut's test fails (no seed of 1 to 40 solved); without `enchanted` the wasteland's fails. Restored after.
- Not run: whole test directories, the whole suite, `tests/quality`, `progression` — your limits.

**Own-work check:** the slice asks for both dishes in the hut's program; the test reads the trace of a solved run and finds both dishes fed.

**Walk:** the change alters no behaviour a user sees: it adds programs of the measurement and tests.

## Choices

- No carrier, two „pemikan” instead of three, and the cook eats berries, not „pemikan”. The plan names the carrier, three portions and the cook feeding himself from them; your handoff prefers no carrier. Three portions leave room for 11 sticks, one lighting less, and solved 0 of 100 in every form I tried. Cost if wrong: a stronger program exists. The trials with the carrier gave 95 %, which would make the wasteland easier still.
- Warm tunic from the instrument's enchanting. Without it I have no form that solves the map.
- The residents' mushrooms are fed first and soups second; the other order of cooking gave the same share within a few seeds.
- I did not look for the best program of the hut to the end: three searches of 8 minutes settled at 19 to 21 of 80 seeds.

## Problems as observed

- Wasteland not harder than the hut, above. The task allows at most two tries for it, one resource number each. Losses there are mostly cooks who find no berry tile before the first hour ends, which I read from traces of four lost seeds, so fewer berries would act on that.
- The hut's residents start full, so raw food given before minute 117 could in principle carry them through the first 120 minutes without cooking, against D-1350. One program written for it solved 0 of 100. That does not prove no program can.

## Other places that state what changed

Searched `.claude balance foundations guidelines tests src scripts docs README.md` for the names of the cook's programs and for „four programs”, „The cook has”, „programs of the cook”. Only named, outside my *Change*:
- `.claude/skills/loop2-balance/SKILL.md:307` „The cook has four programs” — now six; the two are not described.
- `.claude/skills/loop2-balance/SKILL.md:244` „The cook measures two maps alone” — the two new maps are missing.

No code was taken over. The start of a run in the new tests repeats a little of `startOn` of the same file; it also passes `enchanted`, the branches and the program.

## Reaches beyond the dispatch

Read to know what a run starts from and what the numbers of the game are: `balance/stock.mjs`, `craftwork.mjs`, `character.mjs`, `engine.mjs`, `cli.mjs`, parts of `progression.mjs`; D-1350, D-1352; the simulation's body, cooking, feeding, clothing and layout code with their data; `tests/sim/fed-program-kept.test.mjs`; `executor-14-probe-carrier.mjs`; the trial scripts and a practice file of an older trial in the main checkout's `.runs/refine/`. Nothing there was changed.

## Working copies

All my scripts and outputs stood in `.runs/wt-15/.runs/executor-15/`, removed. Kept beside this report: `executor-15-probe-shares.mjs` (the shares; run as `node executor-15-probe-shares.mjs 1 50`) and `executor-15-probe-stock.mjs` (the lists). Practice used: `exploration=7, smallItemGathering=150, campfireCrafting=36, eating=42, oneHandedCombat=30, kicking=31, dodging=44, cooking=19`. `node_modules` and `dist` of the worktree stay, as the product's tools made them.

**Unread material:** `tests/sim/reference-programs.mjs` outside the ranges named and the programs of the cook; of `plan.md` and `task.md` only the passages the handoff names or copies.

**Searches not found or unclear:** none.

# Slice 19 — „Zbocze — kuźnia pod granią” is tuned and the changed maps pass the short check

**Status:** questions (one). The program, its test and the check are done and committed. The short check gives `no` for `slopeForge`, and no number of that map can turn it into `yes`; see Question 1.

## Question 1 — `slopeForge` reads `Can be solved: no`; how is that settled?

**What happens.** The map lays no ore and asks for 12 pieces from home. The character the balance instrument builds for it gets every piece of its list except the ore: it goes in with 0 of 12. No sword or breastplate can then be made, so every program solves 0 %, on the seeds 1-100 and 1-500 alike.

**Why (verified by running the instrument's own functions, `fed.mjs`, `fed.txt`).** For a map of the craftsman one map must give the whole list (D-477). Only the maps with ore give ore, and their runs need a pickaxe, brought by their supplier, `slope2`. That supplier needs a fed supply itself, and a supplier is never fed. The attempts on all four maps with ore end after 200 runs with 9-11 stones and nothing else; with the bound at 300 they end the same. For the mage D-956 already solves this: the ore is brought out apart, each run for it starting with the stock that map's own measurement brought out. D-956 covers the mage only.

**The map itself can be solved, and the ore can be had.** The same built character, with 12 ore added to its chest:

| Character | Ore | Seeds 1-100 | Seeds 1-500 |
|---|---|---|---|
| built for `slopeForge` | 0 | 0 % | 0 % |
| built for `slopeForge` | 12 | **57 %** | **57 %** (285/500), median 305 min |
| built for the opener | 0 | 0 % | 0 % |
| built for the opener | 12 | 39 % | 31.8 % (159/500), median 240 min |

Brought out by D-956's way (the instrument's `partedStocks`, given the ore maps as sources), 12 ore take 6 runs of `slopeGully`, 180 counted with the supplies, or 12 of `slopeGully2`, 360 counted. The number of supply runs, 29 each, is my input, read from the report of the short check.

**Ways:**

- **A (recommended).** Let the instrument bring the ore out apart for the craftsman too, as D-956 does for the mage. It needs a change of `balance/` with a test and of D-956, neither in this slice. Cost: a change of the instrument's code makes every saved result count anew, so the next short check takes about half an hour or more on 2 threads. It would also reach `slopeLongIronSwords`, whose iron pickaxe is made of 4 ore, so by the same rule its stock most likely lacks it today (read from the code, not measured); the best program of `slopeLong` may then change. What other maps read I did not measure.
- **B.** Merge with the `no` named in the request, with the table above beside it. No code, but it goes against the sentence of the balance skill that a `no` holds up the merge, so it needs the human, and the `no` returns at the end of the project.
- **C.** Lay ore on the map, the only number that would give `yes`. It contradicts the task („Rudy na mapie nie ma”), so I did not do it.

**With A, `Harder than the opener` may turn to `no`:** 39 % against 35 % (1-100), 31.8 % against 31 % (1-500). The `yes` in the table below comes only from the missing ore. This holds up nothing before the merge, but the end of the project asks for it. I changed no number for it: the slice corrects only a `no` in `Can be solved`.

## The short check

`node balance/cli.mjs progression --maps slopeLong,slopeForge,slopeGully,slopeGully2,slopeFurnace --tuning-seeds 1-100 --jobs 2 --saved .runs/pomiary/saved of the main checkout --out …`, exit 0. Fingerprint of the game `d6a08014…`, of the instrument `1bd675af…`.

| Map | Program | Solved (seeds 1-100) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Zbocze — długi stok | P59 | 23 % | 2253 | hunger 12, cold 26, combat 35 | 4 |
| Zbocze — kuźnia pod granią | P48 | 0 % | — | combat 84, cold 16 | 0 |
| Zbocze — żleb | P56 | 40 % | 696 | combat 24, cold 35, hunger 1 | 0 |
| Zbocze — żleb II | P57 | 39 % | 781 | combat 25, cold 35, hunger 1 | 0 |
| Zbocze — stary piec | P58 | 35 % | 351 | cold 24, combat 32, hunger 9 | 0 |

Each map was measured with the practice and ranks from the first solvings of the maps before it that were measured with a character of the same archetype, measured on seeds 1-500, each by that map's best program for that archetype, the best of the programs written for that archetype and for that map or a map before it in the order of the game maps' data, and with the stock its program takes and the gear it names, put on from that stock, both brought out by manual runs of solved maps, a craftsman's thing as its ingredients, from which it is made (Zbocze — długi stok: 60 manual runs; Zbocze — kuźnia pod granią: 15 manual runs; Zbocze — żleb: 29 manual runs; Zbocze — żleb II: 29 manual runs; Zbocze — stary piec: 29 manual runs).

Measured with the craftsman: Zbocze — długi stok, Zbocze — kuźnia pod granią, Zbocze — żleb, Zbocze — żleb II, Zbocze — stary piec.

| Map | Best share (seeds 1-100) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
| --- | --- | --- | --- | --- | --- | --- |
| Zbocze — długi stok | 23 % | yes | Zbocze — stary piec | 35 % | 23 % | yes |
| Zbocze — kuźnia pod granią | 0 % | no | Zbocze — stary piec | 35 % | 0 % | yes |
| Zbocze — żleb | 40 % | yes | Zbocze | 25 % | 0 % | yes |
| Zbocze — żleb II | 39 % | yes | Zbocze — żleb | 40 % | 39 % | yes |
| Zbocze — stary piec | 35 % | yes | Zbocze — żleb | 40 % | 35 % | yes |

Every rule of the best program usable by the character built for its map: 5 maps checked, none failed.

The run on the seeds 1-500 that the skill asks for after a `no` (`--maps slopeForge`, no `--tuning-seeds`): exit 0, best share 0 %, `Can be solved` **no**, opener's best share 31 %.

P48 in the row of `slopeForge` is an older program that comes first among equals at 0 %. The new program is `slopeForgeArms`.

## `slopeLong` against the first furnace map: nothing tuned

The comparison of slice 17 (63 % against 35 %) was unequal in the practice, the branches and the program. Seeds 1-500, the same gear and pickaxe:

| Character | First map, its own program | First map, the program of `slopeLong` asking for one sword | `slopeLong`, its own program |
|---|---|---|---|
| practice of the first map | **31 %** (its own branches) | 67.4 % | **29.2 %** |
| practice and branches of `slopeLong` | 62.4 % | 81.6 % | 63 % |

With a similar program and one character `slopeLong` is the harder one by 18 to 38 points. The short check says the same: 23 % against 35 %, `Harder than the opener` yes. So I tuned nothing and used no attempt. With each map's own program the two are close (29.2 against 31 %, 9 map runs of 500), so the end of the project will meet a close pair.

## Files and commit

Commit `af777f19636ecb1b3a0777d08f335bc2e0413c49`, not pushed.

| File | + | − |
|---|---|---|
| tests/sim/reference-programs.mjs | 149 | 53 |
| tests/sim/furnace-forge.test.mjs (new) | 123 | 0 |
| .claude/skills/loop2-balance/SKILL.md | 5 | 3 |
| .agents/skills/loop2-balance/SKILL.md (identical) | 5 | 3 |

`src/browser/sim/data/map-rows-furnace.ts` is unchanged.

`slopeForgeArms`: the craftsman takes flint 1, ore 12, rope 1, stick 3, berry 3; wears a club, hide shield, hide carrier, leather tunic, fiber cap and leggings; keeps the furnace burning, makes the sword at once and the breastplate when two wolves have left their hides. In my harness, with the practice slice 17 computed, it solved 57 % of the seeds 1-500. I compared about 20 variants on the seeds 1-100 or 1-500; the best on 1-500 were 60.2 % and 59 %, and I kept the simpler one.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/sim/furnace-forge.test.mjs`, first run | 1: „seed 6: feedFurnace” (see Choices) |
| the same with the rule changed to throw every hide away | 1: „seed 3 is solved”, the break this test catches; restored from the index |
| `npm test -- tests/sim/furnace-forge.test.mjs`, final | 0 |
| `npm test -- tests/sim/furnace-long-slope.test.mjs` | 0 |
| `npm test -- tests/sim/furnace-program.test.mjs` | 0 |
| every test file that reads the reference programs, `node --test --test-concurrency=2` | 0 (824 pass, 5 min 24 s) |
| the short check | 0, result `no` for `slopeForge` |
| `python -B .the-way/elements/common/foundation_check.py` | 0 |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| `node tests/quality/eslint-size-rules.mjs` | nothing over a threshold |
| `python -B -m unittest discover -s tests/quality -p test_quality_invariants.py` | 8 tests OK |
| Prettier and ESLint on the two test files | clean |

Not run: the full `npm test` (CI runs it).

**Longer than 15 minutes:** the short check, 28 min 57 s on 2 threads. It takes `--jobs`, so it can use more threads; with the results now saved, the same measurement read back in 6 seconds.

**Own-work check.** The requirement most at risk was that the character built from the maps before can solve the new map. The short check is that check, and it failed: Question 1.

## Walk

The change alters no behaviour a user sees: a reference program, a test and a skill file only.

## Problems

- **I broke the rule of one heavy run at a time.** I started the short check while a comparison sweep I had sent to the background still ran, and then a second copy of that sweep. All three went through heavy.py. I noticed about a minute later and ended the two sweeps by their process numbers. The short check went on alone; its result does not depend on load, its time may slightly. The one row the ended sweep lacked I ran again afterwards.
- Some light checks (lint, size rules, one test file) ran beside the short check, outside the queue.

## Choices

- **The groups shared by the programs of the furnace** (`FURNACE_CAMP`, `forging`, `dropping`) are taken out and used by the first map's program too, against a copy. All 62 older programs are the same to the character (compared as JSON before and after).
- **The assertion that the furnace is fed** left my new test before its commit: seed 6 solves the map on one lighting, and nothing asks for feeding.
- **The sword is not used in fights**, against striking with it once the club breaks (59 % against 57 %): simpler, and no blow wears the sword.
- **Seeds of the test:** 3, 6, 9, picked among 1-12, of which it solves 7. The test shows that the program works, not the share.

## Reaches beyond the dispatch

- `balance/` (stock, extraction-stock, progression, character, craftwork, cli) and D-956, D-982: to find why the `no` came.
- D-997 and D-1021: what the map asks for and how the breastplate warms.

## Other places that state what changed

Searched for „62 programs”, „62 reference programs”, „sixty-two”, `slopeLongIronSwords` and `slopeFurnaceSword`: the count and the list of programs stood only in the two copies of the balance skill, now 63 and naming the new program.

Repeated code, named and not merged, since the other files are outside my *Change*: `ready()` and `prepared()` of `tests/sim/furnace-forge.test.mjs` repeat those of `tests/sim/furnace-long-slope.test.mjs`, and `ready()` much of `tests/sim/furnace-program.test.mjs`. They differ in the practice, the gear and „Ostrzenie”. With three copies a shared helper is worth sending someone back for. `slopeFlintCamp`-style programs keep a group „Miejsce w plecaku” of their own in `orderCamp`, which takes its items by a parameter.

## Working copies

`.runs/executor-19/`, scripts and results only, removed. What the report needs is in `executor-19-probes/` beside it; the scripts import by relative paths of `.runs/executor-19/`, so to run them again put them back there. No command of mine is queued or running. The short check wrote its results into the shared `.runs/pomiary/saved/` of the main checkout, as the balance skill gives.

## Unread material

- `guidelines/testing.md`: read from the levels to the start of the trust boundaries, with long lines cut; the table of trust boundaries, AI in tests, mutation testing, the gate and the recipes not read.
- `.claude/skills/loop2-balance/SKILL.md`: not read whole; left out the comparison of a wall and the rebuild of the simulation.

## Searches not found or unclear

- The balance skill says a `no` is corrected by the numbers of the map, and does not say what holds where the instrument cannot bring the map's supplies out.

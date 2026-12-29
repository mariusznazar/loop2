# Slice 17 — „Zbocze — długi stok” is tuned with its reference program

**Status:** done with concerns (one: the map may measure easier than its opener, see Concerns).

## Files and commit

Commit `25902c180df2a826e2438adf0bf3f8dd88b3bfb3`, `test: :white_check_mark: add the reference programs of Zbocze — długi stok`; not pushed.

| File | + | − |
|---|---|---|
| tests/sim/reference-programs.mjs | 144 | 0 |
| tests/sim/furnace-long-slope.test.mjs (new) | 119 | 0 |
| .claude/skills/loop2-balance/SKILL.md | 6 | 3 |
| .agents/skills/loop2-balance/SKILL.md (identical copy) | 6 | 3 |

`src/browser/sim/data/map-rows-furnace.ts` is unchanged: the numbers of the map met the conditions as they stand, so nothing of the game's data changed.

## What was made

`slopeLongSwords` (pickaxe) and `slopeLongIronSwords` (iron pickaxe) are one program with the tool swapped. The craftsman takes flint 1, rope 2, club 1, stone 5, stick 6, berry 5 (20 places); camps by the ore, eats by the fire, sharpens, and makes the two swords one after the other. Branches named: longStep, keenEye, fullHand, warmMeal, strongerStrike, slowFlint, dryTinder. Gear: the pickaxe, hideCarrier, leatherTunic, fiberCap, fiberLeggings.

## Measurement

Instrument: `node balance/cli.mjs sweep` on the unchanged map, one process at a time through heavy.py. Seeds 1-500, and 1-200 for the branches of the last table. Practice of the character: the sum of the medians over the craftsman's maps before this one, 100 seeds each, computed by me: exploration 40, smallItemGathering 691, campfireCrafting 11, eating 282, oneHandedCombat 111, toolCrafting 49, fireStriking 131, clothingCrafting 10, weaponCrafting 11, extraction 23, furnaceWork 7.

(a) Solved share, no branch of „Wydobycie” (seeds 1-500):

| | pickaxe | iron pickaxe |
|---|---|---|
| sharpens | **63 %** (315/500) | **63 %** (315/500) |
| the same without sharpening | 0 % | 0 % |
| makes new pickaxes, 4 more ropes, 2 stones, 4 berries | 44.8 % | 51.8 % |
| makes new pickaxes, 4 more ropes, 6 berries | 46.4 % | 54 % |

(a) With „Rozłupanie” on both sides (seeds 1-500):

| | pickaxe | iron pickaxe |
|---|---|---|
| sharpens | **67.6 %** | **67.6 %** |
| without sharpening | 0 % | 0 % |
| new pickaxes, 2 stones / 6 berries / 3 ropes and 7 berries | 49.4 / 50.4 / 32.6 % | 53.2 / 54.6 / 39 % |

(a) Against the same without sharpening, which solved 0/200 in every cell (seeds 1-200):

| Branch in full | pickaxe | iron pickaxe |
|---|---|---|
| sureBlow 3 | 69 % | 69 % |
| quickBlow 2 | 72.5 % | 72.5 % |
| lightHand 2 | 67 % | 67 % |
| richVein 1 | 73 % | 73 % |
| richVein 1 + sturdyTools 3 | 73 % | 73 % |
| tempering 2 | not applicable | 67 % |

`splitting` 1, the fifth branch, is the table above it. All conditions of (a) hold, so the durability of the iron pickaxe need not be lowered.

(b) `slopeFurnaceSword` with only the number of swords changed to 2: **0/500** with each pickaxe. A more generous form, with the second rope too, also 0/500 with each. The bound is half of 63 %, so (b) holds.

How to read these:

- The two pickaxes give the same share when sharpened because the pickaxe never breaks in that program; the extra uses are then never spent. So the iron pickaxe gives this program nothing on this map.
- The „new pickaxes” rival is my own program, tuned over about a dozen variants of ropes, stones and berries; the best found is shown. In that rival the pickaxes made are ordinary ones also when he enters with the iron one. A better rival cannot be excluded; the smallest gap is 9 points (iron, 63 against 54 %).
- Settings of the sharpening program were chosen on seeds 1-100, which lie inside 1-500, so 63 % is slightly favoured by the choice (71 % on 1-100).
- sturdyTools and tempering were given by an overlay of the tool's base uses (45, 65 and 60), since `--gear` puts on a piece with the base number.
- The other ranks of extraction were given beyond what the practice of 23 buys, as the condition asks for each branch in full.

Kept beside this report in `executor-17-probes/`: the result files (`result-*.txt`, each with a full command), the exploratory runs (`a.txt`, `b.txt`, `c.txt`), every measured program in `programs/`, and the scripts. The scripts import by relative paths of `.runs/executor-17/`; to run them again put them back there.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/sim/furnace-long-slope.test.mjs` | 0 (2 pass) |
| `npm test -- tests/sim/furnace-program.test.mjs` | 0 |
| `npm test -- tests/sim/rule-faults-reference.test.mjs` | 0 (64 pass) |
| `npm test -- tests/sim/program-world-reference.test.mjs` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| the other 21 test files that read `REFERENCE_PROGRAMS`, `node --test --test-concurrency=2`, two runs | 0 (206 and 175 pass) |
| `node tests/quality/eslint-size-rules.mjs` | nothing over a threshold |
| `python -B -m unittest discover -s tests/quality -p test_quality_invariants.py` | 8 tests OK |
| Prettier and ESLint on the two test files | clean |

- The first call of the four `npm test` checks ended with exit 2: I passed `--test-concurrency=2`, which `scripts/test.py` does not take. Run without it they passed.
- The new test failing: with the rule `sharpen` taken out of the program both tests fail with „seed 5 is solved”. That break is the one the test catches. The rule was restored from the index and the diff checked empty.
- Seeds of the test: 5, 9, 14, picked among 1-14 as ones both programs solve; it solves 7 of those 14. The test shows that the programs work, not the share.
- Not run: the full `npm test` (CI runs it) and the short check of the map (see Concerns).
- No command ran over 15 minutes. The three sweep batches took 39 minutes together, each under 15.

## Walk

The change alters no behaviour a user sees: reference programs, a test and a skill file only.

## Concerns

- **The map may measure easier than its opener.** In my harness `slopeFurnaceSword` solves its own map in 35 % of runs (seeds 1-100, an earlier run in the same harness), and `slopeLongSwords` solves this one in 63 %. D-448 expects a map harder than its opener. The two are different programs with different branches, so the comparison is of programs as much as of maps. I changed no number for it, as the conditions of the slice do not ask it. The short check, `npm run --silent balance -- progression --maps slopeLong --tuning-seeds 1-100`, was not run: I expect it could pass 30 minutes in 2 processes (an estimate), so it is yours to start.

## Reaches beyond the dispatch

- D-997, for the map's intent, and the medians of the craftsman's earlier maps, for the practice.

## Choices

- One generator with the tool as parameter, against two written programs: a second copy would drift.
- Ore taken six at a time, against twelve: twelve solved 1 % (seeds 1-100).
- `ready()` of the new test repeats much of the one in `tests/sim/furnace-program.test.mjs`. A shared helper would need a change of that file, which is outside my *Change*; I name it and did not merge it.

## Other places that state what changed

Searched the repository (`git grep`) for „60 programs”, „60 reference programs”, „sixty” and `slopeFurnaceSword`: the count and the list of programs stood only in the two copies of the balance skill, now 62 and naming the new programs. No other place found.

## Working copies

`.runs/executor-17/` in this worktree, scripts and results only; removed before the return. No command left queued or running.

## Unread material

- `guidelines/coding-content-data.md`: not read, as no game data changed.
- The passage of `balance-tools` in `foundations/part_map.md`: only its first paragraph read.

## Searches not found or unclear

- The handoff asks for `--test-concurrency=2`, which `npm test -- <file>` refuses.

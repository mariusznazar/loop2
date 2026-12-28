# Report: executor of slice 28

**Status:** done with concerns

Concerns, both for slice 30:

1. The program names more gear than the task's sentence about it: `leatherTunic`, `fiberCap` and `fiberLeggings` beside the pickaxe and `hideCarrier`. Whether the instrument gathers all of it from the stocks of the earlier maps is not measured here.
2. The shares below come from a throwaway script, not from `progression`: the craftsman had only „Ostrzenie” (toolmaking practice 35, no other practice), the chest held exactly the take list and the gear, and no stock was gathered. They compare variants; they are not the share the short check will show.

## Files and commits

Commits `e088162a` and `a11b7f09` (base `0848d41d`), 282 lines added, 6 removed:

| File | + | - |
|---|---|---|
| `tests/sim/reference-programs.mjs` | 142 | 6 |
| `tests/sim/furnace-program.test.mjs` (new) | 105 | 0 |
| `tests/balance/overlay.test.mjs` | 39 | 0 |
| `balance/overlay.mjs` | 2 | 0 |

`balance/program-needs.mjs` stands in *Change* and needed none: it reads `REFERENCE_PROGRAM_NEEDS` as it is.

## The program

`slopeFurnaceSword`, map `slopeFurnace`, archetype `craftsman`. Take list: flint 1, stone 4, rope 1, stick 8, berry 12. Needs: branches `keenEye`, `quickMeal`, `quickFlint`; gear `pickaxe`, `hideCarrier`, `leatherTunic`, `fiberCap`, `fiberLeggings`. It keeps the furnace burning, extracts the ore before it gathers stock, sharpens, and makes the sword. It brings nothing out, since the goal asks for nothing.

## Checks run

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/balance/overlay.test.mjs`, test written, `FURNACE` not yet a table | 1 | the new test fails with „overlay: FURNACE is no table the instrument changes” |
| `npm test -- tests/sim/furnace-program.test.mjs`, with `slopeFurnaceSword` set to `program({ groups: [] })` for one run, then restored | 1 | „seed 1 is solved” fails |
| `npm test -- tests/sim/furnace-program.test.mjs`, first run on seeds 1, 5, 7, 8, 9 | 1 | „seed 8: walkToFurnace”: that map run never has to walk to the furnace, so seed 8 was replaced; seeds are now 1, 5, 7, 9, 10 |
| `npm test -- tests/sim/furnace-program.test.mjs` | 0 | 1 passes |
| `npm test -- tests/sim/rule-faults-reference.test.mjs` | 0 | 62 pass |
| `npm test -- tests/sim/program-world-reference.test.mjs` | 0 | 3 pass |
| `npm test -- tests/balance/overlay.test.mjs` | 0 | 7 pass |
| all of `tests/balance`, `node --test` in 2 processes through `heavy.py` | 0 | 372 pass, 212 s |
| `eslint` on the four files, `prettier --check tests/sim balance tests/balance` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B -m unittest tests.quality.test_function_and_file_size` | 0 | 2 pass |

After commit `a11b7f09`, which shares the fight rules, run again: `prettier --check` and `eslint` on `reference-programs.mjs` (exit 0); `furnace-program` 1 pass, `rule-faults-reference` 62 pass, `program-world-reference` 3 pass, `tests/balance/craftwork.test.mjs` 29 pass.

`npm test -- tests/sim/ore-maps.test.mjs`: exit 1, 2 pass, 1 fails („Zbocze — żleb and its rung stand right after the last order map and before Las — matecznik”, since `slopeFurnace` now stands between them). It fails the same way on the base `0848d41d`, so it is not this slice's; slice 27's report lists the file as announced.

**Not run:** the full gate (forbidden by the handoff); the rest of `tests/sim` and `tests/view`; the short check of the map and the comparisons of D-959, which are slice 30.

No check ran longer than 15 minutes.

## Check of my own work

The likeliest requirement to be unmet: „it lights the furnace only when the ore is there or keeps it burning, whichever solves more”. Seeds 1–500, the conditions of concern 2:

| Variant | Solved |
|---|---|
| the program as committed, keeps the furnace burning | 249 |
| the same without its group „Piec”: lights it when cold or when the ore is there | 82 |
| an earlier tuning state that warms by a campfire and leaves the furnace to the sword (keep-burning state it was compared with: 251) | 79 |

Keeping it burning wins. The second requirement, that the run does what the goal lists, is in the test: each named seed is solved with one sword in the backpack and with minutes of `walkToFurnace`, `lightFurnace`, `feedFurnace`, `chip` and `sharpen`. The map keeps ore and swords out, so the sword was made on the map from extracted ore.

## The walk

The slice alters no behaviour a user sees in the running product: it adds a program of the tests and a table of the balance instrument.

## Reaches beyond the dispatch

Read for the program: `src/browser/sim/data/furnace.ts`, `map-rows-furnace.ts`, `branches-of-furnace.ts`, `campfire.ts`, rows of `items.ts` and `gear.ts`, `balance/engine.mjs`, `balance/character.mjs`, `balance/craftwork.mjs`, `tests/sim/furnace-map.test.mjs`, `tests/sim/first-map-balance.test.mjs`.

## Working copies

`.runs/executor-28/` (scripts of the parameter search, their outputs, a backup of `reference-programs.mjs`, the test log): removed. The worktree `.runs/executor-28/base` of commit `0848d41d`, for the run of `ore-maps` on the base: removed with `git worktree remove --force`, then `git worktree prune`.

## Other places that state what changed

Searched for `CAMPFIRE`, „MAPS, BALANCE”, `OVERLAY_TABLES` and `slopeGullyNineOre` (lists of reference programs).

- Named only, outside *Change*: `.claude/skills/loop2-balance/SKILL.md:123` and `.agents/skills/loop2-balance/SKILL.md:123` list the tables an overlay changes without `FURNACE`.
- The lists of reference programs stand in `tests/sim/reference-programs.mjs` alone; changed there.

Code taken over: the fight of a craftsman who holds a tool stood in `oreCamp`; merged into `TOOL_FIGHT`, which `oreCamp` and `slopeFurnaceSword` both use (`tests/sim/reference-programs.mjs`, commit `a11b7f09`). The groups of eating and of dropping wolf loot are similar to those of `orderCamp` and differ in their thresholds and food, so they stay apart.

**Unread material:** `tests/sim/reference-programs.mjs` was read by ranges and search, not whole; `.claude/skills/loop2-balance/SKILL.md` lines 255–430 were read as printed by one command, whose range was 250–435.

**Searches not found or unclear:** none

## Choices

- Seeds are sends at named real times, as `tests/sim/first-map-balance.test.mjs` does. Rejected: `runOnce` of the instrument, since a test of the simulation does not import the instrument.
- No dried berries from home: no earlier map's program brings them out, so a stock would likely lack them (judged from reading `balance/craftwork.mjs`, not measured). The program takes 12 berries instead.
- `hideShield` left out: it added 9 of 500 in an ablation and costs one more thing in the stock.
- No branch of „Praca przy piecu” is named: the craftsman has no practice of that skill before this map.
- Cost if a choice is wrong: slice 30 tunes the program.

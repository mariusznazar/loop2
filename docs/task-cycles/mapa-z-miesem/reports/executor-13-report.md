# Report — executor of Slice 13

**Status:** done

## Files and commit

Commit `22d58befa` (base 444224142).

| File | Added | Removed |
|---|---|---|
| `tests/sim/reference-programs.mjs` | 168 | 23 |
| `tests/balance/craftwork.test.mjs` | 23 | 10 |
| `tests/balance/dishes.test.mjs` | 3 | 2 |

- `forestPackCook` (for `forestPack`) and `forestUprootedMeat` (for `forestUprooted`), each with its map, the archetype `cook` and its needs.
- `forestDeepSoup` and `forestPackCook` share the new function `soupCamp`; the rules and the trip plan of `forestDeepSoup` are the same as before.
- `craftwork.test.mjs`: the cook is measured on `forestDeep`, `forestPack`, `forestCrossroads`, `forestUprooted`; the mage and craftsman case leaves out both maps of the cook; the practice case names `forestDeep` and `forestPack`.
- `dishes.test.mjs`: four dishes, the stew among them.

## Shares of the programs

Played with `sweep` on a **full stock assumed** (everything the program takes and wears) and the practice below, not with what the maps before really give; that is the measurement on GitHub.

| Program | Map | Seeds | Solved | Median minutes of the solving runs | Deaths |
|---|---|---|---|---|---|
| `forestUprootedMeat` | `forestUprooted` | 1-50 / 51-100 | 32 + 25 = 57 of 100 | 659 / 624 | cold 22, combat 20, hunger 1 |
| the same without its rule „Opraw” | `forestUprooted` | 1-500 in four parts | 0 of 500 | – | cold 236, combat 125, hunger 139 |
| `forestPackCook` | `forestPack` | 1-50 / 51-100 | 49 + 46 = 95 of 100 | 942 / 932 | cold 3, combat 2 |

A prediction of the comparison with the opener (D-448), by a script of mine on the functions of `balance/`: with the character built for `forestPack` (no craftsman's gear, little practice) `forestUprootedMeat` solves 4 of 100, against 95 of 100 on `forestPack` itself, so the map should come out harder.

Practice used: for `forestUprootedMeat` exploration 7, smallItemGathering 146, campfireCrafting 36, eating 43, oneHandedCombat 30, kicking 31, dodging 41, cooking 19, dressing 1 — about the sum of the medians of solving runs on `forestDeep`, `forestPack` and `forestCrossroads`; for `forestPackCook` the medians of `forestDeep` alone.

## Left to the orchestrator

`gh workflow run measure-progression.yml --ref task/mapa-z-miesem -f flags="--maps forestUprooted --tuning-seeds 1-100"` (after a push). It must show `Can be solved` = yes for „Las — wykrot”, and the rules line that it is harder than „Las — wataha”. It also shows what I could not: whether the maps before supply the whole kit.

## Checks

I read the free memory twice, before the first build and before the sweeps: about 17 GB each time. `heavy.py` itself waits for 5 GB before each run through it. Tests and sweeps ran through `heavy.py`.

Written first: `node --test tests/balance/craftwork.test.mjs` on the base: exit 1, 2 of 40 fail (the cook measured on Las — rozstaje and the map that opens it; the cook takes the practice of Las — głębiej). After the edit of the cases all pass already without the programs, because the instrument measures by the map's data.

| Command | Exit | Pass |
|---|---|---|
| `npm test -- tests/balance/craftwork.test.mjs` | 0 | 40 |
| `npm test -- tests/balance/agreement.test.mjs` | 0 | 22 |
| `npm test -- tests/balance/dishes.test.mjs` | 0 | 11 |
| `npm test -- tests/balance/progression-feed.test.mjs` | 0 | 26 |
| `npm test -- tests/sim/program-world-reference.test.mjs` | 0 | 3 |
| `npm test -- tests/sim/rule-faults-reference.test.mjs` | 0 | 78 |

Beside the plan, files that read the tables of the programs, each `npm test -- <file>`, exit 0: in `tests/balance/` measured-archetype, progression-archetype, progression-character, progression, quick-progression, pieces, extraction-stock, cli, check-map, ore-mark; in `tests/sim/` unusable-rules, shared-condition, fed-program-kept.

- ESLint on `reference-programs.mjs` and `tests/balance/*.mjs`: exit 0. Prettier `--check` on the three files: clean. `foundation_check.py`: 0 errors.
- One comment of `reference-programs.mjs` was reworded after the tests; only Prettier ran after that.
- Sweeps: `node balance/cli.mjs sweep ...` after one build, instead of `npm run --silent balance -- sweep`, which builds anew each time and would rebuild `dist` under the parts that run side by side.
- Not run: the measurement (above); the full set, `tests/view` and `tests/quality` (the rules of this computer). Other tests that read the program tables were not run: in `tests/balance/` campaign, fingerprint, threads; in `tests/sim/` catch-up, furnace-*, iron-pickaxe-ore, judging, weapon-wear-runs; in `tests/view/` judging-cache-gear, maps-record.
- No check ran longer than 15 minutes.

## Own-work check

Requirement most likely missed: room for the carcass, since a wolf leaves none where five places lack. In the 57 solving runs of seeds 1-100: 477 wolves attacked, 412 dressings and 17 carcasses still held, so about nine wolves in ten left a carcass that was used. Exit 0.

## Walk

The slice alters no behaviour a user sees: it changes only tests and the reference programs they and the balance instrument play.

## Other places that state what changed

Searched every tracked file outside `.the-way` for the number of programs, „two programs”, „cook measures”, „three dishes”, `forestDeepSoup` and `forestCrossroadsSoups`. Named only, all for Slice 14, in `.claude/skills/loop2-balance/SKILL.md` and its twin in `.agents/`:

- lines 167 and 983: 74 programs, now 76;
- line 244: the cook measures one map alone; now two, and beside the mage Las — głębiej and Las — wataha; lines 246-248 give his share on Las — rozstaje, which may move;
- line 306: the cook has two programs, now four;
- line 892: the programs written for an archetype other than the map's („today two”), now three with `forestPackCook`.

Also named only, outside my *Change*: `tests/sim/saved-game.test.mjs:114` and `tests/sim/saved-game-dish.test.mjs:53` say „the three dishes” in comments.

Repeats: the camp of `forestDeepSoup` would have stood twice and is now `soupCamp`.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md` and the opening of `walkthrough.md`: the method sends there.
- `balance/cli.mjs`, `balance/overlay.mjs`, `balance/character.mjs`, `balance/engine.mjs`: the flags of a sweep and how the character is built.
- Data files of the game under `src/browser/sim/data/`: the numbers of maps, items and skills the program rests on.

## Working copies

Scripts, sweep results and logs stood in `.runs/executor-13/`; the directory is removed. No worktree, no clone. To repeat the sweep of `forestUprootedMeat`:

`node balance/cli.mjs sweep --map forestUprooted --program forestUprootedMeat --seeds 1-50 --chest stick=18,lantern=1 --practice exploration=7,smallItemGathering=146,campfireCrafting=36,eating=43,oneHandedCombat=30,kicking=31,dodging=41,cooking=19,dressing=1 --ranks keenEye=2,quickMeal=2,strongerStrike=1 --gear mainHand=fangKnife,secondHand=hideShield,head=fiberCap,torso=leatherTunic,legs=fiberLeggings,back=hideCarrier`

Without „Opraw”: the same with a program file from which every rule with the action `dress` is taken out. `forestPackCook`: `--map forestPack --chest stick=10,berry=4,lantern=1 --practice exploration=2,smallItemGathering=26,campfireCrafting=7,eating=8,oneHandedCombat=18,kicking=24,dodging=26,cooking=1 --ranks strongerStrike=1,counter=1` with `--overlay` of a file `{"MAPS":{"forestPack":{"measuredBy":"cook"}}}`.

## Choices

- Name `forestUprootedMeat`. Rejected: `forestUprootedStew`; no mushroom grows there, so no stew is cooked. Cost if wrong: a rename.
- The hide and the fang go out after every dressing, not only when the place for a carcass lacks. Rejected: a rule that waits for the lack; I know no condition of free places, and the rest of the stock is sized by counts. Cost: the map gives no hides through this program.
- The cook eats one dried piece at a time himself and the lynxes get raw meat. Variants without dried meat solved 4-9 of 100, the first ones with it 16-26.
- The gear of `forestUprootedMeat` is the fang knife, the hide shield, the hide carrier, the tunic, the cap and the leggings. Measured on 200 seeds: without the carrier 32 solved in place of 121, without the tunic 58. Rejected: a club, as good, but it needs stone, which the cook's maps before may not give. Cost if the stock lacks a piece: the measured share falls.
- `forestPackCook` brings out hides and fangs, so that „Las — wataha” supplies that kit. The branches of both are those that raised the share on 200-300 seeds; others (`heavierKick`, `quickDressing`, `strongBack` and more) changed it by nothing or a run or two.
- I added no test that plays the program without „Opraw”; the 500 seeds stand here instead. Cost: a later change of numbers that lets it solve without „Opraw” is caught by no test.
- The sweep of `forestPackCook` needs the overlay above, because `sweep` builds the character of the map's data, on „Las — wataha” the mage.

## Unread material

`.the-way/task-cycle/change/walkthrough.md`: the first 60 lines only, as the slice has no walk. My context was compacted in the middle of the work, and I kept no record of which passages of *Read* I had read whole, so I cannot state that none is missing.

## Searches not found or unclear

none

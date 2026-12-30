# Report — executor of slice 25

**Status:** done with one check unfinished. The quick `progression` of the present maps was stopped at
its 30-minute limit. It was compared on the first 28 of the 42 present maps, and 14 maps stay unchecked by it.

Commits on `task/pierwsza-mapa-kucharza`, base 9b996afb4:

- 652ed5b3e `test: add two reference programs of the cook`
- 0c2e4a280 `docs: name Las — rozstaje and the cook in the balance skill`

| File | + | - |
|---|---|---|
| `tests/sim/reference-programs.mjs` | 144 | 3 |
| `tests/balance/dishes-unmeasured.test.mjs` | 30 | 14 |
| `tests/balance/extraction-stock.test.mjs` | 6 | 1 |
| `tests/sim/unusable-rules.test.mjs` (outside *Change*) | 1 | 0 |
| `.claude/skills/loop2-balance/SKILL.md` | 25 | 10 |
| `.agents/skills/loop2-balance/SKILL.md` (outside *Change*) | 25 | 10 |

Of the *Change* list these needed no edit: `rule-faults-reference.test.mjs` (it goes over every program
and passes with the two new ones), `program-needs.mjs`, `map-rows-cook.ts`, `fed-map.test.mjs`,
`map-run-tiles.test.mjs`. No number of the map or the game changed, so no foundation entry needs a correction.

## Results

**The programs.**

- `forestDeepSoup` (forestDeep), new character, one lantern, 10 sticks, 4 berries, seeds 1-100: solves
  91 %, median 643 min; deaths: cold 6, combat 3. The map is solved with both wolf attacks.
- `forestCrossroadsSoups` (forestCrossroads), two lanterns, 10 sticks, seeds 1-100: 79 % with a new
  character without clothing (median 2159 min; cold 4, hunger 1, at the cap 16); 86 % with the cap and
  leggings of fiber and `quickCooking` 1.

**The short check** (tables: `executor-25-short-check.md` beside this report), 5 min 24 s:

| Map | Best share (seeds 1-100) | Can be solved | Opener | Opener's best share | Best share with the opener's character | Harder than the opener |
|---|---|---|---|---|---|---|
| Las — rozstaje | 86 % | yes | Las — głębiej | 91 % | 29 % | yes |

The rules line: 1 map checked, none failed. On the seeds 1-500 (from the comparison below): 85 %, with the
opener's character 38.4 % against 92.6 %, harder: yes. No try with other map numbers was needed.

**The present maps, `sweep`.** Each of the 63 programs of the merged main (438d77006), seeds 1-500, before
and after. The files are **not** identical as written: all 63 differ. The only difference is the added line
`"mushroomsWithBerries": 0,` in the lists of what is brought out and carried, because this branch adds that
item to the game. With that line removed, all 63 files are byte for byte the same (`sed` + `cmp`). So no
map run changed. The two enchanting programs play in `sweep` without their enchantment, as the skill says.

**The present maps, quick `progression`.** The run of all maps on both sides at once, 5 threads each, was
stopped after 30 minutes. A narrower run then took its saved results and compared the maps `forestEdge` to
`forestWolfTrail2`, seeds 1-500, in 4 min 44 s: 28 of 28 maps the same in best program, share, stock,
practice, comparison with the opener and table row. These include the eight maps after Las — rozstaje that
would show its stock leaking to the craftsman. **Not compared:** `slopeGully`, `slopeGully2`,
`slopeFurnace`, `slopeLong`, `slopeForge`, `forestLair`, `forestRavine`, `deadZone`, `deadZone2`,
`deadZone3`, `forestRavine2`, `forestRavine3`, `forestPack2`, `forestPack3`.
To close it, the leading session can order the quick measurement on GitHub, once for main and once for the
branch, with an empty `flags`. It runs already on several threads.

## Checks

| Check | Exit | Result |
|---|---|---|
| `npm run build` | 0 | |
| `node --test --test-concurrency=2` with the six files of *Checks* | 0 | 121 pass |
| the same on `check-map`, `cli`, `craftwork`, `fingerprint`, `measured-archetype`, `progression` (balance), `unusable-rules` (sim) | 1 | 164 pass, 1 fail, in `unusable-rules`; corrected, that file alone then 12 pass, exit 0 |
| `foundation_check.py`; `check_instructions.py` | 0; 0 | 0 errors each |
| `python -m unittest tests/agent_workflow/test_loop2_balance_skill.py` | 0 | the two copies of the skill are equal |
| Prettier, ESLint on the changed tests | 0; 0 | |
| `sweep` of both cook programs, 1-100 | 0 | above |
| short check of `forestCrossroads` | 0 | above |
| `sweep` of 63 programs, both sides, 1-500 | 0 | about 10 min; above |
| quick `progression` of all maps, both sides | stopped | 30 min; unfinished |

Not run: `npm test` (forbidden here), `tests/quality`. The skill file fails `prettier --check`, and it
does so on the base too.

A wider batch of 54 test files was started by mistake and stopped part way, since the handoff allows a dozen
or so. It is not counted as a result.

## Own-work check

| Requirement | Check | Result |
|---|---|---|
| forestDeep solved by the cook with both attacks | sweep, trace | met |
| the crossroads program: lantern, warmth, soup, feeds, `fedSatietyBelow` | program, trace, sweep | met, with the deviation below |
| short check, map solvable and harder | `progression` | met |
| present maps as before | sweep compared | met but for the new item's zero line |
| stock and practice as before | progression compared | 28 of 42 maps |
| only the cook's programs hold a dish | test seen failing: on the unchanged test with the new programs, and on two trial breaks (a dish on a take list, the program given to the mage) | met |
| skill names map, result, cook, lantern, programs | read | met |

Walkthrough: nothing a player sees changed; only tests and the skill did.

## Choices and deviations

- **The wanderers go hungry first.** The plan says the program feeds them "before 30 satiety". This one
  lets them fall below 30, stores seven soups, feeds both, and from then on feeds before 30 (below 45). A
  program that fed raw berries from the start solved 16 % clothed and 0 % unclothed. The goal needs 240
  minutes in a row and those fed do not leave, so the late start costs only time. This is worth a look by
  the author: the best way found to solve the map is to let the wanderers starve for a while.
- **Two lanterns.** With one the program solved 62 % clothed and 15 % unclothed (60 seeds), dying of cold
  once its 20 uses ran out. The cook is given one; the second is made from the stock. The cost: a player's
  mage has to make it, so a player with one lantern finds the map clearly harder than 86 %.
- **`tests/sim/unusable-rules.test.mjs`, outside *Change*.** It lists the reasons seen over the actions of
  every reference program; with „Ugotuj” among them „robi to kucharz” rightly joins. It was not run on the
  base; the base has no cook program, so the reason could not appear there. Left alone it would fail in CI.
- **`.agents/skills/loop2-balance/SKILL.md`, outside *Change*.** A test asks it to equal the other copy.
- `--saved` stood in the worktree and not in the main checkout, as the dispatch forbids working there.
- The heavy queue ran the measurements with more than two processes in all (6 threads for the short check,
  5 a side for `progression`), with 13 GB or more free at each look.

## Other places that state what changed

- `balance/craftwork.mjs`, comment of `isCraftsmanThing`: says no reference program names the lantern. The
  two cook programs now do. Outside *Change*, not corrected.
- `tests/sim/unusable-rules.test.mjs` defines its own `lanternFire`, which `reference-programs.mjs` now exports.

## Reaches beyond the dispatch

`src/browser/sim/{body,cooking,fed,skills,solving}.ts`, `src/browser/sim/data/{archetypes,item-rows-dishes,balance,campfire,items,conditions,maps,actions}.ts`,
`balance/{craftwork,character,engine,stock,progression,counted-programs,cli}.mjs`, D-136, and more of `reference-programs.mjs`
and of the balance skill than named: to know the numbers of cooking, warmth and stock and the measuring order.

Unread material: none of what the handoff names. Searches not found or unclear: none.

## Working copies

- `.runs/executor-25/` (scripts, sweeps, saved results): removed.
- `.runs/slice-25/main`, a worktree of 438d77006 with its own `npm ci` and build: removed with
  `git worktree remove --force` and `git worktree prune`; the folder `.runs/slice-25/` removed too.

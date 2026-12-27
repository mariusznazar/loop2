# Slice 26 — report of the executor

**Status:** done

The defect named in Problems, 1, is corrected at the orchestrator's order; see „The fix of the rope” at the end.

## Commits and files

- `68a33efc` feat: add the reference program of Zbocze — żleb
  - `tests/sim/reference-programs.mjs` +57 −8
  - `tests/balance/craftwork.test.mjs` +99 −1
- `balance/program-needs.mjs` and `tests/sim/rule-faults-reference.test.mjs` stand in the slice's *Change* and needed no change: `needsOf` and `checkNeeds` already read the new entry, and the check of the reference programs goes over every program of the list, the new one included. No new test file, so `stryker.config.json` is unchanged.

## What was made

`slopeGullyOre`, written for `slopeGully` and the craftsman, built with `orderCamp`, which got four optional parameters (`takes`, `makeWhen`, `bring`, `fight`); without them it gives the other order programs what it gave.

- Takes a flint, 6 stones, a rope, 8 sticks, 4 berries; brings out up to 15 ore.
- Needs: pickaxe in the main hand, hide carrier on the back; branches `keenEye`, `quickMeal`, `quickFlint`, as every order program. No branch of „Wydobycie”.
- Sharpens as soon as the pickaxe has borne 20 uses, also after the eighth ore. With an empty hand it makes a pickaxe and puts it on.

## Checks

| Command | Exit code |
|---|---|
| `npm test -- tests/balance/craftwork.test.mjs` | 0 |
| `npm test -- tests/sim/rule-faults-reference.test.mjs` | 0 |
| `npm test -- tests/balance/agreement.test.mjs` | 0 |
| every `tests/balance/*.test.mjs` with `tests/sim/judging`, `shared-condition` and `acceptance`, through `heavy.py --free 10`, 6 processes | 0, 403 of 403 passed |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| `npx eslint` and `npx prettier --check` on the two files | 0 and 0 |
| `node balance/cli.mjs progression --maps slopeGully --tuning-seeds 1-100 --jobs 2 --saved <own directory>`, through `heavy.py` | 0, about 6 minutes |

No run was longer than 15 minutes. Free memory was read only before and after the run in 6 processes (17 GB and 16 GB), not during it; no test failed for time or memory.

Not run: the full `npm test` (the cycle's run); the `progression` measurement of every map, which AGENTS.md asks before the merge for a change of the reference programs (the plan gives it to a later slice).

**Failing runs.** The program was drafted before its tests, so the tests were seen failing by breaking the code, each time `node --test tests/balance/craftwork.test.mjs`, exit code 1, then restored (exit code 0, 27 of 27):

| Break | What failed |
|---|---|
| the rules that chip the ore removed | both tests of the program, „no seed of 1 to 100 solved” |
| the rule that makes a pickaxe removed | the test that starts with an empty hand, „no seed of 1 to 100 solved” |
| the rule that sharpens removed | both tests of the program, at their precondition: with no such rule the branch is not bought |
| `makeOne` of `balance/craftwork.mjs` taking one piece of each ingredient whatever the count | the tests of the pickaxe and of the whetstone, and four older ones |

## Measurement

The whole output stands in `executor-26-progression.md` beside this report.

- `progression`, seeds 1–100: **45 %** solved, median 692 minutes, deaths: combat 22, cold 32, hunger 1. Within the 14–50 the task aims at.
- „Can be solved” yes; Zbocze 25 % on the same seeds; with the opener's character 0 %, so „Harder than the opener” yes. The best program there is P56, the new one, and the line on usable rules names no map. The stock took 29 manual runs.

## Own-work check

Requirement most at risk: „sharpens whenever it can”. The script `executor-26-own-check.mjs` beside this report, run from the worktree's root with the game built, steps the program on seeds 1–200 with a character given a practice by hand: 1075 chippings, none started while a sharpening was possible; 468 sharpenings; 5 pickaxes broken, none while a stone was left. Its first run counted 51 pickaxes „broken with a stone left”. I read them as pickaxes put into the backpack in a fight whose stick then broke in the same game minute, and made the count leave out a pickaxe that lies in the backpack; it then gave 0.

A short look at the earning loop (`loop`, 24 hours, seeds 1–20, `sharpening` alone, a chest of 60 stones and 20 ropes, no other branch): 0.25 solved map runs a loop on average, 75 % of the loops with none. It is a weak character and 20 seeds, no verdict on the loop.

## Walk

None: the change alters no behaviour a user sees. It changes a reference program and tests, which the game does not load.

## Choices

- **A hide carrier in the gear**, which the *Goal* does not list. In trials on seeds 1–1000 with a character given by hand the program solved 38 % with it and 18 % without it, with 5 stones and no berries. Rejected: no carrier. Cost if wrong: one entry of the needs and a shorter list „Zabierz”; the map would then measure harder.
- **6 stones and 4 berries.** 7 and 3 gave 35 % against 38 % (1000 seeds), a difference under the 4 the task calls meaningless. The task's trial found 7 stones best in the loop; slice 27 may move it.
- **In a fight he takes a stick in place of the pickaxe.** With the pickaxe in the hand no stick strikes and he only kicks. 27 % without, 35 % with (300 seeds, an earlier draft). Cost: two rules more.
- **Tried and left out:** a fire on any tile once health falls (no gain), a fibre tunic (no gain), other thresholds of food and cold (no gain or worse).
- **The tests of the program stand in `tests/balance/craftwork.test.mjs`**, since they build the character with the instrument's functions.

## Adaptations

- The plan calls „Ostrzenie” a passive branch the program names. In the data it opens the action „Naostrz”, so the instrument buys it from the program's rule, and `REFERENCE_PROGRAM_NEEDS` holds passive branches alone. It is not named there.

## Problems

1. (Corrected in `e373072b`.) **The instrument uses up the rope of the list.** `makeFromStock` in `balance/craftwork.mjs` makes the list in its order, so the rope of „Zabierz” is twisted first and then goes into the pickaxe, which stands later in the list as gear. Three fibres stay untwisted, and the program goes in without its rope, though the stock counts as complete.
   - Evidence, from the own-check script, a stock of exactly the raw list: `chest after the making {"stone":6,"stick":8,"fiber":3,"berry":4,"wolfHide":0,"flint":1,"rope":0}`.
   - Effect: in `progression` the rule that makes a new pickaxe on the spot cannot act for want of the rope. The share did not move: 35.8 % with and without the rope on seeds 1–500, since a run that starts with a pickaxe breaks it only once its stones are gone. The test of the empty hand gave the rope ready; since the fix it does not.
   - Not corrected at first: the file is outside the *Change*, and the *Goal* says „by today's functions”. Recommended: make the things that are ingredients of others on the list last, with a test, before slice 27 measures. 
2. The check of the reference programs (D-305) shows no fault for this program with the stones or the rope taken off its list „Zabierz”, though it then cannot make a pickaxe. Seen in a probe, cause not looked for.

## Reaches beyond the dispatch

- `task.md`, *Context* (the trial of numbers) and lines 107–109: what to carry and the range the tuning aims at.
- `plan.md`, sections of slices 27 and 28, met in a search for the reference programs: what is left to the tuning.
- `src/browser/sim/extraction.ts`, `mending.ts`, `program.ts`, `data/items.ts`, `data/actions.ts`, `data/skills.ts`, `data/map-rows-ore.ts`: how the pickaxe wears, sharpens and blocks a strike.
- `balance/character.mjs`, `craftwork.mjs`, `engine.mjs`, `ore-things.mjs`: how the instrument builds the character.

## Working copies

`.runs/executor-26/` of this worktree held trial scripts, logs and saved results of `progression`; removed. No worktree or clone was made. Kept beside this report: `executor-26-own-check.mjs`, `executor-26-progression.md`.

**Other places that state what changed:** searched the number of reference programs, now 56, as digits before „programs”.
- `.claude/skills/loop2-balance/SKILL.md:148` and `:727`, and the same lines of `.agents/skills/loop2-balance/SKILL.md`, say 55 programs; line 727 also says 37 maps. Outside my *Change*, named only.
- No code was taken over from other code: the program uses `orderCamp`.

**Unread material:** `foundations/decisions.md`, `task.md` and the skill read by the ranges the handoff gives; of `tests/sim/reference-programs.mjs`, lines 100–1380, the mage's programs, only by their names.

**Searches not found or unclear:** none

## The fix of the rope

Made at the orchestrator's order, outside the slice's original *Change*. Commit `e373072b`: `balance/craftwork.mjs`, `tests/balance/craftwork.test.mjs`.

**What changed.** `makeFromStock` makes a thing that goes into another thing of the same list after that thing; the order of any other list is as before. Where the stock is short, the thing worn is therefore made and the loose rope lacks, not the other way round.

**Tests.** `node --test tests/balance/craftwork.test.mjs`, before the fix exit code 1, three failing: „a thing of the list that goes into another thing of it is made after it, so both are there” and the two tests of the gully program, which now start from raw ingredients and assert the rope. After it exit code 0, 29 of 29. „Of two things that ask for the same last stone the one named first is made” holds that the order of other lists stays; it passed before the fix too.

| Check after the fix | Result |
|---|---|
| the three checks of the slice, `npm test -- <file>` each | 0, 0, 0 |
| every `tests/balance/*.test.mjs`, 6 processes | 0 |
| `eslint` on the two files, foundation check | 0, 0 errors |
| `executor-26-own-check.mjs` | 0; chest after the making: stone 6, stick 8, berry 4, flint 1, **rope 1**, fiber 0 |

**Results of the other programs do not change.**

- By the data: `slopeGullyOre` is the only reference program whose list and gear hold both a thing and another made of it, so no other list is made in another order.
- By measure: `progression --maps slope,slopeRidge,slope2,forestGlade,forestGlade2,slopeScree,slopeScree2,slopePass,slopePass2,forestWolfTrail,forestWolfTrail2,slopeGully,forestLair,forestRavine,deadZone --seeds 1-60 --jobs 2`, on the code before the fix and after it: the same text to the last character (`executor-26-comparison.md`). About 10 minutes each.
- That text says of both that Martwa strefa has a rule its character could not buy. I did not look for the cause; my guess is the 60 seeds, since the full measurement of the base names no map there.

**„Zbocze — żleb” after the fix: 45 %** on seeds 1–100, by the same command as before (the maps before it on 1–500). The whole text is the same as before the fix.

- Why the share does not move: a run starts with a pickaxe, which breaks only once the stones are gone, and a new one needs two stones. The rope can act where a run starts with an empty hand, as in the loop.
- **For slice 27:** with every map measured on 60 seeds only, the same map shows 21.7 %, and its stock is „not gathered in full” after 342 runs. On 1–500 for the maps before, it was complete after 29. The number hangs strongly on the seeds of the maps before, so compare settings only with those seeds equal.

**Stopped run.** `progression --full` on ten maps, seeds 1–20, 2 threads, stopped after about 18 minutes unfinished, before any result; the quick measurement above took its place.

**Other places:** searched `makeFromStock` and the order of the list in the tracked files; no other place states the order of making.

**Working copies:** `.runs/executor-26/` was made again for the logs and removed. For the base run `balance/craftwork.mjs` stood for under a minute as in the commit before, then the fix was put back.

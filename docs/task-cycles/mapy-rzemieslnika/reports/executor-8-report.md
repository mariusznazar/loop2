# Report: executor-8, slice 8

- **Status:** `done`. The one question, about a test, was answered by the orchestrator with yes and carried out (below).
- **Commits:** `2d6124a0` feat: :sparkles: add a reference program of the craftsman for Zbocze; `fa34ec3d` test: :white_check_mark: judge each reference program with a character of its archetype
- **Files changed:** `tests/sim/reference-programs.mjs`, +108 −0; `tests/sim/rule-faults-reference.test.mjs`, +5 −1, **changed outside my *Change***, because the orchestrator sent me back to it

## Question, answered

**Answer of the orchestrator:** yes, from the task, *To do*, item 6, and D-427: a program written for the craftsman is judged as the craftsman's. The patch is applied as `fa34ec3d`; no assertion changed.

**1. May `tests/sim/rule-faults-reference.test.mjs`, outside the slice's *Change*, judge each program with a character of its own archetype?**

- The test: „no reference program has a fault on its map with its own trip plan”, case `slopeFlintCamp`. It fails with `precondition: every rule is judged`, on two rules: „Wytwórz krzesiwo” (`craft flint`) and „Skrzesaj — ognisko” (`flintCampfire`).
- The cause, checked: `judged()` in the test builds a run with a character id and no team, so `runnerArchetype` in `src/browser/sim/understanding.ts` falls back to the mage. The mage's skills do not open the flint. The test was written when every program was the mage's.
- The requirement: the slice's *Goal*, "a craftsman's program written for Zbocze … that lives without „Otul” by a flint and a campfire", and "Every program names its archetype". A program with a flint cannot pass the test as it stands. The slice's *Checks* name the test, and its *Change* does not name the file, so the plan did not foresee this.
- What I tried: a copy of the test in which the runner has the archetype that `REFERENCE_PROGRAM_ARCHETYPES` names. It passes, 50 of 50 tests, `slopeFlintCamp` with no fault among them. No assertion is weaker, and the mage's programs are judged as before.
- **Recommended answer, as accepted:** yes.

## Result

| Step of the *Goal* | Craftsman's share on Zbocze | Clothes he entered with |
|---|---|---|
| First measurement | **22 %** (instrument, seeds 1–500, column „Opener's best share” of Las — polana) | none, and no other gear |
| (1) clothes, (2) programs for the maps before, (3) stop | not needed, 22 is not fewer than 20 | — |

- He has no practice on Zbocze in this measurement. He takes 1 stone, 9 sticks and 5 berries.
- On seeds 1–500, by the same engine with the full stock given: median of a solved run 1053 game minutes, 8 runs at the cap, deaths: cold 244, combat 132, hunger 6.
- The program was tuned mostly on seeds 1001–1200. On two sets no tuning used the final program gives 23.2 % (3001–3500) and 24.8 % (5001–5500); its parameters were compared on 3001–3500 before the last choice, so only 5001–5500 is wholly fresh. The margin over 20 on seeds 1–500 is two points.
- Las — polana with this program, which was not written for it: 0 % of 500, "Can be solved: no". It is the first measurement of an order map and it is not this slice's to change.

## Checks

Exit codes; builds one after another.

| Command | Exit |
|---|---|
| `npm test -- tests/balance/progression.test.mjs` | 0 (38 tests) |
| `npm test -- tests/balance/progression-archetype.test.mjs` | 0 (15 tests); on the base it failed at line 541, as Slice 7 announced |
| `npm test -- tests/sim/rule-faults-reference.test.mjs` | 0 (50 tests) after `fa34ec3d`; **1** before it, see the question. On the base's program file, by a copy of the test run with `node --test`: 0 (49 tests) |
| `python .runs/heavy/heavy.py -- npm run --silent balance -- progression --maps forestGlade --saved .runs/pomiary/saved --out .runs/executor-8/glade.txt` | 0 |
| the same with `--maps forestEdge,forest,forestDeep,forestPack,forestDeep2,forestDeep3,forestDeep4,forestClearcut,forestClearcut2,wasteland,wastelandDen,wastelandDen2,wasteland2,wasteland3,slope,forestGlade` | 0 |
| through the queue, one file at a time: `tests/balance/` `check-map`, `fingerprint`, `measured-archetype`, `cli`, `campaign`, `loop`, `map-watch`, `threads`, `lines`; `tests/sim/` `craftsman-first-maps`, `shared-condition`; `tests/view/maps-record` | 0 each |
| `npm test -- tests/quality/test_function_and_file_size.py` (queue) | 0 |
| `npx prettier --check` and `npx eslint` on each changed file | 0 |

- The mage against the base `progression-c33cc25a.txt`: on Zbocze and the 14 maps before it the row of the best program and the row of the map's conditions are the same text, to the digit (Zbocze 81 %, P37). A quick measurement prints only the best program's row, so the other rows of the base were not compared.
- First runs that failed and passed when repeated: `rule-faults-reference`, `progression-archetype` and the measurement of `forestGlade` first crashed (exit 1 for the two tests; I did not read the exit code of the measurement), because I started a test and the measurement at once and their two builds removed each other's `dist` (`ENOTEMPTY … dist\browser\sim\data`). Repeated one after another, the last two pass.
- Not run: the full gate (`npm test` with no file), as the handoff says; the `progression` measurement of every map that a change of the reference programs needs before the merge, which is the cycle's; the other tests that read the reference programs — `agreement`, `craftwork`, `engine`, `gear`, `overlay`, `pieces`, `progression-character`, `progression-feed`, `quick-progression`, `trace` in `tests/balance/`, `acceptance`, `dead-zone-program`, `first-map-balance`, `judging`, `new-account-first-pass`, `weapon-wear-runs` in `tests/sim/` and `judging-cache-gear` in `tests/view/` — left to the gate, since they were not among the slice's checks.
- No check ran longer than 15 minutes.

## Own-work check

The requirement most likely unmet: that the share holds in the instrument, with the stock the instrument really brings him, and not only in my own runs with a full stock given. Check: the instrument's column (22 %) against my engine run on the same seeds (22 %). They are equal. The instrument also reports every rule of the best program usable by the character, for 16 maps, none failed. The program has no entry in `REFERENCE_PROGRAM_NEEDS`, so it names no clothing and no branch, and it does not use the condition of „Czujność”.

## Walk

The change alters no behaviour a user sees: reference programs are read only by tests and the balance instrument.

## Choices

- **The first fire waits for a tile with sticks and berries**, though he meanwhile gets cold. Rejected: a fire on the first tile with nothing to walk for (9.5 % against 15 % in one comparison of variants on 200 seeds). Cost if wrong: a lower share.
- **Hand-written rules instead of the best list a search found.** The search's own lists had rules with no clear purpose. The longer list with two return thresholds and eating below 60 gave 23.6 % on seeds 1–500 against 22 % of the simpler one; on seeds 3001–3500 the two differ by less than one point (23 % and 23.2 %). I kept the simpler.
- **Sticks up to eight at the fire**, so that he can build the next fire near stones. Rejected: up to five, which left him tied to a tile with no stone (21 % against 26.5 % on 200 seeds).
- **Added notation** `flintFire`, `eatItem`, `all`, `any` in the file's short notation. Rejected: raw objects inside the program.

## Reaches beyond the dispatch

To design the program against the simulation: D-982 (`foundations/decisions.md:15188`); `balance/character.mjs`, `craftwork.mjs`, `engine.mjs`, `progression.mjs`, `counted-programs.mjs`, `program-needs.mjs`, `describe.mjs`; in `src/browser/sim/data/` items, actions, conditions, creatures, campfire, archetypes, resources, gear, the branches, the order maps' rows and the row of Zbocze; parts of `program.ts`, `rule-faults.ts`, `solving.ts`, `attack-cooldown.ts`, `run.ts`, `understanding.ts`, `game.ts` in `src/browser/sim/`. To understand the failing test: `tests/sim/rule-faults-reference.test.mjs`, `tests/sim/understanding-fixture.mjs`, `tests/balance/progression-archetype.test.mjs:500-620`.

## Working copies

`.runs/executor-8/` (trial scripts, logs, measurements, the copies of the test) — removed. The patch kept beside this report until the answer is removed too, since it is committed. The measurements added saved results to the shared `.runs/pomiary/saved`, as the check's command does.

## Other places that state what changed

Searched, line breaks included: the number of reference programs (47) in digits and in words, and phrases that the craftsman has no program. The number is now 48. All found places lie outside my *Change* and I changed none (the one file I changed outside it, `tests/sim/rule-faults-reference.test.mjs`, is no such place):

- `.claude/skills/loop2-balance/SKILL.md:136` and `:641`
- `.agents/skills/loop2-balance/SKILL.md:136` and `:641` (line 641 also says "29 maps", which Slice 7 changed)

`foundations/decisions.md:15172` names the number in a *Rationale*, which stays as history.

Repeat: the helpers `all` and `any`, two lines, stand also in 12 tests: `tests/sim/` `condition-marks`, `condition-tree`, `craftsman-run`, `gone-part-check`, `gone-parts`, `joined-program`, `rule-conditions`, `rule-faults`; `tests/view/` `condition-edits`, `condition-frames`, `condition-lines`, `gone-part-edits`. All outside my *Change*; named, not merged. `all` is a repeat in each of them; I searched by `all` and did not check `any` or a drift in every file.

## Unread material

none

## Searches not found or unclear

- The plan names `rule-faults-reference.test.mjs` among the slice's checks and does not say that the test judges every program with the mage.

# Plan — loop2: balans na końcu projektu 6

- Task: .runs/task-cycles/balans-projektu-6/task.md
- Spec: none
- Base: 3b3b8d345

## Measurements

The order of the task binds: instrument, quick measurement, corrections, separate checks, full
measurement. Every `progression` runs on GitHub, from a run branch `task/balans-projektu-6-run-<n>`,
never from the task branch. M1 to M9 below are names of this plan, not the numbers `<n>`.

| Run | When | Commit | Flags | Ordered by | Who waits |
|---|---|---|---|---|---|
| M1 | once the plan is accepted | the base 3b3b8d345 | `--full --maps slope,slopeHut,forestGlade` | orchestrator | nobody; read with M2 |
| M2 | after slice 2 | the last commit of slice 2 | the same as M1 | orchestrator | nobody among the slices; slice 5 needs the verdict |
| M3 | after slice 2, beside M2 | the last commit of slice 2 with the states commit on top | empty: the quick measurement of every map | orchestrator | the dispatch of slice 3 |
| M4 | in slice 3, the first round | the corrected state with the states commit on top | empty | executor of slice 3 | that executor, since it picks numbers |
| M5 | in slice 3, the second round, only where M4 leaves a map failing | as M4 | empty | executor of slice 3 | that executor |
| M6 | after slice 4, once `main` is merged into the task branch | the merged head, without the states commit | empty | orchestrator | the order of M7 and M8 |
| M7 | after M6 passes | the commit of M6 | four runs, `--full --maps <group>`, side by side | orchestrator | the dispatch of slice 5 |
| M8 | beside M7, only where M6 has a margin under 20 | the commit of M6 | `--maps <each such harder map> --tuning-seeds 501-1000`, all in one run | orchestrator | the dispatch of slice 5 |

- **Proof of the instrument.** The two files of M1 and M2 are equal to the character above their two
  fingerprint lines, compared with `cmp` on copies without these lines. Where they differ, one agent
  takes back the division of the full measurement (code, tests and the sentence of D-980), keeps the
  mark of the cook's archetype, and M7 goes in three groups by the archetype that measures the map:
  mage, craftsman, cook. M3 stands either way, since the division does not reach the quick measurement.
- **The states commit.** One commit on a local branch, left by slice 2, that makes the quick
  measurement print the start of every program it plays to standard error, so that the executors of
  slices 3 and 4 can play the same starts on this computer without `progression`. It changes no
  result and never enters the task branch or `main`.
- **Groups of M7** (each map once; the number is its pairs of a map and a program, 2236 in all):
  1. `forestEdge,forest,forestDeep,forestPack,forestDeep2,forestDeep3,forestDeep4,forestClearcut,forestClearcut2,wasteland,wastelandDen` — 628
  2. `wastelandDen2,wasteland2,wasteland3,slope,slopeRidge,slopeRidge2,slopeRidge3,slope2,slope3` — 520
  3. `forestCrossroads,slopeHut,wastelandWreck,forestGlade,forestGlade2,forestSaplings,slopeScree,slopeScree2,slopePass,slopePass2,forestWolfTrail,forestWolfTrail2,slopeGully,slopeGully2,slopeAlp,slopeFurnace,slopeLong,slopeForge,forestLair,forestRavine,deadZone,deadZone2,deadZone3` — 578
  4. `forestRavine2,forestRavine3,forestPack2,forestPack3,forestUprooted,forestHunt,forestThreeBears,wastelandHush,forestHides,slopeBlizzard` — 510

  Before M7 the orchestrator checks that the four lists together are the keys of `MAPS` of the
  measured commit, each once; a map that `main` brought goes into the group of its neighbour in the data.
  The files go into `.runs/pomiary/full/` of the main checkout as `progression-<commit>-<group>.txt`.
- **Where M6 fails a map** that has no agreed exception, M7 is not ordered: the executor of slice 3 is
  resumed for point 7 of the task, and M6 is made anew. The four older forest maps get no third round;
  one of them that fails there goes back to its numbers of the base with an exception.
- **Merging `main`** before M6, and not only before the request opens, keeps the full measurement on
  the state to be merged. A merge of `main` after M6 repeats the measurement only where it changes how
  a map run plays.

### Stops for the day's advisor

1. „Las — trzy niedźwiedzie” failing in M3, M4, M5 or M6 (point 6). The orchestrator sends the question
   as soon as a result shows it; slices 3 and 4 go on without the answer, M6 waits for it.
2. The backpack over its threshold (point 8), found in slice 4. The rest of slice 4 goes on, M6 waits.

## Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 1. D-980 changed: a full measurement narrowed to maps plays every program to the last seed on those maps alone, and counts the maps before them as the quick one does; no map of it takes or saves a saved result | decision | Settlements to record, row 1 | slice 2 |
| 2. D-1030 changed: a full measurement may go on several machines, each counting its group of maps and giving its own file | decision | Settlements to record, row 2 | slice 2; slice 5 (skill) |
| 3. D-449 changed: where a change of the game's rules took the difficulty of an older map, the end of the project corrects how often that map is attacked, by the smallest change, and not the strength of its animals | decision | Settlements to record, row 3 | slice 3 |
| 4. The skill `loop2-balance`, „What the end of a project may correct”: which full measurement is the previous one | skill | Settlements to record, row 4 | slice 5 |
| 5. D-448 changed: „Las — wataha”, „Las — wataha II” and each map that two rounds did not help stay easier than their openers, with their results | decision | Settlements to record, row 5; task, point 4 | slice 5 |
| 6. D-1023 changed, only where point 8 changes the numbers of „pemikan” or of another dish | decision | task, Decisions in play | slice 4 |

Rows 1-3 are written by the agent of the foundation step before slice 1; rows 4-6 by the slices named
in their last column, since they need measured results.

D-438, D-488, D-982, D-429, D-64 and D-1003 stay as they are. No new decision is expected; one that
proves needed takes a number from D-1630.

## Slices

### Slice 1 — move the candidates of a stock out of the progression file

- **Goal:** `balance/progression.mjs` has room for an addition. It holds 797 lines of code against the
  threshold of 800 (D-425), and slice 2 adds an estimated 15 to 25 to it. What builds the candidates of
  a map's stock — `sourceOf`, `feedOf`, `solvedOf` and `candidatesOf` — stands in a new file
  `balance/stock-candidates.mjs` with an opening comment of its own, and `balance/progression.mjs`
  imports from it only what it uses. Behaviour does not change. Neither file re-exports what the other
  defines, and the new file imports nothing from `balance/progression.mjs`. The four functions are
  exported nowhere today, so no test changes its imports. The new file is listed in the table of files of
  `guidelines/coding-balance-instrument.md`. The part map covers it already (`balance/**`).
- **Change:** `balance/stock-candidates.mjs` · `balance/progression.mjs` ·
  `guidelines/coding-balance-instrument.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` · `foundations/decisions.md:904-921` D-425 ·
  `foundations/decisions.md:16318-16335` D-982 · `foundations/invariants.md:1498-1507`
  function-and-file-size
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/balance/progression-feed.test.mjs` ·
  `npm test -- tests/balance/progression-archetype.test.mjs` ·
  `npm test -- tests/balance/ore-mark.test.mjs` ·
  `npm test -- tests/balance/quick-progression.test.mjs` ·
  `npm test -- tests/quality/test_function_and_file_size.py` ·
  `npx eslint balance` · `npx prettier --check balance` ·
  `python -B .the-way/elements/common/foundation_check.py`.
  Run rules: at least 5 GB of memory free before a test or a build; tests in 2 processes at most;
  `tests/quality`, `npm ci` and larger batches in the background through
  `python .runs/heavy/heavy.py -- <command>`; wait for a result with a loop, not a
  fixed sleep; never the whole test set nor the whole of `tests/sim` or `tests/view`.
- **Depends on:** none

### Slice 2 — the cook's mark in the data and a full measurement in groups

- **Goal:** Three things are true.
  1. `balance/counted-programs.mjs` names no archetype: the constant `COOK` is gone, and `gives` reads a
     mark of the archetype in `src/browser/sim/data/archetypes.ts`. The mark is an optional field of
     `ArchetypeDef`, set on the cook alone, that says: maps measured with this archetype alone give
     nothing to a measurement with another one, and the game reads it nowhere. `measuredBy` alone would
     not do, since the maps of the craftsman are measured with another archetype than the mage and do give
     their stock (D-982). No result changes.
  2. `progression --full --maps <list>` plays every program of the archetype to the last seed on the maps
     of the list alone, whichever archetype measures them there; every map before them, an opener outside
     the list included, is counted as in the quick measurement. No map of it takes or saves a saved
     result, and `--full` with `--saved` stays refused. `--full` without `--maps` works as before. The
     result of `--full --maps <list>` is the same to the character as before the change, save the
     fingerprint lines. The texts of the command's help and the comments that describe the full
     measurement say so. `balance/cli.mjs` holds 779 lines of code against the threshold of 800; the
     addition there is estimated at 12 and stays under it. D-980 and D-1030 are already changed by the
     foundation step (Foundation entries, rows 1-2).
  3. A local branch `task/balans-projektu-6-states` stands one commit above the slice's last commit, the
     states commit. There the quick measurement writes to standard error one JSON line for each program
     it plays on each map: the map, the map the stock was brought out for, the archetype, the program,
     whether it is the comparison with the opener's character, the practice the character holds, and the
     whole start of its map runs as `seedRunsOf` gives it, program left out. Later agents replay these
     starts on this computer with `runSeeds`. Make it in a worktree under the directory for working
     copies your handoff names, check it once on `--maps forest --seeds 1-20`, remove the worktree, keep the
     branch and name its commit in the report. This commit never enters the task branch.

  The report names the flags of the two proof runs the orchestrator orders,
  `--full --maps slope,slopeHut,forestGlade` on the base and on this slice's last commit, and what they have to show:
  two files equal above their fingerprint lines. Do not order them and do not wait for them.
- **Change:** `balance/counted-programs.mjs` · `balance/progression.mjs` · `balance/cli.mjs` ·
  `src/browser/sim/data/archetypes.ts` · `foundations/decisions.md` ·
  `tests/balance/craftwork.test.mjs` · `tests/balance/quick-progression.test.mjs` ·
  `tests/balance/saved-progression.test.mjs`
- **Read:** `.runs/task-cycles/balans-projektu-6/task.md:28-36` To do ·
  `.runs/task-cycles/balans-projektu-6/task.md:65-72` Questions to settle ·
  `.runs/task-cycles/balans-projektu-6/task.md:136-157` Decisions in play, Settlements to record ·
  `foundations/decisions.md:16288-16303` D-980 · `foundations/decisions.md:16305-16316` D-981 ·
  `foundations/decisions.md:16318-16335` D-982 · `foundations/decisions.md:16409-16420` D-1030 ·
  `foundations/decisions.md:16243-16254` D-483 · `foundations/decisions.md:904-921` D-425 ·
  `foundations/invariants.md:1498-1547` function-and-file-size, instrument-game-agreement,
  balance-instrument-file-writes, balance-instrument-repeatability, balance-instrument-threads ·
  `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` ·
  `guidelines/coding-content-data.md` · `guidelines/testing.md` ·
  `.claude/skills/the-way-record-decision/SKILL.md` ·
  `.the-way/elements/decisions/skill/SKILL.md` · `balance/threads.mjs` · `balance/lines.mjs`
- **Model:** same — the full and the quick counting have to meet in one measurement with no difference in
  any result
- **Risk:** none
- **Checks:** Tests written first and seen failing: in `tests/balance/quick-progression.test.mjs`, a full
  measurement narrowed to maps gives the same result as the full one that counts every map whole, and its
  maps before the named ones play only what the quick one plays, on one thread and on several; in
  `tests/balance/saved-progression.test.mjs`, `--full --maps` leaves no saved result and is refused with
  `--saved`; in `tests/balance/craftwork.test.mjs`, an archetype whose mark is set or taken away gives
  nothing or gives, whatever its name.
  `npm test -- tests/balance/quick-progression.test.mjs` ·
  `npm test -- tests/balance/saved-progression.test.mjs` ·
  `npm test -- tests/balance/craftwork.test.mjs` ·
  `npm test -- tests/balance/progression-archetype.test.mjs` ·
  `npm test -- tests/balance/extraction-stock.test.mjs` ·
  `npm test -- tests/balance/threads.test.mjs` · `npm test -- tests/balance/fingerprint.test.mjs` ·
  `npm test -- tests/balance/cli.test.mjs` · `npm test -- tests/sim/archetypes.test.mjs` ·
  `npm test -- tests/quality/test_function_and_file_size.py` ·
  `npx eslint balance src/browser/sim/data tests/balance` · `npx prettier --check balance src/browser/sim/data tests/balance` ·
  `python -B .the-way/elements/common/foundation_check.py` ·
  `rg -n 'COOK|"cook"' balance/counted-programs.mjs` with no match.
  Run rules: at least 5 GB of memory free before a test or a build; tests in 2 processes at most;
  `tests/quality`, `npm ci` and larger batches in the background through
  `python .runs/heavy/heavy.py -- <command>`; wait for a result with a loop, not a
  fixed sleep; a probe that breaks code runs only the test meant to catch it; never the whole test set nor
  the whole of `tests/sim` or `tests/view`.
- **Depends on:** Slice 1 · Foundation entries, rows 1-2

### Slice 3 — the corrections of numbers

- **Goal:** Every map passes its three conditions, or has an exception agreed in the task. The handoff
  gives the result and the standard error of the first quick measurement of every map (M3), whose standard
  error holds the start of every program it played, one JSON line each, and the commit of the states
  branch that prints them. D-449 is already changed by the foundation step (Foundation entries, row 3).
  - **Older forest maps (point 4).** Only `chancePerMinute` and `cooldownMinutes` of `forestClearcut`,
    `forestClearcut2`, `forestWolfTrail` and `forestWolfTrail2` may change. Look for the number on this
    computer: a probe script in your working directory lays the trial numbers on the maps in memory
    (`balance/overlay.mjs`), takes the printed starts of the programs that count on the map with the
    opener's character, and plays them with `runSeeds` of `balance/engine.mjs` on the seeds 1-500. Take the
    first step at which the best of them solves fewer seeds than the opener's best program and the map
    still solves one seed with its own character. `chancePerMinute` rises by 0.001 a step;
    `cooldownMinutes` falls only where that does not suffice. Work in the order `forestClearcut`,
    `forestClearcut2`, `forestWolfTrail`, `forestWolfTrail2`; a rung changes only where it is not harder
    than the map that opens it, and `forestWolfTrail2` takes the attacks of `forestWolfTrail` unless it
    needs its own.
  - **The wreck (point 5).** First the program: try to write a better program for `slopeHut` than
    `slopeHutTwoDishes`, and play each attempt from the printed starts on the seeds 1-500. A better one
    replaces the content of `slopeHutTwoDishes` in place, so that the number of programs and the labels
    stay. Then look at both maps again. Only where the wreck is still not harder do the berries of
    `slopeHut` grow, by the smallest step, `stock` first and then `density`, while the hut stays harder
    than `forestCrossroads`, and while, as D-1350 asks, a program with the soup alone still solves far
    fewer seeds than one with both dishes. The wreck's own numbers stay.
  - **Three bears (point 6).** `forestThreeBears` is not changed. Where it fails, write the question
    for the day's advisor with both figures into the report and go on.
  - **Another map that fails (point 7).** Correct it only where this project or a change outside a
    project added or changed it after `03cca193`, by the smallest change. Otherwise, or where that does not
    suffice, return a question.
  - **Rounds.** A round is one quick measurement of every map on GitHub with all corrections so far.
    There are at most two for the four forest maps. Order it yourself: commit, put the states commit on
    top in a worktree of your own, push it to `task/balans-projektu-6-run-<n>` with the number the handoff
    gives, never push the task branch, start the workflow with an empty field, wait for it in the
    background, and take the result. A forest map that still fails after the second round, or whose change
    breaks a condition of another map, goes back to its numbers of the base; its best result goes into the
    report as the exception slice 5 writes into D-448.
  - `forestPack` and `forestPack2` stay and fail with an agreed exception.

  The report gives for each changed number the value before and after, the map's share and its opener's
  before and after, the program change apart from the numbers, and the rounds used. Results of
  measurements do not enter the repository (D-429).
- **Change:** `foundations/decisions.md` · `src/browser/sim/data/maps.ts` ·
  `src/browser/sim/data/map-rows-orders.ts` · `src/browser/sim/data/map-rows-cook.ts` ·
  `src/browser/sim/data/map-rows-mage.ts` · `src/browser/sim/data/map-rows-ore.ts` ·
  `src/browser/sim/data/map-rows-furnace.ts` · `tests/sim/reference-programs.mjs` ·
  `tests/sim/hut-and-wreck-maps.test.mjs` · `tests/sim/map-run-tiles.test.mjs`
- **Read:** `.runs/task-cycles/balans-projektu-6/task.md:37-50` To do ·
  `.runs/task-cycles/balans-projektu-6/task.md:60-64` Acceptance criteria ·
  `.runs/task-cycles/balans-projektu-6/task.md:73-88` Questions to settle ·
  `.runs/task-cycles/balans-projektu-6/task.md:99-127` Questions to settle, Context ·
  `.runs/task-cycles/balans-projektu-6/task.md:158-167` Settlements to record, Out of scope ·
  `foundations/decisions.md:6838-6859` D-438 · `foundations/decisions.md:6861-6880` D-448 ·
  `foundations/decisions.md:6882-6897` D-449 · `foundations/decisions.md:6899-6914` D-464 ·
  `foundations/decisions.md:16256-16271` D-488 · `foundations/decisions.md:7077-7090` D-1350 ·
  `foundations/decisions.md:16190-16203` D-429 ·
  `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` ·
  `.claude/skills/the-way-record-decision/SKILL.md` ·
  `.the-way/elements/decisions/skill/SKILL.md` ·
  `.claude/skills/loop2-balance/SKILL.md:664-717` A measurement on GitHub ·
  `.claude/skills/loop2-balance/SKILL.md:809-891` The measurement at the end of a project ·
  `tests/sim/reference-programs.mjs:1-140` the builders of rules and programs ·
  `tests/sim/reference-programs.mjs:2455-2745` the programs of the cook ·
  `tests/sim/reference-programs.mjs:3140-3460` REFERENCE_PROGRAM_MAPS, REFERENCE_PROGRAM_ARCHETYPES,
  REFERENCE_PROGRAM_NEEDS · `balance/overlay.mjs`
- **Model:** strongest — writing a better reference program and choosing numbers from measurements needs
  design
- **Risk:** none
- **Checks:** Where the berries of the hut change, the expected data in
  `tests/sim/hut-and-wreck-maps.test.mjs` and the stock in `tests/sim/map-run-tiles.test.mjs` change
  first; their source is point 5 of the task, which D-1350 allows for.
  `npm test -- tests/sim/hut-and-wreck-maps.test.mjs` · `npm test -- tests/sim/map-run-tiles.test.mjs` ·
  `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/order-data.test.mjs` ·
  `npm test -- tests/balance/craftwork.test.mjs` ·
  `npm test -- tests/quality/test_function_and_file_size.py` · `npx eslint src/browser/sim/data tests/sim` ·
  `npx prettier --check src/browser/sim/data tests/sim` ·
  `python -B .the-way/elements/common/foundation_check.py` · the last round, whose second table and line of
  the rules show no failure but the agreed exceptions.
  Run rules: at least 5 GB of memory free before a test, a build or a probe; tests and probes in 2
  processes at most; `tests/quality`, `npm ci` and larger batches in the background through
  `python .runs/heavy/heavy.py -- <command>`; wait for a result with a loop, not a
  fixed sleep; `progression` never on this computer; never the whole test set nor the whole of `tests/sim`
  or `tests/view`.
- **Depends on:** Slice 2 · Foundation entries, row 3

### Slice 4 — the checks the measurement of maps does not cover

- **Goal:** The four checks of point 8 have a result each, and a number changes only where its threshold
  is crossed. The checks run on this computer, on the state slice 3 leaves with its corrected numbers of
  maps. The handoff gives the standard error of the last quick measurement, which holds the start of every
  program it played, one JSON line each, with the practice of its character. Probe scripts stand in your
  working directory and go into `reports/` beside the report with their commands.
  - **Practice at the camp.** For each skill that an action of `CAMP_ACTIONS` grows: the real time to each
    threshold of the skill at the camp, against the earning loop on the map and with the reference program
    that grow that skill fastest. Both sides start from a new character of the same archetype, with the
    chest filled up again each real hour, so that food holds neither back; both pass time through the game's
    own functions. Thresholds neither side reaches in 7 real days are left out and named. Crossed: the
    camp is more than 2 times faster.
  - **Food at the camp.** Over 24 and 72 real hours on the seeds 1-100: what one mage's loop brings in
    beyond what it eats, against what a character at the camp eats to stay out of hunger. First fresh
    berries alone, with the map and program that bring most; then with drying, the dishes cooked at the
    camp, „pemikan” among them, and meat dressed by a cook from the carcasses the loop brings. Count
    characters fed besides the mage. Crossed: fresh berries alone feed more than one, or everything together
    more than three.
  - **Pemmican on „Las — młodnik” and „Zbocze — hala”.** Trial programs: the idea of
    `forestSaplingsSoups` and of `slopeAlpSoups` with „pemikan” in place of the soup. They stand on the
    local branch `task/balans-projektu-6-trial`, made in a worktree of your own, and never enter the task
    branch; the report names its commit. The instrument brings meat into a stock only for the cook
    (D-1352), so `progression` would measure these programs without their dish: play them with `runSeeds`
    instead, from the printed start of the soup program with the opener's character, with the portions of
    „pemikan” added to the chest as given and the soups taken out. Try one to four portions and take the
    best. Crossed: the map is then solved on as many seeds of 1-500 as its opener or more.
  - **Backpack on `slope`, `slope2` and `slope3`.** For each height from 15 to 23, that is `strongBack` at
    rank 0 to 8: the best share of the map and of its opener, both with the opener's character and that
    rank, on the seeds 1-500. The threshold counts only for the heights that the practice of
    „Zbieranie małych przedmiotów” the map's own character holds can buy with the game's `buyBranch` when
    it buys this branch first; the others are information. Crossed: the map is not harder than its opener.
    Then change nothing and write the question for the day's advisor into the report.

  Where a threshold of the first three is crossed, change numbers project 6 brought, by the smallest
  change, and run the check again; a number a decision names changes there first, for a dish
  (Foundation entries, row 6). Where no such number suffices, return a question. The report gives a
  table for each check and says whether a changed number reaches the map runs.
- **Change:** `foundations/decisions.md` · `src/browser/sim/data/camp.ts` ·
  `src/browser/sim/data/item-rows-dishes.ts` · `src/browser/sim/data/skills.ts` ·
  `tests/sim/camp-data.test.mjs` · `tests/sim/dishes-data.test.mjs` · `tests/sim/dish-effect.test.mjs`
- **Read:** `.runs/task-cycles/balans-projektu-6/task.md:51-55` To do ·
  `.runs/task-cycles/balans-projektu-6/task.md:89-93` Questions to settle ·
  `.runs/task-cycles/balans-projektu-6/task.md:128-149` Questions carried to cycle, Decisions in play ·
  `foundations/decisions.md:7633-7653` D-64 · `foundations/decisions.md:7926-7953` D-1023 ·
  `foundations/decisions.md:8720-8733` D-193 · `foundations/decisions.md:9060-9074` D-494 ·
  `foundations/decisions.md:12148-12172` D-1002, D-1003 · `foundations/decisions.md:12195-12210` D-1007 ·
  `foundations/decisions.md:16435-16463` D-1292, D-1352 · `foundations/decisions.md:6861-6880` D-448 ·
  `foundations/glossary.md:111-115` at the camp · `foundations/glossary.md:211-215` practice ·
  `foundations/glossary.md:248-252` earning loop ·
  `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` ·
  `.claude/skills/the-way-record-decision/SKILL.md` ·
  `.the-way/elements/decisions/skill/SKILL.md` · `balance/loop.mjs` ·
  `src/browser/sim/data/camp-programs.ts` · `src/browser/sim/camp-minutes.ts` ·
  `tests/sim/camp-fixture.mjs` ·
  `tests/sim/reference-programs.mjs:1-140` the builders of rules and programs ·
  `tests/sim/reference-programs.mjs:1836-1882` forestSaplingsRopes, forestSaplingsSoups ·
  `tests/sim/reference-programs.mjs:2842-2926` slopeAlpLanterns, slopeAlpSoups
- **Model:** strongest — the probes have to be designed so that each compares what its threshold names
- **Risk:** none
- **Checks:** Each probe with its command and its output in `reports/`; a control of each against a known
  figure: a start of the last quick measurement replayed gives the share its table prints. Where a number
  changes, its test changes first and is seen failing:
  `npm test -- tests/sim/camp-data.test.mjs` · `npm test -- tests/sim/dishes-data.test.mjs` ·
  `npm test -- tests/sim/dish-effect.test.mjs` · `npx eslint src/browser/sim/data tests/sim` ·
  `npx prettier --check src/browser/sim/data tests/sim` ·
  `python -B .the-way/elements/common/foundation_check.py`. `git status` shows no trial program on the task
  branch.
  Run rules: at least 5 GB of memory free before a test, a build or a probe; tests and probes in 2
  processes at most; `npm ci` and larger batches in the background through
  `python .runs/heavy/heavy.py -- <command>`; wait for a result with a loop, not a
  fixed sleep; `progression` never on this computer; never the whole test set nor the whole of `tests/sim`
  or `tests/view`.
- **Depends on:** Slice 3

### Slice 5 — the exceptions, the skill and the comparison of the full measurement

- **Goal:** The full measurement is compared, its exceptions are recorded and the skill says how to make
  one in groups. The handoff gives the quick measurement of the final state (M6), the files of the full one
  by groups (M7), the second measurement of the close pairs where there was one (M8), the verdict of the
  proof that the full measurement in groups gives the same as before, and the reports of the corrections and
  of the checks.
  - **Comparison (point 9).** For every map the full and the quick one of the same state agree in the
    second table, the sentence on the stocks, the line of the rules and the figures of its best program, to the character.
    A difference is named in the report as a new task. The report gives the close pairs and the fallen
    margins as „The margins of the maps” of the skill asks, against `progression-03cca193.txt` of
    `.runs/pomiary/full/`.
  - **Exceptions.** D-448 names „Las — wataha”, „Las — wataha II” and each map that two rounds did not
    help, with their results from the full measurement (Foundation entries, row 5), through the project
    skill `the-way-record-decision`. Its text says that the human may still decide about „Las — wataha”.
  - **Skill, both copies the same to the byte.** „The quick and the full measurement”, „A measurement on
    GitHub” and „The measurement at the end of a project” say how to divide the maps into groups, that the
    groups together hold every map exactly once and how to check it, that they go side by side, and that
    the files of all groups of one commit stand together in `.runs/pomiary/full/` of the main checkout,
    named `progression-<commit>-<group>.txt`, since the workflow names each of them alike. „What the end of
    a project may correct” says which full measurement is the previous one (Foundation entries, row 4): the
    one from the end of the previous project, or the last one before the change that is corrected; a full
    measurement made in the middle of another task does not move that border. „Timing” gives the measured
    times of this measurement in groups. Where the proof failed, the groups are by the archetype that
    measures the map and the text says what that costs.
  - **Material for the request (point 10)**, in the report: each corrected number and the map's result
    before and after; programs apart; the results of point 8; and apart from these „Las — wataha”, which
    went from 46.6 % to 98.8 % of map runs solved after the new combat, with the account of variant a of
    question 7 of the task.
  - **Skill, further places.** „What the end of a project may correct” also states the new exception of
    D-449. The paragraph on `slopeHutTwoDishes` (about lines 313-317) states what the program now takes,
    wears and names (slice 3 replaced its content in `tests/sim/reference-programs.mjs`).
- **Change:** `.claude/skills/loop2-balance/SKILL.md` · `.agents/skills/loop2-balance/SKILL.md` ·
  `foundations/decisions.md`
- **Read:** `.runs/task-cycles/balans-projektu-6/task.md:28-64` To do, Acceptance criteria ·
  `.runs/task-cycles/balans-projektu-6/task.md:94-127` Questions to settle, Context ·
  `.runs/task-cycles/balans-projektu-6/task.md:150-167` Settlements to record, Out of scope ·
  `foundations/decisions.md:6838-6859` D-438 · `foundations/decisions.md:6861-6880` D-448 ·
  `foundations/decisions.md:6882-6897` D-449 · `foundations/decisions.md:16190-16203` D-429 ·
  `foundations/decisions.md:16288-16303` D-980 · `foundations/decisions.md:16409-16420` D-1030 ·
  `.claude/skills/the-way-record-decision/SKILL.md` ·
  `.the-way/elements/decisions/skill/SKILL.md`
- **Model:** same — it judges whether the measurements agree and words an exception to a decision
- **Risk:** none
- **Checks:** `cmp .claude/skills/loop2-balance/SKILL.md .agents/skills/loop2-balance/SKILL.md` ·
  `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` ·
  `npm test -- tests/agent_workflow/test_tracked_file_private_paths.py` ·
  `python -B .the-way/elements/common/foundation_check.py` ·
  `python -B .the-way/instruction-files/check_instructions.py`.
  Run rules: at least 5 GB of memory free before a test; wait for a result with a loop, not a fixed sleep;
  `progression` never on this computer.
- **Depends on:** Slice 2 · Slice 3 · Slice 4 · Foundation entries, rows 4-5

## Coverage

| What the task requires | Slices or entries |
|---|---|
| Point 1, the exception by the cook's name | Slice 2 |
| Point 2, the full measurement in groups, no saved result | Slice 2 (room for it: slice 1); D-980, D-1030 |
| Point 2, the proof on one small group | M1 and M2, orchestrator |
| Point 2, the skill | Slice 5 |
| Point 3, the quick measurement before the corrections | M3, orchestrator |
| Point 4, the older forest maps | Slice 3, M4, M5; exceptions in slice 5 |
| Point 5, the wreck and the hut | Slice 3 |
| Point 6, three bears | Slice 3; stop 1 for the day's advisor |
| Point 7, another map that fails | Slice 3 |
| Point 8, the four checks | Slice 4; stop 2 for the day's advisor |
| Point 9, the full measurement and the comparison | M6, M7, M8; slice 5 |
| Point 10, the description of the request | Material in slices 3, 4 and 5; written by the orchestrator |
| Point 11, the two private notes | Orchestrator and leading session, after the merge; no file of the repository |
| Acceptance: every map passes or has an exception in D-448 | Slices 3 and 5 |
| Acceptance: the full and the quick one agree | Slice 5 |
| Question carried: thresholds of practice at the camp | Slice 4 |
| Settlements to record, row 1 | Foundation entries, row 1 |
| Settlements to record, row 2 | Foundation entries, row 2 |
| Settlements to record, row 3 | Foundation entries, row 3 |
| Settlements to record, row 4 | Foundation entries, row 4 |
| Settlements to record, row 5 | Foundation entries, row 5 |
| Save version stays; merge of `main` before the request | No slice changes the save; merge before M6, orchestrator |

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The move of slice 1 takes out the four functions that build the candidates of a stock | The counting of the two measurements — it needs functions that stay, so the two files would use each other; the measuring of one program — its functions are imported by eight test files, over the limit of files | One more small move |
| The mark stands on the archetype | On the rows of the cook's four maps — each new map of the cook would have to repeat it, and four tests compare those rows whole | The field moves to the maps' data, a small change with no change of a result |
| The proof group is `slope,slopeHut,forestGlade` | A group of the first maps alone — cheaper, but it has no cook's map before a craftsman's, so it would not show a fault of the mark | One to three hours of a GitHub machine, with nobody waiting |
| The search for the numbers replays printed starts on this computer, and only whole quick measurements count as rounds | `progression` with `--tuning-seeds` for each step — about 40 minutes a step, and against the limit of two rounds in spirit | The search finds a number a round does not confirm, and the second round is used up |
| The states are printed by a commit that stays out of the task branch | A lasting flag of the instrument — code and tests for a use of this task alone | Made again by the next such task |
| Practice at the camp is compared with the chest filled up on both sides | A camp fed only by what one loop brings — it mixes the check of practice with the check of food | The check is stricter than play, and a number might be changed without need; the report says so |
| The pemmican of the trial programs is given, not brought out by the instrument | Meat brought into the stock of every archetype — a change of D-1352 | The result speaks of a player who already has the dish, which is the more demanding reading of the threshold |
| The heights of the backpack that count are those the map's own character can buy when it buys „Mocne plecy” first | The ranks left after the program's other branches — depends on the program | A height is asked about that a real player rarely has |
| `main` is merged before the final measurements | Only before the request opens — the full measurement would speak of a state that is not merged | One more merge later, with no measurement unless it changes map runs |
| M6 before M7, not side by side | All five at once — 40 minutes faster, and four full runs are lost where M6 fails | About 40 minutes |
| D-448 is changed in the last slice | In slice 3 — its figures would be written twice | Between slices 3 and 5 the exceptions stand only in a report |

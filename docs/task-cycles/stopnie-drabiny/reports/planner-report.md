# Planner report — stopnie-drabiny

- Status: done with concerns
- Plan: `.runs/task-cycles/stopnie-drabiny/plan.md`
- Size report: `.runs/task-cycles/stopnie-drabiny/plan-size.md` (last run of `python -B .the-way/task-cycle/slice_size.py .runs/task-cycles/stopnie-drabiny/plan.md`, exit 0: every slice fits; Slices 4, 6, 7, 10 and 11 fit by ranges of `tests/sim/data.test.mjs`)
- Check result: no product check run (planning stage); the size check passed. Unchecked: whether a full `progression` run over about 31 maps ends within 30 minutes (Concern 5).

## The plan in short

17 slices. Before Slice 1 the foundation step writes rows 1, 2 and 4 of *Settlements to record*.

1. Slices 1–3: the three small items after the tutorial (To do 7.1, 7.2 with the kitchen-sink page's sentence of the same state, 7.4). 7.3 is row 4 of the foundation step.
2. Slices 4–11: the data, front to back in the order of the rows: rungs of Las — wyręb (4); Pustkowie and Pustkowie — legowisko numbers (5); rungs of the legowisko and of Pustkowie (6); rungs of Zbocze — grań and of Zbocze (7); the bandages before Las — matecznik (8); the price of „Ucisk”, only where Slice 8 asks (9); rungs of Martwa strefa and Las — jar (10); rungs of Las — wataha and the final measurement (11). Each ends with a full `progression` run on its head.
3. Slices 12–15: the four view tests that write out the maps of the data, one file a slice (the reading of the part `browser-view` leaves room for one test file only).
4. Slice 16: the view test of the price of „Ucisk”, only where Slice 9 was made.
5. Slice 17: D-448, D-438, D-466 and both copies of the skill `loop2-balance`.

Target: two rungs on each of the eight lines the task lists, 16 rungs, 31 maps; each line set at one to three by its measurement.

## Route of the cycle

The orchestrator's route, planned slices, stands. A one-author change would have to read the guidelines of four parts (the styleguide alone is about 89 000 tokens), tune about sixteen rows by measurement with a 20-minute full run after each line, and write four decisions; no single agent holds that. The slices are cut by lines of rungs, in pairs where two lines stand next to each other in the data and share one stretch of measurement, so that a data slice adds at most six rows.

## Order of the slices and the styleguide's example

The styleguide's example "Plan of a user-interface change" (environment and library, values in their source, one screen, its states) does not fit the one change of a user interface here, Slice 1: it changes the space under one heading to a step the token file already holds, with no new library, value or control. The data slices follow the instrument's order instead: a map is measured with every map before it (`mapsBefore` in `balance/progression.mjs`), so the slices go from the front of the data to its end, and each data slice's full run re-measures every map after its first row. The plan's Choice "Order of the slices" gives why the earlier slices are not undone. The tutorial slices stand first because nothing depends on them and they are short.

## Concerns

1. **Row 1 and Las — matecznik.** Row 1 ("from one to three rungs behind each wall and each map with a new rule in its solving condition") becomes a lasting decision, but Las — matecznik keeps no rung at the merge (To do 2, answer 1 a). The human kept "Las — matecznik bez stopni" out of the decision on purpose. If Las — matecznik counts as a wall, the decision does not hold for it at the merge. D-438's *Rejected* reads it as a wall ("it contradicts the glossary entry „wall”"); the marker of `tests/view/map-catalog.test.mjs` (comments opening with "The wall of") does not. Proposed answer: the writer of row 1 words the lines of rungs as the shape the ladder grows into, task by task, so that a wall still without its line does not go against it. Where that would change what row 1 means, the writer raises the question `.the-way/task-cycle/skill/foundation_step.md` gives.
2. **Row 1 and the line of Las — głębiej.** Las — głębiej brought combat into its solving condition and already has three rungs, II to IV. A fourth rung, Las — głębiej V, which To do 2 allows ("może urosnąć") and To do 5 names as a possible host of the bandages, would go against row 1's "from one to three". Neither item requires it, so the plan does not grow that line (Choice "Line of Las — głębiej"). The cost: one candidate route of the bandages fewer, and 31 maps rather than 32. If the human wants Las — głębiej V, row 1 needs an exception for it.
3. **Arithmetic: the thin margin of Las — głębiej cannot move.** To do 5 asks for the route "that least moves the thin margins of Las — głębiej" (Las — głębiej 6, Las — głębiej II 14).
   - Las — głębiej is checked with the character built for Las, from Skraj lasu alone, and with programs written for maps up to Las — głębiej. No route changes either of those, so its margin of 6 stays 6 whatever route is taken.
   - What a route can move is the margins of Las — głębiej II, III and IV, Las — wyręb and Zbocze, through a program written for Las — wataha, or through what the hosts give to an opener that stands after them.
   - Slice 8 reads the task that way and says so in its Goal.
4. **Arithmetic: Pustkowie — legowisko may need no retuning.** Question 5 rests on "Pustkowie musi zejść poniżej 94 % Lasu".
   - That bound is for Pustkowie's own check, its share with the character built for Las. The legowisko is compared with Pustkowie's best share measured with Pustkowie's own character: 100 % at the base, with every map before Pustkowie behind it.
   - Pustkowie can fall below 94 % with the character of Las and still stand near 100 % with its own. In that case the legowisko keeps its margin of 10 runs and needs no change.
   - Slice 5 retunes the legowisko only where the measurement asks for it, as To do 3 gives.
5. **Time of a full run.** A full `progression` run over 15 maps took 8 min 44 s on 18 threads.
   - Over about 31 maps, with more programs and more maps to build each stock from, I estimate 20 to 25 minutes. This is an estimate, not a measurement.
   - Each of Slices 4 to 8, 10 and 11 ends with one such run.
   - A run an agent stops after 30 minutes (WAY-255) is a check that did not run, and a run over 15 minutes is a long check of the request. Each slice reports the time of its run.
   - Narrowing a run with `--maps` saves little for a map late in the data, since every map before it is measured too. Narrowing with `--programs` saves more, but such a run is no cut of the whole table, so the slices use it only while tuning.
6. **Reading of the slices of the part `browser-view`.** Slices 12 to 16 read 143 000 to 148 000 estimated tokens of the limit of 150 000; Slice 3 reads 142 000 to change one comment. About 138 000 tokens of that are the styleguide (89 000 tokens), the testing guidelines and the coding guidelines, which every change of a file of `browser-view`, tests included, brings into its reading. See the guideline finding below.
7. **Slice 2 reaches one file beyond the task's words.** `src/browser/kitchen-sink/hint-samples.tsx` states, for the kitchen-sink page, the same untrue reason as the styleguide ("stojącą podpowiedź zawsze da się zamknąć"). Slice 2 changes both, so that the two do not disagree.
8. **Tests of the view beyond the four.** The data slices name four view tests as left failing for Slices 12 to 15: `map-lines`, `catalog-lines`, `map-catalog` and `end-window-lines`. Two more files read the maps of the data and may fail too: `tests/view/maps-record.test.mjs` (`OPEN_LAIR`) and `tests/view/maps-screen.test.mjs`. From what I read I expect them to pass, but I did not run them. Where one fails, the orchestrator gives it an owner by editing the plan, as the method gives.
9. **Conditional slices.** Slices 9 and 16 are made only where Slice 8 asks for a price below 3. The orchestrator writes the price p from Slice 8's report into both Goals before it sends them out, or drops both slices and records that.
10. **The one-off script of Slice 8.** The instrument does not print the practice it builds for a map. Slice 8 finds it with a script under its own directory that wraps `measureProgression` with a `runProgram` that records the practice. I saw that `measureProgression` takes `runProgram` and hands each measurement `practice`, but I did not check that the argument `runProgram` receives carries `practiceIn` by that name (see Searches).

## Guidelines found missing or uncertain

- `guidelines/styleguide-browser-view.md` asks to be read "Przed zmianą dowolnego pliku części browser-view", and `AGENTS.md` repeats it, so a change of a test of the view that touches no screen brings its 222 772 characters into the reading too. With the testing and coding guidelines, a slice that changes a view test has about 30 000 characters left for everything else under the 150 000-token limit. That splits mechanical test updates one file a slice. Whether the styleguide is meant to cover tests of the view that change no screen is uncertain; the finding goes to the cycle's record for the owner of the styleguide.
- `guidelines/coding.md`, "Kinds of code", has no row for test-data modules such as `tests/sim/reference-programs.mjs`, which both the tests and the balance instrument read. The general file covers it, so nothing is missing for this task. I name it as an uncertainty, not a gap.

## Reaches beyond the dispatch

- `.the-way/product-guidelines/reading.md`: the method selects guidelines through it.
- `.the-way/task-cycle/slice_size.py`: its docstring, to know the limits and how ranges count.
- `.the-way/task-cycle/skill/SKILL.md`, the passages on the foundation step and slices (lines 286–299, 480–509), and `.the-way/task-cycle/skill/long_checks.md`: who writes foundation entries, and the 30-minute and 15-minute limits.
- `.the-way/task-cycle/change/walkthrough.md`, the head: whether data slices must walk.
- `.the-way/elements/decisions/skill/SKILL.md` and the sizes of the files it reads: for the reading of Slices 9 and 17.
- `.the-way/product-guidelines/styleguide/SKILL.md`: whether a styleguide edit in a cycle goes through `maintain-styleguide`. It does not; the cycle's author writes the file.
- `foundations/decisions.md`, beyond the dispatch's list: D-425 (rule of size, lines 865–882), D-24, D-149, D-325, D-327, D-331, D-133, D-132 (boundaries only), and D-451, D-457, D-479 (for Slice 8's reading). These were needed for the slices' *Read*.
- `foundations/invariants.md`: `save-version`, `instrument-game-agreement`, `function-and-file-size`, `map-run-layout`, `first-map-*`, `new-account-first-pass`.
- `src/browser/sim/saved-game.ts:663-694`: the check of a saved map run's grid, the ground of Choice "levers of the two old maps".
- `src/browser/sim/data/items.ts`, bandage and poultice, and `src/browser/sim/data/skills.ts`, the tree „Opatrywanie małych ran” and its branches: the thresholds and the price of „Ucisk”.
- `balance/progression.mjs` (lines 1–60, 340–420, 640–760, 797–870), `balance/character.mjs` (grep), `balance/engine.mjs` (grep): how practice and branches reach the measured character.
- `tests/sim/data.test.mjs` (lines 80–200, test titles), `tests/sim/catalog-maps.test.mjs`, `tests/sim/pressure.test.mjs:160-186`, `tests/sim/tending.test.mjs:255-275`, `tests/sim/saved-game-suppression.test.mjs:95-135`: which simulation tests a new map, a changed Pustkowie or a changed price breaks.
- `tests/invariants/test_map_run_tiles.py` (whole) and `tests/invariants/test_content_identifiers.py` (head): their tripwires need each new map written out.
- `tests/view/map-lines.test.mjs:80-203`, the boundaries of the cases of `catalog-lines`, `map-catalog` and `end-window-lines`, `tests/view/maps-record.test.mjs:85-130`, `tests/view/character-skills.test.mjs:285-305`, `tests/view/knowledge-lines.test.mjs:125-235`, `tests/view/hint-frame.test.mjs:109-160`, and the `.maps-who-heading` hits in `tests/view/hints-maps-screen.test.mjs` and `tests/view/maps-screen.test.mjs`: which view tests the change breaks.
- `tests/balance/check-map.test.mjs:110-141`, `tests/balance/cli.test.mjs:680-790`, `tests/agent_workflow/test_loop2_balance_skill.py`: whether new reference programs, maps or skill edits break them.
- `src/browser/kitchen-sink/hint-samples.tsx` (grep): the second place of the sentence of To do 7.2.
- `src/browser/view/maps-screen.tsx` (grep): the heading of To do 7.1.

## Working copies

None made. The directory `.runs/planner/` was not used; nothing to remove.

**Unread material:**

- `foundations/invariants.md`: the invariants of the parts `simulation`, `balance-tools` and `every` that do not bear on maps, the order of maps, solving or the first exploration, read by heading only. Those that bear on them were read whole: `content-identifiers`, `map-run-tiles`, `map-run-layout`, `first-map-stock`, `first-map-balance`, `first-exploration-discovery`, `new-account-first-pass`, `function-and-file-size`, `instrument-game-agreement`, `balance-instrument-*`, `save-version`.
- `.agents/skills/loop2-balance/SKILL.md`: not read. Its test holds it byte-identical to `.claude/skills/loop2-balance/SKILL.md`, which was read whole, and that test passed on the base.
- `src/browser/maps-screen.css`: only the rule `.maps-who-heading` and its comment (lines 405–416).
- `tests/view/hint-frame.test.mjs`: only lines 109–160.
- `src/browser/sim/data/skills.ts`: lines 80–97 and 343–380, and grep of the prices.
- `tests/sim/reference-programs.mjs`: lines 1–215 and 1340–1516, and grep of the identifiers.
- `balance/progression.mjs`: lines 1–60, 340–420, 640–760 and 797–870, `mapsBefore` among them.
- `tests/sim/**`: only the passages named under Reaches; the other tests were read by grep alone.
- `.runs/task-cycles/stopnie-drabiny/reports/base-gate.log`: not read. The handoff gives its result as a fact.
- `foundations/decisions.md`: the decisions the index lists by heading alone, not opened; those the work touches were opened whole as the handoff names.

**Searches not found or unclear:**

- The rule `.maps-who-heading` in `guidelines/styleguide-browser-view.md`: not found. The styleguide has no rule by that name; it is a rule of `src/browser/maps-screen.css`. The handoff's "the rule `.maps-who-heading`" among the styleguide's passages is read as that rule of the stylesheet.
- A way the instrument prints or exports the practice it builds for a map: not found. Whether the argument `runProgram` receives in `measureProgression` carries the practice as `practiceIn`: not verified (`measureProgram` reads `practiceIn` from its measurement, `measureMap` receives `practice`).
- The time of a full `progression` run over about 31 maps: not measured anywhere. The skill notes that a run narrowed to a map late in the data has no measured time.
- Whether Las — matecznik counts as a wall: unclear. D-438's *Rejected* treats it as one; the walls marked in `src/browser/sim/data/maps.ts` by comments opening "The wall of" are Las — wyręb, Zbocze — grań and Pustkowie — legowisko only.
- Whether `tests/view/maps-record.test.mjs` and `tests/view/maps-screen.test.mjs` fail once rungs are added: unclear from reading; not run.

## Questions still open

None that the plan waits on. Concerns 1 and 2 go to the foundation step's writer of row 1 and to the orchestrator. Proposed answers:

1. Word row 1 so that a wall without its line yet does not go against it, or raise the question.
2. Keep Las — głębiej at three rungs.

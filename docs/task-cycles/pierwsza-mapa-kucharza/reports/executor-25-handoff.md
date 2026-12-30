# Handoff — executor of slice 25

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer you get is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/pierwsza-mapa-kucharza, your slice's base 9b996afb400df4c0c95a1425598b9262e6b387de
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
- Answers at the start: trust boundary yes (the saved game files of `src/browser/sim/` and `assets/icons/**`); irreversible operation no.
- Your section of the plan is copied below from `docs/task-cycles/pierwsza-mapa-kucharza/plan.md`; do not open the whole plan or task.
- Report path: `docs/task-cycles/pierwsza-mapa-kucharza/reports/executor-25-report.md`. The cycle's scripts read this file, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name (the icon grids `docs/task-cycles/pierwsza-mapa-kucharza/ikony_mapa_kucharza_rysunki.json` are yours to read where your Read names them).
- Where `npm` dependencies or the build are missing in the worktree, install them with `npm ci` through the heavy queue.
- Return: status, commits, a one-line check result naming what failed or did not run, report path.

## Current ranges (where they differ from the plan's, these hold)

- balance-tools: `foundations/part_map.md:138-149`
- D-438: `foundations/decisions.md:6792-6814`
- D-449: `foundations/decisions.md:6836-6852`
- balance-instrument-repeatability: `foundations/invariants.md:1517-1526`
- D-448: `foundations/decisions.md:6815-6835`
- Foundation entries, row 1 -> D-1090: `foundations/decisions.md:6971-6987`
- Foundation entries, row 9 -> D-982: `foundations/decisions.md:15454-15474`
- Foundation entries, row 37 -> D-1098: `foundations/decisions.md:15560-15574`

## Your section of the plan

### Slice 25 — AFTER THE MERGE OF MAIN: the cook's reference programs, the difficulty of „Las — rozstaje” and the old maps as they were

- **Goal:** Names used in every slice: the map „Las — rozstaje” is `forestCrossroads`; those fed on a map are `fed` in the data and in the map run, on that map „wędrowcy”, „Starzec” and „Dziewczynka”; the actions are „Idź — wędrowcy” `walkToWanderers` and „Nakarm” `feed`; the condition „Sytość wędrowców” is `fedSatietyBelow`; the requirement of the goal is `fedStreak` and its longest stretch `longestFedStreak`; the dish „grzyby z jagodami” is `mushroomsWithBerries`; the field of a map that names the dish whose recipe it gives is `teaches`; the layout is `forest4`. This slice begins only on the branch with `main` merged, where the lantern (`lantern`) holds 20 uses in place of 360 minutes of burning. It is made in this order. First, two reference programs of the cook, in `tests/sim/reference-programs.mjs` with their maps, archetypes and needs. The one of `forestDeep` has to solve that map with the cook, both attacks of a wolf included, since the cook measured on the new map takes the practice from it (D-438) and the difficulty of the new map is compared with it; where none solves it, stop and return that. The one of `forestCrossroads` lights with the lantern, keeps the character warm, gathers, cooks berry soup, walks to the wanderers and feeds them before 30 satiety, eats, and changes nothing for 240 minutes; it uses the condition „Sytość wędrowców”. Each is found with `sweep` and `trace` on small sets of seeds and then checked on the seeds 1-100. The programs of the mage and the craftsman stay as they are. Second, the short check of the map by the section of the balance skill. Where it says „no”: the measurement on the seeds 1-500, then the smallest change of the map's numbers that lets it be solved, and where that does not suffice the status `blocked`, with a question for the request. Where it shows the map easier than „Las — głębiej” measured with the cook: at most two tries, each changing one number of the map, no wolves; the numbers of the try closest to „Las — głębiej” stay, and the report says how they differ from the task, for the request. No other number of the game changes. A changed number is corrected in the row of the map, in `tests/sim/map-run-tiles.test.mjs` and `tests/sim/fed-map.test.mjs` and, by the orchestrator, in the entries that hold it. Third, the proof that every present map gives from the same seed the same map run and the same measurement as before the change, by the section „A rebuild of the simulation” of the balance skill: `sweep` of each reference program that stands in the merged `main` on the seeds 1-500, on the build of that `main` and on the build of this branch, compared byte for byte; that `main` stands in a worktree under `.runs/slice-25/` of this worktree, removed at the end by its full path. What a quick `progression` of the present maps gives as stock and practice is compared the same way. A difference is a fault of the change and is reported with the map, the seed and the slice it comes from. The tests of the instrument that hold the present set of programs take the cook and the new map: no reference program but the cook's holds a dish, and `tests/balance/dishes-unmeasured.test.mjs` says so of three dishes. The skill `loop2-balance` names the new map with its result, the measuring with the cook, the lantern the cook gets and the two programs. Every measurement goes through the heavy queue. Rules of this computer: at least 5 GB of memory free before a run of tests or a build, tests in 2 processes, a larger batch and `tests/quality` in the background through `python <the shared queue's script> -- <command>`, a result awaited by a loop that looks at it, never the full gate `npm test`.
- **Change:** `tests/sim/reference-programs.mjs` · `tests/sim/rule-faults-reference.test.mjs` · `balance/program-needs.mjs` · `tests/balance/dishes-unmeasured.test.mjs` · `tests/balance/extraction-stock.test.mjs` · `.claude/skills/loop2-balance/SKILL.md` · `src/browser/sim/data/map-rows-cook.ts` · `tests/sim/fed-map.test.mjs` · `tests/sim/map-run-tiles.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-balance-instrument.md` · `foundations/part_map.md:137-147` balance-tools · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:27-29` To do, item 1 · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:66-70` To do, item 15 · `tests/sim/reference-programs.mjs:1-120` the helpers and program · `tests/sim/reference-programs.mjs:1865-2240` the programs of the furnace · `tests/sim/reference-programs.mjs:2340-2520` the maps, archetypes and needs · `.claude/skills/loop2-balance/SKILL.md:29-262` Commands, Flags and Measuring · `.claude/skills/loop2-balance/SKILL.md:263-456` What a reference program names · `foundations/decisions.md:6776-6797` D-438 · `foundations/decisions.md:6820-6835` D-449 · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:76-80` Acceptance criteria · `.claude/skills/loop2-balance/SKILL.md:815-869` A rebuild of the simulation · `foundations/invariants.md:1517-1525` balance-instrument-repeatability · `foundations/decisions.md:6799-6818` D-448 · `.claude/skills/loop2-balance/SKILL.md:672-730` the short check of a new or changed map · Foundation entries, rows 1, 9 and 37
- **Model:** strongest — a program has to be found, not written down
- **Risk:** none
- **Checks:** `npm run build` · `node --test --test-concurrency=2 tests/sim/rule-faults-reference.test.mjs tests/balance/agreement.test.mjs tests/balance/dishes-unmeasured.test.mjs tests/balance/extraction-stock.test.mjs tests/sim/fed-map.test.mjs tests/sim/map-run-tiles.test.mjs` · `python -B .the-way/elements/common/foundation_check.py` · `sweep` of both programs of the cook on the seeds 1-100 · the short check of `forestCrossroads` · the `sweep` of every reference program of the merged `main` on the seeds 1-500 before and after, compared; all three through the heavy queue
- **Depends on:** Slice 19 · Slice 20 · Slice 21 · Foundation entries, rows 1, 9 and 37

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 3 — Karmieni stoją na jednym stałym polu mapy, widocznym od wejścia, i karmi się ich na tym polu. — D-1090
- Settlements to record, row 9 — Mapa mierzona tylko kucharzem nie daje zapasu mapom mierzonym innym archetypem. — D-982

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — new, D-1090: those fed on a map stand on one fixed tile of it, seen from the entry without revealing the tile; each has a satiety of its own that starts full and falls as the character's
- Foundation entries, row 9 — D-982 — a map measured with the cook alone gives no stock to maps measured with another archetype — D-982
- Foundation entries, row 37 — D-477 — the lantern of the measured cook, made from what earlier maps gave, with no stone for the flint — D-1098

## Passages of the task

### docs/task-cycles/pierwsza-mapa-kucharza/task.md:27-29 (To do, item 1)

1. **Mapa „Las — rozstaje”.** Region „Las”, rodzaj miejsca „las” (`forest`), własny układ krajobrazu, 5 na 5 pól, −5 °C, 5 minut na przejście na sąsiednie pole, wejście losowane, bez napaści. Otwiera ją „Las — głębiej”, a ona sama niczego nie otwiera. Szczebli nie dostaje.
   - Zasoby: jagody (gęstość 0,7, po 8 na polu, odnowienie 40 minut), patyki (0,5, 8, 40), mech (0,4, 6, 60).
   - Popołudnie, lekki śnieg; żadna mapa rodzaju „las” nie ma dziś tej pary.
### docs/task-cycles/pierwsza-mapa-kucharza/task.md:66-70 (To do, item 15)

15. **Przyrząd do pomiaru balansu mierzy tę mapę kucharzem.**
    - Kucharz dostaje latarenkę zrobioną z tego, co dały wcześniejsze mapy, a nie dostaje kamienia na krzesiwo.
    - Powstaje program wzorcowy kucharza na tę mapę i taki, który pozwala zmierzyć nim „Las — głębiej”, bo z nią porównuje się nową mapę. Ten drugi musi „Las — głębiej” rozwiązywać, razem z dwiema napaściami wilka, bo z tej mapy kucharz mierzony na nowej bierze praktykę (D-438).
    - Wyniki dotychczasowych map się nie zmieniają, więc nowa mapa nie daje zapasu mapom mierzonym magiem ani rzemieślnikiem.
    - Skill `loop2-balance` mówi o nowej mapie i o mierzeniu kucharzem.
### docs/task-cycles/pierwsza-mapa-kucharza/task.md:76-80 (Acceptance criteria)

### Acceptance criteria

- Krótki pomiar nowej mapy (skill `loop2-balance`, „The short check of a new or changed map”), uruchomiony przez wspólną kolejkę `.runs/heavy/heavy.py`, mówi, że da się ją rozwiązać. Gdy mówi „no”, obowiązuje kolejność z tej sekcji skilla: pomiar na ziarnach 1–500, najmniejsza zmiana liczb mapy, a gdy to nie wystarcza, zablokowana prośba o scalenie z pytaniem.
- Gdy ten pomiar pokaże, że mapa jest łatwiejsza niż „Las — głębiej”, wykonawca próbuje najwyżej dwa razy, za każdym razem zmieniając jedną liczbę mapy; potem wpisuje wynik do prośby o scalenie i nie dodaje wilków. Zostają wtedy liczby z próby, która wyszła najbliżej „Las — głębiej”, a prośba o scalenie wymienia, czym różnią się od opisu.
- Przejście i pomiar programu wzorcowego na każdej dotychczasowej mapie dają z tego samego ziarna ten sam wynik co przed zmianą.

## Working copies

Your directory for working copies is `.runs/executor-25/`.

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.

## Rules of this computer and this task (from the human)

- Before every run of tests or of a build, check that at least 5 GB of memory is free. Run tests in 2 processes. Wait for a result in a loop that looks at it, never with a fixed sleep.
- `tests/quality`, `npm ci` and every larger batch of tests run in the background through the shared queue: `python <the shared queue's script> -- <command>`. This holds for your own subagents too.
- Break code on trial (to see a test fail) only while running the test that is to catch it, not a whole batch.
- Never run the full gate (`npm test`) on this computer; CI on the request is the gate.
- One browser at a time, headless, and only with at least 6 GB of memory free.
- New decisions of this task are numbered from D-1090.
- Do not use bare `git stash`. Commit by explicit paths, never `git add -A` or `git add .`. Commit messages are in English, in the form of the existing ones.
- Scripts that rewrite a file keep its line endings.
- Every file you read or edit lies under the worktree . Never edit anything under <main checkout>/src, /tests or /foundations: that is the main checkout.
- A Python test of tests/invariants run by itself needs `PYTHONPATH=tests/invariants` before the command.
- Do not run all of `tests/sim/*` or of `tests/view/*` locally: run only the test files your work changes and those the plan names in its Checks. The whole suite is counted on GitHub.
- That limit holds also when a search finds many test files naming what you changed: run the ones that test the changed behaviour, a dozen or so, not every file that mentions a word.
- main is merged into this branch (commit b242e9e3f): the plan was written before it, so line numbers and some facts have moved. The lantern is a tool of 20 uses with no minutes of burning and `burning-pieces.ts` is gone; `revealedBy` of an item may be a list; the saved game is at version 42; find code by identifier.
- Your report and every file of the record go under the worktree: docs/task-cycles/pierwsza-mapa-kucharza/ — never <main checkout>/.runs/.

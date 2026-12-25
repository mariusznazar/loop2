# Handoff: reconcile the task with main before planning

The person who asked for this cycle delegated intermediate choices to the orchestrator. Your stage is read-only: compare the frozen task document with the code and the foundation on the base commit, before any plan or code. You write nothing tracked, commit nothing and run no tests, no full measurement and no browser.

- Worktree (work from its root): `the task's worktree`, at base `c33cc25a` (main).
- Frozen task: `.runs/task-cycles/mapy-rzemieslnika/task.md` — read it whole. It is written in Polish. It was compared with main at `6f6a61a5`; since then enchanting (task 8), the non-numeric branches (task 11), clothes on the figure and more were merged.
- Report path: `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md`. The orchestrator's scripts read it. If the harness refuses the write, return the whole report as your answer.
- Your directory for working copies, if you need one: `.runs/reconcile/`.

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

Do not read `cycle.md` or other files of the record directory beyond `task.md` and this handoff.

## What to do

The task's section *Questions carried to cycle* lists what to compare (*Do porównania ze scalonym stanem*, after task 11, after task 8, after both, and *Pytania o kod wcześniejszych zadań*). Do all of it, and also check every number, name, file path, test name, quoted comment and decision wording the task states against the base. In particular:

1. Map data (`src/browser/sim/data/maps.ts`): what stands there now (number of maps, order, rungs, Zbocze and its rungs, wyrąb II and wataha II numbers, resources, the fields that exist: `solving.madeHere`, `keepsOut`, `kit`, landscape or other fields a new map row must now carry — task „krajobrazy-map” was merged, so a new map may need data the task does not mention), and tests in `tests/sim/data.test.mjs` or elsewhere that a new map row must satisfy.
2. Archetypes, recipes, items: does the craftsman still make sznur, toporek, czapka, kaftan, nogawice, nóż z kła with the stated ingredients and times; did task 8 or 11 change what the craftsman or mage can do (enchanting, „Rozbiórka”, „Ciepły posiłek”, „Rzut”); does „Rzuć” take a knife from the character so that the made-here count drops; which branches are bought only when a program names them.
3. Balance instrument (`balance/`, `.claude/skills/loop2-balance/SKILL.md` and `.agents/skills/` copy): the modes, quick measurement (default) against `--full`, what each does (seeds, which maps, run time if stated), `--tuning-seeds`, `--maps`, how enchanted pieces and „bez zaklętych rzeczy” work now, functions the task names (`buildSkills`, `CREATED_ARCHETYPE`, `practiceIn`, `measureMap`, `countsOn`, `bestOf`, `isWorkOfAnother`, `existsOnMap`). The task's point 8 asks for one full `progression` measurement before the merge; the product's `AGENTS.md` now says the quick one suffices before the merge. Find every such conflict between the task and the instructions on base.
4. Reference programs (`tests/sim/reference-programs.mjs`): programs named by the task, changes since 6f6a61a5.
5. Foundation: current wording of D-136, D-438, D-448, D-466, D-468, D-477 and any decision it was split into, D-488, D-376, D-120, D-474; word count of D-477 and of each entry the task extends, against the length limits; the highest decision number on base and on `origin/main`; whether the task's proposed wording in *Decisions in play* still fits, and where it now contradicts another decision (for example D-485 rungs, enchanting decisions).
6. Task points 12 and 13: whether the quoted comments and the test still exist as described.
7. Differences between the maps and their openers in the last full measurement. A full measurement of `c33cc25a` is being made by another process; its result will appear at `.runs/pomiary/full/progression-c33cc25a.txt`. Do not run or repeat it. If the file exists when you finish, read the differences from it; if not, say so. `.runs/pomiary/full/progression-0af24ea2.txt` is an earlier full one you may read.

The task's rule for a difference: where it does not change what the game has to do (other wording, name, place, or a number that describes state), the cycle follows main. Where it changes it, the question goes to the human side. So sort every difference into two lists:

- **A. Changes scope or numbers** (the game, the instrument's behaviour, the measurement before the merge, the foundation's meaning): for each, quote the task's sentence, give what main says with `file:line`, the ways open, the price of each, and your recommendation. Write each so that it can be read on its own, in plain Polish, without your reasoning trail.
- **B. Follow main**: one line each.

End the report with a short list of facts the planner needs that the task does not give (new required fields of a map row, new tests a map must satisfy, how to run the quick measurement and a single-map check, the files the instrument's change touches).

Your report ends with **Unread material** (what this handoff names that stayed unread or was read in part, or `none`) and **Searches not found or unclear** (each thing looked for and not found or unclear, or `none`), and a line on working copies. Return a short answer: status, the number of items in list A with one line each, and the report path.

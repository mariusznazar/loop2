# Handoff: executor of slice 30

The person who requested this cycle delegated intermediate choices to the orchestrator; no answer of the
orchestrator is that person's approval.

- Worktree (work from its root): the repository's root, branch task/piec-rzemieslnika, base of your slice df15e014a224ac273937fa6517b483c53dbbb435
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"
- Frozen task: `docs/task-cycles/piec-rzemieslnika/task.md`; plan: `docs/task-cycles/piec-rzemieslnika/plan.md` (read what your section's *Read* names, not the whole of either)
- Your report: `docs/task-cycles/piec-rzemieslnika/reports/executor-30-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-30/`
- `cycle.md` and the other files of the record directory that this handoff and your section do not name are not yours to read.
- Answers of step 4: trust boundary yes (saved game state; new picture files); irreversible operation no. No spec.

## Your section of the plan (copied word for word from `plan.md`)

### Slice 30 — „Zbocze — stary piec” passes the short check and gives sharpening its worth

- **Goal:** Names used in every slice: the furnace, „piec”, is `furnace`, its data `FURNACE`; „miecz” is the item `sword`; the skill „Praca przy piecu” is `furnaceWork`; the actions are „Idź — piec” `walkToFurnace`, „Rozpal — piec” `lightFurnace`, „Dołóż do pieca” `feedFurnace`, „Rozdmuchaj — piec” `rekindleFurnace` and „Przekuj” `reforge`; the conditions „Czas palenia pieca” `furnaceLeftBelow` and „Piec tutaj” `awayFromFurnace`; the map „Zbocze — stary piec” is `slopeFurnace`. The numbers of the map, of the sword, of burning, of the tree and of the program are tuned until (1) the short check of the new map says `yes` in „Can be solved” and, so far as the tuning reaches, in „Harder than the opener”; and (2) the whole of D-959 holds on this map: the program that sharpens the pickaxe solves a larger share of the map runs than the same program without sharpening and than a program that makes new pickaxes instead and takes as many places of the backpack, for a craftsman with no branch of „Wydobycie” and for one with „Rozłupanie” on both sides; and a larger share than without sharpening with each branch of „Wydobycie” bought alone and in full, and with „Bogata żyła” and „Wytrzymałe narzędzia” in full together. The comparisons go by a script in `docs/task-cycles/piec-rzemieslnika/trial/`, made from the one of the cycle of the ore, read with `git show 8b0b7309:docs/task-cycles/wydobycie-rzemieslnika/trial/compare.mjs` and the files `prepare.mjs`, `settings.mjs`, `suites.mjs`, `table.mjs` and `results.md` beside it. „Larger” as there: seeds 1–1000 cut at 4000 game minutes, at least 4 in 100 more; under that, seeds 1–4000 and 2 in 100. Change the least: first the program, then the map's densities and stocks, then the sword's, the furnace's and the tree's numbers, within the task's fixed prices, levels and times of „To do”; a time or a cost the task writes changes only with the reason in the results. Numbers of the present maps, of the pickaxe and of „Wydobycie” never change. A changed number changes its test here and is named in the report, since the entries that state it are corrected in slice 34. The two tables of the short check and the table of the comparisons stand in `trial/results.md`, with the time the check took; where a number the walk of slice 27 showed changed, its screenshot is made again. The two `no` that stop the merge and what follows them stand in the skill. The rules for heavy work hold: every larger batch, build of a copy or measurement goes through `python .runs/heavy/heavy.py -- <command>`, in the background, with at least 5 GB of memory free and at most 2 processes, or 6 processes with `--free 10` where at least 10 GB are free; it is waited for by a loop, not by a fixed sleep; never the full gate. From slice 28: the reference program `slopeFurnaceSword` needs more gear than the pickaxe and the hide carrier (a leather tunic, a fibre cap, fibre leggings); whether the instrument can gather all of it from earlier maps is not measured, and this slice measures or settles it (read `docs/task-cycles/piec-rzemieslnika/reports/executor-28-report.md`).
- **Change:** `docs/task-cycles/piec-rzemieslnika/trial/compare.mjs` · `docs/task-cycles/piec-rzemieslnika/trial/results.md` · `src/browser/sim/data/map-rows-furnace.ts` · `src/browser/sim/data/furnace.ts` · `src/browser/sim/data/items.ts` · `src/browser/sim/data/branches-of-furnace.ts` · `src/browser/sim/data/skills.ts` · `tests/sim/reference-programs.mjs` · `tests/sim/furnace-map.test.mjs` · `tests/sim/furnace-tree.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-balance-instrument.md` · `foundations/part_map.md:133-143` balance-tools · `guidelines/coding-content-data.md` · `docs/task-cycles/piec-rzemieslnika/task.md:38-38` To do, item 7 · `docs/task-cycles/piec-rzemieslnika/task.md:46-48` Acceptance criteria · `foundations/decisions.md:15010-15023` D-959 · `foundations/decisions.md:6775-6794` D-448 · `foundations/decisions.md:6752-6773` D-438 · `.claude/skills/loop2-balance/SKILL.md:583-633` The short check of a new or changed map · `.claude/skills/loop2-balance/SKILL.md:762-830` Threads, Where results go, Timing · Foundation entries, rows 5 and 20
- **Model:** strongest — the numbers of a new rule are found by many measurements
- **Risk:** none
- **Checks:** the short check: `npm run --silent balance -- progression --maps slopeFurnace --tuning-seeds 1-100`, with `--saved` and `--out` as the skill gives them · the comparisons of D-959 by `trial/compare.mjs` · `npm test -- tests/sim/furnace-map.test.mjs` · `npm test -- tests/sim/furnace-tree.test.mjs` · `npm test -- tests/sim/furnace-program.test.mjs` · `npm test -- tests/sim/sword.test.mjs`
- **Depends on:** Slice 29 · Foundation entries, rows 5 and 20

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 5 — Mapa z piecem wymaga też przetrwania określonego czasu. — D-997

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 5 — new: a map with a furnace asks for a time of survival too — entry D-997
- Foundation entries, row 20 — D-495 — the curve of the new skill — D-495

## Current ranges of the foundation entries (they hold over the ranges above)

- D-438: `foundations/decisions.md:6719-6741`
- D-448: `foundations/decisions.md:6742-6762`
- D-959: `foundations/decisions.md:15038-15052`

## Running things on this computer

Memory is short. Before any tests or build check that at least 5 GB is free; run tests in 6 processes where at least 10 GB is free, else in 2. `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>` (`--free 10` for 6 processes). Wait for a result by a loop, not by a fixed sleep. Never run the full gate (`npm test` with no file named) locally. One browser at a time, headless, with at least 6 GB free.

Where your section leaves the walk through the running product to slice 27, make no walk. Where your slice changes what a user sees and leaves no part of that walk to a later slice, make it as `.the-way/task-cycle/change/walkthrough.md` gives.

## Working copies (copied word for word)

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

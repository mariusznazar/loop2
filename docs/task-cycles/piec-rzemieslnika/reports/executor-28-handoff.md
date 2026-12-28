# Handoff: executor of slice 28

The person who requested this cycle delegated intermediate choices to the orchestrator; no answer of the
orchestrator is that person's approval.

- Worktree (work from its root): the repository's root, branch task/piec-rzemieslnika, base of your slice 0848d41d35ca443ea32a99cd61ebf947ded9ff59
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"
- Frozen task: `docs/task-cycles/piec-rzemieslnika/task.md`; plan: `docs/task-cycles/piec-rzemieslnika/plan.md` (read what your section's *Read* names, not the whole of either)
- Your report: `docs/task-cycles/piec-rzemieslnika/reports/executor-28-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-28/`
- `cycle.md` and the other files of the record directory that this handoff and your section do not name are not yours to read.
- Answers of step 4: trust boundary yes (saved game state; new picture files); irreversible operation no. No spec.

## Your section of the plan (copied word for word from `plan.md`)

### Slice 28 — the reference program of „Zbocze — stary piec”

- **Goal:** Names used in every slice: the furnace, „piec”, is `furnace`, its data `FURNACE`; „miecz” is the item `sword`; the skill „Praca przy piecu” is `furnaceWork`; the actions are „Idź — piec” `walkToFurnace`, „Rozpal — piec” `lightFurnace`, „Dołóż do pieca” `feedFurnace`, „Rozdmuchaj — piec” `rekindleFurnace` and „Przekuj” `reforge`; the conditions „Czas palenia pieca” `furnaceLeftBelow` and „Piec tutaj” `awayFromFurnace`; the map „Zbocze — stary piec” is `slopeFurnace`. `slopeFurnaceSword` is the reference program of the map for the craftsman, with its needs (gear and branches) beside the others: it walks to the furnace, lights it, feeds it, extracts 6 ore with a pickaxe from home, sharpens the pickaxe, makes the sword from a cord brought from home and stays alive for 240 minutes with one program; it lights the furnace only when the ore is there or keeps it burning, whichever solves more. The tables that name each program's map, archetype and needs get it. The overlay of the instrument takes `FURNACE` as it takes `CAMPFIRE`, so that the tuning can try its numbers. First failing test: the program solves its map on seeds the test names.
- **Change:** `tests/sim/reference-programs.mjs` · `balance/program-needs.mjs` · `balance/overlay.mjs` · `tests/sim/furnace-program.test.mjs` · `tests/balance/overlay.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-balance-instrument.md` · `foundations/part_map.md:133-143` balance-tools · `guidelines/coding-content-data.md` · `docs/task-cycles/piec-rzemieslnika/task.md:38-38` To do, item 7 · `docs/task-cycles/piec-rzemieslnika/task.md:30-30` To do, item 4 · `.claude/skills/loop2-balance/SKILL.md:255-430` What a reference program names, Writing one · `src/browser/sim/data/map-rows-ore.ts`
- **Model:** same — a program must play a new rule well
- **Risk:** none
- **Checks:** `npm test -- tests/sim/furnace-program.test.mjs` · `npm test -- tests/sim/rule-faults-reference.test.mjs` · `npm test -- tests/sim/program-world-reference.test.mjs` · `npm test -- tests/balance/overlay.test.mjs`
- **Depends on:** Slice 27

## Current ranges of the foundation entries (they hold over the ranges above)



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

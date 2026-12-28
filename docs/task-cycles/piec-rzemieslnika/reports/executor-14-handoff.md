# Handoff: executor of slice 14

The person who requested this cycle delegated intermediate choices to the orchestrator; no answer of the
orchestrator is that person's approval.

- Worktree (work from its root): the repository's root, branch task/piec-rzemieslnika, base of your slice 3cdfad09b2b79b6c1f584cd0eb2e484354423abc
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"
- Frozen task: `docs/task-cycles/piec-rzemieslnika/task.md`; plan: `docs/task-cycles/piec-rzemieslnika/plan.md` (read what your section's *Read* names, not the whole of either)
- Your report: `docs/task-cycles/piec-rzemieslnika/reports/executor-14-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-14/`
- `cycle.md` and the other files of the record directory that this handoff and your section do not name are not yours to read.
- Answers of step 4: trust boundary yes (saved game state; new picture files); irreversible operation no. No spec.

## Your section of the plan (copied word for word from `plan.md`)

### Slice 14 — the sword is made only at a burning furnace

- **Goal:** Names used in every slice: the furnace, „piec”, is `furnace`, its data `FURNACE`; „miecz” is the item `sword`; the skill „Praca przy piecu” is `furnaceWork`; the actions are „Idź — piec” `walkToFurnace`, „Rozpal — piec” `lightFurnace`, „Dołóż do pieca” `feedFurnace`, „Rozdmuchaj — piec” `rekindleFurnace` and „Przekuj” `reforge`; the conditions „Czas palenia pieca” `furnaceLeftBelow` and „Piec tutaj” `awayFromFurnace`; the map „Zbocze — stary piec” is `slopeFurnace`. „Wytwórz” of an item whose recipe names the furnace as its place of work (slice 7, the sword alone) starts only on the tile of the furnace that burns and has enough minutes: the furnace has enough minutes where its minutes left are at least the minutes of the work after the branches; a work that ends in the very minute the furnace goes out is done. Otherwise it does not start, uses nothing and says, in this order, „nie ma tu pieca”, „piec jest zimny” or „piec zgaśnie za wcześnie”, before a lack in the backpack. „Wprawne kucie” shortens the work, and the shortened time is the one compared. A sword made on a map that asks for it is marked as made there as every made piece is. First failing test: a furnace with one minute too few refuses, with exactly enough minutes the sword is made. Held too: a mage has the reason of the archetype; a sword counts in `madeHere` and one brought on the gear does not; no branch of „Wytwarzanie broni” changes it.
- **Change:** `src/browser/sim/furnace.ts` · `src/browser/sim/program.ts` · `src/browser/sim/landing.ts` · `tests/sim/forge.test.mjs` · `tests/sim/rule-faults.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-53` simulation · `docs/task-cycles/piec-rzemieslnika/task.md:30-30` To do, item 4 · `docs/task-cycles/piec-rzemieslnika/task.md:31-31` To do, item 5 · `docs/task-cycles/piec-rzemieslnika/task.md:71-71` Questions to settle, answers 1 a and 2 a · `foundations/decisions.md:6570-6600` D-136 · `foundations/decisions.md:9887-9908` D-380 · `src/browser/sim/made-here.ts` · `src/browser/sim/run.ts:120-215` startActivity · Foundation entries, rows 2, 4 and 23
- **Model:** same — it joins the furnace, the recipe and the time of the work
- **Risk:** none
- **Checks:** `npm test -- tests/sim/forge.test.mjs` · `npm test -- tests/sim/rule-faults.test.mjs` · `npm test -- tests/sim/craft-and-tend.test.mjs` · `npm test -- tests/sim/made-here.test.mjs` · `npm test -- tests/sim/order-making.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 13 · Foundation entries, rows 2, 4 and 23

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Piec trzeba rozpalić i podtrzymywać, a rzeczy z pieca powstają tylko przy palącym się; ruda idzie do nich wprost, bez osobnego żelaza. — D-994

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — new: the furnace must be lit and kept, its things are made only at a burning one, ore goes straight into them with no iron; lighting, fuel, burning, warmth and the refusals — entry D-994
- Foundation entries, row 4 — new: the sword — its ingredients, damage and blows, what acts on it and what does not — entry D-996
- Foundation entries, row 23 — D-380 — the order of the reasons at the furnace: the furnace first, then the lack in the backpack — D-380

## Current ranges of the foundation entries (they hold over the ranges above)

- D-136: `foundations/decisions.md:6537-6568`
- D-380: `foundations/decisions.md:9904-9932`
- `src/browser/sim/run.ts:120-215` is now about lines 121-221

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

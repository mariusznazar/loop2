# Handoff: executor of slice 29

The person who requested this cycle delegated intermediate choices to the orchestrator; no answer of the
orchestrator is that person's approval.

- Worktree (work from its root): the repository's root, branch task/piec-rzemieslnika, base of your slice a11b7f092223be1f56dbb1c871d085b5de0a06a3
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"
- Frozen task: `docs/task-cycles/piec-rzemieslnika/task.md`; plan: `docs/task-cycles/piec-rzemieslnika/plan.md` (read what your section's *Read* names, not the whole of either)
- Your report: `docs/task-cycles/piec-rzemieslnika/reports/executor-29-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-29/`
- `cycle.md` and the other files of the record directory that this handoff and your section do not name are not yours to read.
- Answers of step 4: trust boundary yes (saved game state; new picture files); irreversible operation no. No spec.

## Your section of the plan (copied word for word from `plan.md`)

### Slice 29 — the instrument makes a sword only on maps after the first with a furnace

- **Goal:** Names used in every slice: the furnace, „piec”, is `furnace`, its data `FURNACE`; „miecz” is the item `sword`; the skill „Praca przy piecu” is `furnaceWork`; the actions are „Idź — piec” `walkToFurnace`, „Rozpal — piec” `lightFurnace`, „Dołóż do pieca” `feedFurnace`, „Rozdmuchaj — piec” `rekindleFurnace` and „Przekuj” `reforge`; the conditions „Czas palenia pieca” `furnaceLeftBelow` and „Piec tutaj” `awayFromFurnace`; the map „Zbocze — stary piec” is `slopeFurnace`. Where a program names a sword and the character's stock holds its ingredients, the instrument makes it from the stock, for the mage and for the craftsman alike, only on a measured map that stands in the data after the first map whose data hold a furnace; on that map and on every map before it the sword is not made and the report says that it cannot be. The rule reads the place of work of the recipe and the order of the maps, and names neither the sword nor the map. The level of the maker is that of the craftsman's practice in „Praca przy piecu”, as for other made things. First failing test: on trial maps a mage's program with a sword gets one after the first furnace map and none on it nor before it. No program of the game names a sword today outside its own map, so no present count moves.
- **Change:** `balance/craftwork.mjs` · `balance/ore-things.mjs` · `tests/balance/craftwork.test.mjs` · `guidelines/coding-balance-instrument.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-balance-instrument.md` · `foundations/part_map.md:133-143` balance-tools · `docs/task-cycles/piec-rzemieslnika/task.md:40-42` To do, item 9 · `foundations/decisions.md:14857-14878` D-477 · `foundations/decisions.md:6752-6773` D-438 · `balance/extraction-stock.mjs` · `balance/character.mjs` · Foundation entries, row 33
- **Model:** same — a rule of the order of the maps in the count of a stock
- **Risk:** none
- **Checks:** `npm test -- tests/balance/craftwork.test.mjs` · `npm test -- tests/balance/extraction-stock.test.mjs` · `npm test -- tests/balance/ore-mark.test.mjs` · `npm test -- tests/balance/progression-archetype.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 28 · Foundation entries, row 33

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 33 — D-477 — the instrument makes a sword from the stock only on maps that stand after the first map with a furnace — D-477 — entry D-1001

## Current ranges of the foundation entries (they hold over the ranges above)

- D-438: `foundations/decisions.md:6719-6741`
- D-477: `foundations/decisions.md:14883-14905`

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

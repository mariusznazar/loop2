# Handoff: executor of slice 12

The person who requested this cycle delegated intermediate choices to the orchestrator; no answer of the
orchestrator is that person's approval.

- Worktree (work from its root): the repository's root, branch task/piec-rzemieslnika, base of your slice b71a96ced1e4e1d3a5dae7d66f2c06149a1639ee
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"
- Frozen task: `docs/task-cycles/piec-rzemieslnika/task.md`; plan: `docs/task-cycles/piec-rzemieslnika/plan.md` (read what your section's *Read* names, not the whole of either)
- Your report: `docs/task-cycles/piec-rzemieslnika/reports/executor-12-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-12/`
- `cycle.md` and the other files of the record directory that this handoff and your section do not name are not yours to read.
- Answers of step 4: trust boundary yes (saved game state; new picture files); irreversible operation no. No spec.

## Your section of the plan (copied word for word from `plan.md`)

### Slice 12 — „Rozpal — piec” and „Dołóż do pieca”

- **Goal:** Names used in every slice: the furnace, „piec”, is `furnace`, its data `FURNACE`; „miecz” is the item `sword`; the skill „Praca przy piecu” is `furnaceWork`; the actions are „Idź — piec” `walkToFurnace`, „Rozpal — piec” `lightFurnace`, „Dołóż do pieca” `feedFurnace`, „Rozdmuchaj — piec” `rekindleFurnace` and „Przekuj” `reforge`; the conditions „Czas palenia pieca” `furnaceLeftBelow` and „Piec tutaj” `awayFromFurnace`; the map „Zbocze — stary piec” is `slopeFurnace`. The refusals and the effects stand in the new file `src/browser/sim/furnace.ts`, called from `program.ts`, `run.ts` and `landing.ts`; the numbers from `src/browser/sim/data/furnace.ts` of slice 3, which is read first. „Rozpal — piec” on the tile of a furnace that does not burn: 5 minutes, 2 sticks and one use of the flint, whose shortening counts as at „Skrzesaj — ognisko”; the furnace then has 60 minutes left and no embers. „Dołóż do pieca — {opał}” at a burning furnace: one piece of fuel, its minutes added with no upper bound. No branch of „Krzesanie ognia” or of „Wytwarzanie ogniska” acts here: not on the minutes, the sticks, the flint's use, the fuel's minutes nor the time of feeding. Words of the refusals: „nie ma tu pieca”, „piec jest zimny”, „piec zgaśnie za wcześnie”, „piec już się pali” and „piec nie trzyma żaru”; the first of them that holds stands before a lack in the backpack, sticks before the flint, in the words of the campfire. A cold furnace is not fed: „piec jest zimny”. The price of each names what it uses. A campfire can be made, lit and fed on the same tile, and „Ciepły posiłek” works at the campfire alone. First failing test: a craftsman with every rank of the two trees lights and feeds a furnace in the plain numbers. The archetype that may do it follows from the skill of slice 13. A lighting at embers leaves `emberMinutesLeft` 0, since the strict load refuses embers beside a furnace that burns (slice 4).
- **Change:** `src/browser/sim/furnace.ts` · `src/browser/sim/program.ts` · `src/browser/sim/landing.ts` · `src/browser/sim/run.ts` · `src/browser/sim/data/items.ts` · `tests/sim/furnace-fire.test.mjs` · `guidelines/coding-simulation-module.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-53` simulation · `docs/task-cycles/piec-rzemieslnika/task.md:29-29` To do, item 3 · `foundations/decisions.md:9887-9908` D-380 · `foundations/decisions.md:15177-15194` D-451 · `foundations/decisions.md:7644-7659` D-560 · `foundations/decisions.md:7378-7423` D-63 · `src/browser/sim/tools.ts` · `src/browser/sim/data/items.ts:755-792` the flint and the verbs it serves · Foundation entries, rows 2, 13, 14, 22 and 23
- **Model:** same — the first working rules of the furnace
- **Risk:** none
- **Checks:** `npm test -- tests/sim/furnace-fire.test.mjs` · `npm test -- tests/sim/flint.test.mjs` · `npm test -- tests/sim/campfire.test.mjs` · `npm test -- tests/sim/warm-meal.test.mjs` · `npm test -- tests/sim/dismantle.test.mjs` · `python -B -m unittest tests.quality.test_function_and_file_size` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 11 · Foundation entries, rows 2, 13, 14, 22 and 23

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Piec trzeba rozpalić i podtrzymywać, a rzeczy z pieca powstają tylko przy palącym się; ruda idzie do nich wprost, bez osobnego żelaza. — D-994

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — new: the furnace must be lit and kept, its things are made only at a burning one, ore goes straight into them with no iron; lighting, fuel, burning, warmth and the refusals — entry D-994
- Foundation entries, row 13 — D-560 — the flint lights the furnace too, without the branches of „Krzesanie ognia” — D-560
- Foundation entries, row 14 — D-451 — one use of the flint at „Rozpal — piec” — D-451
- Foundation entries, row 22 — D-363 — the prices of the new actions — D-363 — entry D-999
- Foundation entries, row 23 — D-380 — the order of the reasons at the furnace: the furnace first, then the lack in the backpack — D-380

## Current ranges of the foundation entries (they hold over the ranges above)

- D-63: `foundations/decisions.md:7360-7406`
- D-380: `foundations/decisions.md:9904-9932`
- D-451: `foundations/decisions.md:15220-15240`
- D-560: `foundations/decisions.md:7626-7646`
- `src/browser/sim/data/items.ts:755-792` is now about lines 801-838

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

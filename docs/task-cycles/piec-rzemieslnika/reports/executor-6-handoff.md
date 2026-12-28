# Handoff: executor of slice 6

The person who requested this cycle delegated intermediate choices to the orchestrator; no answer of the
orchestrator is that person's approval.

- Worktree (work from its root): the repository's root, branch task/piec-rzemieslnika, base of your slice 7d0775c2e7471fa2de5194acd035bb822ab84e63
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"
- Frozen task: `docs/task-cycles/piec-rzemieslnika/task.md`; plan: `docs/task-cycles/piec-rzemieslnika/plan.md` (read what your section's *Read* names, not the whole of either)
- Your report: `docs/task-cycles/piec-rzemieslnika/reports/executor-6-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-6/`
- `cycle.md` and the other files of the record directory that this handoff and your section do not name are not yours to read.
- Answers of step 4: trust boundary yes (saved game state; new picture files); irreversible operation no. No spec.

## Your section of the plan (copied word for word from `plan.md`)

### Slice 6 — the first entry onto a map with a furnace and the first lighting of one reveal

- **Goal:** Names used in every slice: the furnace, „piec”, is `furnace`, its data `FURNACE`; „miecz” is the item `sword`; the skill „Praca przy piecu” is `furnaceWork`; the actions are „Idź — piec” `walkToFurnace`, „Rozpal — piec” `lightFurnace`, „Dołóż do pieca” `feedFurnace`, „Rozdmuchaj — piec” `rekindleFurnace` and „Przekuj” `reforge`; the conditions „Czas palenia pieca” `furnaceLeftBelow` and „Piec tutaj” `awayFromFurnace`; the map „Zbocze — stary piec” is `slopeFurnace`. Two revealing events stand in the data: the first game minute passed on a map whose data hold a furnace, and the first finished lighting of a furnace, by „Rozpal — piec” or „Rozdmuchaj — piec”. The Understanding holds the furnace among its items beside the campfire, by the identifier of `FURNACE`, whose `revealedBy` is the first event; game time stops as at each discovery. The strict load, the carrying and the completed Understanding know the furnace as they know the campfire. Slices 7 and 9 name the events in the data of the sword, the actions and the conditions: the furnace, „Idź — piec”, „Rozpal — piec” and the two conditions come with the first entry; „Dołóż do pieca” and the sword with the first lighting; the tree comes with „Rozpal — piec” and its branch actions with the tree (D-195). First failing test: the first minute on a map composed in the test with a furnace brings the furnace into the Understanding and stops the time once, and a map without one brings nothing; a furnace of the run before and after a lighting gives the second event.
- **Change:** `src/browser/sim/data/revelations.ts` · `src/browser/sim/data/furnace.ts` · `src/browser/sim/revealing-events.ts` · `src/browser/sim/understanding.ts` · `src/browser/sim/completed-understanding.ts` · `src/browser/sim/carried-save.ts` · `src/browser/sim/saved-game.ts` · `src/browser/sim/types.ts` · `tests/sim/furnace-discovery.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-53` simulation · `guidelines/coding-content-data.md` · `docs/task-cycles/piec-rzemieslnika/task.md:43-43` To do, item 10 · `foundations/decisions.md:9027-9059` D-118 · `foundations/decisions.md:9129-9197` D-121 · `foundations/decisions.md:9354-9405` D-128 · `foundations/decisions.md:8438-8452` D-195 · `src/browser/sim/saved-game.ts:396-440` DISCOVERABLE_ITEMS and the Understanding · Foundation entries, rows 9 and 10
- **Model:** same — it touches the saved Understanding in three places
- **Risk:** trust boundary — the saved game, `src/browser/sim/saved-game.ts` and `src/browser/sim/carried-save.ts`
- **Checks:** `npm test -- tests/sim/furnace-discovery.test.mjs` · `npm test -- tests/sim/discovery.test.mjs` · `npm test -- tests/sim/completed-understanding.test.mjs` · `npm test -- tests/sim/carried-save.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 5 · Foundation entries, rows 9 and 10

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 9 — D-118 — the first entry onto a map among what reveals — D-118
- Foundation entries, row 10 — D-121 — what the first entry onto a map with a furnace and the first lighting of a furnace bring — D-121 — entry D-998

## Current ranges of the foundation entries (they hold over the ranges above)

- D-118: `foundations/decisions.md:9022-9056`
- D-121: `foundations/decisions.md:9125-9196`
- D-128: `foundations/decisions.md:9352-9404`
- D-195: `foundations/decisions.md:8404-8419`
- `src/browser/sim/saved-game.ts:396-440` is now about lines 397-441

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

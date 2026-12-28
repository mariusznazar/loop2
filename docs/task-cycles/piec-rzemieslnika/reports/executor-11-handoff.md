# Handoff: executor of slice 11

The person who requested this cycle delegated intermediate choices to the orchestrator; no answer of the
orchestrator is that person's approval.

- Worktree (work from its root): the repository's root, branch task/piec-rzemieslnika, base of your slice 58b6e0fd3c582c2ad860e6a380163e736940e706
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"
- Frozen task: `docs/task-cycles/piec-rzemieslnika/task.md`; plan: `docs/task-cycles/piec-rzemieslnika/plan.md` (read what your section's *Read* names, not the whole of either)
- Your report: `docs/task-cycles/piec-rzemieslnika/reports/executor-11-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-11/`
- `cycle.md` and the other files of the record directory that this handoff and your section do not name are not yours to read.
- Answers of step 4: trust boundary yes (saved game state; new picture files); irreversible operation no. No spec.

## Your section of the plan (copied word for word from `plan.md`)

### Slice 11 — „Idź — piec” walks to the furnace

- **Goal:** Names used in every slice: the furnace, „piec”, is `furnace`, its data `FURNACE`; „miecz” is the item `sword`; the skill „Praca przy piecu” is `furnaceWork`; the actions are „Idź — piec” `walkToFurnace`, „Rozpal — piec” `lightFurnace`, „Dołóż do pieca” `feedFurnace`, „Rozdmuchaj — piec” `rekindleFurnace` and „Przekuj” `reforge`; the conditions „Czas palenia pieca” `furnaceLeftBelow` and „Piec tutaj” `awayFromFurnace`; the map „Zbocze — stary piec” is `slopeFurnace`. „Idź — piec” takes a step towards the tile of the furnace as „Idź — ognisko” does towards a campfire, from the first minute on and over tiles not revealed; on its tile it does not start, with a reason in the way „Idź — ognisko” gives one there, and on a map without a furnace it is refused „nie ma tu pieca”. „Długi krok” of „Eksploracja” shortens „Idź — piec” as it shortens „Idź — ognisko”. The saved activity holds the target tile of its step as the other walks do. First failing test, on a map composed in the test: a character walks from the entrance to a furnace on a tile not revealed.
- **Change:** `src/browser/sim/run.ts` · `src/browser/sim/program.ts` · `src/browser/sim/saved-game.ts` · `src/browser/sim/data/skills.ts` · `tests/sim/furnace-walk.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-53` simulation · `guidelines/coding-saved-game.md` · `docs/task-cycles/piec-rzemieslnika/task.md:28-28` To do, item 2 · `foundations/invariants.md:375-384` walk-feasibility · `src/browser/sim/saved-game.ts:388-398` MOVES · `src/browser/sim/program.ts:474-512` walkTarget and campfireTarget · Foundation entries, row 1
- **Model:** same — raised by the orchestrator: the slice reads close to the window of the cheaper model
- **Risk:** trust boundary — the saved game, `src/browser/sim/saved-game.ts`
- **Checks:** `npm test -- tests/sim/furnace-walk.test.mjs` · `npm test -- tests/sim/walk-feasibility.test.mjs` · `npm test -- tests/sim/walk-target.test.mjs` · `npm test -- tests/sim/campfire.test.mjs` · `python -B -m unittest tests.quality.test_function_and_file_size` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 10 · Foundation entries, row 1

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Piec stoi na stałym kafelku mapy i gracz widzi go od wejścia, bez odkrywania. — D-993

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — new: a furnace stands on one fixed tile of its map, the same in every map run, and the player sees it from the entry without revealing the tile — entry D-993

## Current ranges of the foundation entries (they hold over the ranges above)

- invariant walk-feasibility: `foundations/invariants.md:375-385`
- `src/browser/sim/program.ts:474-512` is now about lines 486-524
- `src/browser/sim/saved-game.ts:388-398` is now about lines 387-397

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

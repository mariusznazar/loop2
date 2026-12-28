# Handoff: executor of slice 21

The person who requested this cycle delegated intermediate choices to the orchestrator; no answer of the
orchestrator is that person's approval.

- Worktree (work from its root): the repository's root, branch task/piec-rzemieslnika, base of your slice 82b358c8c4911c49a54b76ef639b4bfaa09ed2b9
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"
- Frozen task: `docs/task-cycles/piec-rzemieslnika/task.md`; plan: `docs/task-cycles/piec-rzemieslnika/plan.md` (read what your section's *Read* names, not the whole of either)
- Your report: `docs/task-cycles/piec-rzemieslnika/reports/executor-21-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-21/`
- `cycle.md` and the other files of the record directory that this handoff and your section do not name are not yours to read.
- Answers of step 4: trust boundary yes (saved game state; new picture files); irreversible operation no. No spec.

## Your section of the plan (copied word for word from `plan.md`)

### Slice 21 — the figure works at the furnace

- **Goal:** Names used in every slice: the furnace, „piec”, is `furnace`, its data `FURNACE`; „miecz” is the item `sword`; the skill „Praca przy piecu” is `furnaceWork`; the actions are „Idź — piec” `walkToFurnace`, „Rozpal — piec” `lightFurnace`, „Dołóż do pieca” `feedFurnace`, „Rozdmuchaj — piec” `rekindleFurnace` and „Przekuj” `reforge`; the conditions „Czas palenia pieca” `furnaceLeftBelow` and „Piec tutaj” `awayFromFurnace`; the map „Zbocze — stary piec” is `slopeFurnace`. The figure goes to the furnace, whose place on the scene is `SCENE_FURNACE` (slice 18), faces it and works there at „Rozpal — piec”, „Dołóż do pieca”, „Rozdmuchaj — piec”, „Przekuj — miecz” and „Wytwórz — miecz”; „Wytwórz” of any other thing stays where it is today. Movements: `walkToFurnace` plays the walk of „Idź — ognisko”; `lightFurnace` the movement `strikeOverHearth`; `rekindleFurnace` and `feedFurnace` `feedFire`; `reforge` the movement and the hammer of „Wytwórz”. An action that takes pieces out of the backpack or puts pieces in counts as such on the scene. First failing test: the goal of a craftsman who lights the furnace is the place at it. No map holds a furnace before slice 27, so the running product does not show this change yet: slice 27 walks it, for the requirements To do, item 8. Three leftovers of slice 20: the burning furnace of the drawings page casts its light as in the game (`ownLight` on the burning sprite of `furnaceGroup` in `src/browser/drawings/drawings-list.ts`, D-600, with a check); the layers of the scene in `guidelines/styleguide-browser-view.md` name the furnace between the props and the campfire; the module comments of `src/browser/view/stage-things.ts` and `scene-depth.ts` name it too.
- **Change:** `src/browser/view/scene-actions.ts` · `src/browser/view/scene-gathering.ts` · `src/browser/view/scene-movement.ts` · `src/browser/sim/data/movements-doings.ts` · `tests/view/furnace-work.test.mjs` · `tests/view/doing-movements.test.mjs` · `src/browser/drawings/drawings-list.ts` · `guidelines/styleguide-browser-view.md` · `src/browser/view/stage-things.ts` · `src/browser/view/scene-depth.ts`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-35` browser-view · `docs/task-cycles/piec-rzemieslnika/task.md:39-39` To do, item 8 · `foundations/decisions.md:14629-14654` D-720 · Foundation entries, row 32
- **Model:** same — raised by the orchestrator: the slice reads close to the window of the cheaper model
- **Risk:** none
- **Checks:** `npm test -- tests/view/furnace-work.test.mjs` · `npm test -- tests/view/action-coverage.test.mjs` · `npm test -- tests/view/doing-movements.test.mjs` · `npm test -- tests/view/scene-extraction.test.mjs`
- **Depends on:** Slice 20 · Foundation entries, row 32

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 32 — D-720 — the movements of the actions at the furnace — D-720

## Current ranges of the foundation entries (they hold over the ranges above)

- D-600: `foundations/decisions.md:6090-6108`
- D-720: `foundations/decisions.md:14653-14681`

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

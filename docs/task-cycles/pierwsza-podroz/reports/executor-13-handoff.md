# Handoff — slice 13 (executor)

You act on the delegation of the person who requested this cycle. Never label an answer as that person's approval.

- You make: a slice, or the retry of a slice — Slice 13.
- Worktree (work from its root and commit there, on its branch): .runs/slice-13
- Base of the slice: 41ecb9f1f4039cb010dbe628dcd2cee4517b77ca
- Your method: .the-way/task-cycle/change/SKILL.md (`make-change`). Read it whole; a file it names only when the step that names it comes.
- Frozen task: docs/task-cycles/pierwsza-podroz/task.md (read the passages below; the rest only where your slice needs it). Plan: docs/task-cycles/pierwsza-podroz/plan.md (your section is below; `task.md:...` ranges in it mean the frozen task).
- Spec: none. Answers of the start: trust boundary yes (the saved game: `src/browser/sim/saved-game.ts` and the `carried-*.ts` readers; the page address: `src/browser/view/screen-address.ts`), irreversible operation no.
- Report: docs/task-cycles/pierwsza-podroz/reports/executor-13-report.md. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: .runs/slice-13/.runs/executor-13/
- Do not read cycle.md or the other files of the record directory that this handoff does not name.
- New decision numbers D-1470 to D-1489 belong to this task. A new saved-game version is the next number of this branch (the plan's *Choices*).

## Limits of this computer

- Run focused test files only. Never run the whole `npm test`, nor the whole `tests/sim` or `tests/view`, and no full gate; whole runs are ordered in CI by the orchestrator.
- `node_modules` of this worktree is a junction to the task worktree's. Do not run `npm ci`, and never delete it, recursively or otherwise; the orchestrator removes the link.
- Before tests or a build check that at least 5 GB of memory is free; run tests in at most 2 processes (`LOOP2_INVARIANT_PROCESSES=2`). Several slices run beside yours.
- `tests/quality` and any larger pack of tests go in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`; wait for a result by a loop on the condition, not by a fixed sleep.
- Break code on purpose only with the test that is to catch it. No browser unless your slice's walk asks for one (this plan leaves the walks to Slice 25).
- Do not push and do not merge.

## Your section of the plan

### Slice 13 — The scene is kept and drawn for a journey

- **Goal:** The host, the memory and the view of the scene take a journey: a start and a „Restart” of a journey begin the scene anew as those of a map run do, a step into another land loads and draws its landscape at once, and a return or a death ends the scene with its moment. Another character's map run seen after the journey never shows what the memory held of the journey. The module reads the run through `shownRun` and `mapRun` of `outing.ts`, and a parameter that takes a map run takes a `ShownRun`; its branch for a journey stands only where data of a map were read. Nothing changes on a map. Slice 25 walks it in the running game. The host takes the map of the scene from `sceneMapOf(run)` of `map-landscape.ts` (Slice 12) in place of `run.mapId`, in `drawing.follow` and `deps.readLook`.
- **Change:** `src/browser/view/scene-host.ts` ·
  `src/browser/view/scene-memory.ts` ·
  `src/browser/view/scene-view.tsx` ·
  `tests/view/journey-scene-host.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `src/browser/view/scene-memory.ts:295-420` mageMoved, lyingOf ·
  `src/browser/view/scene-memory.ts:640-800` momentAfter and the reading of a state ·
  `src/browser/view/map-landscape.ts` ·
  `docs/task-cycles/pierwsza-podroz/task.md:54-54` To do 6
- **Model:** same — the class below the orchestrator is the smallest model, and the slice reads over 80 000 tokens under long guidelines before it changes several files
- **Risk:** none
- **Checks:** `npm test -- tests/view/journey-scene-host.test.mjs` ·
  `npm test -- tests/view/scene-host.test.mjs` ·
  `npm test -- tests/view/scene-memory.test.mjs` ·
  `npm test -- tests/view/scene-view.test.mjs`
- **Depends on:** Slice 12
- **Can run beside:** Slices 3, 5–11, 14–21, 23

## Passages of the task that your section names

task.md lines 54-54:

6. **Tło sceny** to gotowe tło rodzaju miejsca „las”, „Pustkowie” albo „Martwa strefa”, zależnie od krainy kafelka postaci, z układem, porą dnia i pogodą pierwszej mapy tego rodzaju w danych. Na granicy zmienia się od razu, w chwili wejścia na kafelek. Ciepła passy nie ma; po powrocie scena kończy się tak jak po rozwiązaniu mapy, z pełnym złotem, a po śmierci jak po śmierci na mapie.

## Current ranges of the decisions your section names (in your worktree; they replace the plan's ranges)

none

## Working copies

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

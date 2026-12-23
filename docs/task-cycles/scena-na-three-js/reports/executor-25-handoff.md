# Handoff: executor of slice 25 — task "Scena na three.js"

You make one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the cycle; questions go to the orchestrator, never to a human.

- Worktree (work from its root): 
- Method: `.the-way/task-cycle/change/SKILL.md` — your variant is "a slice, or the retry of a slice". Read it whole, and a file it names only when the step or variant that names it comes.
- Frozen task `.runs/task-cycles/scena-na-three-js/task.md`, spec `spec.md` and plan `plan.md` beside it: read of them what your section's *Read* names (copied below) and no more than you need.
- Slice base: c09a21b4, branch task/scena-na-three-js. Task base: 32172129.
- Report: `.runs/task-cycles/scena-na-three-js/reports/executor-25-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/executor-25/`
- You do not read `cycle.md` or other files of the record directory beyond those named here.

## Limits on checks

- Run the focused checks of your section. Never run the full gate (`npm test` with no file) or the balance measurement `progression`.
- Node tests may run in the background without asking, one run at a time. Long runs go in the background.
- The trial `(the trial's worktree)` is not saved in git: read only, change and delete nothing there, run nothing that writes there.
- Another session of this computer may run its own start of the game or its tests; stop no process you did not start.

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

## Your section of the plan

### Slice 25 — the frame has a size, and no picture lies behind it

- **Goal:** The one background picture leaves the scene's data and its description: `SCENE` in `src/browser/sim/data/scene.ts` gives the width and height of the frame, 336 × 152, and every file that took them from the picture takes them there. Comments that speak of CSS, of the browser giving the place, or of the picture behind follow the code. No behaviour changes. The cases of `tests/view/scene-picture.test.mjs` on the background and on the files the data name follow: the still picture is still one of the files the test ties to `assets/sprites/`.
- **Change:** `src/browser/sim/data/scene.ts` · `src/browser/view/scene-picture.ts` · `src/browser/view/scene-archetype.ts` · `src/browser/view/scene-timeline.ts` · `tests/view/scene-picture.test.mjs` · `tests/view/scene-archetype.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `tests/view/scene-picture.test.mjs:1-54` imports · `tests/view/scene-picture.test.mjs:255-267` the case of the background · `tests/view/scene-picture.test.mjs:568-613` the case of the files the data name · `guidelines/testing.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-picture.test.mjs` · `npm test -- tests/view/scene-archetype.test.mjs` · `npm test -- tests/view/scene-timeline.test.mjs` · `npm test -- tests/view/world-area.test.mjs` · `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change* · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 24

## Current ranges, where they differ from the plan's

- `tests/view/scene-picture.test.mjs:1-62` imports (the plan gives 1-54)
- `tests/view/scene-picture.test.mjs:263-274` the case of the background (the plan gives 255-267)
- `tests/view/scene-picture.test.mjs:575-622` the case of the files the data name (the plan gives 568-613)

## Foundation entries of your *Read*

none

## Passages of the task, spec and plan your *Read* names, word for word

none

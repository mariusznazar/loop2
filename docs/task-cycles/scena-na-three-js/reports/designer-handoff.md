# Handoff: designer of the spec — task "Scena na three.js"

You write the spec of one task in a the-way task cycle. The person who requested the cycle delegated intermediate choices to the cycle; questions go to the orchestrator, never to a human.

- Worktree (work from its root): 
- Method: `.the-way/task-cycle/spec/SKILL.md` — read it whole; you are the designer (not its reviewer). Read a file it names only when the step that names it comes.
- Frozen task (read whole): `.runs/task-cycles/scena-na-three-js/task.md`. Base commit 32172129, branch task/scena-na-three-js.
- Spec to write: `.runs/task-cycles/scena-na-three-js/spec.md`
- Report: `.runs/task-cycles/scena-na-three-js/reports/designer-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/designer/`
- You do not read `cycle.md` or other files of the record directory beyond those named here.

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

## The open choices the spec settles

1. What the three.js canvas draws and what stays a page element over it (the plaque's words and icons keep a size of their own, D-349 and D-320; the order of layers is D-315 and D-322).
2. How the automated tests check what the scene shows (who stands where, which frame, when a moment ends, what is seen where nothing can draw) in an environment that draws nothing, without a test switch in the game, and without any hidden element of the old scene (To do 16, 17).
3. The life of the canvas between entries of the screen of a map run (at most one canvas; no flicker).
4. The split of the scene code into files, so that later tasks (landscapes, blow-by-blow fight, gathering per resource, other actions) change different files; limits of D-425.
5. The geometry of the forest in perspective: where the trees stand, how the one place of the far-things scale works (To do 5), that no tree covers a figure, fire or prop at either size and with cropped sides, and how the still picture is produced from the same data (To do 12).
6. The delay before the one retry of the missing pictures, and how loss and regain of drawing, a failure of the scene's own code and the end-of-run window's wait for the effect behave (To do 11, 13, 14).
7. Light, tint, fog, shadows, glow and blur, with the token file as the source of colours and strengths (To do 7–10); how the frost contrast is measured again and how the luminance bound of To do 8 is measured.

Settle what the task leaves open and no more; do not widen the task.

## The trial, to look at only

`(the trial's worktree)`, files `src/browser/view/stage*.ts` and `scene-stage.tsx`; screenshots `.runs/shots/full-1440-1.png` and `switch-flat.png` there. Its code is an example to look at, not the game's code. The directory is not saved in git: read only, change and delete nothing in it, and run nothing that writes there. The task's *Context* lists what not to carry over. Measurements of the library: `(the main checkout)/.runs/technology/scene-drawing.md`. The forest's picture files of the predecessor game: `(the predecessor game's repository)/public/sprites/` (read only).

## Foundation and guidelines to read

- Decisions, each whole, in `foundations/decisions.md`: D-03, D-04, D-18, D-43, D-87, D-88, D-122, D-252, D-263, D-270, D-271, D-314, D-315, D-316, D-317, D-318, D-319, D-320, D-321, D-322, D-323, D-349, D-364, D-365, D-366, D-367, D-371, D-372, D-373, D-396, D-407, D-415, D-417, D-425, D-532, D-540, D-541. The task's *Decisions in play* gives the new wordings this task makes true.
- Part map `foundations/part_map.md`: the parts browser-view, simulation, build-tools, agent-workflow.
- Invariants in `foundations/invariants.md`: browser-view-framework, browser-view-token-values, sprite-file-content, sprite-credits, loop2-container-sprites, design-token-contrast, design-token-sources, application-build-output, uncaught-failure-game-state, function-and-file-size, cross-part-imports.
- Glossary `foundations/glossary.md`.
- Guidelines, each whole: `guidelines/styleguide-browser-view.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-content-data.md`, `guidelines/testing.md`; `src/browser/AGENTS.md`.

## Boundaries

You write no code and run no test. Never run the full gate (`npm test`) or the balance measurement. Another cycle runs in parallel on branch task/zapisy-miedzy-wersjami (save version 26); its worktree is not yours.

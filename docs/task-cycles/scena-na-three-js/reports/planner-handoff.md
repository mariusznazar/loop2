# Handoff: planner — task "Scena na three.js"

You divide one task of a the-way cycle into slices. The person who requested the cycle delegated intermediate choices to the cycle; questions go to the orchestrator, never to a human.

- Worktree (work from its root): 
- Method: `.the-way/task-cycle/plan/SKILL.md` — read it whole. Read a file it names only when the step that names it comes.
- Frozen task (read whole): `.runs/task-cycles/scena-na-three-js/task.md`. Base commit 32172129, branch task/scena-na-three-js.
- Reviewed spec (read whole): `.runs/task-cycles/scena-na-three-js/spec.md`, with the designer's probe and layout pictures in `reports/` that it names (`designer-forest-wall-*.png`, `designer-geometry-probe.mjs`).
- Plan to write: `.runs/task-cycles/scena-na-three-js/plan.md`, size report `plan-size.md` beside it.
- Report: `.runs/task-cycles/scena-na-three-js/reports/planner-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/planner/`
- You do not read `cycle.md` or other files of the record directory beyond those named here.
- The move of the pin carried no check: the pin does not move.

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

## Facts that bear on the plan

- Answers at the start: the change touches a trust boundary (new files under `assets/sprites/**`; three.js and its types in `/package-lock.json`); no operation that cannot be undone.
- Strongest class available: opus; the default class of an executor is one below it.
- Two notes of the spec's reviewer: importing a PNG in `main.ts` (the still picture inside `main.js`) needs a type declaration and a loader setting in `scripts/build.mjs`, neither named by the spec and nobody has tried it — put it in an early slice; in the designer's layout the least visible tree shows 12%, close to the limit, and nobody has checked that the discovery plaques do not overlap the badge.
- Holding the browser's clock is unproved on this scene: try it in the first slice that draws.
- Another cycle runs in parallel on branch task/zapisy-miedzy-wersjami (about 145 files, save version 26), and whoever merges second merges `main`. Project 3 may add actions in `src/browser/view/scene-picture.ts`: move things out of that file early and in one commit.
- A merge into `main` deploys the game at once, so the request as a whole leaves the game playable on every map.
- Checks of a slice are focused tests only. No slice runs `npm test` or the balance measurement; the full gate is the CI run on the request. Node tests may run in the background without asking, one run at a time; long runs go in the background.
- The walk in a real browser needs a browser that draws with the graphics card (task To do 17).

## Foundation and guidelines

Decisions, invariants, part map and glossary as the frozen task's *Decisions in play* and the spec's *Foundation entries* name; guidelines, read whole when a slice needs them: `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-content-data.md`, `guidelines/coding-node-script.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`; `src/browser/AGENTS.md`; the skills `.claude/skills/loop2-play/SKILL.md` and `.claude/skills/loop2-scene-art/SKILL.md`. Invariants in `foundations/invariants.md`: browser-view-framework, browser-view-token-values, sprite-file-content, sprite-credits, loop2-container-sprites, design-token-contrast, design-token-sources, application-build-output, uncaught-failure-game-state, function-and-file-size, cross-part-imports.

The trial `(the trial's worktree)` is an example to look at only: it is not saved in git — read only, change and delete nothing there.

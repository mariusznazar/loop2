# Handoff — slice 12

You are dispatched by the task cycle of the-way; the user delegated intermediate choices to the orchestrator.

- Worktree (work only here): . — branch task/ruch-osobno-od-rysunku. Your slice's base: 27cbccff. Merge commits of task/strona-przegladu-rysunkow on the branch are another task's work.
- Method: .the-way/task-cycle/change/SKILL.md, read whole; your variant: "a slice, or the retry of a slice" (it names task-cycle/change/slice.md).
- Below is your section of the plan, word for word, with today's ranges of the decisions. Read what its *Read* names. Task, spec and plan are in .runs/task-cycles/ruch-osobno-od-rysunku/ (task.md, spec.md, plan.md); do not read cycle.md or other files there beyond those named.
- Where the root AGENTS.md asks for the styleguide whole, your *Read* names the part meant; a guideline file not named there is not needed.
- Report path: .runs/task-cycles/ruch-osobno-od-rysunku/reports/slice-12-report.md
- Task 2 is merged into this branch up to its current head; line ranges may have moved: find passages by their names. tests/png-check.test.mjs fails the size test on task 2's own head; that is not yours.
- Stage files by explicit paths, never `git add -A`; temporary files only under your directory.
- Your directory for working copies: .runs/executor-12/
- Memory on this machine is scarce: Node tests at most 3 processes at once (--test-concurrency=3), never the full gate (CI runs it); a command killed for lack of memory is not a test failure, rerun it later; a browser only where your Goal asks, one at a time, with at least 6 GB free, closed at once.

### Slice 12 — the page's stage draws a cell of a described movement

- **Goal:** This slice starts only once the branch holds task 2's page, its server and the checks of its builds, committed on task 2's branch and merged into this one; where the names in the merged code differ from those given here, the merged code holds. `src/browser/drawings/drawing-unit.ts` draws a cell of a described movement: it gives the stage of the game two things of layers, the figure facing right and the figure facing left, composed by `src/browser/view/scene-figure.ts` for the image that the row's rhythm gives, each in its own place of the crop. The form of the cell comes from `src/browser/drawings/movement-rows.ts` and `src/browser/drawings/drawings-list.ts`, changed in the slice before; the agent reads both. The cell is drawn again only when its image changes, moves while more than one image follows, and stands under reduced motion. The other cells are drawn as before. No row of the page holds such a cell yet; the trial of Slice 13 is the first, and that slice takes the walk, with item 4 of the task's To do.
- **Change:** `src/browser/drawings/drawing-unit.ts` · `tests/view/drawings-unit.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:12-20` Words used below, in Intent · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:55-70` 1. The scene composes a figure from several pictures · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:225-242` 9. The page shows every described movement by itself · `.runs/task-cycles/ruch-osobno-od-rysunku/task.md:45-49` To do, item 4 · `tests/view/drawings-modules.mjs` · `tests/view/scene-surroundings-fixture.mjs` · `src/browser/drawings/motion.ts` · `src/browser/drawings/drawings-list.ts` · `foundations/decisions.md:6092-6110` D-600 · `foundations/decisions.md:12786-12865` D-349 · Foundation entries, row 2
- **Model:** cheaper
- **Risk:** none
- **Checks:** first failing cases in `npm test -- tests/view/drawings-unit.test.mjs`: the stage given both figures, the second mirrored; a new drawing at a change of the image and none without one; the still image under reduced motion · `npm test -- tests/view/drawings-list.test.mjs` · `npx eslint` and `npx prettier --check` over the changed code files · `npm run typecheck` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 5 · Slice 11

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — D-711 — how the scene draws a described movement — D-711

## Working copies (word for word from the cycle's rules)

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

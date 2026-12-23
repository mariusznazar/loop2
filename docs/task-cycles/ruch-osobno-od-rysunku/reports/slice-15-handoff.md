# Handoff — slice 15

You are dispatched by the task cycle of the-way; the user delegated intermediate choices to the orchestrator.

- Worktree (work only here): . — branch task/ruch-osobno-od-rysunku. Your slice's base: 31d1d0bb. Merge commits of task/strona-przegladu-rysunkow on the branch are another task's work.
- Method: .the-way/task-cycle/change/SKILL.md, read whole; your variant: "a slice, or the retry of a slice" (it names task-cycle/change/slice.md).
- Below is your section of the plan, word for word, with today's ranges of the decisions. Read what its *Read* names. Task, spec and plan are in .runs/task-cycles/ruch-osobno-od-rysunku/ (task.md, spec.md, plan.md); do not read cycle.md or other files there beyond those named.
- Where the root AGENTS.md asks for the styleguide whole, your *Read* names the part meant; a guideline file not named there is not needed.
- Report path: .runs/task-cycles/ruch-osobno-od-rysunku/reports/slice-15-report.md
- origin/main (with task 2) is merged into this branch; find passages by their names.
- Stage files by explicit paths, never `git add -A`; temporary files only under your directory.
- Your directory for working copies: .runs/executor-15/
- Memory on this machine is scarce: Node tests at most 3 processes at once (--test-concurrency=3), never the full gate (CI runs it); a command killed for lack of memory is not a test failure, rerun it later; a browser only where your Goal asks, one at a time, with at least 6 GB free, closed at once.

### Slice 15 — the parts' pictures and a movement's length stand once

- **Goal:** Two pieces of code that slice 11 repeated are merged, with no behaviour changed. `partPictures` in `src/browser/drawings/movement-rows.ts` repeats the listing of all pictures of the parts a figure draws apart in `src/browser/view/scene-pictures.ts` (near line 43): export it from the view and use it from the page, keeping the page's need of each file once. The length of a described movement, the sum of `beats × beatMs`, in `src/browser/drawings/motion.ts` repeats the same sum inside `movementImage` of `src/browser/view/scene-movement.ts`: export one function from the view and use it from both. The report of slice 11 (`.runs/task-cycles/ruch-osobno-od-rysunku/reports/slice-11-report.md`, *Repeats*) names both. A third repeat, named by slice 12 (`reports/slice-12-report.md`): composing a figure of the scene from `figureLayers` (the call, the throw on null, the object `{ ...place, ...frame, sink, layers }`) stands in `characterThing` of `src/browser/view/scene-timeline.ts` and in `figuresOf` of `src/browser/drawings/drawing-unit.ts`: give it one function in the view and use it from both. The page may use the view; the view never imports the page.
- **Change:** `src/browser/view/scene-pictures.ts` · `src/browser/view/scene-movement.ts` · `src/browser/drawings/movement-rows.ts` · `src/browser/drawings/motion.ts` · `src/browser/view/scene-figure.ts` · `src/browser/view/scene-timeline.ts` · `src/browser/drawings/drawing-unit.ts`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-pictures.test.mjs` · `npm test -- tests/view/scene-movement.test.mjs` · `npm test -- tests/view/drawings-list.test.mjs` · `npm test -- tests/view/drawings-motion.test.mjs` · `npx eslint` and `npx prettier --check` over the changed files · `npm run typecheck` · `npm run drawings -- --build-only` · `npm test -- tests/view/drawings-unit.test.mjs` · `npm test -- tests/view/scene-described-movement.test.mjs`
- **Depends on:** Slice 11 · Slice 12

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

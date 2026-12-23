# Handoff — slice 8

You are dispatched by the task cycle of the-way; the user delegated intermediate choices to the orchestrator.

- Worktree (work only here): . — branch task/ruch-osobno-od-rysunku. Your slice's base: 3a327d9e. Merge commits of task/strona-przegladu-rysunkow on the branch are another task's work.
- Method: .the-way/task-cycle/change/SKILL.md, read whole; your variant: "a slice, or the retry of a slice" (it names task-cycle/change/slice.md).
- Below is your section of the plan, word for word, with today's ranges of the decisions. Read what its *Read* names. Task, spec and plan are in .runs/task-cycles/ruch-osobno-od-rysunku/ (task.md, spec.md, plan.md); do not read cycle.md or other files there beyond those named.
- Where the root AGENTS.md asks for the styleguide whole, your *Read* names the part meant; a guideline file not named there is not needed.
- Report path: .runs/task-cycles/ruch-osobno-od-rysunku/reports/slice-8-report.md
- Task 2 changed how pictures of the scene are loaded (commit ed85ae6e, merged); read the code as it stands.
- Stage files by explicit paths, never `git add -A`.
- Your directory for working copies: .runs/executor-8/
- Memory on this machine is scarce: Node tests at most 3 processes at once (--test-concurrency=3), never the full gate (CI runs it); a command killed for lack of memory is not a test failure, rerun it later; a browser only where your Goal asks, one at a time, with at least 6 GB free, closed at once.

### Slice 8 — the scene loads part pictures only when its data need them

- **Goal:** The set of pictures the scene loads is derived from the data as decision 7 of the spec gives: today's set, and, where at least one play names a described movement, also the part pictures of every archetype and the picture of every thing that ends up in a hand. It comes from a function that takes the plays, the figures and the things as arguments, and from the one list of movements with what their hands hold, a function of `src/browser/view/scene-movement.ts` that the page's rows will use too. The figures and the things stand in `src/browser/sim/data/figures.ts`; both files are of earlier slices and are read too. With the data of today the set is the same as before this slice, file for file, so the game asks for nothing new.
- **Change:** `src/browser/view/scene-pictures.ts` · `tests/view/scene-pictures.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:12-20` Words used below, in Intent · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:198-205` 7. The game loads part pictures only when a movement of its data needs them · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:309-309` 12. What is tested, on the data · `.runs/task-cycles/ruch-osobno-od-rysunku/task.md:125-128` Questions carried to cycle · `foundations/decisions.md:14186-14202` D-552 · `foundations/decisions.md:299-328` D-18 · `tests/view/drawings-list.test.mjs` · Foundation entries, row 2
- **Model:** cheaper
- **Risk:** none
- **Checks:** first a failing `npm test -- tests/view/scene-pictures.test.mjs`: the set of today written out file by file; on plays written in the test, the parts of every archetype, the thing a play gives, the thing a movement brings itself and none that every play replaces · `npm test -- tests/view/drawings-list.test.mjs` · `npm test -- tests/view/scene-host.test.mjs` · `npx eslint` and `npx prettier --check` over the changed code files · `npm run typecheck`
- **Depends on:** Slice 1 · Slice 4 · Foundation entries, row 2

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

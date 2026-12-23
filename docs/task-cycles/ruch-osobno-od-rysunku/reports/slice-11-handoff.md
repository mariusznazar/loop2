# Handoff — slice 11

You are dispatched by the task cycle of the-way; the user delegated intermediate choices to the orchestrator.

- Worktree (work only here): . — branch task/ruch-osobno-od-rysunku. Your slice's base: a95edac8. Merge commits of task/strona-przegladu-rysunkow on the branch are another task's work.
- Method: .the-way/task-cycle/change/SKILL.md, read whole; your variant: "a slice, or the retry of a slice" (it names task-cycle/change/slice.md).
- Below is your section of the plan, word for word, with today's ranges of the decisions. Read what its *Read* names. Task, spec and plan are in .runs/task-cycles/ruch-osobno-od-rysunku/ (task.md, spec.md, plan.md); do not read cycle.md or other files there beyond those named.
- Where the root AGENTS.md asks for the styleguide whole, your *Read* names the part meant; a guideline file not named there is not needed.
- Report path: .runs/task-cycles/ruch-osobno-od-rysunku/reports/slice-11-report.md
- Task 2 is merged into this branch up to its current head: `frameAt` and `DEATH_REST_MS` moved from the view into src/browser/drawings/motion.ts, and the variants reader got stricter. Line ranges may have moved: find passages by their names.
- Stage files by explicit paths, never `git add -A`.
- Your directory for working copies: .runs/executor-11/
- Memory on this machine is scarce: Node tests at most 3 processes at once (--test-concurrency=3), never the full gate (CI runs it); a command killed for lack of memory is not a test failure, rerun it later; a browser only where your Goal asks, one at a time, with at least 6 GB free, closed at once.

### Slice 11 — the page's list has a row for every described movement

- **Goal:** This slice starts only once the branch holds task 2's page, its server and the checks of its builds, committed on task 2's branch and merged into this one; where the names in the merged code differ from those given here, the merged code holds. The list of drawings, a pure function of its data, takes the movements, the plays, the figures and the things too, and optionally a trial (a movement, its play, its things and its label). For each character it adds, after today's rows, one row for each described movement together with what its hands hold, in the order of the plays, and the trial's row last, labelled as a trial. The list of pairs comes from the function of `src/browser/view/scene-movement.ts` that the loading of pictures uses, and what a figure lacks from `src/browser/view/scene-figure.ts`. The label joins the names of the doings that share the row, with the target's name after „ · ” where the target's row made the difference, and with the way or the place where one play has both. A cell holds the figure twice, facing right and facing left, and loads all pictures of the figure and of its things; a variant's cell is the labelled gap, naming the part pictures that are missing. The rhythm of such a row gives the image by the time of the movement: one that repeats goes on, one that does not rests on its last image as a death does and starts again, and under reduced motion both stand on the still image; all cells share one clock. The rows are built in a new file beside `src/browser/drawings/drawings-list.ts`. The data of the game have no described movement, so the page shows no new row yet, and the drawing of such a cell is the next slice; Slice 13 shows the first row and takes the walk of it, with item 4 of the task's To do.
- **Change:** `src/browser/drawings/drawings-list.ts` · `src/browser/drawings/movement-rows.ts` · `src/browser/drawings/motion.ts` · `tests/view/drawings-list.test.mjs` · `tests/view/drawings-motion.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:12-20` Words used below, in Intent · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:198-205` 7. The game loads part pictures only when a movement of its data needs them · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:225-242` 9. The page shows every described movement by itself · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:310-310` 12. What is tested, on the page · `.runs/task-cycles/ruch-osobno-od-rysunku/task.md:45-49` To do, item 4 · `tests/view/drawings-modules.mjs` · `foundations/decisions.md:6092-6110` D-600 · `foundations/decisions.md:299-328` D-18 · `foundations/invariants.md:1467-1476` function-and-file-size · Foundation entries, rows 1 and 2
- **Model:** same — labels, shared rows, gaps and clocks meet in one list that tasks 6, 7 and 8 rely on unchanged
- **Risk:** none
- **Checks:** first failing cases in `npm test -- tests/view/drawings-list.test.mjs` (a movement added to the data given appears with no other change; one movement with two things gives two rows with two labels; two doings share a row; way and place told apart; a gap naming what is missing; every picture of the set to load is on the page, also with a play that names a described movement) and `npm test -- tests/view/drawings-motion.test.mjs` (repeat, rest, still image, one clock) · `npm test -- tests/view/drawings-page.test.mjs` · `npx eslint` and `npx prettier --check` over the changed code files · `npm run typecheck` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 8 · Slice 10

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Ruch postaci jest opisany w danych gry osobno od rysunku, więc jeden opis porusza każdą postacią, a nowa postać przejmuje go bez pisania ruchu od nowa. — D-710

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-710 — how a character's movement is described — D-710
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

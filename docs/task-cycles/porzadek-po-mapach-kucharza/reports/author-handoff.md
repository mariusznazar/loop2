# Handoff — author, the whole change as the one author

The person who requested this cycle has delegated the intermediate choices to the cycle; ask no human anything, and never label your own choice as a human's approval.

- Worktree (your root, work only here): the task's worktree — branch task/porzadek-po-mapach-kucharza, base c194ad0fa (current `main`).
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "the whole change as the one author". Read it whole.
- Foundation step: `.the-way/task-cycle/skill/foundation_step.md`.
- Task, frozen: `.runs/task-cycles/porzadek-po-mapach-kucharza/task.md`. Read it whole. No spec, no plan.
- Directory for working copies: `.runs/author/`.
- Report: `.runs/task-cycles/porzadek-po-mapach-kucharza/reports/author-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it to the file; if the write is refused, return the report whole as your answer. `cycle.md` and the other files of the record directory are not yours to read.

## Answers of the start of the cycle
- Trust boundary: no file the part map names as one is to change.
- Operation that cannot be undone: none.
- The first question carried to the cycle: `main` is still c194ad0fa, so no place named in "Context" has moved.

## What you read
- Decisions (`foundations/decisions.md`): D-376 (changes, settlement row 1), D-387, D-1027, D-1023, D-213, D-1352, D-242, D-554. Reach further as your method gives.
- Invariants (`foundations/invariants.md`): map-run-repeatability, simulation-randomness, simulation-isolation, program-closed-lists.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-content-data.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-balance-instrument.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`.
- `AGENTS.md`, `src/browser/AGENTS.md`, `.claude/skills/loop2-play/SKILL.md` (item 4 changes it, in both copies), and in `.claude/skills/loop2-balance/SKILL.md` the section "A rebuild of the simulation" where `coding-simulation-module.md` asks for a proof.

## Binding limits of this session (from the human who started the cycle)
- Never run the whole test set, nor the whole `tests/sim` or `tests/view` directories, on this computer: run only the test files that concern the change. The full run is CI on the request, which the orchestrator handles.
- Before every test run and build check that at least 5 GB of memory is free. Run tests in 2 processes. Wait for a result in a loop that checks for it, not with one fixed sleep.
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python <the shared queue script of the main checkout> -- <command>`.
- A sweep is split into parts of the seeds that run side by side.
- Break code on purpose only together with the one test that is to catch it.
- A browser: one at a time, only with at least 6 GB free, headless (no window). Acceptance criterion 6 is yours to prove on a running game by following your new instruction exactly; close the browser and end the start afterwards. A screenshot never goes into the record.
- Do not raise the save version (53). Parallel tasks in other worktrees change `conditions.ts` and raise the version themselves; touch in `conditions.ts` only what this task needs.
- A new decision, only if needed, takes a number from D-1620 to D-1624. Changing D-376 changes that entry.
- The repository is public: no path to, or title of, a private note of the author in the report, in commit messages or in any tracked file. Commit messages in English, in the form of the existing log; `git add` by path; do not push.
- A remark or question you would put to a human goes into your report.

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

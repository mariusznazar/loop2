# Handoff: the one author of the change

The person who requested this cycle has delegated intermediate choices to the orchestrator.

- Worktree (work only here, from its root): `the task's worktree`
- Branch: `task/porzadek-po-mapie-z-miesem`; base `3e171456c435c094cba5bc196829e1e0f435fd61`, which is `origin/main` — nothing entered `main` after the commit the task's "Context" was read on.
- Method: `.the-way/task-cycle/change/SKILL.md`, variant **the whole change as the one author**. The-way is the submodule `.the-way`.
- Frozen task (read whole): `.runs/task-cycles/porzadek-po-mapie-z-miesem/task.md` (source: the task's note in the author's backlog; `Status: ready for cycle`, human actions none).
- Spec and plan: none. No settlements to record; no decision changes. No open design choice: which rule files receive the rules of point 3 is yours.
- Two questions at start: no trust boundary is touched; no irreversible operation.
- Directory for your working copies: `.runs/author/`
- Report: `.runs/task-cycles/porzadek-po-mapie-z-miesem/reports/author-report.md`. That file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Do not read `cycle.md` or other files of `.runs/task-cycles/porzadek-po-mapie-z-miesem/` that this handoff does not name.

## Working copies (word for word from the cycle)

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

## Read

- `AGENTS.md`, `src/browser/AGENTS.md`.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-content-data.md`, `guidelines/coding-browser-module.md`, `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`.
- Decisions (`foundations/decisions.md`): D-34, D-35, D-36, D-1023, D-1027, D-1040, D-1070, D-1091, D-1092, D-1310, D-1331.
- Invariants (`foundations/invariants.md`): simulation-import-cycles, new-mechanic-entries, simulation-isolation, simulation-type-check, simulation-inputs.
- The parts `simulation` and `browser-view` in `foundations/part_map.md`.

## Limits of this session (from the human who started the cycle)

- Another session (`pierwsza-podroz`) changes screens and merges `main` before its own request. In the shared files `rule-editing.tsx`, `send-lines.ts` and `body-row.ts` keep your changes as small as possible.
- Never run the whole test suite or the whole directories `tests/sim` or `tests/view` locally: run only the files that concern the change (the orchestrator orders the full run on GitHub).
- Before each test or build run check that at least 5 GB of memory is free; run tests in 2 processes; wait for a result with a loop, never a fixed sleep.
- `npm ci`, `tests/quality` and any larger batch of tests run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Break code on purpose only together with the one test that has to catch it.
- Do not run the full gate locally (CI on the request runs it). A browser, if you need one at all: one at a time, headless, with at least 6 GB free.
- Commit by path (`git add <files>`), English messages in the form of the log of the repository, no push.

## Left to the orchestrator

The comparison of `sweep` before and after the change (the acceptance criterion on identical results) is a long measurement: do not run it, and name it in your report as left to the orchestrator.

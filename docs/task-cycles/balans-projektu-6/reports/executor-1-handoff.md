# Handoff — executor of slice 1

The user delegated intermediate choices to the orchestrator; return questions to it, never to a human.

- Worktree: the worktree of the task (branch task/balans-projektu-6). Work from its root.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice".
- `cycle.md` and the other files of the record directory not named here are not yours to read.
- The report file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Commit by path; commit messages in English.
- Rules for running things: at least 5 GB of memory free before any test or build; tests in 2 processes at most; wait for a result with a loop, not a fixed sleep; `tests/quality`, `npm ci` and larger batches in the background through `python .runs/heavy/heavy.py -- <command>`; a probe that breaks code runs only the test meant to catch it; never the whole test set nor the whole of `tests/sim` or `tests/view`; `progression` never on this computer.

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

- Base of the slice: 97df8773c
- Report path: `.runs/task-cycles/balans-projektu-6/reports/executor-1-report.md`
- Working copies: directory `.runs/executor-1/`.

## Your section of the plan (copied word for word from `.runs/task-cycles/balans-projektu-6/plan.md`)

### Slice 1 — move the candidates of a stock out of the progression file

- **Goal:** `balance/progression.mjs` has room for an addition. It holds 797 lines of code against the
  threshold of 800 (D-425), and slice 2 adds an estimated 15 to 25 to it. What builds the candidates of
  a map's stock — `sourceOf`, `feedOf`, `solvedOf` and `candidatesOf` — stands in a new file
  `balance/stock-candidates.mjs` with an opening comment of its own, and `balance/progression.mjs`
  imports from it only what it uses. Behaviour does not change. Neither file re-exports what the other
  defines, and the new file imports nothing from `balance/progression.mjs`. The four functions are
  exported nowhere today, so no test changes its imports. The new file is listed in the table of files of
  `guidelines/coding-balance-instrument.md`. The part map covers it already (`balance/**`).
- **Change:** `balance/stock-candidates.mjs` · `balance/progression.mjs` ·
  `guidelines/coding-balance-instrument.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` · `foundations/decisions.md:904-921` D-425 ·
  `foundations/decisions.md:16318-16335` D-982 · `foundations/invariants.md:1498-1507`
  function-and-file-size
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/balance/progression-feed.test.mjs` ·
  `npm test -- tests/balance/progression-archetype.test.mjs` ·
  `npm test -- tests/balance/ore-mark.test.mjs` ·
  `npm test -- tests/balance/quick-progression.test.mjs` ·
  `npm test -- tests/quality/test_function_and_file_size.py` ·
  `npx eslint balance` · `npx prettier --check balance` ·
  `python -B .the-way/elements/common/foundation_check.py`.
  Run rules: at least 5 GB of memory free before a test or a build; tests in 2 processes at most;
  `tests/quality`, `npm ci` and larger batches in the background through
  `python .runs/heavy/heavy.py -- <command>`; wait for a result with a loop, not a
  fixed sleep; never the whole test set nor the whole of `tests/sim` or `tests/view`.
- **Depends on:** none


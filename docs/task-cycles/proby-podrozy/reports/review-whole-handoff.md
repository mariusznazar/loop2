# Handoff — review of the whole change, task proby-podrozy

The person who requested this cycle has delegated intermediate choices to the orchestrator. No answer you get is that person's approval.

- Method: `.the-way/task-cycle/review/SKILL.md`, the review of the whole change (`whole_change.md` beside it).
- Worktree, your working root: `the task's worktree`.
- Range: `a8b0afe256a4b8114e4135a9c917a5b8976d454c..3c22b051623cbfd9ff86eafb88b007c215f7a57c`.
- Frozen task, read whole: `.runs/task-cycles/proby-podrozy/task.md`. No spec, no plan, no slices.
- Author's report: `.runs/task-cycles/proby-podrozy/reports/author-report.md`.
- Your report: `.runs/task-cycles/proby-podrozy/reports/review-whole-report.md`; that file is the input of the cycle's scripts.
- Your directory for working copies: `.runs/review-whole/`. `cycle.md` and other files of the record are not yours to read.
- Step 4 answers: no trust boundary, no operation that cannot be undone.
- The probe script and results: `.runs/proby-podrozy/` (outside git, read only; by the task it is no condition of the merge, so do not review its code as product code, but you may check that the numbers reported come from a probe that does what "To do" 1 and 2 say).
- State of the task: one threshold of "Acceptance criteria" is unmet in the final check (89 and 79 of 100 against 90). By "To do" 5 the decision whether these numbers go in is asked of the task's advisor and is not yours or the author's; review the change as it stands and report the unmet threshold as what it is. The browser walks of "To do" 6 are made later by a separate agent.

## Checks

- The full suite runs on GitHub on this head: https://github.com/mariusznazar/loop2/actions/runs/53197093231 (you may read its result with `gh run view`). Do not run the full suite, `tests/quality`, nor the whole directory `tests/sim` or `tests/view`; run test files by name, at least 5 GB memory free, 2 test processes, larger batches in the background through `python .runs/heavy/heavy.py -- <command>`; wait by a loop that checks, never a fixed sleep. Try a deliberate break only with the test that is to catch it. The browser tests are held back: the CI run gives them. Say in your report which checks the limit held back and that CI runs them.
- Change no number of a game map and no file of `balance/`. Write no product code, push nothing.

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

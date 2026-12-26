# Handoff — reviewer of the correction

You review a correction made after the human's remarks on the request. You made none of the change. Your questions go to me, never to a human.

- Worktree (work from its root): the task's worktree
- Method: `.the-way/task-cycle/review/SKILL.md`, a later change to an open request. Read-only.
- Range: 35ff6de606086b85eb80b353a98c12c4e86fea43..dc869715.
- Remarks, in place of a findings file: `reports/correction-1-remarks.md` (in `.runs/task-cycles/skrocic-przewodnik-wygladu/`).
- Beside them: the correction's report `reports/correction-report.md`; the four checkers' reports `reports/check-1-report.md` to `check-4-report.md`, which name the 18 lacking entries; the list `reports/removed-sentences.md`; the frozen task `task.md`, item 4 of *To do* (lines 34-39). Base text of the styleguide: `git show 238c6ce5:guidelines/styleguide-browser-view.md`.
- Judge: each of the 18 is back with every requirement, case and reason the base sentence had and no accepted place holds, and nothing it says is wrong for the product as it is; each of the six flaws of point 2 is fixed; the entries written or changed (D-932, the environment fact) are right. No walk was due: nothing a user sees changes.
- Guidelines to read whole: `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-python-script.md`; the styleguide at the places changed.
- Your directory for working copies: `.runs/review-correction/`
- Report: `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/review-correction-report.md`, written as a file: it is an input of the cycle's scripts. Do not read `cycle.md`.
- Limits: at least 5 GB of memory free before a test; at most 2 test processes; tests in the background through `python .runs/heavy/heavy.py -- <command>`; no full gate, no browser.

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

# Handoff — review of the fix of the whole-change review's findings

**Delegation.** The person who requested this task cycle has delegated the intermediate choices to the cycle. Ask no human; return a question to the orchestrator.

**Stage and method.** `review-change`, the fix of earlier findings: you are the reviewer who made the review of the whole change, resumed. Read nothing of the method again that you have read. You are read-only: you change no tracked file and make no commit.

**Range.** `f33d8fb1c5bf38f29609e2de9a0294c5034a4f15..7d58498a` in `` (branch `task/wyglad-wspolny`), five commits. Read the full diff of the range. Judge each of your six findings (I-1 and M-1 to M-5) in the file `docs/task-cycles/wyglad-wspolny/reports/whole-findings.md` against the fix, and the fix itself for anything new it breaks.

**Fix report.** `docs/task-cycles/wyglad-wspolny/reports/fix-whole-report.md`: what each commit did, its checks with exit codes, a walk of the screen Mapy in both layouts, and under **Defects left uncorrected** one measurement outside the task (the state circle of a map row, 13 px in 12 px at 360 px), which is already known to the cycle from the walk of slice 17 (finding C).

**What counts.** A new Critical or Important finding in the fix counts as one that remains; a Minor finding that remains after the fix or that you find new does not block and goes to the request's list. The same limits on checks as in your first handoff stand: no full gate; the focused checks you run with their commands and exit codes.

**Report.** `docs/task-cycles/wyglad-wspolny/reports/review-whole-fix-report.md`; its first line is `PASS <sha>` or `FAIL <sha>`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), and holds the sections **Unread material** and **Searches not found or unclear**. Files of the record directory not named here are not yours to read.

**Working copies.** Your directory is `.runs/review-whole-fix/`. An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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

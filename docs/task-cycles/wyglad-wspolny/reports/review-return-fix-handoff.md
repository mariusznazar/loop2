# Handoff — review of the fix of the return step's findings

**Delegation.** The person who requested this task cycle has delegated the intermediate choices to the cycle. Ask no human; return a question to the orchestrator.

**Stage and method.** `review-change`, the fix of earlier findings: you are the reviewer of the return step, resumed. You are read-only: you change no tracked file and make no commit.

**Range.** `4c471ea404a4cc66789462acfaadadd06858de93..d2a4761e` in ``, one commit, `foundations/decisions.md` (D-343). Judge your blocking finding in `docs/task-cycles/wyglad-wspolny/reports/return-findings.md` against the fix, and the fix itself for anything new it breaks (the quoted start of D-343's sentence that tests match on must stand). The fix report is `docs/task-cycles/wyglad-wspolny/reports/return-fix-report.md`. A new Critical or Important finding in the fix counts as one that remains; a Minor one goes to the request's list. Your three Minor findings of the first review are not fixed, by the cycle's rule.

**Checks.** No full gate. You may run `python -B .the-way/elements/common/foundation_check.py` and `python -B .the-way/instruction-files/check_instructions.py`, each with its exit code.

**Report.** `docs/task-cycles/wyglad-wspolny/reports/review-return-fix-report.md`; its first line is `PASS <sha>` or `FAIL <sha>`; it holds **Unread material** and **Searches not found or unclear**. **Working copies.** Your directory is `.runs/review-return-fix/`. An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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

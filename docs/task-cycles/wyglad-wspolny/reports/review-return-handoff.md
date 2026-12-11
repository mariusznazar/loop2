# Handoff — review of the return step

**Delegation.** The person who requested this task cycle has delegated the intermediate choices to the cycle. Ask no human; return a question to the orchestrator.

**Stage and method.** `review-change`, as an agent that did not make the change or the return step. Read `.the-way/task-cycle/review/SKILL.md` whole and follow it; read a file it names only when the step names it. You are read-only: you change no tracked file and make no commit.

**Range.** `7d58498ad6b3a1b0b81fc2f5a9914897f8717e83..4c471ea4` in `` (branch `task/wyglad-wspolny`), one commit; `foundations/decisions.md` and two comments of `src/browser/styles.css`. Read the full diff. The process is pinned at `.the-way` (c81d2fa3).

**What you judge.** The return step: whether the foundation entries it changed or wrote say what the code of the whole change does (the change is `a2d43a64288b79db883d339a860719c4d3988796..7d58498a`; its review passed, `reports/review-whole-fix-report.md`), against the frozen task `docs/task-cycles/wyglad-wspolny/task.md` (read it whole) and the entries that the foundation step wrote in commit `0127dd4f` (`reports/foundation-report.md`). The step's method is `.the-way/task-cycle/skill/return_step.md`; its report is `docs/task-cycles/wyglad-wspolny/reports/return-report.md`. Check in particular: D-272, D-389, D-421 and D-343 against the code; every `tests:` clause it wrote names a test that exists and holds the part of the sentence it is said to hold; a part removed from a pair of examples is in fact held by that test; each decision stays within 600 words of binding sentences (`python -B .the-way/elements/common/foundation_check.py`); and nothing a *Rationale* or a *Rejected* holds was rewritten. The review of the whole change named D-343 (the chronicle filters) and D-331 (*Rejected*, which stays) as places for this step.

**Checks.** No full gate (`npm test` with no file): the computer's memory is shared with other work, and CI on the request is the gate. You may run focused checks (`foundation_check.py`, `check_instructions.py`, `npm test -- <file>` for a test a clause names) and state each with its command and exit code.

**Report.** `docs/task-cycles/wyglad-wspolny/reports/review-return-report.md`; its first line is `PASS <sha>` or `FAIL <sha>`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), and holds the sections **Unread material** and **Searches not found or unclear**. For each blocking finding name the mark of a contradiction with the settlements. Files of the record directory not named here are not yours to read.

**Working copies.** Your directory is `.runs/review-return/`. An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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

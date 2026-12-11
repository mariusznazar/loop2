# Handoff — review of correction 1

**Delegation.** The person who requested this task cycle has delegated the intermediate choices to the cycle. Ask no human; return a question to the orchestrator.

**Stage and method.** `review-change`, a correction for the human's remarks, as an agent that did not make the change or the correction. Read `.the-way/task-cycle/review/SKILL.md` whole and follow it; read a file it names only when the step names it. You are read-only: you change no tracked file and make no commit.

**Range.** `76ce27af100eebb0e210ebb4637bbcdf422cbf76..27b921ab` in `` (branch `task/wyglad-wspolny`), three commits. Read the full diff. The process is pinned at `.the-way` (c81d2fa3).

**The remarks, in place of a findings file.** `docs/task-cycles/wyglad-wspolny/reports/correction-1-remarks.md`, word for word: the human accepted items 3–10, let through item 1 and 2(a) and 2(c), and asked for two fixes in this request: **2(b)** the light frame round a screen after it is opened by its address, and **2(d)** the width of the „✕” of a block over the screen. Judge whether the correction does what the remarks word, in the settled way (a screen container keeps its programmatic focus and draws no ring unless the focus came from the keyboard; a ring of a control reached by the keyboard is unchanged; the „✕” without frame and side padding is at least as wide as it is high, 40 × 40 px on a computer and 48 × 48 px on a phone; the sentences of the style guide and the tests the remarks ask for), whether the invariant `browser-view-focus-outline` and D-47 still hold, whether it breaks anything it touches, and whether a foundation entry or a rule of `guidelines/` is left untrue by the change (its report says which it compared). The correction's report is `docs/task-cycles/wyglad-wspolny/reports/correction-1-report.md`.

**Context you may need.** The task is `docs/task-cycles/wyglad-wspolny/task.md`; the whole change was reviewed and passed before the correction (`reports/review-whole-fix-report.md`, `reports/review-return-fix-report.md`): judge only the correction's range. The finding the remarks answer is finding B of `reports/executor-17-report.md` (section "Faults outside the files of Change").

**Checks.** No full gate (`npm test` with no file): the computer's memory is shared with other work, and CI on the request is the gate. You may run focused checks (`npm test -- <file>` for the files of the range, the invariant `browser-view-focus-outline` and `browser-view-token-values`, Prettier, ESLint, `foundation_check.py`, `check_instructions.py`) and a look at the running game as `task-cycle/change/walkthrough.md` gives; state each with its command and exit code.

**Report.** `docs/task-cycles/wyglad-wspolny/reports/correction-1-review-report.md`; its first line is `PASS <sha>` or `FAIL <sha>`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), and holds **Unread material** and **Searches not found or unclear**. For each blocking finding name the mark of a contradiction with the settlements. Files of the record directory not named here are not yours to read.

**Working copies.** Your directory is `.runs/correction-1-review/`. An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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

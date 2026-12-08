# Handoff — review of correction 1

The user has delegated the intermediate choices of this task cycle to its orchestrator. You made none of the change.

- Worktree (read and check only here, from its root): `the task's worktree`.
- Method: read `.the-way/task-cycle/review/SKILL.md` whole; read a file it names only when the step or variant that names it comes. Yours is the review of a later change to an open request.
- Stage and boundary: read-only. You fix nothing, push nothing and change no request.
- Range to review: `3674106570096d0bd6c4c4a5545a9d06c7e105fe..8880a4bfb51732df06c2cc0a67d968c5476ca64d`.
- The remarks, in place of a findings file, each binds: `reports/correction-1-remarks.md` (under `.runs/task-cycles/potem-po-czynnosci/`). The correction makes changes for remarks 1 and 3 only; remarks 2 and 4 to 7 ask for none. The comparison of the documents with the code and the refresh from the main branch, named in remark 1, come after this review.
- Context you may read: the frozen task `.runs/task-cycles/potem-po-czynnosci/task.md`; the report of the correction `reports/correction-1-report.md`; the earlier review of the fix `reports/review-fix-1-report.md` and its probe `reports/review-fix-1-probe-resolve-minute.diff`, which hold the finding remark 1 answers and the two texts of remark 3.
- Unread by the author: `.the-way/elements/common/way_of_working.md`, `reports/review-fix-1-report.md` and the probe diff. The author edited the *Rationale* of D-309 and read D-309 and D-335 directly.
- Foundation to read for the change: D-309, D-335, D-147. Guidelines: `guidelines/testing.md`.
- Answers at the start: no trust boundary is touched; no operation that cannot be undone.
- Directory for working copies: `.runs/review-correction-1/`.
- Report path: `.runs/task-cycles/potem-po-czynnosci/reports/review-correction-1-report.md`. This report file is the input of the cycle's scripts, so writing it is required.
- `cycle.md` and the other files of the record directory are not yours to read.
- Do not run the full `npm test` and no full gate: the final gate is CI's.

## Working copies (copied word for word)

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

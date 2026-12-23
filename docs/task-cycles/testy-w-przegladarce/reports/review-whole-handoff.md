# Handoff: review of the whole change — testy-w-przegladarce

Method: `.the-way/task-cycle/review/SKILL.md` (read it whole). You made none of this change.

- Worktree (your root): the task worktree ; the-way at `.the-way`, pin 49639a42.
- Range to review: 80866e7c..7405ddd25b38e31e5ee962c6368fc9e9b7dd59c8 (read the full diff).
- Frozen task, read whole: .runs/task-cycles/testy-w-przegladarce/task.md . No spec, no plan (one author).
- The author's report: .runs/task-cycles/testy-w-przegladarce/reports/author-report.md (and author-breaks.py beside it).
- You select your own foundation entries and guidelines by the parts of the change.
- **Trust boundary: yes.** The change touches /package-lock.json (build-tools boundary) and may bear on .github/workflows/tests.yml; check crafted input at these boundaries, and what the test run downloads and starts.
- Irreversible operation: none.
- The 10 repeated runs of the browser step on GitHub are run by the orchestrator, outside your review.
- Report: .runs/task-cycles/testy-w-przegladarce/reports/review-whole-report.md . It is the input of the cycle's script `task-cycle/remarks_check.py`, so write the file even if your tool notes that subagents should return findings as text.
- Your directory for working copies: .runs/review-whole/ (.runs/repeat/ belongs to the orchestrator; leave it alone).
- cycle.md and the other files of the record directory are not yours to read, save those named here.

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

## Rules the requester set for this session (binding)

- The strongest model allowed is opus; memory on this computer is very short. One browser at a time, started only with at least 6 GB of RAM free (measure first; below that wait in the background and check every minute), closed at once, also after an error. Never close a browser or process you did not start.
- Node tests and mutation tests in at most 3 processes at once (`--test-concurrency=3`, Stryker `--concurrency 3`), one run at a time, background runs without asking. A command killed for lack of memory is no test failure: run it again later. Never write these limits into the repository.
- No full `npm test` locally; CI is the gate. Long runs go through run_in_background.
- New decisions of this task take numbers D-690 to D-709.

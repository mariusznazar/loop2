# Handoff — correction 1, task `pomiar-na-wielu-rdzeniach`

## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator of the cycle. You do not ask the human; your questions go to the orchestrator through your report. Never label an answer or a choice as that person's approval.

## Where you work

- The same worktree and branch: `the task's worktree`, branch `task/pomiar-na-wielu-rdzeniach`, head `4f548578331e59ff6955e9210e2d6a3c50aa33fc`. The shell starts in another checkout: change into the worktree in every command.
- Your directory for working copies in this stage: `.runs/correction-1/` — it holds the checkouts and results of the comparisons the orchestrator started (below).
- Your report: `.runs/task-cycles/pomiar-na-wielu-rdzeniach/reports/correction-1-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it; if your tool refuses the write, return the report whole as your answer.

## Your stage and its boundary

- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a correction for the human's remarks".
- The remarks of the human, word for word: `.runs/task-cycles/pomiar-na-wielu-rdzeniach/reports/correction-1-remarks.md`. Each remark binds.
- The frozen task: `.runs/task-cycles/pomiar-na-wielu-rdzeniach/task.md`.
- What the orchestrator has done of the remarks, so that you neither redo nor assume it:
  - Remark 1: the code is kept. The orchestrator wrote the new requirement, "at least 4.5 times faster on this computer" for both measurements, with the note that it was set after the measurements and why, into the task document, which stands outside the repository; the request's description is the orchestrator's to write. Of "the three steps the cycle did not run": the return step has run and passed its review (`reports/author-return-report.md`); the target branch has not moved from the base, so there was nothing to merge; the automatic checks run after the push.
  - Remark 2: after the start signal of the human's day advisor, which allowed the three single-thread runs side by side and then the run on many threads alone, the orchestrator ran the comparisons with `.runs/correction-1/compare.sh`: the checkout `base` (the fork point `4d28da905c078481ee6f51b88bc92d1b9442435f`) against the checkout `head` (`02c95a8c8130e5a49ca81a7661633791afee0add`), all 500 seeds: the wall comparison (`--maps forestRavine --thing-program ravineClub`; the new code on the default threads) and the full `progression` (the new code with `--jobs 1`). With the day advisor's start it ran one more, the full `progression` of `head` on the default threads (`.runs/correction-1/followup.sh`). The results are in `.runs/correction-1/results/`; copies of the time files, standard error, comparison outputs and scripts are in `reports/correction-1-evidence/`.
  - Remark 3: lets the item through; nothing to do.
- Your part: judge that evidence yourself against the remarks and the task — that each run is what it claims (checkout, command, seeds, exit code), that the compared files are the results and are identical, and that the comparisons still speak for the head `4f548578`, whose commit after `02c95a8c` you made; run again no full measurement. Report each remark as made, and how, or what of it is not made. Change code only where your judgment finds a remark unmet that a change in the repository can meet.
- Push nothing.

## Running things on this computer

- The full suite is not yours to run: never run `npm test` without naming test files. Start no full `progression` and no run on many threads.
- Results of measurements do not enter the repository (D-429). After you have judged the evidence, remove your working copies, the checkouts and results in `.runs/correction-1/` among them, as the paragraph below gives.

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

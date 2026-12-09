# Handoff — the fix of the Minor findings of the review of the whole change

## Delegation and boundary

The person who requested this task cycle has delegated intermediate choices to the orchestrator.
Send your questions to the orchestrator, never to the human; return at your boundary and start no
next stage. You are a fresh author on the same branch: the first author's session ended and cannot
be resumed. Your stage: **the fix of a review's findings** (variant of `make-change`). Commit the
fix; do not push and open no request.

- Worktree (your working directory, the repository root):
  `the repository root, the task's worktree`
- Branch: `task/program-w-przejsciu-bez-kopii`; reviewed head `78f2e831`, base `f50dd9e3`. The fix's
  range runs from `78f2e831`.
- Method, read whole: `.the-way/task-cycle/change/SKILL.md` (pinned the-way `1c4e3df4`)
- Findings, read whole: `.runs/task-cycles/program-w-przejsciu-bez-kopii/reports/fix-findings.md`
  (the reviewer's Minor findings M1–M3, none blocking)
- Frozen task, read whole: `.runs/task-cycles/program-w-przejsciu-bez-kopii/task.md`
- The first author's report, read whole (what was made and why):
  `.runs/task-cycles/program-w-przejsciu-bez-kopii/reports/author-report.md`
- The reviewer's report, for the evidence behind the findings:
  `.runs/task-cycles/program-w-przejsciu-bez-kopii/reports/review-whole-report.md`
- Report path: `.runs/task-cycles/program-w-przejsciu-bez-kopii/reports/author-fix-report.md`. The
  report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/author-2/`

`cycle.md` and the other files of the cycle's record directory are not yours to read, save the
files named above.

## What to do

Fix M1 and M2 as the reviewer suggests, or by another way that meets the task and the entries of
`foundations/decisions.md` the change wrote (D-166, D-174, D-384); name the way you choose and the
way you reject. M3 is a defect of the format the task itself gives („{nazwa} — niezapisane zmiany”,
*To do* 1); the task is not yours to widen. Fix it only by a way that stays within the task's text,
and where there is none, answer with evidence and list it under **Defects left uncorrected** of
your report. Keep the foundation entries and the code in step: where a sentence of D-166, D-174 or
D-384 changes, `python -B .the-way/elements/common/foundation_check.py` must pass.

## Checks and the full gate

Do **not** run the full `npm test`: the human requires that the full test gate on this computer
starts only on a signal of their advisor, and the final gate of this cycle is the CI run on the
request. Run the affected focused checks only (the Node test files the change touches, ESLint,
Prettier, `python -B .the-way/elements/common/foundation_check.py`,
`python -B .the-way/instruction-files/check_instructions.py`, `node tests/quality/eslint-size-rules.mjs`
where `program-panel.tsx` changes; it stood at 783 of 800 lines of code). Dependencies are installed
in the worktree (`npm ci` ran there).

## Working copies (copied word for word from the skill of the cycle)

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

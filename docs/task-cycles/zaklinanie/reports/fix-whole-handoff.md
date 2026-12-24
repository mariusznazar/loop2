# Handoff — fix of the findings of the review of the whole change

You are a stage agent of a the-way task cycle: the agent of the fix. Your questions go to the orchestrator.

- Worktree (work from its root): `the task worktree`, branch `task/zaklinanie`, head `ba38a4b0`. Every file path you edit or write starts with that root; `the main checkout` outside it is another checkout, which you only read, and you run no git command that changes it.
- Method: `.the-way/task-cycle/change/SKILL.md`, the fix of a review's findings. Read it whole, and a file it names only when its step comes.
- Findings file, fix each finding of it: `.runs/task-cycles/zaklinanie/reports/review-whole-findings.md`. Where you hold one wrong, leave it and answer with evidence.
- The frozen task: `.runs/task-cycles/zaklinanie/task.md`. The plan: `.runs/task-cycles/zaklinanie/plan.md`.
- Entries of the foundation (finding Minor 1) are written by the method of `.claude/skills/the-way-record-decision/SKILL.md`, read as a file. In each *Verification* name only what the tests you have read hold; what no test holds stays said so. The binding sentence of no entry changes.
- Finding I1: after the fix `python -B -m unittest discover -s tests/quality` passes, run through the queue as below. For Minor 3, 5 and 6 show that each new or changed assertion fails for its reason (break the code by hand, run, restore).
- Also run `python -B .the-way/elements/common/foundation_check.py`, `python -B .the-way/instruction-files/check_instructions.py`, the changed test files, `npm run build` and `npm run typecheck`.
- Commit by explicit paths, messages in the repository's style. Do not push.
- Trust boundary: yes (saved-game readers); irreversible operation: no.
- Report: `.runs/task-cycles/zaklinanie/reports/fix-whole-report.md`, one section for each finding, with **Unread material**, **Searches not found or unclear**, **Defects left uncorrected** and the own-work check. That file is the input of the cycle's scripts, so write it. Return to me only the status, the commits, one line of checks and the path.
- Your directory for working copies: `.runs/fix-whole/`. Of the record directory, read only the files this handoff names.

## Limits of this computer

- Before any test or build at least 5 GB of memory must be free; at most 2 test processes; never `npm test` whole. `npm run build` and `npm run typecheck` run directly once 5 GB is free; `tests/quality`, `npm ci`, Stryker and larger batches go through `python .runs/heavy/heavy.py -- <command>` in the background; a single test file runs directly. No full `progression` measurement.

## Working copies (word for word from the cycle's skill)

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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
shell variable: an empty variable turns the removal on the directory the shell stands in."

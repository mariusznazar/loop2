# Handoff — merge of `main` into the task branch

You are a stage agent of a the-way task cycle: the agent of the reconciliation with the target branch. Your questions go to the orchestrator.

- Worktree (work from its root): `the task worktree`, branch `task/zaklinanie`, head `4193e145`. Every file path you edit or write starts with that root; `the main checkout` outside it is another checkout, which you only read, and you run no git command that changes it.
- Method: `.the-way/task-cycle/change/SKILL.md`. Read it whole, and a file it names only when its step comes. Entries of the foundation are written by the skills `the-way-record-decision` and `the-way-record-invariant`, read as files under `.claude/skills/`.
- Merge `origin/main` (`5e6e31a2`, pull requests 250, 252, 255 and 257) into the branch with a merge commit. No rebase, no force. `git merge-tree` shows one textual conflict, in `foundations/decisions.md`.
- The frozen task: `.runs/task-cycles/zaklinanie/task.md`. The plan: `.runs/task-cycles/zaklinanie/plan.md`. What the return step found for this merge: `.runs/task-cycles/zaklinanie/reports/return-report.md`, section "For the merge of `main`" (its point 3 is for task 11, which is not on `main`).

## What must hold after the merge

1. The invariant `scene-picture-coverage` and its test on `main` ask each action outside a fight, save „Zbierz” and „Obchód”, for a movement and a held thing that no other action names. The four „Zaklnij” actions name neither. The human decided on 2026-12-24 (comment on pull request 253, https://github.com/mariusznazar/loop2/pull/253#issuecomment-8026743059, point 8, in the human's words as saved there): movements may repeat; the requirement that each resource and each action has a movement and a thing of its own goes, from the decisions and from the tests of pull requests 252 and 257; what stays is that the character walks up to the right thing and that every action has some movement. The day advisor, who answers this session's questions, settled for this task: the four need no movements of their own, one shared movement is enough, also one taken from the ready ones; where the test refuses a repeat, loosen it only there; the rest is changed by the task of pull request 253. So: give the four one movement and one held thing from the ready ones (no new drawing), loosen the test for these four alone, and make the invariant and each decision sentence that the four would make untrue say so for these four alone, naming that source.
2. The row „Teraz” on a phone (slice 20, ellipsis after two lines) still works with the sentences of this row that pull request 255 changed after a fight; check it on the screen.
3. The four „Zaklnij” stay in `USES_BACKPACK` of `scene-gathering.ts`, and the effects at the end of a gathering on `main` still hold.
4. The saved-game version of the branch is one above the one on `main` (29 there, 30 here): check it.
5. New decisions of the branch are D-790 to D-794; check that no number on `main` collides.

## Checks

`npm run build`, `npm run typecheck`, all test files of `tests/view` and `tests/sim` in one run (through the queue), `tests/quality` (through the queue), the foundation and instruction checks, and a walk in the browser (computer 1280x720 and phone 360 px) of one enchanting: the figure's movement and what it holds, and the row „Teraz”. Name every failure and say whether it is red on `origin/main` too. Screenshots of the walk go where your other screenshots go.

## Limits of this computer

- Before any test, build or browser at least 5 GB of memory free, 6 GB for a browser; at most 2 test processes; one browser, headless; never `npm test` whole. `tests/quality`, `npm ci`, Stryker and larger test batches go through `python .runs/heavy/heavy.py -- <command>` in the background. No full `progression` measurement.

## Report

`.runs/task-cycles/zaklinanie/reports/merge-report.md`, with the conflict and how it was resolved, the merge commit and any commit after it, **Unread material**, **Searches not found or unclear** and the own-work check. That file is the input of the cycle's scripts, so write it. Return to me only the status, the commits, one line of checks and the path. Commit by explicit paths; do not push. Your directory for working copies: `.runs/merge/`. Of the record directory, read only the files this handoff names.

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

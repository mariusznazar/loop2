# Handoff — review of the whole change

You review the whole change of a task cycle of the-way. You made none of it. The person who
requested the cycle has delegated intermediate choices to the orchestrator.

## Where

- Worktree (work from its root): the task's worktree
- Method, read it whole: `.the-way/task-cycle/review/SKILL.md`.
- Range: `c7bb64554f1a0f2babd7a63cc109a7280f073fd6..a0b5012279017dcfa0b053a894336ee456aa50c4`
  (branch `task/zapis-po-zgubionej-odpowiedzi`).
- Frozen task, read it whole: `.runs/task-cycles/zapis-po-zgubionej-odpowiedzi/task.md`
- The author's report: `.runs/task-cycles/zapis-po-zgubionej-odpowiedzi/reports/author-report.md`
- Spec and plan: none. No slices; no earlier review.
- Directory for working copies: `.runs/review-whole/`
- Report: `.runs/task-cycles/zapis-po-zgubionej-odpowiedzi/reports/review-whole-report.md`. This report
  file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a
  file.
- The other files of the cycle's record directory are not yours to read.

## Working copies (copied from the cycle's skill)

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

## The two questions at start

- Trust boundary: no.
- Irreversible operation: no.

## What the review also does: point 10 of *To do*

The task gives the review of the change the check of point 10 in a real browser: with the saving code
swapped so that it throws, whether the error reaches the page's last handling (the game state stops
changing, „Coś w grze się zepsuło — odśwież stronę.” stands, the console holds the error's line;
D-323). Make it on the code of the range, and give the result in your report in a paragraph of its
own, in words that can go into the request's description. Where the error does not reach it, that is
a blocking finding of the task; say also whether a fix needs more than a change of
`src/browser/view/game-saver.ts` and its tests. To run the game, read
`.claude/skills/loop2-play/SKILL.md`. Your swap of code stays in your working copy and no tracked
file of the worktree changes.

## The environment

- Do not run `npm test` whole (the product's gate); CI runs it on the request. Node tests may run in
  the background without asking, one run at a time (the machine is shared).
- Failing tests before the change: none.
- Another cycle runs in parallel on `task/scena-na-three-js` and changes
  `src/browser/view/scene-picture.ts`; it is not part of this change.
- Questions go to the orchestrator (first line `questions`), never to the human.

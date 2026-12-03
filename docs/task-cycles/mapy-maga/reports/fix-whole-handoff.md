# Handoff — fix of the findings of the review of the whole change, task mapy-maga

## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send questions to the orchestrator in your report; never ask the human, never label anything as the human's approval.

## Worktree, method and boundary

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-maga`; the reviewed head, from which your fix's range runs: `31272157`.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), your variant: "the fix of a review's findings". Read it whole; read a file it names only when the step or variant that names it comes.
- The findings, in the reviewer's words: `.runs/task-cycles/mapy-maga/reports/whole-findings.md`: the blocking finding I-1 of your slice 14, and the Minor findings M-1 to M-7 within the task, fixed too. Fix them, run the affected checks again, and answer with evidence a finding you hold wrong. Commit your work by path.
- The review's report: `.runs/task-cycles/mapy-maga/reports/whole-review-report.md`.
- The task: `.runs/task-cycles/mapy-maga/task.md` (*To do* 5 and 6; Q6, Q7); the spec: `.runs/task-cycles/mapy-maga/spec.md`.
- Where a finding is in the foundation (M-1's *Verification* fields, M-4), write the entry by the pinned `SKILL.md` of its element, read as a file (`.the-way/task-cycle/skill/foundation_step.md` names them); change no binding sentence beyond what the finding and the task give. Where a finding is in a guideline file, read that file whole before you change it.
- After the change of the numbers, run the measurements the change affects again, as your slice's *Goal* gives them: the main measurement and the comparison of Pustkowie and of Martwa strefa, the comparison of Las — jar where the change can move it, and the probe of `wastelandCleanFlame`; the stop conditions of *To do* 5 apply to the new results, and you report them. Report the tables as your first report did, with the thing each comparison row holds or lacks.

## Answers of the two questions at start

- Trust boundary: yes — `src/browser/sim/saved-game.ts`; slice 14 changed only seeds of its test.
- Irreversible operation: no.

## Answers that bind

- The task's stop of a comparison (*To do* 5, Q6): no number of a map changes for a comparison.
- The program of Martwa strefa stays as it stands: *To do* 5 writes it once, not tuned to a result.
- D-468's *Rejected* stays as the template gives it for an entry the cycle writes.

## Your files

- Do not read `.runs/task-cycles/mapy-maga/cycle.md` or other files of the record directory, other than those this handoff names.
- Your directory for working copies: `.runs/executor-14/`.
- Report: `.runs/task-cycles/mapy-maga/reports/fix-whole-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as your method gives it, with each check's command and exit code, each finding with what you did or your answer, the sections **Unread material** and **Searches not found or unclear** (`none` where nothing) and your line on working copies. Return your status, your commits, a one-line check result and the report's path. Finish or stop any background work of your own before you return.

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

## A rule of this session

Never run `npm test` without a file, or any other full run of the product's test gate: the human asked that the full gate wait for a signal of the day's advisor, which only the orchestrator handles. A run unfinished 30 minutes after it started is stopped; split long measurements by `--maps` and run them side by side, as before.

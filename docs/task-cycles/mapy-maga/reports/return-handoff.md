# Handoff — the return step, task mapy-maga

## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send questions to the orchestrator in your report; never ask the human, never label anything as the human's approval.

## Worktree, method and boundary

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-maga`, HEAD `3f415df7`.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`); your stage is the return step (none of the rows of its table of variants). Read `.the-way/task-cycle/skill/return_step.md` and `.the-way/task-cycle/skill/foundation_step.md` whole; read the `SKILL.md` of an element, at the path the foundation step gives, when you write an entry of that element; read a skill named by its name alone as a file.
- The change you compare: `0f1152a84ec842d7822184526f4aff871ba999fb..3f415df7`.
- The frozen task (read it whole): `.runs/task-cycles/mapy-maga/task.md`; the reviewed spec: `.runs/task-cycles/mapy-maga/spec.md`; the plan as amended: `.runs/task-cycles/mapy-maga/plan.md`.
- Reports of the change, each a set of claims, in `.runs/task-cycles/mapy-maga/reports/`: `foundation-report.md`, `executor-1-report.md` to `executor-15-report.md`, `fix-slice-9-report.md`, `fix-whole-report.md`, `whole-review-report.md`, `fix-whole-review-report.md`. Read what you need of them.
- The foundation step wrote D-120, D-289, D-308, D-310, D-327, D-466, D-468 and the new D-477; the fix of the whole change added a sentence to D-289 and rewrote the *Verification* of D-120, D-289, D-308, D-310, D-327, D-468 and D-477.

## Answers of the two questions at start

- Trust boundary: yes — `src/browser/sim/saved-game.ts`.
- Irreversible operation: no.

## Answers that bind

- D-468's *Rejected* does not take the spec's ways: the decisions' template gives an entry the cycle writes `unknown` unless the human named the ways.
- D-449 stays as it stands (the task's Q6): the comparison with and without the thing is a requirement of this cycle only.
- The program of Martwa strefa stands as it is; no number of a map changes for a comparison. The comparison of Martwa strefa triggers the task's stop, which the request puts before the human; that is no entry of the foundation.

## Your files

- Do not read `.runs/task-cycles/mapy-maga/cycle.md` or other files of the record directory, other than those this handoff names.
- Your directory for working copies: `.runs/return/`.
- Report: `.runs/task-cycles/mapy-maga/reports/return-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as your method and the return step give it, with the place each settlement went to, each entry's meaning sentence in English and in Polish and its mark where you write or change one, your checks with commands and exit codes, your own-work check, the sections **Unread material** and **Searches not found or unclear** (`none` where nothing) and your line on working copies. Return your status, your commits, a one-line check result and the report's path. Finish or stop any background work of your own before you return.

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

Never run `npm test` without a file, or any other full run of the product's test gate: the human asked that the full gate wait for a signal of the day's advisor, which only the orchestrator handles. A focused test runs with `npm test -- <one file>`; the foundation check with `python -B .the-way/elements/common/foundation_check.py`.

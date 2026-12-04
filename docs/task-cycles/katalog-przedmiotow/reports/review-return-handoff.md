# Handoff — review of the return step, task katalog-przedmiotow

## Delegation

The person who requested this task cycle has delegated its intermediate choices to the orchestrator of the cycle. Send your questions back to the orchestrator; never ask a human.

## Worktree, method and range

- Worktree: `the task's worktree`, branch `task/katalog-przedmiotow`.
- Method: read `.the-way/task-cycle/review/SKILL.md` whole and follow it: you review the commits of the return step. You made none of the change.
- Range: `9e4b3e1d1f36014f1a5e4d4090c599086e674259..7cf6f1a02ad4a682fa7502c275886c791f1632dd`.
- The return step's report (claims to verify): `.runs/task-cycles/katalog-przedmiotow/reports/return-report.md`.
- The frozen task: `.runs/task-cycles/katalog-przedmiotow/task.md`; read whole its *To do*, *Settlements to record* and *Decisions in play*.
- `.runs/task-cycles/katalog-przedmiotow/cycle.md` and the other reports are not yours to read. Of the cycle's choices: the plan's choice C16 binds after the merge as a data test refusing the mark of binding on a kind counted in pieces (task point 13).
- Foundation entries, each whole, by their current ranges:

- D-144: `foundations/decisions.md:7173-7230`
- D-145: `foundations/decisions.md:7232-7292`
- D-310: `foundations/decisions.md:10804-10847`
- D-318: `foundations/decisions.md:12830-12876`
- D-340: `foundations/decisions.md:12202-12279`
- D-454: `foundations/decisions.md:13461-13478`
- D-469: `foundations/decisions.md:13679-13692`
- D-473: `foundations/decisions.md:13739-13750`
- D-478: `foundations/decisions.md:13800-13844`
- D-479: `foundations/decisions.md:7936-7965`
- D-480: `foundations/decisions.md:7412-7451`
- D-481: `foundations/decisions.md:13624-13673`

- Reach for the further entries the report names as you need them. Guidelines: `guidelines/testing.md` and `guidelines/coding.md`, each whole.
- Trust boundary: the task's answer is yes for the product; this range changes no product code.

## Limits of this cycle

- Never run the product's full gate (`npm test` with no file); focused checks only, one at a time in the foreground. Do not push. You are read-only.

## Working copies

Your directory for working copies is `.runs/review-return/` of the worktree. The rule, word for word:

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

Write nothing outside the repository.

## Report

Write your report to `.runs/task-cycles/katalog-przedmiotow/reports/review-return-report.md` (an input of the cycle's scripts, so a file). Return its first line, the findings by grade, a one-line check result and the path.

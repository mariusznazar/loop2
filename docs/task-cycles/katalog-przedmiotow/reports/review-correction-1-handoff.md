# Handoff — review of correction 1, task katalog-przedmiotow

## Delegation

The person who requested this task cycle has delegated its intermediate choices to the orchestrator of the cycle. Send your questions back to the orchestrator; never ask a human.

## Worktree, method and range

- Worktree: `the task's worktree`, branch `task/katalog-przedmiotow`.
- Method: read `.the-way/task-cycle/review/SKILL.md` whole and follow it: you review a correction made for the human's remarks on the request. You made none of the change.
- Range: `d1a226367e12fbae5ef695a9086269d427a1a1d0..e6c8ae641375466e85ddfdcdedea453b6b15802c`.
- The remarks, in place of a findings file: `reports/correction-1-remarks.md` of the record directory, `.runs/task-cycles/katalog-przedmiotow/reports/correction-1-remarks.md`. The remarks that ask for a change are those numbered 2 and 3 under **Fix or let through**.
- The author's report (claims to verify): `.runs/task-cycles/katalog-przedmiotow/reports/correction-1-report.md`.
- The frozen task: `.runs/task-cycles/katalog-przedmiotow/task.md`: the passages on the screen Postać, the chest and the branch about shorter eating, found by search.
- `.runs/task-cycles/katalog-przedmiotow/cycle.md` and the other reports are not yours to read.

## The orchestrator's choices on the reach of the remarks

- Remark 2: every line that gives the wear of a worn piece as a number out of its limit takes a form whose words do not depend on the number, `{n}/{limit}` as the remark's examples give it („610/610 min”, „13/16 ciosów”): the weapon counted in pieces and every piece kept piece by piece, wherever those words stand. The sentence of the decision that fixes the words changes with it, and every other place that states the old form as what holds today. The refusal of a repair „za małe zużycie: {n} z 10 ciosów” (D-380) and counts with „z” that are no wear of a worn piece stay as they are.
- Remark 3: the preview of the branch „Szybki posiłek” reads its value with „do ” before it where the value is above 0, as „do 3 min skrócenia”; at no bought rank it reads „0 min skrócenia” as now. No other branch changes, the one about shortening the making included.

## What you read

Foundation entries, each whole, by their current ranges:

- D-199: `foundations/decisions.md:7749-7790`
- D-416: `foundations/decisions.md:4849-4893`
- D-455: `foundations/decisions.md:13488-13499`
- D-461: `foundations/decisions.md:13572-13585`
- D-467: `foundations/decisions.md:13617-13630`
- D-471: `foundations/decisions.md:13715-13732`
- D-475: `foundations/decisions.md:13773-13786`

- D-379 (heading `### D-379` of `foundations/decisions.md`) and D-380: the passages on „Szybki posiłek”, the preview of a branch and the refusal of a repair, found by search.
- `foundations/part_map.md`: the entry of the part `browser-view`.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-content-data.md`, `guidelines/styleguide-browser-view.md`, `src/browser/AGENTS.md`.

## Answers of the start of the cycle

- Trust boundary: yes for the task; the remarks ask for no change at it — check that the range touches none. Irreversible operation: no.

## Limits of this cycle

- Never run the product's full gate (`npm test` with no file): this computer is short of memory. Focused checks only, one at a time in the foreground. Do not push. You are read-only.

## Working copies

Your directory for working copies is `.runs/review-correction-1/` of the worktree. The rule, word for word:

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

Write your report to `.runs/task-cycles/katalog-przedmiotow/reports/review-correction-1-report.md` (an input of the cycle's scripts, so a file). Return its first line, the findings by grade, a one-line check result and the path.

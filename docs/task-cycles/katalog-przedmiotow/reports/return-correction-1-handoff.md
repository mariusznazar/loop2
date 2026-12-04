# Handoff — return step of correction 1, task katalog-przedmiotow

## Delegation

The person who requested this task cycle has delegated its intermediate choices to the orchestrator of the cycle. Send your questions back to the orchestrator; never ask a human, and never label an answer as the person's approval.

## Worktree, method and stage

- Worktree: `the task's worktree`, branch `task/katalog-przedmiotow`, head `e6c8ae641375466e85ddfdcdedea453b6b15802c`.
- Method: read `.the-way/task-cycle/change/SKILL.md` whole. Your stage is the return step (none of that method's variant rows): read `.the-way/task-cycle/skill/return_step.md` and `.the-way/task-cycle/skill/foundation_step.md` whole and follow them, and the `SKILL.md` of an element, at the path the foundation step gives, when you write an entry of that element.
- The step covers the correction alone: the range `d1a226367e12fbae5ef695a9086269d427a1a1d0..e6c8ae641375466e85ddfdcdedea453b6b15802c`. The return step of the task before it is done and reviewed.
- Commit on the task branch, files by path, where something needs correcting; where nothing does, commit nothing and say so. Change no product code.

## Sources

- The human's remarks: `.runs/task-cycles/katalog-przedmiotow/reports/correction-1-remarks.md`.
- The report of the correction, `.runs/task-cycles/katalog-przedmiotow/reports/correction-1-report.md`, and of its review, `reports/review-correction-1-report.md`. A Minor finding of that review is not yours to fix.
- The frozen task `.runs/task-cycles/katalog-przedmiotow/task.md`: its *Settlements to record* and *Decisions in play*.
- `.runs/task-cycles/katalog-przedmiotow/cycle.md` and the other reports of the record directory are not yours to read.
- Foundation entries, each whole, by their current ranges:

- D-199: `foundations/decisions.md:7749-7790`
- D-416: `foundations/decisions.md:4849-4893`
- D-461: `foundations/decisions.md:13572-13585`
- D-467: `foundations/decisions.md:13617-13630`
- D-471: `foundations/decisions.md:13715-13732`

- `foundations/part_map.md`: the entry of the part `browser-view`.
- Guidelines you reach for a change of a test's `decision:` line: `guidelines/testing.md`, `guidelines/coding.md`.

## The choices of the correction (copied from the record)

| ID | Question and source | Answer or choice | Evidence | Alternative rejected | Cost if wrong | Used by |
|---|---|---|---|---|---|---|
| Q-45 | 2026-12-04 07:35 | reach of remark 2 | lines of the wear of a worn piece, the counted weapon and every piece kept piece by piece, take {n}/{limit}; the repair refusal of D-380 („{n} z 10 ciosów”) and other counts with „z” stay | changing the refusal and other counts too: not named by the remark, and „z 10” is correct | one more small correction | correction handoff | orchestrator's choice |
| Q-46 | 2026-12-04 07:35 | form of remark 3 | „do ” before the preview's value of „Szybki posiłek” where it is above 0; at no rank „0 min skrócenia” stays | „do 0 min skrócenia” at no rank: true but reads oddly; other words: longer than the remark's example | one line of the view or data and its test | correction handoff | orchestrator's choice |
| Q-47 | 2026-12-04 07:48 | the agent of the correction reads remark 3's „preview” as both readers of the branch's numbers: the screen Postać and the line of steps on Wiedza | taken: both | leaving Wiedza with the bare number: it would show a number the game does not give | one condition and a paragraph of D-416 | review of the correction | the agent's choice, accepted |

## Limits of this cycle

- Never run the product's full gate (`npm test` with no file): this computer is short of memory. Focused checks only, one at a time in the foreground. Do not push.

## Working copies

Your directory for working copies is `.runs/return-correction-1/` of the worktree. The rule, word for word:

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

## Report

Write your report to `.runs/task-cycles/katalog-przedmiotow/reports/return-correction-1-report.md` (an input of the cycle's scripts, so a file), as your method and the return step give it, with **Unread material** and **Searches not found or unclear**. Return your status, your commits, a one-line check result and the path of the report.

# Handoff — fix of the findings of the review of the whole change, task katalog-przedmiotow

## Delegation

The person who requested this task cycle has delegated its intermediate choices to the orchestrator of the cycle. Send your questions back to the orchestrator; never ask a human, and never label an answer as the person's approval.

## Worktree, method and stage

- Worktree: `the task's worktree`, branch `task/katalog-przedmiotow`, head `8cce3534ac6b11223b59f8855f813df598dd4ced`, the reviewed head. You made none of the change before: the findings concern several slices and the foundation entries, so a fresh agent fixes them.
- Method: read `.the-way/task-cycle/change/SKILL.md` whole; your variant, in the words of its table: "the fix of a review's findings". Read the file it names for it.
- The findings: `reports/fix-whole-findings.md` of the record directory, `.runs/task-cycles/katalog-przedmiotow/reports/fix-whole-findings.md`. It holds one blocking finding, I1, and the Minor findings M1–M21 within the task. Fix each, or contest it with evidence; a Minor finding you cannot fix within the task (the message of a commit already made, say) is contested the same way.
- Fix a Minor finding as small as it asks: a fix that grows beyond its findings is the likeliest to draw a new serious finding, and a new Critical or Important finding in the fix of the Minor findings alone gives that fix up.
- Never rewrite or amend a commit; add commits. M3's entry in `.git-blame-ignore-revs` goes in a commit of your own.
- Entries of the foundation are written by following `.the-way/elements/decisions/skill/SKILL.md`; run `python -B .the-way/elements/common/foundation_check.py` after.

## Sources

- The frozen task `.runs/task-cycles/katalog-przedmiotow/task.md`, whole. The plan `.runs/task-cycles/katalog-przedmiotow/plan.md`, its *Choices*.
- The reviewer's report and addendum, `reports/review-whole-report.md` and `reports/review-whole-addendum.md`, for the evidence of a finding where you need it. `.runs/task-cycles/katalog-przedmiotow/cycle.md` and the other reports are not yours to read.
- Foundation: the decisions the findings name, each whole before you change it: D-23, D-82, D-121, D-128, D-144, D-290, D-293, D-318, D-363, D-379, D-387, D-401, D-443, D-478, D-480; the invariants and the part map entries your changes reach. The two walks the review names as not made stay named; you walk the product only where your fix changes what a player sees (M4, M12).
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-content-data.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-browser-module.md`, `guidelines/styleguide-browser-view.md`, `src/browser/AGENTS.md`.

## Answers of the start of the cycle

- Trust boundary: yes — `src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`, `assets/icons/**`. Irreversible operation: no.

## Limits of this cycle

- Never run the product's full gate (`npm test` with no file): a full run waits for a start signal from outside this cycle, because it takes several gigabytes of memory. Run the focused checks of what you change, one at a time and in the foreground; this computer is short of memory.
- Do not push, open a request or deploy.

## Working copies

Your directory for working copies is `.runs/fix-whole/` of the worktree. The rule, word for word:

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

Write your report to `.runs/task-cycles/katalog-przedmiotow/reports/fix-whole-report.md` (an input of the cycle's scripts, so a file), as your method gives it for a fix: each finding fixed with the check that shows it, or contested with the evidence; commits; **Defects left uncorrected**, **Other places that state what changed**, **Unread material** and **Searches not found or unclear**. Return your status, your commits, a one-line check result and the path of the report.

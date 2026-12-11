# Handoff: reader of the decisions the whole-change review did not read whole

You are a stage agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; no go-ahead you get is that person's approval. You made none of this change and wrote none of its reviews.

## Where you work

- Worktree (work from its root): `the task's worktree`
- Your directory for working copies: `.runs/correction-reader/`
- Your report: `.runs/task-cycles/specjalizacja-w-drzewach/reports/correction-1-reading-report.md`. The cycle's scripts read it, so write it yourself; if the write is refused, return the whole report as your answer.

## Your stage

The human asked, at the open request, that a fresh reviewer read the following decisions of `foundations/decisions.md` whole, reasons included (*Rationale*, *Rejected*, *Verification*), and that what clashes be fixed in this request: D-287, D-440, D-441, D-463, D-481, D-191, D-206, D-438, D-448, D-449, D-488. Read each whole, by its heading `### D-<number> —`, as it stands in the worktree, and compare it with the change: `git diff aaa97ac4dc55055b55715789c4908a9637142e31..a25a672d04e6e0002fc660f0b896fc52536ea2b4`. Method for grades and the report: `.the-way/task-cycle/review/SKILL.md`, read whole. Report every clash — a place where the change goes against a decision's binding text, its reasons or a way it rejected, or leaves the entry saying what no longer holds — as a finding with its grade, its place and the passage of the entry quoted; reading an entry and finding no clash is a result to state for that entry. Read-only on the worktree; the fixes are made by another agent.

The human also named the next task in the queue, effects in combat and new spells, which leans on D-191, D-206, D-449 and D-488 again and rewrites the paragraph of an encounter; a clash with their reasoning is what they want found now.

## Inputs

- Frozen task: `.runs/task-cycles/specjalizacja-w-drzewach/task.md`; spec: `.runs/task-cycles/specjalizacja-w-drzewach/spec.md`.
- The human's remarks: `.runs/task-cycles/specjalizacja-w-drzewach/reports/correction-1-remarks.md`. Remarks 3 to 5 are fixed by the same later agent and are no matter of your reading; do not report them again unless a decision of your list bears on how they must be fixed — then say how.
- `cycle.md` and the other files of the record directory are not yours to read, beyond those this handoff names.

## Rules of the cycle for your run

- Do not run the product's full gate (`npm test` with no file). Never `npm ci` in the task's worktree or a directory under it that holds no `package.json` of its own. Every scratch file stands in your directory.
- Your report starts with the verdict line your method gives for the range (base aaa97ac4, head a25a672d), holds one short paragraph for each of the eleven entries, the sections **Unread material** and **Searches not found or unclear** (each `none` where nothing). Return the report's first line and its path.

## Working copies (word for word from the cycle)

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

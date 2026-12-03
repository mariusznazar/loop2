# Handoff — reading of the decisions the review of the whole change left unread, task mapy-maga (item 14 of the request, answered in correction 1)

## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send questions to the orchestrator in your report; never ask the human, never label anything as the human's approval.

## Worktree, method and boundary

- Worktree: `the task's worktree`, branch `task/mapy-maga`. Another agent changes files of this worktree while you read: read the change at the commit `3f71cb2e` through git (`git show 3f71cb2e:<path>`, `git diff 0f1152a8..3f71cb2e`), never from the working files, and change nothing.
- Method: `.the-way/task-cycle/review/SKILL.md` (`review-change`). You made none of the change and did not write its review. Your reading is narrowed by the human's remark to the decisions below; judge the change at `3f71cb2e` (range from the task's base `0f1152a84ec842d7822184526f4aff871ba999fb`) against them, and grade findings as your method gives.
- The remarks, word for word: `reports/correction-1-remarks.md` of the record (`.runs/task-cycles/mapy-maga/reports/correction-1-remarks.md`); item 6 is yours: „a fresh reviewer reads in full only the decisions this change adds or changes and the unchanged ones of *Decisions in play* about what the change touches — the decision on the map card among them, its list of checks whole — not all 131”.

## What to read, each whole, rationale, rejected options and list of checks included (`git show 3f71cb2e:foundations/decisions.md`)

- Added or changed by this change: D-120, D-289, D-308, D-310, D-327, D-466, D-468, D-477.
- Unchanged ones of the task's *Decisions in play* about what the change touches: D-18, D-24, D-58, D-119, D-126, D-136, D-144, D-175, D-187, D-314, D-316, D-325, D-333, D-388, D-398, D-427, D-428, D-429, D-438, D-448, D-449, D-464; the glossary entry `wall` (`foundations/glossary.md`); the invariants `first-exploration-discovery`, `instrument-game-agreement`, `content-identifiers`.
- The task's *Decisions in play*: `.runs/task-cycles/mapy-maga/task.md`, lines 167-213.

## What is already known

The request lists unfixed findings of earlier reviews, and the remarks answer them; a finding that only repeats one of them is none of yours. The other remarks of correction 1 (the chosen greyed cell, the card's link, the test data copy, the balance skill's sentences, a test comment) are being fixed by another agent.

## Answers of the two questions at start

- Trust boundary: yes — `src/browser/sim/saved-game.ts`.
- Irreversible operation: no.

## Your files

- Do not read `.runs/task-cycles/mapy-maga/cycle.md` or other files of the record directory, other than those this handoff names.
- Your directory for working copies: `.runs/reading/`.
- Report: `.runs/task-cycles/mapy-maga/reports/reading-review-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as your method gives it, first line `PASS 3f71cb2e` or `FAIL 3f71cb2e`, each entry you read whole named, with **Unread material** and **Searches not found or unclear** (`none` where nothing) and your line on working copies. Return the first line and the path.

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

Run no test and no measurement that is heavy; never `npm test` without a file.

# Handoff — review of the merges of `main`

The person who requested this cycle has delegated intermediate choices to the orchestrator. No answer here is that person's approval.

- Method: `.the-way/task-cycle/review/SKILL.md`, the review of the reconciliation with the target branch. Read it whole. Read-only; you made none of this.
- Worktree: `.`, branch `task/drogowskazy-w-programie`.
- Range: `bb25ff4f4..76ab191fe` — two merges of `main`: `0ce070aa9` (tidying after the cook's maps) and `76ab191fe` (opponents of the lands of a journey; `main` held saved-game version 55). In the second merge this change moved its saved-game version from 54 to 56.
- The question: do the two sides still hold together? `main` brought, among others, the decisions D-142 (changed), D-1510 to D-1513 and the attacks of opponents on a journey; this change adds the conditions „Odległość od obozu”, „Najdalej w tej podróży”, „Jestem w” and the direction „Dalej od obozu” (decisions D-1575 to D-1579, and D-290, D-305, D-375, D-376, D-443, D-548, D-988, D-118). Check among others: the new conditions in a fight on a journey; „Czas do możliwej napaści” beside the new conditions; a saved game of version 55 and older ones loading and carried (trust boundary: `saved-game.ts`, `program-check.ts`, `carried-*.ts` — check crafted input).
- Read: the frozen task `.runs/task-cycles/drogowskazy-w-programie/task.md` and the merge section of `reports/fix-report.md`. Select the guidelines and entries by what the merges touch.
- Directory for working copies: `.runs/review-merge/`.
- Report file: `.runs/task-cycles/drogowskazy-w-programie/reports/review-merge-report.md`. It is the input of the cycle's scripts, so write it as a file.
- Do not run the whole `tests/sim`, `tests/view` or `npm test`: CI run 53151356682 on `76ab191fe` passed on its second attempt (the first failed in one test of the local start on a taken port). Focused test files you may run: at least 5 GB of memory free, `--test-concurrency=2`, wait with a loop; larger batches, `tests/quality` and `npm ci` in the background through `python .runs/heavy/heavy.py -- <command>`.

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

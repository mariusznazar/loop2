# Handoff: review-whole

The person who requested this cycle has delegated intermediate choices to the orchestrator.

- Stage: review of the whole change, by `.the-way/task-cycle/review/SKILL.md`, read from the task worktree. You made none of the change. Read-only.
- Worktree: .runs/worktrees/porzadek-po-calej-podrozy (branch task/porzadek-po-calej-podrozy)
- Range: 99facb88304c40e60d2d9b2017e404be195c6f6a..e5fa732af
- Frozen task (read whole): .runs/worktrees/porzadek-po-calej-podrozy/.runs/task-cycles/porzadek-po-calej-podrozy/task.md . The review result its item codes refer to: .runs/przeglad-porzadku-podrozy/wynik.md
- No spec and no plan. The change was made as three slices with disjoint files, at the same time, each from the base: A (items 1-6, 9, 10, 17; commit 9565110af), B (items 7, 8, 16; 7ff2029bc, a3460d1ee, 147d4ca2a), C (items 11-15, 18 and the settlement row; 348001b10, 31722419c, and the follow-up e5fa732af). No slice had a review of its own. Judge also whether the slices hold together.
- Reports of the executors (read): executor-a-report.md, executor-b-report.md, executor-c-report.md, executor-c-2-report.md in .runs/worktrees/porzadek-po-calej-podrozy/.runs/task-cycles/porzadek-po-calej-podrozy/reports/
- Passed on by the mechanical check: A added src/browser/view/run-started.ts and changed scene files that import `startsRun`; B edited src/browser/view/tile-list.ts and added tests/browser/map-card-room.test.mjs outside the files its handoff listed.
- Material the executors left unread, to weigh: the invariants of the touched parts were read by heading or not one by one (A, C); B read guidelines/styleguide-browser-view.md only to line 1115 of 1459.
- Trust boundary: `src/browser/view/screen-address.ts` takes input from outside (the address); the change touches it. Check crafted input at that boundary.
- Screenshots of the card are in the report of B (addresses). The tile card reserves 4 rows on a journey for a label of two-digit negative coordinates; the task reckoned up to about 60 px of empty room, B measured 63.
- The proof that the game plays the same (sweep of every reference program before and after) is run by another agent; do not run it.
- Checks held back: all tests, and the whole directories tests/sim and tests/view, are not run locally; the orchestrator runs them in GitHub's CI on the request. Run the focused checks you need.
- Memory and heavy commands: at least 5 GB free before tests or a build; tests in 2 processes; `npm ci`, `tests/quality` and larger batches in the background through `python .runs/heavy/heavy.py -- <command>`; wait with a loop, never a fixed sleep. Break code on purpose only with the test meant to catch it. A browser only headless, one at a time, with 6 GB free.
- Your directory for working copies: `.runs/review-whole/` of the task worktree. Report path: .runs/worktrees/porzadek-po-calej-podrozy/.runs/task-cycles/porzadek-po-calej-podrozy/reports/review-whole-report.md (input of the script task-cycle/remarks_check.py, so write it as a file). Do not read the cycle record.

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

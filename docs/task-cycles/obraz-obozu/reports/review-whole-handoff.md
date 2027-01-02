# Handoff: review-whole — obraz-obozu

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer of the orchestrator is that person's approval.

- Worktree (work from its root): `the task's worktree`, branch `task/obraz-obozu`, cycle base `060e67a257e53a32bf246bc86064997242bb5867`, the-way pinned at `bbcd3b94`.
- Frozen task: `.runs/task-cycles/obraz-obozu/task.md`. No spec. The plan: `.runs/task-cycles/obraz-obozu/plan.md` (yours to read).
- Two questions at start: trust boundary — yes, new pictures under `assets/sprites/**`; irreversible operation — no.
- Your directory for working copies: `.runs/review-whole/`. Report path: `.runs/task-cycles/obraz-obozu/reports/review-whole-report.md`. That report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it, and return only the short answer your method gives.
- `cycle.md` and the other files of the record directory are not yours to read, except those named here.
- You are read-only: commit nothing and push nothing. The repository is public.
- Machine limits: before tests or a build check that at least 5 GB of memory is free (PowerShell `Get-CimInstance Win32_OperatingSystem`, FreePhysicalMemory); tests in at most 2 processes; wait for a result with a loop that reads the state, not a fixed sleep; `tests/quality`, `npm ci` and larger packs of tests always in the background through the shared queue `python .runs/heavy/heavy.py -- <command>`; break code on trial only with the test meant to catch it; never run the whole test command nor the whole directories `tests/sim` or `tests/view` (the full run is CI's); one browser at a time, headless, with at least 6 GB free. A fresh worktree may need `npm ci` through the queue.

Working copies (copied word for word): "An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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
shell variable: an empty variable turns the removal on the directory the shell stands in."

## Your stage

You are the reviewer of the whole change, an agent that made none of it. Read `.the-way/task-cycle/review/SKILL.md` (`review-change`) whole and `whole_change.md` beside it; other files it names as your step comes. Range: `060e67a257e53a32bf246bc86064997242bb5867..e7caac02122797904ec482c8e0dc3551807794a5`. Read the whole frozen task. You select your own foundation and guidelines.

The slices and their ranges (first commit excluded):

- The plan's Slice 1 was made as its Foundation entries: `060e67a25..b21ac834f` — no review of its own. Report `reports/foundation-report.md`.
- Slice 2: `b21ac834f..d4e417c52` — reviewed (trust boundary), PASS with no findings, `reports/review-slice-2-report.md`. No walk.
- Slice 3: `d4e417c52..98815f93c` — no review of its own. `reports/executor-3-report.md`.
- Slice 4: `98815f93c..9e597a84b` — no review. `reports/executor-4-report.md`. Mismatch passed on: `camp-lines.ts` and `scene-picture.ts` changed outside *Change*, on the orchestrator's sending back to merge repeats.
- Slice 5: `9e597a84b..f7b332ed3` — no review. `reports/executor-5-report.md`. Mismatch: `src/browser/sim/data/camp-scene.ts` changed outside *Change*; the tests were written after the code.
- Slice 6: `f7b332ed3..627fd1001` — no review. `reports/executor-6-report.md`. Mismatch: `page-watch.ts`, `scene-host.ts`, `game-view.ts` changed on sending back (repeats merged).
- Slice 7: `627fd1001..4fe45dcc8` — no review; it took a walk over: `reports/executor-7-report.md`. Mismatch: `end-window-game.test.mjs` and `page-saved-game.test.mjs` changed outside *Change*; on sending back, camp-scene data and view, three camp tests (repeat merged, place 2 moved 12 px off the chest).
- Slice 8: `4fe45dcc8..277c047e7` — no review; walk: `reports/executor-8-report.md`.
- Slice 9: `277c047e7..f5eb4766c` — no review; walk, cost and screenshots: `reports/executor-9-report.md`.
- After the slices: the fix of the red run of all tests: `f5eb4766c..e7caac02122797904ec482c8e0dc3551807794a5`, `reports/ci-fix-report.md`. It has no review of its own; you judge it.

The run of all the tests in CI after the slices: https://github.com/mariusznazar/loop2/actions/runs/53288885783 on `277c047e7` — red by one test, `cross-part-imports` (part 1); parts 2-4 passed. Repeat no test that this run gave on the same commit. A test of the branch's head after the fix is the final gate's, on the request.

Trust boundary: the change adds `assets/sprites/camp-signs.png`, served to the player's page; check crafted input there. No irreversible operation.

The target branch has moved since the base (the merge of the task of measurements, #350); the merge is made and reviewed later and is not yours.

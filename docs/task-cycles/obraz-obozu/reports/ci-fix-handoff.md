# Handoff: ci-fix — obraz-obozu

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer of the orchestrator is that person's approval.

- Worktree (work from its root): `the task's worktree`, branch `task/obraz-obozu`, cycle base `060e67a257e53a32bf246bc86064997242bb5867`, the-way pinned at `bbcd3b94`.
- Frozen task: `.runs/task-cycles/obraz-obozu/task.md`. No spec. Do not open the plan: what you need of it is copied below.
- Two questions at start: trust boundary — yes, new pictures under `assets/sprites/**`; irreversible operation — no.
- Your directory for working copies: `.runs/ci-fix/`. Report path: `.runs/task-cycles/obraz-obozu/reports/ci-fix-report.md`. That report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it, and return only the short answer your method gives.
- `cycle.md` and the other files of the record directory are not yours to read, except those named here.
- Commit your work on the branch, by paths; do not push the branch. Commit messages in English, in the form of the repository's history, ending with the attribution line your session gives, if any. The repository is public: no absolute path and no title of a private note in a commit or a tracked file.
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

One test of the run of all the tests in CI on `277c047e7` failed. Read `.the-way/task-cycle/change/SKILL.md` (`make-change`, variant "the fix of a review's findings"); in place of a findings file, here is the failing test with the words of the run's log. Fix it so that the part map and the invariant `cross-part-imports` hold (do not widen what a part depends on and add no exception), keeping every assertion the test had; run the failing test and the tests you touched. Also `python -B .the-way/elements/common/foundation_check.py`.

```
FAIL: test_every_import_of_the_repository_stays_within_the_part_map (test_cross_part_imports.CrossPartImports.test_every_import_of_the_repository_stays_within_the_part_map)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "tests/invariants/test_cross_part_imports.py", line 599, in test_every_import_of_the_repository_stays_within_the_part_map
    self.assertEqual(import_failures(texts, tracked, owners, dependencies, accepted), [])
    ~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
AssertionError: Lists differ: ["tests/sim/camp-scene-data.test.mjs:14 im[697 chars] on"] != []

First list contains 4 additional elements.
First extra element 0:
"tests/sim/camp-scene-data.test.mjs:14 imports '../../dist/browser/view/scene-figure.js' (src/browser/view/scene-figure.ts): the part simulation does not list the part browser-view in Depends on"

Diff is 815 characters long. Set self.maxDiff to None to see it.

----------------------------------------------------------------------
Ran 11 tests in 6.353s

FAILED (failures=1)
```

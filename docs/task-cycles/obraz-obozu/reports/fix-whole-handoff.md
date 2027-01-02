# Handoff: fix-whole — obraz-obozu

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer of the orchestrator is that person's approval.

- Worktree (work from its root): `the task's worktree`, branch `task/obraz-obozu`, cycle base `060e67a257e53a32bf246bc86064997242bb5867`, the-way pinned at `bbcd3b94`.
- Frozen task: `.runs/task-cycles/obraz-obozu/task.md`. No spec. Do not open the plan: what you need of it is copied below.
- Two questions at start: trust boundary — yes, new pictures under `assets/sprites/**`; irreversible operation — no.
- Your directory for working copies: `.runs/fix-whole/`. Report path: `.runs/task-cycles/obraz-obozu/reports/fix-whole-report.md`. That report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it, and return only the short answer your method gives.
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

You fix the findings of the review of the whole change, given in `reports/review-whole-findings.md` (`.runs/task-cycles/obraz-obozu/reports/review-whole-findings.md`). Read `.the-way/task-cycle/change/SKILL.md` (`make-change`, variant "the fix of a review's findings") whole, and the files it names as your step comes. Every finding of the file is yours, the blocking one first; answer with evidence one you hold wrong. A foundation entry is changed through the project skill `the-way-record-decision`. The range of your fix runs from `e7caac021`. Read of the guidelines what your changes need: `guidelines/coding.md`, `coding-browser-module.md`, `coding-content-data.md`, `testing.md`, `src/browser/AGENTS.md`, and of `guidelines/styleguide-browser-view.md` the rules the findings name; the skill `loop2-scene-art` before you change a figure's pose.

The screenshots of the camp lie on the branch `loop2/obraz-obozu` of the repository `mariusznazar/screenshots` (D-418), directory `loop2/obraz-obozu/`, pushed by slice 9 (`reports/executor-9-report.md`, its compose script `reports/executor-9-compose.mjs`). Where a fix changes what one of them shows (a figure's pose, the marks of the closer view), take that screenshot again from the built game and push it there, and give the new links with their commit for all six. The request's author judges the look from them.

A test of the part simulation may not import the browser view (invariant `cross-part-imports`). Run the test files you touch, the type check, `python -B .the-way/elements/common/foundation_check.py`, `python -B .the-way/instruction-files/check_instructions.py` and, for the styleguide's length, `tests/quality` files that measure it, through the queue.

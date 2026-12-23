# Handoff — the return step (`make-change`; your stage is the return step, none of the rows of the method's table of variants)

Method: `.the-way/task-cycle/change/SKILL.md`, with `.the-way/task-cycle/skill/return_step.md` and `.the-way/task-cycle/skill/foundation_step.md`, each read whole. An entry of the foundation is written by the `SKILL.md` of its element at the path `foundation_step.md` gives, read when you write one.

Paths are relative to the worktree `the task's worktree`; every path you edit begins with it. `R` is `.runs/task-cycles/strona-przegladu-rysunkow`.

## The change

Range `69af2bcb..421a741f` (`git log --first-parent 80866e7c..421a741f`; `origin/main`, `69af2bcb`, was merged in `6f3f5dca`). The task: `R/task.md`, read its *Settlements to record*, *Decisions in play* and projected entries. The spec: `R/spec.md`. The entries the change wrote stand in its first commit, `419f5f7a`; the report of their writer: `R/reports/foundation-report.md`.

Weigh besides: the choices of the cycle that may bind after the merge — the layout of a variant as `scripts/drawing-variants.mjs` reads it, and the refusals it makes; the landscape's trees named by their own keys (`0d6adad8`).

Running: Node tests with `--test-concurrency=3`, one run at a time, never the full `npm test`; check 6 GB of free memory before a browser; stop a process only by its number; never rebase, amend or reset a commit.

Your working directory: `.runs/return/`. Report: `R/reports/return-report.md`; where writing it is refused, return the report whole as your answer.

## Common to every agent of this cycle

The person who requested the cycle has delegated intermediate choices to the orchestrator. Send your questions to the orchestrator by returning them; never to the human.

**The first argument of every Read, Edit and Write and every `cd` begins with ``. A session of yours may open in the main checkout `the main checkout`, where the same files exist: executors of this cycle have twice edited them there by mistake.**

Worktree (work from its root, never from the main checkout): `the task's worktree`, branch `task/strona-przegladu-rysunkow`, base `80866e7c`. Target branch: `main`. The pinned the-way is `.the-way` of the worktree.

The files of `.runs/task-cycles/strona-przegladu-rysunkow/` that this handoff does not name, `cycle.md` among them, are not yours to read.

Working copies, word for word from the cycle's method:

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

Rules of this computer and of the product:

- Memory is short on this computer today. Before every opening of a browser, check that at least 6 GB of memory is free (`powershell -NoProfile -Command "[math]::Round((Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1MB,1)"`); open one browser at a time and close it right after the check.
- Node tests may run in the background without asking, one run at a time. Do not run the full gate (`npm test`); CI on the pull request runs it. Run long commands with `run_in_background`.
- The strongest model allowed in this session is opus.
- Numbers of new decisions start at D-600: another cycle, running at the same time, numbers from D-560.
- Commit by explicit paths (`git add <file>`), never `git add -A` or `.`; commit messages in English in the style of the history. After your first commit check `git log -1 --format=%ae` ends with `users.noreply.github.com` or is the address the history of the branch uses.
- Code is in English; what the game or the page shows the user is in Polish.
- Every command, Read and Edit works on paths under the worktree. A path of the main checkout (`<file>` without `.runs/worktrees/strona-przegladu-rysunkow`) is never edited; before your first edit check that your shell stands in the worktree.
- Another cycle (`krajobrazy-map`) works from commit `62c32fa5` of this branch: never rebase, amend or reset commits up to it. A change of `stage-landscape.ts`, `scene-host.ts`, `stage-light.ts` or `scene-landscape.ts` is named in your report with its commit.
- Other cycles stand on commits of this branch: never rebase, amend or reset any commit already made; a fix is a new commit.
- Memory rule of the day's advisor (binding from now): run Node tests with at most 3 processes (`--test-concurrency=3`) and Stryker with `--concurrency 3` — the same tests, fewer side by side; before a full set of tests, mutations or a browser check free memory and, under 6 GB, wait in the background and check every minute; a background command killed for lack of memory is no failed test, run it again later.
- Stop a process only by its number (`taskkill //F //PID <pid>`); never a kill by a filter, a window title or a name — other sessions run on this computer.

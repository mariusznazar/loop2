# Handoff — review of the whole change

You review the whole change as an agent that made none of it. Method: read `.the-way/task-cycle/review/SKILL.md` whole. You have no skill tool: read every method by its path.

- Worktree (your root): `.runs/worktrees/testy-na-kilku-maszynach`
- Range: `6f6a61a55630a9040c569eef856aa2a69e2d89d0..29aabef8f1758711f95a5a77127d58e0f637b48c`
- Frozen task, read whole: `.runs/task-cycles/testy-na-kilku-maszynach/task.md`
- Author's report: `.runs/task-cycles/testy-na-kilku-maszynach/reports/author-report.md`
- No spec, no plan. Select the foundation and guidelines yourself, by the parts of the change.
- Your report: `.runs/task-cycles/testy-na-kilku-maszynach/reports/review-whole-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so writing that file is required.
- Your directory for working copies: `.runs/review-whole/`
- `cycle.md` and other files of the record directory not named here are not yours to read.

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in."

## Scope of this request

The human asked for the split of the tests on GitHub in its own request, before the rest of the task. This request owes: *To do* 1 and 2, *Settlements to record* rows 1 and 2, and of *To do* 7 the `README.md` paragraphs and `guidelines/testing.md`, section "Test files in the gate". *To do* 3 to 6, the rest of 7 and row 3 come in a later request and are not missing here. The acceptance limit of 7 minutes and the equality of test counts are checked by the orchestrator on GitHub, the counts against one full unsplit `npm test` there (temporary, removed before the merge), since the full gate is not run on this computer.

## Trust boundary

The change touches `.github/workflows/tests.yml`, a trust boundary of the part map: check it against crafted input — the event, the token's permissions, secrets, the text of a request in a command, a step or job that lets a red or unrun run pass.

## The computer is nearly out of memory

Before every run of tests or a build check free RAM (PowerShell: `[math]::Round((Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1MB,1)`), run only at 5 GB or more. At most 2 processes of Node and Python tests at once. Never the full gate or a whole suite. Memory-heavy commands (tests of `tests/quality`, typecheck, build, larger batches) go in the background through the shared queue: `python .runs/heavy/heavy.py -- <command> [args...]`; a single light test file does not. Return questions to the orchestrator; never ask the human.

# Handoff — planner (`plan-task`)

Method: `.the-way/task-cycle/plan/SKILL.md`, read whole. Your stage: divide the change into slices and write `.runs/task-cycles/strona-przegladu-rysunkow/plan.md` and its size report `plan-size.md` beside it. No code.

Read whole: the frozen task `.runs/task-cycles/strona-przegladu-rysunkow/task.md` and the reviewed spec `.runs/task-cycles/strona-przegladu-rysunkow/spec.md` (its decision 12 settles the last finding of the spec's review).

Why the change is planned: it spans the scene's drawing code, a new page, a new script and server, a check of PNG files in two builds, the data of landscapes, tests of new invariants and several foundation entries.

Trust boundaries the change touches: `assets/sprites/**`, the variants under `assets/sprite-variants/`, the local server of the page. No operation that cannot be undone. The move of the-way's pin carried no checks.

Foundation and guidelines: the decisions D-04, D-45, D-73, D-76, D-271, D-273, D-316, D-317, D-349, D-415, D-539, D-540, D-550, D-551, D-552, D-553, D-554, D-555; the invariants `preview-server-access`, `application-build-kitchen-sink`, `application-build-output`, `sprite-file-content`, `sprite-credits`, `loop2-container-sprites`, `font-file-provenance`, `node-script-rules`, `function-and-file-size`, `design-token-sources`, `content-identifiers`; the parts `browser-view`, `simulation`, `build-tools`; the guidelines `guidelines/coding.md`, `coding-browser-module.md`, `coding-node-script.md`, `coding-content-data.md`, `styleguide-browser-view.md`, `testing.md`, `src/browser/AGENTS.md`, `.claude/skills/loop2-scene-art/SKILL.md`.

Numbers of the new decisions: D-600 and D-601. Put the foundation entries the spec names where your method puts them.

Another cycle (`wytwarzanie-rzemieslnika`) is running and changes data and code of the game; whoever merges later merges `main`.

Your working directory: `.runs/planner/`. Report: `.runs/task-cycles/strona-przegladu-rysunkow/reports/planner-report.md`. The report file is the input of the cycle's scripts; where writing it is refused, return the report whole as your answer.

## Common to every agent of this cycle

The person who requested the cycle has delegated intermediate choices to the orchestrator. Send your questions to the orchestrator by returning them; never to the human.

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

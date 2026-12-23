# Handoff — designer of the spec (`write-spec`)

Method: `.the-way/task-cycle/spec/SKILL.md`, read whole. Your stage: write the spec of the task, not code and no plan. Write it to `.runs/task-cycles/strona-przegladu-rysunkow/spec.md`.

Frozen task, read whole: `.runs/task-cycles/strona-przegladu-rysunkow/task.md`.

Open choices to settle (the task's *Questions carried to cycle*, and whatever else you find open):
1. how the page draws several dozen drawings at once within the browser's limit of WebGL contexts (check the limit in documentation);
2. how the drawing code takes a crop of the frame, a variant of the forest and a variant of the campfire or of the dust, while the game looks as before;
3. at which of its two tempos the dust repeats on the page;
4. whether the page has its own script and server or uses those of `scripts/kitchen-sink.mjs`;
5. where the variants lie and in what shape, and how the page tells a gap.

The task of the landscapes of maps (`krajobrazy-map`) is not merged into `main` at the base; the page shows the forest alone for now. Another cycle (`wytwarzanie-rzemieslnika`) is running and will change data and code of the game; whoever merges later merges `main`.

Foundation: read whole the decisions D-04, D-45, D-76, D-271, D-273, D-316, D-317, D-349, D-415, D-539, D-540, D-550, D-551, D-552, D-553, D-554, D-555 of `foundations/decisions.md`, and D-18, D-272, D-314, D-315, D-372 where your design reaches them; the invariants `preview-server-access`, `application-build-kitchen-sink`, `application-build-output`, `sprite-file-content`, `sprite-credits`, `loop2-container-sprites`, `font-file-provenance`, `node-script-rules`, `function-and-file-size`, `design-token-sources`, `browser-view-token-values` of `foundations/invariants.md`; the parts `browser-view`, `simulation` and `build-tools` of `foundations/part_map.md`.

Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-node-script.md`, `guidelines/coding-content-data.md`, `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`; and `src/browser/AGENTS.md`, `.claude/skills/loop2-scene-art/SKILL.md`.

Your working directory: `.runs/designer/`. Report: `.runs/task-cycles/strona-przegladu-rysunkow/reports/designer-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); where writing it is refused, return the report whole as your answer.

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

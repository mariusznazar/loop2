# Handoff — planner

The person who requested this cycle delegated intermediate choices to the orchestrator. Worktree: the task's worktree (work from its root). Method: .the-way/task-cycle/plan/SKILL.md (read it whole). Your directory for working copies: .runs/planner/.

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

Do not read cycle.md or other files of the record directory except those named here.

- Frozen task: .runs/task-cycles/porzadek-po-pierwszej-podrozy/task.md (read whole). Base: 62b15e56e.
- Plan path: .runs/task-cycles/porzadek-po-pierwszej-podrozy/plan.md; size report: .runs/task-cycles/porzadek-po-pierwszej-podrozy/plan-size.md; your report: .runs/task-cycles/porzadek-po-pierwszej-podrozy/reports/planner-report.md (this file is an input of the cycle's scripts; write it even if your tool warns about report files).
- Answers of step 4: trust boundary yes (src/browser/sim/saved-game.ts); irreversible operation no.
- The human fixed the division: three slices written IN PARALLEL, each in a worktree of its own — (1) the scene: item 1; (2) the journey's rules and data: items 2–5; (3) the reason of the greyed cell with the small remarks: items 6 and 7, and the row of Settlements to record (one sentence of D-310). So: no slice may depend on another, and no two slices may change one file. Where two would, say so and give the file one owner.
- Neighbour sessions: one changes the background of journey scenes and the lands' data in src/browser/sim/data/lands.ts; one changes maps, dishes and pictures of the fed (see the task's Context for its files). Do not plan changes there beyond what the task needs.
- Models for a slice's executor: cheaper is haiku, same is sonnet, strongest is opus. Set by your method's measure, with the reason where not cheaper.
- Foundation to read by identifier: D-289, D-310, D-118, D-1471, D-1040, D-21, D-130, D-164, and what you reach for in the parts browser-view and simulation. Guidelines: guidelines/coding.md, coding-browser-module.md, coding-simulation-module.md, coding-saved-game.md, coding-content-data.md, testing.md.
- Checks of a slice name test files, never whole directories and no gate. The human's rule: tests/sim and tests/view as whole directories run on GitHub only; the sweep and walk comparisons that prove the game plays the same run in parts of the seeds side by side (the orchestrator orders them).
- The first step of the cycle (task, "Questions carried to cycle"): check whether main moved the places the task's Context names; say what you found. Base 62b15e56e is the merge of PR 335.
- Write the plan short: this is a small change and five tasks wait for it. Never put an absolute path of a private note into a file.

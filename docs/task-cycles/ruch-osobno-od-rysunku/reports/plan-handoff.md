# Handoff — plan

You are dispatched by the task cycle of the-way; the user delegated intermediate choices to the orchestrator.

- Worktree: . — branch task/ruch-osobno-od-rysunku. Task's base fe5dce56. HEAD ec7115de: 79135d51 is this task's first commit (figure-parts.ts, already made, not to be planned again); ec7115de merges 042656b2 of task 2 (the drawings page, another task's work, not ours). Task 2 may still add commits; the orchestrator merges them.
- Method: .the-way/task-cycle/plan/SKILL.md (plan-task).
- Frozen task: .runs/task-cycles/ruch-osobno-od-rysunku/task.md — read whole.
- Reviewed spec (PASS): .runs/task-cycles/ruch-osobno-od-rysunku/spec.md — read whole. reports/parts-report.md holds the table action -> drawings.
- Write plan.md and plan-size.md in .runs/task-cycles/ruch-osobno-od-rysunku/. Report: .runs/task-cycles/ruch-osobno-od-rysunku/reports/plan-report.md
- Your directory for working copies: .runs/planner/
- Do not read cycle.md or other files of the record directory beyond those named here.
- Foundation: the entries the spec's *Foundation entries* and the task's *Decisions in play* name (foundations/decisions.md, invariants.md), and foundations/part_map.md for the parts touched. New decisions: D-710 to D-719. Settlements rows 1–4 of the task are recorded by the plan's *Foundation entries*.
- Guidelines: guidelines/coding.md, coding-content-data.md, coding-browser-module.md, testing.md, styleguide-browser-view.md, src/browser/AGENTS.md. Select per slice what it needs.
- Classes: the strongest class allowed is claude-opus-5-6; "cheaper" means claude-sonnet-5-6 or below, "same" claude-sonnet-5-6, "strongest" opus. Set each slice's Model by the-way's measure.
- Cycle checks that are not tests and need an owner in a slice or at the end: the one-time pixel comparison of the scene before (at fe5dce56) and after, for both characters and both sizes (acceptance criteria 1), and the look at the trial on the drawings page, both characters, normal and reduced motion, both directions, with screenshots for the request (criterion 2). The list of criterion 3 is in the spec, decision 11. Skill .claude/skills/loop2-play/SKILL.md tells how the game is run in a browser.
- Limits of this machine: memory is scarce. Node tests at most 3 processes at once (--test-concurrency=3); no run of the full gate (npm test) in a slice — CI runs it; one browser at a time, only with at least 6 GB free, closed at once.

## Working copies (word for word from the cycle's rules)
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

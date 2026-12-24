# Handoff — designer of the spec, task krajobrazy-map

## Delegation and stage

The person who requested this cycle has delegated intermediate choices to the cycle. You are the designer: your method is `.the-way/task-cycle/spec/SKILL.md` — read it whole. Stage boundary: the spec only, no plan, no code. Questions go to the orchestrator (return status `questions`), never to the human.

- Worktree (your root, work only here): the task's worktree (branch task/krajobrazy-map, base and head 62c32fa55eb12be04087dfd74cec1854e74ebec9)
- Frozen task, read whole: `.runs/task-cycles/krajobrazy-map/task.md`
- Spec to write: `.runs/task-cycles/krajobrazy-map/spec.md`
- Your report: `.runs/task-cycles/krajobrazy-map/reports/designer-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it even if a note says subagents return findings as text.
- Your directory for working copies: `.runs/designer/`
- The record file `cycle.md` and other files of the record directory that this handoff does not name are not yours to read.

## Answers of the start

- Trust boundary: yes — `assets/sprites/**`, where the twelve still pictures land.
- Irreversible operation: no.
- Open design choice the spec settles: the shape of the landscape layout in the map data (task, *Questions carried to cycle*), and with it how what lies on the ground (stream, cracks, tracks, patches of snow, edge of the rock), the far things that need their own size rule, the walls of the ravine, how the new drawings are authored and kept, how the pictures of one kind of place load, how light, weather and warmth are drawn by time and tokens, the drawings page (task item 19) and the forest variants (item 18). Name every other open choice you find.
- A spec for this task will be cut into slices by a planner; say where the change falls into parts that depend on each other.

## The base

The base is a commit of the not yet merged branch `task/strona-przegladu-rysunkow` (the drawings page, task 2 of the project plan). Its request merges into main before this one, so task item 19 and the fourth bullet of item 18 apply: the stage already accepts another forest than the data's there (`git diff 80866e7c 62c32fa5`). Its commits are not this task's change. That branch may still gain commits; whoever merges second merges main.

## Numbers

New decisions of this task are numbered from D-620 up.

## Foundation and guidelines to read

Decisions (each whole, from `foundations/decisions.md`; an entry runs to the next heading): D-18, D-43, D-132, D-271, D-314, D-315, D-316, D-317, D-320, D-322, D-349, D-365, D-372, D-415, D-464, D-550, D-551, D-552, D-553, D-554, D-555, D-600, D-601. Open others only where one of these links to it and your choice needs it.

Invariants (from `foundations/invariants.md`): browser-view-token-values, browser-view-framework, application-build-output, application-build-drawings, application-package-layout, application-build-layout, simulation-isolation, simulation-inputs, simulation-randomness, map-run-repeatability, content-identifiers, sprite-credits, sprite-file-content, design-token-sources, design-token-contrast, drawings-server-access.

Part map: `foundations/part_map.md`. Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-node-script.md`, `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`. Also `src/browser/AGENTS.md`, and the skill `.claude/skills/loop2-scene-art/SKILL.md` (how pictures of the scene are made here).

The projected wordings of the foundation entries stand in the task's *Decisions in play*; the foundation step of this cycle writes them, the spec does not rewrite them.

## Rules of this session

- Never run the product's full gate (`npm test`) on this computer: CI on the request is the gate. Focused Node tests may run in the background, one run at a time.
- A browser: one at a time across the machine's sessions, only with at least 6 GB of physical memory free, closed right after use.
- Long runs go through run_in_background.
- The try-out at `the try-out outside the repository` may be read, never written.

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.

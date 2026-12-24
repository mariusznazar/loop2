# Handoff — planner, task krajobrazy-map

## Delegation and stage

The person who requested this cycle has delegated intermediate choices to the cycle. You are the planner: your method is `.the-way/task-cycle/plan/SKILL.md` — read it whole. Plan and size report only, no code. Questions go to the orchestrator.

- Worktree (your root): the task's worktree (branch task/krajobrazy-map, base and head 62c32fa55eb12be04087dfd74cec1854e74ebec9)
- Frozen task, read whole: `.runs/task-cycles/krajobrazy-map/task.md`
- Reviewed spec, read whole: `.runs/task-cycles/krajobrazy-map/spec.md`
- Write: `.runs/task-cycles/krajobrazy-map/plan.md` and `.runs/task-cycles/krajobrazy-map/plan-size.md`
- Your report: `.runs/task-cycles/krajobrazy-map/reports/planner-report.md` (input of the cycle's scripts; write it even if a note says subagents return findings as text)
- Your directory for working copies: `.runs/planner/`
- Other files of the record directory are not yours to read.
- The base is a commit of the unmerged `task/strona-przegladu-rysunkow`, which merges into main first; its commits are not this task's change. New decisions are numbered from D-620.

## Answers of the start

- Trust boundary: yes — `assets/sprites/**` (the still pictures). A slice that touches it is marked so in its *Risk*.
- Irreversible operation: no.

## For the model and the order of slices

- The orchestrator works on claude-sonnet-5-6, so for a slice's *Model*: `cheaper` is Haiku, `same` is Sonnet, `strongest` is claude-opus-5-6. Drawing the landscapes and the visual judgments need design; set the class by the measure of your method with that in mind.
- The requester wants the change fast and accepts a higher cost: cut no more slices than the size rule needs.

## Additions to the task from the day's advisor, for the requester (2026-12-23)

- Room for seven resource-prop places (the spec, decision 4, holds it). Props are not added.
- The task's table of hours and weathers is confirmed by the requester from memory: the pairs stay data easy to change, and the request's description shows the table again.

## Notes of the spec's reviewer, for the builder

- The floor of the reach of shadows at line 122 is slightly too near: the bush's shadow reaches about line 118. The floor lies past the farthest prop's shadow.
- The drawings page shows the backgrounds with the weather standing still; the map „Las” has clear weather, so the forest variants lose nothing.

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

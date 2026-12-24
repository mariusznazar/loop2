# Handoff — reviewer of the spec, task krajobrazy-map

## Delegation and stage

The person who requested this cycle has delegated intermediate choices to the cycle. You review the spec of another agent: your method is `.the-way/task-cycle/spec/SKILL.md`, the review of a spec — read it whole. Read-only on the product and on the spec. Questions go to the orchestrator (status `questions`).

- Worktree (your root): the task's worktree (branch task/krajobrazy-map, base and head 62c32fa55eb12be04087dfd74cec1854e74ebec9)
- Frozen task, read whole: `.runs/task-cycles/krajobrazy-map/task.md`
- Spec under review: `.runs/task-cycles/krajobrazy-map/spec.md`
- Your report: `.runs/task-cycles/krajobrazy-map/reports/spec-reviewer-report.md` (input of the cycle's scripts; write it even if a note says subagents return findings as text)
- Your directory for working copies: `.runs/spec-reviewer/`
- Other files of the record directory are not yours to read.
- The base is a commit of the unmerged `task/strona-przegladu-rysunkow`, which merges first; its commits are not this task's change. New decisions are numbered from D-620.
- Besides the task: the day's advisor, for the requester, 2026-12-23, added that a later task places up to six resource props at once (today three), none farther than the bush (line 122); every one of the twelve landscapes leaves room for them with no tree or rock over it, and the props are not added. The spec holds this as a rule.

## Foundation and guidelines to read

Decisions (each whole, `foundations/decisions.md`): D-18, D-43, D-271, D-314, D-315, D-316, D-317, D-322, D-349, D-372, D-415, D-464, D-550, D-551, D-552, D-553, D-554, D-555, D-600, D-601. Invariants (`foundations/invariants.md`): browser-view-token-values, application-build-output, application-build-drawings, simulation-isolation, simulation-randomness, content-identifiers, sprite-credits, sprite-file-content. Part map: `foundations/part_map.md`. Guidelines: `guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-node-script.md`; of `guidelines/styleguide-browser-view.md` and `guidelines/testing.md` every section on the scene, pictures, tokens, the drawings page, test levels and what tests hold — the designer read both only in part, so look there for a rule the spec misses.

## Rules of this session

- Never run the product's full gate (`npm test`) on this computer: CI on the request is the gate. Focused Node tests may run in the background, one run at a time.
- A browser: one at a time across the machine's sessions, only with at least 6 GB of physical memory free, closed right after use.
- Long runs go through run_in_background.
- The try-out at `the try-out outside the repository` may be read, never written.

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.

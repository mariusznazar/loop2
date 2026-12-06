# Handoff — planner (task cycle `sciany-drabiny`)

The person who requested this cycle has delegated the intermediate choices to the orchestrator; no
answer here is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/sciany-drabiny, base and head 4b5997b2091c0ef478064873d09d4f26f0973be1. The process root is `.the-way` of this worktree (pin 0e88493bb5d2ccc316b49d25033cb8b2d460988d).
- Stage and method: planner, `.the-way/task-cycle/plan/SKILL.md`. Read it whole; read a file it names only when its step comes.
- Boundary: write the plan to `.runs/task-cycles/sciany-drabiny/plan.md`, its size report `.runs/task-cycles/sciany-drabiny/plan-size.md`, and your report. No code, no tests, no foundation entry, no commit.
- Frozen task (read whole): `.runs/task-cycles/sciany-drabiny/task.md`. Spec: none — the orchestrator found no open design choice and no reserved choice.
- Answers of the two questions at start: trust boundary yes — `src/browser/sim/saved-game.ts` and `assets/sprites/**` of the part map; irreversible operation none.
- Your directory for working copies: `.runs/planner/`.
- Your report path: `.runs/task-cycles/sciany-drabiny/reports/planner-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name.

## Working copies (copied word for word)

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

## Limits and context the orchestrator knows

- No agent of this cycle runs the product's gate (`npm test`). Focused tests, type checks and runs of the balance instrument are allowed. The orchestrator runs the base gate now in `.runs/base/`; do not touch that directory.
- The base holds merges made after the task's measurements: #196 (tutorial — D-482: a change that makes a hint's sentence untrue, or no longer the whole truth, corrects that sentence in the same change), #197 (modes `progression` and `check-map` of the balance instrument count on many threads — D-483) and #198 (pin). Plan for both.
- The task refinement left throwaway overlays and programs for the Matecznik trials in `the main checkout of the repository, .runs/sciany-drabiny-refine/` (read only; they are not reference programs).
- The request's description (written by the orchestrator at the end) has to show, per the task: the wall comparisons with and without the thing (*To do* 4), the measurements of the Martwa strefa and of Pustkowie (*To do* 7), each changed number of a map already in the game, the full `progression` measurement of all maps (*To do* 8), and the names of the three new maps and of the item on „Plecy” with the note *To do* 9 asks. Plan which slice produces each of these numbers and has them in its report.
- Choices the task leaves to the cycle (*Questions carried to cycle*), such as the group of „Wyrzuć — {rzecz}” in the rule panel (D-290), the words of its refusal (D-380) and its icon (D-291): make them in the plan and list them under *Choices*.

## What you read, by the orchestrator's selection

- Foundation (`foundations/decisions.md`, by identifier, each whole where the plan changes or goes against it; reach further selectively): the task's *Decisions in play* D-438, D-448, D-449, D-468, D-466, D-64, D-456, D-455, D-454, D-187, D-144, D-427, D-481, D-474, D-477, D-121, D-478; and D-119, D-128, D-136, D-179, D-183, D-184, D-290, D-291, D-325, D-327, D-380, D-451, D-453, D-457, D-458, D-460, D-461, D-465, D-469, D-475, D-479, D-480, D-482, D-483, D-428, D-429, D-386, D-206.
- Index of the decisions of the sections of maps, gathering and backpack, gear, items, catalog, balance measurement and discovery: `.runs/orchestrator/index.md`.
- `foundations/part_map.md` whole. `foundations/glossary.md`: the terms `wall`, `gear`, `rung` and any term the plan uses. `foundations/invariants.md`, by identifier: first-map-stock, first-map-balance, new-account-first-pass, save-version, saved-state-http-exchange, content-identifiers, program-closed-lists, program-world-reference, rule-state-from-pick, trip-transfer, trip-run-end, trip-plan-progress, instrument-game-agreement, balance-instrument-threads, balance-instrument-repeatability, balance-instrument-file-writes, sprite-credits, sprite-file-content, function-and-file-size, tracked-file-private-paths, and further ones the files you cut touch.
- Guidelines, each whole where you plan work of its kind: `guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-balance-instrument.md`, `guidelines/coding-browser-module.md`, `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`.
- Product skills an executor may need, by path: `.claude/skills/loop2-balance/SKILL.md`, `.claude/skills/loop2-scene-art/SKILL.md`, `.claude/skills/loop2-play/SKILL.md`; `src/browser/AGENTS.md`.

## What to return

Your status, a one-line note and the report's path; in the report: **Unread material** and **Searches not found or unclear** (each `none` where nothing), your *Choices*, reaches, working copies, and the checks you ran with command and exit code.

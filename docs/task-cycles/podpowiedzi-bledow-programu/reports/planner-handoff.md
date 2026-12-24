# Handoff: planner of `podpowiedzi-bledow-programu`

The person who requested this cycle delegated intermediate choices to the orchestrator; nothing here is that person's approval.

- Worktree (your root): `the task's worktree`, branch `task/podpowiedzi-bledow-programu`, base `6f6a61a5`.
- Method: read `.the-way/task-cycle/plan/SKILL.md` whole and follow it. You write `plan.md` and `plan-size.md` in `.runs/task-cycles/podpowiedzi-bledow-programu/` and return before any slice is made. No code.
- Frozen task (read whole): `.runs/task-cycles/podpowiedzi-bledow-programu/task.md`. Spec: none (no open design choice found at the start).
- Trust boundary: yes — the saved game gets a new field (`src/browser/sim/saved-game.ts`, the carrying of saves). Irreversible operation: no.
- The task's section "Do porównania ze scalonym stanem" is already compared: nothing changes what the game does. On `main` the save version is 29 (not 26); the "kind" of an item's name is `gender` (`plural` gives „wymagają”); items enter a backpack only by „Zbierz”, „Obchód”, „Wytwórz”, loot and „Załóż”; combat rules are the actions with `combat` and „Załóż” (`alsoInCombat`); crafting a campfire needs 6 sticks, lighting and flint 2.
- Parts touched (your starting judgment to check): simulation, browser-view; tests of the reference programs.
- Foundation to read: the decisions D-04, D-23, D-92, D-93, D-126, D-127, D-206, D-207, D-212, D-213, D-288, D-289, D-294, D-295, D-298, D-305, D-306, D-308, D-309, D-310, D-350, D-376, D-380, D-386, D-396, D-482, D-491, D-499, D-518, D-525, D-526, D-527, D-528, D-529, D-530, D-536, D-545, D-546, D-547, D-548 of `foundations/decisions.md`; the invariants `rule-state-from-pick`, `program-rule-pick`, `simulation-isolation`, `save-version`, `saved-game-reader`, `saved-program-edit`, `cross-part-imports`, `browser-view-token-values`, `design-token-sources` of `foundations/invariants.md`; `foundations/part_map.md`.
- Guidelines, each whole where its part is touched: `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-content-data.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`; `src/browser/AGENTS.md`.
- Settlements to record: the task's table holds 8 rows; the plan's *Foundation entries* cover rows 1–6 (with new decisions D-810 and up where one is needed), the slices rows 7 and 8.
- Your working-copy directory: `.runs/planner/`.
- Report: `.runs/task-cycles/podpowiedzi-bledow-programu/reports/planner-report.md`.

## Working copies (word for word from the cycle's skill)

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

## Limits of this cycle, set by the person who requested it

- Work only in this worktree. Other worktrees and the main checkout: read only.
- Node tests in the background, at most 3 processes at once (`node --test --test-concurrency=3 <files>`). Do not run the full gate (`npm test`) locally; CI on the request is the final gate.
- A browser: one at a time, only when at least 6 GB of memory are free, headless.
- Tasks 11 and 8 of project 3 run in parallel in other sessions (new actions, new creature effects, the save version). Do not prepare for their code; take the save version from `main` as it is now.
- New decisions of this task get numbers D-810 to D-829.
- Never `git stash`.

A question of yours comes back to the orchestrator as your return status; do not ask the human.
Do not read `cycle.md` or the other files of `.runs/task-cycles/podpowiedzi-bledow-programu/` that this handoff does not name.
The report file you write is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it at the path given.

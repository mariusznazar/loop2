# Handoff: reviewer of the spec

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You did not write the spec; you review it. You write no code and change neither the spec nor the task.

- Worktree (work from its root): the worktree's root, base commit 1afddb1d
- Method: `.the-way/task-cycle/spec/SKILL.md` — read it whole; you are its reviewer.
- Frozen task (read it whole): `docs/task-cycles/mechanizm-zamowien/task.md`
- Spec under review: `docs/task-cycles/mechanizm-zamowien/spec.md`
- Write your report to `docs/task-cycles/mechanizm-zamowien/reports/spec-review-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file; only if the write is refused, return the report whole as your answer.
- Your directory for working copies: `.runs/spec-review/`
- `cycle.md` and the other files of the record directory are not yours to read unless named here.

## Working copies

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

## The two questions at the start

- Trust boundary: yes — `src/browser/sim/saved-game.ts` (reads saved documents from outside) and the `carried-*.ts` readers if the change touches them; check crafted input there.
- Irreversible operation: no.

## Parallel work

The task „czary” (branch task/skutki-w-walce-i-czary, merges before this one) changes `saved-game.ts`, the save tests, `data/maps.ts` (only `suppresses` of the map deadZone), `combat.ts`, `combat-spells.ts`, `types.ts` (`CombatExchange`). It changes neither the shape of the map run or of a piece nor the copying of backpack and gear. Its new decisions are D-580 to D-599; this task's, if any, are D-730 to D-749. Slice 31 of task 5 is merged into this branch before any code.

## Foundation and guidelines

Decisions (`foundations/decisions.md`): D-120, D-131, D-133, D-135, D-136, D-175, D-179, D-187, D-188, D-206, D-213, D-302, D-316, D-327, D-329, D-341, D-368, D-376, D-439, D-448, D-455, D-464, D-469, D-474, D-484. D-136 binds in the wording of the task's *Decisions in play*, not yet in the log.
Invariants (`foundations/invariants.md`): `trip-transfer`, `trip-plan-progress`, `save-version`, `saved-game-reader`, `simulation-inputs`, `content-identifiers`.
Part map: `simulation`, `browser-view`.
Guidelines as the spec touches them: `guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-saved-game.md`, `guidelines/testing.md`, the parts of `guidelines/styleguide-browser-view.md` about the page of a map, the header of a map run and the rows of the lists.

Questions go to the orchestrator: return `questions`; never ask the human.

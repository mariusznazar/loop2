# Handoff: planner

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You divide the change into slices; you write no code.

- Worktree (work from its root): the worktree's root, base commit bf4a94ca (task 5 after its slice 31, merged in by fast-forward). No commit of this task yet.
- Method: `.the-way/task-cycle/plan/SKILL.md` — read it whole.
- Frozen task (read it whole): `docs/task-cycles/mechanizm-zamowien/task.md`
- Reviewed spec (read it whole): `docs/task-cycles/mechanizm-zamowien/spec.md` (PASS of its second review)
- Write `plan.md` and `plan-size.md` in `docs/task-cycles/mechanizm-zamowien/`, your report to `docs/task-cycles/mechanizm-zamowien/reports/planner-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file; only if the write is refused, return the report whole as your answer.
- Your directory for working copies: `.runs/planner/`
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

- Trust boundary: yes — `src/browser/sim/saved-game.ts` (reads saved documents from outside) and the `carried-*.ts` readers if the change touches them. Mark such a slice in *Risk*.
- Irreversible operation: no.

## Order and limits

- A note of the spec's review, not a finding: `movedToChest` lives in `pieces.ts`, while decision 7 of the spec puts the function that strips the mark into `made-here.ts`; the two files would probably import each other. Choose the function's place with that in mind.
- Task „czary” (branch task/skutki-w-walce-i-czary) runs in parallel and merges first: it changes `saved-game.ts` (version +1, combat verbs, reading of the last fight's exchange), `tests/sim/saved-game-fixture.mjs`, `carried-documents.mjs`, `carried-versions.test.mjs`, `data/maps.ts` (`suppresses` of deadZone), `combat.ts`, `combat-spells.ts`, `types.ts` (`CombatExchange`). Keep this task's changes in those files small and separate.
- Slices 32–42 of task 5 and then main are merged into this branch later, before the request.
- The starting order of this cycle: Node tests run in the background, one run at a time, at most 3 processes (`--test-concurrency=3`); no full gate (`npm test`) on this computer — CI on the request is the final gate; no long `progression` measurement; a browser only one at a time, with at least 6 GB of memory free, headless. The *Checks* of a slice name focused test files and no run of the gate.
- No game map asks for made pieces, so a player sees nothing new; the views are checked by tests on laid maps.

## What to read

Foundation as the spec and the task's *Decisions in play* name it (`foundations/decisions.md`, `foundations/invariants.md`, the entries of parts `simulation` and `browser-view` of `foundations/part_map.md`), and the guidelines: `guidelines/coding.md`, `coding-content-data.md`, `coding-simulation-module.md`, `coding-saved-game.md`, `coding-browser-module.md`, `testing.md`, `styleguide-browser-view.md`, `src/browser/AGENTS.md`.

Questions go to the orchestrator: return `questions`; never ask the human.

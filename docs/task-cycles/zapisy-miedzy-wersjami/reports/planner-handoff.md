# Handoff — planner

You are the planner of one task's change. Send questions to the orchestrator, never to the human.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`, base `32172129`.
- Method: read whole `.the-way/task-cycle/plan/SKILL.md`.
- Frozen task, read whole: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md` (Q15 was added during the cycle).
- Reviewed spec, read whole: `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md`
- Plan to write: `.runs/task-cycles/zapisy-miedzy-wersjami/plan.md`, size report `plan-size.md` beside it.
- Report path: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/planner-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/planner/`
- You write no code and run no test. The other files of the record directory are not yours to read.

## Answers already given

- Trust boundary: yes — the load of a saved game state, the reader and, where touched, `src/server/**` take crafted input. No operation that cannot be undone.
- Classes of model (WAY-229): the orchestrator works on Sonnet; `cheaper` is below it, `same` is it, `strongest` is Opus.

## Environment limits that bind the slices

- Node tests run one run at a time, so a slice's *Checks* name focused test files, never the gate; the full gate and the full `progression` measurement wait for a start signal the orchestrator gets.
- This computer runs Windows; CI on the request runs `npm test` on Linux and is the final gate.

## Foundation entries (read by identifier, each whole; never `foundations/decisions.md` whole)

Decisions: D-04, D-44, D-96, D-118, D-126, D-167, D-169, D-173, D-181, D-195, D-204, D-206, D-207, D-208, D-209, D-210, D-211, D-212, D-213, D-252, D-280, D-308, D-310, D-386, D-399, D-400, D-401, D-402, D-403, D-425, D-435, D-441, D-442, D-443, D-491, D-507, D-514, D-532.
Invariants: save-version, previous-save-slot, previous-save-programs-reader, saved-program-edit, copy-save, saved-state-http-exchange, player-save-isolation, expired-session-unsaved-progress, content-identifiers.
Part map: `foundations/part_map.md` (whole). Glossary: `foundations/glossary.md`, the entries of the spec's terms.

## Guideline files

`guidelines/coding.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-content-data.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-browser-api-client.md`, `guidelines/testing.md`, each whole; `guidelines/styleguide-browser-view.md` for its order-of-work example and the parts on dialogs, checkboxes, notices and the program panel; `src/browser/AGENTS.md`.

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

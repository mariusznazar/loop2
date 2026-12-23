# Handoff — designer of the spec

You are the designer of the spec of one task. The person who requested this cycle has delegated intermediate choices to the orchestrator; send questions to the orchestrator, never to the human.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`, base `32172129`.
- Method: read whole `.the-way/task-cycle/spec/SKILL.md`, you are the designer (`design.md` beside it).
- Frozen task, read whole: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md`
- Spec to write: `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md` (write it in Polish or English as the method and the repository give; the task and the foundation are the sources)
- Report path: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/designer-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/designer/`
- You write no code and run no test or check. The other files of the record directory (`cycle.md`, other reports) are not yours to read.

## The open choices the cycle found

The settlements of the task fix the behaviour; these are open:
1. The shape in which the game state and the saved document hold a program element (action, any part of a condition) or a trip-plan thing that the game no longer has: it keeps its old name, survives run, loop, copy, edit and save, and no new one can be added.
2. Where the rows of old names of removed or renamed elements stand, and how a test fails a change that removes from the game's data an element, item, skill, branch, map, creature or archetype without such a row.
3. The units of the reader of an older (or refused current) document beside the strict load: their interfaces, how they reuse the strict checks, and how the test holds that every field of a full current save is carried over or listed as skipped.
4. How restore of the previous save and the partial reset reach the server (the mark `afterRefusedLoad`, the route `POST /api/saved-game-reset`, or another way), given D-399, D-402 and invariant `previous-save-slot`.

The task is one change; the cycle decides after the spec whether it is planned in slices. Design only what these choices need, and name the foundation entries the change will write.

## Answers already given at the start

- Trust boundary: yes — the load of a saved game state and, where touched, `src/server/**` take crafted input.
- Irreversible operation: no.

## Foundation entries to read, each whole

Decisions (`foundations/decisions.md`): D-96, D-126, D-206, D-209, D-210, D-211, D-212, D-213, D-310, D-386, D-399, D-400, D-401, D-402, D-403, D-441, D-490.
Invariants (`foundations/invariants.md`): save-version, previous-save-slot, previous-save-programs-reader, saved-program-edit, copy-save, saved-state-http-exchange, player-save-isolation, expired-session-unsaved-progress.
Part map: `foundations/part_map.md` (whole).
Never read `foundations/decisions.md` whole.

## Guideline files, each whole

`guidelines/coding.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-content-data.md`, `guidelines/testing.md`, and `src/browser/AGENTS.md`.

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

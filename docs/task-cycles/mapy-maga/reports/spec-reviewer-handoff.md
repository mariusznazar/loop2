# Handoff — reviewer of the spec, task mapy-maga

## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send questions to the orchestrator in your report; never ask the human, never label anything as the human's approval.

## Worktree, method and boundary

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-maga`, base `0f1152a84ec842d7822184526f4aff871ba999fb`.
- Method: `.the-way/task-cycle/spec/SKILL.md` (`write-spec`) — read it whole, in its part for the review of a spec; read a file it names only when the step that names it comes.
- Your stage: the reviewer of the spec; you did not write it. Review it against the frozen task and the foundation entries below. You change nothing.
- The spec: `.runs/task-cycles/mapy-maga/spec.md`.
- The designer's report: `.runs/task-cycles/mapy-maga/reports/designer-report.md`.
- The frozen task (read it whole): `.runs/task-cycles/mapy-maga/task.md`.

## What the designer was asked

The open design choice: how the comparison of a wall with and without the thing it asks for composes the stock of a program, so that the row of the program with the thing carries the thing (*To do* 9, with *To do* 5 and D-468). The orchestrator added, answering the designer: no reason of the one-map stock is recorded (the record of the earlier cycle at commit 0bbc86ac, `docs/task-cycles/zapas-i-wskrzeszenie/reports/slice-04-executor-report.md`, item 3); and the same spec settles which programs the row without the thing leaves out (*To do* 5: „najlepszy program bez tłuka i opatrunków”, „najlepszy program bez Otula”; D-468: "the best reference program without the thing the wall asks for"). The observation on `neededBranches` and `wastelandCleanFlame` in the designer's report is not part of the spec's scope: the orchestrator handles it.

The background of the fault: `.runs/orchestrator/pr188.md` (search it for `stockOnMap` and „tłukiem”); you may read this one file outside the record.

## Answers of the two questions at start

- Trust boundary: yes — `src/browser/sim/saved-game.ts` (and, if touched, `src/browser/sim/previous-programs.ts`, `src/browser/view/judging-cache.ts`); it concerns the maps and suppressed skills, not the stock composition.
- Irreversible operation: no.

## What to read

- Decisions of `foundations/decisions.md`, each whole: D-468, D-469, D-448, D-449, D-438, D-427, D-428, D-429, D-18.
- Invariants of `foundations/invariants.md`: `instrument-game-agreement`, `balance-instrument-file-writes`, `balance-instrument-repeatability`.
- Part map `foundations/part_map.md`: the entries `balance-tools` and `simulation`.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-balance-instrument.md`, `guidelines/testing.md`.
- Code the spec rests on: `balance/progression.mjs`, `balance/engine.mjs`, `balance/cli.mjs` (the `progression` command), `tests/sim/reference-programs.mjs`, `tests/balance/progression.test.mjs`, and what they lead to.

## Your files

- Do not read `.runs/task-cycles/mapy-maga/cycle.md` or other files of the record directory, other than those this handoff names.
- Your directory for working copies: `.runs/spec-reviewer/`.
- Report: `.runs/task-cycles/mapy-maga/reports/spec-reviewer-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as your method gives it, with the sections **Unread material** and **Searches not found or unclear** (`none` where nothing) and your line on working copies. Return `PASS` or `FAIL`, and the report's path.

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

## A rule of this session

Never run `npm test` or any other full run of the product's test gate: the human asked that the full gate wait for a signal of the day's advisor, which only the orchestrator handles.

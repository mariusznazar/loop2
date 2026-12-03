# Handoff — designer of the spec, task mapy-maga

## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions to the orchestrator in your report; never ask the human, never label anything as the human's approval.

## Worktree, method and boundary

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-maga`, base `0f1152a84ec842d7822184526f4aff871ba999fb`.
- Method: `.the-way/task-cycle/spec/SKILL.md` (`write-spec`) — read it whole; read a file it names only when the step that names it comes.
- Your stage: the designer of the spec. Write the spec before any plan or code. You write no product code, tests or foundation entries.
- The spec: `.runs/task-cycles/mapy-maga/spec.md`.
- The frozen task (read it whole): `.runs/task-cycles/mapy-maga/task.md`, source commit of the product: the base above.

## The open design choice

How the comparison of a wall with and without the thing it asks for composes the stock of a program, so that the row of the program with the thing carries the thing (item 9 of *To do* of the task; item 5 says which rows the comparison has and from which candidate maps). Today `balance/progression.mjs` (`stockFor`, `stockOnMap`, `comparisonOf`) takes the whole stock of a program from the one candidate map that brought out the most pieces of the take list, and the manual runs of each candidate start from an empty chest; the decision D-468 records that, so the row of the program with the club on Las — jar holds no club. Where the fault was found: `.runs/orchestrator/pr188.md` (the description of the merged request of task 9; search it for `stockOnMap` and for „tłukiem") — you may read this one file outside the record. The fix tried there (the candidate's runs start from the stock of its own measurement) was built, measured and reverted, since it brought no stone.

The comparison must stay a comparison of the thing: item 5 and D-468 say that both rows take the stock by the same function from the same candidates, so they differ by the program alone; the main check of each map stays with the chain (D-438, D-448); no number of a map is tuned for the comparison (item 6). The task's other parts are settled by its *Settlements to record*, *Decisions in play* and item 6 (free numbers); the spec covers the choice above. Where you find another open design choice of the task, name it in your report.

## Answers of the two questions at start

- Trust boundary: yes — `src/browser/sim/saved-game.ts` (and, if touched, `src/browser/sim/previous-programs.ts`, `src/browser/view/judging-cache.ts`). It concerns the maps and the suppressed skills, not the stock composition.
- Irreversible operation: no.

## What to read

- Decisions of `foundations/decisions.md`, each whole: D-468, D-469, D-448, D-449, D-438, D-427, D-428, D-429, D-18.
- Invariants of `foundations/invariants.md`: `instrument-game-agreement`, `balance-instrument-file-writes`, `balance-instrument-repeatability`.
- Part map `foundations/part_map.md`: the entries `balance-tools` and `simulation`.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-balance-instrument.md`, `guidelines/testing.md`.
- Code and tests of the choice: `balance/progression.mjs`, `tests/balance/progression.test.mjs`, `tests/sim/reference-programs.mjs`, and what they lead to.
- The skill of the balance instrument: `.claude/skills/loop2-balance/SKILL.md`.

## Your files

- Do not read `.runs/task-cycles/mapy-maga/cycle.md` or the other files of the record directory, other than those this handoff names.
- Your directory for working copies: `.runs/designer/`.
- Report: `.runs/task-cycles/mapy-maga/reports/designer-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as your method gives it, with the sections **Unread material** and **Searches not found or unclear** (`none` where nothing), and your line on working copies. Return your status, your questions and the report's path.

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

# Handoff — review of the changes after the return step, task mapy-maga

## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send questions to the orchestrator in your report; never ask the human, never label anything as the human's approval.

## Worktree, method and boundary

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-maga`, HEAD `a8915f5b`.
- Method: `.the-way/task-cycle/review/SKILL.md` (`review-change`), the review of a later change of the cycle: range `ecc18af8..a8915f5b` (slices 16 and 17 and the second return step). Read-only: you change nothing tracked.
- The frozen task: `.runs/task-cycles/mapy-maga/task.md`: *To do* 5, 6 and 9 (lines 36-47), Q6 and Q7 (lines 80-94). The spec's decisions 3 to 5: `.runs/task-cycles/mapy-maga/spec.md` (lines 239-300).
- The slices' sections: `.runs/task-cycles/mapy-maga/plan.md`, *Slice 16* and *Slice 17*.
- Reports, claims to verify, in `.runs/task-cycles/mapy-maga/reports/`: `executor-16-report.md`, `executor-17-report.md`, `return-2-report.md`, and the files beside them (`executor-17-screening.txt`, the tables `executor-17-*.md`, the earlier `executor-16-progression.md`).
- Foundation entries, each whole: D-427, D-428, D-438, D-448, D-449, D-468, D-477, D-144 (`foundations/decisions.md`). Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-balance-instrument.md`, `guidelines/coding-content-data.md`, `guidelines/testing.md`.

## What binds this change

The answers of the day's advisor, given in the human's name (autonomous mode), after the cycle stopped on the comparison of Martwa strefa (the thing did not come out better):

- „pytanie 1 — a, z zasadą zamiast strojenia […] nie układaj programu tak, żeby wygrał, tylko popraw jedną zasadę budowy programu wzorcowego z rzeczą […] Zapisz tę zasadę w opisie prośby i […] dopisz ją tam [skill loop2-balance] w obu kopiach — dotyczy każdej przyszłej mapy, nie tylko tej.” and „dalej gorsza → nie przepisuj programu drugi raz”.
- „walka — czytasz zasadę dobrze, tak zostaje. Otul — a. […] jedną zasadę, która obejmuje oba przypadki: reguła, która zabiera czas przetrwaniu (wytwarzanie, zbieranie na rzecz, opatrywanie poza walką), stoi pod wszystkimi grupami programu bazowego; reguła, która sama jest przetrwaniem dzięki rzeczy albo czarowi (cios tłukiem w walce, Otul przeciw zimnu), stoi w swojej grupie przetrwania nad bazowym odpowiednikiem. […] program z Otulem i Skraj lasu zostają bez zmian.”

After slice 16 Martwa strefa came out not harder than Las — jar, so slice 17 applied *To do* 5's smallest change of a free number; no number is changed for a comparison.

## Answers of the two questions at start

- Trust boundary: yes in the task; this range changes only a seed of a test of the load.
- Irreversible operation: no.

## Your files

- Do not read `.runs/task-cycles/mapy-maga/cycle.md` or other files of the record directory, other than those this handoff names.
- Your directory for working copies: `.runs/review-later/`.
- Report: `.runs/task-cycles/mapy-maga/reports/later-review-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as your method gives it, first line `PASS a8915f5b` or `FAIL a8915f5b`, with **Unread material** and **Searches not found or unclear** (`none` where nothing) and your line on working copies. Return the first line and the path. Finish or stop any background work of your own before you return.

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

Never run `npm test` without a file, or any other full run of the product's test gate: the human asked that the full gate wait for a signal of the day's advisor, which only the orchestrator handles. A full measurement takes about 30 minutes in three processes side by side, and a run unfinished 30 minutes after it started is stopped.

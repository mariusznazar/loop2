# Handoff — review of the whole change

You are the reviewer of the whole change of this cycle. Method: `.the-way/task-cycle/review/SKILL.md` —
read it whole and follow it. You made none of the change. Read-only: change no tracked file, commit nothing.
The person who requested the cycle delegated intermediate choices to the orchestrator.

- Range: b4980988..57cc1122 (the whole change; the target branch `main` has not moved).
- Frozen task (read whole): `.runs/task-cycles/zbiorcze-poprawki/task.md`. Plan: `.runs/task-cycles/zbiorcze-poprawki/plan.md`. No spec.
- You select your own foundation and guidelines by the parts of the change.
- Trust boundary: yes — `assets/sprites/**`, `assets/sprite-variants/**`. Irreversible operation: none.
- Your report: `.runs/task-cycles/zbiorcze-poprawki/reports/review-whole-report.md`. Your directory for working copies: `.runs/review-whole/`.

## Slices and their ranges

| Slice | Range | Review of its own |
|---|---|---|
| Foundation entries | b4980988..86b80c0d | with slice 1 |
| 1 | 86b80c0d..03bdecfd | yes, PASS |
| 2 | 03bdecfd..f42c5599 | yes, PASS |
| 3 | f42c5599..11786d52 | no |
| 4 | 11786d52..435e3561 | no |
| D-271 and styleguide line (after slice 4) | 435e3561..81451777 | no |
| 5 | 81451777..e9e24d4f | no |
| 6 | e9e24d4f..41630793, and baa4d1ff (rename) | no |
| 7 | 41630793..0b9d4a3b | no |
| D-536 (after slice 7) | baa4d1ff..8a0e85fe | no |
| 8 | 8a0e85fe..57cc1122 | no |

The three groups were made by one executor each (a departure from the-way's one executor a slice, by a
decision of the advisor of the day who acts for the human), so the slices 1-4 share a report, and so do 5-7.

## Reports to read

- `.runs/task-cycles/zbiorcze-poprawki/reports/executor-1-report.md` (slices 3, 4 and D-271 are unreviewed), `executor-2-report.md`,
  `executor-3-report.md`, in the same directory.
- Mechanical checks passed on: files changed outside a slice's *Change* are named in each executor report.
- Minor findings of the review of slices 1 and 2 (`.runs/task-cycles/zbiorcze-poprawki/reports/review-slices-1-2-report.md`): read them;
  list in your report those that belong to this change, within the task, so that they are fixed, and
  grade them yourself.
- Known: a walk was not repeated after the rename in baa4d1ff; `npm test`, `progression` and the rest of
  `tests/sim` and `tests/view` were not run by the executors (CI runs the gate on the request).
- The task's acceptance criteria ask for old saves to load and the map measurement to give the same
  results; the plan shows it by the sim tests' state assertions.

## Working copies (word for word from the cycle skill)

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

## Limits of this computer (from the human who started the cycle)

- Before every test run and every build check that at least 5 GB of RAM is free
  (PowerShell: `(Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory` is in KB).
- At most 2 test processes at once (`node --test --test-concurrency=2`, no pytest parallelism above 2).
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared
  queue: `python .runs/heavy/heavy.py -- <command>`.
- Never run the full gate (`npm test`) locally; CI on the pull request runs it.
- One browser at a time, headless, and only with at least 6 GB of RAM free.
- A full balance measurement (`--full`) is not needed for this task.

## Common to every agent of this cycle

- The person who requested the cycle delegated intermediate choices to the orchestrator. Send questions
  to the orchestrator, never to the human.
- Work only in the worktree `.runs/worktrees/zbiorcze-poprawki`
  (branch `task/zbiorcze-poprawki`, base b4980988). Never change the main checkout.
- Do not read `cycle.md` or other files of `.runs/task-cycles/zbiorcze-poprawki/reports/` unless this
  handoff names them.
- Your report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write
  it as a file even if a note says subagents should return findings as text.
- Commit by explicit paths only (`git add <file> ...`), messages in English in the repository's style; never push.

# Handoff — the return step, task `pomiar-na-wielu-rdzeniach`

## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator of the cycle. You do not ask the human; your questions go to the orchestrator through your report. Never label an answer or a choice as that person's approval.

## Where you work

- The same worktree and branch as before: `the task's worktree`, branch `task/pomiar-na-wielu-rdzeniach`, head `afd98ae61c9bfefd2d7345c3b0ca83116980590e`. The two commits after `ce276c935756721be4e2692131040caf1f438d2d` only add and remove the cycle's record. The shell starts in another checkout: change into the worktree in every command.
- Your directory for working copies stays `.runs/author/`.
- Your report: `.runs/task-cycles/pomiar-na-wielu-rdzeniach/reports/author-return-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it; if your tool refuses the write, return the report whole as your answer.

## Your stage and its boundary

- Stage: the return step, `.the-way/task-cycle/skill/return_step.md`, written as the foundation step writes, `.the-way/task-cycle/skill/foundation_step.md`; both read whole. You commit as `.the-way/task-cycle/change/SKILL.md` gives (section 6, commit and report). Push nothing.
- The range of the change: base `4d28da905c078481ee6f51b88bc92d1b9442435f`, head as above.
- The frozen task: `.runs/task-cycles/pomiar-na-wielu-rdzeniach/task.md`. Since it was accepted, the human changed one requirement after seeing the measurements: the speed asked of both measurements is now "at least 4.5 times faster on this computer" than on the fork point, in place of 8 times; the reason given is that 8 times was set on a wrong count of the processor, which has 14 physical cores, 8 of them slower, and 20 logical processors, and that its purpose, no hour of waiting per request, is met at about 4 minutes. The code is kept as it is.
- This stage runs no heavy measurement (no full `progression`, no full comparison of a wall) and no full suite: those wait for a signal of the human.
- Not a fix: the open Minor finding of the review of your fix (the overlays of the new case restored outside `finally`) is not yours to fix here.

## Choices of the cycle, for the rule on a choice that binds after the merge

Copied word for word from the cycle's table of questions and choices:

| Q-6 | *Questions carried to cycle* 1: how to divide the work among threads | pieces: the stock of a program, the map runs of up to 25 seeds, the earning loops of up to 5 seeds, put together in the main thread in the order of the seeds | `reports/author-report.md`, Choices 1 | one piece per program and map; the branches of the map tree alone | more messages between threads; the invariant's tests hold the order | author |
| Q-7 | *Questions carried to cycle* 2: how the overlays of `check-map` reach the workers | the main thread reads the overlay files once and hands the parsed overlays to each worker, which lays them in the same order | `reports/author-report.md`, Choices 2 | each worker reading the files again | a worker on other data; the invariant's tests of overlays hold it | author |
| Q-8 | *Questions carried to cycle* 3: synchronous or asynchronous calls | `measureProgression`, `runCommand` and `withOverlays` give promises, and the callers in `tests/balance/` await them | `reports/author-report.md`, Choices 3 | a synchronous copy of the orchestration beside an asynchronous one | a caller that lays an overlay and does not await reads restored data | author |
| Q-9 | Worker threads or child processes; the plain functions on one thread; the stocks of the opener's rows used again | worker threads; `--jobs 1` counts in the calling thread; the measurement with the opener's character takes the opener's stocks, on one thread too | `reports/author-report.md`, Choices 4 to 6 | child processes; counting the same stock twice | a second path of computation, held by the identity checks | author |
| Q-10 | The task says "cores less one" and the computer has 14 cores and 20 logical processors (review finding M-1) | the logical processors the operating system reports, less one; D-483 says so | `reports/review-whole-findings.md` M-1; the task's *Context*, which counts 20 cores | physical cores, 13 threads here | a default number the human did not mean | fix 1, request |
| Q-11 | The row of D-483 gives GB and MB without their base | a GB as 1024³ bytes, a MB as 1024² | `reports/author-report.md`, Foundation step | decimal units | the default differs by a thread or less | author, request |

## What you read

The foundation entries and guideline files of your first handoff, `reports/author-handoff.md`, as far as the comparison needs them, and what the method of the return step has you search for.

## Working copies

As the paragraph on working copies in your first handoff gives; its words hold unchanged for this stage.

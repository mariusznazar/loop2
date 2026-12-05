# Handoff — the fix of the findings of the review of the whole change, task `pomiar-na-wielu-rdzeniach`

## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator of the cycle. You do not ask the human; your questions go to the orchestrator through your report. Never label an answer or a choice as that person's approval.

## Where you work

- The same worktree and branch as before: `the task's worktree`, branch `task/pomiar-na-wielu-rdzeniach`. The shell starts in another checkout: change into the worktree in every command.
- Your directory for working copies stays `.runs/author/`.
- Your report: `.runs/task-cycles/pomiar-na-wielu-rdzeniach/reports/author-fix-1-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it; if your tool refuses the write, return the report whole as your answer.

## Your stage and its boundary

- Method: `.the-way/task-cycle/change/SKILL.md`, variant "the fix of a review's findings".
- Findings file: `.runs/task-cycles/pomiar-na-wielu-rdzeniach/reports/review-whole-findings.md`. The review's report, `reports/review-whole-report.md`, and its evidence, `reports/review-whole-evidence/`, are yours to read as well.
- The fix's range runs from the reviewed head `bb0f527ade42f156252767ab465e66159444dd94`. Commit your fix and return before the review of the fix. Push nothing and open no request.
- Run the affected checks again. A finding you hold wrong, or cannot fix within the task, you answer with evidence.

## What binds the fix

- The frozen task, `.runs/task-cycles/pomiar-na-wielu-rdzeniach/task.md`, and the foundation entries, D-483 and `balance-instrument-threads` included, as before.
- The orchestrator's reading of the task's scope: its *To do* concerns the balance instrument. A change of the game's simulation (`src/browser/sim/`) is not part of this fix.
- Whatever you change to answer I-1 keeps the results identical to the fork point, keeps the default number of threads of D-483 and the memory a thread takes within the 300 MB that decision counts for it (measure it where your change could raise it), and adds no library.
- On I-1: the review says its probe bounds what a division of work on threads can give, and names further removal of repeated work as outside that bound. Your first report gives 3856.8 s of processor time in 251.2 s of wall-clock time, 15.4 threads busy on average of 19, for one head of yours. Measure where the time of the current code goes before you answer the finding, for the full `progression` and for `check-map` alike. Neither report measured the share of a thread's time that the runtime spends collecting garbage, or what the settings of a worker's heap change in it; that this holds anything is an unverified guess of the orchestrator. Nothing here asks for a figure the computer does not give: where the criterion stays out of reach, say so with the numbers measured.
- Base times of the fork point, which did not change, may be reused: the full `progression` 1330.5 s (your run alone), `check-map` on `balance/overlays/example.json` 283.5 s (the review's run alone, `reports/review-whole-evidence/base-checkmap.time`). Keep the time files and standard error of every timed run you report in your directory of evidence, `reports/author-fix-1-evidence/`, so that each figure of your report and of the skill's "Timing" stands in a file.

## Running things on this computer

- The full suite is not yours to run: never run `npm test` without naming test files. The human has bound the cycle to start no full gate before a signal.
- About 14.7 GB of memory was free at 16:09; below about 4 GB free the harness kills processes. Read the free memory before a run on many threads. Other sessions work on this computer; stop only processes you started yourself.
- Results of measurements do not enter the repository (D-429); `check-map` and `progression` tables name programs by labels only (D-428).

## Git

Commit messages in English, in the form the history of this repository uses (`type: :emoji: description`). Add files by path, never `git add -A`, `git add .` or `git commit -a`.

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

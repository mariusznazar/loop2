# Handoff — review of the return step

You review the commit of the return step as an agent that did not make it. Method: read `.the-way/task-cycle/review/SKILL.md` whole. You have no skill tool: read every method by its path.

- Worktree (your root): `.runs/worktrees/testy-na-kilku-maszynach`
- Range: `203501784df3cf6c0178191062d9ff7cf18adad5..731e0a98e55986a2f55faad1768856edd82658cf`
- Task: `.runs/task-cycles/testy-na-kilku-maszynach/task.md`; this request owes *To do* 1 and 2, *Settlements to record* rows 1 and 2, and of *To do* 7 the `README.md` paragraphs and `guidelines/testing.md`, "Test files in the gate".
- The entries the step writes or corrects, and its report: `.runs/task-cycles/testy-na-kilku-maszynach/reports/return-report.md`
- Your report: `.runs/task-cycles/testy-na-kilku-maszynach/reports/review-return-report.md`; it is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so writing that file is required.
- Your directory for working copies: `.runs/review-return/`
- `cycle.md` and other files of the record directory not named here are not yours to read.

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in."

## The computer is nearly out of memory

Check free RAM before any test or build (PowerShell: `[math]::Round((Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1MB,1)`), run only at 5 GB or more, at most 2 test processes, never the full gate. Memory-heavy commands go through `python .runs/heavy/heavy.py -- <command>` in the background. Return questions to the orchestrator; never ask the human.

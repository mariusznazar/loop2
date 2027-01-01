# Handoff — walks of the journeys in the real game, task proby-podrozy

The person who requested this cycle has delegated intermediate choices to the orchestrator. No answer you get is that person's approval.

## Your stage

You make the walk through the running product of "To do" 6 of the task, as `.the-way/task-cycle/change/walkthrough.md` gives a walk (read it whole, and `ui_check.md` beside it), with the skill file `.claude/skills/loop2-play/SKILL.md` for running and operating the game. You write no product code, commit nothing and push nothing; a defect you find you report with its reproduction, and the orchestrator has it fixed. This replaces the sentence of `walkthrough.md` that has the walker correct a fallen case.

- Worktree of the task, your root: `the task's worktree`, head `3c22b051623cbfd9ff86eafb88b007c215f7a57c` (the numbers that go into the game).
- Frozen task, read whole: `.runs/task-cycles/proby-podrozy/task.md`. The cases are every clause of "To do" 6, one row or more each; do not drop one silently.
- The two programs, "byle jaki" and "rozsądny": `.runs/proby-podrozy/programs.mjs` (read only), "To do" 2.
- Also watch and report, asked by the task's advisor: past about the 29th tile, where the quiet before an attack falls to 5 minutes, does the character still find time to eat, dress a wound and light a fire? Say what you saw, with minutes and tiles, and say plainly whether it looks bad to play (one fight after another).
- Your report: `.runs/task-cycles/proby-podrozy/reports/walk-report.md`; it is the input of the cycle's scripts, so write it there. It holds the table of cases with verdicts (widziane / nie działa / niesprawdzone, each with the reason), "what I did not check", and the defects found. Other files of the record directory are not yours to read.
- Your directory for working copies: `.runs/walk/`. A review of the change runs tests in the task's worktree at the same time, and a build there rewrites `dist`: make your own worktree of the head under `.runs/walk/`, populate its `.the-way`, install with `npm ci` through the queue, and run the game from it. The previous version of the saved game (for the case of loading a real save of the previous version with a journey going on) needs a second such worktree of a commit before the current saved-game version; play a journey there and take its real save.

## Running things on this computer

- Before every build and browser start check free memory: at least 5 GB for a build, at least 6 GB for a browser. One browser at a time, without a window. Close it and stop the local game when you end.
- `npm ci` and larger batches of tests in the background through `python .runs/heavy/heavy.py -- <command>`; wait by a loop that checks, never a fixed sleep. Run no test suite.
- Make independent parts beside one another where they need no second browser.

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

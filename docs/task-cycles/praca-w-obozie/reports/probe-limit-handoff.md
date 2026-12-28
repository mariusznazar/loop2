Handoff: the time probe of the camp minute (To do 1 of the task), before anything else is made.

Delegation: the orchestrator of the task cycle, for the user. You measure; you change no product code, no test and no file git tracks, and you commit nothing.

Worktree (work from its root): the task's worktree
Frozen task: .runs/task-cycles/praca-w-obozie/task.md (read it whole; base commit 0fb06f6e).
Your directory for working copies: .runs/probe-limit/
Report path: .runs/task-cycles/praca-w-obozie/reports/probe-limit-report.md (the input of the cycle's scripts).
You do not read cycle.md or other files of the record.

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository." Before you return, remove your copy by its full path and say so in the report; keep beside the report the probe script and the command, as `reports/probe-limit-*.mjs`.

What to measure
- A sketch of the camp minute for 12 characters after 30 days away (43 200 game minutes each), in Node on this computer. Every character has a camp program, and food, fuel and ingredients never run out (and the chest has room, or the sketch keeps it having room), so all work all the time.
- The limit is 5 s. You do not raise it.
- The sketch must be realistic in cost, or the number is worthless: build on the real simulation code as built (the camp program types and data, rule and condition evaluation, chest operations, practice and level changes, random draws), with one common pass in the team's order over the minutes, as the catch-up of loops goes (src/browser/sim/loop.ts). Do everything per minute that "To do" 2-7 of the task requires: satiety falling, eating by rule, the common campfire burning, lighting and feeding, crafting with ingredients taken at completion and the check that the result fits, "leave at least N", stop reasons and their time, the report's counts. Name what the sketch leaves out and how much it could add.
- Measure two forms: (a) minute by minute; (b) skipping to the next event (end of an action, hunger, end of fuel, a change in the chest), at least as an estimate backed by a measurement, with its gain over (a) and what it costs in code and in the risk of a result differing from the open game. Also measure the layout half in the camp, half in loops, and all in loops (today's code), where that is cheap; say which you measured.
- Give a mix of programs that is not the cheapest possible: several rules per program, conditions that read the chest.
- Repeat each measurement at least three times; give Node version, processor, free memory, and whether other work was running (another session is building on this computer).

Running on this computer: before a build or a measurement check that at least 5 GB of memory is free; run builds and measurements through the shared queue: `python .runs/heavy/heavy.py -- <command>` (in the background), and wait for a result with a loop, never a fixed sleep. Dependencies are installed (npm ci done). Do not run the full test suite.

Read before you start: AGENTS.md of the worktree, src/browser/AGENTS.md, guidelines/coding.md (only for how the simulation is built; the sketch is throwaway).

Report: status, the numbers per form and layout, a verdict "fits in 5 s / does not fit", what in the sketch is the cost, the form you recommend for the implementation and why, what an implementer must not do if the limit is to hold, anything in the task that the sketch showed to be unclear or contradictory, Unread material, Searches not found or unclear, the commands with exit codes. Return to me only the short form: status, the numbers, the verdict, your recommendation, the report path.

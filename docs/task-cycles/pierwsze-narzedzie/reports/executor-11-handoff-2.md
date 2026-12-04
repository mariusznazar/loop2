# Handoff: executor of slice 11, second turn, task pierwsze-narzedzie

You are resumed in your slice. Your first handoff (`reports/executor-11-handoff.md`) holds apart from what follows.

## The places your report names

Your report names four places outside your *Change* that state the count of the reference programs, which your slice raised: `.claude/skills/loop2-balance/SKILL.md` (about lines 116 and 336) and its copy `.agents/skills/loop2-balance/SKILL.md` (the same lines). No slice's *Change* holds them, so the orchestrator sends you back to change them. Count the reference programs of `tests/sim/reference-programs.mjs` as the code gives them and state that count. Change nothing else in those files, save where a sentence beside the count states a time that the count makes wrong; say so where you see one, and change no time you did not measure. Keep the edit to the numbers.

Commit by path and name both files in your report as changed outside your *Change*.

## Report and checks

Run `python -B .the-way/instruction-files/check_instructions.py` and any test that compares the two copies, such as those under `tests/agent_workflow/`, one at a time. Write your report of this turn to `docs/task-cycles/pierwsze-narzedzie/reports/executor-11-report-2.md`, with the sections your method requires, each with `none` where there is nothing; the report file is the input of the cycle's scripts, so write it as a file. Your directory for working copies stays `.runs/executor-11/`. This computer is low on memory: never the whole suite.

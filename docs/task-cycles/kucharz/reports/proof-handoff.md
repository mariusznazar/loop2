# Handoff — proof that a rebuild of the simulation changes nothing (stage `proof`)

First read `docs/task-cycles/kucharz/reports/common-handoff.md` whole; it binds you. You change no tracked file and commit nothing.

Slice 2 (commit 2175a309, its base 0741a3b7) only moved code; its proof is incomplete. Complete it as the section "A rebuild of the simulation" of `.claude/skills/loop2-balance/SKILL.md` gives: `sweep` of every reference program on the seeds 1-500, on a checkout of e3bcef95 and on a checkout of 2175a309 (both under `.runs/proof/`), the files compared with `cmp`. Do not run `progression` or any full measurement.

Write one script that derives each program's flags from `tests/sim/reference-programs.mjs` and the game's data (branches, gear, chest, overlay for the craftsman's program) and runs the sweeps of one checkout, resuming from the files already written. Save it at `docs/task-cycles/kucharz/reports/sweep-all.mjs` (kept: later slices of this cycle reuse it, taking the checkout's path and the output directory as arguments). Run the sweeps through `heavy.py`, one command at a time, with a limited number of jobs (at most 4 threads), in the background, waiting with a loop. The computer is shared.

Report path: `docs/task-cycles/kucharz/reports/proof-report.md`: how many programs, identical or which differ, time taken per side, and how to run the script.

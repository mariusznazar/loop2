# Report: the measured time (task, item 4.3)

## Status

done

## Commit (from 582a24441)

- 7e1d3737e docs: give the time of a full measurement on GitHub in the balance skill

Files: `.claude/skills/loop2-balance/SKILL.md` +5 and its byte copy `.agents/skills/loop2-balance/SKILL.md` +5.

## What was written

A new first paragraph of "Timing": a full measurement on GitHub took 59 min 27 s (the measurement command, build included), the run from start to end 60 min 19 s; measured once on 2026-12-29 on the game of `03cca193`, 39 maps and 59 reference programs, 4 threads; the quick measurement was not measured there. Sources: reports/trial.md for the times, date and command; the handoff for the 39 maps; the 59 programs counted in `REFERENCE_PROGRAM_MAPS` of `tests/sim/reference-programs.mjs` at `03cca193`.

No other sentence of the skill is made wrong: the older times are of this computer and of an older set of the game and say so; "at most 6 hours" and the rules of 15 and 30 minutes hold.

For the request's description (task item 4.3 and 4.1): everything above the two fingerprint lines was identical to the saved local file and the fingerprint of the game was the same (reports/trial.md).

## Checks

| Command | Exit |
| --- | --- |
| `python -B -m unittest tests/agent_workflow/test_loop2_balance_skill.py tests/agent_workflow/test_tracked_file_private_paths.py` | 0 (4 tests) |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 (0 error, 0 warn) |
| `python -B .the-way/elements/common/foundation_check.py` (after the commit) | 0 (0 errors) |

Not run: the full gate (forbidden here).

## Other places that state what changed

Searched the skill for "hours", "minutes", "longer than", "29 maps", "42 maps", "63 programs": only the statements above; none changed.

## Working copies

`.runs/author/` in the worktree (the edit script and a copy of the programs file at two commits): removed.

## Unread material

none

## Searches not found or unclear

none

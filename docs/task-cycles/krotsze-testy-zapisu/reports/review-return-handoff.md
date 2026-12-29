# Handoff: review of the return step and of the merge of main — task krotsze-testy-zapisu

You review work you did not make. Worktree: the task's worktree.

- Method: .the-way/task-cycle/review/SKILL.md, read whole.
- Range: 69ffc6e808d5aac9f62ac6654d959252f8862848..2bae3c417f76206ce43e5b3f168736645307bc98. It holds effda7469, the return step
  (a correction of D-549's Verification and of guidelines/testing.md; judge it against the task,
  .runs/task-cycles/krotsze-testy-zapisu/task.md, and those entries), and the merge of main, which
  brought request 300 (a guard of new actions and conditions). Ask whether the two sides still hold
  together. Both sides touch foundations/decisions.md, foundations/part_map.md and
  guidelines/coding-saved-game.md. The merge had no conflict.
- Run the checks the merge can affect, the tests/sim/carried-* files among them (through the shared
  queue, in the background), and report them.
- The task's sentence on AGENTS.md no longer applies: the human chose to leave AGENTS.md unchanged.
- Report: .runs/task-cycles/krotsze-testy-zapisu/reports/review-return-report.md, first line
  PASS <sha> or FAIL <sha>. Working copies only in .runs/review-return/, removed before you return,
  and stated in the report. cycle.md is not yours to read. The report ends with Unread material and
  Searches not found or unclear.
- Rules of this computer (binding): at least 5 GB free before every test run; --test-concurrency=2;
  wait by a loop, never a fixed sleep; tests/quality and larger batches only through
  python <the computer's shared queue script> -- <command>; no full gate locally. Time matters.

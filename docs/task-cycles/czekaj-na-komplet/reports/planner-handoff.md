# Handoff: planner

You are the planner of one task's change. The person who requested this cycle delegated
intermediate choices to the orchestrator; send questions back, never to the human.

- Worktree (work from its root): the task's worktree
- Method: .the-way/task-cycle/plan/SKILL.md (read it whole).
- Frozen task, read whole: .runs/task-cycles/czekaj-na-komplet/task.md
- Reconciliation of the task with the current code, read whole (current code places; its open points
  are settled below): .runs/task-cycles/czekaj-na-komplet/reports/reconcile-report.md
- Plan: .runs/task-cycles/czekaj-na-komplet/plan.md, size report beside it (plan-size.md)
- Report: .runs/task-cycles/czekaj-na-komplet/reports/planner-report.md (the report file is the input
  of the cycle's scripts, so write it)
- Base commit: b36ae9aa2
- Your directory for working copies: .runs/planner/

Start answers: a trust boundary is touched — the saved game read from outside
(src/browser/sim/saved-game.ts and the carried-save files; a new save version). No irreversible
operation. No open design choice; no spec.

Settled choices: the missing-things sentence stands directly under the main button and „Wejdzie: …”
does not stand while the komplet is incomplete; point 15 is for 1280 x 720 with three characters, and
where only a rebuild of the card would do it, it stays and the request says so; the komplet is
checked at the end of a run and camp life follows the code's existing order for that minute; the
phone bar shows both the missing-things line and the unusable-rules note; the camp-use hint is as
task.md gives it now (point 7, questions 14 and 15).

Foundation entries to select from (names; read by .the-way/elements/common/way_of_working.md,
"Reading the foundation"): the task's "Decisions in play" (D-179, D-239, D-241, D-243, D-244, D-246,
D-329, D-389, D-439, D-440, D-447, D-453, D-460, D-462, D-492, D-505, D-546, D-985, D-180, D-182,
D-200, D-206, D-207, D-240, D-245, D-189, D-188, D-442, D-474, D-64, D-181, D-187, D-547, the
glossary's "at the camp"), plus D-1002, D-1004, D-1007, D-1008, D-1009, D-1010, D-1011, D-1015,
D-1016, D-1020, and the invariants catch-up-state, catch-up-minutes, loop-practice-payment,
trip-transfer, save-version, saved-game-reader, map-run-repeatability, simulation-randomness.

Guidelines (foundations/part_map.md gives the parts; simulation and browser-view change):
guidelines/coding.md, coding-simulation-module.md, coding-saved-game.md, coding-content-data.md and
coding-browser-module.md where their index rows match, testing.md,
styleguide-browser-view.md, and src/browser/AGENTS.md.

Constraints for the plan:
- Three sessions run on this computer. Slices' Checks are focused test runs only (no full gate, no
  `npm test`), run with at most 2 test processes.
- Two parallel tasks (branches task/rzeczy-z-pieca and task/potrawy-kucharza) also raise the saved
  game version and add decisions. They are taken once, just before the request. Do not hard-wire the
  final version number into the plan's goals; the change uses the next version after the base's (39)
  and the orchestrator renumbers at the merge.
- The default class of a slice is `cheaper` (here haiku); `same` is sonnet, `strongest` is opus. This
  change sits on the simulation's catch-up, where `cheaper` has little chance: give each slice the
  class it needs with its reason.

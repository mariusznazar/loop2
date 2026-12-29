# Handoff — planner

Stage: plan of slices for the whole task. Agent directory for working copies: .runs/planner/
Method: .the-way/task-cycle/plan/SKILL.md (read it whole).
Read also: .runs/task-cycles/potrawy-kucharza/reports/common.md and follow it.
Read whole: the frozen task .runs/task-cycles/potrawy-kucharza/task.md. No spec exists (no open design choice). The move of the pin carried no checks.
Write plan.md and plan-size.md in .runs/task-cycles/potrawy-kucharza/.
Report path: .runs/task-cycles/potrawy-kucharza/reports/planner-report.md — this file is the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.

## Your selection

Parts: simulation, browser-view; build-tools and balance-tools only where a slice needs their files.

Guidelines, each whole: guidelines/coding.md, guidelines/testing.md, guidelines/coding-content-data.md, guidelines/coding-simulation-module.md, guidelines/coding-saved-game.md, guidelines/coding-browser-module.md, guidelines/styleguide-browser-view.md, src/browser/AGENTS.md; guidelines/coding-node-script.md and guidelines/coding-balance-instrument.md where a slice changes scripts/ or balance/.
Skills read as files where a slice touches their matter: .claude/skills/loop2-scene-art/SKILL.md (movement, the pot and ladle drawings, icons), .claude/skills/loop2-play/SKILL.md (walk in the running game).

Foundation (read by identifier; write an index with .the-way/elements/common/decision_index.py --decision ID into your directory):
- Decisions: D-22, D-58, D-68, D-69, D-121, D-126, D-193, D-206, D-289, D-290, D-337, D-376, D-380, D-438, D-447, D-477, D-479, D-493, D-495, D-496, D-711, D-720, D-770, D-982, D-988, D-989, D-991, D-992, D-1002, D-1003, D-1004, D-1005, D-1006, D-1007, D-1008, D-1009, D-1010, D-1011, D-1016, D-1017, D-1018.
- The task's entries marked "(new)" in *Decisions in play* may already stand in the log in part (D-1004 and D-1005 ask two of its questions): compare before planning an entry.
- Invariants: map-run-repeatability, simulation-randomness, action-in-progress, simulation-inputs, simulation-isolation, content-identifiers, program-rule-pick, program-closed-lists, rule-state-from-pick, understanding-order, save-version, saved-game-reader, former-identifiers, catch-up-state, catch-up-minutes, loop-run-knowledge, saved-program-edit, instrument-game-agreement, icon-file-content, icon-credits, loop2-container-icons, loop2-container-sprites, sprite-file-content, sprite-credits, scene-picture-coverage, function-and-file-size, document-test-memory-limit, cross-part-imports.
- Part map: simulation, browser-view (build-tools, balance-tools, agent-workflow as needed). Glossary: foundations/glossary.md.

## Notes

- Related earlier work on main: the cook and the lantern (PR 287), programs at the camp (PR 281), the pick of a thing by kind (PR 288: a new thing gets a kind; both dishes are of the kind „Jedzenie”, task point 12).
- Every slice's Checks name focused checks only, in 2 processes, never the gate.

# Handoff: executor of slice 15

The user delegated this cycle. Worktree (your root, its own branch): .runs/wt-15
Method: .runs/wt-15/.the-way/task-cycle/change/SKILL.md — your variant: "a slice, or the retry of a slice". Read it whole.
Stage boundary: make this slice only, commit on the branch of this worktree, return. Never push, never merge. Questions come to me.
Frozen task: docs/task-cycles/kolejne-mapy-kucharza/task.md · Plan: docs/task-cycles/kolejne-mapy-kucharza/plan.md (read the passages your *Read* names).
cycle.md and other files of the record are not yours to read.
Your directory for working copies: .runs/executor-15/
Report: docs/task-cycles/kolejne-mapy-kucharza/reports/executor-15.md — write the file even where a note says subagents return text: it is the input of task-cycle/remarks_check.py.

## Working copies (copied from the cycle's rules)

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

## Constraints of the person who requested the cycle

- Never run the whole tests/sim or tests/view directory or the whole suite locally; only the test files of this change. No full gate.
- Before any test or build: at least 5 GB of memory and of disk free (wait in a loop, not a fixed sleep), tests in 2 processes. Wait for results with a loop, not a fixed sleep.
- tests/quality and larger batches of tests: in the background through the shared queue `python .runs/heavy/heavy.py -- <command>`.
- Your worktree has no packages: before the first build or test run `python .runs/heavy/heavy.py -- npm ci` in it, in the background, and wait for it.
- Break code on purpose only with the test meant to catch it. One headless browser at a time, at least 6 GB free. A short map measurement goes to GitHub, not to this machine.
- New decisions take numbers from D-1350 to D-1369 only. Commit messages in English.
From slice 14, read docs/task-cycles/kolejne-mapy-kucharza/reports/executor-14.md whole before you devise the programs: the stock of a list with pemmican holds no fiber, so a list that names the carry frame stays incomplete with the supplier it probed (without the frame, 3 pemmican and 10 sticks fill in 26 runs); a carcass takes 5 of the chest's 60 places and a too large list is given up. Prefer a program of the wasteland that names no carrier where it solves the map. Where no program solves it without the frame, the task's carried question lets the stock rule be widened only for that (meat and the carry frame); widen it as little as that needs, with a test, and name it in your report. The balance/ files of slice 14 are then part of your Change.

## Your slice (copied from the plan)

### Slice 15 — a reference program of the cook for each of the two maps

- **Goal:** Two programs of the cook stand among the reference programs, each with its map, the archetype `cook` and its needs. `slopeHutTwoDishes`, for `slopeHut`, cooks „zupa jagodowa” and „grzyby z jagodami”, keeps portions of both and feeds by „Sytość podopiecznych” and „Nakarm”; it brings no food, which the map keeps out. `wastelandWreckPemmican`, for `wastelandWreck`, wears the carrier („nosidło”) and brings „pemikan”, three portions to begin with, and sticks, which do not grow there, and feeds the traders and itself from them. The trial programs `t1.mjs` to `t10.mjs` in `.runs/refine/kolejne-mapy-kucharza/` are a start, read and never changed; they leave out that nothing to eat grows on the tile of those fed. No program of a map that stood before changes. The instrument makes „pemikan” for the list since Slice 14. The agent plays both on the seeds 1-100 in parts side by side; its report gives the shares, and the same for „Las — rozstaje” by its program, as the opener. It orders no measurement on GitHub: the orchestrator does after this slice. Where a program stays at none with the numbers of the task, the report says so with what it died of, and no number of a map changes here: To do, 12, and the first two Acceptance criteria.
- **Change:** `tests/sim/reference-programs.mjs` · `tests/balance/craftwork.test.mjs` · `tests/balance/trace.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-balance-instrument.md` · `src/browser/sim/data/map-rows-cook.ts` · `src/browser/sim/data/item-rows-dishes.ts` · `balance/program-needs.mjs` · `tests/sim/reference-programs.mjs:1-130` the parts of a program · `tests/sim/reference-programs.mjs:2405-2620` the programs of the cook · `tests/sim/reference-programs.mjs:2877-3288` the tables of the programs · `.claude/skills/loop2-balance/SKILL.md:214-504` Measuring whether each map can be solved, What a reference program names · `.claude/skills/loop2-balance/SKILL.md:729-787` The short check of a new or changed map · `docs/task-cycles/kolejne-mapy-kucharza/task.md:29-50` To do, 1 to 6 · `docs/task-cycles/kolejne-mapy-kucharza/task.md:60-60` To do, 12 · `docs/task-cycles/kolejne-mapy-kucharza/task.md:65-66` Acceptance criteria, the short check · `docs/task-cycles/kolejne-mapy-kucharza/task.md:151-155` Context, the trials · `foundations/decisions.md:6821-6842` D-438 · `foundations/decisions.md:6844-6863` D-448 · `foundations/decisions.md:16261-16272` D-1098 · `foundations/part_map.md:140-150` balance-tools · Foundation entries, rows 1 and 13
- **Model:** strongest — two programs that solve a map have to be devised, and the measurement rests on them
- **Risk:** none
- **Checks:** before each build or test at least 5 GB of memory and of disk free, waited for in a loop, the tests in 2 processes, never a whole directory of tests; `npm test -- tests/balance/craftwork.test.mjs`; `npm test -- tests/balance/trace.test.mjs`; `npm test -- tests/balance/agreement.test.mjs`; `npm test -- tests/sim/program-world-reference.test.mjs`; `npm test -- tests/sim/rule-faults-reference.test.mjs`; `npm run --silent balance -- sweep` of both programs, split by seeds and run side by side, in the background through the shared queue `python .runs/heavy/heavy.py --`
- **Depends on:** Slice 14 · Foundation entries, rows 1 and 13

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Chata: troje mieszkańców przez 120 minut, a jagód jest tak mało, że potrzebne są dwie potrawy. — D-1350

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. New, D-1350: „Zbocze — chata” asks for three residents fed for 120 minutes, with berries so few that two dishes are needed
- Foundation entries, row 13 — 13. New, D-1352: how the balance instrument brings out the meat that a list asks for, with a word of it in the last paragraph of D-477

## Foundation entries of your Read, ranges as they stand now

- D-438: foundations/decisions.md:6821-6843
- D-448: foundations/decisions.md:6844-6864
- D-1098: foundations/decisions.md:16311-16323

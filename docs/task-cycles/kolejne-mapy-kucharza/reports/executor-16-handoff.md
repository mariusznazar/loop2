# Handoff: executor of slice 16

The user delegated this cycle. Worktree (your root, its own branch): .runs/wt-16
Method: .runs/wt-16/.the-way/task-cycle/change/SKILL.md — your variant: "a slice, or the retry of a slice". Read it whole.
Stage boundary: make this slice only, commit on the branch of this worktree, return. Never push, never merge. Questions come to me.
Frozen task: docs/task-cycles/kolejne-mapy-kucharza/task.md · Plan: docs/task-cycles/kolejne-mapy-kucharza/plan.md (read the passages your *Read* names).
cycle.md and other files of the record are not yours to read.
Your directory for working copies: .runs/executor-16/
Report: docs/task-cycles/kolejne-mapy-kucharza/reports/executor-16.md — write the file even where a note says subagents return text: it is the input of task-cycle/remarks_check.py.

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
Read docs/task-cycles/kolejne-mapy-kucharza/reports/executor-15.md for the two programs. The maps' numbers may still change after the measurement ordered on GitHub; name no measured result in the skills.

## Your slice (copied from the plan)

### Slice 16 — the skills name the two maps, the two programs and the pictures

- **Goal:** Both copies of the skill `loop2-balance`, which stay equal byte for byte, name `slopeHut` and `wastelandWreck` in the list of maps after `forestCrossroads`, say that the cook measures them, describe the two programs of Slice 15, `slopeHutTwoDishes` with two dishes cooked on the spot and `wastelandWreckPemmican` with „pemikan” and the carrier, with the counts of maps and programs right, and say how the stock brings out meat, as Foundation entries, row 13, gives it. Numbers of a measurement stand there only as the measurement gave them. Both copies of `loop2-scene-art` say that each group of those fed has its own background pictures in `SCENE_FED`, that the layout of a map keeps clear the columns of its own group, that `slope13` and `night` with `lightSnow` are taken, and name the last layout of the wasteland. The agent edits one copy and lays it over the other. An instruction describes the present and no history: To do, 12 and the first step.
- **Change:** `.claude/skills/loop2-balance/SKILL.md` · `.agents/skills/loop2-balance/SKILL.md` · `.claude/skills/loop2-scene-art/SKILL.md` · `.agents/skills/loop2-scene-art/SKILL.md`
- **Read:** `tests/sim/reference-programs.mjs:2405-2720` the programs of the cook · `src/browser/sim/data/map-rows-cook.ts` · `docs/task-cycles/kolejne-mapy-kucharza/task.md:27-27` To do, the first step · `docs/task-cycles/kolejne-mapy-kucharza/task.md:60-60` To do, 12 · `foundations/part_map.md:152-171` agent-workflow · Foundation entries, rows 8 and 13
- **Model:** cheaper
- **Risk:** none
- **Checks:** before each build or test at least 5 GB of memory and of disk free, waited for in a loop, the tests in 2 processes, never a whole directory of tests; `npm test -- tests/agent_workflow/test_loop2_balance_skill.py`; `npm test -- tests/agent_workflow/test_loop2_scene_art_skill.py`; `git diff --no-index .claude/skills/loop2-balance .agents/skills/loop2-balance` and the same of `loop2-scene-art` print nothing; `python -B .the-way/instruction-files/check_instructions.py`
- **Depends on:** Slices 7 and 15

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 6 — Okno chaty gaśnie, gdy ktokolwiek z mieszkańców jest głodny. — D-1097

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 8 — 8. D-1097: each group has background pictures of its own, and the window of the hut goes dark when any resident is hungry — D-1097
- Foundation entries, row 13 — 13. New, D-1352: how the balance instrument brings out the meat that a list asks for, with a word of it in the last paragraph of D-477

## Foundation entries of your Read, ranges as they stand now



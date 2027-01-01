# Handoff: executor of slice 2

The user delegated this cycle. Worktree (your root, its own branch): .runs/wt-2
Method: .runs/wt-2/.the-way/task-cycle/change/SKILL.md — your variant: "a slice, or the retry of a slice". Read it whole.
Stage boundary: make this slice only, commit on the branch of this worktree, return. Never push, never merge. Questions come to me.
Frozen task: docs/task-cycles/kolejne-mapy-kucharza/task.md · Plan: docs/task-cycles/kolejne-mapy-kucharza/plan.md (read the passages your *Read* names).
cycle.md and other files of the record are not yours to read.
Your directory for working copies: .runs/executor-2/
Report: docs/task-cycles/kolejne-mapy-kucharza/reports/executor-2.md — write the file even where a note says subagents return text: it is the input of task-cycle/remarks_check.py.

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


## Your slice (copied from the plan)

### Slice 2 — each group of those fed has background pictures of its own in the data

- **Goal:** `SCENE_FED` in `src/browser/sim/data/scene.ts` holds for each group of `FED_GROUPS` a list of background pictures, empty for a group with none, each with its place, its picture and, where it has states, a frame for „no one is hungry” and one for „someone of them is hungry”; the type asks a list of every group. The wanderers have the log, at its present place and in one state; the lynxes an empty list. The scene (`fedOf`), the loading of pictures and the shadows read this one list, and none of them asks whose the log is. The field `log` stays as another name of the log for its last readers, the page of drawings and the tests' rules of a layout, until Slices 3 and 7. A background stands behind those fed. „Las — rozstaje” and „Las — wykrot” look as before; that a background takes the frame of the hungry when any one is hungry is tested on a background the test itself lays over the data. Foundation entries, row 8, gives the rule. The sentence of the styleguide on the layers of the scene (the one that names „pień, na którym siedzą wędrowcy”) says that the background pictures of the group of the map stand there, behind those fed. The agent walks both maps in both layouts, fed and hungry, against the base: the first step of To do.
- **Change:** `src/browser/sim/data/scene.ts` · `src/browser/view/scene-picture.ts` · `src/browser/view/scene-pictures.ts` · `src/browser/view/stage-light.ts` · `tests/view/scene-fed.test.mjs` · `tests/view/fed-pictures.test.mjs` · `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `src/browser/sim/data/scene.ts:300-352` SCENE_FED · `docs/task-cycles/kolejne-mapy-kucharza/task.md:27-27` To do, the first step · `foundations/decisions.md:15963-15974` D-1097 · `foundations/invariants.md:1368-1376` scene-picture-coverage · `foundations/part_map.md:3-35` browser-view · Foundation entries, row 8
- **Model:** same — one shape of data is read by the scene, the loader and the light, and a wrong shape is paid for by five later slices
- **Risk:** none
- **Checks:** written first, failing: a case in `scene-fed.test.mjs` of a laid background of two states with no one, one and everyone hungry; before each build or test at least 5 GB of memory and of disk free, waited for in a loop, the tests in 2 processes, never a whole directory of tests; `npm test -- tests/view/scene-fed.test.mjs`; `npm test -- tests/view/fed-pictures.test.mjs`; `npm test -- tests/view/scene-pictures.test.mjs`; `npm test -- tests/view/scene-picture.test.mjs`; `npm test -- tests/view/scene-props.test.mjs`; `npm test -- tests/view/drawings-list.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`; one headless browser at a time with at least 6 GB of memory free, closed at the end
- **Depends on:** Foundation entries, row 8

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 6 — Okno chaty gaśnie, gdy ktokolwiek z mieszkańców jest głodny. — D-1097

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 8 — 8. D-1097: each group has background pictures of its own, and the window of the hut goes dark when any resident is hungry — D-1097

## Foundation entries of your Read, ranges as they stand now

- D-1097: foundations/decisions.md:16009-16025

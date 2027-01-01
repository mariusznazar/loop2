# Handoff: executor of slice 11

The user delegated this cycle. Worktree (your root, its own branch): .runs/wt-11
Method: .runs/wt-11/.the-way/task-cycle/change/SKILL.md — your variant: "a slice, or the retry of a slice". Read it whole.
Stage boundary: make this slice only, commit on the branch of this worktree, return. Never push, never merge. Questions come to me.
Frozen task: docs/task-cycles/kolejne-mapy-kucharza/task.md · Plan: docs/task-cycles/kolejne-mapy-kucharza/plan.md (read the passages your *Read* names).
cycle.md and other files of the record are not yours to read.
Your directory for working copies: .runs/executor-11/
Report: docs/task-cycles/kolejne-mapy-kucharza/reports/executor-11.md — write the file even where a note says subagents return text: it is the input of task-cycle/remarks_check.py.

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

### Slice 11 — the strip, progress and end window tests know both maps

- **Goal:** In the strips of the regions, the lists of „Postęp” and the buttons of the end window „Zbocze — chata” stands in „Zbocze” and „Pustkowie — rozbity wóz” in „Pustkowie”, in the order of the data, each waits behind the map that opens it and is offered after that map is solved. Each of the two strips is one circle longer, so a case that counts circles may change its number and nothing else. No assertion is weakened: To do, 1 and 2.
- **Change:** `tests/view/catalog-lines.test.mjs` · `tests/view/strip-lines.test.mjs` · `tests/view/region-strips.test.mjs` · `tests/view/end-window-lines.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `tests/view/region-strips.test.mjs:142-208` the maps of a region and its counter · `src/browser/sim/data/map-rows-cook.ts` · `docs/task-cycles/kolejne-mapy-kucharza/task.md:29-42` To do, 1 and 2 · `foundations/decisions.md:6914-6943` D-466 · `foundations/part_map.md:3-35` browser-view · `foundations/decisions.md` D-1351 (the places of both maps in the data; a test of a place quotes it, not D-466)
- **Model:** same — more than 100 000 tokens of tests and rules in which a weakened assertion is the risk
- **Risk:** none
- **Checks:** the failing cases are those that Slice 7 leaves; before each build or test at least 5 GB of memory and of disk free, waited for in a loop, the tests in 2 processes, never a whole directory of tests; `npm test -- tests/view/catalog-lines.test.mjs`; `npm test -- tests/view/strip-lines.test.mjs`; `npm test -- tests/view/region-strips.test.mjs`; `npm test -- tests/view/end-window-lines.test.mjs`
- **Depends on:** Slice 7

## Foundation entries of your Read, ranges as they stand now

- D-466: foundations/decisions.md:6914-6946
- D-1351: foundations/decisions.md:7075-7091

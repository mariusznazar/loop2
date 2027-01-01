# Handoff: executor of slice 6

The user delegated this cycle. Worktree (your root, its own branch): .runs/wt-6
Method: .runs/wt-6/.the-way/task-cycle/change/SKILL.md — your variant: "a slice, or the retry of a slice". Read it whole.
Stage boundary: make this slice only, commit on the branch of this worktree, return. Never push, never merge. Questions come to me.
Frozen task: docs/task-cycles/kolejne-mapy-kucharza/task.md · Plan: docs/task-cycles/kolejne-mapy-kucharza/plan.md (read the passages your *Read* names).
cycle.md and other files of the record are not yours to read.
Your directory for working copies: .runs/executor-6/
Report: docs/task-cycles/kolejne-mapy-kucharza/reports/executor-6.md — write the file even where a note says subagents return text: it is the input of task-cycle/remarks_check.py.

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

### Slice 6 — a resource may be kept off the tile of those fed, and a map of those fed may let dishes in

- **Goal:** Two rules that no map uses yet. (1) The row of a resource on a map may carry a mark, beside `minFurnaceDistance`, that it may not lie on the tile of those fed. What the draw lays there is lost, as on a tile too near a furnace: every draw is made as before and the check comes after it, and a resource that no tile got is put by the last draw on a tile it may lie on (D-22). Before any other line changes, a new test `tests/sim/layout-kept.test.mjs` holds, for every map of the base and the seeds 1 to 20, the tiles, the stocks and the entrance, as one written digest for each map taken from the code of the base; it stays green through the whole change. The check of the maps refuses the mark on a map with nobody to feed. (2) The check of the maps lets a map that asks for those fed carry `foodFromChest` „dishesOnly”, which lets the dishes in and keeps out every other food, its ingredients, the carcasses and the meat, and still refuses such a map with no mark; the comments of `map-defs.ts` say so. The case of `tests/sim/fed-map.test.mjs` that refuses „dishesOnly” says what holds now. No screen shows a change before Slice 7, which walks To do, 2 and 6.
- **Change:** `src/browser/sim/layout.ts` · `src/browser/sim/data/map-defs.ts` · `src/browser/sim/data/map-checks.ts` · `tests/sim/layout.test.mjs` · `tests/sim/layout-kept.test.mjs` · `tests/sim/fed-map.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `src/browser/sim/data/map-food.ts` · `tests/sim/laid-map.mjs` · `docs/task-cycles/kolejne-mapy-kucharza/task.md:38-38` To do, 2, the chest · `docs/task-cycles/kolejne-mapy-kucharza/task.md:50-50` To do, 6 · `docs/task-cycles/kolejne-mapy-kucharza/task.md:67-68` Acceptance criteria, the chest and the draw · `foundations/decisions.md:6289-6338` D-22 · `foundations/decisions.md:7009-7026` D-1090 · `foundations/decisions.md:11470-11483` D-1092 · `foundations/decisions.md:11349-11367` D-187 · `foundations/decisions.md:11485-11498` D-1290 · `foundations/invariants.md:407-416` map-run-layout · `foundations/invariants.md:307-317` map-run-tiles · `foundations/invariants.md:165-174` map-run-repeatability · `foundations/part_map.md:37-57` simulation · Foundation entries, rows 2, 3 and 9
- **Model:** cheaper
- **Risk:** none
- **Checks:** written first: `tests/sim/layout-kept.test.mjs`, green on the code before this slice and after it; then, failing, cases in `layout.test.mjs` of a laid map with the mark at density 1 and at a density that gives no tile, and in `fed-map.test.mjs` of „dishesOnly”; before each build or test at least 5 GB of memory and of disk free, waited for in a loop, the tests in 2 processes, never a whole directory of tests; `npm test -- tests/sim/layout-kept.test.mjs`; `npm test -- tests/sim/layout.test.mjs`; `npm test -- tests/sim/map-run-layout.test.mjs`; `npm test -- tests/sim/fed-map.test.mjs`; `npm test -- tests/sim/furnace-map.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries, rows 2, 3 and 9

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Na „Pustkowie — rozbity wóz” wchodzą gotowe potrawy ze skrzynki, a żadne inne jedzenie. — D-1092, D-136
- Settlements to record, row 7 — Na polu karmionych nowych map nie rośnie nic do jedzenia ani zioło; stare mapy się nie zmieniają. — D-1090

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — 2. D-1092: the exception of „Pustkowie — rozbity wóz” — D-1092
- Foundation entries, row 3 — 3. D-136: the dishes brought from home where the map lets them in — D-136
- Foundation entries, row 9 — 9. D-1090: on the tile of those fed of the two new maps grows nothing to eat and no herb; what the draw lays there is lost — D-1090

## Foundation entries of your Read, ranges as they stand now

- D-22: foundations/decisions.md:6289-6339
- D-187: foundations/decisions.md:11389-11408
- D-1090: foundations/decisions.md:7011-7031
- D-1092: foundations/decisions.md:11510-11524
- D-1290: foundations/decisions.md:11525-11539

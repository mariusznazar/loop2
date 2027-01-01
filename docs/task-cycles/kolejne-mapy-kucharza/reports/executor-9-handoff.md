# Handoff: executor of slice 9

The user delegated this cycle. Worktree (your root, its own branch): .runs/wt-9
Method: .runs/wt-9/.the-way/task-cycle/change/SKILL.md — your variant: "a slice, or the retry of a slice". Read it whole.
Stage boundary: make this slice only, commit on the branch of this worktree, return. Never push, never merge. Questions come to me.
Frozen task: docs/task-cycles/kolejne-mapy-kucharza/task.md · Plan: docs/task-cycles/kolejne-mapy-kucharza/plan.md (read the passages your *Read* names).
cycle.md and other files of the record are not yours to read.
Your directory for working copies: .runs/executor-9/
Report: docs/task-cycles/kolejne-mapy-kucharza/reports/executor-9.md — write the file even where a note says subagents return text: it is the input of task-cycle/remarks_check.py.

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

### Slice 9 — the lists of the tests of the simulation know both maps and both dishes

- **Goal:** The tests of the simulation that write out every map, thing, target or opener know `slopeHut`, `wastelandWreck`, `pemmican` and `herbBroth`: the two maps right after `forestCrossroads`, which opens the first as the first opens the second; their regions, kinds, lands and tiles; the two dishes among what the three maps that let no food in keep out, and let onto the wasteland and the maps that ask for a dish; the register of the former names. No assertion is weakened, and none of a map that stood before changes but where it lists the maps, the things or what „Las — rozstaje” opens. Of `tests/sim/data.test.mjs` the agent reads the failing cases by search. A list of `tests/sim` that Slices 5 and 7 broke and that stands in no slice belongs here too, up to ten files; beyond that it goes back to the orchestrator: To do, 1, 2 and 10.
- **Change:** `tests/sim/data.test.mjs` · `tests/sim/content-identifiers.test.mjs` · `tests/sim/former-names.test.mjs` · `tests/sim/map-run-tiles.test.mjs` · `tests/sim/kept-out-items.test.mjs` · `tests/sim/land-bounds.test.mjs` · `tests/sim/catalog-maps.test.mjs` · `tests/sim/program-closed-lists.test.mjs` · `tests/sim/places.test.mjs` · `tests/sim/fed-map.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `tests/sim/data.test.mjs:140-320` the maps, their order and what each opens · `tests/sim/data.test.mjs:1683-1880` the things of the data · `tests/sim/data.test.mjs:3207-3290` each revealing event reveals exactly its row · `src/browser/sim/data/map-rows-cook.ts` · `src/browser/sim/data/item-rows-dishes.ts` · `docs/task-cycles/kolejne-mapy-kucharza/task.md:29-42` To do, 1 and 2 · `docs/task-cycles/kolejne-mapy-kucharza/task.md:58-58` To do, 10 · `foundations/decisions.md:6914-6943` D-466 · `foundations/decisions.md:11470-11483` D-1092 · `foundations/decisions.md:11485-11498` D-1290 · `foundations/invariants.md:237-246` content-identifiers · `foundations/invariants.md:1448-1456` former-identifiers · `foundations/invariants.md:307-317` map-run-tiles · `foundations/invariants.md:374-383` program-closed-lists · `foundations/part_map.md:37-57` simulation · Foundation entries, row 11 · `foundations/decisions.md` D-1351 (the places of both maps in the data; a test of a place quotes it, not D-466)
- **Model:** same — more than 100 000 tokens of tests in which a weakened assertion is the risk
- **Risk:** none
- **Checks:** the failing cases are those that Slices 5 and 7 leave; before each build or test at least 5 GB of memory and of disk free, waited for in a loop, the tests in 2 processes, never a whole directory of tests; `npm test -- tests/sim/data.test.mjs`; `npm test -- tests/sim/content-identifiers.test.mjs`; `npm test -- tests/sim/former-names.test.mjs`; `npm test -- tests/sim/map-run-tiles.test.mjs`; `npm test -- tests/sim/kept-out-items.test.mjs`; `npm test -- tests/sim/land-bounds.test.mjs`; `npm test -- tests/sim/catalog-maps.test.mjs`; `npm test -- tests/sim/program-closed-lists.test.mjs`; `npm test -- tests/sim/places.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`; `npm test -- tests/sim/fed-map.test.mjs` (2 of its cases fail since Slice 7: one expects „Las — polana” right after „Las — rozstaje”, quote D-1351 for the place; one sends a character to every map with „Las — rozstaje” left out of the solved maps, so the hut is closed)
- **Depends on:** Slices 5 and 7 · Foundation entries, row 11

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 11 — 11. D-466: the places of the two maps — D-466

## Foundation entries of your Read, ranges as they stand now

- D-466: foundations/decisions.md:6914-6946
- D-1092: foundations/decisions.md:11510-11524
- D-1290: foundations/decisions.md:11525-11539
- D-1351: foundations/decisions.md:7075-7091

# Handoff — executor of slice 3, task krajobrazy-map

## Delegation and stage

The person who requested this cycle has delegated intermediate choices to the cycle. Your method is `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice" — read it whole. Make this slice only. Questions go to the orchestrator (return your status), never to the human.

- Worktree (your root): the task's worktree (branch task/krajobrazy-map). Slice's base: 1c0f191ee7db771123f54931d60063934310b257
- Frozen task: `.runs/task-cycles/krajobrazy-map/task.md`; spec: `.runs/task-cycles/krajobrazy-map/spec.md`; plan: `.runs/task-cycles/krajobrazy-map/plan.md` — read the passages the slice's *Read* names.
- Your report: `.runs/task-cycles/krajobrazy-map/reports/executor-3-report.md` (input of the cycle's scripts; write it even if a note says subagents return findings as text)
- Your directory for working copies: `.runs/executor-3/`
- Other files of the record directory are not yours to read.
- Commit on the branch, by path (`git add <file>`, never `git add -A`), messages in English in the style of the repository. Do not push.
- `node_modules` is installed in the worktree.
- Line ranges of the foundation below are current; line ranges of code and tests may have moved since the plan — find them by the description beside them.
- Where your *Change* alters what a user sees and you walk through it, the walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.

## Your slice (copied from the plan)

### Slice 3 — the data hold kinds and layouts, and the forest stands in them

- **Goal:** The data hold two tables in place of today's list of landscapes: the kinds — name for the player, pictures by key, ground tile, file of the still picture, which pictures may leave the frame and by which edge — and the layouts — kind, far strips, ground marks, standing things, side walls, end of the ground, two sources of plaques. No element holds a size. The forest moves into them: same key `forest`, same six tree keys, the same 22 trees at the same places, its tile, its still picture `forest-scene.png`, and as sources of plaques the points (120, 50) and (265, 50) that stand in `SCENE_MOMENTS` today; the scene reads the points from the layout only from Slice 6, and until then a test holds the two equal. "Each kind of place has a data file of its own, `src/browser/sim/data/landscape-<kind>.ts`, with its pictures, its kind and its layouts; `scene-landscape.ts` keeps the types, the forest and the two tables that join them." "The first catalogue may lack kinds: until the last kind is drawn, a map whose kind has no landscape in the data is shown in the landscape of the forest, by the unit that finds the landscape of a map, and nowhere else." So the tables are typed as holding some kinds and layouts; Slice 21 makes them whole. The present exports `SCENE_TREE_PICTURES`, `SCENE_SNOW` and `SCENE_FOREST` stay for the still script and the tests that read them. The host still gives the stage the forest's landscape on every map, in the present shape of the stage's type, and the scene looks the same. The list of drawings reads the two tables: one group and one row of backgrounds for each kind in the data, a cell for each map of that kind in the order of the data labelled with the map's name, the kind's name from the data; a variant of a landscape replaces the tree pictures of the forest in the layout of its first map, and its cell follows those of the maps. Where the branch of the drawings page is merged, the files of it that read a landscape follow in this slice. Tests: the layout of a map is of the map's kind; no two maps of one kind have the same layout, elements compared without order and without the sources of plaques; every drawn layout is used by exactly one map; each fails on a made-up fault. The quotation of D-314 takes its new sentence.
- **Change:** `src/browser/sim/data/scene-landscape.ts` · `src/browser/drawings/drawings-list.ts` · `src/browser/view/stage.ts` · `src/browser/view/scene-host.ts` · `tests/view/scene-landscape.test.mjs` · `tests/view/drawings-list.test.mjs` · `guidelines/coding-content-data.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/coding-simulation-module.md` · `src/browser/sim/data/scene.ts:1-66` the picture, the spots and the frame of the scene · `.runs/task-cycles/krajobrazy-map/spec.md:28-37` Constraints · `.runs/task-cycles/krajobrazy-map/spec.md:54-77` 2. A layout is a list of placed elements · `.runs/task-cycles/krajobrazy-map/spec.md:111-121` 5. Checks of the rows · `.runs/task-cycles/krajobrazy-map/spec.md:206-207` 13. Forest variants and the drawings page, the list of drawings · `foundations/decisions.md:299-324` D-18 · `foundations/decisions.md:13497-13511` D-314 · `foundations/decisions.md:6058-6076` D-600 · `foundations/invariants.md:236-246` content-identifiers · Foundation entries, rows 3 and 4
- **Model:** same — the one shape that the simulation's data, the view, the drawings page and every later kind rest on
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-landscape.test.mjs` · `npm test -- tests/view/drawings-list.test.mjs` · `npm test -- tests/view/scene-host.test.mjs` · `npm test -- tests/view/scene-stage-landscape.test.mjs` · `npm test -- tests/forest-scene.test.mjs` · `npm test -- tests/sim/map-landscapes.test.mjs` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: no line about these files
- **Depends on:** Slice 2 · Foundation entries, rows 3 and 4

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — D-622, how a landscape stands in the data and what a layout keeps clear — D-622
- Foundation entries, row 4 — D-314 — D-314

## Rows of the plan's Foundation entries it names

| # | Entry | Kind | From | What depends on it |
|---|---|---|---|---|
| 3 | D-622, how a landscape stands in the data and what a layout keeps clear | decision, new | spec | Slices 3, 4, 10, 16, 17, 18, 19, 20, 22 |
| 4 | D-314 | decision, changed | projected entry of the task, whole | Slices 3, 10, 16, 17, 18, 19, 20, 22 |

## Rules of this session

- Never run the product's full gate (`npm test`) on this computer: CI on the request is the gate. Focused Node tests may run in the background, one run at a time.
- A browser: one at a time across the machine's sessions, only with at least 6 GB of physical memory free, closed right after use.
- Long runs go through run_in_background.
- The try-out at `the try-out outside the repository` may be read, never written.
- Memory is low on this computer: run Node tests with `--test-concurrency=3` and Stryker with `--concurrency 3` (the same tests, fewer side by side; `npm test -- <file>` runs one file and is fine); before a full test set, mutation tests or a browser check free physical memory and, below 6 GB, wait in the background and check every minute; a background command killed for lack of memory is no test failure: run it again later.

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.

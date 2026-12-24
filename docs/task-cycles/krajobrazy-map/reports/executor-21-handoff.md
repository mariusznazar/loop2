# Handoff — executor of slice 21, task krajobrazy-map

## Delegation and stage

The person who requested this cycle has delegated intermediate choices to the cycle. Your method is `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice" — read it whole. Make this slice only. Questions go to the orchestrator (return your status), never to the human.

- Worktree (your root): the task's worktree (branch task/krajobrazy-map). Slice's base: b512061fa829b928b41ab3d1e03d0d28b94a4333
- Frozen task: `.runs/task-cycles/krajobrazy-map/task.md`; spec: `.runs/task-cycles/krajobrazy-map/spec.md`; plan: `.runs/task-cycles/krajobrazy-map/plan.md` — read the passages the slice's *Read* names.
- Your report: `.runs/task-cycles/krajobrazy-map/reports/executor-21-report.md` (input of the cycle's scripts; write it even if a note says subagents return findings as text)
- Your directory for working copies: `.runs/executor-21/`
- Other files of the record directory are not yours to read.
- Commit on the branch, by path (`git add <file>`, never `git add -A`), messages in English in the style of the repository. Do not push.
- `node_modules` is installed in the worktree.
- Line ranges of the foundation below are current; line ranges of code and tests may have moved since the plan — find them by the description beside them.
- Where your *Change* alters what a user sees and you walk through it, the walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.

## Your slice (copied from the plan)

### Slice 21 — no map lacks a landscape, and the build holds twelve stills

- **Goal:** All twelve kinds and the layouts of all maps stand in the data. The tables of kinds and of layouts are typed as whole, so a missing one does not compile; the stand-in of the forest for an undrawn kind goes from `map-landscape.ts` and its test, and no other relaxed check stays. The tests fail for a map with no kind, layout, hour or weather, and for a map in the data whose layout has no elements in the tables. Maps that project 3 has brought into the data by now have their values from the task's second table and a layout of their own; where one has none, the slice returns with their names. The test of the build holds all twelve still pictures in `main.js`. The report gives the size of `main.js`, raw and compressed with gzip, before the change — built from `main` at 7a970dd2, the last commit of it that this branch holds, in a worktree under the slice's own directory for working copies — and after it, and says of the whole data which layouts stand in the list of those that cannot hold the seven places of props.
- **Change:** `src/browser/sim/data/scene-landscape.ts` · `src/browser/view/map-landscape.ts` · `tests/view/map-landscape.test.mjs` · `tests/sim/map-landscapes.test.mjs` · `tests/view/scene-landscape.test.mjs` · `tests/invariants/test_application_build_output.py`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `guidelines/coding-simulation-module.md` · `src/browser/main.ts` · `.runs/task-cycles/krajobrazy-map/spec.md:111-116` 5. Checks of the rows · `.runs/task-cycles/krajobrazy-map/spec.md:232-232` Dependent parts of the change, the stand-in · `.runs/task-cycles/krajobrazy-map/spec.md:189-189` 11. Twelve still pictures, the bundle · `.runs/task-cycles/krajobrazy-map/task.md:41-42` To do · `.runs/task-cycles/krajobrazy-map/task.md:60-60` Acceptance criteria · `.runs/task-cycles/krajobrazy-map/task.md:109-120` Questions to settle, question 1, the maps of project 3 · `foundations/invariants.md:65-74` application-build-output · `foundations/invariants.md:236-246` content-identifiers
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/map-landscape.test.mjs` · `npm test -- tests/sim/map-landscapes.test.mjs` · `npm test -- tests/view/scene-landscape.test.mjs` · `npm test -- tests/scene-stills.test.mjs` · `npm test -- tests/view/icons.test.mjs` · `npm test -- tests/invariants/test_application_build_output.py` · the two sizes of `main.js`
- **Depends on:** Slice 20

## From the slices before

- The test of packs (`tests/view/icons.test.mjs`, slice 4) reads the own drawings of the game from a sentence of `README.md` that starts exactly `The own drawings of the game are `, after the packs in point 2.
- A right wall ends at line 135 of the frame or farther (creatures run in and stand there); only a left wall within columns 0 to 15 may come nearer (`tests/view/layout-rules.mjs`).
- `drawTree` in `scripts/forest-scene.mjs` computes a tree's box as `thingBox` now does; slice 9 replaces that script.
- A wall at the right side throws its shadow across the whole ground, since the sun stands to the right.
- From slice 8: a kind of place in a file of its own must be declared `as const satisfies SceneKind`, or `src/browser/main.ts` stops compiling.
- The function-size limit is checked by `npm test -- tests/quality/test_function_and_file_size.py`; `node tests/quality/eslint-size-rules.mjs` alone exits 0 even with a violation. Run that test before you return.
- From the ravine (slice 10): a far strip gets no fog, so it must be painted paler than the walls in front of it, and no test catches this. On the brown walls of the ravine the frost's outline alone often misses 3:1; outline or fill reaches it (at worst 3.16:1 on the still picture's colours): a slice that measures the frost covers these walls. The ravine's data stand in `src/browser/sim/data/landscape-ravine.ts`, a form to follow.
- Main now holds a new mage and a new wolf (PR 241). The wolf is light: under night light check at phone width that it shows on snow; if it does not, change the light, not the drawing.
- `main` is merged into the branch (PR 240 to 244: the props with seven places, mage, wolf, craftsman, bear and fox, the drawings page, browser tests). The table of the props' places stands in `.runs/task-cycles/krajobrazy-map/reports/merge-2-report.md` (the herb and the mushroom swapped places): read it where you draw or look at a layout. A new kind is added to the sentence of `README.md` that starts `The own drawings of the game are `.
- The requester has seen the picture of the ravine, the edge of the forest and the deeper forest (in clear daylight, no night, frost or falling snow) and wrote that they like the landscapes: draw the other nine in the same style. Look at `.runs/show/three-landscapes.png` before you draw. In clear weather a standing thing at lines 96 to 105 takes so much fog that it looks paler than a dark strip behind it: keep standing things at line 106 or nearer there.
- `main` was merged again (PR 245 to 247: movement of figures apart from drawing, crafting). Many line ranges of your section moved, mostly in `foundations/decisions.md` and the skill `loop2-scene-art`: find entries and passages by heading and name; `.runs/task-cycles/krajobrazy-map/reports/merge-3-report.md` holds the new ranges. The table of the props' places of `merge-2-report.md` still holds.
- The line ranges of `foundations/decisions.md` in your section may point at other entries since the last merge: read every decision by its identifier.
- A craftsman can light a campfire in Martwa strefa (since PR 245), so firelight can fall on its ash-grey ground.
- One browser at a time: if another session holds one, do not wait in silence longer than ten minutes: return as blocked with its process number, and the orchestrator asks that session to close it.
- Light comes from the right: do not mirror a picture that carries its own light (a review found mirrored strips and trees).
- Heavy commands (`npm test -- tests/quality/...` since eslint takes 2 GB, typecheck, build, `npm ci`, larger batches of tests) go through the shared queue of this computer, in the background: `python the shared queue script of the main checkout -- <command> <args>` — it waits for its turn and for 5 GB free, then returns the command's exit code (on Windows name `npm.cmd`/`npx.cmd` if a bare name is not found). A single test file and the browser do not go through it. Do not stop what already runs.


## Rules of this session

- Never run the product's full gate (`npm test`) on this computer: CI on the request is the gate. Focused Node tests may run in the background, one run at a time.
- A browser: one at a time across the machine's sessions, only with at least 6 GB of physical memory free, closed right after use.
- Long runs go through run_in_background.
- The try-out at `the try-out outside the repository` may be read, never written.
- Memory is low on this computer: run Node tests with `--test-concurrency=3` and Stryker with `--concurrency 3` (the same tests, fewer side by side; `npm test -- <file>` runs one file and is fine); before a full test set, mutation tests or a browser check free physical memory and, below 6 GB, wait in the background and check every minute; a background command killed for lack of memory is no test failure: run it again later.
- Heavy commands (`npm test -- tests/quality/...` since eslint takes 2 GB, typecheck, build, `npm ci`, larger batches of tests) go through the shared queue of this computer, in the background: `python the shared queue script of the main checkout -- <command> <args>` — it waits for its turn and for 5 GB free, then returns the command's exit code (on Windows name `npm.cmd`/`npx.cmd` if a bare name is not found). A single test file and the browser do not go through it. Do not stop what already runs.

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.

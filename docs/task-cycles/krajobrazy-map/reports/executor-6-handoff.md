# Handoff — executor of slice 6, task krajobrazy-map

## Delegation and stage

The person who requested this cycle has delegated intermediate choices to the cycle. Your method is `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice" — read it whole. Make this slice only. Questions go to the orchestrator (return your status), never to the human.

- Worktree (your root): the task's worktree (branch task/krajobrazy-map). Slice's base: f2b0dda27fd38dadd93fa2e6d64722dab48f1920
- Frozen task: `.runs/task-cycles/krajobrazy-map/task.md`; spec: `.runs/task-cycles/krajobrazy-map/spec.md`; plan: `.runs/task-cycles/krajobrazy-map/plan.md` — read the passages the slice's *Read* names.
- Your report: `.runs/task-cycles/krajobrazy-map/reports/executor-6-report.md` (input of the cycle's scripts; write it even if a note says subagents return findings as text)
- Your directory for working copies: `.runs/executor-6/`
- Other files of the record directory are not yours to read.
- Commit on the branch, by path (`git add <file>`, never `git add -A`), messages in English in the style of the repository. Do not push.
- `node_modules` is installed in the worktree.
- Line ranges of the foundation below are current; line ranges of code and tests may have moved since the plan — find them by the description beside them.
- Where your *Change* alters what a user sees and you walk through it, the walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.

## Your slice (copied from the plan)

### Slice 6 — one unit finds the landscape of a map, and the plaques come out of it

- **Goal:** A new pure unit, `src/browser/view/map-landscape.ts`, takes a map and answers its kind and layout; view code names no kind and no map. "The first catalogue may lack kinds: until the last kind is drawn, a map whose kind has no landscape in the data is shown in the landscape of the forest, by the unit that finds the landscape of a map, and nowhere else." The stand-in is this unit's and is told by its name and comment as one that goes with the last kind (Slice 21). At a discovery the plaques of the left half of a row come out of the layout's left point and those of the right half out of its right one; the two points leave `SCENE_MOMENTS`, and a plaque ends where it ends today. For the forest nothing moves. Slice 7 makes the host use the unit and Slice 11 adds the light to its answer.
- **Change:** `src/browser/view/map-landscape.ts` · `tests/view/map-landscape.test.mjs` · `src/browser/view/scene-moments.ts` · `src/browser/view/scene-timeline.ts` · `src/browser/sim/data/scene.ts` · `tests/view/scene-picture.test.mjs` · `tests/view/scene-landscape.test.mjs` · `guidelines/coding-browser-module.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `src/browser/sim/data/scene-landscape.ts` · `tests/view/scene-picture.test.mjs:1-109` the imports and the helpers · `tests/view/scene-picture.test.mjs:1186-1260` the plaques of a discovery · `tests/view/scene-picture.test.mjs:1395-1440` the row of plaques · `.runs/task-cycles/krajobrazy-map/spec.md:69-69` 2. A layout is a list of placed elements, sources of plaques · `.runs/task-cycles/krajobrazy-map/spec.md:96-96` 4. What every layout must keep clear, plaques · `.runs/task-cycles/krajobrazy-map/spec.md:179-179` 10. The scene opens for the map of the run, a unit of its own · `.runs/task-cycles/krajobrazy-map/spec.md:232-232` Dependent parts of the change, the stand-in · `.runs/task-cycles/krajobrazy-map/task.md:31-31` To do · `foundations/decisions.md:13875-13947` D-322 · `foundations/invariants.md:236-246` content-identifiers · Foundation entries, row 9
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/map-landscape.test.mjs` · `npm test -- tests/view/scene-picture.test.mjs` · `npm test -- tests/view/scene-landscape.test.mjs` · `npm test -- tests/view/scene-timeline-moments.test.mjs` · `npm test -- tests/sim/content-identifiers.test.mjs`, the new file written first and failing · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: no new line about these files
- **Depends on:** Slices 3 and 5 · Foundation entries, row 9

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 9 — D-322 — D-322

## Rows of the plan's Foundation entries it names

| # | Entry | Kind | From | What depends on it |
|---|---|---|---|---|
| 9 | D-322 | decision, changed: out of the landscape, above the light, the gold of the light | projected entry of the task, in part; spec | Slices 6, 14, 22, 23, 26 |

## From the slices before

- The test of packs (`tests/view/icons.test.mjs`, slice 4) reads the own drawings of the game from a sentence of `README.md` that starts exactly `The own drawings of the game are `, after the packs in point 2.
- A right wall ends at line 135 of the frame or farther (creatures run in and stand there); only a left wall within columns 0 to 15 may come nearer (`tests/view/layout-rules.mjs`).
- `drawTree` in `scripts/forest-scene.mjs` computes a tree's box as `thingBox` now does; slice 9 replaces that script.
- Coming with the merge of `task/strona-przegladu-rysunkow` (after slice 11): its commit 305ce37a lists the fields `trees` and `snow` in the type `StageLandscape` in `src/browser/view/stage.ts`, so every new field of a landscape is added there too, and it repairs `tests/invariants/test_browser_view_token_values.py`: a landscape's name that is also a colour name, such as `snow`, cannot stand as a literal. Commit ed85ae6e moves `loadPicture` to `view/scene-pictures.ts`, used by `app.ts`.
- From slice 5: a wall at the right side throws its shadow across the whole ground, since the sun stands to the right; look at it with real walls. The host still names the layout `forest1` until slice 6 finds a map's own.
- `tests/invariants/test_browser_view_token_values.py` fails on the base at `src/browser/drawings/drawings-list.ts:340`; the merge of the drawings branch repairs it (305ce37a). It is no failure of a slice.


## Rules of this session

- Never run the product's full gate (`npm test`) on this computer: CI on the request is the gate. Focused Node tests may run in the background, one run at a time.
- A browser: one at a time across the machine's sessions, only with at least 6 GB of physical memory free, closed right after use.
- Long runs go through run_in_background.
- The try-out at `the try-out outside the repository` may be read, never written.
- Memory is low on this computer: run Node tests with `--test-concurrency=3` and Stryker with `--concurrency 3` (the same tests, fewer side by side; `npm test -- <file>` runs one file and is fine); before a full test set, mutation tests or a browser check free physical memory and, below 6 GB, wait in the background and check every minute; a background command killed for lack of memory is no test failure: run it again later.

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.

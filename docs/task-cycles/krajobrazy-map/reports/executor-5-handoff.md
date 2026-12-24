# Handoff — executor of slice 5, task krajobrazy-map

## Delegation and stage

The person who requested this cycle has delegated intermediate choices to the cycle. Your method is `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice" — read it whole. Make this slice only. Questions go to the orchestrator (return your status), never to the human.

- Worktree (your root): the task's worktree (branch task/krajobrazy-map). Slice's base: 9a6283c3b70fd3036ac521e79dfb55cfd7603b74
- Frozen task: `.runs/task-cycles/krajobrazy-map/task.md`; spec: `.runs/task-cycles/krajobrazy-map/spec.md`; plan: `.runs/task-cycles/krajobrazy-map/plan.md` — read the passages the slice's *Read* names.
- Your report: `.runs/task-cycles/krajobrazy-map/reports/executor-5-report.md` (input of the cycle's scripts; write it even if a note says subagents return findings as text)
- Your directory for working copies: `.runs/executor-5/`
- Other files of the record directory are not yours to read.
- Commit on the branch, by path (`git add <file>`, never `git add -A`), messages in English in the style of the repository. Do not push.
- `node_modules` is installed in the worktree.
- Line ranges of the foundation below are current; line ranges of code and tests may have moved since the plan — find them by the description beside them.
- Where your *Change* alters what a user sees and you walk through it, the walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.

## Your slice (copied from the plan)

### Slice 5 — the stage draws every part of a layout

- **Goal:** The stage takes a whole layout with its kind and draws, in this order: sky, far strips, ground up to the end of the ground, ground marks, then standing things and walls together from the farthest line. Sizes and places come from `scene-depth.ts` alone, which Slice 4 taught the rules for strips, walls and marks. Strips throw and take no shadow and take no fog by distance; for now they carry no haze, which Slice 11 brings. Marks and walls take light, shadow and fog like trees. The reach of shadows is counted from the layout's standing things and walls, and never nearer than the end of the farthest prop's shadow: the bush stands on line 122 and its shadow reaches about line 118, so the floor lies past that, measured, and not at line 122. The list of drawings gives its backgrounds as whole layouts too, so the drawings page draws what the game draws; where the branch of that page is merged, its files take the wider type unchanged. The forest draws as before. Tests use made-up layouts: each part drawn, in order, whole, at both scales; a layout with neither things nor walls still holds the shadow of the bush. The running game shows none of the new parts before the ravine, so the walk of this change is left to Slice 10, with item 4 of the task's *To do*.
- **Change:** `src/browser/view/stage-landscape.ts` · `src/browser/view/stage-light.ts` · `src/browser/view/stage.ts` · `src/browser/view/scene-host.ts` · `tests/view/scene-stage-landscape.test.mjs` · `src/browser/drawings/drawings-list.ts` · `tests/view/drawings-list.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `src/browser/view/scene-depth.ts` · `src/browser/view/stage-camera.ts` · `src/browser/sim/data/scene-landscape.ts` · `tests/view/scene-stage-shader.test.mjs` · `.runs/task-cycles/krajobrazy-map/spec.md:54-77` 2. A layout is a list of placed elements · `.runs/task-cycles/krajobrazy-map/spec.md:79-87` 3. Sizes come from the one place of far scale · `.runs/task-cycles/krajobrazy-map/spec.md:130-132` 6. Light, the reach of shadows, far strips and fog · `.runs/task-cycles/krajobrazy-map/task.md:29-29` To do · `foundations/decisions.md:12751-12827` D-349 · `foundations/decisions.md:13512-13542` D-315 · `foundations/invariants.md:477-486` browser-view-token-values · `foundations/part_map.md:3-34` browser-view · Foundation entries, rows 5 and 10
- **Model:** strongest — graphics code for strips, marks on the ground and walls needs design
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-stage-landscape.test.mjs` · `npm test -- tests/view/scene-stage-shader.test.mjs` · `npm test -- tests/view/scene-host.test.mjs` · `npm test -- tests/view/scene-view.test.mjs` · `npm test -- tests/view/drawings-list.test.mjs` · `npm test -- tests/invariants/test_design_token_sources.py`
- **Depends on:** Slice 4 · Foundation entries, rows 5 and 10

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 5 — D-315 — D-315
- Foundation entries, row 10 — D-132, D-349 — D-132

## Rows of the plan's Foundation entries it names

| # | Entry | Kind | From | What depends on it |
|---|---|---|---|---|
| 5 | D-315 | decision, changed: relation to D-620, *Verification* and *Rationale* | projected entry of the task; spec | Slices 5, 11, 22 |
| 10 | D-132, D-349 | decisions, changed: D-132 in *Verification* and *Rationale* alone, D-349 by the weather | the task's *Decisions in play*; spec | Slice 5 |

## Also read

`guidelines/styleguide-browser-view.md:1715-1758`, the section on the screen of a map run.

## From the slices before

- The test of packs (`tests/view/icons.test.mjs`, slice 4) reads the own drawings of the game from a sentence of `README.md` that starts exactly `The own drawings of the game are `, after the packs in point 2.
- A right wall ends at line 135 of the frame or farther (creatures run in and stand there); only a left wall within columns 0 to 15 may come nearer (`tests/view/layout-rules.mjs`).
- `drawTree` in `scripts/forest-scene.mjs` computes a tree's box as `thingBox` now does; slice 9 replaces that script.


## Rules of this session

- Never run the product's full gate (`npm test`) on this computer: CI on the request is the gate. Focused Node tests may run in the background, one run at a time.
- A browser: one at a time across the machine's sessions, only with at least 6 GB of physical memory free, closed right after use.
- Long runs go through run_in_background.
- The try-out at `the try-out outside the repository` may be read, never written.
- Memory is low on this computer: run Node tests with `--test-concurrency=3` and Stryker with `--concurrency 3` (the same tests, fewer side by side; `npm test -- <file>` runs one file and is fine); before a full test set, mutation tests or a browser check free physical memory and, below 6 GB, wait in the background and check every minute; a background command killed for lack of memory is no test failure: run it again later.

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.

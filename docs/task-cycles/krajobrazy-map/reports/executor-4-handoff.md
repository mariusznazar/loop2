# Handoff — executor of slice 4, task krajobrazy-map

## Delegation and stage

The person who requested this cycle has delegated intermediate choices to the cycle. Your method is `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice" — read it whole. Make this slice only. Questions go to the orchestrator (return your status), never to the human.

- Worktree (your root): the task's worktree (branch task/krajobrazy-map). Slice's base: e467f76839f430f005af6ee3c3a56e598c2eafc8
- Frozen task: `.runs/task-cycles/krajobrazy-map/task.md`; spec: `.runs/task-cycles/krajobrazy-map/spec.md`; plan: `.runs/task-cycles/krajobrazy-map/plan.md` — read the passages the slice's *Read* names.
- Your report: `.runs/task-cycles/krajobrazy-map/reports/executor-4-report.md` (input of the cycle's scripts; write it even if a note says subagents return findings as text)
- Your directory for working copies: `.runs/executor-4/`
- Other files of the record directory are not yours to read.
- Commit on the branch, by path (`git add <file>`, never `git add -A`), messages in English in the style of the repository. Do not push.
- `node_modules` is installed in the worktree.
- Line ranges of the foundation below are current; line ranges of code and tests may have moved since the plan — find them by the description beside them.
- Where your *Change* alters what a user sees and you walk through it, the walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.

## Your slice (copied from the plan)

### Slice 4 — the size of every element, and the check of every layout

- **Goal:** `scene-depth.ts` gives, at both values of the far scale, the size and place of each element of a layout: by line for standing things, as for trees today; by picture for far strips and side walls, one pixel of the picture to one scene pixel; on the ground for marks, the width and middle following the scale of each line in perspective, and the same lines at the picture's own width at equal scale. Pure functions, with tests of their own. A helper of the tests judges any layout against rules 1 to 7 of the spec's decision 4, at both scales, on the opaque pixels of the pictures where a box is not enough, with one list beside it of the layouts that cannot keep the room for props, each with its columns and the number of the seven places left; the list is empty. It judges every layout in the data. The probes the decision names fail or pass as it says: a rock in the room, a wall across it, a tree at line 122; a listed wide wall passing in its columns alone, failing past them, in front of a prop of today, and once the entry is not needed. The forest passes with nothing moved; its present test of whole trees gives way to rule 5, which lets a kind name the edge its picture may leave by. "A kind other than the forest names in the data only its own drawings, and the test of packs reads them from there: every picture and still of such a kind is an own drawing of the game, and README names each. A slice that draws a kind therefore edits the data and README, and no case of a test." The table of pictures in `tests/view/icons.test.mjs` learns this rule, with a made-up kind as its probe.
- **Change:** `src/browser/view/scene-depth.ts` · `tests/view/scene-depth.test.mjs` · `tests/view/layout-rules.mjs` · `tests/view/scene-landscape.test.mjs` · `tests/view/icons.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `tests/view/png-pixels.mjs` · `src/browser/sim/data/scene-landscape.ts` · `src/browser/sim/data/scene.ts:1-66` the picture, the spots and the frame of the scene · `README.md:31-32` First run, the build and the packs of the graphics · `.runs/task-cycles/krajobrazy-map/spec.md:54-77` 2. A layout is a list of placed elements · `.runs/task-cycles/krajobrazy-map/spec.md:79-87` 3. Sizes come from the one place of far scale · `.runs/task-cycles/krajobrazy-map/spec.md:89-109` 4. What every layout must keep clear, and its check · `.runs/task-cycles/krajobrazy-map/spec.md:200-200` 12. How the drawings are made and kept, the table of pictures and packs · `.runs/task-cycles/krajobrazy-map/task.md:29-31` To do · `.runs/task-cycles/krajobrazy-map/task.md:222-229` Context, the camera · `foundations/invariants.md:1337-1346` sprite-credits · Foundation entries, row 3
- **Model:** strongest — the geometry of both scales and a check that must catch every later layout need design
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-depth.test.mjs` · `npm test -- tests/view/scene-landscape.test.mjs` · `npm test -- tests/view/icons.test.mjs` · `npm test -- tests/forest-scene.test.mjs` · `npm test -- tests/view/scene-stage-landscape.test.mjs`, the probes written first and failing
- **Depends on:** Slice 3 · Foundation entries, row 3

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — D-622, how a landscape stands in the data and what a layout keeps clear — D-622

## Rows of the plan's Foundation entries it names

| # | Entry | Kind | From | What depends on it |
|---|---|---|---|---|
| 3 | D-622, how a landscape stands in the data and what a layout keeps clear | decision, new | spec | Slices 3, 4, 10, 16, 17, 18, 19, 20, 22 |

## Rules of this session

- Never run the product's full gate (`npm test`) on this computer: CI on the request is the gate. Focused Node tests may run in the background, one run at a time.
- A browser: one at a time across the machine's sessions, only with at least 6 GB of physical memory free, closed right after use.
- Long runs go through run_in_background.
- The try-out at `the try-out outside the repository` may be read, never written.
- Memory is low on this computer: run Node tests with `--test-concurrency=3` and Stryker with `--concurrency 3` (the same tests, fewer side by side; `npm test -- <file>` runs one file and is fine); before a full test set, mutation tests or a browser check free physical memory and, below 6 GB, wait in the background and check every minute; a background command killed for lack of memory is no test failure: run it again later.

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.

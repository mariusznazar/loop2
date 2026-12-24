# Handoff — executor of slice 12b, task krajobrazy-map

## Delegation and stage

The person who requested this cycle has delegated intermediate choices to the cycle. Your method is `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice" — read it whole. Make this slice only. Questions go to the orchestrator (return your status), never to the human.

- Worktree (your root): the task's worktree (branch task/krajobrazy-map). Slice's base: 65a1f7b2b7e62ff50870919e0ba657c9dbb68568
- Frozen task: `.runs/task-cycles/krajobrazy-map/task.md`; spec: `.runs/task-cycles/krajobrazy-map/spec.md`; plan: `.runs/task-cycles/krajobrazy-map/plan.md` — read the passages the slice's *Read* names.
- Your report: `.runs/task-cycles/krajobrazy-map/reports/executor-12b-report.md` (input of the cycle's scripts; write it even if a note says subagents return findings as text)
- Your directory for working copies: `.runs/executor-12b/`
- Other files of the record directory are not yours to read.
- Commit on the branch, by path (`git add <file>`, never `git add -A`), messages in English in the style of the repository. Do not push.
- `node_modules` is installed in the worktree.
- Line ranges of the foundation below are current; line ranges of code and tests may have moved since the plan — find them by the description beside them.
- Where your *Change* alters what a user sees and you walk through it, the walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.

## Your slice (copied from the plan)

### Slice 12b — the stage draws the weather

- **Goal:** A new unit of the stage, `src/browser/view/stage-weather.ts`, draws a weather from its word, its tokens, which Slice 11 named and reads, and the scene time, and the maker sets their final values. Snow, blizzard and dust are grains whose place, size and speed follow from their number, so time 0 is already full: light snow few and slow, thick snow many, blizzard fast and slanted, dust low and almost level; they lie over the characters and leave them readable. Mist, and where it helps blizzard and dust, has a few soft bands drifting slowly between the landscape and the props. Heat shifts the landscape behind the props sideways by at most one scene pixel, most at the horizon and not at all from line 122 down. Clear and overcast move nothing. No grain or band is bright enough to start the glow, a gust changes slowly, and everything passes under the finish and lies under frost, specks, badge and plaques. What the scene shows at an instant holds the time of the weather, which Slice 12a brought: it stands in the player's pause and in the three moments and is 0 under reduced motion; the stage takes it from there. Weather asks for no frame of its own and draws no random number. Tests hold that one time gives one placement of grains and that time 0 is already full. The maker looks at each weather on a map that has it, in motion and standing, and runs the skill's check of flashes on each; a weather whose kinds are not drawn yet is seen over the stand-in forest and again in the slice that draws the kind. One browser at a time across the sessions of this computer, only with at least 6 GB of physical memory free, on the graphics card, whose name read from the game's own canvas stands in the report, with the clock held by the browser tool; it is closed right after. Without a graphics card the slice returns with the look unchecked. It also rewords the comment near line 29 of `src/browser/view/stage.ts` that says the stage gets the whole set of pictures of the scene: it gets the common set and that of its kind. It also rewords the passage near lines 443-450 of `guidelines/coding-browser-module.md` that says one address of the still picture is passed as `scene`: the addresses come by file name (`PageScene`) and the entry of a map picks one. Slice 11 saw on all three maps of the ravine a band of plain sky between the far strip and the visible ground, where fog hides the ground under it: this slice looks at it with its mist and mends it in its units or tokens, or names in its report the layout that must change.
- **Change:** `src/browser/view/stage-weather.ts` · `tests/view/scene-stage-weather.test.mjs` · `src/browser/view/stage.ts` · `src/browser/view/stage-landscape.ts` · `src/browser/tokens.css` · `guidelines/coding-browser-module.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `src/browser/view/stage-camera.ts` · `src/browser/view/scene-look.ts` · `src/browser/tokens.css:288-289` the bands of mist · `src/browser/tokens.css:297-298` the grains of light snow · `src/browser/tokens.css:306-307` the grains of heavy snow · `src/browser/tokens.css:315-318` the grains and bands of the blizzard · `src/browser/tokens.css:326-329` the grains and bands of dust · `.claude/skills/loop2-play/SKILL.md:30-114` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:480-639` Check the look of the scene · `.claude/skills/loop2-scene-art/SKILL.md:277-300` Flashes · `.runs/task-cycles/krajobrazy-map/spec.md:153-165` 8. Weather is a function of scene time · `.runs/task-cycles/krajobrazy-map/task.md:32-32` To do · `.runs/task-cycles/krajobrazy-map/task.md:38-39` To do · `foundations/decisions.md:13659-13747` D-317 · `foundations/decisions.md:1286-1300` D-554 · `foundations/decisions.md:14135-14147` D-555 · `foundations/invariants.md:477-486` browser-view-token-values · `foundations/invariants.md:507-516` design-token-sources · Foundation entries, rows 1 and 7
- **Model:** strongest — moving weather from numbers alone, with no flash and readable characters, needs design
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-stage-weather.test.mjs` · `npm test -- tests/view/scene-timeline.test.mjs` · `npm test -- tests/view/scene-timeline-moments.test.mjs` · `npm test -- tests/view/scene-look.test.mjs` · `npm test -- tests/view/scene-host.test.mjs`, the placement of grains written first and failing · `npm test -- tests/invariants/test_design_token_sources.py` · the look and the check of flashes above
- **Depends on:** Slice 12a · Foundation entries, rows 1 and 7

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-620, what gives the scene its light and its weather — D-620
- Foundation entries, row 7 — D-317 — D-317

## Rows of the plan's Foundation entries it names

| # | Entry | Kind | From | What depends on it |
|---|---|---|---|---|
| 1 | D-620, what gives the scene its light and its weather | decision, new | projected entry of the task, whole; spec | Slices 11, 12a, 12b, 13, 14, 22a, 22b, 26 |
| 7 | D-317 | decision, changed: weather, and „such as the light” | projected entry of the task, in part; spec | Slices 12a, 12b, 26 |

## Also read

`guidelines/styleguide-browser-view.md:1838-1881`, the section on the screen of a map run.

## From the slices before

- The test of packs (`tests/view/icons.test.mjs`, slice 4) reads the own drawings of the game from a sentence of `README.md` that starts exactly `The own drawings of the game are `, after the packs in point 2.
- A right wall ends at line 135 of the frame or farther (creatures run in and stand there); only a left wall within columns 0 to 15 may come nearer (`tests/view/layout-rules.mjs`).
- `drawTree` in `scripts/forest-scene.mjs` computes a tree's box as `thingBox` now does; slice 9 replaces that script.
- A wall at the right side throws its shadow across the whole ground, since the sun stands to the right.
- From slice 8: a kind of place in a file of its own must be declared `as const satisfies SceneKind`, or `src/browser/main.ts` stops compiling.
- The function-size limit is checked by `npm test -- tests/quality/test_function_and_file_size.py`; `node tests/quality/eslint-size-rules.mjs` alone exits 0 even with a violation. Run that test before you return.
- From the ravine (slice 10): a far strip gets no fog, so it must be painted paler than the walls in front of it, and no test catches this. On the brown walls of the ravine the frost's outline alone often misses 3:1; outline or fill reaches it (at worst 3.16:1 on the still picture's colours): a slice that measures the frost covers these walls. The ravine's data stand in `src/browser/sim/data/landscape-ravine.ts`, a form to follow.
- Main now holds a new mage and a new wolf (PR 241). The wolf is light: under night light check at phone width that it shows on snow; if it does not, change the light, not the drawing.
- `main` is merged into the branch (PR 240 to 243: the props with seven places, the mage and wolf, the drawings page, browser tests). The report of the merge, `.runs/task-cycles/krajobrazy-map/reports/merge-report.md`, holds the table of the props' places: read it where you draw or look at a layout. A new kind is added to the sentence of `README.md` that starts `The own drawings of the game are `.


## Rules of this session

- Never run the product's full gate (`npm test`) on this computer: CI on the request is the gate. Focused Node tests may run in the background, one run at a time.
- A browser: one at a time across the machine's sessions, only with at least 6 GB of physical memory free, closed right after use.
- Long runs go through run_in_background.
- The try-out at `the try-out outside the repository` may be read, never written.
- Memory is low on this computer: run Node tests with `--test-concurrency=3` and Stryker with `--concurrency 3` (the same tests, fewer side by side; `npm test -- <file>` runs one file and is fine); before a full test set, mutation tests or a browser check free physical memory and, below 6 GB, wait in the background and check every minute; a background command killed for lack of memory is no test failure: run it again later.

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.

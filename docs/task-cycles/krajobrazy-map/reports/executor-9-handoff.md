# Handoff — executor of slice 9, task krajobrazy-map

## Delegation and stage

The person who requested this cycle has delegated intermediate choices to the cycle. Your method is `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice" — read it whole. Make this slice only. Questions go to the orchestrator (return your status), never to the human.

- Worktree (your root): the task's worktree (branch task/krajobrazy-map). Slice's base: 64ec508a124a1bb29c6ac98a3ce026390fa20a85
- Frozen task: `.runs/task-cycles/krajobrazy-map/task.md`; spec: `.runs/task-cycles/krajobrazy-map/spec.md`; plan: `.runs/task-cycles/krajobrazy-map/plan.md` — read the passages the slice's *Read* names.
- Your report: `.runs/task-cycles/krajobrazy-map/reports/executor-9-report.md` (input of the cycle's scripts; write it even if a note says subagents return findings as text)
- Your directory for working copies: `.runs/executor-9/`
- Other files of the record directory are not yours to read.
- Commit on the branch, by path (`git add <file>`, never `git add -A`), messages in English in the style of the repository. Do not push.
- `node_modules` is installed in the worktree.
- Line ranges of the foundation below are current; line ranges of code and tests may have moved since the plan — find them by the description beside them.
- Where your *Change* alters what a user sees and you walk through it, the walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.

## Your slice (copied from the plan)

### Slice 9 — one script draws every still picture

- **Goal:** `scripts/scene-stills.mjs` replaces `scripts/forest-scene.mjs`. For each kind in the data it composes the layout of the kind's first map in the order of the maps: sky in the colour of noon, far strips, ground, marks, standing things and walls, by the rules of `scene-depth.ts`, in the pictures' own colours, without light, haze, fog, weather, prop or fire, and writes 336 × 152 pixels under the kind's file name. Two options serve the maker of a kind: any other layout, and equal scale, written to a directory outside `assets/sprites/`. Its test, `tests/scene-stills.test.mjs`, replaces `tests/forest-scene.test.mjs` and compares every file with what the script draws; `forest-scene.png` stays byte for byte. Marks, strips and walls are tested with a made-up kind. The part map, the tables of `guidelines/coding-node-script.md` and `guidelines/testing.md`, README's first-run section and the section of the still picture in both copies of the skill, the same byte for byte, name the new script and say how a new kind gets its picture. No picture under `assets/sprites/` changes.
- **Change:** `scripts/scene-stills.mjs` · `scripts/forest-scene.mjs` · `tests/scene-stills.test.mjs` · `tests/forest-scene.test.mjs` · `foundations/part_map.md` · `guidelines/coding-node-script.md` · `guidelines/testing.md` · `.claude/skills/loop2-scene-art/SKILL.md` · `.agents/skills/loop2-scene-art/SKILL.md` · `README.md`
- **Read:** `guidelines/coding.md` · `src/browser/view/scene-depth.ts` · `src/browser/sim/data/scene-landscape.ts` · `tests/view/png-pixels.mjs` · `.the-way/elements/part-map/skill/SKILL.md` · `.runs/task-cycles/krajobrazy-map/spec.md:79-87` 3. Sizes come from the one place of far scale · `.runs/task-cycles/krajobrazy-map/spec.md:183-191` 11. Twelve still pictures · `.runs/task-cycles/krajobrazy-map/task.md:40-40` To do · `foundations/decisions.md:5536-5670` D-271 · `foundations/decisions.md:14072-14090` D-551 · `foundations/invariants.md:1237-1246` sprite-file-content · Foundation entries, row 19
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/scene-stills.test.mjs`, the case of a strip, a mark and a wall written first and failing · `node scripts/scene-stills.mjs`, then `git status --short -- assets/sprites`: empty · `npm test -- tests/invariants/test_node_script_rules.py` · `npm test -- tests/agent_workflow/test_loop2_scene_art_skill.py` · `git diff --no-index .claude/skills/loop2-scene-art/SKILL.md .agents/skills/loop2-scene-art/SKILL.md`: no difference · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: no line about the part map or these files
- **Depends on:** Slices 4 and 6 · Foundation entries, row 19

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 19 — Part map, `build-tools`: the script of the still pictures and its test — no entry

## Rows of the plan's Foundation entries it names

| # | Entry | Kind | From | What depends on it |
|---|---|---|---|---|
| 19 | Part map, `build-tools`: the script of the still pictures and its test | part map, changed | spec | written in Slice 9, with the files it names; other new files stand under patterns the map holds |

## From the slices before

- The test of packs (`tests/view/icons.test.mjs`, slice 4) reads the own drawings of the game from a sentence of `README.md` that starts exactly `The own drawings of the game are `, after the packs in point 2.
- A right wall ends at line 135 of the frame or farther (creatures run in and stand there); only a left wall within columns 0 to 15 may come nearer (`tests/view/layout-rules.mjs`).
- `drawTree` in `scripts/forest-scene.mjs` computes a tree's box as `thingBox` now does; slice 9 replaces that script.
- Coming with the merge of `task/strona-przegladu-rysunkow` (after slice 11): its commit 305ce37a lists the fields `trees` and `snow` in the type `StageLandscape` in `src/browser/view/stage.ts`, so every new field of a landscape is added there too, and it repairs `tests/invariants/test_browser_view_token_values.py`: a landscape's name that is also a colour name, such as `snow`, cannot stand as a literal. Commit ed85ae6e moves `loadPicture` to `view/scene-pictures.ts`, used by `app.ts`.
- From slice 5: a wall at the right side throws its shadow across the whole ground, since the sun stands to the right; look at it with real walls. The host still names the layout `forest1` until slice 6 finds a map's own.
- `tests/invariants/test_browser_view_token_values.py` fails on the base at `src/browser/drawings/drawings-list.ts:340`; the merge of the drawings branch repairs it (305ce37a). It is no failure of a slice.
- From slice 8: a kind of place in a file of its own must be declared `as const satisfies SceneKind`, or `src/browser/main.ts` stops compiling.


## Rules of this session

- Never run the product's full gate (`npm test`) on this computer: CI on the request is the gate. Focused Node tests may run in the background, one run at a time.
- A browser: one at a time across the machine's sessions, only with at least 6 GB of physical memory free, closed right after use.
- Long runs go through run_in_background.
- The try-out at `the try-out outside the repository` may be read, never written.
- Memory is low on this computer: run Node tests with `--test-concurrency=3` and Stryker with `--concurrency 3` (the same tests, fewer side by side; `npm test -- <file>` runs one file and is fine); before a full test set, mutation tests or a browser check free physical memory and, below 6 GB, wait in the background and check every minute; a background command killed for lack of memory is no test failure: run it again later.

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.

# Handoff — executor of slice 24, task krajobrazy-map

## Delegation and stage

The person who requested this cycle has delegated intermediate choices to the cycle. Your method is `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice" — read it whole. Make this slice only. Questions go to the orchestrator (return your status), never to the human.

- Worktree (your root): the task's worktree (branch task/krajobrazy-map). Slice's base: f06900795f8ad36a56eaa6c1bc3f8320f444281b
- Frozen task: `.runs/task-cycles/krajobrazy-map/task.md`; spec: `.runs/task-cycles/krajobrazy-map/spec.md`; plan: `.runs/task-cycles/krajobrazy-map/plan.md` — read the passages the slice's *Read* names.
- Your report: `.runs/task-cycles/krajobrazy-map/reports/executor-24-report.md` (input of the cycle's scripts; write it even if a note says subagents return findings as text)
- Your directory for working copies: `.runs/executor-24/`
- Other files of the record directory are not yours to read.
- Commit on the branch, by path (`git add <file>`, never `git add -A`), messages in English in the style of the repository. Do not push.
- `node_modules` is installed in the worktree.
- Line ranges of the foundation below are current; line ranges of code and tests may have moved since the plan — find them by the description beside them.
- Where your *Change* alters what a user sees and you walk through it, the walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.

## Your slice (copied from the plan)

### Slice 24 — three forests of our own to choose from

- **Goal:** Three variants of the forest stand in `assets/sprite-variants/landscapes/forest/`, labelled `a`, `b` and `c`, each with own drawings, in the style of the other landscapes and traced from no pack, for all six keys of the forest's tree pictures, the small snowy tree included. The place and the names are those `assets/sprite-variants/README.md` gives. The trees stand on the feet of the present trees with sizes of their own. The variants differ in character, not in shade, such as the shape of the crown, the weight of snow or how sparse the branches are. A test holds that each has all six pictures and passes the rules of a layout, through `tests/view/layout-rules.mjs`, in the forest's layout. The game's data and its build know nothing of variants, and the game keeps today's forest. The maker sees each on the drawings page beside the present forest. One browser at a time across the sessions of this computer, only with at least 6 GB of physical memory free, on the graphics card, whose name read from the game's own canvas stands in the report, with the clock held by the browser tool; it is closed right after. Without a graphics card the slice returns with the look unchecked.
- **Change:** `assets/sprite-variants/landscapes/forest/a/*.png` · `assets/sprite-variants/landscapes/forest/b/*.png` · `assets/sprite-variants/landscapes/forest/c/*.png` · `tests/view/forest-variants.test.mjs`
- **Read:** `assets/sprite-variants/README.md` · `guidelines/coding.md` · `guidelines/testing.md` · `.claude/skills/loop2-scene-art/SKILL.md` · `src/browser/sim/data/scene-landscape.ts` · `src/browser/view/scene-depth.ts` · `tests/view/png-pixels.mjs` · `.claude/skills/loop2-play/SKILL.md:30-114` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:480-639` Check the look of the scene · `.runs/task-cycles/krajobrazy-map/spec.md:89-109` 4. What every layout must keep clear, and its check · `.runs/task-cycles/krajobrazy-map/spec.md:202-205` 13. Forest variants and the drawings page, the variants · `.runs/task-cycles/krajobrazy-map/spec.md:197-197` 12. How the drawings are made and kept, the style · `.runs/task-cycles/krajobrazy-map/task.md:43-47` To do · `foundations/decisions.md:6147-6163` D-601 · `foundations/invariants.md:527-536` application-build-drawings · Foundation entries, rows 12 and 15
- **Model:** strongest — three forests of different character are design
- **Risk:** none
- **Checks:** `npm test -- tests/view/forest-variants.test.mjs` · `npm test -- tests/view/drawings-list.test.mjs` · `npm test -- tests/drawing-variants.test.mjs`, the first written first and failing · `npm run build`, then a search of `dist/public` for `sprite-variants`: nothing · the look above
- **Depends on:** Slice 21 · Foundation entries, rows 12 and 15

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 12 — D-271 — D-271
- Foundation entries, row 15 — D-415 — D-415

## Rows of the plan's Foundation entries it names

| # | Entry | Kind | From | What depends on it |
|---|---|---|---|---|
| 12 | D-271 | decision, changed: the landscapes are the game's own drawings; weather drawn without a file | projected entry of the task, in part; spec | Slices 10, 16, 17, 18, 19, 20, 22b, 24 |
| 15 | D-415 | decision, changed: weather and the eleven landscapes | projected entry of the task, in part; spec | Slices 10, 16, 17, 18, 19, 20, 22b, 23, 24 |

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
- `main` is merged up to PR 249 (movement of figures, crafting, combat effects and spells, orders). Line ranges of your section may have moved: find entries and passages by heading and name; `.runs/task-cycles/krajobrazy-map/reports/merge-4-report.md` lists the moved ones. Map types and regions now stand in `src/browser/sim/data/map-defs.ts`. The table of the props' places of `merge-2-report.md` still holds.
- The line ranges of `foundations/decisions.md` in your section may point at other entries since the last merge: read every decision by its identifier.
- A craftsman can light a campfire in Martwa strefa (since PR 245), so firelight can fall on its ash-grey ground.
- One browser at a time: if another session holds one, do not wait in silence longer than ten minutes: return as blocked with its process number, and the orchestrator asks that session to close it.
- Light comes from the right: do not mirror a picture that carries its own light (a review found mirrored strips and trees).
- Heavy commands go through the shared queue `python the shared queue script of the main checkout -- <command> <args>` in the background, as the next line says.
- The shared queue for heavy commands now runs three at once, in the order of arrival. `npm run build` and `npm run typecheck` run outside it when at least 5 GB are free; through it still go `tests/quality`, `npm ci`, Stryker and larger batches of tests. A command of yours that has waited long to start in the old queue: stop and start it again; never stop a running one.


## Rules of this session

- Never run the product's full gate (`npm test`) on this computer: CI on the request is the gate. Focused Node tests may run in the background, one run at a time.
- A browser: one at a time across the machine's sessions, only with at least 6 GB of physical memory free, closed right after use.
- Long runs go through run_in_background.
- The try-out at `the try-out outside the repository` may be read, never written.
- Memory is low on this computer: run Node tests with `--test-concurrency=3` and Stryker with `--concurrency 3` (the same tests, fewer side by side; `npm test -- <file>` runs one file and is fine); before a full test set, mutation tests or a browser check free physical memory and, below 6 GB, wait in the background and check every minute; a background command killed for lack of memory is no test failure: run it again later.
- Heavy commands (`npm test -- tests/quality/...` since eslint takes 2 GB, typecheck, build, `npm ci`, larger batches of tests) go through the shared queue of this computer, in the background: `python the shared queue script of the main checkout -- <command> <args>` — it waits for its turn and for 5 GB free, then returns the command's exit code (on Windows name `npm.cmd`/`npx.cmd` if a bare name is not found). A single test file and the browser do not go through it. Do not stop what already runs.

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.

# Handoff — executor of slice 10, task krajobrazy-map

## Delegation and stage

The person who requested this cycle has delegated intermediate choices to the cycle. Your method is `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice" — read it whole. Make this slice only. Questions go to the orchestrator (return your status), never to the human.

- Worktree (your root): the task's worktree (branch task/krajobrazy-map). Slice's base: 1c249adb0e2b1f52d30c26a2f5d204fa24f4a9b3
- Frozen task: `.runs/task-cycles/krajobrazy-map/task.md`; spec: `.runs/task-cycles/krajobrazy-map/spec.md`; plan: `.runs/task-cycles/krajobrazy-map/plan.md` — read the passages the slice's *Read* names.
- Your report: `.runs/task-cycles/krajobrazy-map/reports/executor-10-report.md` (input of the cycle's scripts; write it even if a note says subagents return findings as text)
- Your directory for working copies: `.runs/executor-10/`
- Other files of the record directory are not yours to read.
- Commit on the branch, by path (`git add <file>`, never `git add -A`), messages in English in the style of the repository. Do not push.
- `node_modules` is installed in the worktree.
- Line ranges of the foundation below are current; line ranges of code and tests may have moved since the plan — find them by the description beside them.
- Where your *Change* alters what a user sees and you walk through it, the walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.

## Your slice (copied from the plan)

### Slice 10 — the ravine, the proof of the shape

- **Goal:** The three maps of the ravine show it: steep walls of bare earth on both sides with hanging roots, a narrow strip of sky, a frozen stream, snow on the bottom. It is the first kind beside the forest and proves the shape of the data: a fault in the tables, in the sizes, in the check or in the stage found here goes into the report for the orchestrator, before more kinds are laid out. The same walk covers what earlier slices left to it: item 4 of the task's *To do*, that far things are smaller by the one rule and nothing disappears at equal scale; the first entry to a ravine after the forest fetching the ravine's pictures and no others, seen in the browser's network list; the still picture of the ravine before its scene stands; a run in the forest after one in the ravine, whose scene stands at once. "Each kind of place has a data file of its own, `src/browser/sim/data/landscape-<kind>.ts`, with its pictures, its kind and its layouts; `scene-landscape.ts` keeps the types, the forest and the two tables that join them." "A kind other than the forest names in the data only its own drawings, and the test of packs reads them from there: every picture and still of such a kind is an own drawing of the game, and README names each. A slice that draws a kind therefore edits the data and README, and no case of a test." Every picture is a PNG in `assets/sprites/` whose name begins with the key of its kind, drawn by the skill's tool from a grid of letters: whole pixels, flat shades of few colours, darker outline, light from the same side as the scene's, no light, shadow on the ground or mist drawn in, nothing traced from any pack. Where the kind's key in the data differs from the name in this section's file names, the key wins. A thing that stands on the ground is drawn at half the size it would have beside the character. Layouts of one kind differ at a glance: large things stand elsewhere. Every layout leaves room for seven places of resource props; where the ravine's walls cannot keep it, after moving what the description does not tie down, the layout is entered in the list of `tests/view/layout-rules.mjs` with its columns and the places left, one line and no other change of that file, and the report names it or says there is none. The kind's name for the player, its layouts for all its maps, its two sources of plaques and its still picture, drawn by `scripts/scene-stills.mjs`, come in this slice, and `main.ts` imports the still. The passages this walk covers beyond the look are items 4 and 15 of *To do* and the acceptance criterion on what an entry fetches: „Wejście na mapę pobiera rysunki jej krajobrazu, a nie wszystkich dwunastu. Nie dotyczy to nieruchomych obrazów, które są w kodzie gry.” The maker looks at each layout in the running game in both page widths and with the script at equal scale: the place is recognised, nothing looks like a prop to gather, the character, the animal and the props are seen, the plaques of a discovery come out of a thing of the landscape, and the still picture gives way to the scene without a jump on the kind's first map. One browser at a time across the sessions of this computer, only with at least 6 GB of physical memory free, on the graphics card, whose name read from the game's own canvas stands in the report, with the clock held by the browser tool; it is closed right after. Without a graphics card the slice returns with the look unchecked.
- **Change:** `src/browser/sim/data/landscape-ravine.ts` · `src/browser/sim/data/scene-landscape.ts` · `assets/sprites/ravine-*.png` · `src/browser/main.ts` · `README.md` · `guidelines/coding-content-data.md` · `tests/view/layout-rules.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/styleguide-browser-view.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.claude/skills/loop2-scene-art/SKILL.md` · `src/browser/view/scene-depth.ts` · `.claude/skills/loop2-scene-art/preview.mjs` · `.claude/skills/loop2-play/SKILL.md:23-103` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:466-625` Check the look of the scene · `src/browser/sim/data/scene.ts:1-66` the picture, the spots and the frame of the scene · `.runs/task-cycles/krajobrazy-map/spec.md:54-77` 2. A layout is a list of placed elements · `.runs/task-cycles/krajobrazy-map/spec.md:89-109` 4. What every layout must keep clear, and its check · `.runs/task-cycles/krajobrazy-map/spec.md:193-200` 12. How the drawings are made and kept · `.runs/task-cycles/krajobrazy-map/task.md:28-31` To do · `.runs/task-cycles/krajobrazy-map/task.md:40-40` To do · `.runs/task-cycles/krajobrazy-map/task.md:59-59` Acceptance criteria · `.runs/task-cycles/krajobrazy-map/task.md:137-137` Questions to settle, question 2, the table of the twelve kinds · `foundations/invariants.md:1237-1246` sprite-file-content · `foundations/invariants.md:1337-1346` sprite-credits · Foundation entries, rows 3, 4, 12 and 15
- **Model:** strongest — drawing a place and its layouts needs design and a judging eye
- **Risk:** trust boundary — `assets/sprites/**`
- **Checks:** `npm test -- tests/view/scene-landscape.test.mjs` · `npm test -- tests/view/icons.test.mjs` · `npm test -- tests/scene-stills.test.mjs` · `npm test -- tests/sim/map-landscapes.test.mjs` · `npm test -- tests/view/drawings-list.test.mjs` · `npm test -- tests/view/scene-pictures.test.mjs` · `npm test -- tests/view/map-landscape.test.mjs` · the look above, each case named in the report with what was seen
- **Depends on:** Slices 4, 5, 6, 7, 8 and 9 · Foundation entries, rows 3, 4, 12 and 15

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — D-622, how a landscape stands in the data and what a layout keeps clear — D-622
- Foundation entries, row 4 — D-314 — D-314
- Foundation entries, row 12 — D-271 — D-271
- Foundation entries, row 15 — D-415 — D-415

## Rows of the plan's Foundation entries it names

| # | Entry | Kind | From | What depends on it |
|---|---|---|---|---|
| 3 | D-622, how a landscape stands in the data and what a layout keeps clear | decision, new | spec | Slices 3, 4, 10, 16, 17, 18, 19, 20, 22 |
| 4 | D-314 | decision, changed | projected entry of the task, whole | Slices 3, 10, 16, 17, 18, 19, 20, 22 |
| 12 | D-271 | decision, changed: the landscapes are the game's own drawings; weather drawn without a file | projected entry of the task, in part; spec | Slices 10, 16, 17, 18, 19, 20, 22, 24 |
| 15 | D-415 | decision, changed: weather and the eleven landscapes | projected entry of the task, in part; spec | Slices 10, 16, 17, 18, 19, 20, 22, 23, 24 |

## From the slices before

- The test of packs (`tests/view/icons.test.mjs`, slice 4) reads the own drawings of the game from a sentence of `README.md` that starts exactly `The own drawings of the game are `, after the packs in point 2.
- A right wall ends at line 135 of the frame or farther (creatures run in and stand there); only a left wall within columns 0 to 15 may come nearer (`tests/view/layout-rules.mjs`).
- `drawTree` in `scripts/forest-scene.mjs` computes a tree's box as `thingBox` now does; slice 9 replaces that script.
- Coming with the merge of `task/strona-przegladu-rysunkow` (after slice 11): its commit 305ce37a lists the fields `trees` and `snow` in the type `StageLandscape` in `src/browser/view/stage.ts`, so every new field of a landscape is added there too, and it repairs `tests/invariants/test_browser_view_token_values.py`: a landscape's name that is also a colour name, such as `snow`, cannot stand as a literal. Commit ed85ae6e moves `loadPicture` to `view/scene-pictures.ts`, used by `app.ts`.
- From slice 5: a wall at the right side throws its shadow across the whole ground, since the sun stands to the right; look at it with real walls. The host still names the layout `forest1` until slice 6 finds a map's own.
- `tests/invariants/test_browser_view_token_values.py` fails on the base at `src/browser/drawings/drawings-list.ts:340`; the merge of the drawings branch repairs it (305ce37a). It is no failure of a slice.
- From slice 8: a kind of place in a file of its own must be declared `as const satisfies SceneKind`, or `src/browser/main.ts` stops compiling.
- The function-size limit is checked by `npm test -- tests/quality/test_function_and_file_size.py`; `node tests/quality/eslint-size-rules.mjs` alone exits 0 even with a violation. Run that test before you return.


## Rules of this session

- Never run the product's full gate (`npm test`) on this computer: CI on the request is the gate. Focused Node tests may run in the background, one run at a time.
- A browser: one at a time across the machine's sessions, only with at least 6 GB of physical memory free, closed right after use.
- Long runs go through run_in_background.
- The try-out at `the try-out outside the repository` may be read, never written.
- Memory is low on this computer: run Node tests with `--test-concurrency=3` and Stryker with `--concurrency 3` (the same tests, fewer side by side; `npm test -- <file>` runs one file and is fine); before a full test set, mutation tests or a browser check free physical memory and, below 6 GB, wait in the background and check every minute; a background command killed for lack of memory is no test failure: run it again later.

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.

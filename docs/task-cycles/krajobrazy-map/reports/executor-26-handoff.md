# Handoff — executor of slice 26, task krajobrazy-map

## Delegation and stage

The person who requested this cycle has delegated intermediate choices to the cycle. Your method is `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice" — read it whole. Make this slice only. Questions go to the orchestrator (return your status), never to the human.

- Worktree (your root): the task's worktree (branch task/krajobrazy-map). Slice's base: 5569e32d8da43fb5b998db39198778a24d5290c8
- Frozen task: `.runs/task-cycles/krajobrazy-map/task.md`; spec: `.runs/task-cycles/krajobrazy-map/spec.md`; plan: `.runs/task-cycles/krajobrazy-map/plan.md` — read the passages the slice's *Read* names.
- Your report: `.runs/task-cycles/krajobrazy-map/reports/executor-26-report.md` (input of the cycle's scripts; write it even if a note says subagents return findings as text)
- Your directory for working copies: `.runs/executor-26/`
- Other files of the record directory are not yours to read.
- Commit on the branch, by path (`git add <file>`, never `git add -A`), messages in English in the style of the repository. Do not push.
- `node_modules` is installed in the worktree.
- Line ranges of the foundation below are current; line ranges of code and tests may have moved since the plan — find them by the description beside them.
- Where your *Change* alters what a user sees and you walk through it, the walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.

## Your slice (copied from the plan)

### Slice 26 — the walk of every map, and the pictures of the request

- **Goal:** With everything drawn, the maker walks through the finished change on the built game and corrects what does not stand out in the scene's tokens; a fault elsewhere goes into the report with its file. Every map in the computer layout and at a page area 360 px wide, each with the character, an animal and the props, joined into one sheet; for each map with night the character standing and moving at phone width, with a sentence whether they are readable; each of the twelve kinds once at equal scale, made by the one setting and not committed; the first frost before and after from Slice 15; each weather for flashes; a discovery, a death and a completion in a map with weather, the player's pause, „Restart”, a load, a lost streak, reduced motion, blocked pictures of one kind and a browser that cannot draw. Every action still has the picture it had before the change, and no map has an empty scene. The pictures stand where D-418 gives. For the request the report gathers: the table of hours and weathers of every map, shown again; the growth of `main.js`; the landscapes that cannot hold seven places of props, or that there is none; the renderer name and the absence of the still picture. One browser at a time across the sessions of this computer, only with at least 6 GB of physical memory free, on the graphics card, whose name read from the game's own canvas stands in the report, with the clock held by the browser tool; it is closed right after. Without a graphics card the slice returns with the look unchecked. The day's advisor asks: orders (PR 249) changed the map page, the expedition card and the transition header, so take screenshots that show the new landscapes beside them and judge that they go well together. Carried from earlier slices and reviews: the wolf of main (light) is looked at on snow at night at phone width, and if it does not show, the light changes, not the drawing; the plaques of „Pustkowie — legowisko” were not seen since the ledge and their points moved, and its ribs and low rock nearly vanish in the dust; the section „The drawings page” of `guidelines/styleguide-browser-view.md` does not mention a map's light and weather yet (write it); `.claude/skills/loop2-play/SKILL.md` near line 587 wrongly says that no request can block the scene's pictures (mend it if true).
- **Change:** `src/browser/tokens.css`
- **Read:** `guidelines/coding.md` · `guidelines/styleguide-browser-view.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `src/browser/tokens.css:206-231` the frost and the common light · `src/browser/tokens.css:345-348` the cold layer and the specks · `.claude/skills/loop2-scene-art/SKILL.md:103-180` The three checks · `.claude/skills/loop2-scene-art/SKILL.md:385-419` Flashes, Who judges · `.claude/skills/loop2-play/SKILL.md:30-114` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:480-639` Check the look of the scene · `.claude/skills/loop2-play/SKILL.md:115-255` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:640-692` Show a screenshot to the human · `.runs/task-cycles/krajobrazy-map/spec.md:234-238` What tests hold and what is looked at · `.runs/task-cycles/krajobrazy-map/task.md:52-62` Acceptance criteria · `.runs/task-cycles/krajobrazy-map/task.md:30-32` To do · `.runs/task-cycles/krajobrazy-map/task.md:34-40` To do · `.runs/task-cycles/krajobrazy-map/task.md:77-107` Questions to settle, question 1, the maps in the game · `foundations/decisions.md:1850-1864` D-418 · `foundations/decisions.md:1291-1305` D-554 · `foundations/decisions.md:14355-14367` D-555 · Foundation entries, rows 1, 7, 9 and 17
- **Model:** strongest — the last visual judgment of 29 maps
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-look.test.mjs` · `npm test -- tests/view/scene-frost-contrast.test.mjs` · `npm test -- tests/scene-stills.test.mjs` · `npm test -- tests/invariants/test_design_token_sources.py` · `git diff --stat`: the setting of the far scale unchanged · the walk above, each case named in the report with what was seen
- **Depends on:** Slices 22b, 23, 24, 25a and 25b · Foundation entries, rows 1, 7, 9 and 17

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-620, what gives the scene its light and its weather — D-620
- Foundation entries, row 7 — D-317 — D-317
- Foundation entries, row 9 — D-322 — D-322
- Foundation entries, row 17 — D-551 — D-551

## Rows of the plan's Foundation entries it names

| # | Entry | Kind | From | What depends on it |
|---|---|---|---|---|
| 1 | D-620, what gives the scene its light and its weather | decision, new | projected entry of the task, whole; spec | Slices 11, 12a, 12b, 13, 14, 22a, 22b, 26 |
| 7 | D-317 | decision, changed: weather, and „such as the light” | projected entry of the task, in part; spec | Slices 12a, 12b, 26 |
| 9 | D-322 | decision, changed: out of the landscape, above the light, the gold of the light | projected entry of the task, in part; spec | Slices 6, 14, 22a, 23, 26 |
| 17 | D-551 | decision, changed: the still of the map's kind | projected entry of the task; spec | Slices 1, 7, 8, 22a, 26 |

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

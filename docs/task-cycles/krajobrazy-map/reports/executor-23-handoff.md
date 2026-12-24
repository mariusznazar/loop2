# Handoff — executor of slice 23, task krajobrazy-map

## Delegation and stage

The person who requested this cycle has delegated intermediate choices to the cycle. Your method is `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice" — read it whole. Make this slice only. Questions go to the orchestrator (return your status), never to the human.

- Worktree (your root): the task's worktree (branch task/krajobrazy-map). Slice's base: 382fcf4e76869641777df2b4476a09ecf8da2aef
- Frozen task: `.runs/task-cycles/krajobrazy-map/task.md`; spec: `.runs/task-cycles/krajobrazy-map/spec.md`; plan: `.runs/task-cycles/krajobrazy-map/plan.md` — read the passages the slice's *Read* names.
- Your report: `.runs/task-cycles/krajobrazy-map/reports/executor-23-report.md` (input of the cycle's scripts; write it even if a note says subagents return findings as text)
- Your directory for working copies: `.runs/executor-23/`
- Other files of the record directory are not yours to read.
- Commit on the branch, by path (`git add <file>`, never `git add -A`), messages in English in the style of the repository. Do not push.
- `node_modules` is installed in the worktree.
- Line ranges of the foundation below are current; line ranges of code and tests may have moved since the plan — find them by the description beside them.
- Where your *Change* alters what a user sees and you walk through it, the walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.

## Your slice (copied from the plan)

### Slice 23 — the ground is measured on every map, and what is lost is mended

- **Goal:** On the running scene with the clock held the maker measures, on every map, the ground at streak 0, at the full streak and completed, and states that the full streak shows on each and that no sunset or afternoon comes near gold. For every map that can have frost — all but those of Martwa strefa, at 37 °C — it measures ground, sky, trunks and walls under the frost's edge, with shadow, fog and the full campfire, in those three states and after a death of cold, and `tests/view/scene-frost-contrast.test.mjs` takes for each map the ground at which the better of the two contrasts is lowest, with the outline or the fill at 3:1 or more; a comment says that a change of light or ground needs a new measurement. A craftsman can light a fire in Martwa strefa too (D-560), so the light of a campfire is looked at on its ash-grey ground. The dust of a missed gathering and of a scuffle is looked at on every kind; where it is lost, `assets/sprites/dust.png` is recoloured once for all maps, pixels alone. Specks, night and warmth that do not stand out are mended in the tokens. The report gives the numbers and, for each effect, whether anything covers it; no threshold decides but that of the frost. One browser at a time across the sessions of this computer, only with at least 6 GB of physical memory free, on the graphics card, whose name read from the game's own canvas stands in the report, with the clock held by the browser tool; it is closed right after. Without a graphics card the slice returns with the look unchecked. Slice 19 saw the dust of a missed gathering nearly lost on Pustkowie and the den (brown on the olive brown of the berry bush, hardest at night in „Pustkowie — legowisko II”): this slice looks at it.
- **Change:** `src/browser/tokens.css` · `tests/view/scene-frost-contrast.test.mjs` · `assets/sprites/dust.png`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `src/browser/tokens.css:206-231` the frost and the common light · `src/browser/tokens.css:345-348` the cold layer and the specks · `.claude/skills/loop2-scene-art/SKILL.md:1-180` The order of steps, The three checks · `.claude/skills/loop2-scene-art/SKILL.md:385-419` Flashes, Who judges · `.claude/skills/loop2-play/SKILL.md:30-114` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:480-639` Check the look of the scene · `.claude/skills/loop2-play/SKILL.md:115-255` Check the phone layout · `src/browser/view/scene-look.ts` · `.runs/task-cycles/krajobrazy-map/spec.md:149-149` 7. Warmth and gold, the measurement · `.runs/task-cycles/krajobrazy-map/spec.md:167-172` 9. Frost, specks and dust · `.runs/task-cycles/krajobrazy-map/task.md:34-37` To do · `.runs/task-cycles/krajobrazy-map/task.md:39-39` To do · `.runs/task-cycles/krajobrazy-map/task.md:77-107` Questions to settle, question 1, the maps in the game · `.runs/task-cycles/krajobrazy-map/task.md:248-252` Context, the contrast of the frost · `foundations/decisions.md:14232-14265` D-372 · `foundations/decisions.md:14266-14286` D-415 · `foundations/invariants.md:497-506` design-token-contrast · `foundations/invariants.md:1237-1246` sprite-file-content · Foundation entries, rows 9, 11 and 15
- **Model:** strongest — judging colours on 29 maps and correcting them is a visual judgment
- **Risk:** trust boundary — `assets/sprites/**`
- **Checks:** `npm test -- tests/view/scene-frost-contrast.test.mjs` · `npm test -- tests/view/scene-look.test.mjs` · `npm test -- tests/view/icons.test.mjs` · `npm test -- tests/view/scene-picture.test.mjs` · `npm test -- tests/scene-stills.test.mjs` · `npm test -- tests/invariants/test_design_token_sources.py` · the measurements above, a table of maps in the report
- **Depends on:** Slices 15, 20 and 21 · Foundation entries, rows 9, 11 and 15

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 9 — D-322 — D-322
- Foundation entries, row 11 — D-372 — D-372
- Foundation entries, row 15 — D-415 — D-415

## Rows of the plan's Foundation entries it names

| # | Entry | Kind | From | What depends on it |
|---|---|---|---|---|
| 9 | D-322 | decision, changed: out of the landscape, above the light, the gold of the light | projected entry of the task, in part; spec | Slices 6, 14, 22a, 23, 26 |
| 11 | D-372 | decision, changed: from two pixels, over the light | the task's *Decisions in play*; spec | Slices 15, 22a, 23 |
| 15 | D-415 | decision, changed: weather and the eleven landscapes | projected entry of the task, in part; spec | Slices 10, 16, 17, 18, 19, 20, 22b, 23, 24 |

## Also read

`guidelines/styleguide-browser-view.md:1847-1910`, the section on the screen of a map run.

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

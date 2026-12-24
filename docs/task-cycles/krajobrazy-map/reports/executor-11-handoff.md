# Handoff — executor of slice 11, task krajobrazy-map

## Delegation and stage

The person who requested this cycle has delegated intermediate choices to the cycle. Your method is `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice" — read it whole. Make this slice only. Questions go to the orchestrator (return your status), never to the human.

- Worktree (your root): the task's worktree (branch task/krajobrazy-map). Slice's base: e884a555be226681361328aa0090a0cb54e2b60e
- Frozen task: `.runs/task-cycles/krajobrazy-map/task.md`; spec: `.runs/task-cycles/krajobrazy-map/spec.md`; plan: `.runs/task-cycles/krajobrazy-map/plan.md` — read the passages the slice's *Read* names.
- Your report: `.runs/task-cycles/krajobrazy-map/reports/executor-11-report.md` (input of the cycle's scripts; write it even if a note says subagents return findings as text)
- Your directory for working copies: `.runs/executor-11/`
- Other files of the record directory are not yours to read.
- Commit on the branch, by path (`git add <file>`, never `git add -A`), messages in English in the style of the repository. Do not push.
- `node_modules` is installed in the worktree.
- Line ranges of the foundation below are current; line ranges of code and tests may have moved since the plan — find them by the description beside them.
- Where your *Change* alters what a user sees and you walk through it, the walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.

## Your slice (copied from the plan)

### Slice 11 — the light of the map's hour and weather

- **Goal:** `tokens.css` holds one group of tokens for each of the seven times of day — colour of the sky and fog, colour and strength of the light from above and from the side, strength of shadows — and one for each of the eight weathers — dimming and spreading of the side light, how far the sky is drawn toward a colour of its own, fog by distance, haze on far strips, weakening of shadows — each with its source as today. `scene-look.ts` reads them and one pure function joins a time and a weather; clear weather changes nothing; noon with clear weather starts from today's values. The unit `map-landscape.ts` of Slice 6 answers the joined light beside the landscape, the host opens the stage with it, and far strips take the share of sky colour that the haze gives, so they stay visible in every weather, faintly in mist and blizzard. Night is a moonlight of another hue than the cold layer `--scene-chill` and is a light, not a dark layer, so the campfire keeps its strength. Overcast looks different from clear at the same hour. No hour or weather greys the scene as the pause does or lays blue over it as a death of cold does. The strength of the fire, the glow, the blur and the shape of shadows stay common. The sky's tokens the still script reads stay those of noon. The tokens of what moves in a weather, its colours and opacities, get their names and first values here and are read here too; Slice 12 draws what moves and sets their final values. The joined light has the shape of the look the stage takes today, with the haze and the moving parts added, so the call that opens the stage stays as it is and the drawings page keeps the common light, that of clear noon, until Slice 25. Tests hold the join for each pair the maps use and that a missing token fails with its name. The quotations of D-553 take its new sentence. The maker walks through every map in the running game and looks above all at the three maps of night: the character standing and moving is readable at a page area 360 px wide. One browser at a time across the sessions of this computer, only with at least 6 GB of physical memory free, on the graphics card, whose name read from the game's own canvas stands in the report, with the clock held by the browser tool; it is closed right after. Without a graphics card the slice returns with the look unchecked.
- **Change:** `src/browser/tokens.css` · `src/browser/view/scene-look.ts` · `src/browser/view/map-landscape.ts` · `src/browser/view/stage-landscape.ts` · `src/browser/view/stage-light.ts` · `src/browser/view/scene-host.ts` · `tests/view/scene-look.test.mjs` · `tests/view/map-landscape.test.mjs` · `tests/view/scene-stage-landscape.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `src/browser/tokens.css:206-237` the tokens of the scene · `src/browser/tokens.css:320-341` the glow of Otulina · `guidelines/styleguide-browser-view.md:105-185` No value in place of a design token · `guidelines/styleguide-browser-view.md:712-796` Every value with its source · `.claude/skills/loop2-play/SKILL.md:23-103` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:466-625` Check the look of the scene · `.runs/task-cycles/krajobrazy-map/spec.md:123-138` 6. Light: a time gives it, a weather changes it · `.runs/task-cycles/krajobrazy-map/task.md:32-33` To do · `.runs/task-cycles/krajobrazy-map/task.md:36-37` To do · `.runs/task-cycles/krajobrazy-map/task.md:77-107` Questions to settle, question 1, the maps in the game · `foundations/decisions.md:5440-5454` D-43 · `foundations/decisions.md:14108-14122` D-553 · `foundations/decisions.md:13512-13542` D-315 · `foundations/invariants.md:477-486` browser-view-token-values · `foundations/invariants.md:507-516` design-token-sources · Foundation entries, rows 1, 5 and 14
- **Model:** strongest — fifteen groups of light and a night that reads on a phone need design
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-look.test.mjs` · `npm test -- tests/view/map-landscape.test.mjs` · `npm test -- tests/view/scene-stage-landscape.test.mjs` · `npm test -- tests/view/scene-host.test.mjs` · `npm test -- tests/scene-stills.test.mjs`, the join written first and failing · `npm test -- tests/invariants/test_design_token_sources.py` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: no line about `tests/view/scene-look.test.mjs` · the walk above
- **Depends on:** Slices 7 and 10 · Foundation entries, rows 1, 5 and 14

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Dane mapy mówią słowem, jaka jest pora dnia i pogoda, a kolory i siłę światła trzyma plik tokenów. — D-553

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-620, what gives the scene its light and its weather — D-620
- Foundation entries, row 5 — D-315 — D-315
- Foundation entries, row 14 — D-553 — D-553

## Rows of the plan's Foundation entries it names

| # | Entry | Kind | From | What depends on it |
|---|---|---|---|---|
| 1 | D-620, what gives the scene its light and its weather | decision, new | projected entry of the task, whole; spec | Slices 11, 12, 13, 14, 22, 26 |
| 5 | D-315 | decision, changed: relation to D-620, *Verification* and *Rationale* | projected entry of the task; spec | Slices 5, 11, 22 |
| 14 | D-553 | decision, changed: weather, and the words of the data | Settlements to record, row 2; the task's *Decisions in play*; spec | Slices 11, 14, 22 |

## From the slices before

- The test of packs (`tests/view/icons.test.mjs`, slice 4) reads the own drawings of the game from a sentence of `README.md` that starts exactly `The own drawings of the game are `, after the packs in point 2.
- A right wall ends at line 135 of the frame or farther (creatures run in and stand there); only a left wall within columns 0 to 15 may come nearer (`tests/view/layout-rules.mjs`).
- `drawTree` in `scripts/forest-scene.mjs` computes a tree's box as `thingBox` now does; slice 9 replaces that script.
- Coming with the merge of `task/strona-przegladu-rysunkow` (after slice 11): its commit 305ce37a lists the fields `trees` and `snow` in the type `StageLandscape` in `src/browser/view/stage.ts`, so every new field of a landscape is added there too, and it repairs `tests/invariants/test_browser_view_token_values.py`: a landscape's name that is also a colour name, such as `snow`, cannot stand as a literal. Commit ed85ae6e moves `loadPicture` to `view/scene-pictures.ts`, used by `app.ts`.
- From slice 5: a wall at the right side throws its shadow across the whole ground, since the sun stands to the right; look at it with real walls. The host still names the layout `forest1` until slice 6 finds a map's own.
- `tests/invariants/test_browser_view_token_values.py` fails on the base at `src/browser/drawings/drawings-list.ts:340`; the merge of the drawings branch repairs it (305ce37a). It is no failure of a slice.
- From slice 8: a kind of place in a file of its own must be declared `as const satisfies SceneKind`, or `src/browser/main.ts` stops compiling.
- The function-size limit is checked by `npm test -- tests/quality/test_function_and_file_size.py`; `node tests/quality/eslint-size-rules.mjs` alone exits 0 even with a violation. Run that test before you return.
- Coming with the same merge: 0d6adad8 (`treePictures` in `sim/data/scene-landscape.ts` takes any tree keys), 9cca6c84 (`scripts/drawing-variants.mjs` refuses a landscape tree with a frame count other than 1), b9a746a3 (the PNG check refuses a palette longer than the bit depth allows).
- From slice 10 (the ravine): a far strip gets no fog, so it must be painted paler than the walls in front of it, and no test catches this. On the brown walls of the ravine the frost's outline alone often misses 3:1; outline or fill reaches it (at worst 3.16:1 on the still picture's colours): a slice that measures the frost covers these walls. The ravine's data stand in `src/browser/sim/data/landscape-ravine.ts`, a form to follow.


## Rules of this session

- Never run the product's full gate (`npm test`) on this computer: CI on the request is the gate. Focused Node tests may run in the background, one run at a time.
- A browser: one at a time across the machine's sessions, only with at least 6 GB of physical memory free, closed right after use.
- Long runs go through run_in_background.
- The try-out at `the try-out outside the repository` may be read, never written.
- Memory is low on this computer: run Node tests with `--test-concurrency=3` and Stryker with `--concurrency 3` (the same tests, fewer side by side; `npm test -- <file>` runs one file and is fine); before a full test set, mutation tests or a browser check free physical memory and, below 6 GB, wait in the background and check every minute; a background command killed for lack of memory is no test failure: run it again later.

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.

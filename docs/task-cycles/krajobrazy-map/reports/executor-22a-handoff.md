# Handoff — executor of slice 22a, task krajobrazy-map

## Delegation and stage

The person who requested this cycle has delegated intermediate choices to the cycle. Your method is `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice" — read it whole. Make this slice only. Questions go to the orchestrator (return your status), never to the human.

- Worktree (your root): the task's worktree (branch task/krajobrazy-map). Slice's base: 33e67c5edf6e3649d72df4ffd5dc02a1c2db6422
- Frozen task: `.runs/task-cycles/krajobrazy-map/task.md`; spec: `.runs/task-cycles/krajobrazy-map/spec.md`; plan: `.runs/task-cycles/krajobrazy-map/plan.md` — read the passages the slice's *Read* names.
- Your report: `.runs/task-cycles/krajobrazy-map/reports/executor-22a-report.md` (input of the cycle's scripts; write it even if a note says subagents return findings as text)
- Your directory for working copies: `.runs/executor-22a/`
- Other files of the record directory are not yours to read.
- Commit on the branch, by path (`git add <file>`, never `git add -A`), messages in English in the style of the repository. Do not push.
- `node_modules` is installed in the worktree.
- Line ranges of the foundation below are current; line ranges of code and tests may have moved since the plan — find them by the description beside them.
- Where your *Change* alters what a user sees and you walk through it, the walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.

## Your slice (copied from the plan)

### Slice 22a — the styleguide speaks of landscapes, light and weather

- **Goal:** The styleguide holds, in its section of the map-run screen: the table of the twelve kinds, with what each shows and its ground, from the task's table; that on every map with night the character and its movement are readable on a phone, checked by an agent on a screenshot at phone width, a map added later included; that snow falls only on a map of at most 7 °C, a map added later included; the room for seven places of resource props with its exception; the new order of the layers; warmth and gold in place of the tint; the glow of Otulina in the light and the warmth of the scene; the frost from two pixels; the still picture of the map's kind; and a Good and a Bad example that do not name the tint. The two other places that name the tint, among the times of motion and among the sources, follow. The text is in Polish, as the file is. It also rewords the comments that still speak of one still picture of the forest: `src/browser/run-screen.css` (near line 1208) and `src/browser/view/scene-view.tsx` (near lines 5 and 38). The words main brought to these passages stay when the tint goes from them: the figure of several pictures (D-711) in the order of the layers, and `scene-movement.ts` and `movements.ts` among the times of motion. Slice 22b does the same for the skills and the README. Slice 25a removed `SCENE_TINT`, and `guidelines/styleguide-browser-view.md` near lines 855-857 still names `SCENE_TINT.requiredShare`: this slice mends that passage.
- **Change:** `guidelines/styleguide-browser-view.md` · `src/browser/run-screen.css` · `src/browser/view/scene-view.tsx`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `src/browser/view/scene-look.ts` · `src/browser/view/stage.ts` · `src/browser/run-screen.css:1195-1235` the still picture in the place of the scene · `src/browser/sim/data/scene-landscape.ts` · `.runs/task-cycles/krajobrazy-map/spec.md:89-109` 4. What every layout must keep clear, and its check · `.runs/task-cycles/krajobrazy-map/spec.md:269-279` Texts that go with the entries · `.runs/task-cycles/krajobrazy-map/task.md:49-49` To do · `.runs/task-cycles/krajobrazy-map/task.md:122-142` Questions to settle, question 2, the table of the twelve kinds · `.runs/task-cycles/krajobrazy-map/task.md:439-447` Settlements to record · `foundations/decisions.md:14040-14079` D-320 · `foundations/decisions.md:14232-14265` D-372 · `foundations/decisions.md:14302-14320` D-551 · Foundation entries, rows 1, 3, 4, 5, 9, 11, 14, 17, 20, 21 and 22
- **Model:** same — one account of the whole change of the look, in Polish prose, across many earlier slices
- **Risk:** none
- **Checks:** `git grep -nE "scene-tint|SCENE_TINT" -- guidelines`: nothing · `npm test -- tests/view/scene-view.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 15, 20 and 21 · Foundation entries, rows 1, 3, 4, 5, 9, 11, 14, 17, 20, 21 and 22

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Dane mapy mówią słowem, jaka jest pora dnia i pogoda, a kolory i siłę światła trzyma plik tokenów. — D-620
- Settlements to record, row 3 — Każdy z dwunastu rodzajów miejsc pokazuje to i stoi na takim podłożu, jak mówi przyjęta tabela. — D-314
- Settlements to record, row 4 — Na każdej mapie z nocą, także dodanej później, postać i jej ruch są czytelne na telefonie; agent sprawdza to na zrzucie w szerokości telefonu. — no entry
- Settlements to record, row 5 — Śnieg pada tylko na mapie, na której jest najwyżej 7 °C, także na mapie dodanej później. — no entry

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-620, what gives the scene its light and its weather — D-620
- Foundation entries, row 3 — D-622, how a landscape stands in the data and what a layout keeps clear — D-622
- Foundation entries, row 4 — D-314 — D-314
- Foundation entries, row 5 — D-315 — D-315
- Foundation entries, row 9 — D-322 — D-322
- Foundation entries, row 11 — D-372 — D-372
- Foundation entries, row 14 — D-553 — D-553
- Foundation entries, row 17 — D-551 — D-551
- Foundation entries, row 20 — Styleguide: what each of the twelve kinds shows and on what ground — no entry
- Foundation entries, row 21 — Styleguide: night readable on a phone, checked on a screenshot — no entry
- Foundation entries, row 22 — Styleguide: falling snow only at 7 °C or less — no entry

## Rows of the plan's Foundation entries it names

| # | Entry | Kind | From | What depends on it |
|---|---|---|---|---|
| 1 | D-620, what gives the scene its light and its weather | decision, new | projected entry of the task, whole; spec | Slices 11, 12a, 12b, 13, 14, 22a, 22b, 26 |
| 3 | D-622, how a landscape stands in the data and what a layout keeps clear | decision, new | spec | Slices 3, 4, 10, 16, 17, 18, 19, 20, 22a, 22b |
| 4 | D-314 | decision, changed | projected entry of the task, whole | Slices 3, 10, 16, 17, 18, 19, 20, 22a |
| 5 | D-315 | decision, changed: relation to D-620, *Verification* and *Rationale* | projected entry of the task; spec | Slices 5, 11, 22a |
| 9 | D-322 | decision, changed: out of the landscape, above the light, the gold of the light | projected entry of the task, in part; spec | Slices 6, 14, 22a, 23, 26 |
| 11 | D-372 | decision, changed: from two pixels, over the light | the task's *Decisions in play*; spec | Slices 15, 22a, 23 |
| 14 | D-553 | decision, changed: weather, and the words of the data | Settlements to record, row 2; the task's *Decisions in play*; spec | Slices 11, 14, 22a |
| 17 | D-551 | decision, changed: the still of the map's kind | projected entry of the task; spec | Slices 1, 7, 8, 22a, 26 |
| 20 | Styleguide: what each of the twelve kinds shows and on what ground | guideline | Settlements to record, row 3 | written in Slice 22a |
| 21 | Styleguide: night readable on a phone, checked on a screenshot | guideline | Settlements to record, row 4 | written in Slice 22a |
| 22 | Styleguide: falling snow only at 7 °C or less | guideline | Settlements to record, row 5 | written in Slice 22a |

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

# Handoff — executor of slice 7, task krajobrazy-map

## Delegation and stage

The person who requested this cycle has delegated intermediate choices to the cycle. Your method is `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice" — read it whole. Make this slice only. Questions go to the orchestrator (return your status), never to the human.

- Worktree (your root): the task's worktree (branch task/krajobrazy-map). Slice's base: cf88ad1fa0cb7273895e4d117be624fc63f33996
- Frozen task: `.runs/task-cycles/krajobrazy-map/task.md`; spec: `.runs/task-cycles/krajobrazy-map/spec.md`; plan: `.runs/task-cycles/krajobrazy-map/plan.md` — read the passages the slice's *Read* names.
- Your report: `.runs/task-cycles/krajobrazy-map/reports/executor-7-report.md` (input of the cycle's scripts; write it even if a note says subagents return findings as text)
- Your directory for working copies: `.runs/executor-7/`
- Other files of the record directory are not yours to read.
- Commit on the branch, by path (`git add <file>`, never `git add -A`), messages in English in the style of the repository. Do not push.
- `node_modules` is installed in the worktree.
- Line ranges of the foundation below are current; line ranges of code and tests may have moved since the plan — find them by the description beside them.
- Where your *Change* alters what a user sees and you walk through it, the walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.

## Your slice (copied from the plan)

### Slice 7 — the pictures and the scene are those of the map of the run

- **Goal:** The loader keeps a common set — characters, creatures, campfire, props, dust — and one set for each kind of place. Entering a map asks for the common set and that of its kind only; each is fetched once and kept. The retry after 3 s, the sentence after the second failure and the new try at the next entry hold for what the map needs, so a broken picture of one kind does not take the scene from another. A set that arrives after the player left for another map is kept and opens nothing. The host finds the landscape of the run's map by the unit `map-landscape.ts` of Slice 6, which answers the forest for a kind not drawn yet, and opens the stage with it; the next map run on another map releases the stage and opens a new one on the same context; „Restart” and a load of the same map keep the stage. With all pictures there, the scene stands in the first frame and the still picture is not shown. The loader still exports the list of every picture the scene may load, which the list of drawings and its test read. Tests use made-up kinds. The running game has one drawn kind, so the walk of fetching one kind and of changing the landscape between runs is left to Slice 10, with the acceptance criterion „Wejście na mapę pobiera rysunki jej krajobrazu, a nie wszystkich dwunastu.”
- **Change:** `src/browser/view/scene-pictures.ts` · `src/browser/view/scene-host.ts` · `tests/view/scene-pictures.test.mjs` · `tests/view/scene-host.test.mjs` · `tests/view/scene-host-page.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `src/browser/view/stage.ts` · `src/browser/sim/data/scene-landscape.ts` · `.runs/task-cycles/krajobrazy-map/spec.md:174-181` 10. The scene opens for the map of the run · `.runs/task-cycles/krajobrazy-map/task.md:30-30` To do · `.runs/task-cycles/krajobrazy-map/task.md:59-59` Acceptance criteria · `foundations/decisions.md:456-472` D-550 · `foundations/decisions.md:14072-14090` D-551 · `foundations/decisions.md:14091-14107` D-552 · `foundations/decisions.md:14123-14135` D-555 · `foundations/invariants.md:236-246` content-identifiers · Foundation entries, rows 16, 17 and 18
- **Model:** same — the loader, the host and the stage's life change together
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-pictures.test.mjs` · `npm test -- tests/view/scene-host.test.mjs` · `npm test -- tests/view/scene-host-page.test.mjs` · `npm test -- tests/view/scene-host-failures.test.mjs` · `npm test -- tests/view/drawings-list.test.mjs`, the case of one kind asked for written first and failing
- **Depends on:** Slices 5 and 6 · Foundation entries, rows 16, 17 and 18

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 16 — D-550 — D-550
- Foundation entries, row 17 — D-551 — D-551
- Foundation entries, row 18 — D-552 — D-552

## Rows of the plan's Foundation entries it names

| # | Entry | Kind | From | What depends on it |
|---|---|---|---|---|
| 16 | D-550 | decision, changed in *Verification*: a common set and one for each kind | the task's *Decisions in play*; spec | Slice 7 |
| 17 | D-551 | decision, changed: the still of the map's kind | projected entry of the task; spec | Slices 1, 7, 8, 22, 26 |
| 18 | D-552 | decision, changed: twelve stills, and the exception for maps that are not the first of their kind | the task's *Decisions in play*; spec | Slices 7, 8 |

## Also read

`guidelines/styleguide-browser-view.md:1715-1758`, the section on the screen of a map run.

## From the slices before

- The test of packs (`tests/view/icons.test.mjs`, slice 4) reads the own drawings of the game from a sentence of `README.md` that starts exactly `The own drawings of the game are `, after the packs in point 2.
- A right wall ends at line 135 of the frame or farther (creatures run in and stand there); only a left wall within columns 0 to 15 may come nearer (`tests/view/layout-rules.mjs`).
- `drawTree` in `scripts/forest-scene.mjs` computes a tree's box as `thingBox` now does; slice 9 replaces that script.
- Coming with the merge of `task/strona-przegladu-rysunkow` (after slice 11): its commit 305ce37a lists the fields `trees` and `snow` in the type `StageLandscape` in `src/browser/view/stage.ts`, so every new field of a landscape is added there too, and it repairs `tests/invariants/test_browser_view_token_values.py`: a landscape's name that is also a colour name, such as `snow`, cannot stand as a literal. Commit ed85ae6e moves `loadPicture` to `view/scene-pictures.ts`, used by `app.ts`.
- From slice 5: a wall at the right side throws its shadow across the whole ground, since the sun stands to the right; look at it with real walls. The host still names the layout `forest1` until slice 6 finds a map's own.
- `tests/invariants/test_browser_view_token_values.py` fails on the base at `src/browser/drawings/drawings-list.ts:340`; the merge of the drawings branch repairs it (305ce37a). It is no failure of a slice.


## Rules of this session

- Never run the product's full gate (`npm test`) on this computer: CI on the request is the gate. Focused Node tests may run in the background, one run at a time.
- A browser: one at a time across the machine's sessions, only with at least 6 GB of physical memory free, closed right after use.
- Long runs go through run_in_background.
- The try-out at `the try-out outside the repository` may be read, never written.
- Memory is low on this computer: run Node tests with `--test-concurrency=3` and Stryker with `--concurrency 3` (the same tests, fewer side by side; `npm test -- <file>` runs one file and is fine); before a full test set, mutation tests or a browser check free physical memory and, below 6 GB, wait in the background and check every minute; a background command killed for lack of memory is no test failure: run it again later.

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.

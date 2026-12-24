# Handoff — executor of slice 8, task krajobrazy-map

## Delegation and stage

The person who requested this cycle has delegated intermediate choices to the cycle. Your method is `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice" — read it whole. Make this slice only. Questions go to the orchestrator (return your status), never to the human.

- Worktree (your root): the task's worktree (branch task/krajobrazy-map). Slice's base: 2cecebc3e3ebc2264ae6ab841d147f50849562f0
- Frozen task: `.runs/task-cycles/krajobrazy-map/task.md`; spec: `.runs/task-cycles/krajobrazy-map/spec.md`; plan: `.runs/task-cycles/krajobrazy-map/plan.md` — read the passages the slice's *Read* names.
- Your report: `.runs/task-cycles/krajobrazy-map/reports/executor-8-report.md` (input of the cycle's scripts; write it even if a note says subagents return findings as text)
- Your directory for working copies: `.runs/executor-8/`
- Other files of the record directory are not yours to read.
- Commit on the branch, by path (`git add <file>`, never `git add -A`), messages in English in the style of the repository. Do not push.
- `node_modules` is installed in the worktree.
- Line ranges of the foundation below are current; line ranges of code and tests may have moved since the plan — find them by the description beside them.
- Where your *Change* alters what a user sees and you walk through it, the walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.

## Your slice (copied from the plan)

### Slice 8 — the still picture is that of the kind of the run's map

- **Goal:** `main.ts` imports the still picture of each kind in the data and hands them to the start of the game by file name; the type of the names comes from the data, so a kind without its import does not compile. The unit that draws the entry of the map-run screen picks, by the landscape the unit `map-landscape.ts` answers for the run's map, the one the screen shows; that unit answers the forest for a kind not drawn yet. The components below it keep taking one address, so they and their tests stay. View code names no key of a kind. Until Slice 10 only the forest's picture is there and the game looks the same; from then on each slice that draws a kind adds its import. The quotations of D-551 and D-552 in the two test files take the new sentences. The walk of another kind's still is left to Slice 10, with item 15 of the task's *To do*.
- **Change:** `src/browser/main.ts` · `src/browser/view/app.ts` · `src/browser/view/game-view.ts` · `src/browser/view/run-entry.ts` · `src/browser/view/run-screen.tsx` · `tests/view/scene-view.test.mjs` · `tests/view/end-window-game.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `tests/view/end-window-game.test.mjs:375-395` a screen given a host · `tests/view/end-window-game.test.mjs:640-700` the still picture at the end of a run · `src/browser/sim/data/scene-landscape.ts` · `.runs/task-cycles/krajobrazy-map/spec.md:188-188` 11. Twelve still pictures, the import · `.runs/task-cycles/krajobrazy-map/task.md:40-40` To do · `foundations/decisions.md:14072-14090` D-551 · `foundations/decisions.md:14091-14107` D-552 · `foundations/invariants.md:65-74` application-build-output · Foundation entries, rows 17 and 18
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-view.test.mjs` · `npm test -- tests/view/end-window-game.test.mjs` · `npm test -- tests/view/run-screen.test.mjs` · `npm test -- tests/view/scene-host-page.test.mjs` · `npm test -- tests/view/now-frame.test.mjs` · `npm run build`: a kind of the data left out of the imports fails, tried once and undone · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: no line about these files
- **Depends on:** Slice 6 · Foundation entries, rows 17 and 18

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 17 — D-551 — D-551
- Foundation entries, row 18 — D-552 — D-552

## Rows of the plan's Foundation entries it names

| # | Entry | Kind | From | What depends on it |
|---|---|---|---|---|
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

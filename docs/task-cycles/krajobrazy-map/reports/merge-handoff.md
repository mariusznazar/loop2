# Handoff — merge of main into the task branch, task krajobrazy-map

## Delegation and stage

The person who requested this cycle has delegated intermediate choices to the cycle. Your method is `.the-way/task-cycle/change/SKILL.md` for commits, checks and report (no row of its table of variants applies; this handoff names your stage). Questions go to the orchestrator.

- Worktree (your root): the task's worktree (branch task/krajobrazy-map, head 02416cc9eb6962870858d16f3061107c24e5c388). A merge of `origin/main` (6bf92893ed2fd330bbf5b7e18e22b72335da4dbe) is under way in the worktree with conflicts: `git status`. Resolve it so that both sides hold together and commit it as a merge commit. Do not abort it and do not rebase. Do not push.
- Task, spec and plan: `.runs/task-cycles/krajobrazy-map/task.md`, `spec.md`, `plan.md` — read the parts the conflicts and main's changes touch.
- Your report: `.runs/task-cycles/krajobrazy-map/reports/merge-report.md` (input of the cycle's scripts; write it even if a note says subagents return findings as text)
- Your directory for working copies: `.runs/merge/`
- Other files of the record directory are not yours to read.
- Main brings the drawings page (PR 243), a new mage and wolf (PR 241), browser tests (PR 242 and others) and more. `tests/forest-scene.test.mjs` is deleted here (slice 9 replaced it with `tests/scene-stills.test.mjs`) and changed on main: carry main's change over to the new test.
- The drawings page must show the landscapes of the data as they now stand (kinds and layouts); its landscape rows and its variant mechanism must work with them.
- Decisions D-620 to D-622 do not collide with main's numbers; renumber nothing.

## Checks after the merge

Run `npm ci` if `package-lock.json` changed, then, in the background, one run at a time, with at most three test processes: `npm run build`, `node --test --test-concurrency=3` over `tests/view`, `tests/sim` and `tests/*.test.mjs`, `npm run typecheck`, `npx eslint src tests scripts`, `npx prettier --check src tests scripts`, `npm test -- tests/quality/test_function_and_file_size.py`, the Python tests of `tests/invariants/` that read the files the merge touched (the token values test among them), and `python -B .the-way/elements/common/foundation_check.py` without `--skip-test-citations`. Name each failure and whether it also fails on origin/main. Fix what the merge or this branch broke; quotations of sentences that later slices of the plan mend (D-316 and the others the plan names) stay. Do not run `npm test` whole. Browser tests under the product's own browser runner need not run; say so.

Then run the size script on the plan again (`python -B .the-way/task-cycle/slice_size.py`, its head gives the call) and put into your report every slice from 12 on that is now too large, without changing the plan.

## Notes from the slices and the other sessions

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
- Main now holds a new mage and a new wolf (PR 241). The wolf is light: under night light check at phone width that it shows on snow; if it does not, change the light, not the drawing.

## Rules of this session

- Never run the product's full gate (`npm test`) on this computer: CI on the request is the gate. Focused Node tests may run in the background, one run at a time.
- A browser: one at a time across the machine's sessions, only with at least 6 GB of physical memory free, closed right after use.
- Long runs go through run_in_background.
- The try-out at `the try-out outside the repository` may be read, never written.
- Memory is low on this computer: run Node tests with `--test-concurrency=3` and Stryker with `--concurrency 3` (the same tests, fewer side by side; `npm test -- <file>` runs one file and is fine); before a full test set, mutation tests or a browser check free physical memory and, below 6 GB, wait in the background and check every minute; a background command killed for lack of memory is no test failure: run it again later.

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.

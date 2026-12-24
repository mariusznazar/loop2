# Report — sixth merge of main, task krajobrazy-map

**Status:** done. No failing check; the two test files the handoff expects red until slice 25 pass too.

## Commit

`b1b765a2` — merge of `origin/main` at 5e6e31a2 (PR 257), parents f1529d99 and 5e6e31a2. 53 files against the branch, +1467 −73. Not pushed, no rebase. Nothing needed a mend after it.

Main has no D-620, D-621 or D-622 (its entries nearby are D-710, D-711 and D-720), so the branch's three stand.

## Files both sides changed, and how they are joined

By hand, the five conflicts (`merge-6-resolve.py` beside this report made them):

| File | Joined so |
|---|---|
| `README.md`, item 2 | the branch's text; main's list of the things the character holds, its words unchanged, stands after the things to gather and before the ravine. Item 1 is the branch's: main did not change it. All 30 `held-*.png` are named |
| `guidelines/styleguide-browser-view.md`, "The screen of a map run" | the branch's list of decisions with main's D-720 after D-364; main's new rule on the movement and thing of each action came in by git |
| `src/browser/view/scene-timeline.ts` | only the import conflicted: main's `standingFaces` beside the branch's `warmthReturned`, in place of `tintReturned` |
| `tests/view/icons.test.mjs` | main's 30 rows of held things, written with the branch's `OWN_DRAWING` |
| `tests/view/scene-pictures.test.mjs` | `GAME_SET` is `COMMON`, the two part pictures, the made-up marsh and main's `held-*` files read from the directory; the comment above it joins both |

Joined by git, read by me in main's diff: both copies of `loop2-scene-art` (equal byte for byte), `foundations/decisions.md`, `guidelines/coding-content-data.md`, `src/browser/sim/data/scene.ts`, `src/browser/view/scene-memory.ts`, `tests/view/drawings-list`, `scene-picture`, `scene-timeline` `.test.mjs`.

`merge-6-decisions.py` compares every decision with both parents: no decision was changed on both sides, and each changed on one side equals that side (main: D-318, D-373, D-720).

## The places of the props

**The table of `merge-2-report.md`, lines 21-35, still holds**, and so does the second place of the mage from the fifth merge. Main moved no prop, fire or place of the mage; it only added the way the mage faces at the fire and at the right edge. No layout had to be mended: the layout tests pass, and the landscape is drawn under the figures, so no held thing can go behind it.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm ci` | — | not run: `package-lock.json` did not change |
| `npm run build` | 0 | |
| `node --test --test-concurrency=3` over `tests/view`, `tests/sim`, `tests/*.test.mjs`, through the queue | 0 | 6587 pass, 0 fail |
| `npm run typecheck`, `npx eslint src tests scripts`, `npx prettier --check src tests scripts` | 0 | |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | |
| `npm test -- tests/invariants/<file>`: application build drawings / kitchen sink / output; view focus outline, framework, token values; cross-part imports; token contrast, token sources; icon and sprite file content; simulation isolation, simulation type check; node and Python script rules | 0 | |
| `npm test -- tests/agent_workflow/test_loop2_scene_art_skill.py` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | |

They ran on the content of the merge commit; most ran before the commit was made. Nothing was run on origin/main, as nothing failed.

**Long check:** the Node run took 16 min 15 s by its own count. It can run in parallel by `--test-concurrency`, held at 3 here by the session's rule.

Not run: `npm test` whole (CI is the gate), `tests/browser/`, `tests/balance/`, the other Python tests, mutation tests.

## The look on the graphics card

Computer layout, 1280 px, 15 GB free, no other automated browser. Renderer: `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`; the canvas draws, no still picture left, no error in the console.

Six states on four maps, looked at 900 and 1700 ms after „Wznów": `deadZone` („Eksploruj", „Wędruj"), `forestRavine` („Zjedz", „Zasil"), `slope` („Eksploruj"), `wasteland` („Zjedz"). The landscape, its weather, the props and the character draw on all. The spyglass, the staff, the bowl and the split log stand out on cracked earth, snow and red ground; the mage faces right at the edge and faces the fire at „Zasil"; no element of a landscape covers it.

The campfires were written into the states by hand. In „Wędruj" the fire is gone at 1700 ms; I take it that the character had walked to another tile (a guess, not checked).

Not looked at: phone width, the craftsman, the other actions and maps, the drawings page, reduced motion. Repeat: `merge-6-states.mjs`, then `executor-26-run.mjs` with the scenario `merge-5-walk.js`, their directory names changed.

**Own-work check.** Most likely unmet: that main's new actions still read on the branch's darker and coloured grounds, which main never saw. The look above showed it for four of its things, at the computer's size.

## Sizes (`slice_size.py` on the plan, limit 150000 tokens; `plan-size.md` not rewritten)

**Too large from 16 on: 16 (161294), 17 (161534), 18 (158526), 19 (161152), 20 (161843).** The same five as after the fifth merge, all made. The rest fit: 21 (134956), 22a (137829), 22b (116476), 23 (134237), 24 (117959), 25a (143522), 25b (149070), 26 (140572); 22a, 23, 25b and 26 only by ranges of one file.

## The rest

- **Other places that state what changed:** searched the tracked files outside `.the-way` for `tintReturned`, `forest-scene.mjs` and phrases saying that only gathering has described movements, and the skills, README, guidelines, decisions and scene data for `tint`; and main's new data files for `snow` and `forest`. Nothing says the old thing. No code was taken over.
- **Reaches beyond the handoff:** `merge-5-report.md`, `merge-5-walk.js`, `merge-5-states.mjs`, `merge-5-decisions.py`, `executor-26-run.mjs`, `executor-23-run.sh` and `merge-3-walk.mjs`, to reuse their scripts; D-622; `tests/view/layout-rules.mjs`.
- **Unread material:** `task.md`, `plan.md` (only its headings; the size script read it) and `merge-3-report.md` not read. `guidelines/testing.md` read only to its table of levels, `styleguide-browser-view.md` only in the places joined, `src/browser/AGENTS.md` and `coding-browser-module.md` not read. Main's `movements-doings.ts` not read; `things-doings.ts` and `doing-movements.test.mjs` only in part.
- **Working copies:** `.runs/merge-6/` (scripts, logs, screenshots), removed; the local start stopped, the browser closed. `.runs/executor-7/`, `.runs/executor-21/` and `.runs/show/` are not mine and were left.
- **Searches not found or unclear:** none.
- **Questions:** none.

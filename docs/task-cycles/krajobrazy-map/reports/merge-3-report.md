# Report — third merge of main into the task branch, task krajobrazy-map

**Status:** done. No slice from 16 on is too large; the plan's line ranges have moved (table below).

## Commits

- `b15be48b` — merge of `origin/main` at 3c63816d (PR 246 and 247, movements apart from drawings), parents cc7d8fc9 and 3c63816d. 55 files against the branch, +5343 −306.
- `f9ae2102` — merge of `origin/main` at 7a970dd2 (PR 245, the craftsman's crafting), asked for by the orchestrator while the first one was being checked. 141 files, +7757 −1169.

Not pushed, no rebase. Main has no D-620, D-621 or D-622, so the branch's three stand. Main's new entries are D-560 to D-563, D-710 and D-711.

## What was joined, and the choices

First merge, 11 conflicts:

- **`scene-pictures.ts`:** the branch loads one common set and one set for each kind; main adds the part drawings and held things while a play names a described movement. `picturesOfScene` now gives the **common** set with those additions, so every map gets them whatever its kind. `SCENE_PICTURES` is that set and all kinds. Rejected: adding the parts to each kind's set, which would list the same files in every kind.
- **`scene-timeline.ts`, `scene-memory.ts`:** main's `character`, `doing` and movement data beside the branch's warmth, gold and weather time. `shownAtRest` now takes layered figures too and gives `character: null`.
- **`drawing-unit.ts`:** main's described movements are drawn through `shownAtRest`, not through a second copy of that object.
- **`drawings-list.ts`, `drawings-page.tsx`:** the branch's kinds, layouts and maps, with main's movements, figures and trial movement.
- **`README.md`, D-317, D-550:** joined word by word; both sides whole. In *Rejected* of D-317 the weather and the image of a movement both stand.
- **Tests:** in `scene-pictures.test.mjs` main's two D-711 cases compare with the common set (`COMMON`), since `SET` on this branch holds a made-up kind as well. `icons.test.mjs` has the two new part pictures as own drawings.

Second merge: no conflict, nothing changed by hand.

A script compared every entry of `decisions.md`, `invariants.md` and `part_map.md` with both parents, for each merge: an entry changed on one side equals that side. Changed on both: D-317, D-550 and the preamble of the part map, in the first merge.

## Checks, on f9ae2102

| Command | Exit | Result |
|---|---|---|
| `npm ci` | not read | `package-lock.json` changed (cross-spawn 7.0.6 to 7.1.2); it finished, and named vulnerabilities that I did not read or compare with main |
| `npm run build` | 0 | |
| `node --test --test-concurrency=3` over `tests/view`, `tests/sim`, `tests/*.test.mjs` | 1 | 6364 tests, 6361 pass, 3 fail, all expected; about 14 min |
| `npm run typecheck` | 0 | |
| `npx eslint src tests scripts` | 0 | |
| `npx prettier --check src tests scripts` | 0 | |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | |
| `npm test -- tests/invariants/<file>`: token values, cross-part imports, node script rules, sprite file content, application build drawings / output / kitchen sink, view framework, token sources, token contrast, simulation isolation, simulation type check | 0 | node script rules has its 1 expected failure |
| `npm test -- tests/agent_workflow/test_loop2_scene_art_skill.py` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 0 warnings |

The three failures are those of the second merge, in the two files expected red until slice 25a. They were not run on origin/main.

- `drawings-page.test.mjs:353` — "the map reaches every row but the backgrounds…"
- `drawings-unit.test.mjs:321` — "the stage gets the picture where the cell puts it…"
- `drawings-unit.test.mjs:631` — "a context lost during a round of backgrounds is told…". It stops at line 652, which reads `strengths.tint` and gets `undefined`. **So its first failure has the same cause as the other two, the renamed strength**; whether anything fails after that line is not known.

Not run: `npm test` whole (CI is the gate), `tests/browser/`, `tests/balance/`, the other Python tests (`test_loop2_container_sprites.py` needs Docker), mutation tests. PR 245 changes `balance/` and the skill `loop2-balance`; their tests were not run here.

**Own-work check.** Most likely unmet: that the picture of the game does not change. See the next section.

## The look, before and after

The game of cc7d8fc9 and of f9ae2102 side by side, headless Chrome, 9.8 GB of memory free, clock held. Renderer read from the game's canvas: `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`; no still picture left standing. Each build composed its own state, by the same steps and seed. Script: `merge-3-walk.mjs` beside this report (its paths point at the removed directory).

| Map and state | Still picture | 400 ms after „Wznów” | 2300 ms |
|---|---|---|---|
| Las, minute 5 | equal | equal | equal |
| Las — jar, minute 5 | equal | equal | the walking mage stands 9 px of the screen elsewhere |
| Las — jar, gathering | equal | 6 rows of one column differ, by at most 24 of 255 | at most 1 of 255 |
| Las — jar, a fox's attack | equal | equal | at most 1 of 255 |

The 9 px is no effect of the merge: four runs of the merged build put the badge at columns 310, 317, 310 and 319, four of the old one at 319, 316, 316 and 313. The held clock does not fix the moment a walk starts. I take the small differences for the same thing, but did not repeat those two states.

The browser wrote one error, a 404, in both builds; its address was not read. Not looked at: phone width, other maps, the craftsman, the drawings page.

## For slices 17 to 26

**The table of the props' places in `merge-2-report.md`, lines 21-35, still holds.** `src/browser/sim/data/scene.ts` and `tests/view/layout-rules.mjs` did not change, and the layout tests pass.

**Sizes** (`slice_size.py`, limit 150000 tokens, counted on the plan's old ranges): 16 — 147388, 17 — 143589, 18 — 143609, 19 — 143605, 20 — 143598, 21 — 132156, 22a — 135234, 22b — 97385, 23 — 134157, 24 — 113114, 25a — 142904, 25b — 147703, 26 — 138050. None too large. 16 to 20, 22a, 23, 25b and 26 fit only by ranges of one file.

**Line ranges that moved.** The plan was not changed.

| File | Plan | Now |
|---|---|---|
| `foundations/decisions.md` D-554 | 1286-1300 | 1291-1305 |
| D-418 | 1845-1859 | 1850-1864 |
| D-271 | 5558-5705 | 5580-5727 |
| D-600 | 6095-6113 | 6117-6135 |
| D-601 | 6114-6130 | 6136-6152 |
| D-314 | 13534-13548 | 13574-13588 |
| D-320 | 13836-13875 | 13882-13921 |
| D-372 | 14028-14061 | 14074-14107 |
| D-415 | 14062-14082 | 14108-14128 |
| D-551 | 14098-14116 | 14144-14162 |
| D-555 | 14149-14161 | 14195-14207 |
| D-620 | 14162-14178 | 14208-14224 |
| D-622 | 14194-14212 | 14240-14258 |
| `.claude/skills/loop2-scene-art/SKILL.md` | 254-313, 279-313 | 360-419, 385-419 |
| `guidelines/styleguide-browser-view.md` | 1845-1888 | 1846-1889 |
| `tests/view/drawings-list.test.mjs` | 1-77, 210-348 | 1-80, 213-351 |

**What else they need to know:**

- **18 and 23:** a craftsman can now light a fire in Martwa strefa („Skrzesaj”, D-560); a mage still cannot. So the light of a campfire can fall on the ash-grey ground. The layout rules already keep the fire's place clear on every map.
- **22a:** the paragraph on the layers of the scene in the styleguide now also describes the figure of several pictures (D-711), and the one on the times of motion names `scene-movement.ts` and `movements.ts`. Keep both when the tint goes from these passages.
- **22b:** the skill `loop2-scene-art` has a new section "Movements"; it stays.
- **24:** reads that skill whole, which is about 106 lines longer.
- **25a and 25b:** on the drawings page each character has, after its sheets, rows for the described movements; today that is one, „ruch próbny”, a trial that stands on the page alone. These cells go through `shownOf` in `drawing-unit.ts` like the rest, so light, warmth and weather given there reach them. The new cells have the kind `movement` in the lists of `drawings-list.ts`, `motion.ts` and `drawing-unit.ts`. The comment in `drawings-page.tsx` on when the trial goes is main's; keep it.
- **26:** the scene takes a character's movement from `src/browser/sim/data/movements.ts`. No play names a described movement yet, so every action keeps its picture and no part drawing is loaded.

## The rest

- **Other places that state what changed:** searched for tint, `SCENE_LANDSCAPES`, `treePictures`, `landscapes`, common set, part drawings, `forest-scene`. Changed: comments of `scene-memory.ts`, `scene-timeline.ts` and `scene-pictures.ts`, where main's words said tint or one set. Named only, all left to slices 22a, 22b and 25a: the tint in the styleguide, in the skill `loop2-scene-art` (lines 15 and 133), in the drawings page and its tests, and `SCENE_TINT` in `scene.ts`. No code was taken over.
- **Reaches beyond the handoff:** the reports `merge-2-ranges.py`, `executor-16-walk.mjs` and parts of `executor-16-report.md`, for the ranges and the walk; `loop2-play/SKILL.md` for the browser. The handoff says other files of the record are not mine to read; I read these all the same.
- **Unread material:** `task.md` only by a search for the fire; `plan.md` slices 17 to 26; `guidelines/testing.md` its first 120 lines; `coding-browser-module.md`, `coding-content-data.md` and `styleguide-browser-view.md` only in their diffs; the files in conflict in their diffs and around the conflicts, not whole; PR 245 by its list of files and its changes to the view and the maps.
- **Working copies:** `.runs/merge-3/` with a worktree of cc7d8fc9, scripts, outputs and pictures, and `.playwright-cli/`; removed. Browser closed, both local starts stopped. No picture was kept.
- **Searches not found or unclear:** none.
- **Questions:** none.

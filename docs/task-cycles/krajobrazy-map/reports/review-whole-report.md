PASS 10c9aca7b0bdf966494b42ca2d01d7c2316851c0

**The verdict above is that of the fix, reviewed in the last section. The first review, FAIL 97afd0d5cd6a8f4d6bce114005a251276d05e821, follows as it was written.**

# Review of the whole change, krajobrazy-map

Range b2e70fd8..97afd0d5. Blocking: 1. Minor: 11. Out of scope: 0 open. The blocking finding is a sentence of one foundation entry; no fault was found in what the game shows or computes.

## Critical

None.

## Important

### 1. D-271 says the tests hold the outline of the frost at 3:1; since slice 15 they do not, and the change's own measurements contradict it

- **Place:** `foundations/decisions.md`, D-271, *Verification*, clause `tests:`: "the outline of the frost, and after a death of cold its outline or its fill, standing out by 3:1 or more from the colours of the snow and of the sky measured where the frost lies". Against it: `tests/view/scene-frost-contrast.test.mjs`.
- **What is wrong:** on the base two tests held this: the outline alone in every state but the death of cold, and the better of the two there. The change replaced both by one test that asks, in every state, for the better of outline and fill, against the worst pixel of each map that cools, whatever stands there (ground, sky, trunks, walls, props). No test measures the outline alone, and the colours are no longer those of the snow and the sky.
- **Why it matters:** the change rewrites this entry (9142beeb, f0690079) and leaves in it a protection the product no longer has. The binding sentence, "the outline or the fill", is right and is held. A later agent who changes the frost would read that the outline passes 3:1 on its own on every ground, which is false: on „Pustkowie III" it reaches 3:1 on 0 % of the measured pixels at streak 0, on „Las — wataha" on 1 %, on „Las — głębiej IV" on 1 %.
- **Evidence:** `git show b2e70fd8:tests/view/scene-frost-contrast.test.mjs` against the head; the last column of the table "The frost" in `reports/executor-23-report.md`. The executor of slice 15 reported the clause (its *Concerns*, 2) and no later slice or merge took it up.
- **What mends it:** the clause says that the outline or the fill stands out by 3:1 or more from the worst colour measured under the frost on each map that cools, at streak 0, at the full streak, at a completion and after a death of cold. No code and no test changes.
- **Slice:** spans 15 (0fd4830e) and 23 (49c60f12); also a gap of the plan, which gave no slice this clause.

Contradiction: yes — D-271

## Minor

Found by this review:

1. **A comment speaks of a stand-in that is gone** (slice 21, 2c4f37f7). `src/browser/drawings/drawings-list.ts`, comment of `drawnMaps`: a map without kind or layout is "not shown in the landscape that stands in for it in the game". The stand-in was removed. The `Partial` tables and the branch that leaves a map out serve a state that the data's types no longer allow; only made-up tables of tests reach it.
2. **A comment of a test is untrue** (slice 8, 64ec508a). `tests/view/scene-picture.test.mjs:68`: "The still picture of the forest, which the data of the scene do not name". `src/browser/sim/data/scene-landscape.ts` names it in the field `still` of the forest.
3. **Names that stopped being true** (slices 3 and 4). `SceneTree` in `scene-landscape.ts` is the type of every standing thing, rocks and bones included; `treeSize` and `snowPoint` in `src/browser/view/scene-depth.ts` size every thing and place the pattern of every ground, and the comment of `snowPoint` speaks of "the snow's pattern" on rusty earth and ash too.
4. **Comments left unwrapped after an edit.** The JSDoc of `composeRung` (`src/browser/sim/data/maps.ts:89`) breaks in mid-sentence; `variantLandscapeCell` in `drawings-list.ts` and a comment in `src/browser/run-screen.css` run far past the width of their neighbours.

From the slice reviews, looked at again and still standing:

5. **The frozen stream ends in a straight edge** one or two lines above the bottom of the picture on all three ravines (slice 10, e884a555; `src/browser/sim/data/landscape-ravine.ts`, `near: 150` and `151`). The still pictures show it. `near: 152` breaks no rule; `ravine-scene.png` is then drawn anew.
6. **The right side of „Las — jar" and „Las — jar II" is almost one picture** (slice 10; same file, `walls`). The gap and the stream tell them apart.
7. **The heap of bones of the pack's ground reads partly as pale sticks** (slice 17, 771f0e71; `assets/sprites/pack-bones.png`). The ribs and the skull beside it explain it.
8. **The straw-yellow fibre stands before the yellow cut faces of the stack on „Las — wyręb"** (slice 17; `landscape-clearcut.ts`, `clearcut1`). Its outline keeps it readable.
9. **The mirrored far strip of `deadZone2` is lit from the other side** (slice 18, 5d7308a6; `landscape-dead-zone.ts`), by one column of grey, and **the comment above `DEAD_ZONE_LAYOUTS` says nobody stands over a gap** while a few dark pixels of a crack lie at a creature's feet in `deadZone1`.
10. **The right limb of the broad dry tree is shaded from below** (slice 19, f1462047; `assets/sprites/wasteland-tree-broad.png`).
11. **On „Zbocze — grań II" the drop hardly tells from the rock under it in the blizzard** (slice 20, b512061f; `landscape-ridge.ts`, `ridge2`). The rim of snow and the peaks still show the place.

Findings of the slice reviews that no longer stand: slice 10, no line `invariant: sprite-file-content` (two test files carry it now); slice 16, mirrored pictures and the comment on snow (fixed in its fix); slice 19, plaques of the dens not looked at (seen in slice 26) and the ribs lost in the dust (27a96cca, the frost of those maps measured again); slice 23, the sources of the warmth (f0690079) and the false claim in `loop2-play` (94fb8747).

## What was judged

- **Task.** Items 1 to 21 of *To do* are met by the commits, as read in code, tests and reports, but for what *Not run* names. Hours, weathers and kinds of all 29 maps equal the task's tables. Settlements 1 and 2 stand in D-621 and D-553, 3 to 5 in the styleguide. The projected wordings of D-620, D-314, D-315 and D-464 are in the log.
- **Balance, an acceptance criterion.** Measured only at slice 2, before the merges. I compared the composed `MAPS` of b2e70fd8 and of the head: strictly equal but for the four new fields. The other files of the simulation outside `data/` change in their import lines alone, so the results cannot differ.
- **The merges.** Nothing of main was found lost: the joins agree with the merge reports, and both sides' tests pass.
- **The slices without a review of their own** (1 to 9, 11 to 15, 21, 22a, 22b, 24, 25a, 25b, 26): loader and host, light, weather, warmth and gold, frost, stage and drawings page read whole; no fault beyond the findings. The concern of slice 9, `createRunEntry` over the threshold, is mended by 1c249adb. The own-work checks fit the weakest points of their slices.
- **Walks taken over:** slices 5, 7 and 8 to 10, and 12a to 12b: each requirement has a case and a verdict. What 12b left (discovery, death, completion) has its case in slice 26.
- **Tests.** The rules of layouts are probed with made-up layouts, both ways. Expectations rewritten from tint to warmth go by D-620. Changed invariant test: `tests/invariants/test_application_build_output.py` now asks for all twelve still pictures and not one, so it is stricter. No test without an assertion.
- **Trust boundary, `assets/sprites/**`.** All 137 PNG files of the range, variants included, read by a parser of my own: IHDR, IDAT and IEND alone, sound checksums, nothing after IEND or in the stream beyond the pixels. The test that feeds crafted files to the build passes.
- **Structure.** No function and no file stands over a threshold. Growth: `scene-host.ts` 730 to 768, `scene-timeline.ts` 755 to 786, `scene-look.ts` 89 to 305, `stage-landscape.ts` 169 to 390 lines in all; `maps.ts` 882 to 811 beside the new `map-defs.ts`. That move agrees with WAY-365: a part that changes alone, no re-export, imports pointed over, no use both ways.
- **Reserved choices:** none taken. **Irreversible operations:** none. **Screenshots among the commits:** none.

## For the request

- The growth of `main.js` was measured against 6f6a61a5, not against the newest merged main, b2e70fd8.
- An animal was put by hand into the saved states of five maps that have no attacker („Skraj lasu", „Las", „Pustkowie" I to III).

## Declined to judge

- The taste of drawings, colours and strengths: the maker's by D-415.
- The pairs of examples of D-620 to D-622 that tests now hold in part: the return step removes them.
- *Rejected:* `unknown` in D-622 although the spec weighed ways: the template gives this for an entry the cycle writes whole on its own.
- Two browsers open at once for half a minute in slice 26: a breach of a session's rule, no defect of the change.

## Checks

| Check | Result |
|---|---|
| `git rev-parse HEAD`; `git status --short` at start and end | the given head; clean |
| `npm run build`, `npm run typecheck` | exit 0 |
| `node --test --test-concurrency=3` on `tests/view/*.test.mjs` and `tests/sim/*.test.mjs` | exit 0 |
| `tests/scene-stills.test.mjs`, `tests/drawing-variants.test.mjs` with the view tests of the scene | exit 0 |
| `python -B tests/quality/test_function_and_file_size.py` on the head | exit 0, nothing over a threshold |
| `tests/invariants/`: `test_sprite_file_content`, `test_application_build_output`, `test_design_token_sources`, `test_browser_view_token_values` | exit 0 each |
| `npx eslint src/browser scripts tests/view tests/sim` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 error, 0 warn |
| `python -B .the-way/task-cycle/change_file_sizes.py b2e70fd8 97afd0d5` | numbers above |
| `diff -r .claude/skills .agents/skills` | equal |
| The twelve still pictures, looked at side by side | each shows its row of the table |
| `composeRung` without the line of the layout, of the time, of the weather (a copy) | `tests/sim/map-landscapes.test.mjs` fails each time, passes unchanged |

Not run, with the reason:

- **StrykerJS on `composeRung`**, the only function of the simulation whose logic changed: the first run ended at its limit of 5 minutes for the first pass of the tests; the second was stopped at 30 minutes with no result for a mutant. The three mutations by hand above stand in its place for the lines the change adds.
- The size test on the base: the head names nothing, so the change pushed nothing over.
- `npm test` whole: CI on the request is the gate. `tests/browser/`, `tests/balance/` and the other Python tests with it.
- A browser: I judged the walks by their reports and opened none of the screenshots they name.
- A full `progression` measurement: replaced by the comparison of the data above.

**Checks longer than 15 minutes:** the second StrykerJS run, 29 minutes, stopped.

**Reaches beyond the dispatch:** `.the-way/task-cycle/skill/return_step.md`, `.the-way/project-level/technology/reserved_choices.md`, the template of decisions, `foundation-report.md`.

**Working copies:** `.runs/review-whole/` in the reviewed worktree held diffs, logs, scripts and copies of single files of the base and the head; removed. `.stryker-tmp/`, made by StrykerJS, removed. No git worktree was made.

**Unread material:** 26 decisions of the index of my selection read whole. Of those listed in full, read by their binding sentences alone: D-318, D-319, D-321, D-367, D-540, D-640, D-710, D-711, D-720. Bearing decisions known by heading alone: D-554, D-273, D-272, D-389, D-43, D-48. Guidelines not read whole: `styleguide-browser-view.md` (its changes and a part of its sections on screens), `testing.md` (its rules and recipes but the table of trust boundaries and the register of flaky tests), `coding-browser-module.md` (all but its end), `coding-saved-game.md` and `coding-python-script.md` (not read). The invariants were searched by words, not read. The drawings-page tests and `scene-timeline-moments.test.mjs` were read in part.

**Searches not found or unclear:** none.

# Review of the fix, 97afd0d5..10c9aca7

Verdict: PASS 10c9aca7b0bdf966494b42ca2d01d7c2316851c0. Blocking: 0. Minor: 2 (one remains, one new note outside the fix diff). Out of scope: 0.

## Findings of the first review

| Finding | Judged | Evidence |
|---|---|---|
| Important 1, D-271 | **fixed** | The clause now asks for the outline or the fill at 3:1 against the worst colour measured under the frost on each map that cools, in the four states. That is what `scene-frost-contrast.test.mjs` checks. The rest of the entry is unchanged |
| Minor 1, stand-in in `drawnMaps` | **fixed** | Comment read |
| Minor 2, `scene-picture.test.mjs` | **fixed** | Comment read |
| Minor 3, names | **fixed** | `git grep` for `treeSize`, `snowPoint`, `SceneTree`, `TREE_GROWTH`: none left outside `.the-way` |
| Minor 4, unwrapped comments | **fixed** | All three read |
| Minor 5, end of the stream | **fixed** | `near: 152` on all three ravines; the shot of the game shows the stream running out of the picture |
| Minor 6, jar and jar II | **fixed** | `ravine2` has one long wall on the right, `ravine1` keeps two; in the shot the sides differ |
| Minor 7, bones | **fixed** | Old and new picture compared enlarged: now long bones with knuckles at both ends |
| Minor 8, fibre before the stack | **fixed** | A drift of snow lies where the fibre stands, in the picture and in the shot |
| Minor 9, far strip and comment | **fixed** | The poles have one shade; the comment says "a wide gap" |
| Minor 10, limb of the broad tree | **fixed** | Old and new compared enlarged: the light lies on the upper side |
| Minor 11, drop of „Zbocze — grań II" | **remains, improved** | The rock under the edge is darker. By the fix report's own measure two of six stripes, and the rock deeper than about 8 px, still equal the sky in the blizzard. In the shot the edge still reads weakly. Blocks nothing |

Contested: none.

## What the fix broke

Nothing found. The ten changed pictures keep their sizes and hold hard edges of transparency and no colour new to the picture. Only two rows of measured frost colours changed, those of the two maps whose side at the frame changed.

The frost was not measured again on the pack's maps and on Pustkowie. I hold that right: the bones stand at x 110, 216 and 222 of 336, far from the frame, and the changed pixels of the broad tree lie on its limb right of the trunk, not at the frame.

## Note outside the fix diff

**Minor: in the fog of „Las — jar" and „Las — jar III" the far walls take the colour of the sky while the farther strip behind them stays visible.** `src/browser/sim/data/landscape-ravine.ts`, `ravine1` (`wallFarLeft`, `wallFarRight`) and `ravine3` (`wallFarLeft`). The fix report names it as a defect left uncorrected, and its screenshot (first row, first and third picture) shows it: a pale piece of cliff floats in the fog, cut to the outline of walls that cannot be seen. A nearer thing vanishes before a farther one, which is wrong to the eye. The near walls, the stream and the slides still tell a ravine, and the piece is faint, so I grade it Minor. My first review did not name it. It is older than the fix (the ravine of slice 10 under the haze of the fog), so by the method it does not reopen the review. It is worth a line in the request or a follow-up task.

## Checks on 10c9aca7

| Check | Result |
|---|---|
| `npm run build`, `npm run typecheck` | exit 0 |
| `node --test --test-concurrency=3` with all `tests/view/scene-*`, `drawings-*`, `icons`, `forest-variants`, `map-landscape`, `tests/scene-stills`, `tests/drawing-variants`, `tests/sim/map-landscapes` (`.test.mjs`) | exit 0 |
| `python -B tests/invariants/test_sprite_file_content.py` | exit 0, 6 tests |
| `python -B tests/quality/test_function_and_file_size.py` | exit 0, 2 tests |
| `foundation_check.py`; `check_instructions.py` | 0 errors; 0 error, 0 warn |
| ESLint on `src/browser`, `scripts/scene-stills.mjs`, `tests/view`; Prettier on the changed code files | exit 0 each |
| The ten changed PNG files, own parser | signature and checksums sound, chunks IHDR, IDAT, IEND alone, nothing after IEND, no data beyond the pixels |
| `diff -r .claude/skills .agents/skills` | equal |

No check ran longer than 15 minutes.

**Not run:** the full `npm test` (CI's, by the handoff); the game in a browser, so the look in the game is judged from the fix's own screenshot; the measure of the frost and of the luminance in the blizzard, taken from the fix report; mutation tests, since no logic changed.

## The rest

- **Declined to judge:** none.
- **Reaches beyond the dispatch:** the fix's screenshot, fetched read-only from the screenshots repository, to see the pictures in the game.
- **Working copy:** `.runs/review-fix/` (old pictures, scripts, log), removed.
- **Unread material:** none of the fix diff; the pictures looked at are the five sprite files and the shot, while the five new still pictures were compared by their data and by the test that draws them again.
- **Searches not found or unclear:** none.

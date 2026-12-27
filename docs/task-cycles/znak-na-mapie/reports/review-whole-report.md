FAIL 0040daa62adaff429679e84c5208f99d011f70af

Range `0e9d3ced..0040daa6`, 53 files. No plan and no slices, so no finding names a slice.

## Findings

### Critical

None.

### Important (blocking, within the task)

**I1. Parts of the new paragraph of D-331 have no test, no invariant and no mention as unchecked.**
Place: `foundations/decisions.md`, D-331, *Verification*; `tests/view/region-strips.test.mjs`, the test "past the circle of a map with somebody a sign stands at that edge…"; `src/browser/view/region-strips.tsx`, `scrollToSomebody`.
*Verification* names as unchecked only "the measures and the colours of the badge and of the sign at an edge, or the field of the touch of that sign". These parts are left over:
- "which comes where the map a strip opens at comes". The one test uses Zbocze, the first circle of its strip, whose place is 0. With the scroll replaced by a constant 0 every focused test passes (probe M1). With today's data the author could not walk any other case either, so a figure on a later map (the task expects the cook of project 6) could be scrolled to the wrong place with nothing to show it.
- "the same bust" in the sign. The test reads only the text "←". With the icon taken out of the pill all focused tests pass (probe M2).
- "on its upper right edge" (badge) and "in the top corner" (sign). With both moved to the bottom all 917 tests that read the stylesheets pass (probe M3).
Why it matters: these are requirements 1 and 3 of the task, and no later review would learn that they are guarded by nothing (WAY-419). Fix: a test case with the figure on a later circle, whose expected scroll is written out, and an assertion of the pill's icon; and name the two positions in *Verification*, or assert their declarations as the neighbouring stylesheet tests do.
Evidence: `reports/review-whole-probe.md`.

**I2. The new kind `edge-sign` of the shared button contradicts the guidelines, which the change leaves as they were.**
Place: `src/browser/view/controls/react-button.tsx`, `src/browser/styles.css` (`.button.edge-sign`), against `guidelines/styleguide-browser-view.md`, "States of shared controls" (lines 217-227 and the list of departures), and `guidelines/coding-browser-module.md`, line 385 on.
- The styleguide says that a background of their own is held by exactly four kinds of button, in `highlight`, and that under the pointer a control takes `highlight`, save those four. The new pill has its own background in `text-strong` and changes nothing under the pointer. The rule asks that a control departing from the list of states stand in the list of departures with its path and reason, unless a decision, an invariant, another rule or a test gives the departure. D-331 gives the light pill; nothing gives the behaviour under the pointer but a comment in the stylesheet.
- `coding-browser-module.md` lists the kinds of the button as a closed list ("Rodzaje to: …"), with `thing-tile`, `explain` and the rest; `edge-sign` is missing.
- The same guideline says that `tests/view/shared-controls.test.mjs` draws each kind and state a screen uses and that a new state gets its case in the same change. There is none for `edge-sign`. (`tile`, `item-tile`, `explain`, `thing-tile` and `collapser` have none there either, so this point alone would be Minor.)
Why it matters: the guidelines are what the next change is made and reviewed by. Made to follow the rule as it stands, the pill takes `highlight` under the pointer, and its dark arrow and bust disappear on it. Fix: one entry in the list of departures with the reason, one entry in the list of kinds, one case in the test (which can also hold the icon of I1).

### Minor (within the task)

**M1.** `src/browser/sim/data/ready-hands.ts`, the standing frames of `elementalMage`: frames 0, 2 and 3 have a pose of their own for the pickaxe with `forward: 3`, frame 1 keeps the shared `AT_SIDE` with `forward: 2`, though its hand stands where that of frame 2 does. The pickaxe of a standing mage therefore jumps one pixel back and forth in every round of the loop (x 27, 26, 27, 27), in the scene and in the pictures of the character that move; before the change x was the same in all four frames. Giving frame 1 the pose of frame 2 passes both tests of the hands. The author's sheet of poses shows only frames with a pose of their own, so frame 1 is not on it. Evidence: `reports/review-whole-probe.md`, "Pose".

**M2.** The tests of the change pass `"mage"` as the known archetype (`tests/view/strip-lines.test.mjs`, `region-strips.test.mjs`, `region-strip-layer.test.mjs`, `map-catalog.test.mjs`, `map-page.test.mjs`, `tests/sim/archetype-meeting.test.mjs`), but the identifier of the game is `elementalMage` (`src/browser/sim/data/archetypes.ts:24`). The results hold only because no map has a figure of the mage. An older test does the same (`tests/sim/completed-understanding.test.mjs`).

**M3.** `README.md`, section "Icons": the new sentence on the two own drawings stands just before "Their sources lie in `assets/icons`", so "Their" now reads as those two files and not all icons. Move the new sentence behind it.

**M4.** `src/browser/maps-screen.css`, the comment at `.map-page-somebody` cites D-327 for the sentence, while D-986 decides it.

**M5.** `guidelines/styleguide-browser-view.md`: the *Decision* line of "The screen Mapy" lacks D-986 and D-541, which now decide what stands on that screen, and the row `text-strong` of the table of roles lacks D-331, which uses the role as a fill.

### Out of scope

**O1.** The styleguide says that a reader of the screen reads „Otwarta” at a waiting circle, while the code says „Czeka”. Older than this change; the author reports it too.

## The task, item by item

1 badge: met. 2 sentence on the page: met. 3 pill: met in code; see I1 for its proof. 4 signs from `figure` and the known archetypes, no name of a map or archetype in the code: met. 5 pickaxe variant B (blob `51fadae4`, the bytes of the variant), variants of the pickaxe and of the ore removed: met. 6 head of the pickaxe in the strike frame: accepted on the author's walk; pose and place of the two actions unchanged. 7 icons: met; `pickaxe`, `whetstone` and `split-rock` equal the given files byte for byte, `edge-crack` differs only in its fill `#f4f4f5`, the colour the other icons have; the four unused icons and their credits are gone. Row 3 of the settlements names D-327 and stands in the new D-986 because D-327 is at its limit of words; D-986 derives from D-327, accepted.

**Structure.** No function or file over a threshold. Grown most: `region-strips.tsx` 430 to 491, `react-button.tsx` 548 to 602, `ready-hands.ts` 157 to 226, `understanding.ts` 935 to 950, `maps-screen.css` 1246 to 1307. No code was moved because of a threshold, nothing is left without a user, and `unmetFigure` replaces the condition `figureToMeet` held, so nothing is repeated.

## Declined to judge

- The craftsman's dying frames 14 and 15, where the pickaxe is held by the tip of its head: a choice of the cycle, with a question at the requester's advisor session. It breaks no decision; D-832 forbids covering the face.
- The handle crossing mouth and beard in the hit frame of „Odłup” and „Rozłup”: as before the change, and the task forbids redrawing.
- A bright badge on a circle the search dims: neither the task nor D-325 speaks of it.

## Parts neither checked nor named:

- D-331: "which comes where the map a strip opens at comes" (I1)
- D-331: the bust in the sign at an edge (I1)
- D-331: "on its upper right edge" of the badge (I1)
- D-331: "in the top corner" of the sign (I1)

## Checks the product gives this review:

- StrykerJS on the changed functions of `simulation` (`understanding.ts:942-950`, `game.ts:163-174`): run, 11 of 11 mutants killed, none survived. The other changed files of `src/browser/sim/` hold data alone and were left out.

## Checks run

In the reviewed worktree, which they do not change:
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, no warning.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B .the-way/task-cycle/change_file_sizes.py 0e9d3ced 0040daa6`: exit 0.

In a worktree of the head:
- `npm ci`, `npm run build`: both completed; build exit 0.
- `node --test` on strip-lines, region-strips, region-strip-layer, map-page, map-catalog, icons, icon-credits, shared-controls, weapon-hand, scene-figure, standing-figure, drawings-list, scene-pictures, ready-hands, drawing-variants: 432 pass, 0 fail, exit 0.
- `tests/quality/test_function_and_file_size.py`: exit 0.
- `tests/invariants/`: icon_file_content, sprite_file_content, browser_view_token_values, design_token_sources, design_token_contrast, browser_view_focus_outline, application_build_kitchen_sink, application_build_drawings, simulation_isolation, cross_part_imports: each exit 0.
- Probes M1, M2, M3 and the pose: `reports/review-whole-probe.md`.

Trust boundary, the added files as crafted input: each of the five SVG files holds one `svg` and one `path` with `xmlns`, `viewBox`, `fill` and `d` alone, no script, handler, link or reference. `held-pickaxe.png` (40 x 20) holds IHDR, IDAT and IEND alone, with nothing after the end. No operation that cannot be undone.

By eye: the author's screenshots of the pill (computer, phone), the page of Zbocze and the sheet of poses; the pill covers no circle and the sentence stands by the tag.

Not run: `npm test` whole (left to CI by the handoff), so the browser, account, server and other quality tests stay unchecked here. The game was not started by this review; the pill at the right edge is walked by nobody, since today's data cannot show it.

Long checks: none over 15 minutes. StrykerJS took 14 min 39 s, of which 9 min 49 s was the first run of its tests one after another; `--concurrency 2` speeds up only the mutants after it.

## Reaches beyond the dispatch

- Two pages and two raw files read from game-icons.net and its repository on GitHub, and five screenshots of the author fetched, to check the titles, the shapes and the look. Nothing was sent.
- `reports/review-whole-probe.md` written beside this report.

## Working copies

- `.runs/review-whole/` of this worktree, with the worktree of the head in `head/`, logs, fetched screenshots and scripts: removed, `git worktree prune` run.

## Unread material:

93 decisions read: the 86 the index of my selection lists in full, by their binding text, and D-149, D-134, D-291, D-425, D-542, D-543 and D-264 by the entry. Of those in the index, D-27, D-331, D-986, D-44, D-832, D-540, D-601 and D-415 were read with their rationale too.
- D-18, D-416 and D-446 bear on the change at the edge: D-18 read in part, the other two by heading.
- `.claude/skills/loop2-scene-art/SKILL.md`: read to the section on a movement of a fight, and the changed sentence.
- Guidelines: `coding.md`, `coding-browser-module.md`, `coding-content-data.md`, `coding-simulation-module.md`, `testing.md` and `styleguide-browser-view.md` read whole.

## Searches not found or unclear:

- `ikony/character.svg` does not exist in the material of the task; the file was compared with the source at the pinned commit of game-icons and has its shape.

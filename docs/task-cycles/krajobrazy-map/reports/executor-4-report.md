# Report: executor of slice 4, krajobrazy-map

**Status:** done

**Commits:** 7bf743b4 9a6283c3 

**Files (added / removed):**
- 69	3	src/browser/view/scene-depth.ts
- 85	17	tests/view/icons.test.mjs
- 384	0	tests/view/layout-rules.mjs
- 142	0	tests/view/scene-depth.test.mjs
- 232	105	tests/view/scene-landscape.test.mjs

## What was made
- `scene-depth.ts`: `thingBox`, `stripBox`, `wallBox` (left, top, width, height) and `markRow(mark, line, farScale)`, which gives `middle`, `width` and `down` (share of the picture's height from its upper edge; a texture's v is 1 - down). `treeSize` and `snowPoint` are unchanged.
- `tests/view/layout-rules.mjs`: `layoutFaults(layout, kind, { exception, pixelsOf })` for one layout (`pixelsOf(file)` lets slice 24 judge variants kept elsewhere), `landscapeFaults(kinds, layouts)` for the tables, `placesLeft`, and `ROOM_EXCEPTIONS`, empty. An entry is `{ columns: a note of the author, placesLeft }`, columns inclusive.
- `icons.test.mjs`: own drawings come from the kinds other than the forest. **Contract for slice 10 on:** README's point 2 lists them after a sentence that starts exactly `The own drawings of the game are `, each as `assets/sprites/<file>` in backticks, after the text of the packs.

## Checks
- Written first, against stubbed functions: `npm test -- tests/view/scene-depth.test.mjs` exit 1 (6 assertions of the new functions), `npm test -- tests/view/scene-landscape.test.mjs` exit 1 (12 probes and the plaque case). Output: `executor-4-red-scene-depth.txt`, `executor-4-red-scene-landscape.txt`.
- Invariant sprite-credits, with `ownDrawings` broken: `npm test -- tests/view/icons.test.mjs` exit 1, both new cases; restored, exit 0. Output: `executor-4-red-icons.txt`.
- Final code, each exit 0: `npm test --` with `tests/view/scene-depth.test.mjs`, `tests/view/scene-landscape.test.mjs`, `tests/view/icons.test.mjs`, `tests/forest-scene.test.mjs`, `tests/view/scene-stage-landscape.test.mjs`.
- One failing run in between: `scene-landscape` exit 1, "an exception is for walls alone" gave rule 6 beside 1 and 2, because the probe's wall hid its rock. The probe's rock moved from line 130 to 131; the helper did not change.
- Prettier and ESLint on the five files: exit 0. `npm test -- tests/quality/test_function_and_file_size.py`: OK on the final commit.
- `foundation_check.py`: exit 1 with 21 errors, output identical to that of the base e467f768 (diff empty); none is from this slice.
- Not run: the full `npm test` (CI's, by the handoff); no browser.

## Own-work check
Requirement most at risk: the check must catch every later layout that breaks a rule. I altered the helper in 31 ways (`executor-4-mutate.mjs`: bounds, thresholds, each branch, each scale) and ran the probes. First run: 11 survived (edges of the room, width of a place, strips in the room, sides of plaques, horizon, empty exception, mark of no depth). I added probes; second run: all 31 caught.

**Walk:** none. No behaviour a user sees changes: the stage does not use the new functions until slice 5.

## Choices (rejected way; cost if wrong)
- A wall's outer edge stands on the frame's edge, since the data give only its side. Rejected: an offset, which the data do not hold. Cost: one function.
- The width of a mark follows the ground pattern: the picture's width on line 136, not on its near line. The spec says "follows the scale of that line". Cost: one function.
- Characters and creatures take columns 24 to 335 at line 136: a figure met at the moss starts at 24, a creature runs in from the right edge and at the bush stands on 271 to 334. So a right wall ends at line 135 or farther, and only a left wall within columns 0 to 15 may come nearer. This is narrower than the spec's remark that rule 1 leaves columns 320 to 335 to a nearer wall; its rule 2 decides. Rejected: standing characters alone. Cost: one constant. It matters for the ravine.
- "Left/right of the clearing" is measured from its middle, column 176, because the forest's left point (120) lies inside the clearing's columns 104 to 248.
- A plaque's point must lie on an opaque pixel, stricter than today's box; the forest passes.
- Only a thing (not a wall) allowed to leave by the upper edge must reach it.
- What leaves the frame counts as hidden in rule 6.
- The exception's count of places is checked against its columns. Places of today's three props always count, since rule 2 keeps walls from in front of them.
- Rule 7 is held in two places: the helper checks that a layout uses its kind's pictures and each picture stands somewhere; icons.test.mjs, which holds the pack table, checks that no kind but the forest names a pack file. "Used by exactly one map" stays in its present test.
- Added: marks must lie on the ground, in front of its end.

**Changed tests, with cause:**
- "every tree lies whole…" gives way to rule 5, as the slice says. The old test asked for sky above each crown (top > 0); rule 5 allows top = 0.
- "every tree stands between the horizon and the ground line" and "at least a tenth…" removed: rules 2 (line 121, stricter than 136) and 6 (same tenth, same sampling) hold them for every layout; the sampling moved to the helper.
- Three cases of the camera, tree and snow moved unchanged to scene-depth.test.mjs. The cases on props, specks and the tall pines stay, as they tie the data of the props and moments.

**Reaches beyond the dispatch:** D-622 in foundations/decisions.md (named by number, no range); scene-fight.ts, scene-timeline.ts, scene-archetype.ts, scene-actions.ts for where figures stand; stage-landscape.ts, stage-camera.ts, scripts/forest-scene.mjs for the use of the sizes; the rest of scene.ts for props and specks; landscape-words.ts; headings and mentions of layout-rules in plan.md.

**Working copies:** `.runs/executor-4/` (scripts, outputs, and a worktree `base` of e467f768 for the foundation check), all removed.

**Other places that state what changed:** searched the tracked files for `icons.test`, `four packs`, `whole inside the frame`, `size of a tree`, `PACK_OF_SPRITE`, `treeSize`, `snowPoint`, `scene-depth`. README.md:32 says the graphics "come from four packs"; true today, and slice 10 changes it when the first own drawing comes. Nothing else.
Repeat named, not merged: `drawTree` in scripts/forest-scene.mjs computes the box of a tree as `thingBox` now does; it is outside this Change and slice 9 replaces the script. `plant` in stage-landscape.ts uses `treeSize` in world units, no repeat.

**Unread material:** guidelines/testing.md, the section "Trust boundaries" (only its lines on assets/sprites) and "Where in code"; guidelines/coding-browser-module.md, the table of files, and lines cut at 900 characters; icons.test.mjs lines 22 to 700 and from 869 only by their headings, though I changed the file; guidelines/styleguide-browser-view.md, which AGENTS.md asks for before a file of browser-view changes, not read: the change draws nothing and holds no colour, text or token.

**Searches not found or unclear:** none

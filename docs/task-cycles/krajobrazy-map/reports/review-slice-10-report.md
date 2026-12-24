PASS e884a555be226681361328aa0090a0cb54e2b60e

# Review — slice 10, the ravine (range 1c249adb..e884a555)

No blocking finding. 2 Minor, 1 out of scope.

## Critical

None.

## Important

None.

## Minor

1. **The frozen stream ends in a ruler-straight edge just above the bottom of the picture, on all three maps.**
   - Place: `src/browser/sim/data/landscape-ravine.ts`, `RAVINE_LAYOUTS`: `near: 150` (ravine1, ravine3) and `near: 151` (ravine2). The frame is 152 lines high.
   - What is wrong: one or two lines of snow lie under the stream's widest part, two to four pixels on the screen at the computer's size. The stream looks cut off instead of running out of the picture.
   - Why it matters: it is the nearest and widest part of the landscape. This slice is the model for the next kinds, so other marks may copy it. The stream is still recognised and nothing is hidden, hence Minor.
   - Evidence: seen in the author's own screenshot of the running game (x 425–535, y 300 of 304), in the still picture and in my drawings of ravine2 and ravine3. `node .runs/task-cycles/krajobrazy-map/reports/review-slice-10-probe.mjs` shows that `near: 152` breaks no rule of a layout on any of the three maps at either scale. After such a change `ravine-scene.png` must be drawn anew.

2. **The right side of maps 1 and 2 is almost the same picture.**
   - Place: the same file, `walls` of `ravine1` and `ravine2`: `wallFarRight` at line 100 and 103, `wallNearRight` at line 121 in both, neither mirrored.
   - What is wrong: about the right 45 % of the frame differs by three lines. The plan asks that large things stand elsewhere.
   - Why it is only Minor: the gap (columns about 140–190 against 75–190), the overhang and the direction of the stream do differ, so the two maps are told apart at a glance, as I saw with the six drawings side by side.
   - Evidence: the data above and my drawings of the three layouts at both scales.

## Out of scope

- `foundation_check.py` gives 18 errors on this head. None names a file of the slice, and the range changes no file of `tests/` or `foundations/`, so the slice did not cause them. One bears on this trust boundary: `sprite-file-content` "reads `test` and no test cites it". The check itself exists and works (`scripts/png-check.mjs`, `tests/png-check.test.mjs`, and my crafted files below), but the line `invariant: sprite-file-content` is missing. It has to be there before the merge, from the branch of the drawings page or from here.

## Declined to judge

- Texts that still speak of the forest's still picture alone (`scene-view.tsx:5,38`, `run-screen.css:1208`, `styleguide-browser-view.md:1736`, `loop2-play` in both copies): an earlier slice made them untrue and a later slice of the plan names these files. My search by the words found the author's list right, and also `tests/view/scene-picture.test.mjs:61,576`, which are true of what they test.
- Frost against the brown walls, and the specks over the ice of the stream (in all three layouts it crosses columns 104–248, lines 113–136): later slices change and measure both. The specks over ice should be among their samples.
- Fog, time of day and weather of the three maps: later slices.

## The author's claims

- The claims on tests, layouts, exceptions and origins hold.
- The own-work check fits: a far strip that looks near is where the change is weakest and no test sees it. The author's screenshot shows the bend behind the nearer walls on map 1.
- The walk's cases follow from the task, and what was left unchecked is named with a reason. Its weakest place is the plaques: the right source was not seen in motion and map 2's pictures were not opened. The rule of plaques holds both points of each layout on opaque pixels of a wall.
- No product code is made for a test's input, no reserved choice is taken, no invariant test changed, and no screenshot is among the commits.

## Trust boundary, `assets/sprites/**`

- 11 new files, all mode 100644. Each passes `checkPng`: pixels alone, no other chunk, nothing after the end. Alpha is only 0 or 255. Largest 14,155 bytes, at most 16 colours in a drawing (31 in the composed still).
- Files made from `ravine-bend.png` and given to `checkPng`: a text chunk added, bytes after the end, cut short, an SVG under the name, one bit changed. All five were refused with the reason.
- All 11 reach `dist/public/sprites` byte for byte, and the still stands in `main.js`.
- Not a copy of the pack's tile: the ravine's tile shares the forest's three colours, but at the best of all shifts and mirrorings only 25 of its 95 detail pixels agree.

## Checks

| Check | Result |
|---|---|
| `npm test -- tests/view/scene-landscape.test.mjs` | exit 0, 25 pass |
| `npm test -- tests/view/icons.test.mjs` | exit 0, 53 pass |
| `npm test -- tests/scene-stills.test.mjs` | exit 0, 12 pass |
| `npm test -- tests/sim/map-landscapes.test.mjs` | exit 0, 7 pass |
| `npm test -- tests/view/drawings-list.test.mjs` | exit 0, 16 pass |
| `npm test -- tests/view/scene-pictures.test.mjs` | exit 0, 11 pass |
| `npm test -- tests/view/map-landscape.test.mjs` | exit 0, 4 pass |
| ESLint on `src/browser/sim/data` and `main.ts`; Prettier on the three TypeScript files | exit 0 |
| `python -B tests/quality/test_function_and_file_size.py` | OK, 2 tests |
| `git diff --check` on the range | clean |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, 18 errors, see Out of scope |
| `review-slice-10-probe.mjs`: the rules on the ravine's own data, broken on purpose | walls at line 140 break rules 1, 2, 3, 6; slides at 126 break 1, 2, 3; a plaque on the sky breaks 4 |
| Three layouts drawn at both scales with the props, the fire, the mage and the fox, looked at | nothing disappears at equal scale, no prop is covered, the slides are snow-capped mounds and do not read as a prop |
| The author's published screenshot of map 1, looked at enlarged | agrees with the report, except Minor 1 |

**Not run:**

- The running game in a browser. I chose not to repeat the author's walk, so these rest on the author's report: the network list, the still giving way to the scene, the forest standing at once afterwards, and the lit look of maps 2 and 3. The data and `scene-pictures.ts` agree with the network claim: a map asks for the common set and its own kind's.
- The full `npm test`: a rule of the session, CI is the gate.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `scripts/scene-stills.mjs`, `scripts/png-check.mjs`, `stage-landscape.ts`, `stage-light.ts` (where the sun stands: on the right, so the walls' light is right), `scene-pictures.ts`, `map-landscape.ts`, `landscape-words.ts`, rows of `maps.ts`: how the new data are drawn, fetched and checked.
- `tests/view/layout-rules.mjs`, `scene-landscape.test.mjs`, `icons.test.mjs`: whether the tests bite.
- `guidelines/coding-content-data.md`: the rules of the new file's kind.
- `plan.md`, by a search for three file names: whether a later slice corrects the forest texts.

## Working copies

`.runs/review-slice-10/` in the task's worktree held my scripts, drawings and the author's screenshot; removed. No worktree was made. `review-slice-10-probe.mjs` stays beside this report. The tests rebuilt the ignored `dist/`.

## Unread material

- `guidelines/styleguide-browser-view.md`: read the roles table in part, the start of "No value in place of a design token", the section "The screen of a map run" and the headings; not the rest. The change adds no style and no view module.
- `guidelines/testing.md`: only the lines a search gave; no test changed.
- `guidelines/coding-browser-module.md`: not the end of its examples.
- `.claude/skills/loop2-play/SKILL.md`: not read, as I ran no browser.
- `task.md` and `plan.md`: only the passages the dispatch names.

## Searches not found or unclear

None.

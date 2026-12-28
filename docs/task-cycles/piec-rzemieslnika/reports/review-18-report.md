PASS 6d83778d8280e8c4f29273857444ede47633ac28

# Review of slice 18 (cf415d2c..6d83778d)

No blocking finding. 4 Minor findings.

## Findings

### Critical

None.

### Important

None.

### Minor

1. **D-622 Verification is now stale** — `foundations/decisions.md:14574-14594`. It says "No invariant and no test checks ... that the layout of a map with a furnace keeps its place clear". `tests/view/scene-props.test.mjs:112` and `:168` now carry `decision: D-622` lines for exactly that, on the helper of the layout rules. A reader would compare that part by eye although a test holds it. The binding sentences still agree with the code, so this is Minor. Correct it in the return step, or with slice 27.

2. **The far-strip exemption is not in the entry** — `tests/view/layout-rules.mjs:211-220` and `guidelines/styleguide-browser-view.md:1305`. D-622 says the layout "keeps clear the place", and its first paragraph counts a far strip among what can "cover" the campfire or a prop. Rule 8 counts only things and walls, so a reader of D-622 alone could expect strips to count too. The exemption itself holds up: a strip is drawn behind the ground and everything standing, so it cannot cover the furnace. The rise strips of Zbocze (`landscape-slope.ts:45`, line 104, 92 px high) also reach into the box (lines 96-132). Fix: one clause in D-622 when item 1 is corrected.

3. **The reach test does not catch a character covering the furnace** — `tests/view/scene-props.test.mjs:136-145`. It asserts only `between <= 0` and that the figure is in the frame. With `mageAt: 264` the figure spans 284-309 over a furnace at 283-317: `between` is -26, the frame check holds, and the test passes although most of the furnace is hidden. The present value 240 (figure 260-285) overlaps by 2 px and leaves the furnace whole, so nothing is wrong today. A bound on the overlap would hold it.

4. **`furnace` is not reserved among the keys of things** — `scripts/drawing-variants.mjs:18` and `:213-220`. `RESERVED` holds `campfire` and `dust` so that a prop keyed like them cannot share their group on the drawings page. The page now has a `things` group `furnace` (`drawings-list.ts:589`) that is not in the list. No resource has that key, so nothing breaks today. The file is outside the slice's Change.

## Checked and holding

- `assets/sprites/furnace.png` is 68 x 36, chunks IHDR, IDAT, IEND only, alpha 0 or 255. Both frames are pixel-identical (0 differences) to `piec-B-zimny.png` and `piec-B-pali.png`, aligned at the bottom. The originals were only read.
- The place lies over no prop and not over the campfire, inside the frame and clear of the frost.
- Rule 8 applies only to layouts of maps with `furnace`; no present layout changes.
- README lists the picture among the game's own drawings.
- Changes outside Change (`clip-rows.ts`: `clipCell` exported) add no behaviour.
- The failing tests outside the plan's two named files (`drawings-page`, `scene-pictures`) fail on the sword, and both files are in slice 19's Change. No failure message seen there concerns the furnace.
- The executor's judgement that no walk is due agrees with the change: the game's scene does not change.
- Trust boundary: the only new input is the picture file; the invariant test that refuses crafted pictures passes (see below).

## Declined to judge

- The furnace drawn in the game's scene, its light and preload: later slices, this one gives the picture and the data.
- Failures in `drawings-list`, `drawings-page`, `icons` and `scene-pictures`: slice 19 updates those tests.
- The plan's command `python -B -m unittest tests.invariants.test_sprite_file_content` does not import its support module (executor's report): a defect of the plan, not of the change.
- "What a layout keeps clear" in the skill `loop2-scene-art` does not name the furnace: slice 35 by the executor's report.

## Checks

All run in a worktree of 6d83778d after `npm ci` (exit 0).

| Command or method | Result |
| --- | --- |
| `npm test -- tests/view/scene-props.test.mjs` | exit 0, 13 pass |
| `npm test -- tests/view/scene-landscape.test.mjs` | exit 0, 27 pass |
| `npm test -- tests/view/scene-fight-places.test.mjs` | exit 0, 3 pass |
| `npm test -- tests/invariants/test_sprite_file_content.py` | **exit 1**: 6 tests, 631 s; both subtests of `..._refuses_a_picture_of_its_own_...` failed because `npm run drawings -- --build-only` did not end within 300 s |
| that one test alone, `python -B -m unittest` with `PYTHONPATH=tests/invariants` | exit 0, 3.8 s |
| `npm test -- tests/view/drawings-unit.test.mjs`, `drawings-motion` | exit 0 |
| `npm test --` on `drawings-list`, `drawings-page`, `icons`, `scene-pictures` | exit 1 (4, 1, 2, 2 failures), expected until slice 19 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `npx prettier --check src/browser tests/view` | pass |
| `npx eslint` on the drawings and data directories and the two test files | no output |
| `node tests/quality/eslint-size-rules.mjs` | 0 over a threshold |
| `npm run typecheck` | no error printed |
| Pixel comparison of the picture with its two sources (node script) | 0 differences |
| Composite of `slope-scene.png` with the burning frame at its place | the furnace reads well and stands on the ground; the character layer in the composite was not a standing frame, so the character's fit rests on the column arithmetic of item 3 |

On the timeout: the same test passed alone at once, and the other drawings builds of the file ended normally. The cause is not established; I see no link to the change. If the cycle meets it again, `tests/flaky-tests.md` (D-432) is where it belongs.

Not run: the full gate, `tests/quality`, and the drawings page in a browser (the executor's headless look is unverified by me; `drawings-page.test.mjs` draws every cell and fails only on the weapon list).

## Reaches beyond the dispatch

- `foundations/decisions.md` D-600, D-601 and `assets/sprite-variants/README.md`, `scripts/drawing-variants.mjs`: what the drawings page and its variants require of a new thing.
- `src/browser/sim/data/landscape-slope.ts`: whether the far-strip exemption is needed.
- `plan.md`, lines found by a search for D-622, `drawings-page` and `clip-rows`: which slice takes the failing tests.
- The tests `drawings-*`, `icons`, `scene-pictures`: whether their failures are the expected ones.

## Working copies

`.runs/review-18/` held the worktree `wt`, a comparison script, a composite script and picture, and test logs; the worktree and the directory were removed. The reviewed worktree is unchanged.

## Unread material

`README.md:31-34`: read the changed sentence and its surroundings, not the four lines whole. Everything else the dispatch names was read whole.

## Searches not found or unclear

- D-622 does not say whether "keeps clear" covers far strips (item 2).

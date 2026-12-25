PASS f1d55bdc5dc26fbc04dd1a3a2710b3e737204377

# Review of slice 8: the fibre cap and the fibre leggings

Range 56b2e69a..f1d55bdc (one commit). No blocking finding, one Minor, none out of scope.

## Findings

### Critical
None.

### Important
None.

### Minor
1. **The walk leaves cases unchecked with no reason.** Place: `reports/executor-8-report.md`, "What I did not check".
   - It lists each item alone at 2x, both together at 1x, the fur and the fibre outfits with these items, other maps and a phone-sized window. None of these carries a reason, though `.the-way/task-cycle/change/walkthrough.md` section 6 asks for one for each.
   - The slice's section asks for "the walk on the page of `npm run drawings`, headless, at both sizes". Each item was walked at one size only.
   - Why it matters: a later slice cannot tell whether these were left out by need or by choice. The committed pixels showed me no fault that these cases would be needed to find, so it does not block.

## Against the task, the spec and the foundation

- `fiberCap` and `fiberLeggings` have a material and two output files each for both characters. They are listed in both `parts.json`, named in `worn-things.ts`, in `README.md`, in `PACK_OF_SPRITE`, in `LAYERS` and in the list of outfits of the page test.
- Running both sprite scripts in a worktree of the head left `git status` clean, so every committed output is what the scripts make. They named only the eight files left to Slice 21 as obsolete.
- The cap has pixels only in the head cells (15 to 17) and the leggings only in the leg cells (4 to 11). The far leg is darker.
- No hat or brim shows under the cap. In the ready frames of standing, running and dying (16 for the mage, 18 for the craftsman), composed from the committed layers, neither item is hidden or stands off the body.
- Body pixels that the starting clothes hide and the items do not:
  - leggings: one pixel in each of four cells for each character, all of boot colours, so no bare leg shows;
  - mage cap: 10 pixels of forehead and hair under the cap's edge, in the level drawing, which the hat's brim covered;
  - craftsman cap: 1 to 3 pixels of hair where the tie was.
- Standing, the craftsman's cap reaches row 30, the top of the range the acceptance criteria give. The badge stands at 0.56 of the frame's height above the feet (`src/browser/view/scene-timeline.ts`), about row 28, above it.
- D-539, D-271, D-640 and D-415: the change complies. The merge waits for no look of the human at these drawings. No invariant test and no binding sentence changed. No reserved choice is taken.
- Test change in `tests/view/drawings-page.test.mjs`: the second option of the list is now the cap, so the test picks the kaftan by its name. This follows from the data and weakens no check.
- The walk's judgment (the drawings page changes, the game shows no worn item before Slice 11) agrees with the change. Leaving the game's walk to Slice 23 agrees with the slice's section.

## Trust boundary (`assets/sprites/`)

The 8 new outputs and 4 new materials hold the chunks `IHDR`, `IDAT` and `IEND` alone, with no trailing bytes and no half-transparent pixel. `test_sprite_file_content.py`, which holds the refusal of a PNG carrying anything but pixels, passes. The change adds no reader and no path that takes input from outside.

## Declined to judge

- The taste of the drawings (the height of the craftsman's cap, the flare of the hem): the maker draws them and the human judges them in the game after the merge (D-415, the human's words of 2026-12-24).
- The hat or starting clothes on the sheet of bending: left whole by D-539 and task point 3.

## Checks

| Check | Result |
|---|---|
| `npm test -- tests/view/worn-layers.test.mjs` | exit 0, 16 pass |
| `npm test -- tests/view/scene-figure.test.mjs` | exit 0, 27 pass |
| `npm test -- tests/mage-sprites.test.mjs` | exit 0, 48 pass |
| `npm test -- tests/craftsman-sprites.test.mjs` | exit 0, 7 pass |
| `npm test -- tests/view/icons.test.mjs` | exit 0, 52 pass |
| `npm test -- tests/view/drawings-list.test.mjs` | exit 0, 32 pass |
| `npm test -- tests/view/drawings-page.test.mjs` | exit 0, 13 pass |
| `npm test -- tests/invariants/test_sprite_file_content.py` | exit 0, 6 tests, 62 s |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `npx prettier --check` on the changed `.ts`, `.mjs` and `parts.json` files | exit 0 |
| `.the-way` at the pinned commit | 41f4444b both |
| `node scripts/mage-sprites.mjs`, `node scripts/craftsman-sprites.mjs` in a worktree of the head | exit 0 both, `git status` clean |
| Manual: enlarged contact sheets of the standing frame, every ready frame and every head and leg cell, laid from the committed layers | as above |
| Probe `reports/review-slice-8-cover.mjs`: PNG chunks, alpha and uncovered body pixels | as above; it ran from `.runs/review-slice-8/`, and its relative import resolves from there |

Not run: the walk in a browser (the executor's walk and my composition of the committed layers stand in; the described movements were judged by me cell by cell, not in motion); the full `npm test` and `tests/quality`, left to CI by `common.md`. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/sim/data/items.ts`, the rows of the two items: names.
- `src/browser/sim/data/scene.ts`, `SCENE_LAYER_SHEETS`: the frame columns, to compose the frames.
- `src/browser/view/scene-timeline.ts`, `badgePlace`: whether the taller cap meets the badge.
- `tests/view/worn-layers.test.mjs` (first part) and the skill's `image.mjs` (first part): what the tests hold, and to read the pictures.

## Working copies

`.runs/review-slice-8/` held a worktree of the head (`wt`), the probe scripts, the contact sheets and a test log. The worktree was removed with `git worktree remove --force` and pruned, and the directory removed. `cover.mjs` is kept in `reports/` as `review-slice-8-cover.mjs`.

## Unread material

- `foundations/` entries and `guidelines/coding.md`, `guidelines/coding-content-data.md`: read whole in the current ranges.
- `.claude/skills/loop2-play/SKILL.md:70-115`: not read, as I operated no browser.
- `src/browser/sim/data/figure-parts.ts`: not read.
- `tests/view/worn-layers.test.mjs`: the first 200 lines or less.
- `guidelines/testing.md`, the named ranges, `walkthrough.md` and `ui_check.md`: read.

## Searches not found or unclear

none

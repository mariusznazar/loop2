# Report: executor of slice 3 - the craftsman's outfit and finished sprites

- **Status:** `done`
- **Base:** 1524fb6c - **Commit:** 40e63e19100a291511e199e897031fa9e203012d

## Files changed (added / removed)

- `README.md` 1/1 - `foundations/part_map.md` 1/0 - `scripts/craftsman-sprites.mjs` 28/4 - `tests/craftsman-sprites.test.mjs` 61/0 - `tests/view/icons.test.mjs` 4/0
- new, binary: `assets/sprite-sources/craftsman/outfit-{idle,run,bend,death}.png`, `assets/sprites/craftsman-{idle,run,bend,death}.png`

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/craftsman-sprites.test.mjs` | 0 | 17 of 17 |
| `npm test -- tests/view/icons.test.mjs` (invariant `sprite-credits`) | 0 | 50 of 50, run again on the commit |
| `git log --name-only 6dfcbd7e..HEAD` | 0 | no `body-*.png`; `git status --short` and `git diff --cached --name-only` before the commit showed none |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors on the commit; two lines `listed`, for `content-identifiers` and `understanding-order`, about entries of earlier work of the branch |
| `npx prettier --check` and `npx eslint` on the changed `.mjs` files | 0 | clean; prettier run again after the last edit of the test, eslint not (that edit changed only two comments) |
| `npm test -- tests/invariants/test_node_script_rules.py` | 0 | 2 tests, 1 of them the expected failure announced before this slice |
| `npm test -- tests/agent_workflow/test_tracked_file_private_paths.py` | 0 | pass |
| `npm test -- tests/invariants/test_cross_part_imports.py` | 0 | pass |

Failing runs of the new tests, by breaking the drawing and then restoring it (the pictures and the test arose together, so these were not seen failing before the pictures existed):

- one tunic colour changed to `#0b694d`, which no picture of a pack holds: `node --test tests/craftsman-sprites.test.mjs`, exit 1, "each colour of the outfit layers is held by a picture of the packs" fails;
- the idle shift 16 changed to 11 and the files joined anew: same command, exit 1, the test of the bounds and the test of the line of feet fail.
- `foundation_check.py` gave exit 1 once, for two `decision:` quotations that did not begin at the start of a sentence; corrected, then exit 0.

The change to the test of `sprite-credits` is four rows of `PACK_OF_SPRITE`; I did not see that test fail on the missing rows.

Not run: the full gate and a full `progression` measurement (limit of the human); `tests/invariants/test_loop2_container_sprites.py` (it starts a container; no drawing of the game asks for the craftsman's files yet, so slices 4, 23 and 24 are where it first says something about them); `tests/quality/*`. No check ran longer than 15 minutes.

## Own-work check

Requirement most likely missed: the outfit lies exactly on the body in all 24 frames, and what the trial fixed is kept.

- `node .runs/executor-3/verify.mjs`: 0 outfit pixels outside the body, 0 on an outline or an eye, in all four sheets; each finished file holds only the chunks IHDR, IDAT, IEND.
- The drawing tool lists each skin pixel under the head that no part claims. The first pass left 13 (seen as bare spots on the tunic); all were corrected and the last pass lists none. I looked at every frame at 10x.
- Against the three frames of the accepted trial, moved by the shift: idle 0 differs in 8 of 329 pixels, collect 3 in 16 of 264, death 7 in 38 of 291. See Choices.

Walk: the change alters no behaviour a user sees, since no code of the game names the files yet; they are only copied by the build.

## For the merge request

All in `.runs/executor-3/pictures/`, on a plain snow colour:

- `craftsman-and-mage-{idle,run,bend,death}-2x.png` and `-4x.png`: the craftsman's frames first, the mage's of the same sheet after them.
- `cap-original-green-dark-2x.png` and `-4x.png`: four poses; row 1 the committed brown cap, row 2 a cap in the tunic's green, row 3 a cap in the dark brown `#5a3d23`. **Known weak point:** the brown cap blends with the face and the figure reads as bald. In my view the green one reads best as a cap. Rows 2 and 3 use colours the layers already hold and are not committed.

## Choices

- **Both hands are skin.** The trial coloured by bands of rows, which left the near hand green in idle and in death. The task says skin of head and hands, and in running both hands are plainly seen. Rejected: the trial's pixels unchanged. Cost if wrong: a few pixels a frame.
- **Parts follow the limbs in the crouch and the fall.** The trial's bands cut an arm into tunic, belt and trousers; here a sleeve stays green to the wrist. The cap has three rows in every frame (the trial's death frame had two), so that it does not change height. The colours are the trial's own, unchanged.
- **The belt stays where the trial has it,** at the hem of the tunic, one row, dark; it reads weakly. Rejected: a belt at the waist, which would read better but departs from the accepted sample.
- **The shift puts the lowest pixel of each frame on row 63,** as in all 20 frames of the mage's four sheets: idle and bend 16; run 17, 16, 16, 18, 17, 17; death 16, 16, 16, 14, 15, 15, 9, 10. Across it is 0: the standing figure is centred on column 32, as the mage's is. In running this takes out the pack's small rise of the whole body in the air; D-271 names a frame above the line as a violation. In the two lying frames the lowest pixel is the hanging hand, as in the trial, so the legs lie a few rows above the line.
- **One test beyond the plan:** the line of feet in every frame, holding a sentence of D-271. Cost if wrong: one test.
- **The outfit was drawn from a hand-made map of parts for each frame** (`.runs/executor-3/outfit.mjs`), not in the skill's letter grids; the outline stays the body's. It writes the committed layers again: `node .runs/executor-3/outfit.mjs`, then the join.

## Part map (Foundation entries, row 9)

`browser-view`, *Files*, gains `assets/sprite-sources/**`: it claims the four outfit layers and takes no file from another part. *Trust boundary* is unchanged (spec, decision 7).

## Mismatches

- In the handoff "Foundation entries, row 9" is the part-map row, while "row 9" of *Settlements to record* is the frames of work. I read the plan's row 9 as the pattern of the map; both are met.
- The rationale of D-271 says "about twenty-six frames" of outfit; there are 24. An estimate in a rationale, left alone.

## Other places that state what changed

Searched with `git ls-files -z -- ':!.the-way' | xargs -0 rg -Un "sprite-sources|assets/sprites/\*\*|mage-bend\.png|craftsman"`. Changed: `README.md`, `tests/view/icons.test.mjs`, `foundations/part_map.md`. Only named, outside my *Change*: `guidelines/testing.md:416` says of `tests/craftsman-sprites.test.mjs` that it runs the command and reads its arguments; it now also reads the picture files of the repository. The level (integration test) stays right. No code was taken over.

## Reaches beyond the dispatch

- `.the-way/elements/part-map/skill/decide_entry.md` and `write.md`, `.the-way/elements/common/way_of_working.md` (its first 200 lines), and by search passages of the part-map and decisions templates: the method of the map's entry and the form of the line `decision:`.
- `src/browser/sim/data/scene.ts` by search, for the mage's sheets; `scripts/static-files.mjs`, `Dockerfile`, `.dockerignore` by search, to see that no build reads `assets/sprite-sources/`.

## Working copies

- `.runs/craftsman-body/`: the four body strips, cut with 0 differing pixels, left as the handoff asks; ignored by git.
- `.runs/executor-3/`: left in place, with `pictures/`, `outfit.mjs` (the drawing), `view.mjs` (the comparison pictures) and `verify.mjs` (the own-work check). The temporary previews, the layers of the two other caps and the broken copy were removed.

## Unread material

`foundations/part_map.md`: read lines 1-32, not the whole map its skill asks for. `.the-way/elements/part-map/template.md`, `.the-way/elements/common/rules.md` and the element's examples: not read whole, the template only in the passages found by search. Everything else the dispatch names was read whole.

## Searches not found or unclear

none

## Problems

none

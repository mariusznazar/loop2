FAIL 7903f9bfad6284111c9338d5e341c64a342aa078

Review of the fix, range `826de63a..7903f9bf`. The blocking finding of the first review is fixed. The fix brings one new Important finding.

## Critical

None.

## Important

1. **D-446 no longer guards that a character's picture shows its own archetype, and no test holds that.** New in the fix, commit `7903f9bf` (Minor 3); no slice.
   - Place: `foundations/decisions.md`, *Verification* of D-446.
   - What: the fix removed the pair "the picture of the craftsman cut from the frames of its own figure once that archetype has them" and "the picture of one archetype standing at a character of another". Both stood in the base, `8f9d9abf`. The list of unchecked parts does not name the part either, so the entry now says that a test holds it.
   - Evidence: in a built working copy I made `character-portrait.js`, `character-figure.js` and `camp.js` draw `elementalMage` for every character. A craftsman then stands as the mage on its card on Siedziba, in the picture band, in the header card of Postać, among the slots and on the tile of the send card. All of `tests/view/*.test.mjs` still pass: 4094 of 4094, exit 0. Each place changed alone, the send card's tile excepted, passes in the 56 files that touch these screens. `standing-figure.test.mjs` covers the craftsman only in the shared part, not what the screens give it.
   - Why Important: a change that leaves a part with no invariant, no test and no pair of examples, where the base gave it a pair, is Important (WAY-419).
   - The same gap touches the pairs removed from D-550 ("a new archetype whose layer files of standing are the same files for the scene, the picture band and the screen Postać") and from D-445. The tests given for them draw the mage alone. D-540 keeps its pair for the craftsman in the picture band, so that place stays guarded.
   - Repair: one case with a craftsman in each of the picture band, the card on Siedziba, the header card and the slots, asserting the `craftsman-*` files, with `decision:` lines of D-446, D-445 and D-550. Or put the pairs back and name the part as unchecked. The test is the better repair: the behaviour is what the player sees and the helper `drawnPictures` is there.

## The findings of the file

| Finding | Verdict | Evidence |
|---|---|---|
| Important 1, path of `parts.json` | **fixed** | both copies name both files in full and are equal; `check_instructions.py`: 0 error, 0 warn |
| Minor 1, third listing of the layers | **fixed** | `standingHrefs` uses `layersOfArchetype`; standing-figure tests pass |
| Minor 2, "idle sheet" in D-445 and D-389 | **fixed** | both speak of the frames of standing; the quotation in the test follows; the meaning is the same |
| Minor 3, *Verification* that under-claims | **fixed, but went too far** in D-446, D-445 and D-550: Important 1 above | the removals in D-322, D-389, D-539 and D-540 have tests behind them, which I read |
| Minor 4, a worn layer named `bend` | **fixed** | with the refusal taken out, the new case fails, and no other |
| Minor 5, hem of the craftsman's leather kaftan | **contested, withdrawn** | see below |
| Minor 6, the craftsman's shield | **contested, withdrawn as a defect of the repository** | see below |
| Minor 7, pictures of the other character | **fixed** | with the craftsman given the mage's layers, the test fails: "fiberCap has no picture of its own on the craftsman: mage-fiber-cap.png" |
| Minor 8, repeated set-up | **fixed** | `tests/sim/attack-fixture.mjs` serves the three files; the preconditions stay; the mutation run gives the same result as before |
| Minor 9, `scene-memory.ts` at 796 of 800 | **contested, withdrawn** | it was a note of growth; no rule asks for a split below the threshold |
| Minor 10, names no longer true in tests | **fixed** | no label of a removed sheet is left in a comparison; what the search finds are files that exist, the list of obsolete files, a made-up gap and creatures, which have sheets |
| Minor 11, comments of the tokens | **fixed** | "shift of the strip", the tile's two as well; the comment on the fire was right already |
| Minor 12, gaps in the walks of slices 8 and 9 | **withdrawn** | slice 23's walk closed them; nothing in the repository to change |

- **Minor 5.** I ran the author's probe. Two outline pixels stand in row 51 of the last death frame, at columns 472 and 473, and come from the upright torso's own hem. The fibre kaftan and the starting tunic reach one row higher. The author is right that taking them away would change the standing outline. One difference remains: in the other two the row runs on to the body, and in the leather kaftan these two pixels stand alone with four clear columns beside them. That is for the human's eye, not a defect.
- **Minor 6.** The task puts the shield on the far forearm at its depth, so a lying body covers it. The request should show it to the human, and must not say he chose a hidden shield.

## Minor, new in the fix

1. `scripts/mage-materials.mjs`, `wornOf`: a worn name that ends in `-parts`, such as `body-parts`, would still be written over another layer's parts file. The author names it too. No item has such a name.

## Declined to judge

- The look of the hem and of the shield: the human's.

## Checks

Those in a working copy ran on `7903f9bf`.

| Command or method | Result |
|---|---|
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0 |
| `npm run build` | exit 0 |
| `node --test` on the changed test files and craftsman-sprites, standing-figure, character-parts, scene-archetype | exit 0, 581 passed, 0 failed |
| ESLint and `prettier --check` on the changed files | exit 0; clean |
| `node tests/quality/eslint-size-rules.mjs` | 0 over a threshold in 973 files |
| StrykerJS, narrowed list of 13 test files, the ranges of the first review, since the fix moves the set-up of simulation tests | 245 of 269 killed or timed out; the same 24 places left as before |
| Eight changes by hand in the built views | the five fixed archetypes pass (Important 1); a bare picture on the Siedziba card, a bare one on the send card and a moving picture are each caught |
| All `tests/view/*.test.mjs` with the archetype fixed in three places | exit 0, 4094 passed: the evidence of Important 1 |
| `reports/progression-826de63a.txt`, the orchestrator's run, read in part | its closing line: 29 maps checked, none failed. The fix touches no source of the simulation and no program of the balance |

Not run: `npm test` whole (left to CI); the Python tests of `tests/quality`, which the author reports as passed; a browser.

## Checks longer than 15 minutes

None.

## Reaches beyond the dispatch

The *Verification* of the seven entries at `8f9d9abf`, to see which pairs the base had. Nothing else.

## Working copies

`.runs/review-whole-2/`, a detached worktree of `7903f9bf`, made twice, each time with a link to the reviewed worktree's `node_modules`. Removed: the link first, then the worktree, `git worktree prune` and the directory. `node_modules` still has 274 entries, and `git status` of the reviewed worktree is clean.

## Unread material

- `reports/progression-826de63a.txt`: its head and its closing line only.
- Otherwise none.

## Searches not found or unclear

- No test of a craftsman in a picture of Siedziba or Postać (Important 1).

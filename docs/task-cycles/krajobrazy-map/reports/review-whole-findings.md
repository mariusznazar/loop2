# Findings of the review of the whole change (97afd0d5), in the reviewer's words

The blocking finding first, then the Minor ones.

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

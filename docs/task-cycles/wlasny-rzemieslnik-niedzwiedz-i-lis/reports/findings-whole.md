# Findings of the review of the whole change (ebc661ab), in the reviewer's words

## Important

**1. The check of the product's instruction files gives three warnings on the head.**
- Place: `guidelines/styleguide-browser-view.md:1571`, `.claude/skills/loop2-scene-art/SKILL.md:162`
  and `.agents/skills/loop2-scene-art/SKILL.md:162`. Each names `assets/sprite-sources/mage/`, which
  does not exist on this branch.
- Why it matters: agents are sent to a directory that is not there. `whole_change.md` makes any warning
  of this check Important and within scope, without comparing with the base; I follow that rule.
- Evidence: `python -B .the-way/instruction-files/check_instructions.py`, exit 0, 3 WARN `dead-path`.
- Comes from: no slice. The lines came with `2b5ba7a0`, task 4's text commit merged below this range.
- Remedy: join the newer head of `task/wlasny-mag-i-wilk`, which has the directory; there (`a41535c3`)
  the check gives no warning. No drawing changes for it. A trial merge with `5761feb9` conflicts only in
  `README.md`, `foundations/part_map.md` and `guidelines/testing.md`. Do not edit the text here, since it
  becomes true with that merge.
- Contradiction: no

## Minor

New in this review:

1. **Craftsman 3 lies with his arm as a raised block, as craftsman 1 did before the correction.**
   `craftsman-3/frames.json`, `death` 7 and 8; both variants. The near arm covers lines 50 to 54, while the
   torso starts at line 54 and the head at 52. The arm sits on the body with a square end. Craftsman 1 was
   corrected for this (now 2 and 4 lines over the torso, with the head over the shoulder end). It matters
   because this frame stays on the screen after a death, and the human compares the three. The walk judged
   it readable, and so do I. Remedy: shift the arm down and draw the head over it, as in `ebc661ab`.
   Craftsman 2 has the arm 4 lines over the torso too, but as a thin bar level with the head. (Slice 4.)
2. **`scripts/craftsman-variants.mjs` repeats code of `scripts/mage-sprites.mjs`.** `labelsOf`, `VARIANTS`,
   `FRAME`, the body of `makeVariants` and the write loop, about 70 of 132 lines. On purpose: task 4 was
   rewriting that file. Task 4's version no longer walks labels, so after the merge the repeat is mostly
   gone; what is left is judged in phase 2. (Slice 1.)
3. **The first comment of `scripts/mage-materials.mjs` is no longer whole.** It says the module reads "the
   materials of one mage ... for `scripts/mage-sprites.mjs`"; it now serves the craftsman too. The file was
   closed to this task; correct it after the merge with task 4. (Slice 1.)
4. **The new row of `guidelines/coding-node-script.md` is one character wider than its column**, so
   Prettier would realign the table. No check covers Markdown. (Slice 1.)

Carried from the slice reviews. I looked at each again and grade each Minor, within the task:

5. Craftsmen 1 and 2, kaftan, `death` 1 and 2: "the sleeve of the folded arm covers the near hand point"
   (`craftsman-1/kaftan.png`, `craftsman-2/kaftan.png`, cell `nearArm`/`folded`). Confirmed by layer; craftsman
   3 is clear. The point is still on the fist of the body. Worth correcting before task 9 uses the pose.
6. Craftsman 2, `bend` 3 and 5: "two trouser pixels stick out beside the clothes at the waist"
   (`craftsman-2/frames.json`, `nearLeg` shift `[-1, -2]`).
7. All three craftsmen, `death` 6 to 7: "the near arm jumps", and the back becomes the front in one frame. The
   correction of craftsman 1 did not change this (41,58 to 26,52).
8. Craftsman 3, `idle`: "about three heads high, where *Goal* and `style.md` ask for about four". Craftsmen 1 and 2
   are close to three as well (12 of 32 and 11 of 33 lines), so the three agree. None reads as a child.
9. Craftsman 3, `idle`: "little of the near trouser leg shows while standing".
10. Bears 1 to 3, `bite` 1, also `death` 0 or 1 of bears 1 and 2: "teeth are scattered over a closed muzzle".
    Seen: loose white dots and no line of the mouth.
11. Bears 1 and 3, `run` 0: "the legs merge in the gathered frame of the gallop".
12. Bears: "the three gallops share one order of phases".
13. Foxes 2 and 3, `run` and `death`: "blunt tail tips in motion", clearest in fox 2 `run` 0 and 1.
14. Fox 1, `bite` 2: "the open jaw of fox 1 is weak".
15. Foxes: "single clear pixels inside the figures", as in wolf 3.


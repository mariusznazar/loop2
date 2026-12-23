FAIL ebc661abf5d25935c76affe4ef1debefad6c1f76

# reviewer-whole: the whole change, phase 1

Range `2b5ba7a0..ebc661ab`, 11 commits, 81 files. HEAD of the reviewed worktree is the given head.

The one blocking finding is about a text on the base, not about the drawings or the script. The
review found no blocking fault in any of the twelve variants, in slice 1 or in the correction.

## Critical

None.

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

## Out of scope

None. The slice reviews listed none either.

## What the handoff asked to judge

- **Not traced.** I did not draw the variants. Beside today's craftsman, bear and fox, no head, back, limb or
  tail follows today's outline. Standing silhouettes at the best shift share 0.67, 0.75 and 0.77 of their
  joint area with today's craftsman and 0.70 each with mage 2, as upright figures of one size do. The slice
  reviews compared every frame and found no shared colours with today's figures; I rely on them for that.
- **The three craftsmen against each other.** Standing overlap: 1 and 2 0.78, 1 and 3 0.73, 2 and 3 0.78; in the
  kaftan 0.80, 0.73 and 0.80. They differ by build and head: a broad square body, a tall narrow one with a
  peaked cap, a short stooped one with a tail of hair. In the kaftan 1 and 2 are told apart by width and cap.
  They share the recipe of the motions, as figures built from common parts should. Styles agree; no hand
  stands out.
- **From mage 2 and today's craftsman:** no brim, pointed hat or cape; no large round head.
- **Animals.** Bears: hump and low head; level heavy block; long legs and raised head. Foxes: ruff and level
  tail; tall ears and raised tail; low head and large hanging tail. Bear, fox and wolf 3 are told apart at a
  glance by mass, tail and muzzle. The nearest pair is fox 3 and wolf 3; the low thin head and colour part them.
- **What the human rejected.** No animal reads as another kind; bear 1's bare outline leans a little to a boar, but
  the drawing does not. Every figure reads on snow and on dark. None is childish.
- **Room for gear, in standing, running, bending and dying, for all three.** Cap: gear place `head`, over bare hair.
  Leggings: gear place `legs`; little of the far leg shows kneeling or lying. Carrier: behind the torso, turning
  with it; craftsman 3's hair tail would lie over its top. Shield and weapon: the two hand points. The far hand is
  hidden in `run` 3 and lies under the head at the end of `death`, so a thing there shows only past the body. The
  clear space in the cells is taken from the slice reviews.
- **Hand points.** All lie on the body's fist. Cloth covers the point only in finding 5; elsewhere another part of the
  body passes in front.
- **Under the kaftan.** By layer, in all 72 frames: no pixel of the starting clothes of torso or arms, and none of the
  bare torso. Headband, felt cap, hair tie and trousers are still there.
- **Slice 1.** The command does what *To do* 3 and 4 need, and its refusals are tested. The test fails when the kaftan
  is left out of the join. The part-map sentence says what the code does. The own-work check named the right
  weak point. Departing from the plan (a command of its own) was the orchestrator's choice and is sound: the
  same command and test pass on task 4's rewritten script. No reserved choice is taken.
- **The correction `ebc661ab`.** It changes only `death` 7 and 8 of craftsman 1. The arm no longer reads as a crate; the
  numbers in the report are right; the near hand point is visible in both frames and variants. It was not looked
  at on the drawings page; I judged enlarged stills.
- **Slice 7** has a case and a verdict for each requirement left to it, and gives the reason night stayed unchecked.

## The task

*To do* 1 to 4 are met by the commits. Of *To do* 5, the request and the stop are the orchestrator's; the request must
say that no variant was seen by night. *To do* 6 to 15, all rows of *Settlements to record* and the projected
decisions belong to phase 2, as the plan says.

## Structure

New files: the script 132 lines, its test 231. No existing code file changed, so no function or file grew. The
test of the size rule passes on the head. I did not run it on the base: it passes on the head, so nothing was
pushed over a threshold. No screenshot is among the commits.

## Declined to judge

- D-539 says the layers of the craftsman lie in `craftsman/`, while the new ones lie in `craftsman-<label>/`: it speaks of
  the layers of a finished sprite file; the variants are not one yet, and phase 2 changes the entry.
- D-271 still describes today's craftsman: he stays in the game until the choice.
- Which variant is best: only the human chooses.

## Checks

- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 3 warnings (finding 1). In the worktree of
  `task/wlasny-mag-i-wilk` at `a41535c3`: exit 0, no warning.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B .the-way/task-cycle/change_file_sizes.py 2b5ba7a0 ebc661ab`: read.
- `node --test --test-concurrency=3`, one file at a time: `craftsman-variants` 8 of 8, `drawing-variants` 16 of 16,
  `mage-sprites` 32 of 32, `craftsman-sprites` 18 of 18.
- `test_node_script_rules.py` OK with its one expected failure; `test_sprite_file_content.py` OK, 4 cases;
  `test_function_and_file_size.py` OK, 2 cases.
- ESLint on the script and its test: exit 0. Prettier on them and on the materials' JSON: passed.
- In a worktree of the head: `node scripts/craftsman-variants.mjs`, then `git status --short`: nothing listed.
- In the same worktree, the kaftan taken out of `VARIANTS`: 2 of 8 cases fail, as they should.
- On `5761feb9` of task 4, with this change's script, test and assets laid over it: 8 of 8 pass.
- Own script with `readDrawingVariants`: all 12 variants accepted, frames 64 x 64, sinks 4 and 16. All craftsman
  frames end on line 63 inside columns 1 to 62; `run` and `bend` stay below line 29.
- `reviewer-2-probe.mjs` on the head, for the corrected frames.
- Own enlarged pictures of every motion of the twelve variants, silhouettes, snow and dark: looked at.
- Trust boundary: crafted files were refused in the slice reviews; I repeated only the committed tests of it.
- Not run: the full `npm test` and any product gate, by the handoff; the drawings page in a browser; night.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `task/wlasny-mag-i-wilk` at `5761feb9` and `a41535c3`: whether finding 1 goes away and whether the script survives.
- `cycle.md`, its end: why slice 1 departed from the plan.

## Working copies

`.runs/reviewer-whole/` held a worktree, scripts, the decision index and pictures. The worktree and the directory were
removed.

## Unread material

Decisions of the index read whole: 0 of the 55 listed in full; their binding sentences were read. Of D-539, D-601, D-415
and D-540 the verification, rationale and rejected ways were read too, some lines cut. D-271, which the task names,
was read only in its binding sentences.

- `guidelines/styleguide-browser-view.md`: not read whole; the file did not fit in my context. Read: lines 1 to 202 and
  the section on the style of the mage and the wolf.
- `guidelines/coding.md`, `guidelines/coding-node-script.md`, `guidelines/testing.md`: whole.
- `foundations/part_map.md`: the entries of browser-view, build-tools and agent-workflow. Of the invariants only
  sprite-file-content was read; the glossary was not.
- Reports of executors 3 to 6 and of the planner: not read, since those slices had reviews of their own.
- `task-4-spec.md`: lines 20 to 200 read, decision 8 among them; its opening and its section on foundation entries
  were not.

## Searches not found or unclear

None.

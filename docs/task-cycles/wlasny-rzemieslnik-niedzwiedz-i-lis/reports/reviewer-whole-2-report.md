PASS eb559dbfd06ecd44739cb70cc9337b3739768ed7

# Review of the whole change, phase 2 (range origin/main 1e83181b...eb559dbf)

Critical: none. Important: none. Minor: 7. Out of scope: 1.

**The premise of the finding already decided is wrong.** The mushroom is not drawn over the fox. It is
drawn behind it, and the fox's muzzle merges with the cap by colour. A fix of the drawing order would
change nothing. Read finding 1 before the fix is dispatched.

## Minor

1. **The mushroom behind fox 1's muzzle makes the muzzle hard to read in a fight at the clearing.**
   Place: `src/browser/sim/data/scene.ts`, `SCENE_PROPS.mushroom` (x 192), with the fox's frame at x 191.
   From no slice: the props came with main, the drawing with slice 3.
   - *Order.* `sceneAt` in `src/browser/view/scene-timeline.ts` lists props, fire, dust, creature, met
     figure, character, cloud, "from the lowest to the topmost". `stage-things.ts` draws in that order with
     no depth test, and line 1858 of the styleguide says the same. The author's own picture agrees: the
     muzzle and the open mouth lie over the cap. No pixel of the fox is covered by a prop.
   - *What is wrong.* The cap and the stem show in front of and under the muzzle in nearly the fox's own
     orange and cream, so the outline of the head is lost. The fox hides 26 % of the mushroom standing and
     22 to 45 % biting. The old fox hid 7 to 10 % and was paler, so this change made it worse.
   - *Why Minor.* The fox stays recognisable by ears, body and tail, and no choice of the player rests on
     its muzzle.
   - *Smallest mend: let the mushroom and the herb change places.* Mushroom: `place` x 233, y 132,
     `mageAt` 191, `mageFaces` "right". Herb: `place` x 192, y 130, `mageAt` 187, `mageFaces` "left". Both
     files are 16 wide. The purple and green herb stands apart from the fox's orange and from the wolf's
     grey, and a character gathering one of the two still hides 0 % of the other. No drawing and no code
     changes. With it go the two constants `MAGE_AT_MUSHROOM` and `MAGE_AT_HERB` in
     `tests/view/scene-picture.test.mjs:76-77` and the order of the props in the comment over
     `SCENE_PROPS`. Tried in a working copy: `scene-props` passes, `scene-picture` fails 2 cases, as those
     constants pin the old places. The other view tests were not run with the swap.
     Pictures: `reports/reviewer-whole-2-fox-now.png`, `reviewer-whole-2-fox-before.png`,
     `reviewer-whole-2-fox-swapped.png`, `reviewer-whole-2-wolf-swapped.png`.
   - *Way not advised:* the mushroom moved right by 14 (x 206, `mageAt` 201). It clears the head, but then
     a mage at the mushroom hides 43 to 52 % of the herb, and one at the herb 40 to 60 % of the mushroom,
     where both are 0 % today. The same file fails 2 cases.
   - *Other props and creatures.* A creature stands over a prop on every map with an attacker; a prop never
     covers a creature. Share of the prop hidden, standing and biting:

     | Place of the character | Creature and prop |
     |---|---|
     | clearing | wolf: mushroom 39-77 %, herb 78-93 %; fox: mushroom 22-45 %, herb 54-74 %; any creature: bush 0-1 % |
     | right edge, creature on the left | bear: bush 100 % (old bear 79-82 %); wolf: bush 37-56 %, herb 74-94 %; fox: bush 23-48 %, herb 49-70 % |
     | at the fibre | sticks: wolf 82-100 %, bear 92-100 % (old 21-51 %), fox 65-100 % (old 77 %) |
     | at the moss | sticks: wolf 41-78 %, bear 17-59 %, fox 36-51 % |
     | at the sticks | stone: wolf 95-100 % (Zbocze and its rungs); sticks: 0-42 % |
     | at the mushroom or the herb | bush: 24-52 %; herb: 2-61 % |
     | at the bush or the stone | the prop itself: bush 0-11 %, stone 4-39 % |

     The wolf's numbers are the same on main. The wolf's muzzle also stands over the mushroom (Las — wataha,
     Zbocze and their rungs), but grey on red stays readable. The fox meets the mushroom only on Las — jar
     and its two rungs. I looked at pictures of the fox and the wolf at the clearing only; for the rest I
     have the numbers, which say how much is hidden and not whether colours merge. No prop leaves the
     scene: it is whole again after the fight.
2. **A test comment tells the history of the change.** `tests/view/scene-timeline-moments.test.mjs:536-537`:
   "a smaller figure than the one before it". `### Comments` of `guidelines/coding.md` leaves history to
   git. Drop that clause. (Slice 5.)
3. **`README.md:32`, the list of own drawings closes twice:** "; and the fox, ...; and the things to
   gather". Drop the first "and". Kept from the review of the merge; confirmed.
4. **`guidelines/styleguide-browser-view.md`, "The style of the mage and of the wolf": "z tych dwóch
   rysunków"** follows sentences that name five figures. Write "z rysunków maga i wilka". Kept from the
   review of slice 2.3; confirmed. (Slice 3.)
5. **Same section: the bear is named as standing "w tym stylu"** while its *Good* says "bez czarnej linii
   wokół figury", and most of bear 2's edge is near-black. A later author may copy that edge. The drawing
   stays; a word that the bear's edge is darker than the wolf's is enough. Kept from the review of slice
   2.3; I rely on its measurement of the edge. (Slice 3.)
6. **Same section: it says where the mage's materials lie and which script joins them, but not the
   craftsman's**, though it now names him among the figures of the game.
   `assets/sprite-sources/craftsman/` and `node scripts/craftsman-sprites.mjs` belong beside them. The
   skill `loop2-scene-art` does say it. (Slice 3.)
7. **`makeSprites` of `scripts/craftsman-sprites.mjs` repeats that of `scripts/mage-sprites.mjs`**, about
   ten lines that differ in the name of the figure. The deliberate repeats listed in
   `guidelines/coding-node-script.md` cover the frame of a command, not this. One exported function that
   takes the figure's name would serve both. It can wait for the next change of these scripts. Below the
   threshold of size. (Slice 2.)

## Out of scope

1. **The task and D-316 disagree on a beaten creature.** *To do* 9 says beaten animals "leżą pokonani na
   ostatnim obrazie odkrycia albo rozwiązania mapy". D-316 says a defeated creature "falls where it stood
   and is gone", and the code and its test follow D-316. The change did not cause this and rightly left it.
   The task's sentence rests on a wording of D-316 projected by the definition, which has not entered the
   foundation. Name it in the request.

## The task, item by item

- *To do* 1 to 5: phase 1, reviewed whole and corrected. The human's words stand in `choice.md`.
- 6: the chosen are in. All twelve sheets equal, blob for blob, the variants at 7fc95db4 that the human
  saw. No variant is left. The kaftan stays in `assets/sprite-sources/craftsman/`.
- 7 and 15: nothing to add. `figures.ts`, `movements.ts` and `figure-parts.ts` are not on this branch, and
  slice 6 rightly stayed unmade. There is no map with night.
- 8: file names, sizes and frame counts are the same, so each place takes the new files. The walk of slice
  2 covers every place.
- 9: met for running in, fighting, falling, running off and standing by the dead, apart from the sentence
  above.
- 10: the glow boxes are the new figure's. The files and numbers of the mage and the wolf are untouched.
  Finding 1 is what is left.
- 11, 12 and 14: old materials, script, tests, pack, credit and facts are gone. My own search for the old
  words found no stale text outside the withdrawn identifiers.
- 13 and *Settlements to record*: all five rows stand, in D-539, D-271, the styleguide's sentence on
  silhouette, D-640 and D-415. The *Rationale* of D-415 keeps apart what the human confirmed and what the
  adviser answered.
- Acceptance criteria: the request must carry the human's words with their date, which is the
  orchestrator's to do.

## Slices without a review of their own

- **Slice 1:** the entries say what the code does. Its concern that *Verification* of D-539 named one script
  was closed in slice 2.
- **Slice 4:** the credit, the tables and the texts agree. Its report shows the tests failing before the
  texts followed.
- **Slice 5:** the numbers follow the measured figure and the comments are true. Its own-work check fits. Its
  concern on the mushroom describes the order wrongly (finding 1); the report says the order was not
  looked at.
- The walks give a verdict or a reason for each case. Two stay unseen in the game: the met craftsman
  running off as motion, and a mage beside the bear and the fox. Automatic tests hold the first.

## Structure

`scripts/craftsman-sprites.mjs` went from 175 to 56 lines, its test from 335 to 210, `scene.ts` from 454 to
451, `credits.ts` from 397 to 383. No file or function stands over a threshold on the base or the head, and
no code was moved because of one. Nothing is left without a user but the kaftan, which the task keeps. No
screenshot is among the commits. No reserved choice is taken.

Changed invariant tests: those of `sprite-credits` in `tests/view/icons.test.mjs`, from three packs to two,
as the task asks.

## Declined to judge

- The merits of the three drawings, flaws included: the human's choice (Q10).
- The look and the places of the props as main brought them, beyond finding 1.
- The badge of an action sticking out at the right edge: view code this change does not touch.

## Checks

On the head, in the reviewed worktree:

- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors (exit code not captured).
- `python -B .the-way/task-cycle/change_file_sizes.py origin/main eb559dbf`: read.
- `git diff --check origin/main...eb559dbf`: exit 0, no output.

In a worktree of eb559dbf after `node scripts/build.mjs`, one file at a time, each exit 0 with 0 failed:

- `tests/craftsman-sprites` 7, `mage-sprites` 33, `drawing-variants` 18.
- In `tests/view/`: `icons` 51, `icon-credits` 3, `scene-props` 6, `scene-picture` 82, `scene-pictures` 8,
  `scene-timeline` 31, `scene-timeline-effects` 33, `scene-timeline-moments` 26, `scene-archetype` 8,
  `camp-picture` 7, `character-screen` 47, `drawings-list` 15, `drawings-page` 11.
- `test_function_and_file_size.py`, `test_node_script_rules.py` (1 expected failure),
  `test_sprite_file_content.py` and `test_loop2_scene_art_skill.py`: OK there and in a worktree of
  origin/main. The failure of the size test that slice 2 reported does not show on either.
- `node scripts/craftsman-sprites.mjs`: no change in `git status`; with an argument, exit 2 and the usage line.
- ESLint on the changed code files, `node scripts/build.mjs --check`, `node scripts/drawings.mjs --build-only`:
  exit 0. Prettier on those files, `README.md` and `coding-node-script.md`: passed. The two copies of the
  skill are the same.
- `reports/reviewer-whole-2-overlap.mjs <built worktree>` on the head and on the base: the numbers of
  finding 1.
- `reports/reviewer-whole-2-compose.mjs`: the pictures of finding 1, composed from the game's data in the
  timeline's order on a flat ground, without the scene's light.

Not run:

- `npm test` with no file: the handoff forbids it.
- My own look in a browser: I rely on the walks and the author's picture.
- Crafted files at the trust boundary: done in the reviews of slices 2 and 3. I repeated only the permanent
  test.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/view/stage-things.ts`, `scene-timeline.ts`, `scene-fight.ts` and
  `src/browser/sim/data/maps.ts`, in passages: the order and the places behind finding 1.
- origin/main in a worktree: the same overlaps before the change.

## Working copies

`.runs/reviewer-whole-2/` held the worktrees `wt` and `base`, their links to `node_modules`, scripts and
pictures. The links were removed first, then the worktrees and the directory. Two scripts and four pictures
are kept in `reports/` under `reviewer-whole-2-`.

## Unread material

Decisions of the index read whole: 5 of the 58 listed in full (D-273, D-389, D-540, D-601, D-720), and 2 of
those listed by heading (D-425, D-554). The binding sentences of all 58 and the headings of the other 452
were read. Of the four decisions the change writes, D-539 and D-640 were read as the diff shows them, which
is all but unchanged lines; D-271 and D-415 in their binding sentences and in the diff. D-316, which bears on
the change, was read up to part of its *Rationale*.

- `guidelines/testing.md`: lines 21-175 and 388-425 and the diff; not whole, for its size.
- `guidelines/styleguide-browser-view.md`: lines 1590-1720 and the diff; not whole, for its size.
- `guidelines/coding-browser-module.md`: about the first 14,000 of its 35,000 bytes. The change alters one
  file of that kind, `credits.ts`, by removal and a comment.
- `guidelines/coding.md`, `coding-node-script.md`, `coding-content-data.md`: whole.
- The part map: only the entries browser-view and build-tools. Invariants: six read, not every one of the
  touched parts. The glossary: its headings searched only.
- Reports of phase 1 other than that of the review of the whole: not read.

## Searches not found or unclear

- The handoff says the mushroom covers the fox's head; the code and the picture show the opposite (finding 1).

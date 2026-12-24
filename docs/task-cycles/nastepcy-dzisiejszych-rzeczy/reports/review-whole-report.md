PASS 458ed7c0d2f40c493a326aee1121ac6a8342f153

Review of the whole change, range `6f6a61a5..458ed7c0`, part one of the task (items 1 to 4 of "To do"). This report chooses, ranks and recommends no variant.

## Findings

**Critical:** none.

**Important:** none.

**Minor:** none.

**Out of scope:** none.

## The fifteen variants against today's pictures

I drew none of them. **No variant is redrawn from today's picture of the same thing, cut from it or recoloured from it.**

How it was compared: each frame of each variant was laid over each frame of today's picture at every shift up to 14 px, also mirrored (`review-whole-probe/compare.mjs`, output in `compare.txt`), and both were looked at enlarged side by side.

- "Outline" is the largest share of common area at any shift.
- "Light and dark" is the largest correlation of the luminance of the common pixels; a recoloured copy would come near 1.
- Pixels of the same colour at any shift: 0 for all fifteen. Colours shared with today's picture: 0 for all fifteen. No colour of a variant stands in any file of `assets/sprites/` either, so none is cut from another picture of the game.

| Thing | Label | Outline | Light and dark | Seen | Redrawn, cut or recoloured |
|---|---|---|---|---|---|
| sticks | 1 | 0.58 | 0.16 | separate crossed sticks; today one flat heap with a ragged black edge | no |
| sticks | 2 | 0.53 | 0.26 | one branch with forks; today has no single branch | no |
| sticks | 3 | 0.72 | 0.26 | a corded bundle with cut ends; today has neither cord nor ends | no |
| bush | 1 | 0.90 | 0.45 | see below | no |
| bush | 2 | 0.77 | 0.17 | bare branches from a root with bunches; today a closed mass with no stem | no |
| bush | 3 | 0.80 | 0.39 | three heads on stems; today a closed mass with no stem | no |
| moss | 1 | 0.59 | 0.33 | a cushion with stalks; today a small forked tuft | no |
| moss | 2 | 0.52 | 0.53 | a lobed mat; today a small forked tuft | no |
| moss | 3 | 0.48 | 0.36 | upright shoots on a base; today a small forked tuft | no |
| dust | 1 | 0.85 | 0.63 | balls that rise and part upward; today three lumps that shrink in place | no |
| dust | 2 | 0.66 | 0.63 | a low roll that parts to both sides | no |
| dust | 3 | 0.65 | 0.60 | puffs over a mound, with clods | no |
| campfire | 1 | 0.67 | 0.30 | a closed ring of round stones seen from above; today a heap of dark stones with loose ones round it | no |
| campfire | 2 | 0.52 | 0.26 | a cone of logs; today has none | no |
| campfire | 3 | 0.64 | 0.29 | logs laid square on slabs; today has none | no |

The bush with label 1 has the outline nearest to today's, because both are one round mass of 29 x 27 px that fills its frame. I laid the two out row by row as text (`overlay.mjs`): the edge runs differently in every part, today's large lumps of shade with their dark clefts are absent, and the leaves and berries follow no line of today's picture. The dust of label 1 is near in outline and in light because each is a rounded cloud lit from above; its balls, their number and their motion are others.

A second, independent proof: I ran the author's drawing script again. It opens no picture, and its grids turned to PNG give all 18 committed files byte for byte. The pictures therefore come from the described strokes and lumps alone. The author did look at today's pictures before drawing, as the skill's step 6 tells; no pixel of them went in.

## What was checked against the task

- **Item 1.** Three of each, one still picture for the sticks, the bush and the moss; the dust runs from a full cloud to its last scraps in 8, 6 and 7 frames, so a miss of 300 ms holds (D-317). For all twelve frames of the campfires: the small flame adds no pixel, no colour and no change outside the flame; each removed flame pixel shows a stone, a log, the black of the pit or nothing, and never another flame colour.
- **Item 2.**
  - The variants of one thing differ in shape or build, as the table says, not in colour alone.
  - Size: at most 4 px from today's in either direction. With the centre kept, no two neighbouring things touch (`fit.mjs`); the sticks at 79 to 103 stand one pixel from the stone at 104. The lowest row of each prop, campfire and first dust frame is the row today's stands on.
  - Pixels are wholly clear or wholly opaque; no light, glow or shadow is drawn in.
  - Embers: my own count by the rule of the shader agrees with the author's in all twelve frames, 44 to 101 full and 13 to 18 small.
  - Extinguished: made from the first full frame by the grey of D-316 and looked at nine times enlarged; all three still read as a campfire.
  - The dust: seen at the sticks on four grounds, at every prop on five maps and in the fight with the wolf, the bear and the fox. The numbers show its body near the snow in brightness (1.13), so there the dark rim carries it. The author says this plainly, and D-415 sets no threshold and leaves the judgement to the maker.
- **Item 3.** On the page built from the head, all rows show `obecny`, `1`, `2`, `3`, with no gap and no console line; the full and small campfire and the dust move, the still things stand still.
- **Item 4.** Checked on the author's images, taken in the game, of twelve maps and of the slope and the ridge, three of the maps at night, and in the phone width. What the author names as not seen is stated; item 4 asks the request to name it.
- **Nothing beyond the task.** 24 new files, all below `assets/sprite-variants/things/`; no code, no test, no foundation entry, no screenshot. The PNG files are the variants themselves (D-601).
- **Foundation.** D-271, D-315, D-316, D-317, D-349, D-366, D-415, D-600, D-601 and D-720 kept; D-373 and D-389 are not reached, since the game does not change. No reserved choice is taken. No invariant test is changed.
- **Structure of the code.** No code in the range: six new files of one line each, no function reached.
- **Trust boundary.** The committed files pass the picture check. On a copy I put in ten crafted inputs: a text chunk, bytes after the end, markup named `.png`, oversized pixel data, a stray script, an unknown key, a label with markup, frames that do not divide the width, frames given as text, and a `__proto__` key. All ten were refused by name (`hostile.mjs`).
- **The author's own-work check** names the dust against the thing it stands at. That is where this change is weakest, and the check, a cloud laid at every prop in the game, would catch it; it did once. The walk agrees with the change: a player sees no difference.

## For the request, no findings

- In the extinguished state the flame of the first full frame stays as a light grey shape in all three campfires (its middle is grey 118 of 255, the lightest stone 100), while in today's the flame turns nearly black. This follows from D-316 and from the task, which keep the flame in the grey picture. The page shows it under "ognisko wygasłe".
- The author's sentence that each extinguished campfire "still shows its stones and wood" holds for label 1 mostly through the stones: 8 pixels of lit wood and 20 of its dark edge are left beside the flame.
- `task/krajobrazy-map` has moved from `35ebf785`, which the author checked last, to `382fcf4e`. The five commits between change no picture of `assets/`; one changes the warmth switch of the drawings page.

## Declined to judge

- The grey flame of an extinguished campfire: the game's rule (D-316) and the task keep it, and part one changes no code.
- The third variant cut at the right edge of the page in a window 1280 px wide: the page's code, which the task leaves unchanged.
- Items 5 to 11 of "To do", named by the handoff as later.
- Which variant suits the game: only the human chooses.

## Checks run

| Command or method | Result |
|---|---|
| `git diff --stat` and `git log` of the range, `git diff --check`, `git rev-parse HEAD` | 0; the head is the one given |
| `python -B .the-way/instruction-files/check_instructions.py` | 0: 0 errors, 0 warnings |
| `python -B .the-way/elements/common/foundation_check.py` | 0: 0 errors |
| `python -B .the-way/task-cycle/change_file_sizes.py 6f6a61a5 458ed7c0` | 0: 24 added, +6 lines |
| `node --test tests/drawing-variants.test.mjs` | 18 passed, 0 failed |
| `node scripts/drawings.mjs --build-only`, with 5.50 GB free | 0; 18 variant pictures in the build |
| `compare.mjs`, `overlay.mjs`, `fit.mjs`, `zoom.mjs`, `hostile.mjs` in `review-whole-probe/` | 0 |
| `page.mjs`: the page headless with the card, at 1600 x 900 and 360 x 740, started with 6.10 GB free | 0; screenshots of the wide page looked at |
| The author's `art.mjs` run again and turned to PNG, compared with `cmp` | 18 of 18 the same |
| Nine of the author's images from the game, at commit `99e8bc31`, looked at | see "Unread material" |

The scripts ran from `.runs/review-whole/`; their paths are relative to that place.

Not run:

- `npm test`: the handoff forbids it.
- The size test of the coding guidelines on base and head: the range holds no code.
- `tests/view/scene-props.test.mjs` with the sizes in the data: I computed the gaps instead; the author's six runs stand as the author's claim.
- My own merge with the landscapes branch: the look on the landscapes rests on the author's images, not on a run of mine.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `scripts/drawing-variants.mjs`, `scripts/png-check.mjs`, `scripts/drawings.mjs` (its head): the reader of the new files, for the trust boundary.
- `src/browser/view/stage-things.ts` (the shader) and `src/browser/sim/data/scene.ts` (places, dust, fire): the ember rule and the room.
- `assets/sprite-variants/README.md` and the skill `loop2-scene-art`: the form of a variant.
- The branch `task/krajobrazy-map`, read only: what changed after the author's check.

## Working copies

`.runs/review-whole/`: scripts, images, the copy of the variants for the crafted input. Removed. No worktree was made. The scripts and the numbers are kept in `reports/review-whole-probe/`. The build wrote `dist/drawings/` in the task's worktree, which git ignores and where the author's build stood before. My browser and server are closed.

## Unread material

Of the decisions of my selection I read 12 whole: D-271, D-315, D-316, D-317, D-349, D-366, D-373, D-389, D-415, D-600, D-601, D-720. The index of the selection (57 decisions in full, 321 by heading) was read whole. No decision that bears on the change stayed unread.

- `guidelines/styleguide-browser-view.md`: not read whole. Read: the roles in part, "The drawings page", "The style of the mage and of the wolf", "The screen of a map run", "A change is checked in both layouts". The rest rules screens and controls, which the change does not touch.
- `guidelines/coding.md`: its head and index of kinds only; `guidelines/testing.md` not read. The range holds no code and no test.
- The author's images: `dust-at-sticks`, `dust-in-fight`, `dust-at-props`, `landscapes-day`, `landscapes-day-2`, `landscapes-phone`, `night`, `campfire-out` and `slope-and-ridge` looked at; `slope-and-ridge-phone` fetched and not looked at; `dust-phone`, `slope-and-ridge-dust`, `slope-and-ridge-fight`, `props-enlarged`, `campfire-frames` and `dust-frames` not opened, the last three replaced by enlargements of my own from the files.

## Searches not found or unclear

none

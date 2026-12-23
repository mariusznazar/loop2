PASS 1716f864fae2568d1b52daa40d7761d23c39de42

Review of slice 2.3, range `2257f673..1716f864`.

## Findings

Critical: none. Important: none.

### Minor

1. `guidelines/styleguide-browser-view.md:1622-1628`: the bear is named as standing "w tym stylu" with no
   word that its edge departs from the wolf's description. The section's *Good* (line 1619) says "bez czarnej
   linii wokół figury". In `bear-idle.png` 74 % of the 206 edge pixels are near-black (`#19151a`, `#1f191b`,
   `#151216`, `#0f0d10`), and none of these colours stands inside the figure; the wolf's darkest common edge
   colour is `#2c2930`. It can be read as the darkest shade of a dark fur, so the sentence is not plainly
   false. Why it matters: a later author who takes the bear as an example may copy a near-black line.
   The plan asks for the bear to be named here, and the drawing is chosen and must not change; only the
   prose could say that the numbers and edge colours below are those of the mage and the wolf.
   Evidence: `reports/reviewer-2.3-edge.py`, run from the root of a checkout with Python and Pillow.
2. Same file, `:1630-1631`: "Liczby i kolory niżej odczytano z tych dwóch rysunków" now follows
   sentences that name five figures, so "tych dwóch" has lost its near antecedent. The headings "Mag:" and
   "Wilk:" below still settle it. Naming "maga i wilka" would do, and would serve finding 1 too.

## What was judged besides the method

- **Bear 2 and fox 1 unchanged:** yes. All eight blobs equal those of `ed618247` in
  `creatures/bear/2/` and `creatures/fox/1/`.
- **Both variant directories gone:** yes; only `assets/sprite-variants/README.md` is tracked there.
- **Numbers of the data fit:** frame sizes and counts match `SCENE_CREATURES`. The lowest pixel row leaves
  4 empty rows in every bear frame and 16 in every fox frame, equal to `SCENE_FIGHT.sink`. No frame is cut.
- **Styleguide, row 9:** the sentence on silhouette is there, for characters and animals and for later
  drawings. The craftsman, bear and fox are named beside the two patterns. The creature point no longer says
  that no pixel is drawn in. The first frame of both bending sheets is the full bend (looked at).
- **A beaten creature on the last image of a discovery or a solved map (To do 9):** not caused by this
  change. The range touches no file of `src/`, `tests/` or `scripts/`. `creatureEffect` in
  `src/browser/view/scene-fight.ts` treats all creatures alike, `tests/view/scene-timeline-effects.test.mjs`
  expects no creature after a defeat in a solved map, and D-316 says a defeated creature "falls where it
  stood and is gone" and rejects one that stays lying. The sentence of the task disagrees with D-316 and
  the game before the change; the orchestrator should take that disagreement to the human or the request.
- **Walk and screenshots:** the author's judgment that the change alters what a player sees is right. The four
  screenshots, opened at the named commit, show bear 2 and fox 1 whole, feet on the ground line, at 672 x 304
  and 336 x 152. The unchecked cases carry reasons. The bear's run off to the right edge stays unseen in the
  game; its code is shared with the fox and wolf, which were seen, and its run sheet is whole.
- **Trust boundary:** each of the eight PNG files (and the wolf's four) holds only IHDR, IDAT and IEND, with
  valid checksums, nothing after IEND, and alpha of 0 or 255 alone. A crafted `bear-idle.png` with bytes after
  IEND, and one that is SVG text, each stop `node scripts/drawings.mjs --build-only` with exit 1; for the
  first the message was read and names the file.
- No screenshot file is among the commits. No test changed. No reserved choice is taken.

## Declined to judge

- `README.md`, the credits and `PACK_OF_SPRITE` still speak of the pack's bear and fox: slice 4.
- The comments of `src/browser/sim/data/scene.ts` still call the bear and fox frames of their pack: slice 5.
- The task's sentence on a beaten creature lying on the last image: behaviour older than this change.
- The look of the chosen drawings: chosen by the human, not to be changed.

## Checks

Run in a detached worktree of `1716f864`, after `npm run build`.

| Check | Result |
|---|---|
| blob comparison of the eight files with `ed618247` | all eight same |
| `git ls-files assets/sprite-variants` | the README alone |
| `node --test tests/view/scene-picture.test.mjs` | exit 0, 83 pass |
| `node --test tests/view/scene-timeline-effects.test.mjs` | exit 0, 33 pass |
| `node --test tests/view/drawings-list.test.mjs` | exit 0, 15 pass |
| `node --test tests/view/icons.test.mjs` | exit 0, 51 pass |
| `node --test tests/view/scene-pictures.test.mjs` | exit 0, 8 pass |
| `node --test tests/drawing-variants.test.mjs` | exit 0 |
| `python -B tests/invariants/test_sprite_file_content.py` | OK, 4 tests |
| `node scripts/drawings.mjs --build-only` | exit 0; exit 1 on each of the two crafted files |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors, exit 0 |
| PNG chunks, checksums, alpha and bounding box of each frame | as above |

The five view tests first failed because the fresh worktree had no `dist/`; after the build they passed.
Not run: the product gate, as the handoff says; my own walk in the browser, for which I relied on the
author's screenshots and the tests. No map with night was looked at: a search of
`src/browser/sim/data/maps.ts` for "night" and "noc" finds none, as the author reports. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `phase-2/plan.md`, table Foundation entries and part of slice 1: the text of row 9.
- `task.md:318-322`, Settlements to record: the source of row 9.
- D-322, D-271 (first part) and D-317 (first part): what the scene shows at a stop, and the pictures' source.
- `src/browser/view/scene-fight.ts`, `tests/view/scene-timeline-effects.test.mjs:455-500`: the beaten creature.
- `reports/executor-2.3-compose.mjs`: how the author's states were made.

## Working copies

`.runs/reviewer-2.3/` under the task's worktree held the worktree `wt`, with a junction to the task
worktree's `node_modules`, probe scripts, logs and the four downloaded screenshots. The junction was removed
first, then the worktree, then the directory. Kept: `reports/reviewer-2.3-edge.py`.

## Unread material

- `guidelines/styleguide-browser-view.md`: read at lines 1600-1710 and 1855-1868 and searched for the
  animals, the pack and the patterns; the rest not read.
- `.claude/skills/loop2-play/SKILL.md` and `.the-way/product-guidelines/styleguide/SKILL.md`: opened, but
  only the start of the second was seen, so both count as unread. The styleguide template was not opened.
- D-273, D-601, D-415, D-640, D-316, `sprite-file-content`, `orchestrated_mode.md` and the browser-view
  entry of the part map were read whole; the change departs from none of them.

## Searches not found or unclear

- The line ranges the slice gives for `foundations/decisions.md` have drifted: those of D-273 and D-601 show other text,
  so I found the entries by identifier.
- The handoff names "Foundation entries, row 9" without its file; it stands in `phase-2/plan.md`.

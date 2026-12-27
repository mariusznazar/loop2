# Sprite variants

This directory holds the variants of the drawings of the game's scene: other versions of things the
scene already draws, kept out of the game until the human chooses one (D-601). The game takes only
the pictures in `assets/sprites/`, so nothing here reaches a player.

The variants `a`, `b` and `c` in `landscapes/forest/` wait for no choice: the human keeps the present
forest on the map Las and keeps these three for future maps, so they stay here (D-601).

The place of a variant is `<kind>/<identifier>/<label>/`:

- `<kind>` is `characters`, `creatures`, `things` or `landscapes`.
- `<identifier>` is the key the game's data use: the character's or creature's key, the campfire's
  `campfire`, the dust's `dust`, a prop's key, the key of a kind of place, or, for a thing the hand
  holds, the file name of its picture without the ending, such as `held-pickaxe`.
- `<label>` is letters without diacritics, digits and hyphens. It is the label the drawings page
  shows, and it never changes. The label `obecny` is the page's own cell for the picture the game
  has now, so a variant cannot take it.
- The folder holds one PNG per part, named by the part:
  - a motion such as `idle.png`, for a character or a creature;
  - the campfire's `full.png` and `low.png`;
  - `picture.png` for a prop, for the dust and for a held thing, the last with the frames of the
    game's picture side by side;
  - for a landscape, one PNG per key of the pictures of its kind of place, the tile of the ground
    left out. The forest's keys are its trees': `pineLow`, `pineLow2`, `pineTall`, `pineTall2`, `treeSnow` and `saplingSnow`.
- `variant.json` is needed by a character and by a creature: it gives the frames of every motion
  the variant has. For a creature it may also give its `sink`, the number of rows from the ground line
  down to the frame's lower edge, when it is not 0. For a thing it is optional, and it gives the frames
  of a file that has more than one; a held thing's variant has the frames of the game's picture, each as
  wide as the game's, and a description that gives another number or a picture of another width is refused. A landscape's pictures have one frame each, so its description gives
  no frames.

A missing file is a gap on the page, not an error. A file that cannot be read, or any file the data do
not know, stops `npm run drawings` and names that file.

The way to make and check a variant is described by the skill `loop2-scene-art`
(`.claude/skills/loop2-scene-art/SKILL.md`).

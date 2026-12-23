# Sprite variants

This directory holds the variants of the drawings of the game's scene: other versions of things the
scene already draws, kept out of the game until the human chooses one (D-601). The game takes only
the pictures in `assets/sprites/`, so nothing here reaches a player.

The place of a variant is `<kind>/<identifier>/<label>/`:

- `<kind>` is `characters`, `creatures`, `things` or `landscapes`.
- `<identifier>` is the key the game's data use: the character's or creature's key, the campfire's
  `campfire`, the dust's `dust`, a prop's key, or the landscape's key.
- `<label>` is letters without diacritics, digits and hyphens. It is the label the drawings page
  shows, and it never changes.
- The folder holds one PNG per part, named by the part: a motion such as `idle.png`, the campfire's
  `full.png` and `low.png`, or `picture.png` for a prop and for the dust.
- `variant.json` is optional. It gives the number of frames of each file with more than one, and for
  a creature its `sink`, the number of rows from the ground line down to the frame's lower edge, when
  it is not 0. A character or a creature gives the frames of every motion it has.

A missing file is a gap on the page, not an error. A file that cannot be read, or any file the data do
not know, stops the build.

The way to make and check a variant is described by the skill `loop2-scene-art`
(`.claude/skills/loop2-scene-art/SKILL.md`).

# Handoff: executor of slice 2 (make-change)

Read .runs/task-cycles/ubrania-na-postaci/reports/common.md whole.
Method: .the-way/task-cycle/change/SKILL.md, variant: a slice, or the retry of a slice.
Make this slice only, commit it on the task branch, and return.
Report path: .runs/task-cycles/ubrania-na-postaci/reports/executor-2-report.md (the report file is the input of the cycle's scripts; write it).
Working copies: .runs/executor-2/

The ranges of code and tests named below are of the plan's base 8f9d9abf; where an earlier slice changed a file, find the passage by its words.
A walk through the running product, where the section asks one, runs as .the-way/task-cycle/change/walkthrough.md gives; the limits of this computer in common.md hold it too, and hold back the full gate, not the walk.

## Current ranges of foundation entries (these hold)

- D-539: `foundations/decisions.md:6112-6131` (the plan's 6129-6147 is of its base)
- D-640: `foundations/decisions.md:14836-14851` (the plan's 14869-14885 is of its base)
- D-537: `foundations/decisions.md:998-1011` (the plan's 998-1012 is of its base)
- node-script-rules: `foundations/invariants.md:1567-1575` (the plan's 1567-1576 is of its base)
- build-tools: `foundations/part_map.md:79-129` (the plan's 79-130 is of its base)

## Your section of the plan, word for word

### Slice 2 — The scripts join any list of layers, and the materials are named after the items

- **Goal:** `joinFigure` takes the layers to join as a list from back to front, each being the body, the
  starting clothes of a named gear place or a worn layer; it decides no hiding and holds no order of its
  own. Two new functions of the same script make, by the same drawing code, one layer's frames picture
  (cells of 64 × 64; across it the frames of standing, running and dying, down it the six depths, 0 at the
  top, each part of a frame at the depth of its rank in that frame's own order) and one layer's parts
  picture (one strip of 22 cells of 48 × 48 in today's order). `gear.start` stays in `parts.json`;
  `gear.worn` there lists the names of the worn layers and gives no gear place. The reader refuses a
  listed layer with no file and a PNG of the directory that is not listed. `kaftan.png` of both
  characters becomes `fiber-tunic.png`, pixels unchanged. The commands still write today's five files
  of each character, unchanged; Slice 3 makes them write the layers and brings `README.md` to the new
  name. Nothing a user sees changes, so the slice has no walk.
- **Change:** `scripts/mage-sprites.mjs` · `scripts/mage-materials.mjs` ·
  `assets/sprite-sources/mage/parts.json` · `assets/sprite-sources/craftsman/parts.json` ·
  `assets/sprite-sources/mage/kaftan.png` · `assets/sprite-sources/craftsman/kaftan.png` ·
  `assets/sprite-sources/mage/fiber-tunic.png` · `assets/sprite-sources/craftsman/fiber-tunic.png` ·
  `tests/mage-sprites.test.mjs` · `tests/craftsman-sprites.test.mjs`
- **Read:** `.runs/task-cycles/ubrania-na-postaci/spec.md:37-65` 1. Files: two pictures for each layer of each character, and 2. Materials and scripts ·
  `foundations/decisions.md:6129-6147` D-539, whose new words are Foundation entries, row 2 · `foundations/decisions.md:14869-14885` D-640 · `foundations/decisions.md:998-1012` D-537 · `foundations/invariants.md:1567-1576` node-script-rules ·
  `foundations/part_map.md:79-130` build-tools · `guidelines/coding.md` · `guidelines/coding-node-script.md` · `guidelines/testing.md:1-157` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:213-214` Trust boundaries, the lines on sprites · `guidelines/testing.md:284-468` AI in tests to unit test ·
  `scripts/craftsman-sprites.mjs` · `assets/sprite-sources/mage/frames.json` ·
  `assets/sprite-sources/craftsman/frames.json` · `tests/node-script-support.mjs`
- **Model:** same — the class below `same` is one whose context cannot hold this slice's reading
- **Risk:** none
- **Checks:** the failing cases written first in `npm test -- tests/mage-sprites.test.mjs`;
  `npm test -- tests/craftsman-sprites.test.mjs`;
  `npm test -- tests/invariants/test_node_script_rules.py`; `node scripts/mage-sprites.mjs` and
  `node scripts/craftsman-sprites.mjs` followed by `git status --short assets/sprites`, which prints
  nothing; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries, row 2

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Skrypt zapisuje ubrania jako osobne pliki warstw w `assets/sprites/`, a gra kładzie je na gotowe klatki postaci. — D-539

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — 2. D-539, with the sentence that the scripts write the layers as files of their own and the game lays them over one another — D-539

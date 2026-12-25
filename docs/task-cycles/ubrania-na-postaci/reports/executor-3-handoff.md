# Handoff: executor of slice 3 (make-change)

Read .runs/task-cycles/ubrania-na-postaci/reports/common.md whole.
Method: .the-way/task-cycle/change/SKILL.md, variant: a slice, or the retry of a slice.
Make this slice only, commit it on the task branch, and return.
Report path: .runs/task-cycles/ubrania-na-postaci/reports/executor-3-report.md (the report file is the input of the cycle's scripts; write it).
Working copies: .runs/executor-3/

The ranges of code and tests named below are of the plan's base 8f9d9abf; where an earlier slice changed a file, find the passage by its words.
A walk through the running product, where the section asks one, runs as .the-way/task-cycle/change/walkthrough.md gives; the limits of this computer in common.md hold it too, and hold back the full gate, not the walk.

## Current ranges of foundation entries (these hold)

- D-539: `foundations/decisions.md:6112-6131` (the plan's 6129-6147 is of its base)
- D-271: `foundations/decisions.md:5610-5740` (the plan's 5627-5758 is of its base)
- D-273: `foundations/decisions.md:5834-5847` (the plan's 5851-5865 is of its base)
- sprite-file-content: `foundations/invariants.md:1247-1255` (the plan's 1247-1256 is of its base)
- sprite-credits: `foundations/invariants.md:1347-1355` (the plan's 1347-1356 is of its base)
- loop2-container-sprites: `foundations/invariants.md:1257-1265` (the plan's 1257-1266 is of its base)
- node-script-rules: `foundations/invariants.md:1567-1575` (the plan's 1567-1576 is of its base)
- build-tools: `foundations/part_map.md:79-129` (the plan's 79-130 is of its base)
- browser-view: `foundations/part_map.md:3-35` (the plan's 3-36 is of its base)

## Your section of the plan, word for word

### Slice 3 — The layers of today's figures stand as files of the game

- **Goal:** the commands `node scripts/mage-sprites.mjs` and `node scripts/craftsman-sprites.mjs` write
  for each layer — `body`, `start-head`, `start-torso`, `start-legs` and each name of `gear.worn`, now
  `fiber-tunic` — the files `<character>-<layer>.png` and `<character>-<layer>-parts.png`, and still
  the bend sheet; they no longer write the sheets of standing, running and dying and the joined parts
  picture, write nothing unless everything joins, and name, without deleting it, a file of their
  character in `assets/sprites/` they no longer make. After changing an input, run the command, handle
  any obsolete output path it reports for removal, and commit all of its output; never edit the output
  by hand. The eight files the commands now name as obsolete (`idle`, `run`, `death` and `parts` of each
  character) stay in the repository in this slice, because the game still draws them; Slice 21 removes
  them. The executor compares once the undressed figure joined from the new layer files with these
  eight files of the base commit 8f9d9abf, pixel by pixel, and puts the result in the report for the
  request. `README.md` and `PACK_OF_SPRITE` name every new file, and `README.md` names `fiber-tunic.png`
  in place of `kaftan.png`. Nothing a user sees changes, so the slice has no walk.
- **Change:** `scripts/mage-sprites.mjs` · `scripts/craftsman-sprites.mjs` ·
  `assets/sprites/mage-*.png` · `assets/sprites/craftsman-*.png` · `tests/mage-sprites.test.mjs` ·
  `tests/craftsman-sprites.test.mjs` · `tests/view/icons.test.mjs` · `README.md`
- **Read:** `.runs/task-cycles/ubrania-na-postaci/spec.md:37-65` 1. Files: two pictures for each layer of each character, and 2. Materials and scripts ·
  `.runs/task-cycles/ubrania-na-postaci/spec.md:192-196` 10. What the tests hold · `foundations/decisions.md:6129-6147` D-539, whose new words are Foundation entries, row 2 ·
  `foundations/decisions.md:5627-5758` D-271, whose new words are Foundation entries, row 7 · `foundations/decisions.md:5851-5865` D-273 · `foundations/invariants.md:1247-1256` sprite-file-content ·
  `foundations/invariants.md:1347-1356` sprite-credits · `foundations/invariants.md:1257-1266` loop2-container-sprites · `foundations/invariants.md:1567-1576` node-script-rules ·
  `foundations/part_map.md:79-130` build-tools · `foundations/part_map.md:3-36` browser-view · `guidelines/coding.md` · `guidelines/coding-node-script.md` ·
  `guidelines/testing.md:1-157` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:213-214` Trust boundaries, the lines on sprites · `guidelines/testing.md:284-468` AI in tests to unit test · `scripts/mage-materials.mjs`
- **Model:** same — the class below `same` is one whose context cannot hold this slice's reading
- **Risk:** trust boundary — `assets/sprites/**`, the pictures the game serves
- **Checks:** the failing cases written first in `npm test -- tests/mage-sprites.test.mjs` (the
  committed layer files equal what the script joins); `npm test -- tests/craftsman-sprites.test.mjs`;
  `npm test -- tests/view/icons.test.mjs`;
  `npm test -- tests/invariants/test_sprite_file_content.py`;
  `npm test -- tests/invariants/test_node_script_rules.py`;
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 2 · Foundation entries, rows 2 and 7

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Skrypt zapisuje ubrania jako osobne pliki warstw w `assets/sprites/`, a gra kładzie je na gotowe klatki postaci. — D-539

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — 2. D-539, with the sentence that the scripts write the layers as files of their own and the game lays them over one another — D-539
- Foundation entries, row 7 — 7. D-271 — D-271

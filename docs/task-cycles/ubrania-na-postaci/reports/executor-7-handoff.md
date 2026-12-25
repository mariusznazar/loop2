# Handoff: executor of slice 7 (make-change)

Read .runs/task-cycles/ubrania-na-postaci/reports/common.md whole.
Method: .the-way/task-cycle/change/SKILL.md, variant: a slice, or the retry of a slice.
Make this slice only, commit it on the task branch, and return.
Report path: .runs/task-cycles/ubrania-na-postaci/reports/executor-7-report.md (the report file is the input of the cycle's scripts; write it).
Working copies: .runs/executor-7/

The ranges of code and tests named below are of the plan's base 8f9d9abf; where an earlier slice changed a file, find the passage by its words.
A walk through the running product, where the section asks one, runs as .the-way/task-cycle/change/walkthrough.md gives; the limits of this computer in common.md hold it too, and hold back the full gate, not the walk.

## Current ranges of foundation entries (these hold)

- D-539: `foundations/decisions.md:6112-6131` (the plan's 6129-6147 is of its base)
- D-271: `foundations/decisions.md:5610-5740` (the plan's 5627-5758 is of its base)
- D-640: `foundations/decisions.md:14836-14851` (the plan's 14869-14885 is of its base)
- D-415: `foundations/decisions.md:14685-14704` (the plan's 14720-14740 is of its base)
- sprite-file-content: `foundations/invariants.md:1247-1255` (the plan's 1247-1256 is of its base)
- sprite-credits: `foundations/invariants.md:1347-1355` (the plan's 1347-1356 is of its base)
- build-tools: `foundations/part_map.md:79-129` (the plan's 79-130 is of its base)
- browser-view: `foundations/part_map.md:3-35` (the plan's 3-36 is of its base)

## Your section of the plan, word for word

### Slice 7 — The leather and the fur kaftan are drawn on both characters

- **Goal:** `leatherTunic` and `furTunic` each have a drawing of their own for the mage and one for the
  craftsman, layers `leather-tunic` and `fur-tunic`: grids written from nothing under `.runs/` over the
  body cells as the guide, made PNG by `grid.mjs to-png`, listed in `gear.worn`, joined by the two
  commands and named in the data, so that the drawings page offers them. After changing an input, run
  `node scripts/mage-sprites.mjs` and `node scripts/craftsman-sprites.mjs`, handle any obsolete output
  path they report for removal other than the eight finished files Slice 21 removes, and commit all of
  their output; never edit the output by hand. Each fills only the torso and both arms, in all their
  drawings. The three kaftans differ in silhouette as well as in shade, and are told apart at 1× and at
  2×; the fibre one stays as it is. `README.md` and `PACK_OF_SPRITE` name the new files. The walk is on
  the drawings page, every movement in both items on both characters; the game itself shows no worn item
  before Slice 11, so the walk of these two items in the game, `.runs/task-cycles/ubrania-na-postaci/task.md:70-70` Acceptance criteria, is left
  to Slice 23.
- **Change:** `assets/sprite-sources/mage/*.png` · `assets/sprite-sources/craftsman/*.png` ·
  `assets/sprite-sources/mage/parts.json` · `assets/sprite-sources/craftsman/parts.json` ·
  `assets/sprites/mage-*.png` · `assets/sprites/craftsman-*.png` ·
  `src/browser/sim/data/worn-things.ts` · `tests/view/icons.test.mjs` · `README.md`
- **Read:** `.runs/task-cycles/ubrania-na-postaci/task.md:26-49` To do, items 1 to 3 · `.runs/task-cycles/ubrania-na-postaci/spec.md:56-89` 2. Materials and scripts, and 3. Data · `.runs/task-cycles/ubrania-na-postaci/spec.md:176-185` 8. How the six drawings are made · `foundations/decisions.md:6129-6147` D-539, whose new words are Foundation entries, row 2 · `foundations/decisions.md:5627-5758` D-271, whose new words are Foundation entries, row 7 · `foundations/decisions.md:14869-14885` D-640 · `foundations/decisions.md:14720-14740` D-415 · `foundations/invariants.md:1247-1256` sprite-file-content · `foundations/invariants.md:1347-1356` sprite-credits · `foundations/part_map.md:79-130` build-tools · `foundations/part_map.md:3-36` browser-view · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md:1-157` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:375-392` Tests on a document imitation · `guidelines/testing.md:213-214` Trust boundaries, the lines on sprites · `guidelines/styleguide-browser-view.md:1638-1714` The style of the mage and of the wolf · `.claude/skills/loop2-scene-art/SKILL.md:39-203` The order of steps, The three checks, and The frames of the mage and of the craftsman · `.claude/skills/loop2-scene-art/SKILL.md:599-609` Who judges, and the reviewer · `src/browser/sim/data/figure-parts.ts` · tests/view/worn-layers.test.mjs (made by an earlier slice) · `.the-way/task-cycle/change/walkthrough.md` · `.the-way/task-cycle/change/ui_check.md` · `.claude/skills/loop2-play/SKILL.md:70-115` Operate the game with Playwright CLI
- **Model:** strongest — the shapes are designed here, with no drawing to follow, and judged by eye
- **Risk:** trust boundary — `assets/sprites/**`, the pictures the game serves
- **Checks:** `npm test -- tests/view/worn-layers.test.mjs`, which reads the new item from the data; `npm test -- tests/view/scene-figure.test.mjs`; `npm test -- tests/mage-sprites.test.mjs`; `npm test -- tests/craftsman-sprites.test.mjs`; `npm test -- tests/view/icons.test.mjs`; `npm test -- tests/view/drawings-list.test.mjs`; `npm test -- tests/invariants/test_sprite_file_content.py`; `python -B .the-way/elements/common/foundation_check.py`; the walk on the page of `npm run drawings`, headless, at both sizes
- **Depends on:** Slice 6 · Foundation entries, rows 2 and 7

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Skrypt zapisuje ubrania jako osobne pliki warstw w `assets/sprites/`, a gra kładzie je na gotowe klatki postaci. — D-539

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — 2. D-539, with the sentence that the scripts write the layers as files of their own and the game lays them over one another — D-539
- Foundation entries, row 7 — 7. D-271 — D-271

The drawings are judged by the human in the game after the merge (common.md). Draw them in the spirit of the chosen figures; look at them yourself at 1x and 2x before you commit.

# Handoff: executor of slice 9 (make-change)

Read .runs/task-cycles/ubrania-na-postaci/reports/common.md whole.
Method: .the-way/task-cycle/change/SKILL.md, variant: a slice, or the retry of a slice.
Make this slice only, commit it on the task branch, and return.
Report path: .runs/task-cycles/ubrania-na-postaci/reports/executor-9-report.md (the report file is the input of the cycle's scripts; write it).
Working copies: .runs/executor-9/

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
- scene-picture-coverage: `foundations/invariants.md:1357-1365` (the plan's 1357-1366 is of its base)
- D-720: `foundations/decisions.md:14891-14914` (the plan's 14924-14948 is of its base)

## Your section of the plan, word for word

### Slice 9 — The shield and the carrier are drawn, and a test holds every worn item to its pictures

- **Goal:** `hideShield` and `hideCarrier` each have a drawing of their own for the mage and one for the
  craftsman, layers `hide-shield` and `hide-carrier`, made, listed, joined, named in the data, in
  `README.md` and in `PACK_OF_SPRITE` as the four items before. After changing an input, run
  `node scripts/mage-sprites.mjs` and `node scripts/craftsman-sprites.mjs`, handle any obsolete output
  path they report for removal other than the eight finished files Slice 21 removes, and commit all of
  their output; never edit the output by hand. The shield sits on the far forearm, centred on the forearm
  and not on the hand, behind the arm and what its hand holds, turning with the arm, and wide enough to
  be seen past the torso's front edge while the character stands. The carrier lies on the torso's
  drawings over the coat and over the mage's cape, below the head and the near arm, and is seen past the
  back's edge. The new test, seen failing before the drawings, holds that each item of `ITEMS` that fits
  a worn place has, for each archetype, both pictures, with a filled pixel in each cell of its place's
  parts, that no two items of an archetype share a file or equal pixels, and that a layer whose item does
  not exist or fits no worn place is named; its message names the item and the character. It is the check
  of the invariant scene-picture-coverage. The walk is on the drawings page, every movement in both items
  and in the three full outfits on both characters; the game itself shows no worn item before Slice 11,
  so the walk of these two items in the game, `.runs/task-cycles/ubrania-na-postaci/task.md:70-70` Acceptance criteria, is left to Slice 23.
  From slice 7: extend the constant `LAYERS` of `tests/view/drawings-list.test.mjs` and the list of outfits of `tests/view/drawings-page.test.mjs` with each new item; both files are part of this slice.
- **Change:** `assets/sprite-sources/mage/*.png` · `assets/sprite-sources/craftsman/*.png` ·
  `assets/sprite-sources/mage/parts.json` · `assets/sprite-sources/craftsman/parts.json` ·
  `assets/sprites/mage-*.png` · `assets/sprites/craftsman-*.png` ·
  `src/browser/sim/data/worn-things.ts` · `tests/view/worn-coverage.test.mjs` ·
  `tests/view/icons.test.mjs` · `README.md`
- **Read:** `.runs/task-cycles/ubrania-na-postaci/task.md:26-49` To do, items 1 to 3 · `.runs/task-cycles/ubrania-na-postaci/spec.md:56-89` 2. Materials and scripts, and 3. Data · `.runs/task-cycles/ubrania-na-postaci/spec.md:176-185` 8. How the six drawings are made · `foundations/decisions.md:6129-6147` D-539, whose new words are Foundation entries, row 2 · `foundations/decisions.md:5627-5758` D-271, whose new words are Foundation entries, row 7 · `foundations/decisions.md:14869-14885` D-640 · `foundations/decisions.md:14720-14740` D-415 · `foundations/invariants.md:1247-1256` sprite-file-content · `foundations/invariants.md:1347-1356` sprite-credits · `foundations/part_map.md:79-130` build-tools · `foundations/part_map.md:3-36` browser-view · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md:1-157` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:375-392` Tests on a document imitation · `guidelines/testing.md:213-214` Trust boundaries, the lines on sprites · `guidelines/styleguide-browser-view.md:1638-1714` The style of the mage and of the wolf · `.claude/skills/loop2-scene-art/SKILL.md:39-203` The order of steps, The three checks, and The frames of the mage and of the craftsman · `.claude/skills/loop2-scene-art/SKILL.md:599-609` Who judges, and the reviewer · `src/browser/sim/data/figure-parts.ts` · tests/view/worn-layers.test.mjs (made by an earlier slice) · `.the-way/task-cycle/change/walkthrough.md` · `.the-way/task-cycle/change/ui_check.md` · `.claude/skills/loop2-play/SKILL.md:70-115` Operate the game with Playwright CLI · `.runs/task-cycles/ubrania-na-postaci/spec.md:169-175` 7. The shield and the carrier: a drawing for each character ·
  `.runs/task-cycles/ubrania-na-postaci/task.md:59-59` To do, item 6 · `foundations/invariants.md:1357-1366` scene-picture-coverage, whose new words are Foundation entries,
  row 10 · `foundations/decisions.md:14924-14948` D-720, whose new words are Foundation entries, row 9 · `tests/view/fight-coverage.test.mjs`
- **Model:** strongest — the shapes are designed here, with no drawing to follow, and judged by eye
- **Risk:** trust boundary — `assets/sprites/**`, the pictures the game serves
- **Checks:** the failing `npm test -- tests/view/worn-coverage.test.mjs` first; `npm test -- tests/view/worn-layers.test.mjs`, which reads the new item from the data; `npm test -- tests/view/scene-figure.test.mjs`; `npm test -- tests/mage-sprites.test.mjs`; `npm test -- tests/craftsman-sprites.test.mjs`; `npm test -- tests/view/icons.test.mjs`; `npm test -- tests/view/drawings-list.test.mjs`; `npm test -- tests/invariants/test_sprite_file_content.py`; `python -B .the-way/elements/common/foundation_check.py`; the walk on the page of `npm run drawings`, headless, at both sizes
- **Depends on:** Slice 8 · Foundation entries, rows 2, 7, 9 and 10

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Skrypt zapisuje ubrania jako osobne pliki warstw w `assets/sprites/`, a gra kładzie je na gotowe klatki postaci. — D-539

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — 2. D-539, with the sentence that the scripts write the layers as files of their own and the game lays them over one another — D-539
- Foundation entries, row 7 — 7. D-271 — D-271
- Foundation entries, row 9 — 9. D-720 — D-720
- Foundation entries, row 10 — 10. scene-picture-coverage — scene-picture-coverage

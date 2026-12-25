# Handoff: reviewer of slice 23 (review-change)

Read .runs/task-cycles/ubrania-na-postaci/reports/common.md whole.
Method: .the-way/task-cycle/review/SKILL.md, variant: a planned slice.
Range: fcf257eb..449fc87e. Slice 23 of the plan.
Executor's report: .runs/task-cycles/ubrania-na-postaci/reports/executor-23-report.md
Trust boundary: the change adds or changes files under assets/sprites/, which the part map names as one and the game serves; check crafted input at that boundary.
The reading of the slice stands below with its section.
Report path: .runs/task-cycles/ubrania-na-postaci/reports/review-slice-23.md (the report file is the input of the cycle's scripts; write it).
Working copies: .runs/review-slice-23/

## Current ranges of foundation entries (these hold)

- D-554: `foundations/decisions.md:1293-1306` (the plan's 1293-1307 is of its base)
- D-418: `foundations/decisions.md:1854-1867` (the plan's 1854-1868 is of its base)
- D-419: `foundations/decisions.md:1869-1882` (the plan's 1869-1883 is of its base)
- D-415: `foundations/decisions.md:14685-14704` (the plan's 14720-14740 is of its base)
- D-540: `foundations/decisions.md:14706-14721` (the plan's 14741-14755 is of its base)
- sprite-file-content: `foundations/invariants.md:1247-1255` (the plan's 1247-1256 is of its base)
- browser-view: `foundations/part_map.md:3-35` (the plan's 3-36 is of its base)

## The slice's section of the plan, word for word

### Slice 23 — Every worn thing is looked at in the game, and the pictures for the request are made

- **Goal:** an agent has looked in a real browser, in a scene the graphics card draws, at each of the seven
  items on both characters in every movement in the game: gathering, the doings outside a fight, every
  movement of a fight, standing, running and dying, at both sizes of the scene. No item is covered by a part
  it is to lie before, and none stands off the body. The walk covers the requirements that Slices 7, 8 and 9
  left to it, `.runs/task-cycles/ubrania-na-postaci/task.md:70-70` Acceptance criteria, and the joins no slice crossed alone: one run from Siedziba
  through „Załóż”, a break and a death back to Siedziba. Where an item lies wrongly, the slice moves an entry
  of the order of layers or a place's depths in `src/browser/sim/data/worn-things.ts`, the tests following
  the data, or corrects the item's own material and runs `node scripts/mage-sprites.mjs` and
  `node scripts/craftsman-sprites.mjs`, handles any obsolete output path they report for removal, and commits
  all of their output, never editing the output by hand; it changes no drawing the human chose, no starting
  clothes and not the fibre kaftan. It makes the pictures of `.runs/task-cycles/ubrania-na-postaci/task.md:69-69` Acceptance criteria: both characters
  in motion undressed, in each item alone and in a full outfit; Siedziba and Postać in the computer and the
  phone layout; and one picture with the mage in the starting hat and in the fibre cap side by side. They lie
  in the repository `mariusznazar/screenshots`, `loop2/ubrania-na-postaci/`, on the branch
  `loop2/ubrania-na-postaci` (D-418, D-419), never in this repository or the cycle's record; the report names
  each with its commit.
- **Change:** `src/browser/sim/data/worn-things.ts` · `assets/sprite-sources/mage/*.png` ·
  `assets/sprite-sources/craftsman/*.png` · `assets/sprites/mage-*.png` · `assets/sprites/craftsman-*.png`
- **Read:** `.runs/task-cycles/ubrania-na-postaci/task.md:26-71` To do, and Acceptance criteria · `.runs/task-cycles/ubrania-na-postaci/spec.md:169-191` 7. The shield and the carrier, 8. How the six drawings are made, and 9. The drawings page ·
  `.runs/task-cycles/ubrania-na-postaci/spec.md:66-89` 3. Data · `foundations/decisions.md:1293-1307` D-554 · `foundations/decisions.md:1854-1868` D-418 · `foundations/decisions.md:1869-1883` D-419 · `foundations/decisions.md:14720-14740` D-415 · `foundations/decisions.md:14741-14755` D-540, whose new words are Foundation entries, row 1 · `foundations/invariants.md:1247-1256` sprite-file-content · `foundations/part_map.md:3-36` browser-view · `guidelines/coding.md` ·
  `guidelines/coding-content-data.md` · `guidelines/testing.md:1-157` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:375-392` Tests on a document imitation ·
  `guidelines/styleguide-browser-view.md:1127-1159` A change is checked in both layouts ·
  `guidelines/styleguide-browser-view.md:1638-1714` The style of the mage and of the wolf ·
  `guidelines/styleguide-browser-view.md:1868-1937` The screen of a map run · `.the-way/task-cycle/change/walkthrough.md` · `.the-way/task-cycle/change/ui_check.md` · `.claude/skills/loop2-play/SKILL.md:1-115` Start the game, and Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:391-698` Compose a game state to Show a screenshot to the human ·
  `.claude/skills/loop2-scene-art/SKILL.md:39-203` The order of steps, The three checks, and The frames of the mage and of the craftsman ·
  `src/browser/sim/data/movements.ts`
- **Model:** strongest — it judges by eye every item in every movement and corrects drawings
- **Risk:** trust boundary — `assets/sprites/**`, the pictures the game serves
- **Checks:** the walk, headless, one browser at a time, with the name of the graphics card in the report;
  after any correction `npm test -- tests/view/worn-layers.test.mjs`,
  `npm test -- tests/view/worn-coverage.test.mjs`, `npm test -- tests/view/scene-figure.test.mjs`,
  `npm test -- tests/mage-sprites.test.mjs`, `npm test -- tests/craftsman-sprites.test.mjs` and
  `npm test -- tests/invariants/test_sprite_file_content.py`
- **Depends on:** Slice 22

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Poza sceną postać nosi to, co pokazują kafelki jej wyposażenia, także w czasie wyprawy ręcznej; scena pokazuje to, co postać ma w tej wyprawie. — D-540

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. D-540, with the sentence that outside the scene the figure wears what the tiles of its gear show, in the scene what it has in that run and in a fight what the turn shown leaves — D-540

Seen by earlier slices, for your look (correct what a drawing within this slice's Change can correct; report the rest):
- review of slice 7: the back hem of the craftsman's leather kaftan pokes out as a thin point, and in the last two dying frames stands up as a spike (reports/review-slice-7.md, picture a picture of the hem kept outside the repository);
- slice 9: the shield is not seen on the dead craftsman in the last two dying frames, and in the upright pose of „Załóż” the far arm takes it behind the body;
- slice 12: under the blue layer of a death of cold single items are hard to tell apart at 1×.
Read in reports/ only the files this list names. A browser needs at least 6 GB of free memory: check before you open it.

The change of this slice is three picture files (the back hem of the craftsman's leather kaftan) and 19 pictures in the screenshots repository, commit 53cd64ab (report). The walk took 45 minutes of browser time: do not repeat it whole; judge its coverage from the report and check the correction.

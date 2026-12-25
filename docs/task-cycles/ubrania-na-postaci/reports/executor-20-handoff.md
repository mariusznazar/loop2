# Handoff: executor of slice 20 (make-change)

Read .runs/task-cycles/ubrania-na-postaci/reports/common.md whole.
Method: .the-way/task-cycle/change/SKILL.md, variant: a slice, or the retry of a slice.
Make this slice only, commit it on the task branch, and return.
Report path: .runs/task-cycles/ubrania-na-postaci/reports/executor-20-report.md (the report file is the input of the cycle's scripts; write it).
Working copies: .runs/executor-20/

The ranges of code and tests named below are of the plan's base 8f9d9abf; where an earlier slice changed a file, find the passage by its words.
A walk through the running product, where the section asks one, runs as .the-way/task-cycle/change/walkthrough.md gives; the limits of this computer in common.md hold it too, and hold back the full gate, not the walk.

## Current ranges of foundation entries (these hold)

- D-540: `foundations/decisions.md:14706-14721` (the plan's 14741-14755 is of its base)
- D-710: `foundations/decisions.md:14853-14870` (the plan's 14886-14904 is of its base)
- D-271: `foundations/decisions.md:5610-5740` (the plan's 5627-5758 is of its base)
- content-identifiers: `foundations/invariants.md:236-245` (the plan's 236-246 is of its base)
- simulation: `foundations/part_map.md:37-53` (the plan's 37-54 is of its base)
- browser-view: `foundations/part_map.md:3-35` (the plan's 3-36 is of its base)

## Your section of the plan, word for word

### Slice 20 — The data and the code no longer name today's joined sheets

- **Goal:** `SCENE_MAGES` keeps `bend` as a picture and gives standing, running and dying as the first
  column and the number of frames in the frames picture, in place of the data Slice 4 set beside it; the
  part cells of `ARCHETYPE_FIGURES` name the body's parts picture, their cells, points and boxes unchanged,
  so a figure laid without a dress is the body alone; a member of the picture band has no `idle` and the
  drawing of the scene no picture of a joined sheet but the bend. The set the scene loads and the list of
  the drawings page name none of the eight joined files either. The tests that named them tell what is
  shown. Nothing a user sees changes, so the slice has no walk.
  From slice 3: the comments of `scene.ts` on the sheets the two scripts join, and of `figures.ts` on the script that makes `*-parts.png`, are brought to what the scripts write now.
  From slice 6: the filter `LAYERED_SHEETS` of `tests/view/drawings-list.test.mjs` then excludes nothing and goes.
  From slice 12: the comments of `scene.ts` on the death sheet say that the scene shows the frames of dying of the layers.
  From slice 16: the comments of `scene.ts` near lines 451 and 475 say a character of the band stands in its idle sheet.
  From slice 18: the comment of `CHARACTER_FIGURE` in `scene.ts` says its picture is the idle sheet with columns 21-42; dressed it is 20-44.
- **Change:** `src/browser/sim/data/scene.ts` · `src/browser/sim/data/figures.ts` ·
  `src/browser/view/scene-pictures.ts` · `src/browser/view/scene-picture.ts` ·
  `src/browser/view/camp-picture.ts` · `src/browser/drawings/drawings-list.ts` ·
  `tests/view/scene-pictures.test.mjs` · `tests/view/scene-picture.test.mjs` ·
  `tests/view/scene-host.test.mjs` · `tests/view/drawings-list.test.mjs`
- **Read:** `.runs/task-cycles/ubrania-na-postaci/spec.md:66-89` 3. Data · `.runs/task-cycles/ubrania-na-postaci/spec.md:209-211` 10. What the tests hold, the existing tests ·
  `foundations/decisions.md:14741-14755` D-540, whose new words are Foundation entries, row 1 · `foundations/decisions.md:14886-14904` D-710 · `foundations/decisions.md:5627-5758` D-271, whose new words are
  Foundation entries, row 7 · `foundations/invariants.md:236-246` content-identifiers · `foundations/part_map.md:37-54` simulation · `foundations/part_map.md:3-36` browser-view ·
  `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-browser-module.md` ·
  `src/browser/AGENTS.md` · `guidelines/testing.md:1-157` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:375-392` Tests on a document imitation · src/browser/sim/data/worn-things.ts (made by an earlier slice) ·
  src/browser/view/worn-layers.ts (made by an earlier slice) · `scripts/drawings.mjs:55-75` what the data know of a variant ·
  `tests/view/scene-picture.test.mjs:1-150` head of the file, its helpers ·
  `tests/view/scene-picture.test.mjs:330-365` the sheets of the character ·
  `tests/view/scene-picture.test.mjs:685-725` the pictures drawn ·
  `tests/view/scene-picture.test.mjs:1690-1720` the frames of the death ·
  `tests/view/scene-picture.test.mjs:1940-2067` the files against the data
- **Model:** same — the class below `same` is one whose context cannot hold this slice's reading
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-pictures.test.mjs`;
  `npm test -- tests/view/scene-picture.test.mjs`; `npm test -- tests/view/scene-host.test.mjs`;
  `npm test -- tests/view/drawings-list.test.mjs`; `npm test -- tests/view/drawings-motion.test.mjs`;
  `npm test -- tests/view/scene-figure.test.mjs`; `npm test -- tests/view/camp-picture.test.mjs`;
  `npm test -- tests/view/character-screen.test.mjs`; `npm test -- tests/view/worn-layers.test.mjs`;
  `npm test -- tests/view/worn-coverage.test.mjs`; `npm test -- tests/drawing-variants.test.mjs`;
  `npm test -- tests/mage-sprites.test.mjs`; `npm run typecheck`;
  `git grep -nE '(mage|craftsman)-(idle|run|death|parts)[.]png' -- src`, which prints nothing;
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 14 · Slice 19

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Poza sceną postać nosi to, co pokazują kafelki jej wyposażenia, także w czasie wyprawy ręcznej; scena pokazuje to, co postać ma w tej wyprawie. — D-540

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. D-540, with the sentence that outside the scene the figure wears what the tiles of its gear show, in the scene what it has in that run and in a fight what the turn shown leaves — D-540
- Foundation entries, row 7 — 7. D-271 — D-271

From slices 11 to 19: every place that shows a character now draws layers. tests/view/scene-timeline-fixture.mjs and tests/view/page-document.mjs hold test doubles for that.

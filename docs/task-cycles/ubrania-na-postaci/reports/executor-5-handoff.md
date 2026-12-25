# Handoff: executor of slice 5 (make-change)

Read .runs/task-cycles/ubrania-na-postaci/reports/common.md whole.
Method: .the-way/task-cycle/change/SKILL.md, variant: a slice, or the retry of a slice.
Make this slice only, commit it on the task branch, and return.
Report path: .runs/task-cycles/ubrania-na-postaci/reports/executor-5-report.md (the report file is the input of the cycle's scripts; write it).
Working copies: .runs/executor-5/

The ranges of code and tests named below are of the plan's base 8f9d9abf; where an earlier slice changed a file, find the passage by its words.
A walk through the running product, where the section asks one, runs as .the-way/task-cycle/change/walkthrough.md gives; the limits of this computer in common.md hold it too, and hold back the full gate, not the walk.

## Current ranges of foundation entries (these hold)

- D-711: `foundations/decisions.md:14872-14889` (the plan's 14905-14923 is of its base)
- D-710: `foundations/decisions.md:14853-14870` (the plan's 14886-14904 is of its base)
- D-349: `foundations/decisions.md:13407-13482` (the plan's 13430-13506 is of its base)
- D-322: `foundations/decisions.md:14528-14586` (the plan's 14551-14622 is of its base)
- D-540: `foundations/decisions.md:14706-14721` (the plan's 14741-14755 is of its base)
- browser-view: `foundations/part_map.md:3-35` (the plan's 3-36 is of its base)

## Your section of the plan, word for word

### Slice 5 — A figure of layers wears a dress and can be grey, in the scene's code and on the stage

- **Goal:** `figureLayers` takes the dress of Slice 4's module: for each part in the image's order it
  lays, in the order of the data, the layers that cover that part, at the cell, place and turn of the
  body's drawing, and the held thing at its entry, between the shield and the arm. Without a dress it
  lays the figure's own cells as today. The frame, the height, the badge and the glow of a figure do not
  move with the dress. A `SceneFigure` can be made of a ready frame too, from the laying of Slice 4,
  mirrored whole, and has `grey` as a thing has. The stage reads which line of cells a cell stands in, and the card of a
  layer takes the grey of its figure, done to the picture before the light. Tests written first: every
  part cell laid from the committed parts files equals `joinFigure` in the order of the data, undressed,
  for each item alone and for all outfits; the held thing lies between shield and arm; a grey figure is
  grey in the cards of the stage in every layer, and one in colour in none; a cell of a line below
  the first shows that line, mirrored too. No screen gives a dress yet, so the slice has no walk.
- **Change:** `src/browser/view/scene-figure.ts` · `src/browser/view/scene-thing.ts` ·
  `src/browser/view/stage-things.ts` · `src/browser/view/worn-layers.ts` ·
  `tests/view/scene-figure.test.mjs` · `tests/view/scene-stage-figure.test.mjs`
- **Read:** `.runs/task-cycles/ubrania-na-postaci/spec.md:66-114` 3. Data, 4. From gear to a dress, and 5. The scene ·
  `.runs/task-cycles/ubrania-na-postaci/spec.md:192-211` 10. What the tests hold · `foundations/decisions.md:14905-14923` D-711 · `foundations/decisions.md:14886-14904` D-710 · `foundations/decisions.md:13430-13506` D-349 · `foundations/decisions.md:14551-14622` D-322, whose new words are
  Foundation entries, row 6 · `foundations/decisions.md:14741-14755` D-540, whose new words are Foundation entries, row 1 ·
  `foundations/part_map.md:3-36` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` ·
  `guidelines/testing.md:1-157` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:213-214` Trust boundaries, the lines on sprites · `guidelines/testing.md:284-468` AI in tests to unit test · `guidelines/styleguide-browser-view.md:1868-1937` The screen of a map run · src/browser/sim/data/worn-things.ts (made by an earlier slice) ·
  `src/browser/sim/data/figures.ts` · `src/browser/view/scene-sprite.ts` ·
  tests/view/worn-layers.test.mjs (made by an earlier slice) · `tests/view/png-pixels.mjs`
- **Model:** same — the class below `same` is one whose context cannot hold this slice's reading
- **Risk:** none
- **Checks:** the failing cases first in `npm test -- tests/view/scene-figure.test.mjs` and
  `npm test -- tests/view/scene-stage-figure.test.mjs`;
  `npm test -- tests/view/worn-layers.test.mjs`; `npm test -- tests/view/fight-movements.test.mjs`;
  `npm test -- tests/view/scene-props.test.mjs`; `npm test -- tests/view/drawings-unit.test.mjs`;
  `npm run typecheck`
- **Depends on:** Slice 4 · Foundation entries, rows 1 and 6

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Poza sceną postać nosi to, co pokazują kafelki jej wyposażenia, także w czasie wyprawy ręcznej; scena pokazuje to, co postać ma w tej wyprawie.

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. D-540, with the sentence that outside the scene the figure wears what the tiles of its gear show, in the scene what it has in that run and in a fight what the turn shown leaves — D-540
- Foundation entries, row 6 — 6. D-322 — D-322

From slice 4: a dress layer of worn-layers.ts does not say which entry of the order it is, and the held thing is no member of the dress; place it by LAYER_ORDER, adding the field if you need it. dressOf takes the layers as an optional third argument.

# Handoff: executor of slice 4 (make-change)

Read .runs/task-cycles/ubrania-na-postaci/reports/common.md whole.
Method: .the-way/task-cycle/change/SKILL.md, variant: a slice, or the retry of a slice.
Make this slice only, commit it on the task branch, and return.
Report path: .runs/task-cycles/ubrania-na-postaci/reports/executor-4-report.md (the report file is the input of the cycle's scripts; write it).
Working copies: .runs/executor-4/

The ranges of code and tests named below are of the plan's base 8f9d9abf; where an earlier slice changed a file, find the passage by its words.
A walk through the running product, where the section asks one, runs as .the-way/task-cycle/change/walkthrough.md gives; the limits of this computer in common.md hold it too, and hold back the full gate, not the walk.

## Current ranges of foundation entries (these hold)

- D-540: `foundations/decisions.md:14706-14721` (the plan's 14741-14755 is of its base)
- D-720: `foundations/decisions.md:14891-14914` (the plan's 14924-14948 is of its base)
- D-640: `foundations/decisions.md:14836-14851` (the plan's 14869-14885 is of its base)
- D-711: `foundations/decisions.md:14872-14889` (the plan's 14905-14923 is of its base)
- D-18: `foundations/decisions.md:299-328` (the plan's 299-329 is of its base)
- D-456: `foundations/decisions.md:15473-15490` (the plan's 15506-15524 is of its base)
- content-identifiers: `foundations/invariants.md:236-245` (the plan's 236-246 is of its base)
- simulation-isolation: `foundations/invariants.md:214-224` (the plan's 214-225 is of its base)
- simulation: `foundations/part_map.md:37-53` (the plan's 37-54 is of its base)
- browser-view: `foundations/part_map.md:3-35` (the plan's 3-36 is of its base)
- archetype: `foundations/glossary.md:117-121` (the plan's 117-122 is of its base)

## Your section of the plan, word for word

### Slice 4 — The data name the layers, and one rule turns gear into a dress

- **Goal:** `src/browser/sim/data/worn-things.ts` holds the five places worn on the body with the parts
  and depths of the spec's table, the order of the layers once, from back to front — second hand, the
  thing held in the hand, body, legs, torso, head, back — and the layers of each archetype, the fibre
  kaftan the only item yet; its map of items may lack one. `ScenePicture` has an optional number of
  lines of cells, one where not given. Beside `SCENE_MAGES`, which stays as it is until Slice 20, `scene.ts` gives
  for standing, running and dying of each archetype the first column and the number of frames in the
  frames picture. A pure module of the view turns an archetype and its gear, or none, into the dress,
  as decision 4 of the spec gives, and lays a ready frame: for each depth from 0 to 5 each layer of the
  dress that can fill it, whole in the frame. An item with no layers for the archetype counts as not
  worn. No view file names an item or an archetype. Tests written first, over whatever items the data
  hold, so that Slices 7 to 9 only add items: every ready frame laid from the committed files equals
  `joinFigure` in the order of the data, undressed, for each item alone and for all outfits the data
  allow, dying frames 7 and 8 of the craftsman included; no pixel of a layer outside the parts and
  depths of its place, none on the torso or the legs below the figure's box in the same drawing, none
  standing outside columns 20 to 44 and pixel lines 30 to 63; an item hides the starting clothes of its place
  and no other; the shield and the carrier hide none, on made-up data until Slice 9 draws them. The
  comment at the head of `src/browser/sim/data/movements-gathering.ts` no longer states the withdrawn
  rule of a movement of its own for each resource: resources may share a movement (D-720). The new files
  stand in the tables of files of the two guidelines. No screen uses the module yet, so the slice has no
  walk.
- **Change:** `src/browser/sim/data/worn-things.ts` · `src/browser/sim/data/scene.ts` ·
  `src/browser/sim/data/movements-gathering.ts` · `src/browser/view/worn-layers.ts` ·
  `src/browser/view/scene-sprite.ts` · `tests/view/worn-layers.test.mjs` ·
  `guidelines/coding-content-data.md` · `guidelines/coding-browser-module.md`
- **Read:** `.runs/task-cycles/ubrania-na-postaci/spec.md:66-104` 3. Data, and 4. From gear to a dress ·
  `.runs/task-cycles/ubrania-na-postaci/spec.md:176-185` 8. How the six drawings are made · `.runs/task-cycles/ubrania-na-postaci/spec.md:192-211` 10. What the tests hold ·
  `.runs/task-cycles/ubrania-na-postaci/spec.md:212-216` 11. Beside the choice · `foundations/decisions.md:14741-14755` D-540, whose new words are Foundation entries, row 1 ·
  `foundations/decisions.md:14924-14948` D-720, whose new words are Foundation entries, row 9 · `foundations/decisions.md:14869-14885` D-640 · `foundations/decisions.md:14905-14923` D-711 · `foundations/decisions.md:299-329` D-18 · `foundations/decisions.md:15506-15524` D-456 ·
  `foundations/invariants.md:236-246` content-identifiers · `foundations/invariants.md:214-225` simulation-isolation · `foundations/part_map.md:37-54` simulation · `foundations/part_map.md:3-36` browser-view ·
  `foundations/glossary.md:117-122` archetype · `guidelines/coding.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:1-157` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:213-214` Trust boundaries, the lines on sprites · `guidelines/testing.md:284-468` AI in tests to unit test ·
  `scripts/mage-sprites.mjs` · `src/browser/sim/data/figures.ts` ·
  `src/browser/sim/data/figure-parts.ts` · `src/browser/sim/data/gear.ts` ·
  `src/browser/sim/data/items.ts:555-800` the entries of the clothes, the shield and the carrier ·
  `src/browser/sim/worn.ts` · `tests/view/png-pixels.mjs` ·
  `tests/mage-sprites.test.mjs:1-120` head of the file, its helpers
- **Model:** same — the class below `same` is one whose context cannot hold this slice's reading
- **Risk:** none
- **Checks:** the failing `npm test -- tests/view/worn-layers.test.mjs` first;
  `npm test -- tests/sim/content-identifiers.test.mjs`;
  `npm test -- tests/view/scene-pictures.test.mjs`;
  `npm test -- tests/invariants/test_simulation_isolation.py`; `npm run typecheck`;
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3 · Foundation entries, rows 1 and 9

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Poza sceną postać nosi to, co pokazują kafelki jej wyposażenia, także w czasie wyprawy ręcznej; scena pokazuje to, co postać ma w tej wyprawie. — D-540

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. D-540, with the sentence that outside the scene the figure wears what the tiles of its gear show, in the scene what it has in that run and in a fight what the turn shown leaves — D-540
- Foundation entries, row 9 — 9. D-720 — D-720

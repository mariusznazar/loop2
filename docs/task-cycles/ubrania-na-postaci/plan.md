# Plan — Ubrania na postaci — założona rzecz jest widoczna na magu i rzemieślniku

- Task: .runs/task-cycles/ubrania-na-postaci/task.md
- Spec: .runs/task-cycles/ubrania-na-postaci/spec.md
- Base: 8f9d9abf

## Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 1. D-540, with the sentence that outside the scene the figure wears what the tiles of its gear show, in the scene what it has in that run and in a fight what the turn shown leaves | decision, changed | projected entry of the task, in part (no weapon in the hand); row 2 of *Settlements to record*; the spec | Slices 4, 6, 11, 12, 13, 14, 16, 17, 18, 19 |
| 2. D-539, with the sentence that the scripts write the layers as files of their own and the game lays them over one another | decision, changed | projected entry of the task, in part; row 1 of *Settlements to record*; the spec | Slices 2, 3, 7, 8, 9, 21 |
| 3. D-389 | decision, changed | projected entry of the task, in part (its clearing keeps today's wording) | Slice 16 |
| 4. D-445 | decision, changed | projected entry of the task, in part (the five places) | Slice 18 |
| 5. D-446 | decision, changed | the spec | Slices 17, 18, 19 |
| 6. D-322 | decision, changed | the spec | Slices 12, 13 |
| 7. D-271 | decision, changed | projected entry of the task, in part (what they wear) | Slices 7, 8, 9 |
| 8. D-550 | decision, changed | projected entry of the task, in part (and what it wears) | Slices 15, 16, 17, 18, 19 |
| 9. D-720 | decision, changed | projected entry of the task, in part (each item worn at the five places) | Slices 4, 9 |
| 10. scene-picture-coverage | invariant, changed; its check is the test of Slice 9 | projected entry of the task, in part (the five places) | Slice 9 |

The agent of this step also brings the quotation of each line `decision:` in `tests/` that cites a
sentence it rewords to the new words, touching nothing else in the test, so that the foundation check
is clean from the first slice on. The quotations at risk stand in `tests/mage-sprites.test.mjs` and
`tests/craftsman-sprites.test.mjs` (D-539), `tests/view/character-parts.test.mjs` (D-446),
`tests/view/character-screen.test.mjs` (D-446, D-445, D-550), `tests/view/fight-coverage.test.mjs`
(D-720) and `tests/view/camp-picture.test.mjs` and `tests/view/tutorial-picture.test.mjs` (D-389,
D-271). What such a test asserts changes in the slice that changes the code.

## Slices

### Slice 1 — The simulation tells the gear each turn of a fight leaves

- **Goal:** `encounterTurns` gives, beside the result of the turns, the gear the character has after
  each side's action in each turn, from the same resolving that gives the turns. The resolver returns
  it next to its `CombatResult`; the minute that resolves the fight and the passing of that minute hand
  it on as a field of their own return, present only where a fight was resolved. It enters neither the
  state, nor `CombatResult`, nor a turn's record, nor an event; `resolveCombat` keeps its signature. No
  rule, number or draw changes, so the saved game, the chronicle and the balance stay as they are. The
  test written first: a „Załóż” in a turn before the last, and a shield that breaks in the middle, also
  at a blow that took no health, are told at their turn and side; the gear told for the last turn equals
  the gear of the run once the fight is resolved, for every creature and with either side acting first;
  a run saved after such a fight has the same fields as before, and its events and turn records hold
  nothing of the break. Nothing a user sees changes, so the slice has no walk.
- **Change:** `src/browser/sim/combat.ts` · `src/browser/sim/run.ts` · `src/browser/sim/game.ts` ·
  `src/browser/sim/run-readouts.ts` · `tests/sim/encounter-gear.test.mjs`
- **Read:** `.runs/task-cycles/ubrania-na-postaci/spec.md:115-125` 5a. In a fight the dress follows the turn shown ·
  `.runs/task-cycles/ubrania-na-postaci/spec.md:24-34` Constraints · `.runs/task-cycles/ubrania-na-postaci/spec.md:192-211` 10. What the tests hold · `foundations/decisions.md:7830-7859` D-141 · `foundations/decisions.md:15710-15768` D-481 · `foundations/decisions.md:15442-15456` D-452 ·
  `foundations/invariants.md:214-225` simulation-isolation · `foundations/invariants.md:226-235` simulation-inputs · `foundations/invariants.md:165-175` map-run-repeatability ·
  `foundations/part_map.md:37-54` simulation · `foundations/glossary.md:175-180` combat turn · `guidelines/coding.md` ·
  `guidelines/coding-simulation-module.md` · `guidelines/testing.md:1-157` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:213-214` Trust boundaries, the lines on sprites · `guidelines/testing.md:284-468` AI in tests to unit test · `tests/sim/encounter-turns.test.mjs` ·
  `tests/sim/shield.test.mjs` · `tests/sim/gear-combat.test.mjs:1-120` head of the file, its fixtures
- **Model:** same — the class below `same` is one whose context cannot hold this slice's reading
- **Risk:** none
- **Checks:** first the failing `npm test -- tests/sim/encounter-gear.test.mjs`; then
  `npm test -- tests/sim/encounter-turns.test.mjs`, `npm test -- tests/sim/shield.test.mjs`,
  `npm test -- tests/sim/gear-combat.test.mjs`, `npm test -- tests/sim/gear-combat-wear.test.mjs`,
  `npm test -- tests/sim/simulation-inputs.test.mjs`, `npm test -- tests/sim/saved-game.test.mjs`,
  `npm run typecheck`; no measurement of the balance, which the orchestrator settles apart
- **Depends on:** none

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

### Slice 6 — The drawings page shows the characters in a chosen outfit

- **Goal:** beside the map and the streak, the page (`npm run drawings`) has a third choice, which sets
  the outfit of all characters: the starting clothes, on which it opens, each worn item alone, and one
  full outfit for each item of the torso with the first item of every other place. The options come from
  the data, with Polish names taken from the items' names, so an item added later appears by itself. The
  ready motions of a character other than the bend, and every described movement, are drawn as figures of
  layers in that outfit; the death stays grey; the bend's line and the variants ignore the choice. All
  layers load with the page. The page's lines of the ready motions keep their keys and labels.
  `tests/view/drawings-motion.test.mjs` no longer reads a standing, running or dying sheet from
  `SCENE_MAGES`. The walk
  covers the choice, on both characters, in standing, running, dying and described movements, with the
  one item there is.
- **Change:** `src/browser/drawings/drawings-list.ts` · `src/browser/drawings/drawings-page.tsx` ·
  `src/browser/drawings/drawing-unit.ts` · `src/browser/drawings/movement-rows.ts` ·
  `src/browser/drawings/motion.ts` · `tests/view/drawings-list.test.mjs` ·
  `tests/view/drawings-page.test.mjs` · `tests/view/drawings-unit.test.mjs` ·
  `tests/view/drawings-motion.test.mjs`
- **Read:** `.runs/task-cycles/ubrania-na-postaci/task.md:60-60` To do, item 7 · `.runs/task-cycles/ubrania-na-postaci/spec.md:186-191` 9. The drawings page ·
  `.runs/task-cycles/ubrania-na-postaci/spec.md:90-104` 4. From gear to a dress · `foundations/decisions.md:6148-6166` D-600 · `foundations/decisions.md:6167-6185` D-601 · `foundations/decisions.md:14741-14755` D-540, whose new words are Foundation entries, row 1 · `foundations/invariants.md:236-246` content-identifiers · `foundations/part_map.md:3-36` browser-view · `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:1-157` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:375-392` Tests on a document imitation ·
  `guidelines/styleguide-browser-view.md:105-192` No value in place of a design token ·
  `guidelines/styleguide-browser-view.md:850-897` The drawings page ·
  `src/browser/drawings/drawing-rows.tsx` · src/browser/sim/data/worn-things.ts (made by an earlier slice) ·
  src/browser/view/worn-layers.ts (made by an earlier slice) · `src/browser/view/scene-thing.ts` ·
  `tests/view/drawings-modules.mjs` · `.the-way/task-cycle/change/walkthrough.md` · `.the-way/task-cycle/change/ui_check.md` · `.claude/skills/loop2-play/SKILL.md:1-115` Start the game, and Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:391-698` Compose a game state to Show a screenshot to the human
- **Model:** same — the class below `same` is one whose context cannot hold this slice's reading
- **Risk:** none
- **Checks:** the failing cases first in `npm test -- tests/view/drawings-list.test.mjs`;
  `npm test -- tests/view/drawings-page.test.mjs`; `npm test -- tests/view/drawings-unit.test.mjs`;
  `npm test -- tests/view/drawings-motion.test.mjs`; `npm test -- tests/drawings-server.test.mjs`;
  `npm run typecheck`; the walk on the page of `npm run drawings`, headless
- **Depends on:** Slice 5 · Foundation entries, row 1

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

### Slice 8 — The fibre cap and the fibre leggings are drawn on both characters

- **Goal:** `fiberCap` and `fiberLeggings` each have a drawing of their own for the mage and one for the
  craftsman, layers `fiber-cap` and `fiber-leggings`, made, listed, joined, named in the data, in
  `README.md` and in `PACK_OF_SPRITE` as Slice 7 did it for the two kaftans. After changing an input, run
  `node scripts/mage-sprites.mjs` and `node scripts/craftsman-sprites.mjs`, handle any obsolete output
  path they report for removal other than the eight finished files Slice 21 removes, and commit all of
  their output; never edit the output by hand. The cap fills only the drawings of the head and covers the
  whole place of the mage's hat, with no brim of the hat under it; the leggings fill only the drawings of
  both legs, the far one darker. The walk is on the drawings page, every movement in both items on both
  characters; the game itself shows no worn item before Slice 11, so the walk of these two items in the
  game, `.runs/task-cycles/ubrania-na-postaci/task.md:70-70` Acceptance criteria, is left to Slice 23.
  From slice 7: extend the constant `LAYERS` of `tests/view/drawings-list.test.mjs` and the list of outfits of `tests/view/drawings-page.test.mjs` with each new item; both files are part of this slice.
- **Change:** `assets/sprite-sources/mage/*.png` · `assets/sprite-sources/craftsman/*.png` ·
  `assets/sprite-sources/mage/parts.json` · `assets/sprite-sources/craftsman/parts.json` ·
  `assets/sprites/mage-*.png` · `assets/sprites/craftsman-*.png` ·
  `src/browser/sim/data/worn-things.ts` · `tests/view/icons.test.mjs` · `README.md`
- **Read:** `.runs/task-cycles/ubrania-na-postaci/task.md:26-49` To do, items 1 to 3 · `.runs/task-cycles/ubrania-na-postaci/spec.md:56-89` 2. Materials and scripts, and 3. Data · `.runs/task-cycles/ubrania-na-postaci/spec.md:176-185` 8. How the six drawings are made · `foundations/decisions.md:6129-6147` D-539, whose new words are Foundation entries, row 2 · `foundations/decisions.md:5627-5758` D-271, whose new words are Foundation entries, row 7 · `foundations/decisions.md:14869-14885` D-640 · `foundations/decisions.md:14720-14740` D-415 · `foundations/invariants.md:1247-1256` sprite-file-content · `foundations/invariants.md:1347-1356` sprite-credits · `foundations/part_map.md:79-130` build-tools · `foundations/part_map.md:3-36` browser-view · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md:1-157` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:375-392` Tests on a document imitation · `guidelines/testing.md:213-214` Trust boundaries, the lines on sprites · `guidelines/styleguide-browser-view.md:1638-1714` The style of the mage and of the wolf · `.claude/skills/loop2-scene-art/SKILL.md:39-203` The order of steps, The three checks, and The frames of the mage and of the craftsman · `.claude/skills/loop2-scene-art/SKILL.md:599-609` Who judges, and the reviewer · `src/browser/sim/data/figure-parts.ts` · tests/view/worn-layers.test.mjs (made by an earlier slice) · `.the-way/task-cycle/change/walkthrough.md` · `.the-way/task-cycle/change/ui_check.md` · `.claude/skills/loop2-play/SKILL.md:70-115` Operate the game with Playwright CLI
- **Model:** strongest — the shapes are designed here, with no drawing to follow, and judged by eye
- **Risk:** trust boundary — `assets/sprites/**`, the pictures the game serves
- **Checks:** `npm test -- tests/view/worn-layers.test.mjs`, which reads the new item from the data; `npm test -- tests/view/scene-figure.test.mjs`; `npm test -- tests/mage-sprites.test.mjs`; `npm test -- tests/craftsman-sprites.test.mjs`; `npm test -- tests/view/icons.test.mjs`; `npm test -- tests/view/drawings-list.test.mjs`; `npm test -- tests/invariants/test_sprite_file_content.py`; `python -B .the-way/elements/common/foundation_check.py`; the walk on the page of `npm run drawings`, headless, at both sizes
- **Depends on:** Slice 7 · Foundation entries, rows 2 and 7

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

### Slice 10 — The scene loads every layer of both characters

- **Goal:** the frames pictures of every layer of both characters are in the set of pictures of every
  scene, and the parts pictures of every layer join it under today's condition, a play with a described
  movement (D-711), so that no scene opens with a figure half dressed. The files of today's sheets stay
  in the set until Slice 20. Nothing a user sees changes, so the slice has no walk.
- **Change:** `src/browser/view/scene-pictures.ts` · `tests/view/scene-pictures.test.mjs`
- **Read:** `.runs/task-cycles/ubrania-na-postaci/spec.md:105-114` 5. The scene · `.runs/task-cycles/ubrania-na-postaci/task.md:51-51` To do, item 3, the loading · `foundations/decisions.md:14775-14791` D-552 · `foundations/decisions.md:14905-14923` D-711 ·
  `foundations/decisions.md:461-477` D-550, whose new words are Foundation entries, row 8 · `foundations/part_map.md:3-36` browser-view · `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:1-157` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:213-214` Trust boundaries, the lines on sprites · `guidelines/testing.md:284-468` AI in tests to unit test · `guidelines/styleguide-browser-view.md:1868-1937` The screen of a map run ·
  src/browser/sim/data/worn-things.ts (made by an earlier slice) · src/browser/view/worn-layers.ts (made by an earlier slice)
- **Model:** same — the class below `same` is one whose context cannot hold this slice's reading
- **Risk:** none
- **Checks:** the failing case first in `npm test -- tests/view/scene-pictures.test.mjs`;
  `npm test -- tests/view/drawings-list.test.mjs`; `npm test -- tests/view/scene-host.test.mjs`;
  `npm test -- tests/view/scene-host-failures.test.mjs`
- **Depends on:** Slice 9

### Slice 11 — Outside a fight the living character wears the gear of its run

- **Goal:** the character of the scene, standing, running and in every described movement outside a
  fight, is a figure of layers in the dress of `run.character.gear` of the state the scene last read. It
  changes at the end of „Załóż” and at a break outside a fight, and a run saved before this change shows
  its gear at once. Without gear it looks as today. The badge, the glow, the shadow, the props and the
  places do not move. In a fight whose turns are planned the character keeps today's starting clothes
  until Slice 14, which takes over the walk of fights; dying stays on today's sheet until Slice 12, which
  takes over the walk of death: both are passages of `.runs/task-cycles/ubrania-na-postaci/task.md:54-54` To do, item 4. The helpers `fileOf` and
  `image` of the timeline's fixture tell the motion and the frame of a ready figure of layers, so the
  tests say what the scene shows and not which file it draws. The new test, written first, holds the
  dress of the scene at the end of „Załóż”, at a break and in a run loaded from an earlier save. The walk
  covers these, in the computer and the phone layout, for both characters.
- **Change:** `src/browser/view/scene-picture.ts` · `src/browser/view/scene-timeline.ts` ·
  `tests/view/scene-timeline-fixture.mjs` · `tests/view/scene-clothes.test.mjs` ·
  `tests/view/scene-timeline.test.mjs` · `tests/view/scene-described-movement.test.mjs` ·
  `tests/view/scene-round.test.mjs` · `tests/view/scene-timeline-effects.test.mjs`
- **Read:** `.runs/task-cycles/ubrania-na-postaci/task.md:44-54` To do, items 2 to 4 · `.runs/task-cycles/ubrania-na-postaci/task.md:71-71` Acceptance criteria ·
  `.runs/task-cycles/ubrania-na-postaci/spec.md:90-114` 4. From gear to a dress, and 5. The scene · `.runs/task-cycles/ubrania-na-postaci/spec.md:192-211` 10. What the tests hold ·
  `foundations/decisions.md:14741-14755` D-540, whose new words are Foundation entries, row 1 · `foundations/decisions.md:14905-14923` D-711 · `foundations/decisions.md:15442-15456` D-452 · `foundations/part_map.md:3-36` browser-view ·
  `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:1-157` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:375-392` Tests on a document imitation ·
  `guidelines/styleguide-browser-view.md:1868-1937` The screen of a map run · src/browser/view/worn-layers.ts (made by an earlier slice) · `src/browser/view/scene-thing.ts` · `.the-way/task-cycle/change/walkthrough.md` · `.the-way/task-cycle/change/ui_check.md` · `.claude/skills/loop2-play/SKILL.md:1-115` Start the game, and Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:391-698` Compose a game state to Show a screenshot to the human ·
  `.claude/skills/loop2-play/SKILL.md:116-256` Check the phone layout
- **Model:** same — the class below `same` is one whose context cannot hold this slice's reading
- **Risk:** none
- **Checks:** the failing `npm test -- tests/view/scene-clothes.test.mjs` first;
  `npm test -- tests/view/scene-timeline.test.mjs`;
  `npm test -- tests/view/scene-described-movement.test.mjs`;
  `npm test -- tests/view/scene-round.test.mjs`;
  `npm test -- tests/view/scene-timeline-effects.test.mjs`;
  `npm test -- tests/view/scene-timeline-view.test.mjs`; `npm test -- tests/view/scene-picture.test.mjs`;
  `npm test -- tests/view/scene-host.test.mjs`; `npm run typecheck`;
  `python -B .the-way/elements/common/foundation_check.py`; the walk, headless
- **Depends on:** Slice 1 · Slice 10 · Foundation entries, row 1

### Slice 12 — The dead character lies grey in what it wore

- **Goal:** the character falls and lies as a figure of layers in the frames of dying, grey in every
  layer it wears, in the gear the run holds, also where the death takes the gear of the team (D-190).
  When the fall plays, its count of frames, the side it falls to and the glow round a lying character
  stay. The walk covers a death with worn items and one with none, and with them what Slice 11 left to
  this slice of `.runs/task-cycles/ubrania-na-postaci/task.md:54-54` To do, item 4.
- **Change:** `src/browser/view/scene-picture.ts` · `src/browser/view/scene-timeline.ts` ·
  `tests/view/scene-clothes.test.mjs` · `tests/view/scene-timeline.test.mjs` ·
  `tests/view/scene-timeline-moments.test.mjs` · `tests/view/scene-round.test.mjs` ·
  `tests/view/scene-host.test.mjs`
- **Read:** `.runs/task-cycles/ubrania-na-postaci/task.md:54-54` To do, item 4 · `.runs/task-cycles/ubrania-na-postaci/spec.md:90-114` 4. From gear to a dress, and 5. The scene ·
  `.runs/task-cycles/ubrania-na-postaci/spec.md:200-208` 10. What the tests hold, items 7 to 10 · `foundations/decisions.md:14551-14622` D-322, whose new words are Foundation entries, row 6 · `foundations/decisions.md:14741-14755` D-540, whose new words are Foundation entries, row 1 · `foundations/decisions.md:7195-7231` D-190 ·
  `foundations/part_map.md:3-36` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` ·
  `guidelines/testing.md:1-157` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:375-392` Tests on a document imitation · `guidelines/styleguide-browser-view.md:1868-1937` The screen of a map run · src/browser/view/worn-layers.ts (made by an earlier slice) ·
  `src/browser/view/scene-thing.ts` · `tests/view/scene-timeline-fixture.mjs` · `.the-way/task-cycle/change/walkthrough.md` · `.the-way/task-cycle/change/ui_check.md` · `.claude/skills/loop2-play/SKILL.md:1-115` Start the game, and Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:391-698` Compose a game state to Show a screenshot to the human · `.claude/skills/loop2-play/SKILL.md:116-256` Check the phone layout
- **Model:** same — the class below `same` is one whose context cannot hold this slice's reading
- **Risk:** none
- **Checks:** the failing case first in `npm test -- tests/view/scene-clothes.test.mjs`;
  `npm test -- tests/view/scene-timeline.test.mjs`;
  `npm test -- tests/view/scene-timeline-moments.test.mjs`;
  `npm test -- tests/view/scene-round.test.mjs`; `npm test -- tests/view/scene-host.test.mjs`;
  `npm test -- tests/view/scene-stage-figure.test.mjs`;
  `python -B .the-way/elements/common/foundation_check.py`; the walk, headless
- **Depends on:** Slice 11 · Foundation entries, rows 1 and 6

### Slice 13 — The met archetype is a figure of layers in its starting clothes

- **Goal:** the archetype met at a discovery stands and runs off as a figure of layers in its starting
  clothes, whatever the character wears, at the places and times of today. The code that asks how wide a
  character's frame is asks the figure and no longer the picture of the standing sheet, in the timeline,
  the memory and the place of the met archetype alike.
  `tests/view/scene-fight-places.test.mjs` takes the frames of standing and dying from the first column and
  the number of frames Slice 4 put in `scene.ts`, no longer from the sheets of `SCENE_MAGES`. The walk covers a meeting: the stop, and the run
  off after „Wznów”, beside a dressed character.
- **Change:** `src/browser/view/scene-archetype.ts` · `src/browser/view/scene-picture.ts` ·
  `src/browser/view/scene-timeline.ts` · `src/browser/view/scene-memory.ts` ·
  `tests/view/scene-archetype.test.mjs` · `tests/view/scene-timeline-effects.test.mjs` ·
  `tests/view/scene-round.test.mjs` · `tests/view/scene-fight-places.test.mjs` ·
  `tests/view/scene-picture.test.mjs`
- **Read:** `.runs/task-cycles/ubrania-na-postaci/task.md:55-58` To do, item 5 · `.runs/task-cycles/ubrania-na-postaci/spec.md:90-114` 4. From gear to a dress, and 5. The scene ·
  `foundations/decisions.md:14551-14622` D-322, whose new words are Foundation entries, row 6 · `foundations/decisions.md:14741-14755` D-540, whose new words are Foundation entries, row 1 · `foundations/decisions.md:9760-9776` D-541 · `foundations/part_map.md:3-36` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `src/browser/AGENTS.md` · `guidelines/testing.md:1-157` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:375-392` Tests on a document imitation ·
  `guidelines/styleguide-browser-view.md:1868-1937` The screen of a map run ·
  src/browser/view/worn-layers.ts (made by an earlier slice) · `src/browser/view/scene-thing.ts` ·
  `tests/view/scene-timeline-fixture.mjs` ·
  `tests/view/scene-picture.test.mjs:1-150` head of the file, its helpers ·
  `tests/view/scene-picture.test.mjs:1525-1625` the cases of the met archetype · `.the-way/task-cycle/change/walkthrough.md` · `.the-way/task-cycle/change/ui_check.md` · `.claude/skills/loop2-play/SKILL.md:1-115` Start the game, and Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:391-698` Compose a game state to Show a screenshot to the human
- **Model:** same — the class below `same` is one whose context cannot hold this slice's reading
- **Risk:** none
- **Checks:** the failing case first in `npm test -- tests/view/scene-archetype.test.mjs`;
  `npm test -- tests/view/scene-timeline-effects.test.mjs`;
  `npm test -- tests/view/scene-round.test.mjs`; `npm test -- tests/view/scene-fight-places.test.mjs`;
  `npm test -- tests/view/scene-picture.test.mjs`; `npm test -- tests/view/scene-memory.test.mjs`;
  `npm test -- tests/view/scene-memory-fight.test.mjs`; `npm run typecheck`;
  `python -B .the-way/elements/common/foundation_check.py`; the walk, headless
- **Depends on:** Slice 12 · Foundation entries, rows 1 and 6

### Slice 14 — In a fight the clothes follow the turn shown

- **Goal:** in a fight whose turns are planned the character is a figure in the dress of the gear the turn
  shown gives. The look of a turn gets the items of the five places as they are before its first step,
  and each step gets them as it leaves them, from the gear Slice 1 made `encounterTurns` tell; the main
  hand and the pockets are left out. „Załóż” shows the thing from the end of the character's movement of
  putting on; a shield that breaks at a bite is gone from the end of the blow in the character's answer,
  and at the end of the step for a figure that lacks that movement. Every case of the table of decision 5a
  of the spec holds, a change of the program that takes a „Załóż” already shown out of the turns among
  them: the gear in the looks takes part in the comparison of turns. The halves of a broken weapon and a
  thrown one lie as today. Callers of the looks that tell no gear, as
  `tests/view/scene-fight-plan-changes.test.mjs`, keep working. The new test, written first, uses turns
  the game itself resolves. The walk covers fights with a „Załóż” and with a worn shield, and the fights
  that Slice 11 left to this slice of `.runs/task-cycles/ubrania-na-postaci/task.md:54-54` To do, item 4.
- **Change:** `src/browser/view/scene-turn-looks.ts` · `src/browser/view/scene-fight-frame.ts` ·
  `src/browser/view/scene-fight-shown.ts` · `src/browser/view/scene-memory.ts` ·
  `tests/view/scene-fight-clothes.test.mjs` · `tests/view/scene-turn-looks.test.mjs` ·
  `tests/view/scene-fight-frame.test.mjs` · `tests/view/scene-timeline-fight.test.mjs` ·
  `tests/view/scene-fight-end.test.mjs`
- **Read:** `.runs/task-cycles/ubrania-na-postaci/task.md:54-54` To do, item 4 · `.runs/task-cycles/ubrania-na-postaci/spec.md:115-148` 5a. In a fight the dress follows the turn shown ·
  `.runs/task-cycles/ubrania-na-postaci/spec.md:203-207` 10. What the tests hold, item 9 · `foundations/decisions.md:14949-14967` D-830 · `foundations/decisions.md:14968-14990` D-831 · `foundations/decisions.md:14741-14755` D-540, whose new words are
  Foundation entries, row 1 · `foundations/part_map.md:3-36` browser-view · `foundations/glossary.md:175-180` combat turn · `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:1-157` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:375-392` Tests on a document imitation ·
  `src/browser/view/scene-fight-plan.ts` · src/browser/view/worn-layers.ts (made by an earlier slice) ·
  `src/browser/sim/run-readouts.ts:115-159` what the readout of the turns gives ·
  `tests/view/scene-timeline-fixture.mjs` · `.the-way/task-cycle/change/walkthrough.md` · `.the-way/task-cycle/change/ui_check.md` · `.claude/skills/loop2-play/SKILL.md:1-115` Start the game, and Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:391-698` Compose a game state to Show a screenshot to the human · `.claude/skills/loop2-play/SKILL.md:116-256` Check the phone layout
- **Model:** same — the dress has to agree with the plan, the pace, the reduced motion and the outcome of a
  fight across five modules
- **Risk:** none
- **Checks:** the failing `npm test -- tests/view/scene-fight-clothes.test.mjs` first;
  `npm test -- tests/view/scene-turn-looks.test.mjs`;
  `npm test -- tests/view/scene-fight-frame.test.mjs`;
  `npm test -- tests/view/scene-timeline-fight.test.mjs`;
  `npm test -- tests/view/scene-fight-end.test.mjs`; `npm test -- tests/view/scene-fight-plan.test.mjs`;
  `npm test -- tests/view/scene-fight-plan-changes.test.mjs`;
  `npm test -- tests/view/scene-memory-fight.test.mjs`; `npm test -- tests/view/scene-host-fight.test.mjs`;
  `npm run typecheck`; `python -B .the-way/elements/common/foundation_check.py`; the walk, headless
- **Depends on:** Slice 13 · Foundation entries, row 1

### Slice 15 — One unit composes a standing figure in its dress for the pages

- **Goal:** one shared part of the view, given an archetype and gear or none, gives a canvas of 256 × 64
  holding the four standing frames in all their layers, one pixel for one pixel, unsmoothed, drawn once
  for each change of the dress with no loop. One store for the page loads the standing frames of every
  layer of an archetype, keeps them and says when all have come; until then, and where a picture fails,
  the canvas stays clear in its box, a failure writing one line to the console in the form the scene's
  host uses and the next mounting asking again for what is missing. After that a change of gear is drawn
  in the same commit, before the browser paints. The part has a stylesheet of its own, linked in
  `index.html`, which lays the strip at the width of all its frames, clipped to one, and runs the
  keyframes `scene-frames` at 160 ms a frame only where the place asks for motion and the system's setting
  allows it. It is hidden from readers of the screen. The tests, written first, observe the drawing on a
  context they give, since the document imitation draws none: nothing before all pictures have come, and
  a changed dress in one pass in the order of the scene. No screen uses the part before Slice 16, so the
  slice has no walk; Slices 16 to 19 each walk their own screen.
- **Change:** `src/browser/view/standing-strip.ts` · `src/browser/view/standing-figure.tsx` ·
  `src/browser/standing-figure.css` · `src/browser/index.html` · `tests/view/standing-figure.test.mjs` ·
  `guidelines/coding-browser-module.md`
- **Read:** `.runs/task-cycles/ubrania-na-postaci/task.md:55-58` To do, item 5 ·
  `.runs/task-cycles/ubrania-na-postaci/spec.md:149-168` 6. Outside the scene: one composed strip on a canvas, moved by CSS ·
  `.runs/task-cycles/ubrania-na-postaci/spec.md:201-201` 10. What the tests hold, item 8 · `foundations/decisions.md:461-477` D-550, whose new words are Foundation entries,
  row 8 · `foundations/decisions.md:12598-12672` D-389, whose new words are Foundation entries, row 3 · `foundations/invariants.md:236-246` content-identifiers ·
  `foundations/invariants.md:477-486` browser-view-token-values · `foundations/invariants.md:1257-1266` loop2-container-sprites · `foundations/part_map.md:3-36` browser-view · `guidelines/coding.md` ·
  `src/browser/AGENTS.md` · `guidelines/testing.md:1-157` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:213-214` Trust boundaries, the lines on sprites · `guidelines/testing.md:284-468` AI in tests to unit test ·
  `guidelines/styleguide-browser-view.md:105-192` No value in place of a design token ·
  `guidelines/styleguide-browser-view.md:909-961` A stylesheet of its own for each screen and each shared part ·
  src/browser/view/worn-layers.ts (made by an earlier slice) · `src/browser/view/scene-sheet.tsx` ·
  `src/browser/view/scene-pictures.ts` · src/browser/sim/data/worn-things.ts (made by an earlier slice) ·
  `src/browser/run-screen.css:1250-1276` the sheet · `src/browser/styles.css:2185-2212` the frames ·
  `tests/view/page-document.mjs` · `tests/view/game-stylesheets.mjs` · `scripts/build.mjs`
- **Model:** same — the class below `same` is one whose context cannot hold this slice's reading
- **Risk:** none
- **Checks:** the failing `npm test -- tests/view/standing-figure.test.mjs` first;
  `npm test -- tests/invariants/test_browser_view_token_values.py`;
  `npm test -- tests/sim/content-identifiers.test.mjs`; `npm run typecheck`; `npm run build`
- **Depends on:** Slice 9 · Foundation entries, rows 3 and 8

### Slice 16 — The characters of the picture band wear their gear

- **Goal:** each character in the picture band of Siedziba stands in the strip of Slice 15's shared part, in
  the gear its tiles show, moving and standing still as today at today's size and place. The band takes
  from its caller whether its characters wear their gear; the tutorial's window asks for the starting
  clothes, and Siedziba, whose file does not change, gets the gear. A member keeps its field `idle` until
  Slice 20, since `tests/view/scene-picture.test.mjs` and `tests/view/character-screen.test.mjs` read it.
  The selector of the band's `img` in `src/browser/styles.css` that no longer meets a character stays
  until Slice 22. The walk covers the band in both layouts, with and without worn items, under reduced
  motion, and the tutorial's window.
  From slices 5 and 15: `test_browser_view_token_values` fails on `src/browser/view/scene-thing.ts:67`, where the key
  `"grey"` in the `Pick` of `SceneFigure` reads as a colour. Declare the field so that the check passes; do not
  change the check. That file is part of this slice.
  From slice 15: see the report `reports/executor-15-report.md` on how a screen test that mounts the standing
  figure gets past the picture load that jsdom lacks.
- **Change:** `src/browser/view/camp-picture.ts` · `src/browser/view/camp.tsx` ·
  `src/browser/view/tutorial-picture.tsx` · `tests/view/camp-picture.test.mjs` ·
  `tests/view/tutorial-picture.test.mjs` · `tests/view/headquarters-screen.test.mjs` · `src/browser/view/scene-thing.ts`
- **Read:** `.runs/task-cycles/ubrania-na-postaci/task.md:55-58` To do, item 5 · `foundations/decisions.md:12598-12672` D-389, whose new words are Foundation entries, row 3 ·
  `foundations/decisions.md:14741-14755` D-540, whose new words are Foundation entries, row 1 · `foundations/decisions.md:461-477` D-550, whose new words are Foundation entries, row 8 ·
  `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:85-155` Where the expected value comes from to Behaviour, not implementation · `guidelines/testing.md:375-392` Tests on a document imitation ·
  `guidelines/styleguide-browser-view.md` · src/browser/view/standing-figure.tsx (made by an earlier slice) ·
  `tests/view/headquarters-screen.test.mjs:1-60` head of the file, its imports ·
  `tests/view/headquarters-screen.test.mjs:2560-2646` the cases of the picture band · `.the-way/task-cycle/change/walkthrough.md` · `.the-way/task-cycle/change/ui_check.md` · `.claude/skills/loop2-play/SKILL.md:31-115` Start the game, and Operate the game with Playwright CLI
- **Model:** same — the class below `same` is one whose context cannot hold this slice's reading
- **Risk:** none
- **Checks:** the failing case first in `npm test -- tests/view/camp-picture.test.mjs`;
  `npm test -- tests/view/tutorial-picture.test.mjs`;
  `npm test -- tests/view/headquarters-screen.test.mjs`;
  `npm test -- tests/view/scene-picture.test.mjs`; `npm run typecheck`;
  `python -B .the-way/elements/common/foundation_check.py`; the walk, headless
- **Depends on:** Slice 15 · Foundation entries, rows 1, 3 and 8

### Slice 17 — The picture on a character's card on Siedziba wears its gear

- **Goal:** the shared picture of a character takes the gear and, given it, shows the first frame of the
  strip of Slice 15's shared part, in a clipped field with today's tokens of size and shift, still and
  hidden from readers. The card of a character on Siedziba gives it `character.gear`. Without gear given it
  draws today's sheet, for the header of Postać until Slice 18 and the tile of „Wyślij na wyprawę” until
  Slice 19. The walk covers the cards of both characters in both layouts, dressed, undressed and after a
  change of gear.
- **Change:** `src/browser/view/character-portrait.tsx` · `src/browser/character-portrait.css` ·
  `src/browser/view/team-cards.tsx` · `tests/view/character-parts.test.mjs` ·
  `tests/view/headquarters-screen.test.mjs`
- **Read:** `.runs/task-cycles/ubrania-na-postaci/task.md:55-58` To do, item 5 · `foundations/decisions.md:5246-5282` D-446, whose new words are Foundation entries, row 5 ·
  `foundations/decisions.md:14741-14755` D-540, whose new words are Foundation entries, row 1 · `foundations/decisions.md:461-477` D-550, whose new words are Foundation entries, row 8 ·
  `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:85-155` Where the expected value comes from to Behaviour, not implementation · `guidelines/testing.md:375-392` Tests on a document imitation ·
  `guidelines/styleguide-browser-view.md` · src/browser/view/standing-figure.tsx (made by an earlier slice) ·
  `tests/view/headquarters-screen.test.mjs:625-690` the case of a character's card · `.the-way/task-cycle/change/walkthrough.md` · `.the-way/task-cycle/change/ui_check.md` · `.claude/skills/loop2-play/SKILL.md:31-115` Start the game, and Operate the game with Playwright CLI
- **Model:** same — the class below `same` is one whose context cannot hold this slice's reading
- **Risk:** none
- **Checks:** the failing case first in `npm test -- tests/view/character-parts.test.mjs`;
  `npm test -- tests/view/headquarters-screen.test.mjs`; `npm test -- tests/view/send-card.test.mjs`;
  `npm test -- tests/invariants/test_browser_view_token_values.py`; `npm run typecheck`;
  `python -B .the-way/elements/common/foundation_check.py`; the walk, headless
- **Depends on:** Slice 16 · Foundation entries, rows 1, 5 and 8

### Slice 18 — The figure and the header of the screen Postać wear the gear

- **Goal:** the figure among the slots stands in the strip of Slice 15's shared part, at today's size and
  place, moving as today, and the picture in the header card shows its first frame; both wear what the
  tiles of the gear show, `character.gear`, also during a manual map run, and change at once when the
  player puts an item on or takes it off. The rule of `src/browser/character-screen.css` that no longer
  meets an `img` of the figure stays until Slice 22. The walk covers putting on and taking off each kind of
  place in both layouts, the box of 32 × 34 holding the dressed figure, reduced motion, and a manual map
  run in which a worn thing broke while the tile still shows it.
  From slice 16: the comment of `character-screen.css` near line 274, if it is in this slice's files, speaks of the idle sheet.
- **Change:** `src/browser/view/character-figure.tsx` · `src/browser/view/character-gear.tsx` ·
  `src/browser/view/character-screen.tsx` · `tests/view/character-screen.test.mjs`
- **Read:** `.runs/task-cycles/ubrania-na-postaci/task.md:55-58` To do, item 5 · `.runs/task-cycles/ubrania-na-postaci/task.md:66-66` Acceptance criteria · `foundations/decisions.md:5222-5245` D-445, whose new words are
  Foundation entries, row 4 · `foundations/decisions.md:461-477` D-550, whose new words are Foundation entries, row 8 ·
  `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `src/browser/AGENTS.md` · `guidelines/testing.md:85-155` Where the expected value comes from to Behaviour, not implementation · `guidelines/testing.md:375-392` Tests on a document imitation · `guidelines/styleguide-browser-view.md` ·
  src/browser/view/standing-figure.tsx (made by an earlier slice) ·
  `tests/view/character-screen.test.mjs:1-60` head of the file, its imports ·
  `tests/view/character-screen.test.mjs:338-366` the case of the header's picture ·
  `tests/view/character-screen.test.mjs:1100-1170` the case of the figure · `.the-way/task-cycle/change/walkthrough.md` · `.the-way/task-cycle/change/ui_check.md` · `.claude/skills/loop2-play/SKILL.md:31-115` Start the game, and Operate the game with Playwright CLI
- **Model:** same — the class below `same` is one whose context cannot hold this slice's reading
- **Risk:** none
- **Checks:** the failing case first in `npm test -- tests/view/character-screen.test.mjs`;
  `npm test -- tests/view/character-gear.test.mjs`; `npm test -- tests/view/character-gear-pick.test.mjs`;
  `npm run typecheck`; `python -B .the-way/elements/common/foundation_check.py`; the walk, headless
- **Depends on:** Slice 17 · Foundation entries, rows 1, 4, 5 and 8

### Slice 19 — The picture on the tile of „Wyślij na wyprawę” wears the gear

- **Goal:** the tile of a character in the card „Wyślij na wyprawę” of the page of a map gives the shared
  picture `character.gear`, and with it the last caller of today's sheet is gone: the picture always takes
  the gear and draws from the strip of Slice 15's shared part alone. The darkening of a tile that takes no
  pick still dims its picture. The walk covers the tiles of both characters in both layouts, dressed and
  undressed, and a tile that takes no pick.
- **Change:** `src/browser/view/send-card.tsx` · `src/browser/view/character-portrait.tsx` ·
  `src/browser/character-portrait.css` · `tests/view/send-card.test.mjs` ·
  `tests/view/character-parts.test.mjs`
- **Read:** `.runs/task-cycles/ubrania-na-postaci/task.md:55-58` To do, item 5 · `foundations/decisions.md:5246-5282` D-446, whose new words are Foundation entries, row 5 ·
  `foundations/decisions.md:14741-14755` D-540, whose new words are Foundation entries, row 1 · `foundations/decisions.md:461-477` D-550, whose new words are Foundation entries, row 8 ·
  `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:85-155` Where the expected value comes from to Behaviour, not implementation · `guidelines/testing.md:375-392` Tests on a document imitation ·
  `guidelines/styleguide-browser-view.md` · src/browser/view/standing-figure.tsx (made by an earlier slice) ·
  `tests/view/send-card.test.mjs:1-60` head of the file, its imports ·
  `tests/view/send-card.test.mjs:296-335` the case of the tiles · `.the-way/task-cycle/change/walkthrough.md` · `.the-way/task-cycle/change/ui_check.md` · `.claude/skills/loop2-play/SKILL.md:31-115` Start the game, and Operate the game with Playwright CLI
- **Model:** same — the class below `same` is one whose context cannot hold this slice's reading
- **Risk:** none
- **Checks:** the failing case first in `npm test -- tests/view/send-card.test.mjs`;
  `npm test -- tests/view/character-parts.test.mjs`;
  `npm test -- tests/view/headquarters-screen.test.mjs`;
  `npm test -- tests/view/character-screen.test.mjs`; `npm test -- tests/view/map-page.test.mjs`;
  `npm test -- tests/invariants/test_browser_view_token_values.py`; `npm run typecheck`;
  `python -B .the-way/elements/common/foundation_check.py`; the walk, headless
- **Depends on:** Slice 18 · Foundation entries, rows 1, 5 and 8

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

### Slice 21 — Today's joined files go, and the documents say how to add a worn thing

- **Goal:** the eight finished files `mage-` and `craftsman-` `idle`, `run`, `death` and `parts` are gone
  from `assets/sprites/`, from `README.md` and from `PACK_OF_SPRITE`; the two commands
  `node scripts/mage-sprites.mjs` and `node scripts/craftsman-sprites.mjs`, run at the end, name no
  obsolete file and change none. `README.md`, the head comments of the two scripts and both copies of the
  skill `loop2-scene-art`, word for word equal, name the layer files and say, step by step, how a new worn
  thing is added: its material for each character, its name in `gear.worn`, the commands, its entry in
  `src/browser/sim/data/worn-things.ts`, its place in `README.md` and `PACK_OF_SPRITE`, the drawings page
  and the tests that name what is missing. The skill's examples and the test of `sheet-frames.mjs` that
  measure the standing mage take the third frame of `mage-bend.png`, that figure whole, with the numbers
  that test asserts unchanged. Nothing a user sees changes, so the slice has no walk.
  From slice 3: `README.md` drops its sentence that the eight old files are named as obsolete but stay; both copies of the skill no longer say the run makes `*-parts.png` in the starting clothes.
  From slice 12: `README.md` no longer says the game draws the death sheets.
- **Change:** `assets/sprites/mage-*.png` · `assets/sprites/craftsman-*.png` · `README.md` ·
  `tests/view/icons.test.mjs` · `.claude/skills/loop2-scene-art/SKILL.md` ·
  `.agents/skills/loop2-scene-art/SKILL.md` ·
  `tests/agent_workflow/test_scene_art_sheet_frames.py` · `scripts/mage-sprites.mjs` ·
  `scripts/craftsman-sprites.mjs`
- **Read:** `.runs/task-cycles/ubrania-na-postaci/task.md:61-61` To do, item 8 · `.runs/task-cycles/ubrania-na-postaci/spec.md:212-216` 11. Beside the choice ·
  `.runs/task-cycles/ubrania-na-postaci/spec.md:56-65` 2. Materials and scripts · `foundations/decisions.md:6129-6147` D-539, whose new words are Foundation entries, row 2 ·
  `foundations/invariants.md:1347-1356` sprite-credits · `foundations/invariants.md:1247-1256` sprite-file-content · `foundations/part_map.md:79-130` build-tools · `foundations/part_map.md:143-161` agent-workflow ·
  `guidelines/coding.md` · `guidelines/coding-node-script.md` · `guidelines/testing.md:1-157` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:375-392` Tests on a document imitation ·
  src/browser/sim/data/worn-things.ts (made by an earlier slice) · `tests/agent_workflow/test_loop2_scene_art_skill.py`
- **Model:** same — the class below `same` is one whose context cannot hold this slice's reading
- **Risk:** trust boundary — `assets/sprites/**`, the pictures the game serves
- **Checks:** `npm test -- tests/view/icons.test.mjs`; `npm test -- tests/mage-sprites.test.mjs`;
  `npm test -- tests/craftsman-sprites.test.mjs`;
  `npm test -- tests/agent_workflow/test_scene_art_sheet_frames.py`;
  `npm test -- tests/agent_workflow/test_loop2_scene_art_skill.py`;
  `npm test -- tests/invariants/test_sprite_file_content.py`; `npm run build`; `npm run drawings`;
  `git ls-files -z -- ':!.the-way' ':!foundations' | xargs -0 rg -U '(mage|craftsman)-(idle|run|death|parts)\.png|kaftan\.png'`,
  whose printed matches are none; `python -B .the-way/elements/common/foundation_check.py`;
  `python -B .the-way/instruction-files/check_instructions.py`
- **Depends on:** Slice 20 · Foundation entries, rows 2 and 7

### Slice 22 — The style guide and the stylesheets speak of the layers

- **Goal:** the style guide says what the screens now draw: the model files of the mage's style and the way
  its materials are joined, the outfit choice of the drawings page, the picture band, the figure, the
  portraits and the met archetype drawn from the layers and the shared part with its stylesheet, in place of
  the standing sheet; no rule of it changes its meaning. The selectors `.camp-member img` of
  `src/browser/styles.css` and `.character-figure img` of `src/browser/character-screen.css`, which meet no
  element since Slices 16 and 18, are gone with the words of the comments that spoke of them. The walk is
  one look at Siedziba and Postać: the fire of the band and the figures still move, and stand under reduced
  motion.
  From slice 11: the line of "The screen of a map run" that says only a described movement may make the mage a figure of several pictures now holds for standing and running too.
  From slice 17: lines 166-175 of the styleguide describe the picture on a character's card only as the idle sheet.
  From slice 18: the comment of `character-screen.css` near lines 273-280 says the box holds the idle sheet, and the rule `.character-figure img` meets nothing now.
  From slice 19: the rule "No value in place of a design token", near lines 165-174, says `character-portrait.tsx` takes the file name of the standing sheet from `scene.ts`, which is now false; `tokens.css` near line 128 and the `Source:` comments of the `*-sheet-width/height` tokens speak of the idle sheet drawn in the field.
- **Change:** `guidelines/styleguide-browser-view.md` · `src/browser/styles.css` ·
  `src/browser/character-screen.css`
- **Read:** `.runs/task-cycles/ubrania-na-postaci/spec.md:212-216` 11. Beside the choice · `foundations/decisions.md:12598-12672` D-389, whose new words are Foundation entries, row 3 ·
  `foundations/decisions.md:5222-5245` D-445, whose new words are Foundation entries, row 4 · `foundations/decisions.md:6148-6166` D-600 · `foundations/part_map.md:143-161` agent-workflow · `guidelines/coding.md` ·
  `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:105-192` No value in place of a design token ·
  `guidelines/styleguide-browser-view.md:850-961` The drawings page, Sections of screens, and A stylesheet of its own for each screen and each shared part ·
  `guidelines/styleguide-browser-view.md:1638-1783` The style of the mage and of the wolf, The screen Siedziba, and The screen Postać ·
  `guidelines/styleguide-browser-view.md:1784-1828` The screen Mapy ·
  `guidelines/styleguide-browser-view.md:1868-1937` The screen of a map run ·
  `.the-way/product-guidelines/styleguide/SKILL.md` · src/browser/standing-figure.css (made by an earlier slice) · `.the-way/task-cycle/change/walkthrough.md` · `.the-way/task-cycle/change/ui_check.md` · `.claude/skills/loop2-play/SKILL.md:31-115` Start the game, and Operate the game with Playwright CLI
- **Model:** same — the class below `same` is one whose context cannot hold this slice's reading
- **Risk:** none
- **Checks:** `npm test -- tests/invariants/test_browser_view_token_values.py`;
  `npm test -- tests/view/camp-picture.test.mjs`; `npm test -- tests/view/character-screen.test.mjs`;
  `git grep -nE 'camp-member img|character-figure img' -- src guidelines`, which prints nothing;
  `python -B .the-way/elements/common/foundation_check.py`; the walk, headless
- **Depends on:** Slice 21 · Foundation entries, rows 3 and 4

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

### Slice 24 — One place lists the layers of an archetype

- **Goal:** `layersOfWardrobe` of `src/browser/drawings/movement-rows.ts` and `layerPictures` of
  `src/browser/view/scene-pictures.ts` list the same layers of an archetype; one of them stands in the view
  and the other place calls it. Behaviour does not change, so the slice has no walk.
  From slice 11: the comment of `src/browser/view/scene-thing.ts` on a thing drawn as layers says a ready figure is one too.
- **Change:** `src/browser/drawings/movement-rows.ts` · `src/browser/view/scene-pictures.ts` · `src/browser/view/scene-thing.ts`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md`
- **Model:** same — the class below `same` is one whose context cannot hold this slice's reading
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-pictures.test.mjs`; `npm test -- tests/view/drawings-list.test.mjs`;
  `npm run typecheck`
- **Depends on:** Slice 23

## Coverage

| What the task requires | Slices or entries |
|---|---|
| To do 1: a drawing of each item on both characters; three kaftans told apart; nothing chosen redrawn | Slices 7, 8, 9; the fibre kaftan joined in Slice 3 |
| To do 2: an item covers its own place's starting clothes, seen again when it goes; shield and carrier cover none | Slices 4, 5, 11, 14, 18 |
| To do 3: every movement; layers in files, six depths, one order in the data; shield under the held thing; shadow, glow and badge as one; loading; no layers for the bend | Slices 2, 3, 4, 5, 9, 10, 11, 12, 14 |
| To do 4: the scene follows the run: the end of „Załóż”, a break, death | Slices 1, 11, 12, 14 |
| To do 5: the five pictures outside the scene; at once; what the tiles show; tutorial and met archetype in starting clothes | Slices 13, 15, 16, 17, 18, 19 |
| To do 6: an item lacking its layer, or with another's picture, stops the tests by name | Slice 9; Foundation entries, row 10 |
| To do 7: the drawings page | Slice 6, with the items of Slices 7, 8, 9 |
| To do 8: scripts, `README.md`, both copies of the skill | Slices 3, 21 |
| To do 9: the foundation's sentences | Foundation entries, rows 1 to 10 |
| Criterion: standing within columns 20–44 and the box 32 × 34 | Slices 4, 18 |
| Criterion: undressed equal pixel by pixel, held by a test | Slices 3, 4, 5 |
| Criterion: dressed equal to what the script joins, the craftsman's dying frames included | Slices 4, 5 |
| Criterion: pictures from a real browser in the request | Slice 23 |
| Criterion: each item looked at in every movement | Slice 23, after the drawings page of Slices 7, 8, 9 |
| Criterion: an earlier saved run loads and shows its gear | Slice 11 |
| Settlements to record, row 1 | Foundation entries, row 2 |
| Settlements to record, row 2 | Foundation entries, row 1 |
| The human's words: the comment of `movements-gathering.ts` | Slice 4 |
| The human's words: clothes on every movement now in the game, fights included | Slices 14, 23 |
| The spec's decision 11: style guide and tables of files | Slices 4, 15, 21, 22 |

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The eight joined sheets and their data stay beside the layers while each place moves over, and go in Slices 20 and 21 | removing them with the first layers — the scene, the pages and the drawings page would have to change in one slice | a few transitional lines written and removed again; the spec's end state is the same |
| The layers of the materials are joined first (Slice 3) and the six new items drawn after the drawings page can show an outfit (Slices 7 to 9) | drawing first — no place would show the drawings in motion | the drawings are judged later; nothing else waits on them but Slices 10 on |
| Two items in each drawing slice, by likeness: kaftans, cap with leggings, shield with carrier | one slice for each item, six in all; all six in one | a slice returned as too large is split by item |
| The living, the dead and the met figure, and the fight, move to layers in four slices | one slice for the scene — over the limit of ten files | until Slice 14 a character in a fight shows its starting clothes, on the task branch only |
| Outside the scene one slice for each screen's part, since each reads the whole style guide and has one test file too long to count whole | one slice for the shared picture and its three callers | none; the shared picture carries two ways of drawing from Slice 17 to 19 |
| The whole `guidelines/testing.md` with the style guide is over the limit of reading, so *Read* names of `testing.md` the rules and leaves out the section "Trust boundaries" but its rows on sprites, and of the style guide, outside Slices 16 to 19, the sections the slice touches | naming both whole — every slice of the view would be reported too large | an executor misses a rule of a section left out; the review of the whole change reads both whole |
| No measurement of the balance inside Slice 1; one quick measurement of every map on the finished code, compared with the last full one, and the full one after the merge by the day's advisor | two full runs inside the cycle | a change of play found only after the merge |
| The style of the canvas stands in a stylesheet of the shared part, `src/browser/standing-figure.css` | widening the rules of `styles.css` and `run-screen.css` | one more file linked in `index.html` |
| Quotations of reworded sentences in tests are brought up in the foundation step | each slice brings up its own — the foundation check would fail until Slice 19 | none |

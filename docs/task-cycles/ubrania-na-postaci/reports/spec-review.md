FAIL

# Review of the spec: Ubrania na postaci

Three findings. The rest of the spec was compared with the task, the foundation entries of the handoff and the code, and gave none.

## 1. In a fight the clothes change only when the fight ends, not when „Załóż” ends or the shield breaks (a requirement changed)

- Task, *To do* 4: the scene "zmienia się w chwili, gdy kończy się „Załóż”, i w chwili, gdy rzecz się zniszczy". The human's words for this cycle add "fights included".
- Spec, decision 4, first row of the table: the character "in a fight" wears `run.character.gear` "of the state the scene last read". Decision 10, point 7 tests "the end of „Załóż”, at a break" without telling a fight from the rest.
- Code: the turns are computed at the attack and shown one after another (D-830), while the gear enters the state only when the fight resolves (`src/browser/sim/run.ts:714-721`).
  - „Załóż” is an action of a fight too (`alsoInCombat` in `src/browser/sim/data/actions.ts`; `src/browser/sim/combat.ts:308`) and may put on any item that fits a place.
  - A shield can break in the middle of a fight (`shieldBlow`, `src/browser/sim/worn.ts`).
- What goes wrong: the player sees the belt movement of „Załóż” end and nothing on the figure for the rest of the fight; a broken shield stays on the arm until the fight resolves.
- Why the builder cannot settle it alone: `CombatExchange` (`src/browser/sim/types.ts:314`) holds no gear after a turn and no mark of the shield's break, and `TurnLook` holds neither. Following the turns needs new data from the simulation and a place in the plan of the fight. The spec names neither, and it allows no change of the rules.
- To settle: does the dress in a fight follow the turn shown, and then what gives the gear after each turn (and what a change of the program, a passed-over turn and reduced motion do to it); or does it follow the state, as a stated departure from *To do* 4 that the orchestrator accepts?

## 2. The dead character loses its grey if decision 5 is followed as written (a contradiction)

- Decision 5 turns the ready sheets, dying among them, into figures of layers, and gives `SceneFigure` a `grey` for the death. The same decision says of the stage: "The stage reads the row of a cell; nothing else in it changes."
- Code: `layerCard` in `src/browser/view/stage-things.ts` calls `pictureMaterial(..., false, false)`, so a layer is never grey whatever its figure says. Only `thingCard` reads `grey`.
- What goes wrong: the character lies in colour after a death, against D-322. The tests on the scene's plain data pass, since `grey` is set there.
- To correct: name the second change of the stage, that the card of a layer takes the grey of its figure.

## 3. Decisions that speak of the idle sheet become untrue and are not among the changed ones (a contradiction with the foundation)

- Decision 1 removes `mage-idle.png`, `craftsman-idle.png` and the sheets of running and dying. *Foundation entries* lists D-540, D-539, D-389, D-445, D-271, D-550, D-720 and `scene-picture-coverage`.
- D-446 is in neither the changed nor the kept list, yet it is the decision of two of the three portraits the change redraws. Its text says "the same part of a frame of its idle sheet in both places", and its *Verification* names as a test "the idle sheet of its archetype drawn 336 by 84 px and 576 by 144 px".
- The *Verification* of D-322 (`foundations/decisions.md`, around line 14575) says the same of the met craftsman, "in the frames of its idle sheet", and of the dying mage, "in the frames of its death sheet".
- What goes wrong: the foundation goes on requiring files that the change deletes, and the tests of the portraits have no changed requirement to point at (`guidelines/testing.md`, "Changing an existing test").
- To correct: add D-446 and D-322, with one sentence of meaning each, or say why their wording still holds for a standing figure laid from layers.

## Checked by a probe, no finding

The materials of both characters were read with `readFigure` and joined with `joinFigure`, bare of items and in `kaftan`.
- The frame counts are 4 + 6 + 6 = 16 for the mage and 4 + 6 + 8 = 18 for the craftsman, as decision 1 says.
- Only frames 7 and 8 of the craftsman's dying have an order of their own, head over near arm, so the depths of decision 3 hold.
- The fibre kaftan fills a pixel in every cell of its place's parts, reaches no row below the box of the torso, and leaves the standing extents unchanged: columns 21-42 and rows 30-63 for the mage, columns 26-39 and rows 35-63 for the craftsman.

Input: `assets/sprite-sources/mage/` and `assets/sprite-sources/craftsman/` at the base commit. The probe was a script `probe.mjs`, run with `node .runs/spec-review/probe.mjs`, that took the lowest and highest filled column and row of each cell and of each standing frame.

## Reaches beyond the handoff

- `foundations/decisions.md`: D-349, D-446, D-541, D-830, D-831 and D-552, and parts of D-316 and D-322; for the size of the scene, the portraits, the met archetype, the turns of a fight, the loading and the death.
- `.the-way/task-cycle/spec/design.md`: for the form a spec has to have.
- Product code: the two scripts of the figures; `figures.ts`, `figure-parts.ts` and parts of `scene.ts`, `actions.ts` and `gear.ts` of the data; the files of the scene, the picture band, the figure and the portrait in `src/browser/view/`, some in part; `src/browser/drawings/`; and parts of `combat.ts`, `run.ts`, `gear.ts`, `worn.ts` and `types.ts` of the simulation. To check what the spec says of the code.

## Working copies

`.runs/spec-review/` held the probe alone; it was removed.

**Unread material:** `guidelines/styleguide-browser-view.md`, read in part: lines 1-197; most of the sections "The drawings page" and "The style of the mage and of the wolf", long lines cut; and single lines found by a search for the figure, the picture band, the canvas and the sprite files. The file is larger than the reading room left in this session, so the rest was not compared with the spec: the sections "The screen Siedziba", "The screen Postać", "The screen Mapy" and "The screen of a map run" above all. Everything else the handoff names was read whole.

**Searches not found or unclear:** none.

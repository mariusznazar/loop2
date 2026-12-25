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

## The orchestrator's answer on finding 1

The task settles it: *To do* 4 has the scene change at the moment „Załóż” ends and at the moment a thing is destroyed, and the human's words for this cycle include fights. In a fight the dress follows the turn shown. How the view learns the gear of each turn is yours to design, within the task's line that the rules of the game, the saved game and the balance do not change; a change of a program, a passed-over turn and reduced motion included.

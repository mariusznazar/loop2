FAIL

# Review of the spec: Walka cios po ciosie

Five findings. 1-3 change what the scene plays; 4 and 5 are small. Paths are relative to the worktree's root; "task" and "spec" are the two files of the cycle's record.

## Findings

### 1. A slower pace makes a beaten creature, or one that is losing its turn, threaten

Spec, section 3, "The pace changed": the rest of a begun turn's steps plays, and "where the slot is longer, the threat fills what remains of it". The sentence has no exception. In two cases it contradicts the task and the spec itself:

- **The last turn, whose steps end in the fall.** After a change from 16x to 1x inside it, the steps end long before the slot does. By the sentence the creature then stands up and threatens until the result. Against it: the same section, "After the last turn its last image stands until the reading of the result", and task, *To do* 4 (the creature falls in the last turn and disappears with the end of the fight).
- **A turn the creature loses.** By the sentence it threatens in the rest of the turn. Against it: the same section, "the lost turn fills the whole of the turn ... the creature does not threaten", and task, *To do* 2 and Q9 ("Zwierzę, które traci turę, nie grozi w niej: przez całą turę widać, że ją traci").

Needed: what stands in the remainder in these two cases. The task points to the last image of the fall, and to the lost turn going on for the creature with the character ready.

### 2. A first attack that is a discovery: does the run-in's share still pass before the first turn?

Spec, section 3, "The time of the turns", takes 300 ms / pace for the run-in at "the reading that brings the attack" and names no exception. At an attack that is a discovery that reading is also a stop. The creature already stands beside the character there (D-322), so there is no run-in to play. The task says for this case "tury zaczynają się po „Wznów”", and the wording it gives D-322 is "the turns of the fight begin at „Wznów”".

The question: do the turns begin at „Wznów” and divide all the time left, or does an empty 300 ms / pace pass first, and what stands in it? The answer changes the begin time of every turn of that fight, and the test of it. Read literally, the spec gives the empty share, against the task's words. The same question holds for a game loaded, or a screen returned to, at that stop. There the spec's rule "No plan is kept" keeps the run-in's share on purpose, so the two paths would give different turns for the same stop unless the spec says which one applies.

### 3. Where does the beaten creature lie at a stop?

Spec, section 10: at a stop at a discovery or a completion in the fight's last minute the creature "lies in its place ... also after a load. It is read from the last fight in the state". The state holds that the creature was beaten and when, but not where the two stood. What "its place" is has to be guessed, and the obvious reuse of today's code gives a wrong one:

- **At the live stop** the character may already have a next action with a walk begun and held. `src/browser/view/scene-memory.ts` places the creature from `shown.x`, which is the walk's destination, while the character is drawn at its start. Reused, it draws the fallen creature at the next prop, away from where it fell. Task, *To do* 4: "Pokonane zwierzę pada tam, gdzie stało".
- **After a load** the character is placed at once at the place of its current action (`mageAfter` / `placeOf`), and the place of the fight is known nowhere.

Needed: the place in each case. For example, live, the place the creature had in the fight, kept in the scene's memory; after a load, beside the place where the character is drawn.

### 4. „Załóż” until task 8: standing or readiness? (small)

Spec, section 5: "the character stands ready through an „Załóż”". Task, *To do* 3: "Bez ruchu z zadania 8 postać stoi". The spec makes readiness a state of its own ("a third kind beside `hitTaken` and `hitHeldOff`"), which is also the character's half of the threat. So the two are different pictures, and the spec replaces the one the task gives. The builder's plays table and its test change with the answer. If readiness is meant, the spec has to name it as a departure from the task.

### 5. The list of foundation entries misses two that this change makes untrue (small)

The spec lists changed and "Unchanged" entries, and neither D-147 nor D-315 stands in either:

- **D-147**, *Rejected*: "an effect over turns shown by a sign on the scene beside the creature as well — the turns of a combat resolve in one game minute, so a sign does not show the run turn by turn". This change adds exactly such signs (stunning, fire, slowing, task *To do* 3) and shows the run turn by turn. A later reader would find the signs rejected by a decision in force. The task quotes D-147 only for the blocked blow.
- **D-315**, *Verification*, "complies": "the character, the creature, the cloud of the scuffle, the dust and the glow of Otulina in the light of the map". The cloud goes with this change. The held weapons, the spell pictures and the signs come, and the spec does not say that they stand in the light, which D-315 asks of everything the scene draws apart from the exceptions it names.

Needed: both in the list of changed entries with what changes.

## Checked and sound

- The arithmetic of section 3 (181 ms at 16x; the numbers of turns shown at 8x, 4x, 2x and 1x; the threat at every pace for 40 turns).
- The places of section 6 with the gap of 14 px, recomputed from the code. The sprite files were measured: the mage's fallen frame reaches column 55, the fox's body begins at column 7 and in its bite at column 3, and the lying craftsman reaches column 45, less than the mage.
- The camera's part of the frame, and the statements about the simulation that the spec leans on: the record of slowing, and a fight whose end lies in the past resolving in the next minute.

## Reaches

- `foundations/decisions.md`, D-386: the spec leans on it. D-315, D-366, D-367: searched for the scuffle after the spec named the entries that mention it; D-315 names it, the two others do not. D-319 and D-555: how the walk and the still frame behave at a stop, for finding 3.
- `src/browser/view/`: `scene-fight.ts`, `scene-memory.ts`, `scene-timeline.ts`, `scene-movement.ts`, `scene-picture.ts`, `scene-archetype.ts`, `scene-host.ts`, `scene-depth.ts`, `stage.ts`, `stage-things.ts`, `stage-finish.ts`, `stage-camera.ts`, `clock.ts`: to check what the spec says of today's scene, its geometry and its drawing order.
- `src/browser/sim/`: `run-readouts.ts`, `combat.ts`, `combat-spells.ts`, and parts of `run.ts`, `game.ts`, `types.ts`, `saved-game.ts`: to check what the turns' record holds and when a fight resolves.
- `src/browser/sim/data/`: `movements.ts`, `creatures.ts`, `scene.ts`, and searches of `actions.ts`, `items.ts`, `maps.ts`: the present data of movements, creatures and places.
- `assets/sprites/`: the outlines of the frames, for the pixel statements of section 6.

**Unread material:** none

**Searches not found or unclear:** none

## Not run

No test, no build and no browser, by the limits of this computer. So the shortest visible turn of 160 ms and the starting lengths of the movements are unjudged here; the spec gives the way to judge them.

## Working copies

One directory, `.runs/review-spec/`, with a text copy of decisions and a script that measured the sprites' outlines. It was removed. No finding rests on a probe, so none is kept.

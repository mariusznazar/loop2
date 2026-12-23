# Findings of the spec review (the reviewer's words)

## Findings

### 1. The page leaves off things that a target's row puts in a hand (decision 9 against 5, 6, D-600 and *To do* 4)

- **Spec:** decision 9 adds "one row for every described movement that a play names". Decision 5 lets one movement serve many targets, with rows that change only the thing, "so one strike serves every weapon".
- **What goes wrong:** with one strike and five weapons the page has one row and shows one weapon. D-600 asks that the page show everything the data give the scene to draw. The task asks that real movements appear with no change of the page's code.
- **Evidence:** `tests/view/drawings-list.test.mjs:313` requires every picture of `SCENE_PICTURES` on the page. Decision 7 puts the pictures of the plays' things into that set, so task 6 would meet a failing test and have to change the page, in the file tasks 7 and 8 also use.
- **Also open:** the label "comes from the action's name". The spec does not say whose name when two actions share a movement, or how the two rows differ when one play has a movement for the way and one for the place.
- **To settle:** what makes a row or a cell (movement, or movement with its things), and its label.

### 2. A play cannot be written for a hit taken (decision 5 against 11 and *To do* 3)

- **Spec:** plays are rows "for each kind of action", with rows for a resource or an item. The checked list has `hit` and `hit held off` as doings played at the place, and concludes "No row needs a field that is missing".
- **What goes wrong:** neither is a key of `ACTIONS` or a kind of `Action` (`src/browser/sim/types.ts`), so neither has a row to stand in. The creature's turn is half of a fight. The task says tasks 6 to 8 add the movement of a turn by data alone. The spec leaves to task 6 only where a turn is read into a doing, not the widening of the table's key, the choice and the page's label source.
- **To settle:** what a doing's kind may be. For example, a set of names in the data that holds the actions and the states that are no action.

### 3. A body cell chosen by leg drawings without turns makes the kick collide with standing (decision 3 against 4 and 11)

- **Spec:** a body cell "may stand for it with one pair of leg drawings alone", and "the cell with the asked legs is taken first". Turns are not mentioned. Decision 4 says that for a kick "its task draws that body cell and adds its row; the description does not change".
- **What goes wrong:** the kick's middle image is torso `upright`, legs `straight+1; straight`. By drawing names alone its pair is `straight; straight`, the same as `lightItem`, `eat`, `equip`, `wrap` and `renew`. Once the kick's cell is added, those five show a kicking body. Kneeling (`bent+3; bent`) and crouching (`bent; bent`) collide the same way, for example `craftCampfire` and `gather` with the torso `stooped`.
- **Why it matters:** the promise of decision 4 fails, and tasks 6 to 8 would have to change this shared form while they run side by side.
- **To settle:** say that the pair includes the quarter turns of both legs.

### 4. The wolf's sheets face left, and the form of a figure has no word for it (decisions 2, 3, 12)

- **Spec:** the wolf's figure takes cells of its present sheets: `upright` from the standing frame, `leaning` from the bite. The shift is "forward and up", and "a figure facing left is mirrored whole".
- **What goes wrong:** `figure-parts.ts` says every drawing shows the figure facing right. The wolf's sheets face left (the comment at `SceneCreatureSheets` in `scene.ts`; `creatureLook` in `scene-timeline.ts` mirrors them for the right). Built as written, a wolf facing right looks left, and "forward" moves it backward.
- **Why it matters:** the test of *To do* 5 would fix whichever reading the builder guesses, and task 6 builds the creatures' turns on it. `figures.ts` may not be answered by redrawing either, since the sheets stay untouched.
- **To settle:** whether a figure states the way its cells face, and that points, shift and mirroring are counted from it.

### 5. A movement's own thing may be missing from the pictures to load (decision 7 against 2)

- **Spec:** decision 2 lets the movement itself name the thing a hand holds "unless the player of the movement gives another". Decision 7 loads "the pictures of the things those plays name".
- **What goes wrong:** a play that names only the movement and leaves its own thing in place names no thing. Read as written, that picture is not loaded.
- **Evidence:** `textureOf` in `src/browser/view/stage-landscape.ts:46` throws "The stage was given no …" for a picture outside the set, so the scene fails, not only the thing. No listed test catches it: the only test of the set is that it equals today's while no play names a described movement.
- **To settle:** the set holds the things of the plays and of the movements they name, and the test covers that on data written in the test.


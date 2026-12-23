FAIL

# Report: review of the spec

Spec: `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md`, read against `task.md` and the code at 79135d51. Five findings. Each can be settled inside the design as it stands; none asks for another way of drawing or describing. All come from reading; I ran no test.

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

## Looked at and not counted as findings

- **`figure.json` of a variant (decision 9).** The task asks only for the labelled gap. A page where versions "that lack the drawings" are told apart does imply that others may have them, and the spec says it can be left out. It is the orchestrator's choice of scope.
- **A change of pace in the middle of an action** may cut a movement once. The spec names this cost; it is narrower than the task's case of a player giving less time.
- **An upright walk on today's characters** slides on still legs in the game until its task draws the body cells. The spec says so, and no such movement enters the game here.
- **D-550, D-271, D-316, D-319:** the lines that stand against the design are each answered by an entry. Keeping the start and the end of a doing fits D-532 ("how far its movement has gone").
- **Settlements 1 to 4** of the task each have their entry.
- **One rounding for the figure** holds also where a scene pixel takes no whole number of canvas pixels, since all layers scale from one origin.
- **Task 4's spec:** its parts, points and placing agree with `figure-parts.ts` and with decision 3.

## Reaches beyond the dispatch

All read only.

- Source: `scene-timeline.ts`, `scene-memory.ts`, `scene-gathering.ts`, `scene-actions.ts`, `scene-picture.ts`, `scene-pictures.ts`, `stage-things.ts`, `drawings-list.ts`, `motion.ts` and `sim/data/scene.ts` (the first 29 000 characters), and parts of `stage.ts`, `stage-landscape.ts`, `sim/types.ts`, `sim/data/actions.ts` and the scene's tests: whether the design fits what it rebuilds.
- D-532, and the start of D-04: what the scene may remember.
- Task 2's worktree at 042656b2, `drawing-unit.ts` and `scripts/drawings.mjs`: how the page draws and loads.
- `reports/parts-coverage.mjs`: the leg pairs of finding 3.

## Unread material

- `guidelines/styleguide-browser-view.md`: only the lines on the scene, several cut short.
- `guidelines/testing.md`: only about its first 24 000 characters.
- D-316: the end of its *Rejected* was not read.
- Everything else the dispatch names was read whole.

## Searches not found or unclear

none

## Working copies

None made; `.runs/spec-reviewer/` was never created. No test was run and no tracked file was changed.

# Review of the revision

PASS

`spec.md` compared with `spec-reviewed.md` against `reports/spec-findings.md`. All five findings are resolved, and I found nothing the revision broke.

| Finding | Resolved | How |
|---|---|---|
| 1. Things left off the page | yes | A row is a movement with what its hands hold, taken from the same function as the set to load (decisions 7, 9). Labels are settled for shared rows, for targets, and for the way and the place. A test holds both. |
| 2. No play for a hit taken | yes | The data hold the kinds of a doing: every action, and the two states that are no action, each with its name (decision 5). The key, the choice and the label use them. |
| 3. Kick and standing collide | yes | A body cell is chosen by both legs' drawings and turns, counted from the torso's turn (decision 3). Checked by hand against the list: kick, kneeling, crouch and standing differ, and the lying figure (`upright+3`, legs `straight+3`) comes out as a turned standing cell. A test holds the kick. |
| 4. The wolf faces left | yes | A figure states the way its cells face; a left-facing cell is mirrored with its points and box before anything else counts (decision 3). A wolf facing left is drawn as its file holds it. A test holds both ways and the shift. |
| 5. A movement's own thing not loaded | yes | The set takes the row's thing or, where it gives none, the movement's own (decision 7). A test on written data holds it. |

**The variant's `figure.json`** is out, by the orchestrator's choice. A variant shows the labelled gap, which is what *To do* 4 asks, and no other part of the spec still relies on the file.

- **Reaches beyond the dispatch:** none.
- **Unread material:** none; of the revised spec I read every changed passage, having read the rest before.
- **Searches not found or unclear:** none.
- **Working copies:** none made. No test was run.

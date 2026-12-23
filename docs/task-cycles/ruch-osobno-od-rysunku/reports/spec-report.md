# Report: the spec

- **Status:** done
- **Spec:** `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md`

## Questions

None waits for an answer. The four *Questions carried to cycle* are settled in the spec:

| Question | Answer | Where |
|---|---|---|
| Compose in the scene, or join first | Compose in the scene, as layers of one figure | decision 1 |
| How a movement is written | Images that name the common drawings of parts, with turns; a figure says how it draws the names, and finished frames are the same form with fewer parts | decisions 2 and 3 |
| How a thing is turned with equal pixels | Two drawings of the thing and quarter turns, eight directions | decision 6 |
| When the arm pictures load | Only once a play of the game's data names a described movement | decision 7 |

## What the orchestrator should know

1. **The spec changes D-550, which the task does not list.** Its *violates* names "a figure of the scene put together in code while Siedziba shows it from a file". The *violates* of D-271 has a like line on the craftsman. The task leaves composing in the scene open, and the *Rationale* of D-316 names movements put together from parts, so I made the lines exact and did not treat them as a bar.
2. **D-710 narrows D-316 and D-319**, which say the beat never follows the pace. A described movement that does not repeat fits into the time its doing has left. The task asks that a player of a movement can give less time and names a short turn of a fight; giving that time to every doing is my choice. The cost of the other way is in decision 5.
3. **Turns of a fight do not exist in the game's state** (`ActiveCombat`: creature, minute of the attack, minute of the result). A turn's movement can be added by data alone only after some task reads turns into a doing. That is one source for all turns.
4. **`figure.json` of a variant** (decision 9) serves task 4 most. The gap label alone would meet the letter of the task. It is there because the task speaks of versions that lack the drawings, so others have them. It can be left out without touching the rest.
5. **`figure-parts.ts` (79135d51) stays unchanged**, so task 4's cycle needs no word about it. It should learn of the figure form: per drawing the cell, the points and, for the torso and legs, the box of filled pixels.

## Ways weighed

Each lost way stands with its reason in the spec, in the decision it belongs to. In short:

- Joining in the browser: pixel reading and a store, for the same image.
- Joining into sheets beforehand: a movement is no longer data alone.
- Free angles: unequal pixels (D-349).
- Offsets of parts: fit one figure's proportions.
- A height in each image: leaves another figure in the air. The feet are put on the ground from the filled box instead.
- Two composing codes, for parts and for frames: they drift apart.
- A script and sources for the arms: the script would copy its input.
- Arms over today's frames: the painted arm is seen twice.
- A choice of movement in a `switch`, or in `actions.ts`: tasks 6 to 8 meet there, or the rules carry the picture.
- Loading at once: one missing unused picture stops the scene (D-552).

## Reasons looked for in the history

- `CHARACTER_HREFS` came with 92ffb59b and the lifted-card rule of `setCard` with 435e07cc. Neither message gives a reason for the part this design rebuilds; the spec says so.
- `characterThing` came with 17f61db9 and `bendFacing` with 8531d93d. Their messages say what they do. The facing toward the prop is kept, as data.

## The four checks

1. **Placeholders and gaps:** none found.
2. **Contradictions:** the lines of D-550, D-271, D-316 and D-319 named above are answered by entries. Two of my own were settled while writing: a part a figure does not draw apart is not "lacking"; a bend goes on counting from the last walk, while a described movement has its own start.
3. **Scope:** one change. Creatures played by descriptions, turns of a fight and the death stay out, and the spec says so.
4. **Two readings:** made single: when "arrival" is, what a repeating movement does over two doings, which body cell is taken, and what a movement on the way does on the page.

The table of actions was checked in two ways. `reports/parts-coverage.mjs` holds its drawings and turns; its run with code 0 is the one its author reported, and I did not run it again. I read each row by eye against the fields of the description. No script checks the columns *When, repeats* and *Special*. No picture of an arm exists, so nobody has seen these compositions.

## Reaches beyond the dispatch

All read only.

- **Decisions D-04, D-82, D-273, D-320, D-365, D-389, D-425, D-532, D-551 to D-555, D-601:** they bind the scene, the loading, the variants and the tests.
- **Source of the view and the data** (`scene-*.ts`, `stage-*.ts`, `sim/data/scene.ts`, `actions.ts`, `archetypes.ts`, `sim/types.ts`), `scripts/craftsman-sprites.mjs`, `build.mjs`, the picture list of `README.md` and the scene tests: what is rebuilt, and what must stay.
- **Task 2's worktree**, at 042656b2: its spec, `src/browser/drawings/`, `scripts/drawings.mjs`, `scripts/drawing-variants.mjs`. How the page lists, loads and refuses. That branch goes on, so decision 9 has to be read against it again when it has merged.
- **Git history** of the scene's files, for the reasons above.
- **Today's sheets of both characters**, enlarged: what of the arms is painted on.

## Unread material

**Unread material:** the middle of the *Verification* of D-271, D-316 and D-322, read in two pieces with a cut between them; the *Rejected* of D-319 past its first ways; most of the scene's tests beyond their search hits; the page `drawings.tsx`, which was only a heading when read.

**Searches not found or unclear:** none for the foundation. No reason was found for the two rules of `stage-things.ts` named above.

## Working copies

`.runs/designer` held six enlarged previews of today's sheets and one text of decisions. It was removed. No worktree, clone or stash was made. No file git tracks was changed.

## Revision after the spec review

- **Status:** done
- `spec.md` was revised in place, once, for `reports/spec-findings.md`. All five findings hold, and each is answered in the spec.

| Finding | Answer | Where |
|---|---|---|
| 1. The page leaves off things a target's row puts in a hand | A row is a described movement together with what the hands hold, so one strike with five weapons is five rows. The label joins the names of the doings that share the row, adds the target where a target's row made the difference, and adds way or place where one play has both. | decision 9; tests in 12 |
| 2. No play can be written for a hit taken | The data hold the kinds of a doing: every kind of action, and the states that are no action, now a hit taken and a hit held off, each with its name. They key the plays, travel in the scene's drawing and give the page its labels. Task 6 adds only where a turn is read into one of them. | decisions 5, 10, 11; tests in 12 |
| 3. A body cell chosen without turns mixes the kick with standing | The posture of the legs is both drawings with their quarter turns, counted from the torso's own turn. Kick, kneeling, crouch and standing are four postures. | decisions 3 and 4; tests in 12 |
| 4. The wolf's sheets face left | A figure states the way its cells face. A cell facing left is taken mirrored, with its points and box, before anything else counts, so shift, turns and mirroring mean the same for every figure. The sheets stay. | decision 3; tests in 12 |
| 5. A movement's own thing may not be loaded | The set holds the thing that ends up in each hand: the play's, or the movement's own where the play gives none. One function lists this for the set and for the page's rows. | decision 7; tests in 12 |

**Scope choice of the orchestrator:** `figure.json` of a variant is out. In these rows a variant's cell is the labelled gap; task 4 brings its figure when it merges. Point 4 under *What the orchestrator should know* above no longer applies, and neither does what it says of variants that have the drawings.

**A choice made while answering:** the two states of a hit stand in the data now although the game reads neither yet. The other way, an empty list for task 6 to fill, would leave the two rows of the checked list without a place.

**The four checks, on the revised text:** no placeholder; decisions 7 and 9 now rest on one function and agree; scope is smaller by `figure.json`; the readings the findings named are made single. I read the changed decisions again, and ran no test or other check.

**Read for the revision:** `reports/spec-findings.md` alone. I took the reviewer's references to `drawings-list.test.mjs:313` and `stage-landscape.ts:46` as given and did not open them.

**Working copy:** `.runs/designer` held the script that made the replacements. It was removed.

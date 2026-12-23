# Spec — Ruch osobno od rysunku: one description of a movement moves every character

- Task: `.runs/task-cycles/ruch-osobno-od-rysunku/task.md`
- Open choice: none

## Intent

Today a character's movement is a sheet of finished frames, drawn for that character alone. After this change the game's data can describe a movement by naming the drawings of a figure's parts, and one description moves the mage, the craftsman and any later character. Tasks 6, 7 and 8 then add the movements of fighting, gathering and the rest by data.

The game itself does not change: it plays no described movement yet, and not one pixel of it differs. A trial movement on the drawings page shows that the description works.

Words used below:

- **sheet** — a picture of finished frames in a row, such as `mage-run.png`.
- **figure** — the data that say how one character or animal draws the named parts of `src/browser/sim/data/figure-parts.ts`.
- **described movement** — a movement written as named drawings of parts, and not as a sheet.
- **image** — one step of a described movement: one posture and how long it lasts.
- **doing** — what the character does now, as the scene sees it: an action, or a state that is no action such as a hit taken, with its target. A turn of a fight becomes one later.
- **play** — the row of the data that gives a doing its movement.

## Goals and non-goals

Goals

1. A movement stands in the data apart from any drawing, with its rhythm, its repetition, when it plays, its image for reduced motion, and what each hand holds (task, *To do* 1).
2. Today's mage and craftsman each have two arms and a body without arms, made from their own drawings (*To do* 2).
3. The scene picks the character's movement in one place, from the data. Standing, walking and bending go through it too (*To do* 3).
4. A figure of several pictures is one figure for its shadow, the glow of Otulina and the badge (*To do* 3).
5. One trial movement with a thing is on the drawings page and nowhere in the game (*To do* 4).
6. The tests of *To do* 5; both copies of the skill `loop2-scene-art`; the picture list of `README.md`.

Non-goals

- A real movement of an action, a resource or a turn of a fight; a drawing of a weapon; a new pose of an animal; things worn all the time; the test that stops an action without a picture. Tasks 6 to 9 do these.
- Moving the death of a character into the one picking place. `fallenThing` stays: a death is a moment with its own time (D-322), and the task names only standing, walking and bending.
- Moving creatures in the game by descriptions. The wolf's figure exists, and a test moves it. The part of the scene that plays it comes with the first creature movement, in task 6.
- Turning a fight into doings. The game has no turns today: `ActiveCombat` holds only the creature, the minute of the attack and the minute of the result.

## Constraints

- Not one pixel of the game differs. The agent compares the scene before and after the change once in the cycle, at the same held instant, for both characters: standing, walking, bending both ways, a fight, a death and Otulina, at both sizes. No such comparison stays as a test (D-87).
- Existing scene tests pass with their expected pictures, frames and places unchanged. A test may change only in how it asks: `mage.bending` and `mage.bendFacing` go (decision 5), so their cases ask the one picking place, and expect the same.
- Pixels of a figure stay equal (D-349): whole-pixel moves and quarter turns only.
- The game rebuilds nothing for a movement at run time and reads no pixels of a picture. A picture comes from a file (D-271).
- The scene remembers only where a drawn thing stands and how far its movement has gone (D-04, D-532).
- The view names no action, resource, item or archetype for a movement (`content-identifiers`, D-18).
- Data import only the simulation (`simulation-isolation`). A function holds at most 200 lines and a file 800 (D-425).
- Nothing of the trial is in what `npm run build` writes.
- The names and rules of `figure-parts.ts` (79135d51) stay as they are; task 4 draws by them. This design needs no change of them.
- The page exists only on task 2's branch. Its row and the look at it come last, after task 2 has merged. This cycle merges after task 2.
- If task 4 merges first, its mage takes the descriptions, and arms are drawn for the craftsman alone. If this task merges first, nothing here waits for task 4.

## Decisions

### 1. The scene composes a figure from several pictures

A character in a described movement is **one thing of the scene that holds layers**, from the back to the front. Each layer is one cell of one picture, at whole pixels from the figure's frame, with its quarter turns. Standing, walking, bending and falling stay one picture, drawn as today.

- *Rejected: joining the layers into one picture in the browser.* It needs reading and writing pixels, a store of joined pictures and its release, for the same image on the screen.
- *Rejected: joining before the commit, one sheet for each movement, character and thing.* A movement would no longer be data alone: each of tasks 6 to 8 would make a sheet per character, and one per weapon again. That is the cost the task removes.
- The foundation leaves room for this: the *Rationale* of D-316 names "movements put together from parts" as a reason for the scene of today. D-550 and D-271 have lines that speak against a figure put together in code. They guard one thing, that Siedziba, Postać and the scene show the same figure, and it stays true, since those screens never show a described movement. The lines are made exact (*Foundation entries*).
- Cost if wrong: the layers are one kind of thing in the scene. Going over to joined pictures changes how they are drawn; the data of movements and figures stay.

**One figure for the scene.** What follows holds for a figure of layers as for a figure of one picture:

- **Shadow.** All its layers stand in one plane, on the line the figure stands on. A layer whose lower edge is above that line is lifted in the plane and never set farther away. Today `setCard` in `stage-things.ts` takes a raised picture for one farther away. It came with commit 435e07cc, whose message gives no reason for this rule; its comment speaks only of pictures reaching below the line. For a thing of one picture the rule stays, since the dust and the props rely on it.
- **Rounding.** The figure's frame is rounded to a pixel of the canvas once, and the layers stand at whole pixels of the scene from it. Rounding each layer by itself could part the arm from the body by a pixel on the way.
- **Glow.** The scene's description of an instant says which of its things is the character, and the glow lies right under that thing, so under the far arm too. Today the stage finds it by the address of its picture (`CHARACTER_HREFS`, commit 92ffb59b, which gives no reason for it); that search goes. *Rejected: keeping the addresses and adding those of the parts* — the stage would go on guessing what the timeline knows.
- **Badge and glow box.** They are measured from the character's frame of 64 × 64 px, never from the layers, so neither moves with the movement.

### 2. A described movement is a list of images that name part drawings

New data file `src/browser/sim/data/movements.ts`. A described movement holds:

| What | Rule |
|---|---|
| Images | At least one. Each names the drawing of the torso, the head, both arms and both legs, and each part's quarter turns, 0 where not given. |
| Shift | Of an image, optional: whole pixels forward and up, by which the whole figure stands off its usual place. A blow that throws back, a hop, a step aside. |
| Order | Of an image, optional: the parts from back to front where the usual order of `FIGURE_PARTS` does not serve. Putting something on with both hands needs the far arm before the torso. |
| Rhythm | A beat in milliseconds for the movement, and for each image how many beats it lasts, 1 where not given. |
| Repeats | Whether it starts again after its last image. |
| When | `way`, `place` or `both`; `place` where not given. |
| Still image | The one image it stands on under reduced motion. Always written, never assumed to be the first. |
| Holds | Which hands hold a thing, none, one or both, and the thing each holds unless the player of the movement gives another. A hand may name none of its own and be filled only by the player. |
| Thing's position | Of an image, for each holding hand: which of the thing's two drawings, and its quarter turns. Not given: the thing is not in the hand in that image, as after throwing it away. |

A second kind of movement names a **sheet** of the character: standing, running or bending. It has today's beat of 160 ms, repeats, and stands on its first frame. The bend plays at the place. So today's movements are rows of the same table.

**Time.** One pure function gives the image for the time passed and the time given:

- with less time than the movement's length, every image shortens by the same share, so the whole movement passes;
- with more time, or none given, the images last as written;
- after the end, a movement that does not repeat stands on its last image, for as long as it is asked;
- the same time asked twice gives the same image. Nothing counts calls.

*Weighed for the form of the data:*

- **Named part drawings (chosen).** The names exist, every figure has a drawing of each, and the movement knows nothing of sizes.
- *Offsets and angles of each part, as in the three.js trial.* Free angles give unequal pixels, against D-349, and offsets fit one figure's proportions only.
- *Frames of a sheet for each character.* That is today's way.

Cost if wrong: an action that these fields cannot say. The checked list below is the guard; task 6, 7 or 8 would then add a field here and meet the others in one file.

### 3. A figure says how it draws the names

New data file `src/browser/sim/data/figures.ts`, with a figure for each archetype and one for the wolf. A figure is a set of part pictures. For each named drawing of a part it gives:

- the picture and the cell that holds it;
- the points `figure-parts.ts` asks of that part, as pixels of the cell;
- for the torso and the legs, the box of filled pixels, which says how low the drawing reaches.

**Finished frames are the same form with fewer parts.** Such a figure gives body cells in the place of the torso and names the parts it does not draw apart: today's mage and craftsman the head and both legs, the wolf the arms too. A named part of that kind is not drawn, and neither is a thing in the hand of an arm the figure lacks. A body cell stands for a torso drawing, and may stand for it with one posture of the legs alone.

- The posture is the near leg's drawing and quarter turns, then the far leg's, in that order. The turns are counted from the torso's own turn, since turning the torso turns the whole body cell. So `straight+1; straight` of a kick, `bent+3; bent` of kneeling, `bent; bent` of a crouch and `straight; straight` of standing are four postures, and a cell drawn for one never shows for another.
- The cell with the asked posture is taken first, then the cell of that torso that names no legs.

**The way the cells face.** A figure states whether its cells are drawn facing right or left. Those of the characters face right, and those of the wolf left, as its sheets do. A cell that faces left is taken mirrored, its points and its box with it, and only then does anything else count. So the rules of `figure-parts.ts`, forward in a shift and the quarter turns mean the same for every figure, and turning a figure to the left mirrors it whole. The wolf facing left is drawn just as its file holds it.

**Where the figure stands.** The base of the torso stands over one fixed column of the frame. The lowest filled row of the torso and the legs, after their turns, stands on the line of the figure; the image's shift comes after that. So a kneeling figure kneels on the ground whatever the length of its legs, and no description holds a height that fits one character. The wolf stands on the line its sheets stand on (`SCENE_FIGHT.sink`).

**What a figure lacks.** One function names the drawings a movement asks for and a figure does not have. The page shows them as a gap. In the scene, a figure that lacks any drawing of a movement looks as it does today, never half drawn. For an animal this is "only in part": the wolf plays what its frames allow and nothing else.

*Rejected: two kinds of figure with two composing functions, one for parts and one for frames.* The same movement would run through two codes, and the parts and the frames would drift apart. *Rejected: the wolf's cells redrawn facing right.* Its sheets serve the fight of today and stay. *Rejected: a height in each image.* It would be measured on one figure and leave another in the air.

Cost if wrong: task 4's mage may want something this form does not say. Its `parts.json` gives the same things (part, drawing, points, order), so its script can write this form. If task 4 merges second, its cycle meets this first.

### 4. Arms and armless bodies of today's characters

Each character of today gets two pictures, finished and committed directly in `assets/sprites/`: its bodies and its arms.

- **Bodies**, seven cells in the 64 × 64 frame of today's sheets, with no arm, hand or sleeve on them: `upright`, `leaning` and `stooped`, each for any legs, and `leaning` with the four leg pairs of a walk. They are made from the character's own frames of standing, running and bending. What the arm covered is filled in from the clothing around it.
- **Arms**, eight cells: `straight`, `slanted`, `bent` and `folded` for the near and for the far arm, each with a closed hand. The far arm is in the darker tones the character's own drawing uses for its far side.
- Only colours that the character's own sheets hold.
- They are made with the skill's own steps (a frame cut, reworked as text, written as PNG), as the bending mage was. The points and boxes in the figure's data are read from the finished picture. A test holds that every point lies on a filled pixel and every box fits its cell.

With a cell of each torso for any legs, no movement of the checked list has a gap on today's characters. A head or legs that differ from the body cell are not seen on them. When a movement needs to show them, such as a kick, its task draws that body cell and adds its row for that posture of the legs; neither the description nor any other movement changes.

Today's sheets are not touched. Standing, walking, bending and falling come from them alone, and so do Siedziba and Postać.

*Weighed for where the drawings come from:*

- **Finished files, no script (chosen).** Nothing is joined: a layer is used as it was drawn. D-539 rules the layers of a joined sprite, so it does not reach these files.
- *Sources and a script as for the craftsman's outfit.* The script would copy its input. These drawings go when the human chooses own drawings in tasks 4 and 5.
- *Arms alone, laid over today's frames.* The painted arm would be seen a second time, which the task forbids.

Cost if wrong: hand-made pixels that look weak. The look on the page is where that is seen, before the merge.

### 5. One place picks the movement, from the data

`movements.ts` also holds the **kinds of a doing**: every kind of action of `ACTIONS`, and the states that are no action. There are two of these now, a hit taken and a hit held off, each a row with its identifier and its name for people. A later state is one more row. The kinds are the keys of the plays, what the scene's drawing carries and where the page takes its labels, so a turn of a fight needs no wider table, choice or label. The game reads neither state yet.

The **plays** give a kind of doing its movement: one row for any target and, where needed, rows for single targets (a resource or an item, such as the shield that holds a hit off) that change only what they name. A row gives:

- its movements: one, or one for the way and one for the place;
- the thing in a hand, where it differs from the movement's own, so one strike serves every weapon;
- whether the character turns to the prop of its target while it plays at the place.

Today it has two rows, `gather` and `patrol`: the bend, turned to the prop. Every other kind has none.

A new pure module of the view makes the choice for the character:

1. The doing's movement for the present phase, on the way or at the place, where a play names one and the figure lacks nothing for it.
2. Otherwise, on the way, the run; at the place, standing.

It names no kind of doing. `bendingOf` and `bendFacingOf` go, since their list of two actions is now data. Tasks 6 to 8 add rows. The scene's drawing of a state carries the doing as its kind, its target and its end. When the game gets turns of a fight, their task adds where a turn is read into a doing of one of these kinds. That is one source of doings for every turn, and no exception in this place.

**What counts the time.**

- The three sheets go on counting from the start of the last walk or placing, as today. After a walk the craftsman's bend therefore goes on from its fifth frame, and any other start would change the picture.
- A described movement has a start of its own, kept in the scene's memory with the end of the doing: for `way` and `both` the start of the doing; for `place` the arrival, or the start of the doing where the character already stands there. Arrival means the end of its last walk, so when a later task walks the character to another spot within one doing, way and place take turns by themselves.
- A movement that repeats goes on without a jump when the next doing plays the same one and no walk lies between. One that does not repeat starts again with each doing.
- The scene gives a described movement that does not repeat **the time left to the end of its doing**, counted at the pace of the reading in which the doing began. So a bite of food at 16× passes whole and is not cut off. A movement that repeats is given no time and keeps its own beat at every pace, as D-364 asks of the bend.
- Under reduced motion the character is at its place at once (D-319) and stands on the still image.

*Rejected: a `switch` over actions in the view* — the task forbids it, and tasks 6 to 8 would meet in it. *Rejected: the movement named in each row of `actions.ts`* — the rules of an action would carry its picture, and a resource or a turn would not fit there. *Rejected: plays keyed by actions alone, widened by task 6* — the key, the choice and the page's labels would change while tasks 7 and 8 add rows to them. *Rejected: giving time only to turns of a fight* — tasks 7 and 8 could then not add a movement that plays once by data alone.

Cost if wrong, for the time left: a change of the pace in the middle of an action leaves the movement at the speed it began with, so it may stand on its last image early or be cut once. It is one value to compute anew.

### 6. A thing in the hand has two drawings and quarter turns

A held thing is a picture with two drawings, each with its **grip**, the pixel it is held by:

- `straight` — the thing hangs straight down from the grip;
- `slanted` — half way between down and forward.

They match the arm's drawings of the same names, and with quarter turns each thing points in eight directions. The grip falls on the arm's `hand`, and the thing lies just behind its arm, as `figure-parts.ts` says. A thing that looks the same both ways names one cell twice.

A quarter turn is made by which corner of the cell goes to which corner of the card. No pixel is made anew, so all stay equal in the hand, in every turn and mirrored. A figure facing left is mirrored whole, with its thing.

- *Rejected: any angle, turned by the graphics card.* Rows of pixels break into steps and shake from image to image, against D-349.
- *Rejected: quarter turns of one drawing alone.* A weapon would point in four directions while the arm points in eight, so in half of a swing it would break from the arm.
- *Rejected: a drawing for each direction.* Eight cells for each weapon, for what turning gives.

Cost if wrong: one more small drawing for each thing of tasks 6 to 8.

The table of things stands in `figures.ts` and is empty until a task brings the first thing. No row of the trial stands in it.

### 7. The game loads part pictures only when a movement of its data needs them

The set of pictures the scene loads is derived from the data. Where at least one play names a described movement, it holds the part pictures of every archetype and the picture of every thing that ends up in a hand. For each play, with each of its target rows, that is the thing the row gives or, where it gives none, the movement's own. One function lists these pairs of a movement and what its hands hold. Both this set and the page's rows are made from its answer, so what is needed is loaded, and what is loaded is on the page. No play names a described movement today, so the game asks for exactly the files it asks for now. The first movement of task 6, 7 or 8 brings them in with no change of the code.

*Rejected: loading them at once.* D-552 stops the scene when any one picture is missing, so a player would carry that risk, and four requests, for pictures nothing shows. *Rejected: loading a picture when its movement starts.* It would be missing in the middle of a map run, against the one set of D-552.

Cost if wrong: none seen today. The four files are in the build either way.

### 8. The trial movement lives with the drawings page

The trial movement, its play and its thing stand in `src/browser/drawings/`, the thing as a PNG there. Nothing of the game imports that directory, and the build of the game copies nothing from it. The command of the page checks the PNG as it checks every picture, and copies it into the page.

- *Rejected: `assets/sprites/`* — the build of the game copies every PNG there. *Rejected: `assets/sprite-variants/`* — its reader refuses a file that is no variant of a drawing of the game.

**The movement** imitates no action. It is one, plays once, and uses everything the description can say:

- every torso drawing, every head drawing, every arm drawing on each arm, and the legs of a walk and of a crouch;
- turned parts, among them an arm in each of the four turns;
- images of different lengths, a shift, and one image with the far arm before the torso;
- the thing in the near hand in both drawings and all four turns, one image with it gone, and the far hand empty;
- the phase `both`;
- a still image that is neither its first nor its last.

**The thing** is an oblong picture whose two ends differ in shape and colour, so a wrong turn or a wrong mirroring is seen at once.

Whichever of tasks 6, 7 and 8 first gives a real movement to both characters removes the trial: its files, the one place that hands it to the page, and the copying of its picture.

### 9. The page shows every described movement by itself

The page's list, a pure function of the data, takes the movements and plays besides what it takes today. For each character it adds the rows below and the trial's row, labelled as a trial. Each cell draws through the same composing code and the same stage as the game (D-600).

- **What makes a row.** A described movement together with what its hands hold, as the function of decision 7 lists them. One strike with five weapons is five rows. Two doings that play the same movement with the same things share a row. The rows follow the order of the plays.
- **Its label.** The names of the doings that share the row, joined by commas. A doing's name is the one the data give its kind, followed by the target's name where a target's row made the difference, as the badge writes „Zbierz · patyk”. Where one play has a movement for the way and one for the place, the label adds which of the two it is, so the rows differ.
- **What a cell loads.** All pictures of the figure and of the things in its hands.
- **Both ways at once.** A cell of a described movement shows the figure twice, facing right and facing left, so the thing in the hand is seen in both also under reduced motion.
- **Time.** All cells of a row share a clock, as now. A movement that does not repeat rests on its last image as a death does, then starts again. Under reduced motion it stands on its still image.
- **On the page a movement stays in its place**, also one that plays on the way.
- **Sizes.** Both sizes of the scene, as every other row.
- **A gap.** A variant of a character is a set of sheets and brings no figure, so in these rows its cell is the labelled gap the page already has, naming the part pictures that are missing. A character's own drawing gets these rows filled when it enters the game with its figure, as task 4's mage does when it merges.
- Creatures get no such rows, since the data give no creature a movement. The change that first makes a creature play one adds its row (D-600).

*Rejected: a row written into the page for each movement* — tasks 6 to 8 would change its code. *Rejected: two rows, one for each way the figure faces* — twice as long a page for the same thing. *Rejected: one row for each movement, whatever the hands hold* — of five weapons the page would show one, against D-600. *Rejected: a figure read from a variant's directory* — the task asks only for the gap.

Cost if wrong: a movement with many things makes many rows. The page grows longer, and nothing is hidden.

### 10. Units and what each needs from the others

| Unit | What it does | Takes |
|---|---|---|
| `sim/data/movements.ts`, new | The movements, the kinds of a doing and the plays | names of parts, actions, resources, items |
| `sim/data/figures.ts`, new | How each figure draws the names; the held things | names of parts, archetypes |
| View: the time of a movement and the choice of it, new, pure | Doing, phase and times to a movement and its image; the plays to the list of movements with what the hands hold | the data; no page, no clock |
| View: the composing of a figure, new, pure | A figure, an image and the things to layers, or the list of what is lacking | the data given to it as arguments |
| `scene-memory.ts` | Also keeps the start, the arrival and the end of the present doing | the readings |
| `scene-timeline.ts` | Asks the two new modules, places the one thing of the character, says which thing it is | both |
| `stage-things.ts` | Draws a thing of one picture as today, and a figure of layers | what the timeline gives |
| `scene-pictures.ts` | Derives the set to load | the data |
| `drawings/` and the page's command | The rows and the trial | the same two view modules |

The two pure modules take the movement, the figure and the things as arguments, so a test moves a figure of its own through the code of the game. The plays reach the picking the same way, so a test adds one by data alone.

### 11. Checked list: every action and what its movement is made of

Every key of `ACTIONS` at 79135d51, 26, and four states. This shows that the description can say each of them. It does not choose the movements; tasks 6 to 8 do.

`a > b` is one after another; `+n` is quarter turns. Walk means near leg `ahead > straight > behind > bent` and far leg `behind > bent > ahead > straight`. *Special* names what is needed beyond parts and rhythm.

| Doing | Torso | Head | Near arm | Far arm | Near leg; far leg | When, repeats | Special |
|---|---|---|---|---|---|---|---|
| `explore` | upright | level > raised | bent+1 | slanted > straight | walk | both, repeats | — |
| `wander` | upright > leaning | level | slanted > slanted+3 | slanted+3 > slanted | walk | both, repeats | — |
| `walkTo` | leaning | level | bent > slanted+3 | slanted+3 > bent | walk | both, repeats | — |
| `walkToCampfire` | leaning | level | bent | bent | walk | both, repeats | — |
| `gather` | leaning > stooped | bowed | slanted > bent | bent > slanted | bent; bent | place, repeats | row for a target; turned to the prop |
| `patrol` | leaning > stooped | bowed | slanted > bent | bent | bent; bent, walk between | way and place, repeats | two movements, or steps within one by the shift |
| `drop` | leaning > upright | bowed > level | bent > slanted+3 > slanted+1 | straight | ahead; behind | place, once | the thing leaves the hand |
| `craftCampfire` | stooped | bowed | slanted > bent | bent > slanted | bent+3; bent | place, repeats | a thing |
| `lightCampfire` | leaning | bowed | slanted | bent | bent+3; bent | place, repeats | a thing |
| `lightItem` | upright | level | bent | bent | straight; straight | place, once | a thing by the item |
| `feedCampfire` | leaning > stooped | bowed | bent > slanted | bent | bent; bent | place, once | the thing leaves the hand |
| `eat` | upright | bowed > level | bent > folded | bent | straight; straight | place, once | a thing by the item |
| `tend` | leaning | bowed | folded > bent | bent | bent+3; bent | place, repeats | a thing by the item |
| `strike` | upright > leaning | level | slanted+2 > slanted+1 > slanted, or a thrust bent > straight+1 | bent | ahead; behind | place, once | a thing by the weapon; time given |
| `kick` | upright | level | bent | slanted+3 | bent > straight+1 > bent; straight | place, once | time given |
| `dodge` | leaning | level | bent | bent | bent > ahead; bent > ahead | place, once | shift; time given |
| `spark` | upright > leaning | level | folded > straight+1 | slanted+3 | ahead; behind | place, once | time given |
| `gust` | upright > leaning | level | bent > straight+1 | bent > straight+1 | ahead; behind | place, once | time given |
| `gale` | upright > leaning | raised > level | straight+2 > slanted+1 | straight+2 > slanted+1 | ahead; behind | place, once | time given |
| `pressure` | leaning | bowed | folded | bent | ahead; behind | place, repeats | — |
| `equip` | upright > leaning | bowed | bent > folded; for a cap bent+1, for leggings slanted | the same | straight; straight | place, once | far arm before the torso; a thing by the item |
| `craft` | leaning | bowed | bent+1 > bent | bent | bent+3; bent | place, repeats | a thing |
| `repair` | leaning | bowed | bent > folded | bent | bent+3; bent | place, repeats | a thing by the item |
| `wrap` | upright | bowed > raised | slanted+1 > folded | the same | straight; straight | place, once | far arm before the torso |
| `sense` | leaning | bowed > level | slanted | bent | bent+3; bent | place, once | — |
| `renew` | upright | bowed | bent | bent > slanted | straight; straight | place, repeats | — |
| hit | upright | raised | slanted+1 | slanted | ahead; straight | place, once | shift back; time given |
| hit held off | leaning | bowed | bent | bent > straight+1 | ahead; behind | place, once | a thing in the far hand; time given |
| death | leaning > stooped > upright+3 | raised > bowed > level+3 | slanted > straight+1 | straight > straight+3 | bent > bent+3 > straight+3; bent > straight+3 | — | sayable; stays on its sheet |
| standing | upright | level | straight | straight | straight; straight | — | sayable; stays on its sheet |

How it was checked: `reports/parts-coverage.mjs` holds the drawings and turns of this table and ends with code 0 when every action of the built data has a row and every name exists. For this spec, each row was then read against the fields of decision 2. The order, the shift, a thing that leaves the hand, rows for a target, a thing in either hand and the two states that are no action are there because rows above need them. `hit` and `hit held off` have their plays under those two states; death and standing need none, since they stay on their sheets. No row needs a field that is missing.

On today's two characters every row plays: the arms and the torso as written, the head and the legs as their body cells have them. The wolf takes what asks for its torso drawings alone and for a shift: it has `upright` from its standing frame and `leaning` from its bite.

If an action is added to the data before this cycle merges, the list gets its row and the check is run again.

### 12. What is tested, and on what

- **On data written in the test**: the time rules; the choice by phase; the start on arrival; a repeating movement that goes on over two doings; a play added by data alone, for an action and for a state that is no action; a doing with no play; a body cell for a kick that leaves standing as it was; a thing at the hand's pixel in every turn and mirrored; what a figure lacks.
- **On the game's figures**: one description, written in the test, moves the mage, the craftsman and a figure made in the test of six separate parts; its torso part moves the wolf, facing each way as asked, its shift forward going the way it faces. The feet stand on the ground line in each.
- **On the stage**: the layers of a figure stand in one plane at the feet's line with the arm raised; the glow lies under all of them; a turned cell keeps its size in pixels.
- **On the data**: every play's movement is lacking for no archetype; every point lies on a filled pixel; every named file is in `assets/sprites/`; the set of pictures to load is today's while no play names a described movement. On data written in the test, the set holds the thing a play gives, the thing a movement brings itself, and none that every play replaces.
- **On the page**: the trial's row at both characters; a gap naming what is missing; a movement added to the data given appears with no other change; one movement with two things gives two rows with two labels; every picture of the set to load is on the page.

## Foundation entries

| Entry | Kind | What it means after the change |
|---|---|---|
| D-710, new: "How is a character's movement described?" | decision; derives from D-18, D-271, D-316; narrows D-316 and D-319 | A character's movement is described in the game's data apart from any drawing, so one description moves every character, and a new character takes it with no movement written anew. The description gives the rhythm, whether it repeats, when it plays (at the place unless it says otherwise), what the hands hold and the still image. Given less time, the whole movement goes faster; given more, it goes no slower; one that does not repeat stands on its last image. Standing, walking, bending and dying stay on the sheets of the archetype. The narrowing: the beat follows no pace, except that a described movement that does not repeat fits into a shorter time of its doing. |
| D-711, new: "How does the scene draw a described movement?" | decision; derives from D-349, D-550, D-552, D-710 | The scene puts the figure together from the part drawings of its archetype by whole pixels and quarter turns, and the figure is one for its shadow, the glow of Otulina and the badge. An animal takes what its frames allow. A figure that lacks a drawing looks as it does with no movement. A held thing is a picture of its own, held by its grip at the hand. The part pictures are among those the scene loads only while the game's data play a described movement. |
| D-18 | decision, one sentence added | A new movement of a character is added by a change of data alone, with no exception for one action in the code of the scene. |
| D-317 | decision, one sentence added | The description of each movement names the image the movement stands on when the system asks for less motion. |
| D-271 | decision, wording fixed by the task (*Decisions in play*), unless task 4 has written it | Only a movement a kept figure of a pack lacks is drawn from that figure, and the craftsman's outfit is the one exception until the human chooses its own drawing. Also: the arms and armless bodies are drawn from the character's own frames in its own colours, and the line against layers in the craftsman's code speaks of its sheets, not of a described movement. |
| D-550 | decision, the sentence on the figure and one line of *violates* made exact | Siedziba, Postać and the scene show a standing figure from the same files. Putting a figure together in code is a violation for what a screen shows from a file, and not for a described movement, which only the scene and the drawings page show. |
| `application-build-drawings` | invariant widened | Nothing `npm run build` writes holds any file of `src/browser/drawings/`, a picture there included. |
| `sprite-file-content` | invariant widened | `npm run drawings` stops also at a bad picture under `src/browser/drawings/`. |

Read and left as they are:

- D-539 — nothing is joined.
- D-540 — the parts are the archetype's own and the data name them.
- D-552 — one set, derived.
- D-364 — the bend is unchanged.
- D-600 — the page shows the new kind of drawing, through the scene's code.
- `sprite-credits` — the four new files join the pack Pixel Crawler in the table of its test.
- The part map — its patterns already cover every new file.

The new decision „How does the scene show what the character does?” is not started here; task 6 starts it.

Other places that must say the same: the table of data files in `guidelines/coding-content-data.md`, the table of view modules in `guidelines/coding-browser-module.md`, the scene layers in `guidelines/styleguide-browser-view.md`, the picture list of `README.md`, and both copies of the skill `loop2-scene-art`. The skill says how to add a movement and its play, how to put a thing in a hand, and what a new figure must have.

## Left to the maker

- Names of types, fields and view modules, and how the two kinds of a scene's thing are told apart in the types.
- The size of the arm cells, the pixels of arms and bodies, and which frame each body is made from. D-415 leaves the look to the maker.
- The trial's sequence, beat and still image within decision 8, its label, the look of the thing, and how far apart the two figures of a cell stand.
- How the page's command names and copies the trial's picture, once task 2's script is in.
- Where the constant of the walk's length stands, so that the memory and the timeline both read it.
- The way of the one-time comparison of pixels, and how the tests are spread over files.

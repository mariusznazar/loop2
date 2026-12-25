# Spec — Ubrania na postaci — założona rzecz jest widoczna na magu i rzemieślniku

- Task: `.runs/task-cycles/ubrania-na-postaci/task.md`
- Open choice: how the layers and depths of worn things stand in files (`assets/sprites/`) and in the game's data; how they are laid over one another in the scene, in Siedziba and on the screen Postać, where CSS alone moves the figure (D-389, D-445); whether the shield and the carrier have one drawing for both figures; how the drawings of the six new things are made, as far as the design depends on it.

Words used below. A *layer* is one of: the body without clothes, the starting clothes of one gear place, one worn item. A *part* is one of the six parts of a figure. A *depth* is the rank of a part, 0 the farthest to 5 the nearest, in one frame of a ready sheet. A *dress* is the list of layers a character shows now.

## Intent

A character shows what it has on its head, torso, legs, second hand and back, in every movement of the scene and in every picture of a player's character outside it, save the tutorial's window. The body, the starting clothes and each item become separate picture files; the game lays them over one another by one rule and one order, so a new item costs drawings and one row of data.

## Goals and non-goals

Goals:

- One rule that turns gear into a dress, used by the scene, the picture band, the screen Postać and the three portraits.
- In a fight, clothes that follow the turn the player sees, and not the end of the fight.
- Undressed figures equal to today's pixel by pixel; dressed ones equal to what the script joins.
- No figure half dressed on any screen, at the first loading included, and a change of gear outside the scene seen at once.
- An item that lacks its layer for a character, or shows another item's picture, stops the tests with a message naming both.

Non-goals: weapons in the hand; items in pockets; layers for the bend sheets; a new drawing of the mage, the craftsman, their starting clothes or the fibre kaftan; any change of the game's rules, of the saved game or of balance; a new library, a new build step or a drawing made at run time by anything but laying ready pixels.

## Constraints

- Task, *To do* 3: a ready-frame layer is divided into six depths, from the farthest to the nearest in the given frame; all layers of a depth are drawn before the next; the order of layers stands in one place of the data; the frame layers load with the scene and the part layers when part pictures load today. Settlement 1: the clothes are separate layer files.
- D-389, D-445: CSS alone moves the figures outside the scene, on the scene's beat, standing under reduced motion, with no loop of drawing. D-272: the portraits are still.
- D-711: a figure is one for shadow, glow and badge; a figure lacking a drawing is never half drawn. D-349: whole pixels, quarter turns. D-550: the same files serve all places. `content-identifiers`: no view file names an item or an archetype.
- `scripts/` may not import the built game when imported (`guidelines/coding-node-script.md`), so the scripts cannot read the order of layers from the data.
- The portraits are drawn at fractional scales (1.3125, 2.25 and 0.9375 of a frame's pixel), where separately scaled pictures may round a row differently.
- Shape of the code today, and its reason: the request that brought it, #241, says "The game draws finished pictures; it is not taught to assemble the mage from parts. New clothes mean running the joining program again." The task's settlement 1 changes the first half; the second stays true.
- A fight is resolved at its last minute, and only then does the run's gear change; the scene shows its turns before that (D-141, D-830). „Załóż” is an action of a fight too, and a shield may break in one. The run's last fight, its turns included, stands in the saved game, whose reader refuses a field it does not know. D-481: the break of a shield gives no event, and the record of a turn holds nothing of it. Whether a blow wore the shield cannot be told from that record, since a blow that took no health may have worn it or not.
- No file may pass 800 lines of code (D-425); `scene-timeline.ts` and `scene-memory.ts` are near it.

## Decisions

### 1. Files: two pictures for each layer of each character

Each character has eleven layers: `body`; `start-head`, `start-torso`, `start-legs`; and the seven items. The starting clothes are split by gear place, because the game must leave out one place's clothes and keep the others. Each layer gives two files in `assets/sprites/`:

- **Frames**, `<character>-<layer>.png`: cells of 64 × 64 in a grid. Columns: the frames of standing, then running, then dying (16 columns for the mage, 18 for the craftsman). Rows: the six depths, 0 at the top. A layer with nothing at a depth has a clear row. Sizes 1024 × 384 and 1152 × 384.
- **Parts**, `<character>-<layer>-parts.png`: one row of 22 cells of 48 × 48, the same cell for the same drawing in every layer, in today's order of `*-parts.png`.

An item's layer is named by the item's identifier in lower-case words with hyphens (`fiber-tunic`), the same in the materials and in the file names.

The eight finished files `mage-` and `craftsman-` `idle`, `run`, `death` and `parts` go: the layers replace them everywhere, and a second copy of the starting figure would be a second truth. `mage-bend.png` and `craftsman-bend.png` stay as they are, one finished picture each in the starting clothes (D-710). The result is 44 layer files, 22 for each character, and four files for each new item.

Rejected:
- a file for each layer and each sheet: 88 files with the parts, eight for each new item, all named in `README.md` and in the list of packs, and each able to take the whole scene away when it fails (D-552);
- one row of all depths in the present form of a picture: the craftsman's row would be 6912 px wide, over what graphics cards take, or would need a file for each sheet;
- one atlas for each character: one request and no gate against half dressing, but against settlement 1, every item edits a shared file, and it grows towards the texture limit;
- storing only the depths a layer fills: smaller files, but the place of a depth in the file would differ by layer and by sheet.

If wrong: the layout is known to the script, the data file and one function of the view, so it changes there; the drawings do not.

### 2. Materials and scripts

- `body.png` and `start.png` stay, pixel for pixel. `kaftan.png` is renamed after its item in both directories, pixels unchanged. Each new item adds one PNG of the size and cells of `body.png` in each character's directory.
- In `parts.json`, `gear.start` stays and says which gear place each part's starting clothes belong to; `gear.worn` lists the names of the worn layers. It gives no gear place: the item's row (`fits`) is the only place that does. The reader refuses a listed layer with no file and a PNG of the directory that is not listed.
- `joinFigure` takes the layers to join as a list from back to front, each being the body, the starting clothes of a named gear place or a worn layer, in place of a list of worn items. It no longer decides what hides what and holds no order of its own. It serves the bend sheets and is the reference of the pixel tests.
- A new function of the same script makes one layer's frames picture: each part of a frame drawn into the row of its rank in that frame's own order. A second makes one layer's parts picture. Both draw with the code `joinFigure` draws with, so a turn or a shift has one implementation.
- The two commands, their names and "nothing is written unless everything joins" stay. The command also names, and does not delete, a file of its character in `assets/sprites/` it no longer makes.

Consequence: the scripts need no order between layers, since they write each layer alone. The order lives in the data only; the tests hand it to `joinFigure`.

### 3. Data

New file `src/browser/sim/data/worn-things.ts`, with:

- **The places worn on the body**: head, torso, legs, second hand and back. Each says which parts its things are drawn on and which depths they can fill in a ready frame:

  | Place | Parts | Depths |
  |---|---|---|
  | head | head | 4, 5 |
  | torso | far arm, torso, near arm | 0, 3, 4, 5 |
  | legs | far leg, near leg | 1, 2 |
  | second hand | far arm | 0 |
  | back | torso | 3 |

  Depths 4 and 5 stand for both head and near arm because in the craftsman's last two frames of dying the head is before the near arm. The table saves drawing empty cards; it is a superset, and a test fails where a layer has a pixel outside it.
- **The order of the layers** within a part or a depth, from back to front, once: second hand, the thing held in the hand, body, legs, torso, head, back. The held thing is an entry of this list, so today's rule "just behind its arm" and the shield's place stand together. A place's entry means its item or, with none, its starting clothes.
- **The layers of each archetype**: the pictures of the body, of the starting clothes of the three places and of each worn item by the item's identifier. The map of items may lack one, so that a test and not the compiler names the lack.

`ScenePicture` gets an optional number of rows, one where not given; a cell is counted along the rows. Only layer pictures use it. `SCENE_MAGES` keeps `bend` as a picture and gives standing, running and dying as the first column and the number of frames in the frames picture. The part cells of `ARCHETYPE_FIGURES` name the body's parts picture; cells, points and boxes keep their numbers.

A figure's `box` stays that of the body with the starting clothes, whatever is worn, so the figure stands at one height and its badge and glow do not move with clothes. In 15 of the mage's 162 described images the hem of the robe is the lowest row, by one pixel, so in a kaftan the mage's feet stand one pixel higher there; accepted. No worn thing on the torso or the legs may fill a row below that box in the same drawing; a test holds it.

Rejected: the order or the hiding rule repeated in `parts.json` (two places to keep equal); the lowest row counted anew for each dress (the figure would jump when an item breaks).

### 4. From gear to a dress

One pure function of the view takes an archetype and its gear, or none for the starting clothes, and returns the dress: the layers in the order of the data, each with its pictures, parts and depths. An item replaces the starting clothes of its own place; second hand and back have none to replace. The main hand and the pockets are not read. An item with no layers for the archetype is treated as not worn, so its place shows the starting clothes and nothing is half drawn; the tests keep this from reaching a player.

Who asks with what:

| Place | Gear |
|---|---|
| The character of the scene in a fight whose turns are planned | the gear the turn shown gives (decision 5a) |
| The character of the scene otherwise, alive or lying dead | `run.character.gear` of the state the scene last read |
| Picture band, figure and header of Postać, card on Siedziba, tile of „Wyślij na wyprawę” | `character.gear` of the team, which the tiles show |
| Picture band in the tutorial's window; the archetype met on a map | none |

The picture band takes from its caller whether its characters wear their gear; the tutorial's window asks for the starting clothes. The run keeps its gear after a death that takes the team's, so the dead character lies in what it had. An old saved run needs nothing: its gear is already in it.

### 5. The scene

- The character and the met archetype become figures of layers (`SceneFigure`) on the ready sheets too. A ready frame gives, for each depth from 0 to 5, each layer of the dress that can fill that depth, whole in the figure's frame and mirrored with it. The thing of one picture stays for the bend sheet, creatures, props and effects.
- `figureLayers` takes the dress. For each part in the image's order it lays, in the order of the data, the layers that cover that part, at the cell, place and turn of the body's drawing, and the held thing at its entry. Without a dress it lays the body alone, which is enough for the weapon's flight and halves.
- `SceneFigure` gets `grey`, as things have, for the death: the character lies grey in all its layers (D-322), and every other figure is in colour. Width, height, badge, glow and shadow read the frame as today. The frame's width is asked of the figure and no longer of the standing sheet's picture.
- The stage changes in two points: it reads the row of a cell, and the card of a layer takes the grey of its figure, where today it is always in colour. The grey is the one things have, done to the picture before the light.
- The frames pictures of both characters are in the set of every scene; the parts pictures of all layers join it under today's condition, a play with a described movement.

Cost: a character in its starting clothes takes 14 cards or fewer on a ready sheet, where it took one.

### 5a. In a fight the dress follows the turn shown

**What the simulation tells.** `encounterTurns`, which the scene already asks for the turns, gives beside the result the gear the character has after each side's action in each turn. It comes from the same resolving that gives the turns, never from a second account of the fight. The resolver returns it next to its `CombatResult`; the minute that resolves the fight, and the passing of that minute, hand it on as a field of their own return beside the state and the events, present only where a fight was resolved. `encounterTurns` alone reads it. It enters neither the state, nor `CombatResult`, nor a turn's record, nor an event, so the saved game, the chronicle and D-481 stay as they are. `resolveCombat` keeps its signature. No rule, number or draw changes.

**What a turn's look holds.** The look of a turn (`TurnLook`) gets the items of the five places as they are before its first step, and each step gets them as it leaves them. The main hand and the pockets are left out, as nothing here shows them. The first turn begins with the run's gear; each next one with what the turn before left. The fall changes nothing.

**When it changes within a step.** An instant of the fight gives the gear beside the character's movement, and the scene makes the dress of it:

- „Załóż”: the thing is on from the end of the character's movement of putting on.
- A shield that breaks at a bite: it is gone from the end of the blow in the character's answer, the moment at which a broken weapon leaves the hand today. A figure that lacks that movement loses it at the end of the step.
- Before the steps of a turn stands what the turn begins with; after them, to the end of the turn or, in the last turn, to the outcome, what its last step left.

**The cases the plan of a fight knows:**

| Case | What the character wears |
|---|---|
| Run-in, the stand before the first turn, the stop at the discovery of an attack | what the first turn begins with, which is the run's gear |
| A turn passed over | what it begins with, through its whole time; the next turn begins with what it left, so a change is late by one short turn and never lost. After a last turn passed over, the outcome brings the run's gear |
| No turns: the map is solved first, or the turns are not counted yet | the run's gear |
| A change of the program | the gear in the looks takes part in the comparison of turns, so a turn that shows other clothes counts as changed (D-831). The scene goes back to the first changed turn as today (D-830), and the figure wears again what that turn begins with, also where it had already put something on |
| A change of the pace | nothing of its own: the change stands at a place in the movement and moves with it |
| Reduced motion | the still picture of a step shows what the step leaves, as the still picture of a break shows the weapon broken; otherwise a change in the last step would not be seen |
| A load in a fight, a return to the screen | the turns divide the whole time as today, so the clothes begin with the run's gear again |
| The outcome | the state's gear again, which equals what the last turn left; a character killed in the fight lies in it |

The team's gear, and so every picture outside the scene, does not follow the turns.

Rejected:
- the dress following the state in a fight: no new data, but „Załóż” ends and nothing shows for the rest of the fight, against *To do* 4;
- the gear or a mark of the break in `CombatExchange` or in the event of a turn: the shortest way, but the turns stand in the saved game, which would change its form, and D-481 excludes both;
- the view working the gear out from the turns: „Załóż” could be, the break of the shield could not, and it would be a second copy of a rule.

If wrong: the times within a step are read in one function of the frame of a fight; the gear of the turns is one field of one answer.

### 6. Outside the scene: one composed strip on a canvas, moved by CSS

The three users share one unit with two parts:

- **The composer.** Given a dress and the loaded pictures, it draws the four standing frames with all their layers, depth by depth, onto one canvas of 256 × 64, one pixel for one pixel, unsmoothed, clearing it first. It draws once for each change of the dress and has no loop.
- **The pictures.** One store for the page loads the standing frames of *every* layer of an archetype, not only those worn, keeps them, and says when all have come. Until then the canvas stays clear in its reserved box; afterwards a change of gear is drawn in the same commit, before the browser paints. Where a picture fails, the canvas stays clear, one line goes to the console in the form the scene's host uses, and the next mounting asks again for what is missing.

The picture band and the figure of Postać show the canvas where they show the sheet's `img` today, and the same keyframes move it. The portraits show the same strip in a clipped field, with today's tokens of size and shift, on its first frame. The files, layers and depths come from the data. The elements stay hidden from readers of the screen.

Why a canvas: the layers are joined at their own pixels before any scaling, so a portrait at a fractional scale cannot show a seam between layers, and nothing is seen before everything is there.

Rejected:
- a stack of `img` elements or of CSS backgrounds, one for each layer and depth: each appears when it loads, so the character is seen half dressed; at fractional scales layers may round apart; about 14 elements for each picture;
- one CSS animation for each layer: animations started at different moments drift apart;
- the scene's stage for these places: a WebGL context for each picture, and D-550 keeps it to the scene.

If wrong: the unit is one component with one interface (archetype, gear), so its inside can change without touching the three places.

This is no second graphics library and no scene, so D-550 holds; the frames still change by CSS alone, so D-389 and D-445 hold.

### 7. The shield and the carrier: a drawing for each character

Each has its own material for the mage and for the craftsman, as every other layer. The shield follows the far arm's four drawings, whose hand points differ between the two; the carrier follows the outline of the back, which differs, the mage's having a cape. The maker may start from one motif and place it for each figure, so that a player knows the same item on both. Rejected: one shared picture hung on a new point of the torso and of the arm — two files fewer, but a second way to lay a worn thing in the script, in the data and in the view, and a carrier that fits neither back.

- **Shield:** on the far forearm, at that arm's depth and behind the arm and what its hand holds, turning with the arm. It is centred on the forearm and not on the hand, and wide enough to be seen past the torso's front edge while the character stands.
- **Carrier:** on the torso's drawings, over the coat and over the mage's cape, below the head and the near arm. It is seen past the back's edge.

### 8. How the six drawings are made

By the skill's way for a thing with no picture: grids written from nothing with `grid.mjs`, over the committed body cells as the guide, under `.runs/`; only the PNG materials are committed and no drawing script is added. They follow the style of the character in the style guide: an outline in the dark shade of the material, three shades over it, the far limb darker, pixels opaque or clear.

- A thing fills only the cells of its place's parts, in all their drawings, whether or not a movement uses them today.
- Clothes cover the body as the starting clothes do; bare body where a sleeve ends is allowed.
- The three kaftans differ in shape as well as in shade: the fibre one is as it is; the leather one and the fur one each get a silhouette of their own, such as the length of the sleeve or the hem, a collar or a ragged edge. They have to be told apart at 1×.
- The fibre cap covers the whole place of the mage's hat; the hat's brim does not show under it. The head's body layer already draws the hair.
- Standing, each thing stays in columns 20 to 44 and rows 30 to 63 of the frame in all four frames, alone and together.

### 9. The drawings page

The characters' rows stay one for each motion and movement. A third choice at the top, beside the map and the streak, sets the outfit of all characters: the starting clothes, each worn item alone, and one full outfit for each item of the torso with the first item of every other place. The options come from the data. The ready motions other than the bend are drawn as figures of layers; the bend's row and the variants ignore the choice. All layers load with the page.

Read so, "the page shows each item in every movement" means that every pair can be shown, not that all stand at once. Rejected: a cell for each outfit in every row — 58 rows, eleven outfits, two characters and two sizes give about 2500 canvases, kept once drawn. If wrong: cells can be added from the same list of outfits.

### 10. What the tests hold

1. Undressed: for both characters, every ready frame and every part cell laid from the committed layer files by the view's function equals `joinFigure` of body and starting clothes. `body.png` and `start.png` do not change, and the maker compares once with the finished sheets of the base commit 8f9d9abf and puts the result in the request.
2. Dressed: the same equality for each item alone and for all 64 outfits, dying frames 7 and 8 of the craftsman included; `joinFigure` gets the order from the data.
3. The committed layer files equal what the scripts write.
4. Each item of `ITEMS` that fits a worn place has, for each archetype, both pictures, with at least one filled pixel in each cell of its place's parts; no two items of an archetype share a file or equal pixels. The message names the item and the character. It also names a layer whose item does not exist or fits no worn place.
5. No pixel outside the parts and depths of the layer's place; none below the figure's box; standing, none outside the columns and rows of decision 8.
6. An item hides the starting clothes of its place and no other; shield and carrier hide none; the held thing lies between shield and arm.
7. Outside a fight the dress in the scene follows the run's gear at the end of „Załóż”, at a break, at a death that takes the gear and in a run loaded from an earlier save; outside the scene the team's gear; the tutorial and the met archetype keep the starting clothes.
8. The composer draws nothing before all pictures have come, and draws a changed dress in one pass, in the order of the scene.

9. In a fight, with turns the game itself resolves:
   - „Załóż” in a turn before the last shows the thing from the end of its movement, with the run's gear still unchanged; a shield that breaks in the middle is gone from the end of that blow, also where the blow took no health;
   - the gear told for the last turn equals the gear of the run once the fight is resolved, for every creature and with either side acting first;
   - each row of the table of decision 5a, among them a change of the program that takes a „Załóż” already shown out of the turns;
   - a run saved after such a fight has the same fields as before, and the events and the records of the turns hold nothing of the break.
10. The dead character is grey in the cards of the stage, in every layer it wears, and a living one in none. The plain data of the scene alone do not hold it.

The existing tests that name the removed files change to what the scene shows, for the reason of D-540 and D-539; those of the portraits, of the met archetype and of the dying character, for the reason of D-446 and D-322. Whether a thing looks right in motion no test says: the maker looks in a real browser (D-554), as the task's criteria list.

### 11. Beside the choice

- The comment at the head of `src/browser/sim/data/movements-gathering.ts` is corrected: resources may share a movement (D-720).
- `README.md`, both copies of the skill, the style guide (the model files of the mage's style, the drawings page) and the tables of files in the guidelines name the new files and say how a worn thing is added. The skill's examples and the test of `sheet-frames.mjs` that measure the standing mage take the standing frame of `mage-bend.png`, the third, which is that figure whole.

## Foundation entries

New entries: none needed. Changed decisions and invariant, with the wording the task gives:

- D-540 (decision) — the figure wears the character's gear of the five places wherever D-272 puts it, save the tutorial; outside the scene it wears what its tiles show, in the scene what it has in that run, and in a fight what the turn shown leaves on it (D-830). Its example of the craftsman in "its own idle sheet" speaks of its standing frames.
- D-539 (decision) — the scripts write each layer of the figures as finished files in `assets/sprites/` and the game lays them over one another; only materials no script has joined are kept out; the bend sheets stay whole; the two sentences of its *Rationale* the task names change.
- D-389 (decision) — each character of the band wears what it wears in the scene; its clearing keeps today's wording. Its examples speak of the standing frames' layers.
- D-445 (decision) — the figure wears the gear of the five places and changes at once; its examples speak of the same layers.
- D-446 (decision) — the still picture of the header and of the card on Siedziba is the first standing frame of the figure in what its tiles show, laid from the layers of its archetype and what it wears; the fields, the scales and the part of the frame stay. Its *Verification* names the strip of standing frames at 336 by 84 px and 576 by 144 px in place of the idle sheet.
- D-322 (decision) — the character falls and lies grey in what it wears, and the met archetype stands in its starting clothes; its text and its *Verification* speak of the frames of dying and of standing in place of a death sheet and an idle sheet. When each plays, the grey and the count of frames stay.
- D-271 (decision) — what the characters wear is among the game's own drawings.
- D-550 (decision) — all places show a figure and what it wears from the same files; its examples and the test of the figure on Postać speak of layer files, and its violation, a standing figure put together in code while Siedziba shows it from a file, becomes a standing figure made of other files than Siedziba's.
- D-720 (decision) — the data name a picture of each item worn at the five places, which enters the game with the item.
- `scene-picture-coverage` (invariant) — each item worn at the five places names a picture no other item names, for each character.

Kept: D-481 (decision 5a adds no event and nothing to a turn's record), D-141, D-830, D-831 and D-532 (their wording already covers clothes as a part of what a turn shows), D-640, D-710 (its sheets of standing, running and dying are now the frames pictures), D-711, D-415, D-452, D-600, D-554, D-272, `sprite-file-content`, `sprite-credits`, `loop2-container-sprites`, `content-identifiers`. The part map needs no change: its patterns cover the new files.

## Left to the maker

- The names of functions, types and view files, and how the view files are split under D-425.
- The pixels, colours and shapes of the six things within decisions 7 and 8, and the shield's exact size.
- Moving an entry of the order of layers, or a place's depths, where the look in the browser shows a thing covered wrongly; the tests follow the data.
- The names and the exact form of the gear told for the turns, and another way for it to reach `encounterTurns` within the simulation, as long as it stays out of the state, the result, the turn's record and the events.
- How the store of pictures reaches the components, and how the tests observe the canvas, which the document imitation does not draw.
- The Polish label of the outfit choice and of its options on the drawings page, taken from the items' names.
- How the work is cut into slices.

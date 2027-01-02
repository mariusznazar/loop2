---
name: loop2-scene-art
description: Scripts, steps and checks for the pictures of the game's scene (cut frames, recolouring, own drawings, scale, colour, flashes), and the rules for drawing the game's icons with the list of icons reserved for planned things. Use in a task that adds or changes a picture, a landscape, weather, an effect or a movement of the scene, or adds a thing, a creature or an action that needs an icon.
---

# loop2-scene-art

Scripts and an order of steps for a task that adds or changes a picture, a landscape, the light or the
weather, an effect or a movement of the scene:
the scene of a map run or a journey, the picture band at the top of Siedziba, the picture behind the login card. A
task that draws an icon needs only the section "Icons". The
scripts read and write PNG with Node.js alone, so there is nothing to install. Run every command
below in the repository's root.

The rules stay where they are, and this skill does not repeat them; read them before the steps:
D-271 (where the pictures come from, and that the colour of an effect stands out from the ground it
stands on), D-314 (the kinds of place), D-315 (what the light and the warmth of the scene fall on),
D-317 (how long effects last, and that the scene shows no flash of its whole area), D-620 (the light and
the weather of a map), D-622 (how a landscape stands in the data and what it keeps clear), D-349
(the scene has two sizes, one and two times its frame of 336 × 152 px: 672 × 304 px in the computer
layout, and in the phone layout the larger of the two that fits the width), D-415 (the maker of a change
picks the colours of the light, the weather and the effects, draws the landscapes, and judges the colour
of an effect against its prop and whether another element covers it, no threshold decides, and the merge
does not wait for the human; only the human changes the colour of the cold layer) and the sections "The screen of a map run" and "The style of the mage and of the wolf" of
`guidelines/styleguide-browser-view.md`. The second gives the style of a new drawing, in which the
craftsman follows the mage and the bear and the fox follow the wolf.

The scene of a map run or a journey is one canvas that three.js draws (D-550). The light of the scene falls on what
the canvas draws, the frost and the specks of light left out, and no picture file holds it (D-315).
Each kind of place has a still picture of 336 × 152 px (D-551), the sky, the ground and the landscape
in full light. The examples below take that of the forest, `assets/sprites/forest-scene.png`, as the
ground: take that of the kind the change is about, and remember it is not what the running game shows.

The options of a script stand in the comment at its head. A file that is no sound PNG (or, for the
frames of `loop2-play` that `flashes.mjs` and `contrast.mjs` read, no baseline JPEG) ends a script with `error: <file>: <what is wrong>` and
exit code 1, and no output file is written. Working files, cuts, previews and grids go under `.runs/`,
which git ignores; a picture reaches `assets/sprites/` only as a PNG with pixels alone, which the
scripts write. A preview shown to the human goes as a screenshot, as `loop2-play` gives it.

## The order of steps

A task goes through as many steps as its picture needs; most stop at the second.

1. **The picture from the pack.** The pack's sheet is outside the repository, in the pack's own
   download. Look at a piece of it, and write down where the frames are: the pixel of the first
   frame's top left corner, the size of a frame and their number.

   ```sh
   node .claude/skills/loop2-scene-art/preview.mjs --scene <sheet.png> --crop <x>,<y>,<w>,<h> --scale 4 --out .runs/<name>/look.png
   ```

2. **The frames moved unchanged.** The cut takes every pixel of the strip as the sheet holds it, and
   reads the file it wrote back and compares it with the sheet, pixel by pixel:

   ```sh
   node .claude/skills/loop2-scene-art/sheet-frames.mjs cut <sheet.png> --at <x>,<y> --frame <w>x<h> --count <n> --out assets/sprites/<name>.png
   ```

   It ends with `differing pixels: 0 of …`; any other number is exit code 1 and the first pixels that
   differ. `compare` runs the same comparison on a file that is already there, which is how to check
   a file somebody else cut.

3. **The colours changed.** `recolor.mjs` writes only colours that a pixel of a named picture holds,
   so no new colour comes in; name the pictures the colours may come from, those of the scene and of
   the packs, with `--palette`, and limit the change to a rectangle with `--region`.

   ```sh
   node .claude/skills/loop2-scene-art/recolor.mjs <in.png> <out.png> --map #aaaaaa=#5a3d23 --palette assets/sprites/forest-scene.png --palette assets/sprites/sticks.png
   ```

4. **A frame reworked as text.** A frame becomes one letter to a pixel, a few pixels are changed by
   hand in the text, and the text becomes a PNG again, with the faults it has named. The warnings
   (a pixel with no neighbour, a figure that does not reach the last row, a size that differs from
   the reference) leave the file written and are for you to weigh.

   ```sh
   node .claude/skills/loop2-scene-art/grid.mjs to-grid <sheet.png> .runs/<name>/frame.txt --at <x>,<y> --size <w>x<h> --trim
   node .claude/skills/loop2-scene-art/grid.mjs to-png .runs/<name>/frame.txt <out.png> --reference <the grid before the edit>
   ```

5. **The game's own drawing.** A picture of the game is its own drawing and no further pack comes in
   (D-271): a picture of the pack the game still uses, Pixel Crawler, stays until the human chooses the
   own drawing that takes its place. A variant waits for that choice in `assets/sprite-variants/` (D-601),
   as its `README.md` gives.

6. **A thing with no picture yet.** A thing with no picture in the scene, such as the prop of a new
   resource, the maker of the change draws, in the spirit of the pictures of Pixel Crawler and traced from
   no picture of a pack (D-271); the merge does not wait for the human (D-415). It is written as a grid
   from nothing, one letter to a pixel, and `grid.mjs to-png` of step 4 makes it a PNG:

   ```sh
   node .claude/skills/loop2-scene-art/grid.mjs to-png .runs/<name>/<thing>.txt assets/sprites/<thing>.png
   ```

   - Look first at the things that stand beside it: `grid.mjs to-grid` of `moss.png`, `sticks.png` or
     `berry-bush.png` shows their size, 12 to 27 px high beside a mage of 34, a dark outline of one pixel
     and four to eight colours.
   - Give it a shape no other thing has, not a colour alone, and draw no light of a fire and no shadow on
     the ground, which the scene lays (D-315).
   - Look at it on the ground of the kinds of place it may stand in, snow and bare ground alike, at both
     sizes of the scene, `preview.mjs` with `--scene <still>` and `--scale 1` and `--scale 2`, with the
     cloud of dust beside it, and make the second and third checks below.
   - A prop of a resource enters `SCENE_PROPS` in `src/browser/sim/data/scene.ts` with its place, the
     place of the mage at it (`mageAt`, `mageFaces`) and the one across it (`across`), and with it the
     movement the resource is gathered in (section "Movements"); `tests/view/scene-props.test.mjs`
     holds where it may stand, that no other resource has its picture, and that each character of
     `ARCHETYPE_FIGURES` (the mage, the cook and the craftsman) stands in the frame at both places and
     leaves a part of the prop seen. The file enters point 2 of the list of `README.md` and `PACK_OF_SPRITE` in
     `tests/view/icons.test.mjs`, under the game's own drawings.

## The three checks

Each check gives numbers and an image for the description of the request, and the maker of the
change judges from them; the merge does not wait for the human, who may have any of it changed
afterwards (D-415). A check sets no threshold: a threshold binds only where a decision gives one, as D-271
gives the frost 3:1 against the ground, and a number that looks low is no ground to write a threshold
into a decision, a test or a rule of style.

1. **The scale of a new drawing against the mage or the wolf.** Measure the figure each frame draws,
   the new one and the mage's or the wolf's, and set the numbers side by side; `#<w>` after a file
   name is the width of its frames:

   ```sh
   node scripts/mage-sprites.mjs --standing .runs/<name>/mage.png
   node .claude/skills/loop2-scene-art/sheet-frames.mjs measure .runs/<name>/mage.png <new-frame-file>#<w>
   ```

   The numbers are in pixels of the scene, which the screen shows once or twice as large
   (D-349): twice in the computer layout, and once or twice in the phone layout.
   Choose the figure to compare with: the mage for a character, the mage or the wolf for a creature. The
   first command writes the standing mage in its starting clothes, the first frame of standing, from
   the mage's materials into a working file, and changes nothing in `assets/sprites/`.

2. **The colour of an effect against the prop it stands at, and not against the ground alone.**

   ```sh
   node .claude/skills/loop2-scene-art/contrast.mjs --effect <effect.png or #rrggbb> --ground assets/sprites/forest-scene.png@<x>,<y> --prop assets/sprites/sticks.png@<x>,<y>
   ```

   A sample is `<picture>@<x>,<y>`, one pixel of a picture, or `#rrggbb`. Name a sample for each
   colour of the prop that the effect lies over or against, not for one convenient pixel, and as
   many of the ground. Which prop an effect stands at, and where, is in `src/browser/sim/data/scene.ts`.
   Samples of picture files are before the light of the scene: the canvas lays the light of the map's
   time and weather, that of the fire, shadows, fog, glow, blur and the warmth or the gold over what it
   draws. A frame of the running
   game (`loop2-play`, in a browser that draws with the graphics card, its section "Check the look of
   the scene") shows them, and `--ground` and `--prop` read it, but a frame is the screen
   scaled down to fit 800 px, lossy (JPEG) and with its colour at half resolution, so a pixel of it
   is an approximation: good for a broad area such as the snow, not for a prop drawn in thin
   strokes. For such a prop take the sample from its sprite file or from a full-size PNG screenshot,
   which `--ground` and `--prop` read as they read any picture. Take it with a map run going and not
   paused, since the pause greys the scene (the first map run of a game starts paused: „Pomiń samouczek”, then „Wznów”), and read the page's numbers beside it:

   ```sh
   playwright-cli screenshot --filename=.playwright-cli/shot.png
   playwright-cli eval "JSON.stringify({ ratio: window.devicePixelRatio, scene: document.querySelector('.scene').getBoundingClientRect() })"
   node .claude/skills/loop2-scene-art/contrast.mjs --effect <effect.png> --ground .playwright-cli/shot.png@<x>,<y> --prop .playwright-cli/shot.png@<x>,<y>
   ```

   The screenshot is the page at its full size, a window of 1280 × 720 px at the pixel ratio 1 giving
   a file of 1280 × 720 px, saved where `--filename` says, as `loop2-play` gives it. The scene is
   672 × 304 px on the screen in the computer layout, twice its frame (D-349), so the pixel `sx,sy`
   of the scene is the block of 2 × 2 pixels of the screenshot whose top left lies
   `round(left) + 2*sx` across and `round(top) + 2*sy` down, with `left` and `top` of the rectangle
   the second command prints; any of the four pixels of the block is the sample of a prop or a
   figure, which stand at the size of their pictures, while the light, the blur and the far trees may
   give the four pixels different colours, so sample the ground at more than one. Where the ratio is
   not 1, multiply every number by it first. This holds for a window whose page area is 1280 px wide
   or wider; in the phone layout the scene may stand at its smaller size, 336 × 152 px, where
   a pixel of the scene is one pixel of the screenshot, so read the width the second command prints
   before you count.

3. **Whether the effect is covered by another element of the scene.** Lay the effect and every
   element that may cover it over the still picture of the kind (`--scene`, the forest's where left
   out), in the order of the layers of the scene that the section
   "The screen of a map run" of the style guide gives, the last `--put` on top, and look at the preview.
   The still picture holds the sky, the ground and the landscape already, and the preview shows no light and
   none of the elements of the page that stand over the canvas (the badge, the plaques, the flying
   icon), which cover what lies under them. The mage the command below lays, `.runs/<name>/mage.png`, is the
   file that `node scripts/mage-sprites.mjs --standing .runs/<name>/mage.png` writes, as in check 1:

   ```sh
   node .claude/skills/loop2-scene-art/preview.mjs --crop <x>,<y>,<w>,<h> --out .runs/<name>/layers.png --put <prop.png>@<x>,<y> --put <effect.png>@<x>,<y>#<frame>/<w> --put .runs/<name>/mage.png@<x>,<y>
   ```

   A picture is laid by the box of its visible pixels, its top left corner at the place named in the
   pixels of the scene. The game places a frame by its whole cell (`ScenePicture` and
   `SceneSpot` in `src/browser/sim/data/scene.ts`: the cell's left edge and the line it stands on,
   its bottom edge). Turn the game's place into the preview's with the box `sheet-frames.mjs measure`
   prints for that frame, `x L-R, y T-B` of its cell: the preview's x is the cell's left edge plus L,
   its y the cell's top, which is its bottom edge less the frame's height, plus T. The box differs
   from frame to frame, so take it for each frame laid. Try the places the mage and the wolf stand
   at, not one.

## The frames of the mage, of the craftsman and of the cook

A frame of the mage, of the craftsman or of the cook is changed in its materials, `assets/sprite-sources/mage/`,
`assets/sprite-sources/craftsman/` or `assets/sprite-sources/cook/`, and joined by its script, never in the
finished file, so the steps above write no `assets/sprites/mage-*.png`, no `assets/sprites/craftsman-*.png`
and no `assets/sprites/cook-*.png`. The script writes, for
each layer (`body`, `start-head`, `start-torso`, `start-legs` and each worn thing), the frames of standing,
running and dying, `assets/sprites/<character>-<layer>.png`, and the drawings of the parts for a described
movement (section "Movements"), `<character>-<layer>-parts.png`. The game lays the layers of what a
character wears over its body. After a change of a part, a drawing or a point,
bring the character's figure in `src/browser/sim/data/figures.ts` to the same cells, points and boxes;
`tests/mage-sprites.test.mjs` and `tests/view/scene-figure.test.mjs` fail while they differ.

```sh
node scripts/mage-sprites.mjs
node scripts/craftsman-sprites.mjs
node scripts/cook-sprites.mjs
```

## A new worn thing

A thing worn on the body is one whose item has `head`, `torso`, `legs`, `secondHand` or `back` as its
`fits`. `<name>` is its identifier in lower-case words with hyphens, `fiber-cap` for `fiberCap`.

1. Draw its material for each character, `assets/sprite-sources/mage/<name>.png`,
   `assets/sprite-sources/craftsman/<name>.png` and `assets/sprite-sources/cook/<name>.png`, of the size and cells of `body.png`, each pixel opaque or
   clear, drawn in the cell of every drawing of the parts of its place (`WORN_PLACES` in
   `src/browser/sim/data/worn-things.ts`).
2. Add `<name>` to `gear.worn` in `assets/sprite-sources/mage/parts.json`,
   `assets/sprite-sources/craftsman/parts.json` and `assets/sprite-sources/cook/parts.json`.
3. Run the three commands above; each writes `<character>-<name>.png` and `<character>-<name>-parts.png`
   in `assets/sprites/`.
4. Add its entry to `worn` in `src/browser/sim/data/worn-things.ts`, the item's identifier with
   `layer("<name>")`.
5. Name the six new files in point 2 of the list of `README.md` on the graphics and in `PACK_OF_SPRITE`
   in `tests/view/icons.test.mjs`, under the game's own drawings.
6. Run `npm run drawings` and look at the characters in the outfits that hold the new thing.
7. Run the tests that name what is missing: `tests/view/worn-coverage.test.mjs` (an item with no layer,
   or a part it is not drawn on), `tests/mage-sprites.test.mjs` (a pixel outside its place, a file
   that differs from the materials), `tests/cook-sprites.test.mjs` (only a file of the cook that differs
   from the materials, and the standing cook outside columns 16 to 47 or rows 30 to 63; a pixel of a worn
   thing outside its place is not caught for the cook as it is for the others) and `tests/view/icons.test.mjs` (a file not in the lists of point 5).
   Add the thing to the lists written by hand in `tests/view/scene-pictures.test.mjs` (`GAME_LAYERS`),
   `tests/view/standing-figure.test.mjs` (`LAYERS`), `tests/view/drawings-list.test.mjs` (`LAYERS`) and
   `tests/view/drawings-page.test.mjs` (the outfits offered).

## Movements

A character's movement is data, apart from any drawing, so one description moves every character
(D-710); the scene puts the figure together from part drawings (D-711). The names of the parts and of
their drawings are in `src/browser/sim/data/figure-parts.ts`. An animal moves by rows of its own frames
(D-834, section "An animal in a fight").

### A movement and its play

Both are rows of `src/browser/sim/data/movements.ts`, and a movement is added by these two rows alone,
with no line of the view changed (D-18). The movements of gathering stand in
`src/browser/sim/data/movements-gathering.ts` and those of the other actions outside a fight in
`src/browser/sim/data/movements-doings.ts`, and those of a fight in
`src/browser/sim/data/movements-fight.ts`, each with its plays; those of the actions that a branch with no
number opens (D-772), outside a fight and in it, stand in `src/browser/sim/data/movements-branches.ts`,
and those of the two cookings and of the dressing in `src/browser/sim/data/movements-cooking.ts`, with their plays.
`src/browser/sim/data/movements.ts` takes all five in. The stances they share are in
`src/browser/sim/data/movement-legs.ts`.

1. The movement, in `MOVEMENTS`, of `kind: "described"`:
   - `images`: each names a drawing of all six parts, with `turns` (quarter turns against the clock on
     a figure facing right) where not 0, and may give `beats` (1), `shift` (`forward` and `up`, whole
     pixels), `order` (the parts from back to front) and `things` (below);
   - `beatMs`, `repeats`, and `still`, the index of the image shown under reduced motion (D-317);
   - `when`: `way`, `place` or `both`, `place` where not given;
   - `holds`: the hands that hold a thing of the movement, each with a thing or with `null` for the play
     to fill; `{}` where it brings none. The weapon the character wields is never written here;
   - `weaponHand` and, in each image, `weapon`: whether the weapon stays in the hand ("The weapon hand of a
     movement" below).
2. Its play, in `PLAYS`, under the kind of the doing. The kind of an action is its key in `ACTIONS`.
   The states that are no action are the rows of `STATES` (`hitTaken`, `hitHeldOff`, `readiness`); a new
   state is one more row there, and `src/browser/view/scene-fight-frame.ts`, which reads the fight, makes
   it a doing. `readiness` is the state of standing ready, and its movement repeats.
   - `movements`: one identifier, or `{ way, place }` for two movements, each then playing in its
     phase whatever its `when` says;
   - `things`: the thing in a hand where it differs from the movement's own;
   - `targetInHand`: the hand that holds the thing the action is done with, the thing under the target's
     identifier, in place of the movement's own thing; the movement holds that hand, and a target with no
     row in `THINGS` leaves it empty (D-832);
   - `turnsToProp`: the character turns to the prop of the target while it plays at the place;
   - `walksAcross`: after each repeat at the place the character walks to the other side of the prop of
     the target (`across` in `SCENE_PROPS`) and repeats it there, in turn to the end of the doing; the
     movement is described and repeats. A target's row with `walksAcross: false` keeps it on one side;
   - `targets`: rows for single targets (a resource or an item) that change only what they name.

A movement that does not repeat fits into the time left of its doing where that is shorter than its
length, and otherwise stands on its last image; a repeating one keeps its beat at every pace.

Each resource is gathered in a described movement, at a prop that no other resource has (D-720, D-364).
Resources may share a movement, so a new resource adds its row in `GATHERING_TARGETS`, which „Zbierz” and
„Obchód” both take, naming a movement of `GATHERING_MOVEMENTS`. Where none of them suits it, add one that
repeats: a hand takes a few pixels and a difference of the hands alone is not seen on a phone, so make it
differ in the height of the body, the number of hands at work or the rhythm. Its images together last at
most about 1.8 s, so that it shows whole at 4×, and `still` names the image that says what the character
does.

`tests/view/gathering-movements.test.mjs` names a resource that lacks a movement, and a shift of a part of
a pixel.

Each action outside a fight, other than „Zbierz” and „Obchód”, shows a movement (D-720). Actions may share
a movement and a held thing, as the four „Zaklnij” show those of „Otul”, and „Idź”, „Idź — ognisko”,
„Idź — piec”, „Idź — podopieczni” and „Idź — obóz” go in the ordinary step, the sheet `run`, with the weapon
in the hand and no other thing. A new action adds its row in `DOING_PLAYS`,
under the kind of the action, and, where no movement of the data suits it:

1. a described movement in `DOING_MOVEMENTS`, with `still` naming an image that shows the thing in the
   hand, if there is one. It repeats, but where the action is one short gesture. `when: "both"` in the
   movement plays it on the way too, in place of the run;
2. where the movement holds a thing the data lack, its picture and its row in `DOING_THINGS` in
   `src/browser/sim/data/things-doings.ts` ("A thing in a hand" below).

A character that stands at the right edge of the scene has 29 pixels from its middle to the frame, so
what tells the action fits there. The hand and the thing leave the face free in at least a part of the
movement; an image whose thing lies over the face names another `order` or the other hand. The badge of
the action hides on a phone what stands higher than the mage's hat, so a raised thing stays below it.
Sparks and flames in the hand flash at most three times a second.

`tests/view/doing-movements.test.mjs` names an action that lacks a movement.

### A thing in a hand

A thing is a row of `THINGS` in `src/browser/sim/data/held-things.ts`, which takes in `DOING_THINGS` of
`src/browser/sim/data/things-doings.ts`, under its identifier: its
`picture` and the two drawings `straight` (hangs straight down from the grip) and `slanted` (half way
between down and forward), each a `cell` of the picture and its `grip`, the pixel it is held by, drawn
as a figure facing right holds it. Quarter turns give the eight directions; a thing that looks the
same both ways names one cell twice, and one never held aslant may show in `slanted` another state of
itself, such as the belt worn. The grip falls on the arm's `hand`, and the thing lies just
behind its arm.

- The movement names the hand in `holds`, with the thing's identifier or `null`.
- Each image in which the thing is in the hand says which drawing and turns:
  `things: { near: { drawing: "slanted", turns: 1 } }`. A holding hand not named has nothing in that
  image.
- A play gives another thing, or fills a `null`, with `things: { near: "<thing>" }`, in its row or in
  the row of a target. It does so only for a hand the movement holds.

### The weapon hand of a movement

The near hand holds the weapon of the main hand (D-540), and every movement says in `weaponHand` whether
that hand is `free` for it:

- `busy`: the near hand gathers, works, steadies or works at what the far hand holds, or holds a thing of
  the movement. The weapon is not seen, and no image gives `weapon`.
- `free`: the near hand only rests or swings, or casts a spell in a fight. Every image gives `weapon`: the
  `drawing` and `turns` of a thing in a hand and, where needed, `shift`, whole pixels that move the grip off
  the hand along the weapon. One pose serves every weapon, those to come included; an image's `own`
  gives one weapon a pose of its own where the shared one cannot serve it, as the pickaxe's wide head
  near the face or the ground.

Pick the pose so that the weapon clears the face and the beard, stays above the ground, still lies on the
hand and, in the image of `still`, shows at least half of its drawing; the spear is the longest and the
knives are covered the most. The ready frames, which are no parts, take the hand and the pose from
`READY_HANDS` in `src/browser/sim/data/ready-hands.ts`, one row for each frame of an archetype's sheet; `own`
gives one weapon a pose of its own there, which with `behindHead` lies under the head. Of the ready frames the rule of the half holds
in those shown under reduced motion, save the last two of the craftsman's dying, where its head lies before
the arm. `tests/view/weapon-hand.test.mjs` names every movement and image, and `tests/ready-hands.test.mjs`
every ready frame, that lacks a pose or breaks these rules. Look at the weapons in „Broń” of the drawings
page, alone and with a full outfit.

A new picture in `assets/sprites/` also goes into point 2 on the graphics in `README.md` and into the
table of packs `PACK_OF_SPRITE` in `tests/view/icons.test.mjs`.

### What a new figure needs

A character's figure is a row of `ARCHETYPE_FIGURES` in `src/browser/sim/data/figures.ts`:

- `drawnFacing`, `frame`, `baseColumn` (the column the base of the torso stands over, facing right)
  and `sink` (the rows of the frame below the ground line);
- `torso`: for each torso drawing a cell with its picture, the points `base`, `neck`, `nearShoulder`,
  `farShoulder`, `nearHip` and `farHip`, and the `box` of its filled pixels;
- `parts`: for `head`, `nearArm`, `farArm`, `nearLeg` and `farLeg` a cell for each drawing, with its
  points (`neck` for a head, `pivot` and `hand` for an arm, `pivot` for a leg, a leg also its `box`),
  or `null` for a part painted into the body cells. A part that is `null` is not drawn apart, and
  neither is a thing in the hand of such an arm.

The mage, the craftsman and the cook draw all six parts apart, so the head and the legs show as the movement
names them. The lowest row of the torso and the legs stands on the ground, and nothing holds the head
above it: of a figure lying down, look on the page whether the head and the brim of the mage's hat stay
above the ground, and name another drawing of the head where they do not.

Its row in `READY_HANDS` gives the near hand of every frame of its sheet ("The weapon hand of a movement"
above).

To take the movements of the game it needs every drawing that the movements of `PLAYS` ask for;
`tests/view/scene-figure.test.mjs` fails where an archetype lacks one, and holds every point to a
filled pixel and every box to the filled pixels of its cell.

An animal is no figure of parts: what it takes is in "An animal in a fight" below.

### A movement of a fight

Each action of a fight and each state in it has a movement of its own, unlike every other in the shape
of the whole body, since a hand is not told apart on a phone (D-720, D-833). A new action adds:

1. a described movement in `FIGHT_MOVEMENTS` of `src/browser/sim/data/movements-fight.ts`, or, where a
   branch with no number opens the action, in `src/browser/sim/data/movements-branches.ts`: it plays once
   and ends on the place it began at, so that the next turn starts from there; a `beatMs` of 50 keeps step
   with the other blows and spells; `still` names the image that says what it does; the hand and the thing
   leave the face free;
2. its row in `FIGHT_PLAYS` or `BRANCH_PLAYS`, under the kind of the action. An action done with a thing of the target takes
   `targetInHand` through the helper `withTargetInHand`, so that a new item needs no line there;
3. for a spell, its pictures ("A spell and a sign" below).

`tests/view/fight-coverage.test.mjs` names an action or a state without a movement of its own, a thing of
an action with no picture, and a creature without a row.

### An animal in a fight

Its movements are rows of `CREATURE_MOVEMENTS` in `src/browser/sim/data/creature-movements.ts`, one for
each thing it does or meets in a fight (the type `CreatureDoing`). A row has `images`, `beatMs`, `repeats`
and `still`, and an image is `{ sheet, frame }` of the animal's own sheets (`idle`, `run`, `bite`, `death`
or `poses`), moved by whole pixels with `shift` (`forward`, `up`) and lasting `beats`: no parts, no turning
and nothing in a hand. To add or change how the animal moves, change the row; no line of the view changes.

A pose the sheets lack is drawn from the drawing of that same animal (D-834) and appended to
`assets/sprites/<animal>-poses.png`, a frame of the size of its idle frame with the feet on the same row:

1. draw it as a grid of the whole sheet with the new frame at the right (step 4;
   `grid.mjs to-grid` takes `--at 0,0 --size <width of the sheet>x<height>`);
2. raise `frames` of the sheet in `CREATURE_POSES`;
3. `POSED_ROWS` names one frame number for all animals, so draw the pose for each of them, or give the
   animal that has it a row of its own;
4. put the images in the row, and in `CREATURE_BACKS` say how many pixels the animal's back lies lower
   than standing in the new frame, which lowers the sign of an effect.

Among what it does are its dodge, the row `dodge` (the wolf's is the pose it circles in), and its
counterattack, which has no row of its own: it plays the bite, `bite` or `biteHeldOff`.

A new creature needs its sheets in `SCENE_CREATURES` and its `sink` in `SCENE_FIGHT`
(`src/browser/sim/data/scene.ts`), a row for every `CreatureDoing`, its sheet of poses in
`CREATURE_POSES`, its box standing in `CREATURE_BOXES` and its backs in `CREATURE_BACKS`.
`tests/view/creature-movements.test.mjs` holds the frames, the boxes, the backs and the feet of the poses,
and names a row whose still picture another row shows.

### A weapon

A weapon is an item of `ITEMS` with `weapon` and a row of `WEAPON_THINGS` under the same identifier, its straight
and its slanted drawing in two cells of `assets/sprites/held-weapons.png`: append them to the sheet and
raise `frames` of `HELD_WEAPONS` in `src/browser/sim/data/held-things.ts`. The sword alone stands apart,
in `assets/sprites/held-sword.png` (`HELD_SWORD` in the same file), held by its hilt (D-540). „Uderz”
holds the very weapon it strikes with, and a weapon that breaks falls into two halves of its own drawing, with no other line. A
thrown weapon flies from the hand where the last image that shows it ends, also with no other line.
In every other movement that leaves the hand free, and standing, going and dying, the character holds it by
the poses the data give for all weapons ("The weapon hand of a movement" above), so a new weapon adds a pose
only where `tests/view/weapon-hand.test.mjs` or `tests/ready-hands.test.mjs` names one. `tests/view/held-things.test.mjs` names a weapon with
no row. A thing „Ucisk” heals with is a row of
`DOING_THINGS` under the item's identifier.

### A spell and a sign

Both are rows of `src/browser/sim/data/fight-effects.ts`, drawn with the caster on the left (the scene
mirrors them). A place is told in shares: of a spell, `way` from `castFrom` (0) to the middle of the
creature (1) and `up` of the creature's height; of a sign, `along` the creature from its nose and `up` of
its height. No file of the view names a spell or an effect.

- A spell is a row of `SPELL_PICTURES` under the identifier of its action: `castFrom`, `steady`, which
  plays at every cast and tells the spell by itself, and `flash`, which plays over it only where the limit
  of three flashes a second leaves room (D-317), from `startsAtMs` of the spell's movement. Its cells,
  48 × 40 px, stand in `assets/sprites/fight-spells.png`: append them and raise `frames` of `SPELLS`. No
  pixel of `steady` is as light as the lightest of `flash`, and no two pictures share a drawing.
- A sign is a row of `EFFECT_SIGNS` under the `kind` of a lasting effect of the actions' data: a place, a
  beat and the cells that repeat for as long as the effect lasts. Its cells, 28 × 16 px, stand in
  `assets/sprites/fight-signs.png`: append them and raise `frames` of `SIGNS`.
- The signs of a round stand over the head of the animal, above the stars of a lost turn (D-1243):
  the sign of the announced blow, a row of `MOVE_SIGNS` under the kind of the blow (one exclamation
  mark for an ordinary blow, two for a strong one), and beside it the sign of the defence, a row of
  `DEFENCE_SIGNS` under its kind (a green hop for a dodge, an orange blow thrown back for a
  counterattack). Their cells stand in the same sheet, and a row names the `columns` its outline
  fills, by which `roundSigns` sets the two side by side, 2 pixels apart and centred. The sign of a
  blow is the drawing of its icon too (`MOVE_KINDS` in `src/browser/sim/data/creatures.ts`), and the
  same sign over the head and at the condition „Przeciwnik szykuje…” counts as one meaning. The
  shield, `assets/icons/guard-sign.svg`, is the icon of „obronę” at that condition alone and stands
  over no animal; it is a drawing of its own, so the shield of hide stays the icon of that thing and
  neither stands for the other. A later kind of defence gets no sign by that alone (D-1243). The
  icons of these signs stand on no plate and have no dark edge.
- A power of a weapon (D-791) draws nothing of its own: its row of `POWER_SIGNS` names the sign it leaves
  and whether the sign stands while an effect lasts or to the end of the turn of the blow (D-833).

Draw new cells as a grid of the whole sheet, as for a pose above. `tests/view/fight-effects.test.mjs`
holds which spells and effects need a row and what is said here of the drawings.

### A drawing that is missing, and the page

A figure that lacks a drawing of a movement, or a thing with no row in `THINGS`, looks as it does with
no movement: it runs on the way and stands at the place, never half drawn. On the drawings page
(`npm run drawings`) its cell is a labelled gap that names what is missing.

The page shows each new movement of the plays by itself, a row for each movement with what its hands
hold, at each character, and each movement of a creature, spell, sign and weapon of the data, with no
change of its code. The part pictures and the things join the set the scene loads (D-552) by themselves
once a play names a described movement.

## Variants of a drawing

A variant is another version of a thing the scene already draws (D-601). Variants wait in
`assets/sprite-variants/`, outside `assets/sprites/`, so the build of the game never takes them. The
place and the rules stand in `assets/sprite-variants/README.md`; the script that reads them is
`scripts/drawing-variants.mjs`, and the page that shows them is opened as follows.

To add a variant, make the folder `assets/sprite-variants/<kind>/<identifier>/<label>/`:

- `<kind>` is `characters`, `creatures`, `things` or `landscapes`.
- `<identifier>` is the key the game's data use: `campfire` for the campfire, `dust` for the dust, the
  key of a prop or a character or creature, the key of a kind of place, or, for a thing a hand holds,
  the file name of its picture without the ending, such as `held-pickaxe`. A prop whose key is `campfire` or
  `dust` stops `npm run drawings`.
- `<label>` is the name the page shows under the picture, word for word: letters without diacritics,
  digits and hyphens. The label `obecny` is refused: it is the page's own cell for the picture the game
  has now, and the script refuses a variant that takes it. The label never changes, even when more variants come. A removed label is not given
  again while the choice is open. To see the labels of past variants, use the history of git, for
  example `git log --all --oneline -- assets/sprite-variants/` or
  `git log --diff-filter=D --name-only -- assets/sprite-variants/`.
- Put one PNG per part in the folder, named by the part's key: a motion such as `idle.png`, the
  campfire's `full.png` and `low.png`, `picture.png` for a prop, the dust or a held thing, the last with
  the frames of the game's picture side by side, and for a landscape one
  file per key of the pictures of its kind of place, the tile of the ground left out: the forest's keys are `pineLow`, `pineLow2`, `pineTall`, `pineTall2`, `treeSnow`
  and `saplingSnow`.
- The description file variant.json has at most two keys, `frames` and `sink`. A character and a
  creature need it; for a thing it is optional, a held thing's variant has the frames of the game's
  picture, each as wide as the game's, and a landscape's pictures have one frame each, so its
  description gives no frames:

  ```json
  { "frames": { "idle": 4, "run": 6 }, "sink": 2 }
  ```

  `frames` gives the number of frames of each file that has more than one; a file it does not name has
  one frame. A frame's width is the picture's width divided by its frames, so the frames must divide
  the width, and the number must not be larger than the width. A character or a creature gives the
  frames of every motion it has. `sink` belongs to a creature only: the number of scene pixel rows from
  the ground line down to the frame's lower edge; left out, it is 0. A `frames` entry for a file that is
  not in the folder stops `npm run drawings`.

A file that is missing is a gap, not an error. The page then shows the label in the place of the
drawing with the words "Brakuje:" and the names of the missing files, and never the present drawing in
its place. The rest of the page still works. Extinguished is drawn from `full.png` in grey, as in the
game, so the campfire's extinguished version is a gap exactly when `full.png` is missing. A landscape
variant is a gap as a whole while one of its pictures is missing. A file the script cannot read, a name it
does not know, or any other file in the folder stops `npm run drawings` and names that file; a stray name is
refused, not skipped, so a misspelt motion does not show up as a gap.

To look at the variants, run `npm run drawings`. It builds `dist/drawings/`, serves it on 127.0.0.1
under `/rysunki/`, prints the address and opens it in the default browser. Stop it with Ctrl+C.
`npm run drawings -- --build-only` only builds the folder. Nothing that `npm run build` writes holds the
page or a variant, and the page is not copied anywhere on its own.

After Mariusz chooses one variant, the change that brings the chosen drawing into the game also removes
the other variants of that drawing from the repository, in the same change. Until he chooses, all
variants stay, including when he asks for more. If none of them convinces him, the present drawing stays
in the game and the variants stay until he says that he wants none; then the change that makes that
decision removes them. A rejected version is found again in the history of git. The variants `a`, `b` and
`c` of the forest are an exception (D-601): Las keeps its present forest, and the three stay for future
maps.

A copy of the page for the lab (`lab.mariusznazar.com`) is made only when Mariusz asks for it or agrees
to it. No task cycle makes it on its own.

Known limit: the shader recognises an ember by its strong red. An ember of a variant in another colour
does not glow, on the page as in the game.

## Landscapes, light and weather

The maker of the change draws the landscapes, picks the colours and strengths of the light and of the
weathers, and judges them from the numbers and a picture the request shows; the merge does not wait
for the human, who may have any of it changed afterwards (D-415). The forest is the one landscape made
of the pack's pictures; those of the other kinds of place are the game's own drawings (D-271).

### Where they stand

- The keys of the kinds of place, the layouts, the times of day and the weathers are in
  `src/browser/sim/data/landscape-words.ts`.
- A kind of place is its name, its pictures, the tile of its ground, its still picture and `mayLeave`,
  the edges of the frame by which a picture may leave it. A layout is one map's list of far strips,
  marks on the ground, standing things and side walls, with the line where the ground ends and the two
  points of the plaques. No element holds a size: its line gives it.
  `src/browser/sim/data/scene-landscape.ts` joins them all, holds the forest, and takes the other
  kinds from the files `landscape-*.ts`.
- A map names its kind, its layout, its `time` and its `weather` (`src/browser/sim/data/maps.ts`, and
  for the order maps `src/browser/sim/data/map-rows-orders.ts`, for the maps with ore
  and „Zbocze — hala” `src/browser/sim/data/map-rows-ore.ts`, for the maps with a furnace
  `src/browser/sim/data/map-rows-furnace.ts`, for the maps of the cook
  `src/browser/sim/data/map-rows-cook.ts`, for the maps for a mage with the things of the craftsman
  `src/browser/sim/data/map-rows-mage.ts`); a rung takes the kind of the map that
  opens it and names the other three (D-620). No two maps of one kind have the same time together with
  the same weather (D-621).
- The colours and strengths are tokens of `src/browser/tokens.css`, which
  `src/browser/view/scene-look.ts` reads: `--scene-<time>-*`, noon being `--scene-*`, and the tokens of
  a weather, which `WEATHER_TOKENS` there names. No picture file holds light or weather (D-315).
  Falling snow and the night have rules of their own in the section "The screen of a map run" of the
  style guide.

### What a layout keeps clear

D-622 gives the rules, and `tests/view/layout-rules.mjs` holds them on every layout at both scales,
on the opaque pixels:

- the room for eight props, columns 16 to 319 and lines 122 to 151, takes no standing thing and no far
  strip; marks lying flat may lie in it;
- a standing thing's line lies between the horizon and line 121; a wall may come nearer, but in the
  columns of the campfire, of a prop of its map or of a figure its line lies behind theirs, so a wall
  at the right side ends at line 135 or farther;
- nothing standing touches the paths of the specks, columns 104 to 248 and lines 113 to 136, and the
  ground ends no nearer than line 112;
- each point of the plaques lies in the upper half of a standing thing, a wall or a far strip on its
  side of the clearing;
- every element lies whole in the frame, except by the edges `mayLeave` gives its picture, and at
  least a tenth of each standing thing and far strip shows;
- a layout holds pictures of its own kind alone, and every picture of a kind stands in some layout;
- in the layout of a map with a furnace, no standing thing and no wall takes a column of the place
  where the scene draws it, `SCENE_FURNACE` in `src/browser/sim/data/scene.ts`, whose picture is
  `assets/sprites/furnace.png`; a far strip may lie behind it;
- in the layout of a map with those fed, no standing thing and no wall takes a column of the place
  where the scene draws the group of that map, with its background pictures and the character beside
  them; a far strip may lie behind it. Each group of those fed has in `SCENE_FED` in
  `src/browser/sim/data/scene.ts` background pictures of its own in `backgrounds`, or none (D-1097):
  the log of the wanderers, the hut of the residents, the wagon of the traders, and none for the lynxes.

A layout that cannot keep the room without losing what its kind shows is named in `ROOM_EXCEPTIONS`
of that file. That nothing looks like a prop to gather no test holds: look for it on the screenshot.

### A new layout or a new kind

In the kind `slope` no layout is free: `slope1` to `slope13` each belong to a map, `slope8` to
„Zbocze — stary piec”, `slope9` to „Zbocze — długi stok”, `slope10` to „Zbocze — kuźnia pod granią”,
`slope11` to „Zbocze — hala”, `slope12` to „Zbocze — zamieć” and `slope13` to „Zbocze — chata”. Its maps take these pairs of time
and weather (D-621): `morning` with `lightSnow`, `afternoon` with `overcast`, `noon` with
`heavySnow`, `sunset` with `clear`, `dusk` with `fog`, `noon` with `overcast`, `sunset` with
`overcast`, `morning` with `overcast`, `noon` with `clear`, `dusk` with `lightSnow`, `night` with
`clear`, `dusk` with `blizzard` and `night` with `lightSnow`; every other pair is free. In the kind
`wasteland` each layout belongs to a map too, and the last, `wasteland5`, to „Pustkowie — rozbity wóz”.

A layout: its key in `LANDSCAPE_LAYOUTS`, its entry in the table of layouts of its kind's file
(`forest1` stands in
`src/browser/sim/data/scene-landscape.ts`) and one map that names it.

A kind: D-314 names the twelve kinds, so another one changes that decision. Its key goes into
`LANDSCAPE_KINDS`; its own file `landscape-<name>.ts` holds the kind, declared
`as const satisfies SceneKind`, and its layouts; both are joined in
`src/browser/sim/data/scene-landscape.ts`; the still picture is imported in `src/browser/main.ts`
(next section); the table of kinds of the style guide gets its row; and every picture of the kind,
the tile and the still among them, enters the sentence of `README.md` on the own drawings of the
game.

Draw with the light from the right and do not mirror a picture that carries its own light. A far strip
gets no fog, so paint it paler than what stands in front of it. In clear weather a thing standing
farther than line 106 takes so much fog that it may look paler than a dark strip behind it. Look at a
layout before any map is played, then run its tests:

```sh
npm run build
mkdir -p .runs/<name>
node scripts/scene-stills.mjs --layout <key> .runs/<name>
npm test -- tests/view/scene-landscape.test.mjs
npm test -- tests/sim/map-landscapes.test.mjs
```

The still picture has no light, weather, props, campfire or furnace, so judge those on a frame of the running
game (the second check). A change of a colour under the frost needs a new measure of the frost in
`tests/view/scene-frost-contrast.test.mjs`.

## The still pictures of the kinds of place

Each kind of place has one still picture in `assets/sprites/`, named by its row in the data (`still`);
that of the forest is `assets/sprites/forest-scene.png`. It shows the layout of the kind's first map in
the order of the maps, under the colour of the sky (`--scene-sky` in `src/browser/tokens.css`), and is
never edited by hand. After a change of a layout, a picture of a kind, the far scale
(`src/browser/view/scene-depth.ts`) or the colour of the sky, draw the pictures anew from the built
game and commit them; `tests/scene-stills.test.mjs` fails while a file differs from the data.

```sh
npm run build
node scripts/scene-stills.mjs
```

A new kind gets its picture from the same two commands, once its row names the file in `still` and the
layout of its first map is in the data; the game's entry, `src/browser/main.ts`, imports the file, and
does not compile without it. While a kind is being made, two options draw into an existing directory
outside `assets/sprites/`, such as one under `.runs/`: `--layout <key>` draws any layout, and `--equal`
draws at equal scale, the other value of the far scale.

```sh
mkdir -p .runs/<name>
node scripts/scene-stills.mjs --layout <key> --equal .runs/<name>
```

## Flashes

An effect is also measured against the rule that the scene shows no flash of its whole area (D-317).
With a map run going, `loop2-play` gives the frames; keep what
`.claude/skills/loop2-play/save-frames.mjs` prints, which holds the time of each frame. A frame is the
screen scaled down to fit 800 px (a window of 1280 × 720 px gives frames of 800 × 450 px), so give the
script the ratio of the frame's width to `window.innerWidth` as `--scale`, and the rectangle of the
scene in the frame's pixels, `getBoundingClientRect()` of the element `.scene` times that ratio, in
whole pixels. The script prints the size of the frames on its first line, and the page's numbers
come from one command:

```sh
playwright-cli eval "JSON.stringify({ width: window.innerWidth, scene: document.querySelector('.scene').getBoundingClientRect() })"
playwright-cli --raw run-code --filename .claude/skills/loop2-play/frames.js | node .claude/skills/loop2-play/save-frames.mjs > .playwright-cli/frames.log
node .claude/skills/loop2-scene-art/flashes.mjs --log .playwright-cli/frames.log --region <x>,<y>,<w>,<h> --scale <ratio>
```

It gives the share of the region whose luminance moved by 0.10 or more between frames, and the
most of it inside one field. The field of 341 × 256 px and its quarter, 21,824 px, are the general
flash threshold of WCAG 2.3.1 at the screen, which D-317 rests on (D-42 keeps it); the script scales
both by `--scale` to the frame's pixels before it sets them beside the counts, and without `--scale`
it prints the counts in frame pixels and no comparison. The paused map run gives one frame, and the
script needs two.

## Icons

An icon of a thing, a creature, an archetype, a building, an action, a function or a move of a
creature is the game's own drawing.
The task that adds the thing or the action draws its icon, by the rules below; no icon is drawn ahead
for a thing that is only planned.

How to draw one:

- The grid is 16 × 16 pixels, the light comes from the top left, and the colours are those the icon files
  already hold. The game shows an icon at 16 or 32 px, so look at both sizes.
- The file is `assets/icons/<name>.svg`, named after the identifier in the game's data: `viewBox="0 0 16 16"`,
  `shape-rendering="crispEdges"` and one `path` for each colour, made of squares of the grid. Take a present
  file as the pattern.
- An icon of a thing stands on no plate. An icon of an action has a dark edge, `#17110d`, around its
  drawing, because it stands on the coloured plate of its kind (D-291); the row of the action in the
  game's data names that kind. The one icon of every function has the same dark edge and stands on the
  plate `plate-function`, which is no kind of action (D-291).

What it shows:

- A kind of thing has a constant sign, so that a player reads the kind at once. Things of one kind differ
  in hue and in silhouette, also at 16 px.

  | Kind | Sign |
  |---|---|
  | something dried | hangs on a string |
  | a carcass | hangs on a pole, head down |
  | a hide or a fur | lies spread flat, with the shape of the animal's head |
  | a tunic | the garment seen from the front |

- An action done with various things shows no particular one of them: „Zbierz” is a basket, not a fruit.
  „Przywołaj” with its berry is the one exception.
- One picture has one meaning (D-1060). An action with another target, or a second action that does the
  same, may take the same icon; add it with its reason to the list of allowed repeats in
  `tests/view/icons.test.mjs`, which stops any other repeat.
- `reserved_icons.md` beside this file lists the pictures reserved for planned things. Read it before
  you draw. A task that adds a thing of that list takes its drawing from there and removes its entry; a
  thing dropped from the plan leaves the list too.

## Who judges, and the reviewer

The maker of the change judges from the numbers and the preview, which go into the description of the
request, and the merge does not wait for the human (D-415); this skill's checks decide nothing.

A reviewer who checks a result with the same script and the same samples as the author has stopped
checking independently: the script's arithmetic is held by its tests, but the choice of what to
measure is where the mistakes are. The reviewer uses the scripts and chooses for themselves which
pixels of the ground and of the prop are the samples, what may cover the effect, which figure the
scale is compared with and which part of the sheet was the source, and looks at the preview
themselves.

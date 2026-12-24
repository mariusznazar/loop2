# Spec — Krajobrazy map — dwanaście rodzajów miejsc, a każda mapa z własnym układem, porą dnia i pogodą

- Task: .runs/task-cycles/krajobrazy-map/task.md
- Open choice: the shape of a landscape's layout in the maps' data, and with it: what lies on the ground, the size rule of far things and of the ravine's walls, how a layout is checked, how light, warmth and weather are drawn from words and tokens, how the pictures and the still pictures of one kind reach the scene, how the new drawings are made and kept, what the drawings page shows, how the forest variants stand.

## Intent

A player looking at the scene sees where the character is: the kind of place, at the map's own hour and in its own weather, warmed a little by the streak. Every later map gets its landscape by data and by drawings, with no new code of the scene.

Words used below:

- **Scene pixel**: a pixel of the frame of 336 × 152. **Line**: a row of that frame; the horizon is line 80, the characters stand on line 136.
- **Kind**: one of the twelve kinds of place. **Layout**: where the elements of a kind stand on one map.
- **The two scales**: perspective, which the game uses, and equal scale, the other value of `FAR_SCALE`.

## Goals and non-goals

Goals: positions 1–21 of the task's *To do* and its acceptance criteria, and one rule added by the requester's side on 2026-12-23: every layout leaves room for seven places of resource props, one for each resource, none over another and none farther than line 122, of which at most six will be taken on a map at once. A landscape that cannot hold them is not rebuilt for that; the request says so (decision 4).

Non-goals:

- The task's *Out of scope*.
- The extra resource props themselves and where each of them will stand. The three props of today stay where they are on every map.
- A sun that moves, shadows of another length at each hour, weather that changes during a map run.
- A landscape made by a generator, an editor of layouts, a picture of the ground for one map.
- Fetching landscapes ahead of the map that shows them.

## Constraints

- The camera, the painter's order (landscape, then props and characters, then the overlay) and the one canvas stay (D-349, D-550).
- One instant gives one picture, and no switch for checks stands in the game (D-554). No frame is drawn while time stands and nothing changes (D-555).
- Colours and strengths of light and weather stand in `src/browser/tokens.css` alone (D-553, D-43, invariant `browser-view-token-values`).
- View code names no map (invariant `content-identifiers`). The key `forest` is also a map's identifier, so view code never names a kind by its key; it reads kinds from the data.
- A file of code holds at most 800 lines and a function at most 200, comments and blank lines not counted (D-425). `src/browser/sim/data/maps.ts` holds 658, so layouts do not go there.
- The balance instrument adds maps in memory without these fields and must measure them as before.
- The shape of a saved game does not change.
- `task/strona-przegladu-rysunkow` merges into `main` first, and this change is built on it. The base already holds its first part: D-600, D-601, the invariant `application-build-drawings` and the list of drawings with its test; the branch adds the page, the reader of variants and `assets/sprite-variants/` with its README. It fixes the place `assets/sprite-variants/<kind>/<identifier>/<label>/` with the landscape key `forest` and the six tree keys as parts. Those keys stay.

## Decisions

### 1. A map names its place, layout, hour and weather by words

Four fields join the data of a map: its kind, its layout, its time of day and its weather. Each holds a key.

- Kinds: twelve keys. Forest keeps `forest`.
- Times of day, seven: świt, ranek, południe, popołudnie, zachód, zmierzch, noc. Weathers, eight: pogodnie, pochmurno, mgła, prószy śnieg, gęsty śnieg, zawieja, pył na wietrze, drżące gorące powietrze. Keys are English words.
- The row of a first map gives all four. The row of a rung must give the last three and cannot give the kind, by its type, as it cannot give a name today. The composed rung takes the kind from its opener.
- The type of a map requires all four, so the view always gets them. Composing maps checks nothing about them, so a map added in memory still measures.
- The table of rows becomes readable by tests, because a composed rung hides what its row left out.
- The values are those of the tables under questions 1 and 2 of the task. A map of project 3 that stands in the data at the merge gets its values from the second table there. The kind of a rung in that table must equal that of its opener; it does for all eight.

Rejected: whole layouts written in the map's row, which breaks the file limit and puts long lists of the view into every comparison of a map; a layout found by the map's identifier with no field in the row, which contradicts the projected D-464 ("together with its layout of the landscape"); checks while composing, which would stop maps in memory. Cost if wrong: four fields and one table of keys to move.

### 2. A layout is a list of placed elements

The data hold two tables outside `maps.ts`: the kinds and the layouts. Together they widen today's list `SCENE_LANDSCAPES`, which commit 15e2c765 prepared: "The data hold a list of landscapes by key, for now the forest; the scene's host gives the stage that one landscape, so the game draws the same picture."

A **kind** gives: its name for the player, its pictures by key, its ground tile of 32 × 32, the file of its still picture, and which of its pictures may leave the frame and by which edge (decision 4).

A **layout** gives its kind and these parts, any of the first four possibly empty:

| Part | What it is | What the data give |
|---|---|---|
| Far strips | distant treeline, peaks, rising slope, the edge of the ridge's rock | picture, middle, line of the lower edge, mirrored |
| Ground marks | stream, cracks, tracks, bones, sawdust, patches of snow or litter | picture, middle at the near line, near line, far line, mirrored |
| Standing things | trees, trunks, rocks, stumps, logs, root plates, the cave's rock | picture, middle of the foot, line, mirrored — today's `SceneTree` |
| Side walls | the ravine's walls with their hanging roots | picture, side (left or right), line of the lower edge, mirrored |
| End of the ground | where the ground stops, at the ridge's drop or the foot of the rising slope | one line; without it the ground runs to the horizon |
| Sources of plaques | the points a discovery's plaques come out of | one point left and one right of the clearing |

No element holds a size. Commit f5d7ef32 gives the reason, and it stays: "The trees stand by their foot points and hold no size: it follows from their line in scene-depth.ts." Elements of one part are drawn from the farthest line to the nearest; on one line the order of the data decides. The parts are drawn in this order: sky, far strips, ground, ground marks, standing things and walls together by line.

The ground is drawn over the far strips. So a strip is seen only above the line where the ground begins: a distant treeline has its lower edge at the horizon, and a slope that rises, or the broken edge of the ridge's rock, reaches down to the end of the ground, which its layout sets. On the ridge the sky's colour shows between that rock and the peaks, and this is the drop.

The forest's layout is today's 22 trees at the same places, its tile and its two points of plaques. Its picture changes by the light alone.

Rejected: a seed and a rule that scatters elements, because the task asks that nothing cover the places of the scene and that every layout have its sources of plaques, so a generator would need the same checks and could not be corrected by moving one tree; one finished picture for each map, which has no shadows, no fog by distance and must be redrawn at equal scale; one free list of elements with a type field, which lets a wall hold a far line and needs a check for each such pair. Cost if wrong: the layouts of all maps, the largest cost here, so the first part of the work proves the shape on the forest and the ravine before others are laid out.

### 3. Sizes come from the one place of far scale

`src/browser/view/scene-depth.ts` gives every size and place, to the stage and to the still pictures alike. Commit 810400e5 says why: "The sizes of the trees and the pattern of the snow come from scene-depth.ts, as in the still picture, so the forest stays in place where the scene takes over (D-552)."

- **By line**, for standing things: today's rule for trees, unchanged, for rocks, stumps and trunks too. A drawing is therefore made at half the size it would have beside the character.
- **By picture**, for far strips and side walls: one pixel of the picture is one scene pixel, at both scales. The rule of trees gives nothing at the horizon and cannot be used there; the depth of these things is drawn into the picture.
- **On the ground**, for marks: the picture lies between its far and near line. In perspective its width at each line follows the scale of that line and its middle runs toward the middle column of the horizon, as the ground's pattern does; its rows are spread by depth. At equal scale it fills the same lines at the width of its picture. So a mark is whole at both scales and no far mark leaves the frame. The rows are stretched to fit, which the far view hides.

Rejected for marks: a place in the coordinates of the ground's pattern, where a mark ten lines behind the clearing lies hundreds of pixels away and vanishes at equal scale. Rejected for the far band: a line just under the horizon with the rule of trees and a very large picture, which costs a large file and turns into a wall at equal scale. Cost if wrong: one function for each rule, no data.

### 4. What every layout must keep clear, and its check

Rules, held by tests on every layout in the data, at both scales, on the opaque pixels of the pictures or on today's boxes where a box is enough:

1. **Room for props.** The room is columns 16–319 and lines 122–151. No opaque pixel of a standing thing or a wall lies in it, and no far strip does. Sixteen columns are the margin the character keeps at the right edge. It holds seven places 29 columns wide, the width of the widest prop, beside the fire. The fire and the three props of today keep their places, and the free stretches between them are 24, 28, 22, 96 and 39 columns wide, enough for exactly four more places: three in columns 156–251 and one in 281–319. So no layout has a place to spare there. Things may stand behind the room, so behind a prop, as trees do behind the bush today. Ground marks may lie in the room, for they hide nothing; they stay flat, so a prop on them stands clear.
2. **Order.** The line of a standing thing lies between the horizon and line 121. A wall may come nearer, but in the columns of the fire, of a prop of today or of a character or creature at any place where the scene puts one now, its line lies behind theirs. So nothing raised stands in front of any of them. Rule 1 keeps a wall nearer than line 121 to columns 0–15 and 320–335.
3. **Specks.** No standing thing, wall or strip touches the paths of the specks, columns 104–248 and lines 113–136. The end of the ground is not nearer than line 112, so specks and props always have ground under them.
4. **Plaques.** Each of the two points lies in the upper half of a standing thing, a wall or a far strip of that layout, the left one left of the clearing and the right one right of it. A plaque ends where it ends today.
5. **Whole things.** Every element lies whole inside the frame, except by the edges its kind allows: the upper edge for the trunks of the deeper forest, the side edges for the ravine's walls. Those trunks reach the upper edge at both scales, so their picture is at least as tall as the line they stand on.
6. **In sight.** At least a tenth of the opaque pixels of every standing thing shows, as in the forest today, and at least a tenth of every far strip, what the ground hides counted as hidden.
7. **Own drawings.** No picture of a pack stands in a layout of another kind than the forest. Every picture of a kind stands in some layout, and every layout is used by exactly one map.

**Where a layout cannot keep the room**, rule 1 yields and the landscape stays as its description asks. The layout is then named in one list beside the check, with the columns it takes and how many of the seven places are left. The check passes that layout only for those columns, and fails when the entry is no longer needed. Only a wall can need this, since rule 2 keeps standing things behind the room and rule 3 keeps the end of the ground, and the strips with it, behind it too. The request names each such landscape, or says that there is none. Moving an element that the description does not tie to its place comes first; the exception is not a way to save that work.

Every other rule stands for that layout too, rules 2 and 3 above all. So an exception costs the later task places, and never hides anything of today.

Rule 1 holds for later layouts too. A probe layout with a rock in the room, one with a wall across it and one with a tree at line 122 must fail the check; a listed probe with a wide wall passes in its own columns, and fails where the wall reaches past them, where it stands in front of a prop of today, and once the wall no longer enters the room.

What no test can hold, an agent looks at on the screenshots: that nothing looks like a prop to gather. Clearcut logs are drawn much thicker than the sticks and with cut faces; rocks of Zbocze stand taller than the bush or lie flat in the ground.

Rejected: room only around the three present props, which the later task would find covered; four new places fixed now, which would settle that task's choice; a check with no exception, which would make the maker redraw a landscape for props that are not there yet. Cost if wrong: numbers of the room in one place, and the elements that then stand in it.

### 5. Checks of the rows

Tests over the rows, before composing, and over the composed maps:

- Every row gives a known layout, time and weather; every first map a known kind; no rung a kind.
- The layout's kind is the map's kind.
- No two maps of one kind have the same time together with the same weather.
- No two maps of one kind have the same layout. Compared are the elements without their order; the points of plaques do not count, so two maps cannot differ by them alone.
- Falling snow, that is prószy śnieg, gęsty śnieg or zawieja, stands only on a map with at most 7 °C.

Each check fails on made-up rows with that one fault.

### 6. Light: a time gives it, a weather changes it

`tokens.css` holds one group of tokens for each time of day and one for each weather, each value with its source as today.

- A time gives: the colour of the sky, which is the colour of the fog too; colour and strength of the light from above and from the side; the strength of shadows.
- A weather gives: how far it dims the light from the side and spreads it into the light from above; how far it draws the sky toward a colour of its own; the strength of fog by distance; how much haze lies on far strips; how far it weakens shadows; the colours and opacities of what moves in it.
- One pure function joins a time and a weather into the light of a scene. Pogodnie changes nothing. The strength of the campfire's light, the glow, the blur and the shape of shadows stay common.
- The stage is given that light with the landscape when it opens. The reach of shadows is counted from the layout's standing things and walls, and never less than to line 122, so a layout with neither still has the shadows of props and characters.

**Far strips and fog.** A strip does not take fog by its distance, since today's fog hides everything above about line 96. It takes the share of sky colour that its weather's haze token gives, so it stays visible in every weather, in mgła and zawieja faintly. Strips throw and take no shadow.

**Night** is lit by a moonlight that is not of the hue of the cold layer (`--scene-chill`), and it is a light, not a dark layer over the finished picture, so the campfire keeps its strength. The maker raises it until the character standing and moving is readable at 336 × 152 on every map with night; no outline is added to a character.

Noon with pogodnie starts from today's values, so „Las” changes least.

Rejected: tokens for each of the 56 pairs, over five hundred values, most for pairs no map has; a colour filter on the finished picture for each time, which greys or blues as the pause and the cold layer do and dims the fire at night; colours in the data, against the task. Cost if wrong: the tokens and one function.

### 7. Warmth and gold: today's tint step with new values

The finish keeps its step that moves the hue of the finished picture and keeps the brightness of each pixel. Commit 359f0454 describes it: "the tint keeps the WCAG luminance of each pixel and the cold layer lies over it". The cool tint goes. The step takes two strengths instead of one:

- **Warmth**, from 0 at streak 0 evenly to 1 at the required streak, then level. A map whose condition asks for no streak has 0.
- **Gold**, 1 at a completion and 0 otherwise.

Colour and full strength of both stand in tokens; the strength of the warmth may differ by time of day, since the same warmth is hard to see at sunset. `--scene-tint-*` and `SCENE_TINT` go. The return over 2 s, its waiting in the pause and at a discovery, and its standing at once in the cases the task lists stay as the tint has them.

Because the brightness stays, a solved night is gold and dark, and one time does not look like another. The maker measures the ground at streak 0, at the full streak and solved on every map and states in the request that the full streak shows on each and that no sunset or afternoon comes near gold. No threshold is set (D-415).

Rejected: multiplying the picture or the lights by a warm tone, as the trial does. Over a blue night it gives grey, the one thing the task forbids, and it changes the brightness; on the lights alone it would miss the sky, the fog and the fire. Cost if wrong: one step of the finish.

### 8. Weather is a function of scene time

A unit of the stage draws the weather from its word, its tokens and the scene time. Scene time runs only while the map run goes on, in real milliseconds and not at the pace of the game, so weather stands in the pause and in the three moments with no code of its own. Under reduced motion it is drawn at time 0.

- **Snow, zawieja and dust**: grains with a place, a size and a speed fixed by their number; time moves them and they come back at the other edge, so time 0 is already full. Prószy is few and slow, gęsty many, zawieja fast and slanted with more haze; dust runs almost level and low. They are drawn over the characters, sparse and small enough that the character stays readable.
- **Mgła**: more fog by distance and a few soft bands drifting slowly. Bands lie between the landscape and the props, so they never veil a character. Zawieja and pył may use the same bands.
- **Heat**: the landscape behind the props trembles sideways by at most one scene pixel, most at the horizon and not at all from line 122 down. Characters, props and the room of props do not tremble.
- Everything of the weather passes through the warmth and the gold. No grain or band is bright enough to start the glow. It all lies under the overlay: frost, badge, plaques, flying icon, specks.
- No opacity or brightness of the whole weather jumps; a gust changes slowly. The skill's check of flashes is run on each weather.

What the scene shows at an instant gains the time of the weather, so tests hold its standing and its going on without a canvas. While the scene goes on it already asks for frames, so weather adds none.

Rejected: a store of grains moved at each frame, which depends on the number of frames; a film of pictures from a file, which D-271 does not need and which repeats visibly; heat as a shift of the finished picture, which bends the characters. Cost if wrong: one unit.

### 9. Frost, specks and dust

- **Frost** starts at two scene pixels, outline with fill, at the moment it had one; none stays none. From there it grows as today. Its colours stay unless a measurement fails.
- Computed: the outline #234756 keeps 3:1 on any ground of luminance 0.27 or more, the fill #f3fbff on any of 0.28 or less, so one of them holds on every ground. The contrast test holds this over the whole range, so it does not depend on a list of maps. It also holds, as the task asks, measured colours: for every map that can have frost, the ground at which the better of the two contrasts is lowest, in each of the three states of the task, and after a death of cold. Measured are ground, sky, trunks and walls under the frost's edge, with the full campfire. A comment says that a change of light or ground needs a new measurement.
- **Specks** are drawn as the frost is: a light pixel with a dark one beside it, so one pair of tokens serves light and dark ground. Rejected: a second pair for dark places, which would need a mark in the data and is wrong on snow at night.
- **Dust** of a missed gathering and of a scuffle is first looked at on every kind. Where it is lost, the maker changes the colours of its picture, once for all maps.

### 10. The scene opens for the map of the run

- **Pictures.** The loader keeps two kinds of sets: the common one, that is characters, creatures, campfire, props and dust, and one for each kind of place. Entering a map asks for the common set and that of its kind. Each set is fetched once and kept. The retry after 3 s, the sentence after the second failure and the new try at the next entry hold for what the map needs, so a broken picture of one kind does not take the scene from another.
- A set that arrives after the player has left for another map is kept and opens nothing.
- **Host.** It finds the map of the run, joins its landscape and light and opens the stage. Where the next map run has another map, it releases the stage and opens a new one on the same context, for which the stage was made: it "gives back what it holds without losing the context, since the host may open the next stage on it (D-550)" (commit 810400e5). „Restart” and a load of the same map keep the stage. If all pictures are there, the scene stands in the first frame and the still picture is not shown.
- Finding the landscape and light of a map is a unit of its own, outside the host, which is long already; the drawings page uses it too.

Rejected: a stage that changes its landscape while open, which needs every part of it to be replaced one by one for a change that happens only between map runs; fetching all twelve sets at once, against the acceptance criteria. Cost if wrong: the loader and one call of the host.

### 11. Twelve still pictures

- One script composes them all from the data and replaces `scripts/forest-scene.mjs`. It draws the layout of the first map of each kind in the order of the data: sky, far strips, ground, marks, standing things and walls, by the rules of decision 3, in the pictures' own colours. No light, haze, fog, weather, prop or fire. The sky is the colour of noon.
- Files stand in `assets/sprites/` and are named by their kind; `forest-scene.png` keeps its name. Its trees and snow stay pixel for pixel as they are.
- A test compares every file with what the script draws, as today for the forest. After a change of far scale the script runs again.
- `src/browser/main.ts` imports the twelve into the code of the game and hands them on by file name. The type of the names comes from the data, so a missing one does not compile, and no key of a kind stands in view code. The view takes the picture of the map of the run.
- The build's test holds all twelve in the bundle. The request gives `main.js` before and after, raw and compressed, measured.

Rejected: one still for each map, or a still fetched on entry; the task settles both. Cost if wrong: one script.

### 12. How the drawings are made and kept

Each new picture is a PNG in `assets/sprites/`, named with its kind first; it is the only source. The maker draws by the skill `loop2-scene-art`, whose tool turns a grid of letters into a PNG and back. Rejected: grids kept in the repository beside the pictures, a second source that may drift; the parts in `assets/sprite-sources/` exist because the craftsman is assembled from parts of a pack, which is not so here.

- Content follows the table under question 2 of the task, kind by kind. The style is that of Pixel Crawler: whole pixels, flat shades of few colours, darker outline, light from the same side as the scene's; no light, shadow on the ground or mist drawn in. Nothing is traced.
- Kinds may share an own picture, such as a far line of spruces; it is fetched once.
- A layout differs from others of its kind so that it can be seen at a glance: large things stand elsewhere, not a pixel aside.
- The table of pictures and packs in the tests gains "own drawing of the game" beside the packs, and `README.md` lists the own drawings. No credit is owed for them.

### 13. Forest variants and the drawings page

- Three variants stand in `assets/sprite-variants/landscapes/forest/`, labelled `a`, `b`, `c`, each with own drawings for all six tree pictures. They stand on the feet of the present trees with their own sizes. They differ in character, not in shade: for example the shape of the crown, the weight of snow, how sparse the branches are.
- A variant passes the checks of decision 4 in the forest's layout. The game's data and its build know nothing of variants.
- **The list of drawings changes with the data.** `src/browser/drawings/drawings-list.ts` reads each entry of `SCENE_LANDSCAPES` as one landscape with its trees and snow, so the part that splits entries into kinds and layouts adapts it and `tests/view/drawings-list.test.mjs` in the same step, and what else of the page reads those entries once that task is merged. From then on the backgrounds are one group and row for each kind, with a cell for each map of that kind in the order of the data, labelled with the map's name. The kind's name comes from the data. The list still holds every picture that the scene may load, of every kind.
- A variant of a landscape replaces the tree pictures of the forest in the layout of its first map, and its cell follows those of the maps. A kind with no variant has none.
- The page gives the stage a landscape and its light by the one unit of decision 10. The map chosen at the top gives its landscape, light and moving weather to the characters, creatures and things. A background stands in its own map's light, with the weather as under reduced motion. The streak's switch gives the warmth. The page draws on the canvases it has, one after another, and may fetch every kind. This comes when light and weather exist; until then it shows the landscapes in the common light.
- Mariusz sees the variants on the page beside the present forest, in motion as far as their light and weather move.
- Should the order of the merges change, whoever merges second joins the two and the place of variants comes from that branch, never a second one from here.

### Units

| Unit | Does | Used by | Depends on |
|---|---|---|---|
| Maps' data, `src/browser/sim/data/maps.ts` | Rows with kind, layout, time, weather; composes rungs | simulation, view, balance | types of the landscape data |
| Landscape data, `src/browser/sim/data/` | Kinds, layouts, words of time and weather; one file or more by kind | the units below, tests | scene data |
| `scene-depth.ts` | A picture and its place in; where and how large it is drawn out, at either scale. Pure | stage, still script, tests | scene data |
| Landscape and light of a map | A map in; its landscape and joined light out. Pure | host, page | data, look |
| `scene-look.ts` | Reads the tokens once; joins time and weather | the unit above | `tokens.css` |
| `stage-landscape.ts`, `stage-light.ts`, `stage-finish.ts` | Draw what the stage is given: strips, ground, marks, things, walls; light and shadow; warmth and gold | `stage.ts` | `scene-depth.ts` |
| Weather of the stage | A word, tokens and a time in; grains, bands and heat drawn | `stage.ts` | — |
| `scene-pictures.ts` | A kind in; the state of its set and the common one out; retry | host | — |
| `scene-host.ts`, `scene-timeline.ts`, `scene-picture.ts` | Open for the map of the run; warmth, gold and weather time at an instant | view | the above |
| List of drawings, `src/browser/drawings/drawings-list.ts`, and the page | Data, layouts and variants in; rows of backgrounds by kind out; the page draws them | the drawings page, tests | landscape data, landscape and light of a map |
| Still script, `scripts/` | Data and pictures in; twelve files out | by hand, its test | built data and `scene-depth.ts` |

### Dependent parts of the change

For the planner; this is no plan. Data and size rules come first, with the forest and one ravine as proof, and with the list of drawings and its test, which read the same data. The stage's landscape needs them. Light and warmth need the stage's opening by map. Weather needs light. Loading and host need the data. Drawings with layouts need the checks of decision 4 and can go kind by kind. Still pictures need the layouts. Measurements of frost, specks and night need everything before them. The variants need the forest alone. The page's light and weather need the stage's.

From the moment the host opens by map, every map needs a landscape, so the host opens by map only once every map has its layout, or the parts before that show the forest on a map whose kind is not drawn yet. That stand-in and any relaxed check are gone at the end of this change, and the check that no map lacks its data comes in with the last kind.

### What tests hold and what is looked at

- Tests: the checks of decisions 4 and 5 with their failing probes; the size rules; the join of light for each pair in use; warmth, gold, return and weather time in every state of the task; which files each map asks for, the retry of one kind and no flash on return; still pictures against the data; frost's start and contrast; pictures and packs; the bundle; balance with a map in memory.
- Looked at by an agent, on the graphics card with its name noted and the clock held: every map in both layouts, every map with night at phone width with the character standing and moving, each kind once at equal scale, first frost before and after on a light and a dark map, each weather for flashes. One browser at a time and only with 6 GB of memory free.
- Balance: the same maps, programs and seeds before and after give the same results.

## Foundation entries

New, from D-620 up:

- **D-620, decision, new:** what gives the scene its light and weather — the map by two words, warmth by the streak, gold by a completion, neither greying nor bluing the scene.
- **D-621, decision, new:** no two maps of one kind have the same time together with the same weather; maps of different kinds may.
- **D-622, decision, new:** how a landscape stands in the data — a kind with its pictures and ground, a layout as a list of placed elements with no size, one layout for each map — and what a layout keeps clear: the room for seven places of props, one for each resource and at most six taken at once, with the exception for a landscape that cannot hold them; the paths of specks; and that it has a source of plaques on each side.

Changed, in the parts and the wording the task's *Decisions in play* gives:

- **D-314, decision:** the background shows the landscape of the map's kind, one of twelve, in the map's own layout.
- **D-315, decision:** light and warmth fall on everything the scene draws and stand in no picture; relation to D-620.
- **D-316, decision:** the paragraph on the tint goes.
- **D-317, decision:** weather is a state of the whole scene, brings no flash and stands under reduced motion.
- **D-320, decision**, and an example of **D-365, decision:** "the landscape" in place of the forest.
- **D-322, decision:** plaques come out of the landscape; the cold layer lies above the light; a completion stands in the gold of the light.
- **D-132, decision:** only verification and rationale lose the tint.
- **D-349, decision:** weather, too, may take uneven pixels.
- **D-372, decision:** frost starts at two pixels, outline with fill, and lies over the light.
- **D-271, decision:** landscapes are the game's own drawings; the view may draw weather without a file.
- **D-415, decision:** the maker picks the weather and draws the eleven landscapes without waiting.
- **D-464, decision:** a rung's row gives its layout, time and weather.
- **D-550, decision:** only verification: one canvas, a common set and one for each kind.
- **D-551, D-552, decisions:** the still picture is that of the map's kind, one of twelve in the game's code; it shows the layout of the kind's first map, so only on other maps do things move when the scene takes over.
- **D-553, decision:** weather is covered too, and the data name time and weather by a word.
- **Part map:** the still script, new data files and tests, the drawings and the variants.

Unchanged: D-18, D-43, D-554, D-555. No invariant changes its sentence: `sprite-credits`, `content-identifiers`, `browser-view-token-values`, `sprite-file-content`.

Texts that go with them: in the styleguide the table of kinds with what each shows and its ground, night readable on a phone and checked on a screenshot, falling snow only at 7 °C or less, the room for the seven places of props with its exception; in its section "The screen of a map run" the present texts listed below; the file tables of the coding guidelines; the recipe and rows of `guidelines/testing.md` that name the forest's script or test; `README.md`; the skill `loop2-scene-art` in both copies.

Present texts of that section of the styleguide which this change makes untrue:

- "Warstwy sceny od dołu", to which the skill sends its reader for the order. The new order, from below: sky; far strips; ground; ground marks; standing things and walls from the farthest, with shadows; bands of mist or dust; props, campfire, dust of a missed gathering, creature, met figure, glow of Otulina, character, cloud of a scuffle; grains of snow or dust; then on the picture so drawn glow and blur; warmth and gold; cold layer; frost; specks; over the canvas the flying icon, the plaques and the badge. Fog by distance and the haze of far strips are part of drawing the landscape, and heat trembles in the landscape alone.
- "Odcień to krok wykończenia": warmth and gold in its place.
- "Poświata Otuliny": it lies in the light and the warmth of the scene.
- The bullets on frost and on the still picture.
- The Good and the Bad example, which name the tint.

The two other places of the styleguide that name the tint go with them: the times of motion under "No value in place of a design token" and the sources under "Every value with its source".

## Left to the maker

- Names of types, functions, fields, tokens and files where none is given; how layouts are split into files; the keys of layouts.
- Every colour, strength, count and speed of light, warmth, gold and weather, within decisions 6–9.
- The drawings, the number of pictures for each kind and the places in each layout, within decision 4.
- How the graphics code draws grains, bands and marks.
- How the character of each forest variant differs.
- The method of comparing layouts and reading opaque pixels in the tests.
- Whether today's exports of the forest stay or are read from the tables.

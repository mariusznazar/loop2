# Spec — Scena na three.js — ekran wyprawy rysuje nowa scena, a stara znika z kodu

- Task: `.runs/task-cycles/scena-na-three-js/task.md`
- Open choice: how the scene of a map run is built on three.js: what the canvas draws and what stays a page element, how tests check it, how long the canvas lives, how the code divides into files, where the forest stands in perspective, how every failure of drawing behaves, and how light and colour are put on

## Intent

The scene of a map run is drawn by three.js on one canvas, with today's pictures, places and times, and with a forest that stands in perspective in light, fog and shadow. The old scene, made of page elements moved by CSS, leaves the code. A browser that cannot draw the scene shows a still picture of the same forest and one sentence, and the map run goes on.

The design rests on one idea: **what the scene shows at a moment is computed by pure functions from the game state, the scene's memory and the time, and drawing only puts that description on the canvas.** Tests hold the description. The canvas needs no hidden element to tell it when something ends.

## Goals and non-goals

Goals:

- Everything To do 1–20 of the task lists, in one request.
- A later task finds its own file: landscapes and light (3), the fight and its camera (6), gathering (7), other actions (8).
- The same moment gives the same picture on the same computer, with the browser's clock held from outside.

Non-goals:

- No landscape other than the forest, no time of day, weather, snowfall, camera movement, single blows, new props or new figures.
- No choice of drawing quality, no limit on the density of the screen, no measurement of frames in the game, no switch for checking.
- No second, simpler scene. No comparison of screenshots with saved ones.
- Siedziba, the screen Postać, the cards and the body row do not change.

## Constraints

From the task and the foundation:

- One canvas at most at any moment; the library in 0.187.0, its types for building only; no wrapper for React (D-03, D-270); esbuild joins everything into `main.js` (D-263).
- Two sizes, 672 × 304 and 336 × 152 CSS px (D-349). Figures, creatures, the fire and the props keep equal pixels and today's size.
- No colour stands in TypeScript, shader text included (`browser-view-token-values`, D-43). Every token has its `Source:` comment (`design-token-sources`).
- A function holds at most 200 lines of code and a file at most 800, with no new exception (D-425).
- D-317, D-319, D-322 and D-367 fix which effect plays, how long, and what a stop, a hidden scene and reduced motion do. None of these rules changes.
- jsdom draws nothing; appearance is checked by an agent in a real browser.
- Another project adds actions in `src/browser/view/scene-picture.ts` in parallel. Whoever merges second repeats the tests on the joined code.

Why the code being rebuilt has its shape, as its own descriptions say:

- Motion in CSS — merged request #59, merge commit b97fdd06: "The scene's pictures and places are kept in the game's data, not in the view, and its motion comes from the browser's own animation at a fixed beat, with no drawing loop of its own". The *Rationale* of D-316 adds: "The clock of the view reads the time every 200 ms, so the smoothness of motion has to come from CSS". The task removes this reason by letting the scene draw frame by frame.
- The place read from the page — #59: "The scene asks the browser where the walking mage has got to. This lets a turn start from where he is". The need stays. The place is now computed from the time.
- The memory in pure functions — commit 2fc6b1e0: "its memory from one reading to the next kept in one object whose advance is the pure functions of the new scene-memory.ts". This shape is kept and extended with times.
- The window waiting for the effect — merged request #84, merge commit 7ff7c729: "The window that ends the map run opens after the effect […] so that you can see it", and "The scene tells that a moment has just begun from the events the game returns with the new state […] so a scene drawn again shows the last picture". Both stay.

Checked for this spec:

- three.js 0.187.0 takes a ready WebGL context in its constructor and throws only where it makes its own and fails. It writes "Context Lost." and "Context Restored." to the console at the level `log` through a function the game may replace.
- One layout of 29 trees meets conditions 1 to 4 of decision 5 at both scales and leaves the clearing free for condition 5, columns 104 to 248 from line 103 down (`reports/designer-geometry-probe.mjs`, with its two pictures). It shows that the conditions can be met together; it is not the layout to ship. Condition 6 was reckoned by hand for its tall pines, and 7 was not probed.

## Decisions

### 1. What the canvas draws, and what stays a page element

The canvas draws everything except the badge over the head and the plaques of a discovery. These two stay page elements above it, because they carry words or icons of their own size, a solid `panel` background and roles of the styleguide, and because the light must not touch them.

Order from the bottom:

1. ground, then trees from the farthest to the nearest, with their shadows;
2. props, fire, dust of a miss, creature, met archetype, glow of Otulina, the character, cloud of the scuffle, flying icon;
3. fog, glow of bright places and blur of the top, which work on 1 and 2;
4. tint of the streak;
5. cold layer;
6. frost, then specks, drawn sharp in their own colours;
7. page elements: plaques of a discovery, then the badge.

Rules:

- The things of group 2 are drawn in this fixed order and never tested for depth against a tree. No tree can therefore cover a figure, the fire or a prop, whatever the scale of far things.
- The **flying icon on its plaque is drawn on the canvas**, at its own size of 24 CSS px at both sizes of the scene, under the light and the tint. D-315 names what stays outside the light, and this icon is not on the list. Its colours are the tokens `panel` and `text-strong`.
- The grey of a pause is one CSS filter, `grayscale(1) brightness(0.5)`, on the element that holds the canvas and the page elements, so it covers the badge as today. It is never set while the still picture stands.
- The grey of a dead character and of an extinguished fire, `grayscale(1) brightness(0.55)`, is applied to the pixels of their pictures before the light, with the result CSS gives.
- The root of the scene keeps `aria-hidden` and `data-standing` in every condition, also while the still picture stands, because the filling of the bar „Teraz” reads `data-standing`.
- The badge and the plaques get their place and opacity from the same description as the canvas, written in the same frame, as percentages of the frame. Neither is moved by a CSS animation. A clock held from outside stops timers and frames of the page, not CSS animations, so a plaque moved by CSS would differ between two screenshots of one moment.
- The bar in the badge keeps today's smooth filling between readings, and it jumps under reduced motion. It has filled 200 ms after the last reading, so a held clock leaves it still; a screenshot is taken after that.

Rejected:

- *Everything on the canvas, words too* — text would lose the browser's rendering and the styleguide's checks, and the small size would need a second typesetting.
- *Frost, specks and flying icon as page elements* — nearer to today's code, but the icon would escape the light, and two layers would have to be held to one clock.

Cost if wrong: moving one element between the canvas and the page touches one drawing file and one component. The description of what is shown stays.

### 2. How tests check the scene

Four levels, none of which draws:

1. **The description over time.** Tests give a game state, the events and times in milliseconds, and read who stands where, which picture and frame, which way it faces, what is grey, the strength of tint, cold layer and frost, and when a walk, an effect or a moment ends. Most of today's cases of the scene move here.
2. **The life of the scene.** The host (decision 3) runs with a recording stand-in for the drawing side, a hand-made clock and a hand-made loader of pictures. These are arguments of the factory, as the game's other factories take theirs. Tests check attaching, frames asked for and not asked for, loss and regain, the retry, the wait of the window, and the lines in the console.
3. **The page.** Tests on jsdom check the badge, the plaques, the still picture, the sentence and the attributes. jsdom gives no WebGL, so with nothing replaced the game really takes the path "the browser cannot draw", and one case checks it from the run screen to the open end-of-run window.
4. **Data.** The rules of decision 5 at both scales, the still picture against the data (an integration test that runs the script into a temporary directory and compares pixels, as `tests/craftsman-sprites.test.mjs` does), and the contrast of the frost.

The stand-in proves what the scene is told to show, never that three.js draws it. The drawing side therefore holds no decision about the game: it receives places, frames and strengths.

What each old test becomes: a case that checks a requirement is kept and moved to the level above that can hold it; a case that checks only an element, a CSS rule or an animation event of the old scene is removed, with that reason in the commit. The plan lists every case of `tests/view/scene*.test.mjs` with its fate.

Appearance, checked by an agent in a real browser:

- The agent holds the clock with the browser tool before entering the screen, advances it to the wanted moment and takes the picture twice. The two files must be equal byte for byte. If holding the clock does not hold the scene, the maker returns with a question (To do 17).
- The scene takes time only from the page's `performance.now`, `requestAnimationFrame` and timers, and uses no random number.
- Proof of the graphics card: the renderer name read through the tool from the context of the game's own canvas, together with the still picture being absent from the page. The skill `loop2-play` describes both.

Rejected:

- *A software WebGL in Node* — it would test the drawing on a renderer no player has, and would add a binary dependency.
- *Reading objects of three.js in tests* — it ties tests to the library, and a green test would still not show the picture.

Cost if wrong: a fault in the drawing side alone passes the gate and is found only by the look in the browser. The task accepts this (Q3).

### 3. Life of the canvas and flow of time

**Host.** One object, the *scene host*, is made when the page starts, outside every game view, and is given down to the run screen as a memory of the page (D-407). It owns the canvas, the loaded pictures, the memory of the scene and the loop of frames. Game views built one after another in one page, for example after a conflict of saves, share it, so the pictures stay loaded. A new game view, or a map run started, begins the scene's memory anew, and the canvas and the pictures stay.

**Canvas.** It is made at the first entry of the run screen and kept until the page closes. It is replaced only where decision 6 says so, and the old one is released before the new one is made. The component of the scene holds an empty place, and the host puts the canvas into it. Between entries nothing is drawn.

**No flicker.** When the canvas comes into the page, changes size or takes the place of the still picture, the host draws one frame at once, in the same task and before the browser paints. The still picture goes only in the same update in which the drawn canvas appears.

**Two times**, both computed from `performance.now` and stored starts, never counted in frames:

- *Scene time* passes only while the scene goes on. It drives walks, loops of frames, short effects, runs and the return of the tint. A stop therefore holds each of them, and „Wznów” continues them.
- *Moment time* starts with a discovery, a death or a completion that has just begun. It drives only the effect of that moment.

If no frame was drawn for a while, for example in a background tab, both times have still passed. The character then stands where it should be, and an effect whose time is over is gone.

**Ends.** The end of a moment's effect is a timer set to its remaining time, so the end-of-run window opens even where no frame is drawn. A walk or a short effect ends by its time, whether or not a frame was drawn. A walk whose target changes starts from the place computed for that instant. A walk cut by a death, a completion or an action that leads nowhere stops at the place reached, and the character stands, falls or acts there. It never keeps a running frame.

**Hidden scene (D-367).** Leaving the run screen and covering it by the end-of-run window end every running effect at once: walk at its place, effects gone, tint at its goal, moment on its last image. A background tab and a scene scrolled out of sight are not "hidden" in this sense: nothing is drawn, but time goes on.

**When frames are drawn.** Frame by frame only while the scene is in sight and the description says that something moves: while the scene goes on, while a moment's effect plays, and while a short effect stands under reduced motion. Otherwise there is no loop. One frame is drawn at every change of what is to be seen: a new reading of the game, pictures loaded, drawing regained, size, layout or density changed, the setting of reduced motion changed, the scene back in sight. "In sight" means: run screen shown, not covered, tab in front, and the scene's place within the window. Where the browser cannot tell the last one, the scene counts as in sight.

**Reduced motion.** The host reads the system setting and follows its change while the scene stands. A change to reduced motion ends what runs, as hiding does. A change back replays nothing.

Rejected:

- *A new canvas at every entry* — simpler to own, but it costs compiling shaders and uploading pictures each time, it flickers, and quick changes of screen could leave several contexts alive.
- *A canvas owned by the game view* — a conflict of saves or „Zacznij od zera” would load everything again, and two could live at once.
- *Time counted from frame to frame* — a missed frame would delay the character and the window.

Cost if wrong: the canvas keeps its graphics memory while the player is on another screen. Releasing it on leaving is a change in the host alone.

### 4. Units and files

New files lie beside today's in `src/browser/view/` and `src/browser/sim/data/`. No new directory: files that another project is changing keep their paths.

What the scene shows — pure, with no page and no three.js:

| File | Does | Depends on | Later task |
|---|---|---|---|
| `sim/data/scene-landscape.ts` | The forest as data: files of trees and ground, foot point of each tree, whether it is mirrored | — | 3 |
| `sim/data/scene.ts` | Figures, creatures, props, fire, moments, as today, without the background | — | 6, 7 |
| `scene-actions.ts` | Where an action leads the character and what it does there. An unknown action leaves it standing; any action on the campfire leads to the fire | gathering | 8 |
| `scene-gathering.ts` | Which prop belongs to which resource, bending, side, flight and dust | data | 7 |
| `scene-fight.ts` | Place of the creature, scuffle, run-in, fall, run-off | data | 6 |
| `scene-moments.ts` | Which moment stands, whether it has just begun, plaques, specks, length of each effect | data | — |
| `scene-archetype.ts` | The met archetype, as today | data | — |
| `scene-picture.ts` | Joins the files above into the description of a game state; tint, frost and badge | the six above | — |
| `scene-memory.ts` | What the scene keeps between readings, now with start times, and its advance | picture | — |
| `scene-timeline.ts` | From description, memory, time and reduced motion: everything visible at that instant, whether anything moves, when the moment ends. Holds the lengths of movements as named constants | memory | — |
| `scene-depth.ts` | The one place of far scale (decision 5): size of a thing at a line of the ground, the point of the snow pattern at a place of the frame | — | — |

Drawing — three.js is imported only in files named `stage-*.ts`:

| File | Does |
|---|---|
| `stage.ts` | Interface of the drawing side: open on a canvas, draw one description at a size, report loss, regain and failure, release |
| `stage-camera.ts` | Camera that keeps the plane of the character at today's scale (6) |
| `stage-landscape.ts` | Ground and trees from the data and `scene-depth.ts` (3) |
| `stage-things.ts` | Cards of figures, creatures, props, fire, dust, flying icon and the glow of Otulina |
| `stage-light.ts` | Daylight, light of the fire, shadows, fog (3) |
| `stage-finish.ts` | Glow of bright places, blur of the top, tint, cold layer |
| `stage-overlay.ts` | Frost and specks |

The life of the scene in the page:

| File | Does |
|---|---|
| `scene-host.ts` | Decisions 3 and 6: takes readings, runs time and frames, holds the condition of the scene, tells its subscribers |
| `scene-pictures.ts` | Loads the set of pictures and retries once |
| `scene-look.ts` | Reads colours and strengths from the tokens of the page |
| `scene.tsx` | Component: still picture or place of the canvas, badge, plaques |

Interfaces that matter between them:

- *Host for the screen:* told that the run screen was entered or left and whether the window covers it; given each game state with its events; gives a snapshot that components subscribe to (drawn, waiting, or not drawn); calls back when the effect of a moment has ended.
- *Stage for the host:* receives a complete description each time and keeps no knowledge of the game; the host never touches an object of three.js.
- The component passes each reading to the host in a layout effect, not while rendering, so an error of the scene's code cannot reach React.
- `run-screen-state.ts` keeps its rule of waiting. The host answers it in every condition (decision 6), so it does not need to know whether the scene draws.

What goes: today's `scene.tsx`, `scene-otulina.tsx`, `scene-archetype-figure.tsx`, their CSS rules and keyframes. What stays because others use it: the frames of `styles.css` for Siedziba and Postać, the parts of `scene-sheet.tsx` those screens use, the attributes the body row reads. The names of the files may change in the plan; the division may not.

Rejected:

- *One class for the whole stage, as in the trial* — four later tasks would change one file, and it would pass the 800 lines.
- *Letting drawing objects keep their own movement* — fewer lines, but nothing could be tested without drawing.

Cost if wrong: a later task touches two files instead of one.

### 5. The forest in perspective

**Camera.** It looks straight ahead and is not tilted, so upright pictures keep their shape. The plane of the ground line (line 136 of the frame), where the characters stand, keeps today's scale. The **horizon lies on the top edge of the frame**. The camera stands 136 scene pixels above the ground and 136 in front of that plane. A thing whose foot is on line *y* therefore has *y* / 136 of its full size: 0.74 at line 100, 0.35 at line 48.

Why not the trial's lower camera: its horizon lies in the picture, at line 80. The specks of a completion need open snow in the middle of the frame down from about line 100, and trees behind that clearing would shrink to about a third. The trial avoided this by placing trees in front of the berry bush, which the task forbids. A horizon in the picture would also need a sky, which no picture file holds. With the horizon on the top edge the whole frame is ground, as in today's picture, and fog thickens towards the top.

**Data of a tree.** File, foot point in scene pixels, mirrored or not. The data holds no size and no scale. Every one of the six pictures stands at least once. The number and places of trees are the maker's, within the conditions below.

**The one place of far scale.** `scene-depth.ts` holds one setting with two values, *perspective* and *equal*. The size of trees and the pattern of the snow both come from it. The foot points, the fog, the shadows and the order do not depend on it. Props, fire and figures do not pass through it: wherever they stand, they keep their full size.

**Conditions on the data**, held by tests at *both* values:

1. Every tree lies whole inside the frame of 336 × 152, so its foot line is at least the full height of its picture.
2. Every foot line is above line 136, so a tree always stands behind the characters.
3. A tree stands farther than a prop or the fire, or its box does not touch the box of that prop or fire. Together with the drawing order of decision 1 this is what "no tree covers" means, also with cropped sides, because cropping moves nothing.
4. Of every tree at least a fifth of its opaque pixels is visible, so none vanishes behind others.
5. The path of every speck, from its start to its highest point, lies on snow and touches no box of a tree.
6. The place each plaque of a discovery comes from lies in the crown of a tree: in the upper half of the box of a tall pine.
7. The plaques of a discovery and the badge do not overlap, as today.

`SCENE_MOMENTS` is adjusted to meet 5 and 6. The number, colours by role and timing of the specks stay.

**Equal pixels.** A prop stands on a line above 136 and thus farther away, and its card is enlarged so that it takes today's place and size. The place of a moving figure is rounded to whole pixels of the canvas in each frame. The canvas has CSS size × density of the screen pixels, so at a whole density every pixel of a figure is equal. At a fractional density, such as 1.25, pixels are uneven today too, and this spec does not change that.

**The still picture.** A script in `scripts/` draws `assets/sprites/forest-scene.png`, 336 × 152 px, from the built game: the data of the forest and `scene-depth.ts`. It takes the nearest pixel of each source picture and adds no light, shadow, fog, tint, prop or fire. The name and size stay, so `preview.mjs` of the skill `loop2-scene-art` keeps working. After a change of the forest or of the scale the script runs again; a test fails while the file differs from the data. The six trees and the tile of snow come unchanged from the predecessor game into `assets/sprites/`.

The request shows a screenshot of the scene at equal scale. It is made by changing the one setting and running the script, and is not committed.

Rejected:

- *A size written for each tree* — the return to equal scale would mean editing every tree, and task 3 would repeat it eleven times.
- *Trees placed by a seeded random number* — repeatable, but no condition could be fixed by moving one tree.
- *A screenshot of the scene as the still picture* — it would carry light, and it would depend on the computer that made it.

Cost if wrong: the height of the horizon is one number, and a change moves no foot point, but the data must pass the conditions again.

### 6. When the scene is not drawn

The place of the scene is in one of three conditions:

| Condition | Player sees |
|---|---|
| *drawn* | the canvas with its page elements |
| *waiting* — pictures are loading or being retried | the still picture, no sentence |
| *not drawn* — the browser cannot draw, the pictures failed, or the scene's code failed | the still picture and „Nie da się teraz pokazać animacji, ale gra działa dalej.” |

*Not drawn* wins over *waiting*: the canvas is tried at the first entry, before the pictures are loaded, so a browser without WebGL gets the sentence at once. The sentence stands under the picture, above „Teraz” and „Potem”, on the solid `panel` of that card, in `text-secondary`, outside the hidden part of the scene, so a screen reader reads it. Nothing lies on the still picture.

**Pictures.** One set, loaded whole at the first entry of the run screen: figures of both archetypes, all creatures, props, both flames, dust, forest, ground, and the icons of all resources that can fly. The set does not depend on the map, so a picture is never missing in the middle of a map run. The badge and the plaques show their icons as the rest of the page does, and these are not in the set.

- When every request of the first try has ended and some failed, the game waits **3 seconds** and asks once more for the missing ones only. If any fails again, the condition is *not drawn*.
- At the next entry of the run screen the game tries again, with the same single retry, and shows *waiting* meanwhile. Closing the end-of-run window is not an entry.
- Leaving the screen does not stop the loading. An entry during it starts no second one.
- Three seconds: one second is shorter than many losses of signal on a phone, and ten would hide the sentence for long from a player whose connection is cut. The player loses nothing by waiting, since no sentence stands.

**Losing and regaining.**

- *No WebGL at the start.* The host asks the canvas for a WebGL 2 context itself and hands it to the library, so its absence is an answer and not an exception. It tries again at each entry. A software renderer counts as able to draw.
- *Context lost.* The condition becomes *not drawn* at once. When the context comes back, the host draws the current moment and the condition becomes *drawn*. If it is still lost at the next entry, the host releases the canvas and makes a new one.
- *Failure of the scene's own code.* Every call into the scene's code from the host is guarded: computing the description, opening, drawing, resizing. A shader that does not compile counts too, because the library only reports it and does not throw. The host stops the loop, releases the stage and does not try again until the next entry.
- When two causes hold, the scene returns only when both are gone.

**Line in the console.** Each change into *not drawn* writes one line of plain text in the form of the game's other lines: `scene-not-drawn kind=… code=… place=…`. The code is one of `webgl-unavailable`, `context-lost`, `pictures-missing`, `scene-error`; the kind is the name of the error where there is one, else `none`. No message and no stack. A second cause during the same condition writes nothing. The library's messages of level `log` are dropped, so its own "Context Lost." does not double the line; its warnings and errors stay.

**End-of-run window.** The host tells the screen that the effect has ended:

- when the effect's time is over;
- at once, when a death or a completion begins while the scene is not *drawn* or stands under reduced motion;
- at once, when during the effect the scene is hidden (decision 3), stops being drawn or gets reduced motion.

From then on the moment counts as played, so a scene that comes back shows its last image and never replays it.

Known limit: at the first opening of the game straight on the run screen, the still picture itself has to arrive. To keep this short it is requested when the page starts and held in memory. If this one file fails, the place stays empty until the scene is drawn, and the file is asked for again at the next entry.

Rejected:

- *Retry at once* — it meets the same loss of signal.
- *Retry on the browser's "online" event* — a phone with poor signal is often "online", so the retry might never come.
- *An error boundary of React* — it would catch only errors of rendering, not those of frames and timers.
- *Trying the scene's code again every few seconds* — the task forbids it.

Cost if wrong: the delay is one constant.

### 7. Light and colour

**Tokens.** Colours and strengths stand in `src/browser/tokens.css` as `--scene-*`: daylight from above and from the side, light of the fire with a share for the small flame, fog with its strength, shadow strength, glow, blur. Tint, cold layer, frost, specks and the glow of Otulina keep their tokens. Each new or changed value names its source as the maker's choice under this task and the screenshots on which it was judged. `scene-look.ts` reads them when the stage opens. A token that is missing or cannot be read is a failure of the scene's code, never a silent default. Geometry, such as the direction of the sun or the range of the fire, stands in TypeScript.

**Light.** Everything of groups 1 and 2 is lit, except the glow of Otulina, which is a light itself and lies under the tint like the rest. The burning fire warms what stands near it, less with the small flame, and an extinguished one gives no light. Its picture is not darkened by the daylight. Trees and figures throw shadows on the snow.

**Fog** begins at the plane of the characters and thickens with distance, so figures and props keep their colours.

**Glow** is set above the brightness of snow in daylight, so snow never glows; only the fire and Otulina do.

**Blur** grows from line 64 to the top edge and is zero below. A figure reaches line 72, so no figure, prop or flying icon is blurred. The darkened corners of the trial are not taken over: the task does not name them, and they would change the brightness of the snow.

**Tint.** It is a step on the finished picture, after light, fog, glow and blur and after the conversion to the colours of the screen. Each pixel moves towards the tint's colour by the tint's strength and keeps its WCAG luminance; where a colour would leave the range of the screen it is drawn towards grey of the same luminance. The way from the cool to the warm token, its share at the required streak and the return over 2 s stay as today.

- Rejected: *colouring the lamps* — it darkens each thing by a different amount, and only a white surface could be corrected. The fire would mix with it too.
- Rejected: *today's CSS blend on the canvas* — it keeps a brightness computed in another way than WCAG luminance, so the bound would depend on the new colour of the snow.

**Cold layer.** It lies over the tint with exactly today's formula of blending, because Mariusz chose its colour and strength as that formula shows them. Its two tokens do not change.

**Frost and specks** are drawn last, on the grid of the scene's pixels, in the colours of their tokens, with no light, fog, glow or blur. The shape and growth of the frost stay.

**The luminance bound (To do 8).**

- Where: a square of 8 × 8 scene pixels of open snow in the clearing, at least 64 scene pixels from the place of the fire, with no fire on the tile, and outside every shadow, speck, figure and the frost. The maker names it in the request.
- When: streak 0, required streak, and after a completion once the specks are gone. Same map, clock held, no frost.
- How: screenshots at density 1, the mean WCAG luminance of the square in each. The largest divided by the smallest is at most 1.024. The request gives the three numbers.

**The contrast of the frost (To do 10).**

- Measured in the same way, at 37 °C where no frost stands: every pixel of snow within the outer 16 scene pixels of the frame. Pixels of trees are left out, since the bound speaks of snow.
- States: streak 0, half of the required, required, completion; without a fire and with the full flame; and the cold layer, over the tints a death of cold can meet. A scene after a death of cold always has frost, so its snow is taken from the visible snow beside the inner edge, in shadow and in light.
- For each state the test file keeps the darkest and the lightest measured colour of snow. The outline, or the fill where both stand, has at least 3:1 against each. At one pixel of thickness only the outline stands, so the outline alone must hold against every snow colour measured at the edge of the frame.
- Aim for the maker: an outline of luminance at most 0.06 with a fill as bright as today's. Then for any brightness of the ground one of the two has 3:1, also over a dark tree. Today's outline has 0.15 and would miss 3:1 on snow in shadow. If deep shadow under the first pixel of frost still fails, the shadow is weakened there, not the bound.

**Colours of effects.** The maker chooses the dust, the specks and the frost for the new light and shows the numbers and screenshots (D-415).

Cost if wrong: every value is a token or one step of the finish, and none is tied to the description of the scene.

## Foundation entries

Decisions:

- **New — What draws the scene of a map run?** three.js on one canvas; the wording of the definition without "and what it wears".
- **New — What does the player see where the browser cannot draw the scene?** A still picture of the forest and the sentence; the scene returns by itself; no second scene; a failure of the scene's own code ends the same way and is tried again at the next entry.
- **New — What stands in the place of the scene until its pictures have loaded?** The still picture without a sentence; one retry of the missing ones; then the sentence, and a new try at the next entry (settlements 5 and 7).
- **New — Where do the colours and strengths of the scene's light stand?** In the file of design tokens; the game's data names no colour (settlement 1).
- **New — How is the scene checked?** Tests hold what the scene is to show, an agent looks at it in a real browser drawn by the graphics card; the game has no switch for checking and no saved screenshots are compared (settlement 2).
- **D-04** — without the place the browser gives for the walking mage; with the three places of its explanation the task names.
- **D-271** — last paragraph only: what may be drawn without a file, and the contrast of the frost against the ground it lies on.
- **D-314** — the background is a forest in snow made of the same pictures of Pixel Crawler; it is no longer one still picture.
- **D-315** — light and warmth fall on everything the scene draws and stand in no file; what stays outside them.
- **D-316** — the scene is drawn frame by frame while time goes on; it draws no further frames while nothing changes or it is not in sight (settlement 6); the sentence on CSS motion goes.
- **D-349** — landscape in perspective, whose pixels may be uneven, while characters, creatures, fire and props keep equal ones.
- **D-415** — the maker picks and judges the colours, and the merge does not wait; the cold layer stays Mariusz's. Its explanation says who gave the answers, and that is checked again before writing.
- **D-532** — the scene also draws from where a thing stands and how far it has moved, whether its pictures have loaded and whether the browser can draw it.

Each enters in the part the task's *Decisions in play* gives, with its *Verification* and *Rationale* brought in line.

Invariants: no new one. The texts of `sprite-credits` and `loop2-container-sprites` stay true; the test of the second also reads the files named in the data of the landscape. `application-build-output` stays true.

Part map: `build-tools` gets the script of the still picture and its test. The other new files fall under existing patterns.

Environment facts: that three.js 0.187.0 needs WebGL 2, and that its MIT licence asks for its text in every copy, each if an entry above rests on it.

Texts that change with the entries: those of To do 19 and of *Context* in the task. Also in the styleguide: the list of files that hold the scene's geometry; the sentence that the times of the scene's motion stand in the stylesheet, since they now stand in `scene-timeline.ts`; the source of a value judged on screenshots, which no longer waits for the human. In the skill `loop2-play` also: that `scene-not-drawn` is a line of the game's own.

## Left to the maker

- The number, places and mirroring of the trees, within the conditions of decision 5, and the new places of plaques and specks.
- Every colour and strength of light, fog, shadow, glow, blur, dust, specks and frost, within decision 7; the way of toning the picture before the tint; the direction of the sun; the kind and sharpness of shadows.
- How relief is given to flat pictures, if at all, as long as no pixel moves.
- How the icon of a resource becomes a picture on the canvas. It is checked in Firefox as well, because browsers differ in drawing an SVG without a size of its own.
- What a factory of a screen uses when a test gives it no host.
- The names of new files, tokens and functions, and the order of the work in slices.
- How the text of the MIT licence reaches the players: a separate text file in the served output, taken at build time from the installed package beside the fonts' `OFL.txt`, with its test. Only its name is open.
- Which checks run in the browser beside those named here. At least: every action and moment on each map that has it, both archetypes, both sizes, loss and regain through `WEBGL_lose_context` with the picture afterwards equal to the one before, blocked pictures with and without a successful retry, reduced motion, and a return from another screen.

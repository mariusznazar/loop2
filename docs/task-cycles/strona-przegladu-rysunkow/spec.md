# Spec — Strona przeglądu rysunków — wszystko, co scena rysuje, obok siebie i w ruchu, z wariantami do wyboru

- Task: .runs/task-cycles/strona-przegladu-rysunkow/task.md
- Open choice: how one page draws several dozen moving drawings with the scene's own code; how that code takes a crop, another forest and another campfire or dust; at which tempo the dust repeats; whose script and server the page has; where variants lie, in what shape, and how a gap is told.

## Intent

Mariusz opens one page and sees everything the scene draws, side by side, in motion, in the light of the scene, and the variants of a drawing beside the present one, so that he can choose a drawing by its label. What he sees is what the game would show, because the scene's own code draws it. The game itself does not change.

"Scene pixel" below is one pixel of the frame of 336 × 152 px (D-349). "Present drawing" is the one the game has now.

## Goals and non-goals

Goals: positions 1–13 of the task's *To do*, and its acceptance criteria.

Non-goals: the task's *Out of scope*; a button that chooses; keeping rejected variants; another landscape than the forest, which `krajobrazy-map` brings; a change of the kitchen-sink page, its script or its server; the look of the game.

## Constraints

- **Number of WebGL contexts.** "Chrome and Safari can only use up to 16 WebGL canvases simultaneously" (https://developer.chrome.com/docs/web-platform/webgpu/from-webgl-to-webgpu). Over its limit Chromium loses the oldest context by force (`ForciblyLoseOldestContext` in https://chromium.googlesource.com/chromium/src/+/refs/heads/main/third_party/blink/renderer/modules/webgl/webgl_rendering_context_base.cc). No document with the limit of Chrome on Android was found, so the page is designed to hold three contexts at most.
- The stage draws the whole frame. Blur, fog, shadows and light count in the coordinates of the whole frame, so a stage that drew only a part would give other pixels.
- One instant gives one picture (D-554), and light comes from the tokens (D-553).
- View code names no map, resource, item or archetype (invariant `content-identifiers`); names come from data.
- The server image is built without `.claude/` (`Dockerfile`, `.dockerignore`), so nothing `npm run build` needs may live in the skill `loop2-scene-art`.
- The page takes no file of `assets/fonts/`: a new recipient of them would owe a refusal test of fonts too (D-76).
- `foundation_check.py` reports a part-map pattern that matches no tracked file, so the place of variants holds one tracked file even when no variant waits.

## Decisions

### 1. One canvas draws, many canvases show

A stage draws the whole frame on a canvas that is not in the document. In the same task of the browser, the page copies the crop it needs, pixel for pixel and with no smoothing, onto the plain 2D canvas of that drawing.

- There is one drawing canvas per size, one and two times, so a stage does not make its buffers anew at every drawing. Each keeps one stage open on the landscape of the chosen map; a change of the map opens the stage again.
- Backgrounds, the present ones and variants, are drawn one after another on a third canvas. It is made for one round of drawing and its context is given back after it, as MDN advises for a context one is done with (https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices, "Lose contexts eagerly"). A background is still, so a round comes only at the start, at a change of the streak, of the pixel density or of the layout, and after a loss.
- A drawing is drawn again only when its frame, the map, the streak or the density changes, and only while its canvas is in sight. What comes into sight is drawn at once. Drawings due at one instant are all drawn in one frame of the page, so a slow computer drops frames and never sets variants apart.
- Nothing is drawn in a hidden tab.

Rejected: a WebGL context for each drawing, which passes the limit with the first two characters; one large WebGL canvas under the whole page, cut into windows, which needs the crop in the stage (decision 2) and slips against the page while it scrolls; keeping every drawn frame in memory, some hundreds of megabytes at the density of a phone. Cost if wrong: the page's drawing unit alone; the scene's code is not touched by this choice.

### 2. The crop is taken from the finished picture

The camera, the finish and the size of the stage stay as they are, and the crop is decision 1's copy. Rejected: a crop in the camera, since the blur and the shadows would then have to be told where the crop lies, and the game would carry that code.

- The crop is 160 × 104 scene pixels, down to the lower edge of the frame. At two times it is 320 px wide and fits a page 360 px wide.
- Where a drawing of a group, with 8 scene pixels around it, does not fit, the crop of the whole group grows, up to the frame. A group is one character, creature or thing with its variants, so its drawings stand at equal height in equal crops.
- A figure stands in the clearing, the middle of its frame on the middle of the waiting mage's frame, column 176 of the scene. The lower edge of a character's frame is on the ground line, that of a creature's as many scene pixels below it as its `sink` says.
- The dust has its middle on the same column and its lower edge `SCENE_FIGHT.cloudUp`, 3 scene pixels, above the ground line, the height it has in a scuffle. Its variants have the same middle and the same lower edge.
- A prop and the campfire stand at their place in the data, a variant with the same middle and line. The crop's middle is the drawing's, moved only as far as the frame's edge asks.
- A figure faces as its sheet does. The death of a character is grey; the fallen creature is not, as in the scene.
- A picture is set at whole scene pixels, so the characters keep equal pixels.

### 3. The stage is told its landscape

`StageParts` gets a landscape: its trees, each with picture, place and mirroring, and its tile of snow. `stage-landscape.ts` plants what it is given and `stage-light.ts` fits the shadows to it. The scene's host gives the landscape of the data, so the game draws the same.

Commit `810400e5` gives the reason of the present shape: "The sizes of the trees and the pattern of the snow come from scene-depth.ts, as in the still picture, so the forest stays in place where the scene takes over (D-552)." That stays: sizes still come from `scene-depth.ts` alone, and the host's landscape and that of `scripts/forest-scene.mjs` are the same data.

The data gets a list of landscapes in `src/browser/sim/data/scene-landscape.ts`: for now one, the forest, with its name, its tree pictures by key, its trees and its snow. The present exports may stay as its parts. The page's choice of a map and its group of backgrounds both read this list. `krajobrazy-map` widens it to maps; whoever merges later joins the two. Rejected: a switch by a map's identifier in the stage, which would need code for each landscape. Cost if wrong: one field and one list to rename at the merge.

### 4. A thing says that it is a flame or dust

`SceneThing` gets an optional mark: full flame, small flame or dust. The timeline sets it on the campfire, in the extinguished one too, and on the dust and the cloud of a scuffle; other things have none. The stage takes the light on the snow, the embers and the missing shadow from the mark and no longer from the file's address. Grey keeps its present meaning: no light, no embers, a shadow.

The reason of the present shape is recorded for the sibling case, the place of the glow, in `executor-29-report.md` of commit `6c6b35e6`: rejected was "a mark in the timeline of which thing is the character, which is outside the *Change*". It was a limit of that slice, not of the design. The glow's own recognition of the character by address stays, since the page draws no glow.

Rejected: giving the stage lists of addresses that shine, which leaves the meaning of a thing in two places. Cost if wrong: one optional field.

A known limit stays and the skill says it: the shader knows an ember by its strong red, so embers of a variant in another colour do not glow, on the page as in the game.

### 5. The list of drawings is one pure function

It takes the scene's data and the variants found, and returns groups, rows and cells: characters, creatures, things, backgrounds. It names no character or thing, so a test can give it data with an invented character and an invented thing (acceptance).

- A row is one motion of one figure, one state of one thing, or one background. Its first cell is the present drawing and the variants follow in the order of their labels.
- States: the campfire has full flame, small flame and extinguished; a prop and the dust have one.
- Names of characters, creatures, resources and landscapes and of the two campfires come from data. The page has its own Polish words for the present motions, for the states of the flame and for the dust. For anything else the identifier stands.
- A creature with no `sink` in the data counts as one with 0: its frame's lower edge is on the ground line.
- A test holds that every picture the scene loads is on the list. A new kind of drawing the page forgot fails there. For that, `scene-pictures.ts` lets its list be read.

### 6. Tempo and repetition

- Characters' motions, a creature's idle and bite, the flames and the dust: 160 ms a frame. A creature's run and death: all frames within 300 ms. These are the timeline's constants and its functions for the frame, which it exports; the page holds only which motion takes which. A motion the page does not know loops at 160 ms a frame.
- **The dust repeats at the tempo of a fight**, 160 ms a frame, at the place decision 2 gives. It is the only case in which the game repeats the dust. Rejected: 300 ms, which the game plays once and which would flicker without end.
- A death plays once, rests one second on its last frame and starts again. Every other motion repeats with no rest.
- All cells of a row share one clock and one period: that of the longest among them. A shorter one waits on its last frame. The task asks for a common start "także przy każdym powtórzeniu", and this is its literal reading; the cost is a short stop in a loop with fewer frames than its neighbour. Rejected: free loops that meet only now and then. Cost if wrong: one function.
- Under reduced motion loops stand on their first frame and deaths on their last, as in the scene.

### 7. The page

- At the top: the choice of the map, all rows but the backgrounds following it, and the switch of the streak, "0" or the one the map asks for. The second is the tint `SCENE_TINT.requiredShare`; the first is the tint 0 and stands at the start. Frost, glow and specks are never drawn. The controls are the game's shared ones.
- Every cell shows its label and both sizes at once, one under the other. A background shows two times only in the computer layout (from 1280 px, D-396) and one time alone below it, as the scene does.
- A row wider than the page scrolls sideways within itself and can be reached and scrolled by keyboard; the page never does. Rows with one cell may stand beside each other.
- A gap is a cell of the same size with the variant's label, the name of what is missing and the word that it is missing, and no picture.
- A background's row does not follow the map, but it follows the streak.
- At the foot: the credits of `PACK_CREDITS`, in the form the game gives them, and a link to the text of the licence of three.js. Credits of icons are not there, since no icon is.
- Where no context can be had, a stage cannot open, fails or loses its context, or a picture does not load, all drawings go and one Polish sentence says that the drawings cannot be shown now. After a regained context they come back. The still picture of the forest is not used.
- Page code stands in `src/browser/drawings/`. Outside it, it imports only modules the game uses. It is written in React as the kitchen-sink page.

### 8. Own script, own output, own server

`npm run drawings` runs `scripts/drawings.mjs`; with `--build-only` it builds and ends. It follows the rules of node scripts: nothing runs at import, and an unknown argument ends with usage and code 2. It writes `dist/drawings/` alone, with its own TypeScript configuration, which `tsconfig.browser.json` leaves out.

- Every address in the output is relative to the page. The page maps the scene's `/sprites/…` addresses, which stay the keys of the pictures, to relative ones; `scene-sprite.ts` does not change.
- The output holds the page, its code, its styles, the pictures of `assets/sprites/`, the variants, their list and the licence of three.js. Styles come from `tokens.css`, `styles.css` and the page's own file. The copy of `tokens.css` goes without its `@font-face` rules, since they ask for files from the root of the domain; the build stops if one is left. The page's text is therefore in the next font of the token's list. Rejected: the game's fonts, which would add the refusal test of D-76 for a page about pictures. The part of `copyStaticFiles` the page shares, the licence, becomes callable by itself; the game's and the kitchen-sink's output stay as they are.
- The server listens on 127.0.0.1 alone, at a free port, and serves `dist/drawings/` under a subdirectory, `/rysunki/`; the script opens that address. So every opening on the computer also shows that the page works under a subdirectory. Anything outside it is refused.

Rejected: the server of `scripts/kitchen-sink.mjs`. That file works at import, against the rules of node scripts, and serves another page; sharing means changing it, its invariant and D-76 for about fifteen lines saved. Cost if wrong: those lines stand twice until someone joins them.

Commit `688e133a` says that sprites are copied "never into the kitchen-sink page"; that stays true.

### 9. The place and shape of variants

`assets/sprite-variants/<kind>/<identifier>/<label>/`

- `<kind>`: `characters`, `creatures`, `things` or `landscapes`. `<identifier>`: the key in the data, for the campfire `campfire` and for the dust `dust`. A prop's key equal to one of those two stops the command.
- `<label>`: letters without diacritics, digits and hyphens. It is the label on the page, word for word. It never changes, and a removed label is not given again while the choice is open; the skill says how to see past ones in the history of git. No check holds that rule, as only the history knows it.
- One PNG per part, named by its key: a motion (`idle.png`), the campfire's `full.png` and `low.png`, the `picture.png` of a prop and of the dust, a tree's key. Extinguished is drawn from `full.png` in grey, as in the game, so it is a gap exactly when `full.png` is missing.
- `variant.json` gives the number of frames of each file with more than one, and the `sink` of a creature where it is not 0. `sink` is counted as in the data, in whole scene pixels from the ground line down to the lower edge of the frame; left out it is 0, never the present creature's. Only a creature may have one; in any other description it stops the command. The frame's width is the picture's width divided by the frames, its height the picture's. A character or creature must give the frames of every motion it has.
- A landscape variant is its trees at the places, the mirroring and the snow of the present landscape; each tree stands on the same foot, at its own dimensions. It shows its landscape's own light, whatever map is chosen. With one tree missing the whole variant is a gap that names what is missing.
- A missing file is a gap. The command stops and names the file at: a picture that decision 10 refuses, a description that cannot be read or gives a number that is not whole and fitting, a width the frames do not divide, a name the data does not know, any other file. A stray name is refused and not skipped, since a misspelt motion would otherwise look like a gap.
- `assets/sprite-variants/README.md` is the one file that always stands there; it points to the skill `loop2-scene-art`, which describes the place. The command passes over it.

The build reads and checks the variants, copies them and writes their list, which the page loads. Rejected: a list written by hand in code, which the task forbids; sizes in the name of a file, which hides them; a full description of every size, which could contradict the picture. Cost if wrong: one reader and a move of files.

### 10. The check of a PNG

A module in `scripts/` tells whether bytes are a PNG with pixels alone: signature; only the chunks IHDR, PLTE, tRNS, IDAT and IEND, whole, in valid order and with right checksums; a kind of colour PNG knows; pixel data that inflates to exactly what the header asks and is followed by nothing, neither in its stream nor after IEND. An interlaced file is accepted; what its header asks is then the sum of its seven passes.

- `npm run build` and `npm run drawings` check every file of `assets/sprites/` whose name ends in `.png`, in any case of letters, before they write anything, and stop with its name. The whole directory is checked, so the picture `main.ts` imports is covered too. Other files are still not copied.
- `npm run drawings` puts the variants through the same check.
- `npm run drawings` also stops, naming the file, when a picture that the list of drawings takes from the game's data, the trees and the snow included, has no file in `assets/sprites/`. The game's build does not get this check; the task asks it of the page's command.

Rejected: the reader of the skill `loop2-scene-art`, which is not in the server image and passes over additional chunks; a library, for one closed format. D-539 rejects a second reader for the script of the craftsman; this is a check, returns no pixels and serves another purpose. Cost if wrong: one module.

### 11. Nothing of the page in the game

`scripts/build.mjs` copies nothing from the new places. It also stops, naming the file, in two cases:

- After the compiler has run, anything lies in `dist/browser/drawings/`. The exclusion in `tsconfig.browser.json` does not keep out a module that game code imports, not even by an import of types alone, and the server image takes the whole of `dist/`. `dist/browser/` is emptied before the compiler, so what lies there is of this build.
- The inputs of the bundle, by the paths the bundler gives them, hold a file of `assets/sprite-variants/`. Page code needs no search there: the bundler starts from `dist/browser/`, so the first case has met it already.

A build stopped so removes `dist/browser/` and `dist/public/`, so nothing of the page or of a variant is left from it. `--check` writes nothing and has neither case.

Rejected: only a test that searches the output, which says nothing while no variant stands in the repository; the bundle's inputs alone, which miss a module that is compiled and not bundled.

### 12. The invariant that covers a variant's picture

The finding left after the revision of the spec, settled by the orchestrator of the cycle: the files under `assets/sprite-variants/` are a trust boundary, and their refusal stands in the sentence of `sprite-file-content`, so the permanent test of that boundary is marked with it (`guidelines/testing.md`; position 10 of the task, second bullet). Rejected: a second invariant for the variants alone, which would state the same rule twice. Cost if wrong: one sentence and one mark of a test.

### Units

| Unit | Does | Used by | Depends on |
|---|---|---|---|
| `scripts/drawings.mjs` | Builds the page, serves and opens it | `npm run drawings` | the units of `scripts/` below, `static-files.mjs` |
| PNG check, `scripts/` | Bytes and a name in; nothing, or a refusal with the name | `build.mjs` and `drawings.mjs`, through `static-files.mjs` where it copies; the reader of variants | `node:zlib` |
| Reader of variants, `scripts/` | The directory and the known keys in; the described variants, or a refusal with the name | `drawings.mjs` | PNG check |
| List of drawings, `src/browser/drawings/` | Data and variants in; groups, rows, cells, gaps, crops out. Pure | the page, tests | scene data |
| Motion, `src/browser/drawings/` | A row, a time and reduced motion in; the frame of each cell out. Pure | the page, tests | constants and frame functions of `scene-timeline.ts` |
| Drawing unit, `src/browser/drawings/` | Holds the drawing canvases and stages; draws a described cell and copies its crop; reports loss, regain and failure | the page | `openStage`, `readSceneLook` |
| The page, `src/browser/drawings/` | Controls, rows, labels, gaps, credits, the sentence | the browser | the three above, shared controls, `pageSurroundings`, the lines of credits |
| `stage*.ts`, `scene-timeline.ts`, `scene-host.ts` | Changed as decisions 3 and 4 say | the game, the page | — |

### What tests and what is looked at

- Tests of code: the list, with the invented character and thing and with two variants in one row; gaps; the frames of motion, the common start and reduced motion; every picture of the scene on the list; the marks of the timeline; the page on jsdom with an injected stage; the reader of variants with each refusal.
- Tests of the commands: relative addresses, no fonts, credits and licence in the page's output; a picture named in the data with no file stops `npm run drawings` with its name; and the invariants below. The test of `application-build-drawings` runs the game's build with a probe that imports a page module, one that imports only a type of it and one that imports a variant's picture, and sees each refused with nothing left in `dist/`; it also sees a variant that nobody imports stay out of the output.
- Present invariant tests that know the kitchen-sink page by name must learn of the second page: `test_application_build_output.py` (sources left out of the game's configuration) and `test_cross_part_imports.py` (output directory to source). None is weakened.
- Looked at by an agent: the page at 360 px at the address the script opens, with two trial variants of the mage that do not stay; and the game before and after, at the same instants with the browser's clock held, in both sizes, with the campfire full, small and extinguished, the dust and the forest. The pixels are compared once and no screenshot is kept in a test (D-554).

## Foundation entries

- **D-600, decision, new:** what the drawings page is — one command builds and opens it on the developer's machine, a copy reaches the lab only at Mariusz's request or consent, it shows everything the data gives the scene to draw and a change that brings a new kind of drawing adds it, the scene's own code draws it, and nothing of it is in what `npm run build` writes (settlements 1, 2 and 4).
- **D-601, decision, new:** where variants wait and when they go — in `assets/sprite-variants/`, until the change that brings the chosen one removes the others, or until Mariusz says he wants none; the present drawing stays meanwhile (settlement 3).
- **D-273, decision, changed:** the deferral ends. It says that the builds of the game and of the drawings page are the two that take files of `assets/sprites/`, that both refuse a file named `.png` that is no PNG of pixels alone, under a permanent test, and that a further build that takes these files makes the same check. Its question and verification follow. The reading of what changes the boundary goes, since it only told when the deferral would end; the words "and only into what `npm run build` writes" go too. Its relations "narrows D-73" and "derives from D-76" are replaced by "derives from D-271".
- **D-73, decision, changed:** D-273 leaves the list of departures.
- **D-76, decision, changed:** only the end of the last sentence of its *Rationale* goes, "and the departure for the sprite files (D-273) refers to this reading of what ends it". The deferral for fonts and for the preview server, and its own reading of what ends it, stay.
- **sprite-file-content, invariant, changed:** method `test`; `npm run build` and `npm run drawings` stop, naming the file, at a file of `assets/sprites/` named `.png` that is no PNG image or carries anything but pixels; `npm run drawings` also stops, naming the file, at a picture under `assets/sprite-variants/` that is no PNG image or carries anything but pixels.
- **application-build-drawings, invariant, new, `test`:** nothing `npm run build` writes holds the drawings page, code of `src/browser/drawings/` or a file of `assets/sprite-variants/`. Derives from D-600 and D-601.
- **drawings-server-access, invariant, new, `test`:** the server of the drawings page listens on 127.0.0.1 alone and serves only files of `dist/drawings/`. Derives from D-600.
- **Part map, changed:** `browser-view` gets the page and `assets/sprite-variants/**`, `build-tools` the scripts, the configuration and the tests; the new directory of pictures and the new server join the trust boundaries.
- Unchanged: D-45, `preview-server-access`, D-271, D-539, D-550.

Texts that go with them: the rule of the page in `guidelines/styleguide-browser-view.md` beside "The kitchen-sink page", with the row that scrolls within itself as an exception for this page alone; the four places of `guidelines/testing.md` the task names, with ten departures instead of eleven, and rows for the new boundaries; the tables of files in the coding guidelines; `README.md`; the skill `loop2-scene-art` as position 13 of the task lists. The comment of `static-files.mjs` that sprites have one recipient changes with it, and so does the comment in `tests/view/scene-picture.test.mjs` that cites D-273 for what does not change the boundary.

## Left to the maker

- Names of functions, types and files where none is given; the split of `src/browser/drawings/` into files.
- The exact Polish words of the labels, the gap, the sentence and the switch, by the styleguide.
- Which shared control chooses the map, provided it serves a dozen maps.
- The look of the page from existing tokens, and how rows of one cell stand beside each other.
- How far outside the window a drawing counts as in sight.
- Whether the present exports of the forest stay or are read from the list.
- How the script opens the browser, as the scripts there now do.

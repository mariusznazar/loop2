# Plan — Scena na three.js — ekran wyprawy rysuje nowa scena, a stara znika z kodu

- Task: `.runs/task-cycles/scena-na-three-js/task.md`
- Spec: `.runs/task-cycles/scena-na-three-js/spec.md`
- Base: 32172129

## Foundation entries

| # | Entry | Kind | From | What depends on it |
|---|---|---|---|---|
| 1 | What draws the scene of a map run? | decision, new | projected entry of the task, without „and what it wears”; spec, *Foundation entries* | Slices 4, 15, 27 |
| 2 | What does the player see where the browser cannot draw the scene? | decision, new | projected entry of the task, for the one forest, with a failure of the scene's own code and its try at the next entry; spec | Slices 8, 16, 17, 20, 36 |
| 3 | What stands in the place of the scene until its pictures have loaded? | decision, new | Settlements to record, rows 5 and 7; spec | Slices 13, 16, 17, 20 |
| 4 | Where do the colours and strengths of the scene's light stand? | decision, new | Settlements to record, row 1; spec | Slices 8, 14, 30, 34 |
| 5 | How is the scene checked? | decision, new | Settlements to record, row 2; spec | Slices 27, 28, 36 |
| 6 | D-04 | decision, changed | projected entry of the task, whole, with the three places of its explanation the task's *Context* names | Slice 20 |
| 7 | D-271 | decision, changed: last paragraph alone, with the sky added to what may be drawn without a file | projected entry of the task; spec | Slices 2, 6, 8, 32, 33, 35 |
| 8 | D-314 | decision, changed: a forest in snow of the same pictures, no longer one still picture | the task's *Decisions in play*; spec | Slices 2, 7 |
| 9 | D-315 | decision, changed: with the wording for the flying icon the spec gives under *Settled by the orchestrator after the review of the spec*, and its *Verification*, *Rationale* and *Rejected* | projected entry of the task; spec | Slices 29, 30, 31, 32, 34, 35 |
| 10 | D-316 | decision, changed: drawn frame by frame; no further frames while nothing changes or it is out of sight | projected entry of the task, in part; Settlements to record, row 6; spec | Slices 15, 29, 34 |
| 11 | D-349 | decision, changed: landscape in perspective, without weather and without the camera of a fight | projected entry of the task, in part; spec | Slices 7, 27, 29 |
| 12 | D-415 | decision, changed: first paragraph without the weather, first sentence of the second; who gave the answers is checked again before writing | projected entry of the task, in part; spec | Slices 14, 30, 31, 33, 34, 35, 36 |
| 13 | D-532 | decision, changed: last paragraph, without the turns of a fight | projected entry of the task, in part; spec | Slices 9, 15, 16 |
| 14 | three.js 0.187.0 needs WebGL 2 | environment fact, new | spec, where an entry above rests on it | Slice 27 |
| 15 | The MIT licence of three.js asks for its text in every copy | environment fact, new | spec, where an entry above rests on it | Slice 4 |
| 16 | Part map, `build-tools`: the script of the still picture and its test | part map, changed | spec | written in Slice 8, with the file it names |

All but the last are written before Slice 1. From then on the check of the foundation reports the quotations of sentences that D-271, D-314 and D-315 lose: in `tests/view/scene-picture.test.mjs` until Slice 2, in `tests/view/scene.test.mjs` until Slice 18 and in `tests/view/scene-frost-contrast.test.mjs` until Slice 33.

## Slices

### Slice 1 — the shapes of a sprite get a file of their own

- **Goal:** A pure move, in one commit, with no change of behaviour. `src/browser/view/scene-sprite.ts` holds what several files of the scene share and `scene-picture.ts` holds today: the types `SceneSprite`, `ScenePlacedSprite`, `ScenePoint` and `SceneStanding` and the functions `spriteOf` and `placedOf`. `scene-picture.ts` does not re-export them; every file that takes one of them takes it from the new file. `scene.tsx`, which Slice 20 deletes, names the types of the effects, the moment and the creature through the shapes it draws from (`SceneMemory`, `SceneDrawing`), so that the moves of Slice 2 need not touch it. The table of files in the coding guidelines of browser modules gets the new file. The parallel project adds actions in `scene-picture.ts`, so this slice and the next two come first and change nothing else.
- **Change:** `src/browser/view/scene-sprite.ts` · `src/browser/view/scene-picture.ts` · `src/browser/view/scene.tsx` · `src/browser/view/scene-sheet.tsx` · `src/browser/view/scene-archetype.ts` · `src/browser/view/camp.tsx` · `src/browser/view/camp-picture.ts` · `src/browser/view/character-figure.tsx` · `src/browser/view/body-row-cells.tsx` · `guidelines/coding-browser-module.md`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `.runs/task-cycles/scena-na-three-js/spec.md:142-197` Units and files · `foundations/decisions.md:892-909` D-425
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change* · `npm test -- tests/view/scene-picture.test.mjs` · `npm test -- tests/view/scene.test.mjs` · `npm test -- tests/view/camp-picture.test.mjs` · `npm test -- tests/view/character-screen.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** none

### Slice 2 — actions, gathering and moments leave scene-picture.ts

- **Goal:** A pure move, in one commit, with no change of behaviour; no file re-exports what another defines and no two files use each other's definitions. Out of `src/browser/view/scene-picture.ts` go: into `scene-actions.ts` where an action leads the character (`goalOf`, `MageGoal`), which takes the prop of a resource from `scene-gathering.ts`, never the other way round; into `scene-gathering.ts` which prop belongs to which resource, the bending and its side, the effect of a gathering's end (`sceneEffect`, `SceneEffect`) and the set of actions that take pieces out of the backpack, which only that effect reads; into `scene-moments.ts` the moment and its plaques and specks (`momentOf`, `momentBegins`, `endEffectBegins` and their types). `scene-picture.ts` keeps joining them into `sceneDrawing`, with the standing, the badge, the fire, the tint and the frost. The tests are pointed at the new places; no expectation changes. After Foundation entries, rows 7 and 8, two quotations of `tests/view/scene-picture.test.mjs` no longer stand in the log: the case of the background quotes the size of the picture from D-349 alone, and the case of the specks quotes the new sentence of D-271 on what the view draws without a file.
- **Change:** `src/browser/view/scene-actions.ts` · `src/browser/view/scene-gathering.ts` · `src/browser/view/scene-moments.ts` · `src/browser/view/scene-picture.ts` · `src/browser/view/scene-memory.ts` · `src/browser/view/run-screen-state.ts` · `tests/view/scene-picture.test.mjs` · `tests/view/gear-words.test.mjs` · `guidelines/coding-browser-module.md`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `tests/view/scene-picture.test.mjs:1-109` imports and helpers · `tests/view/scene-picture.test.mjs:255-267` the case of the background · `tests/view/scene-picture.test.mjs:1430-1481` the cases of the specks and the places of the moments
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change* · `npm test -- tests/view/scene-picture.test.mjs` · `npm test -- tests/view/gear-words.test.mjs` · `npm test -- tests/view/run-screen-state.test.mjs` · `npm test -- tests/view/scene.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slice 1 · Foundation entries, rows 7 and 8

### Slice 3 — the fight leaves scene-picture.ts

- **Goal:** A pure move, in one commit, with no change of behaviour and no re-export. `src/browser/view/scene-fight.ts` takes from `scene-picture.ts` the creature that stands in the scene, its place beside the character, the cloud of the scuffle and the creature's effects of an attack and of a combat's end (`creatureOf`, `drawnCreature`, `creaturePlace`, `scuffleCloud`, `creatureEffect` and their types). Importers and tests are pointed at the new file. After it `scene-picture.ts` only joins the files of the scene into the description of a game state.
- **Change:** `src/browser/view/scene-fight.ts` · `src/browser/view/scene-picture.ts` · `src/browser/view/scene-memory.ts` · `src/browser/view/scene-archetype.ts` · `src/browser/view/scene.tsx` · `tests/view/scene-picture.test.mjs` · `guidelines/coding-browser-module.md`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `tests/view/scene-picture.test.mjs:1-54` imports
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change* · `npm test -- tests/view/scene-picture.test.mjs` · `npm test -- tests/view/scene-archetype.test.mjs` · `npm test -- tests/view/scene.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 2

### Slice 4 — three.js enters with its licence for the players

- **Goal:** `three` in the exact version 0.187.0 stands among the runtime dependencies, as React does, and `@types/three` in the exact newest version of the 0.187 line among the development ones; no other package enters but what these two need. `scripts/static-files.mjs` copies the text of the MIT licence from the installed package into the served output as a text file of its own, `three-LICENSE.txt`, beside the fonts' `OFL.txt` in `fonts/` or at the root of the output, whichever the server gives as plain text; no screen names it. The build fails where the installed package has no licence text. The failing test comes first: a case of `tests/invariants/test_application_build_output.py` that builds and compares the served file with the package's licence. The versions are read from the registry by npm, never typed from memory, and the audit of the introduced packages is run and its result reported. Nothing of the game imports the library yet.
- **Change:** `package.json` · `package-lock.json` · `scripts/static-files.mjs` · `tests/invariants/test_application_build_output.py`
- **Read:** `guidelines/coding.md` · `guidelines/coding-node-script.md` · `guidelines/testing.md` · `package-lock.json:1-60` the root package · `.runs/task-cycles/scena-na-three-js/task.md:27-27` To do, item 1 · `.runs/task-cycles/scena-na-three-js/task.md:68-68` To do, item 18 · `.runs/task-cycles/scena-na-three-js/task.md:138-142` Context, the library and its licence · `foundations/invariants.md:35-43` browser-view-framework · `foundations/invariants.md:65-73` application-build-output · `foundations/invariants.md:467-475` introduced-npm-vulnerabilities · `foundations/invariants.md:567-575` dependency-audit-refusal · `foundations/decisions.md:4632-4659` D-270 · `scripts/audit_dependencies.py` · Foundation entries, rows 1 and 15
- **Model:** cheaper
- **Risk:** trust boundary — `/package-lock.json`, new packages from the npm registry
- **Checks:** `npm test -- tests/invariants/test_application_build_output.py` · `npm test -- tests/invariants/test_browser_view_framework.py` · `npm test -- tests/quality/test_audit_dependencies.py` · `python -B scripts/audit_dependencies.py`, with the arguments its own header gives, over the packages this slice introduces · `npm run typecheck`
- **Depends on:** Foundation entries, rows 1 and 15

### Slice 5 — the still picture comes inside the game's code

- **Goal:** Nobody has tried this, so it stands early. `src/browser/main.ts` imports `assets/sprites/forest-scene.png`; a declaration file beside it gives such an import the type of a text; `scripts/build.mjs` tells esbuild to write a PNG as a data address, so the bytes stand in `dist/public/main.js`. The compiled `dist/browser/main.js` lies as deep as its source, so the relative path holds in both. `startApp` takes the address as an argument with an empty default and keeps it with what the functions of the page share, where the scene's host takes it in Slice 19; the arguments tests give today stay as they are. Only `main.ts` imports the picture. The build still copies the file with the other pictures. The failing test comes first: a case of `tests/invariants/test_application_build_output.py` that decodes the data address in the built `main.js` and finds the bytes of the file. The report gives the growth of `main.js` in bytes. If the import cannot be typed or bundled this way, return with what stopped it; do not write a copy of the picture into a source file.
- **Change:** `src/browser/main.ts` · `src/browser/png.d.ts` · `scripts/build.mjs` · `src/browser/view/app.ts` · `tests/invariants/test_application_build_output.py`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding-node-script.md` · `tsconfig.browser.json` · `.runs/task-cycles/scena-na-three-js/spec.md:285-303` The place is never empty, and what was rejected · `foundations/invariants.md:65-73` application-build-output · `foundations/invariants.md:1217-1225` sprite-file-content
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/invariants/test_application_build_output.py` · `npm run typecheck` · `npm test -- tests/view/page-session-and-forms.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 4

### Slice 6 — the pictures of the forest enter the game

- **Goal:** The six trees and the tile of snow come unchanged, byte for byte where they hold pixels alone, from the predecessor game's `(the predecessor game's repository)/public/sprites/`, read only: `pine_low.png`, `pine_low2.png`, `pine_tall.png`, `pine_tall2.png`, `tree_snow.png`, `sap_snow.png` and `ground.png`. They get the names `forest-pine-low.png`, `forest-pine-low2.png`, `forest-pine-tall.png`, `forest-pine-tall2.png`, `forest-tree-snow.png`, `forest-sapling-snow.png` and `forest-ground.png` in `assets/sprites/`, written by one copying command, whose text the report gives; they are the one path pattern of *Change*, and `forest-scene.png`, which it also matches, stays as it is. A file that holds more than pixels is written anew with its pixels alone and the report names it. The trial's `trial-tree*.png` are not taken. The description of the pictures in `README.md` names the new files under Pixel Crawler, and the table of packs in `tests/view/icons.test.mjs`, the first to fail, gets them.
- **Change:** `assets/sprites/forest-*.png` · `README.md` · `tests/view/icons.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `.runs/task-cycles/scena-na-three-js/task.md:135-138` Context, the files of the forest · `.runs/task-cycles/scena-na-three-js/task.md:37-42` To do, item 4 · `foundations/invariants.md:1217-1225` sprite-file-content · `foundations/invariants.md:1317-1325` sprite-credits · `foundations/invariants.md:1227-1235` loop2-container-sprites · `.claude/skills/loop2-scene-art/SKILL.md` · Foundation entries, row 7
- **Model:** cheaper
- **Risk:** trust boundary — `assets/sprites/**`
- **Checks:** `npm test -- tests/view/icons.test.mjs` · `npm test -- tests/view/scene-picture.test.mjs`
- **Depends on:** Foundation entries, row 7

### Slice 7 — the forest as data, and the one place of far scale

- **Goal:** `src/browser/sim/data/scene-landscape.ts` holds the forest as data and names no colour: the files of the trees and of the snow (the `forest-*.png` files Slice 6 brought), and for each tree its file, its foot point in scene pixels and whether it is mirrored, with no size and no scale. `src/browser/view/scene-depth.ts` is the one place of far scale: a setting with the values *perspective* and *equal*, the horizon on line 80, the distance of a line of the ground, the size of a tree on its line, and the point of the snow pattern at a place of the frame. The numbers are the spec's. The designer's list of 22 trees in the probe is the starting point; the maker sets them a little irregularly, since the advisor found them too even and too symmetrical with a big pine at each edge, keeps every one of the six pictures, a wall with no wide gap, the tallest pines at the sides and sky above every crown. In the designer's layout the least visible tree shows 12 %, close to the limit of a tenth: leave more room. `SCENE_MOMENTS` in `src/browser/sim/data/scene.ts` is fitted to conditions 5 and 6; number, shades and delays of the specks stay. The new `tests/view/scene-landscape.test.mjs`, written first, holds conditions 1 to 7 of the spec at both values, condition 7 (a plaque of a discovery and the badge do not overlap, for one plaque and for the most a discovery shows, at every place the character stands), which nobody has checked, among them; where today's places already overlap, return with the numbers. The case of `tests/view/scene-picture.test.mjs` that ties the files of the data to `assets/sprites/`, which `loop2-container-sprites` rests on, reads the files of the landscape too, and its cases of the specks and plaques take the new places. The old scene, still drawn, shows those places over the old picture until Slice 8; that is expected. A picture of the layout at both values, made with a probe in the maker's own directory, goes beside the report.
- **Change:** `src/browser/sim/data/scene-landscape.ts` · `src/browser/sim/data/scene.ts` · `src/browser/view/scene-depth.ts` · `tests/view/scene-landscape.test.mjs` · `tests/view/scene-picture.test.mjs` · `guidelines/coding-content-data.md` · `guidelines/coding-browser-module.md`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `.runs/task-cycles/scena-na-three-js/spec.md:199-247` The forest in perspective · `.runs/task-cycles/scena-na-three-js/spec.md:373-377` Settled by the orchestrator after the review of the spec · `.runs/task-cycles/scena-na-three-js/reports/designer-forest-wall-probe.mjs` · `foundations/decisions.md:300-324` D-18 · `tests/view/scene-picture.test.mjs:1-54` imports · `tests/view/scene-picture.test.mjs:568-613` the case of the files the data name · `tests/view/scene-picture.test.mjs:1236-1481` the cases of plaques and specks · `foundations/invariants.md:214-224` simulation-isolation · Foundation entries, rows 8 and 11
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-landscape.test.mjs` · `npm test -- tests/view/scene-picture.test.mjs` · `npm test -- tests/invariants/test_simulation_isolation.py` · `npm test -- tests/invariants/test_simulation_type_check.py` · `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change*
- **Depends on:** Slices 2, 3 and 6 · Foundation entries, rows 8 and 11

### Slice 8 — the script of the still picture and the colour of the sky

- **Goal:** `scripts/forest-scene.mjs` draws `assets/sprites/forest-scene.png`, 336 × 152 px, from the built game: the data of the forest (`scene-landscape.ts`) and the far scale (`scene-depth.ts`) that Slice 7 brought, and the colour of the sky from the token file. It takes the nearest pixel of each source picture, writes pixels alone, and adds no light, shadow, fog, tint, prop or fire. The token `--scene-sky` enters `src/browser/tokens.css`, with its source as the maker's choice under this task; its first value is near the designer's picture, and Slices 30 and 33 may change it. Whoever changes the forest, the far scale or that token runs the script `npm run build` and then `node scripts/forest-scene.mjs` and commits its output, which is never edited by hand; this slice does so too. The failing test comes first: `tests/forest-scene.test.mjs` runs the script into a temporary directory and compares pixels with the committed file, as `tests/craftsman-sprites.test.mjs` does. The part `build-tools` of the part map gets the test and the words that it draws the still picture; the script falls under its pattern. The coding guidelines of Node scripts and the lists of integration tests in the testing guidelines get the new files. The old scene shows the new still picture from now on, and the slice looks at it once in the running game, at both sizes.
- **Change:** `scripts/forest-scene.mjs` · `assets/sprites/forest-scene.png` · `src/browser/tokens.css` · `tests/forest-scene.test.mjs` · `foundations/part_map.md` · `guidelines/coding-node-script.md` · `guidelines/testing.md`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `.claude/skills/loop2-scene-art/SKILL.md` · `scripts/craftsman-sprites.mjs` · `tests/craftsman-sprites.test.mjs` · `.the-way/elements/part-map/skill/SKILL.md` · `.runs/task-cycles/scena-na-three-js/spec.md:234-247` The still picture, and what was rejected · `.runs/task-cycles/scena-na-three-js/task.md:55-55` To do, item 12 · `src/browser/tokens.css:1-12` head of the file · `src/browser/tokens.css:206-222` the tokens of the scene · `foundations/part_map.md:72-111` build-tools · `foundations/invariants.md:1217-1225` sprite-file-content · `foundations/invariants.md:507-515` design-token-sources · `foundations/invariants.md:1517-1525` node-script-rules · `foundations/invariants.md:1257-1265` cross-part-imports · Foundation entries, rows 2, 4 and 7
- **Model:** cheaper
- **Risk:** trust boundary — `assets/sprites/**`
- **Checks:** `npm test -- tests/forest-scene.test.mjs` · `npm test -- tests/invariants/test_design_token_sources.py` · `npm test -- tests/invariants/test_node_script_rules.py` · `npm test -- tests/invariants/test_cross_part_imports.py` · `npm test -- tests/view/icons.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slice 7 · Foundation entries, rows 2, 4 and 7

### Slice 9 — the scene's memory keeps when things started

- **Goal:** `src/browser/view/scene-memory.ts` keeps, beside what it keeps today, the start of each walk, short effect, return of the tint and moment, in milliseconds, and its advance takes two times that whoever advances it gives: *scene time*, which passes only while the scene goes on, and *moment time*. Starting a walk becomes a part of the advance: the place reached at that instant comes in as an argument, as `placeOf` takes it today, so the memory computes no length of a movement and reads no page and no clock. A turn starts from the place reached; an action that leads nowhere, a death and a completion stop the character there. Every rule of today on what plays, what is dropped and what takes the place of what stays. A second function of the memory ends all that runs at once — walk at its place, effects gone, tint at its goal, moment on its last image — for a scene hidden or a change to reduced motion. The old scene in `scene.tsx`, which Slice 20 deletes, gives constant times and goes on working. The failing cases come first, in the new `tests/view/scene-memory.test.mjs`; the cases of `tests/view/scene-archetype.test.mjs` are pointed at the new arguments and keep their expectations.
- **Change:** `src/browser/view/scene-memory.ts` · `src/browser/view/scene.tsx` · `tests/view/scene-memory.test.mjs` · `tests/view/scene-archetype.test.mjs` · `guidelines/coding-browser-module.md`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `.runs/task-cycles/scena-na-three-js/spec.md:111-140` Life of the canvas and flow of time · `foundations/decisions.md:13728-13764` D-319 · `foundations/decisions.md:13955-13966` D-367 · Foundation entries, row 13
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-memory.test.mjs` · `npm test -- tests/view/scene-archetype.test.mjs` · `npm test -- tests/view/scene.test.mjs` · `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change* · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 3 · Foundation entries, row 13

### Slice 10 — the timeline: the character, what always stands, and the badge's place

- **Goal:** `src/browser/view/scene-timeline.ts` is born: from the description of a game state, the scene's memory with its start times (Slice 9), scene time, moment time and reduced motion it gives everything visible at that instant, as plain data the drawing side needs no knowledge of the game for: an ordered list of things, each with its picture, frame, place, side it faces and whether it is grey, then strengths and page elements, which Slices 11 and 12 fill, whether anything moves, and when the moment ends. It touches no page and no three.js and draws no random number. This slice gives it the props, the fire with its frames and grey, the character standing, walking and bending, the place of the badge, and the place a walk has reached. The lengths of the movements are named constants here: a walk of 640 ms, a frame of 160 ms at every pace. Movements go by time, never by the number of calls. Under reduced motion everything stands at its place on its first frame. The place of a moving thing is given exactly; rounding to pixels is the drawing side's. The tests come first, in `tests/view/scene-timeline.test.mjs`, one time after another in milliseconds; the old cases with the fate "Slice 10" move here in words of the description.
- **Change:** `src/browser/view/scene-timeline.ts` · `tests/view/scene-timeline.test.mjs` · `guidelines/coding-browser-module.md`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `.runs/task-cycles/scena-na-three-js/spec.md:53-83` What the canvas draws, and what stays a page element · `.runs/task-cycles/scena-na-three-js/spec.md:85-109` How tests check the scene · `src/browser/view/scene-memory.ts` · `src/browser/view/scene-picture.ts:112-160` SceneDrawing · `foundations/decisions.md:13677-13726` D-318 · `foundations/decisions.md:13728-13764` D-319 · `foundations/decisions.md:13910-13923` D-364 · `foundations/decisions.md:7405-7444` D-373 · `src/browser/run-screen.css:2010-2084` the lengths and beats of today's motion · `tests/view/scene.test.mjs:545-700` today's cases of the walk · `tests/view/scene.test.mjs:1370-1440` today's case of the bending · `.runs/task-cycles/scena-na-three-js/plan.md:456-534` Fates of the cases of scene.test.mjs
- **Model:** strongest — it settles the one description every later slice of tests and of drawing rests on
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-timeline.test.mjs` · `npm test -- tests/view/scene-memory.test.mjs` · `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change* · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 9

### Slice 11 — the timeline: gathering effects, the creature and the met archetype

- **Goal:** `src/browser/view/scene-timeline.ts`, whose list of things and constants Slice 10 made, gets: the flying icon with its arc and the dust, 300 ms each; the creature standing, scuffling with its cloud, running in, falling and running off; the figure of a met archetype standing and running off. The order of the list is the spec's group 2: props, fire, dust of a miss, creature, met archetype, glow of Otulina, the character, cloud of the scuffle; the flying icon is a page element with a place and an opacity. An effect goes by scene time, so a stop holds it and „Wznów” continues it, an effect whose time passed while nothing was drawn is gone, and under reduced motion it stands still at its place for its 300 ms. The numbers of the movements are those of today's stylesheet. The tests come first, in `tests/view/scene-timeline-effects.test.mjs`; the old cases with the fate "Slice 11" move here. If the file nears 800 counted lines, the effects go to a file of their own beside it. Slice 10's test helpers that make a sent game and a running action (`sent`, `withRun`, `doing`, `sceneOf`) move to the shared `tests/view/scene-timeline-fixture.mjs`, which both timeline tests take.
- **Change:** `src/browser/view/scene-timeline.ts` · `tests/view/scene-timeline-effects.test.mjs` · `guidelines/coding-browser-module.md` · `tests/view/scene-timeline-fixture.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `src/browser/view/scene-archetype.ts` · `foundations/decisions.md:13440-13581` D-316 · `foundations/decisions.md:13583-13675` D-317 · `foundations/decisions.md:13925-13940` D-365 · `foundations/decisions.md:13942-13953` D-366 · `src/browser/run-screen.css:2090-2150` today's effects · `src/browser/run-screen.css:2262-2330` today's keyframes of the flight and the runs · `tests/view/scene.test.mjs:2571-2650` today's cases of the run in · `tests/view/scene.test.mjs:2738-2822` today's cases of the fall and the run off · `.runs/task-cycles/scena-na-three-js/plan.md:456-534` Fates of the cases of scene.test.mjs · `.runs/task-cycles/scena-na-three-js/plan.md:536-547` Fates of the cases of Otulina and of the figure
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-timeline-effects.test.mjs` · `npm test -- tests/view/scene-timeline.test.mjs` · `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change* · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 10

### Slice 12 — the timeline: moments, tint, frost, cold layer and the glow of Otulina

- **Goal:** `src/browser/view/scene-timeline.ts` gets the rest of the description: a discovery's plaques coming out one after another, the character's fall toward the middle of the frame and its grey, the cold layer after a death of cold, the specks of a completion, the strength of the tint with its even return over 2 s, the thickness of the frost and the glow of Otulina while it lasts. The lengths are those of today's stylesheet: 600 ms a plaque and 150 ms between two, 160 ms a frame of the fall with the cold layer coming in over the same time, 1800 ms a speck after its delay. A moment goes by moment time; it gives when its effect ends; before that nothing but the effect moves, and after it, on a scene drawn again and under reduced motion the last image stands: plaques at their places, the character lying grey, no speck. "Whether anything moves" is true while the scene goes on, while a moment's effect plays and while a short effect stands under reduced motion, and false otherwise. The tests come first, in `tests/view/scene-timeline-moments.test.mjs`; the old cases with the fate "Slice 12" move here. Slice 11 leaves `moves` false while a short effect stands under reduced motion (flight, dust, creature fall and run off, the met figure's run off): a host that draws only while something moves would never drop it; this slice covers each of them with a test.
- **Change:** `src/browser/view/scene-timeline.ts` · `tests/view/scene-timeline-moments.test.mjs` · `guidelines/coding-browser-module.md` · `tests/view/scene-timeline-fixture.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `foundations/decisions.md:13583-13675` D-317 · `foundations/decisions.md:13829-13908` D-322 · `foundations/decisions.md:13968-14005` D-372 · `src/browser/run-screen.css:2020-2040` today's return of the tint · `src/browser/run-screen.css:2150-2200` today's moments · `src/browser/run-screen.css:2217-2300` today's keyframes of the moments · `tests/view/scene-otulina.test.mjs:100-211` today's cases of Otulina · `tests/view/scene.test.mjs:1584-1700` today's cases of the tint · `tests/view/scene.test.mjs:1874-2090` today's cases of when a moment plays · `.runs/task-cycles/scena-na-three-js/plan.md:456-534` Fates of the cases of scene.test.mjs · `.runs/task-cycles/scena-na-three-js/plan.md:536-547` Fates of the cases of Otulina and of the figure
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-timeline-moments.test.mjs` · `npm test -- tests/view/scene-timeline-effects.test.mjs` · `npm test -- tests/view/scene-timeline.test.mjs` · `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change* · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 11

### Slice 13 — the set of pictures, loaded whole with one retry

- **Goal:** `src/browser/view/scene-pictures.ts` loads the scene's one set of pictures — the figures of both archetypes, all creatures, props, both flames, dust, trees and snow, from the data of the scene and of the landscape, the still picture not among them — and tells whoever made it when the set is loaded or has failed. When every request of the first try has ended and some failed, it waits 3 seconds and asks once more for the missing ones only; a second failure ends the try. A new try, which the host asks for at the next entry of the screen, does the same and keeps what has loaded; a call while a try runs starts no second one. The loader of one picture and the timers are arguments of its factory, so the tests, written first in `tests/view/scene-pictures.test.mjs`, draw and fetch nothing.
- **Change:** `src/browser/view/scene-pictures.ts` · `tests/view/scene-pictures.test.mjs` · `guidelines/coding-browser-module.md`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `src/browser/sim/data/scene.ts` · `.runs/task-cycles/scena-na-three-js/spec.md:249-303` When the scene is not drawn · `.runs/task-cycles/scena-na-three-js/task.md:56-59` To do, item 13 · Foundation entries, row 3
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-pictures.test.mjs` · `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change* · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 7 · Foundation entries, row 3

### Slice 14 — the light's colours and strengths stand in the token file and the scene reads them

- **Goal:** `src/browser/tokens.css` gets the `--scene-*` tokens of the light: daylight from above and from the side with their strengths, the light of the fire with its strength and the share of the small flame, strength of the fog (its colour is `--scene-sky`, which Slice 8 brought), of the shadows, of the glow of bright places and of the blur. Each names its source as the maker's choice under this task; the first values follow the trial's look, and Slices 30 to 33 judge them on screenshots. `src/browser/view/scene-look.ts` reads these tokens and those of the tint, the cold layer, the frost, the specks and the glow of Otulina from the styles of the page and gives them as numbers; no colour stands in it. A token that is missing or cannot be read throws an error of its own kind that names the token; there is no silent default. `--scene-chill` and `--scene-chill-opacity` do not change. The test, written first in `tests/view/scene-look.test.mjs`, reads the real token file, and takes a token away.
- **Change:** `src/browser/tokens.css` · `src/browser/view/scene-look.ts` · `tests/view/scene-look.test.mjs` · `guidelines/coding-browser-module.md`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `src/browser/tokens.css:206-222` the tokens of the scene · `src/browser/tokens.css:302-307` the glow of Otulina · `src/browser/tokens.css:325-325` the last token of the scene · `.runs/task-cycles/scena-na-three-js/spec.md:305-341` Light and colour · `.runs/task-cycles/scena-na-three-js/task.md:47-47` To do, item 9 · `foundations/decisions.md:5350-5363` D-43 · `foundations/invariants.md:477-485` browser-view-token-values · `foundations/invariants.md:497-505` design-token-contrast · `foundations/invariants.md:507-515` design-token-sources · Foundation entries, rows 4 and 12
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-look.test.mjs` · `npm test -- tests/invariants/test_design_token_sources.py` · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm test -- tests/invariants/test_design_token_contrast.py` · `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change*
- **Depends on:** Slice 8 · Foundation entries, rows 4 and 12

### Slice 15 — the scene's host: time, frames and sight

- **Goal:** `src/browser/view/stage.ts` gives the interface of the drawing side: open on a canvas with its context, the pictures and the look; draw one instant of the timeline at a size and density; report loss, regain and failure; release. Until Slice 27 its opener answers that it cannot draw. `src/browser/view/scene-host.ts` is the one object that owns the canvas, the pictures, the memory of the scene and the loop of frames. The screen tells it that the run screen was entered or left, that the end-of-run window covers it, and gives it each game state with its events; it gives a snapshot components subscribe to, the canvas to place, and what the page elements need in the same frame. It keeps scene time and moment time from `performance.now` and stored starts. It asks for frames only while the scene is in sight and the timeline says something moves, and draws one frame at every change of what is to be seen: a new reading, pictures loaded, size, layout or density changed, reduced motion changed, back in sight. When the canvas comes into the page or changes size it draws at once, in the same task. Leaving the screen and covering it end what runs; a background tab and a scene scrolled away stop only the drawing. A new game view or a map run started begins the memory anew. The opener, the clock, the timers, the frames, the sight, the media setting and the pictures are arguments of its factory. The tests, written first in `tests/view/scene-host.test.mjs`, run it with a recording stand-in. This slice brings the condition *drawn* and *waiting*; how each failure behaves, the lines in the console and the word to the end-of-run window come in Slice 16, so the code leaves a clear place for them. Before writing, read whole the files earlier slices made: `scene-timeline.ts`, `scene-pictures.ts` and `scene-look.ts` in the same directory. The sentence that the scene draws no further frames stands in D-555, not in D-316. The host calls `walkSettled` of `scene-timeline.ts` with the same instant before each `advanceMemory`; without it a finished walk counts as running and the character does not turn to an attacking creature.
- **Change:** `src/browser/view/stage.ts` · `src/browser/view/scene-host.ts` · `tests/view/scene-host.test.mjs` · `guidelines/coding-browser-module.md`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `.runs/task-cycles/scena-na-three-js/spec.md:53-83` What the canvas draws, and what stays a page element · `.runs/task-cycles/scena-na-three-js/spec.md:111-140` Life of the canvas and flow of time · `.runs/task-cycles/scena-na-three-js/task.md:61-63` To do, item 15 · `src/browser/view/scene-memory.ts` · `foundations/decisions.md:4955-4970` D-407 · Foundation entries, rows 1, 10 and 13
- **Model:** strongest — it designs the life of the canvas and both times, which every failure and every drawing file rests on
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-host.test.mjs` · `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change* · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slices 12, 13 and 14 · Foundation entries, rows 1, 10 and 13

### Slice 16 — the scene's host: failures, their lines, and the word to the end-of-run window

- **Goal:** `src/browser/view/scene-host.ts`, made by Slice 15 with the conditions *drawn* and *waiting*, gets *not drawn*, which wins over *waiting*. The host asks the canvas for a WebGL 2 context itself at the first entry, before the pictures are loaded, and tries again at each entry; a software renderer counts as able to draw. A lost context is *not drawn* at once; a regained one draws the current moment; one still lost at the next entry gives way to a new canvas, the old one released first. Every call into the scene's code — the description, opening, drawing, resizing — is guarded: an error, or a failure the stage reports, stops the loop, releases the stage and is tried again only at the next entry. Pictures that failed twice are *not drawn* until the next entry. With two causes the scene returns only when both are gone. Each change into *not drawn* writes one line, `scene-not-drawn kind=… code=… place=…`, with the codes `webgl-unavailable`, `context-lost`, `pictures-missing` and `scene-error`, no message, no stack and nothing of the player; a second cause during the same condition writes nothing. The host tells the screen once that the effect of a moment has ended: by a timer at its end, at once where a death or a completion begins while the scene is not drawn or under reduced motion, and at once where the scene is hidden, stops being drawn or gets reduced motion during it; such a moment counts as played and never plays again. The tests come first, in `tests/view/scene-host-failures.test.mjs`. If the host nears 800 counted lines or a function 200, the condition with its causes goes to a file of its own beside it. Read whole `scene-host.ts`, `stage.ts` and `tests/view/scene-host.test.mjs` as Slice 15 left them. Slice 15 left for this slice: an error thrown by `openStage` or `stage.draw` is not caught, nothing calls `Stage.release`, and `later` has no cancel.
- **Change:** `src/browser/view/scene-host.ts` · `tests/view/scene-host-failures.test.mjs` · `guidelines/coding-browser-module.md`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `.runs/task-cycles/scena-na-three-js/spec.md:249-303` When the scene is not drawn · `.runs/task-cycles/scena-na-three-js/task.md:49-54` To do, item 11 · `.runs/task-cycles/scena-na-three-js/task.md:60-60` To do, item 14 · `.runs/task-cycles/scena-na-three-js/task.md:139-141` Context, WebGL 2 and the loss of drawing · `foundations/decisions.md:2060-2129` D-252 · `src/browser/view/last-resort.ts` · Foundation entries, rows 2, 3 and 13
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-host-failures.test.mjs` · `npm test -- tests/view/scene-host.test.mjs` · `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change* · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 15 · Foundation entries, rows 2, 3 and 13

### Slice 17 — the component of the scene: still picture, sentence, canvas and page elements

- **Goal:** `src/browser/view/scene-view.tsx` is the component that takes the place of `scene.tsx` in Slice 20; until then nothing uses it, so the walk of what it shows is Slice 20's: the requirements left to that walk are To do, item 11, that nothing lies on the still picture and the sentence stands under it, and To do, item 13, that the place is never empty. It subscribes to the snapshot of the host (Slices 15 and 16), passes each reading to the host in a layout effect, never while rendering, puts the canvas into an empty place and draws the page elements over it: the flying icon on its plaque, the plaques of a discovery, then the badge kept inside the frame, with place and opacity written in the same frame as the canvas, as percentages, and no CSS animation; the badge's bar keeps its smooth filling. The root keeps the class `scene`, `aria-hidden` and `data-standing` in every condition, since the bar „Teraz” reads it. In *waiting* and *not drawn* the still picture stands alone, decoded in the step that puts it on the page; in *not drawn* the sentence „Nie da się teraz pokazać animacji, ale gra działa dalej.” stands under it, on the card's `panel`, in `text-secondary`, outside the hidden part. The pause is one filter on the element that holds canvas and page elements, never over the still picture. The rules the component adds stand in `src/browser/run-screen.css`; rules of the badge and the plaques are reused, and the old scene's rules stay until Slice 24. The tests come first: `tests/view/scene-view.test.mjs` takes the old cases with the fate "Slice 17", and `tests/view/scene-badge-words.test.mjs` draws the new component and keeps its expectations. Where the styleguide's section "The screen of a map run" still gives the scene to CSS or its judging to the human, the spec holds; Slice 34 rewrites that section. From slice 16: the component draws none of `elements()` unless the condition is `drawn` (the host still gives those of the last frame).
- **Change:** `src/browser/view/scene-view.tsx` · `src/browser/run-screen.css` · `tests/view/scene-view.test.mjs` · `tests/view/scene-badge-words.test.mjs` · `guidelines/coding-browser-module.md`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `.runs/task-cycles/scena-na-three-js/spec.md:53-83` What the canvas draws, and what stays a page element · `.runs/task-cycles/scena-na-three-js/spec.md:249-260` When the scene is not drawn, the three conditions · `src/browser/view/scene.tsx:132-283` today's badge and plaques · `foundations/decisions.md:13766-13806` D-320 · `foundations/decisions.md:13808-13827` D-321 · `foundations/decisions.md:12642-12709` D-349 · `src/browser/run-screen.css:1205-1290` the place and the frame of the scene · `src/browser/run-screen.css:1390-1412` the greys · `src/browser/run-screen.css:1440-1535` the badge and the plaque of the flight · `src/browser/run-screen.css:1922-1980` the plaques of a discovery · `.runs/task-cycles/scena-na-three-js/plan.md:456-534` Fates of the cases of scene.test.mjs · `.runs/task-cycles/scena-na-three-js/plan.md:549-557` Fates of the cases of the badge · Foundation entries, rows 2 and 3
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-view.test.mjs` · `npm test -- tests/view/scene-badge-words.test.mjs` · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change* · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 16 · Foundation entries, rows 2 and 3

### Slice 18 — the tests of the old scene leave once each kept case has its new home

- **Goal:** `tests/view/scene.test.mjs`, `tests/view/scene-otulina.test.mjs` and `tests/view/scene-archetype-figure.test.mjs` are deleted. Before that every case of theirs in the plan's table of fates is checked by a search in the files of the new levels, `tests/view/scene-timeline.test.mjs`, `scene-timeline-effects.test.mjs`, `scene-timeline-moments.test.mjs`, `scene-host.test.mjs`, `scene-host-failures.test.mjs` and `scene-view.test.mjs`: a case that names Slice 10, 11, 12, 15, 16 or 17 stands there with the same requirement and with its line `decision:` where its sentence still stands. The two that name Slice 22 come there after this slice, and the ones marked removed go, with the reason of the table in the text of the commit. The report names for each old case the new one. Where a case has no new home, delete nothing and return with its name and the slice that owed it. No code of the product changes, and the old scene, drawn until Slice 20, has no test of its own from here.
- **Change:** `tests/view/scene.test.mjs` · `tests/view/scene-otulina.test.mjs` · `tests/view/scene-archetype-figure.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `.runs/task-cycles/scena-na-three-js/spec.md:85-109` How tests check the scene · `.runs/task-cycles/scena-na-three-js/task.md:64-67` To do, items 16 to 17 · `tests/view/scene.test.mjs:1-122` head and helpers · `.runs/task-cycles/scena-na-three-js/plan.md:456-534` Fates of the cases of scene.test.mjs · `.runs/task-cycles/scena-na-three-js/plan.md:536-547` Fates of the cases of Otulina and of the figure
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-timeline.test.mjs` · `npm test -- tests/view/scene-timeline-effects.test.mjs` · `npm test -- tests/view/scene-timeline-moments.test.mjs` · `npm test -- tests/view/scene-host.test.mjs` · `npm test -- tests/view/scene-host-failures.test.mjs` · `npm test -- tests/view/scene-view.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slice 17

### Slice 19 — one host for the page, handed down to the run screen

- **Goal:** The page's start makes one scene host, outside every game view, with the still picture's address that `main.ts` gives (Slice 5), and hands it down through the game view and the entry of Przejście to the run screen; game views built one after another share it, and a new one begins the scene's memory anew. The entry tells the host that the screen was entered and left, at the same places it tells the state of the screen; the run screen tells it whether the end-of-run window covers it; the host's word that an effect has ended goes to the same `effectEnded` as today. The old scene is still drawn and nothing gives the host readings before Slice 20, so the player sees no change. A game view, an entry and a screen that a test makes with no host take one that shows nothing and answers at once that the effect has ended. Tests of the page fail on any line of `console.error` they do not name, so where the real host writes its line in jsdom, the case names it or the page gets a host of the test's own. Of `scene-host.ts` read the types and what the factory takes and gives, not its body. The failing test comes first, in the new `tests/view/scene-host-page.test.mjs`: entering, leaving and covering reach the host, and two game views share one. No function may pass 200 counted lines: `createGameView` and `startApp` are long. Where a page test elsewhere breaks, the report names it. The page also gives the host the real loader of one picture (an image element, loaded and decoded) and the real `later` timer that `createScenePictures` of `scene-pictures.ts` takes as arguments; no earlier slice writes them. The page also gives the host `createCanvas`. The literal in `createElement("canvas")` is read by `tests/invariants/test_browser_view_token_values.py` as the CSS system colour `Canvas`: the test learns to leave out the element name given to `createElement`, and only that, with a control case showing `Canvas` as a colour is still caught; splitting the string to get past the guard is not allowed. From slice 16: the host tells the end of an effect synchronously, also inside `read()`, and `run-screen-state.ts` ignores it until it has taken the result; so the screen state takes each result before the host reads it, or the end-of-run window never opens on a death or completion while the scene is not drawn or under reduced motion. Test this case. The component draws no element unless the condition is `drawn`. From slice 17: `SceneView` takes `{ host, state, events?, stillPicture }`; the host does not hold the still picture's address, so it is handed down beside the host to the run screen.
- **Change:** `src/browser/view/app.ts` · `src/browser/view/game-view.ts` · `src/browser/view/run-entry.ts` · `src/browser/view/run-screen.tsx` · `tests/view/scene-host-page.test.mjs` · `guidelines/coding-browser-module.md` · `tests/invariants/test_browser_view_token_values.py`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `.runs/task-cycles/scena-na-three-js/spec.md:111-119` Life of the canvas and flow of time, the host and the canvas
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-host-page.test.mjs` · `npm test -- tests/view/run-screen.test.mjs` · `npm test -- tests/view/end-window-game.test.mjs` · `npm test -- tests/view/page-screens-by-address.test.mjs` · `npm test -- tests/view/page-saved-game.test.mjs` · `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change* · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slices 5 and 16

### Slice 20 — the run screen shows the new scene and the old one is deleted

- **Goal:** The world area places the component `scene-view.tsx` (Slice 17) with the host the run screen holds (Slice 19); `scene.tsx`, `scene-otulina.tsx` and `scene-archetype-figure.tsx` are deleted, and `scene-sheet.tsx` keeps only what Siedziba and Postać use. The drawing side cannot draw before Slice 27, so the running game shows the still picture and the sentence on every map; the map run goes on and the end-of-run window opens at once. The walk of this slice covers that, and takes over from Slice 17 the requirements To do, item 11, that nothing lies on the still picture and the sentence stands under it, and To do, item 13, that the place is never empty, at both sizes, with one line in the console. It leaves these test files failing: `tests/view/end-window-game.test.mjs`, which Slice 21 makes pass, `tests/view/run-screen.test.mjs`, which Slice 22 makes pass, and `tests/view/world-area.test.mjs`, `tests/view/world-look.test.mjs` and `tests/view/now-frame.test.mjs`, which Slice 23 makes pass; no expectation of theirs is weakened here. Where the styleguide's section "The screen of a map run" still gives the scene to CSS or its judging to the human, the spec holds; Slice 34 rewrites that section. From slice 19: add a case in `tests/view/scene-host-page.test.mjs` that fails when the game view has the host read a result before the screen state takes it; today no test would catch that swap.
- **Change:** `src/browser/view/world-area.tsx` · `src/browser/view/run-screen.tsx` · `src/browser/view/scene.tsx` · `src/browser/view/scene-otulina.tsx` · `src/browser/view/scene-archetype-figure.tsx` · `src/browser/view/scene-sheet.tsx` · `guidelines/coding-browser-module.md` · `tests/view/scene-host-page.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `.claude/skills/loop2-play/SKILL.md` · `.runs/task-cycles/scena-na-three-js/task.md:49-54` To do, item 11 · `.runs/task-cycles/scena-na-three-js/task.md:56-59` To do, item 13 · `.runs/task-cycles/scena-na-three-js/task.md:64-64` To do, item 16 · `.runs/task-cycles/scena-na-three-js/spec.md:183-192` Units and files, the interfaces and what goes · Foundation entries, rows 2, 3 and 6
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change* · `npm test -- tests/view/scene-view.test.mjs` · `npm test -- tests/view/camp-picture.test.mjs` · `npm test -- tests/view/character-screen.test.mjs` · `npm test -- tests/view/headquarters-screen.test.mjs` · `npm test -- tests/view/tutorial-first-run-steps.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slices 17, 18 and 19 · Foundation entries, rows 2, 3 and 6

### Slice 21 — the tests of the end-of-run window follow the new scene

- **Goal:** The old scene told its end by the end of a CSS animation, and `tests/view/end-window-game.test.mjs` played it by hand; the new one tells it by its host. The cases of the wait of the window run with a host of the test's own that draws, whose time the test moves, and keep what they expect; the case of reduced motion and that of a hidden scene stay; a new case takes the real path, since jsdom gives no WebGL: from the run screen to the open window, with the still picture and the sentence, at a death and at a completion. Only tests change; where one shows a fault of the product, return with it.
- **Change:** `tests/view/end-window-game.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `.runs/task-cycles/scena-na-three-js/task.md:60-60` To do, item 14 · `foundations/decisions.md:12711-12748` D-368 · Foundation entries, rows 2 and 13
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/end-window-game.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slice 20

### Slice 22 — the tests of the run screen follow the new scene

- **Goal:** In `tests/view/run-screen.test.mjs` the case of a walk cut by leaving the screen checks that the host is told and that the character stands at the place of the walk on the return, with a host of the test's own that draws. Two cases of the deleted `tests/view/scene.test.mjs` come here, in the words of the host: the screen hands the events of each update to the scene, and it tells the game view when the scene's effect has ended. Only tests change; where one shows a fault of the product, return with it.
- **Change:** `tests/view/run-screen.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `tests/view/scene.test.mjs:814-902` the case of the events, deleted by Slice 18: read it with git show of that file at 32172129 · `tests/view/scene.test.mjs:2389-2449` the case of the end of an effect, read the same way · `foundations/decisions.md:13728-13764` D-319
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/run-screen.test.mjs` · `npm test -- tests/view/run-screen-state.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slice 20

### Slice 23 — the tests of the world area follow the new scene

- **Goal:** `tests/view/world-area.test.mjs`: the case of the picture of the forest at 672 × 304 px checks the frame of the new scene — its size, that it is hidden from assistive technology, takes no click, and that the still picture and the sentence stand where the scene is not drawn. `tests/view/world-look.test.mjs` and `tests/view/now-frame.test.mjs`: the cases of the badge over the head and of the bar that grows as the badge's does run with a host of the test's own that draws. Expectations that rest on a decision stay. Only tests change; where one shows a fault of the product, return with it.
- **Change:** `tests/view/world-area.test.mjs` · `tests/view/world-look.test.mjs` · `tests/view/now-frame.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `tests/view/world-area.test.mjs:1-60` head · `tests/view/world-area.test.mjs:229-260` the case of the order of the area · `tests/view/world-area.test.mjs:520-650` the case of the scene · `foundations/decisions.md:12642-12709` D-349
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/world-area.test.mjs` · `npm test -- tests/view/world-look.test.mjs` · `npm test -- tests/view/now-frame.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slice 20

### Slice 24 — the old scene's rules and keyframes leave the stylesheets

- **Goal:** Every rule and every keyframe of the old scene goes from `src/browser/run-screen.css` that no element of the page takes any more — sheets, character, creature, figure, Otulina, tint, frost, cold layer, specks, effects, the holding of animations — with their part of the head comment and the rules of motion. What stays: the place and the frame of the scene, the badge, the plaques and the plaque of the flight, the still picture and the sentence of Slice 17, and `.scene-sheet`, which Siedziba and the screen Postać use. In `src/browser/styles.css` the rule that runs the frames keeps the selectors of Siedziba, with the keyframes `scene-frames`, which Postać uses too, and loses those of the scene; its comments follow. Nothing the player sees changes: the slice looks at Przejście, Siedziba and Postać in the running game before and after. From slice 17: the old pause rule was narrowed to `.scene:not(.scene-view)`; it goes with the old scene's rules. From slice 23: the `.scene-background` rules near lines 1245 and 2009 look dead.
- **Change:** `src/browser/run-screen.css` · `src/browser/styles.css`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `.claude/skills/loop2-play/SKILL.md` · `src/browser/styles.css:1-40` head · `src/browser/styles.css:2090-2135` the rule that runs the frames · `.runs/task-cycles/scena-na-three-js/task.md:64-64` To do, item 16 · `foundations/invariants.md:477-485` browser-view-token-values
- **Model:** cheaper
- **Risk:** none
- **Checks:** a search of `src/browser/view` and `src/browser/kitchen-sink` for every class of a deleted rule: no match · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm test -- tests/view/scene-view.test.mjs` · `npm test -- tests/view/world-look.test.mjs` · `npm test -- tests/view/run-screen-phone-look.test.mjs` · `npm test -- tests/view/headquarters-screen.test.mjs` · `npm test -- tests/view/character-screen.test.mjs`
- **Depends on:** Slices 21, 22 and 23

### Slice 25 — the frame has a size, and no picture lies behind it

- **Goal:** The one background picture leaves the scene's data and its description: `SCENE` in `src/browser/sim/data/scene.ts` gives the width and height of the frame, 336 × 152, and every file that took them from the picture takes them there. Comments that speak of CSS, of the browser giving the place, or of the picture behind follow the code. No behaviour changes. The cases of `tests/view/scene-picture.test.mjs` on the background and on the files the data name follow: the still picture is still one of the files the test ties to `assets/sprites/`.
- **Change:** `src/browser/sim/data/scene.ts` · `src/browser/view/scene-picture.ts` · `src/browser/view/scene-archetype.ts` · `src/browser/view/scene-timeline.ts` · `tests/view/scene-picture.test.mjs` · `tests/view/scene-archetype.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `tests/view/scene-picture.test.mjs:1-54` imports · `tests/view/scene-picture.test.mjs:255-267` the case of the background · `tests/view/scene-picture.test.mjs:568-613` the case of the files the data name · `guidelines/testing.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-picture.test.mjs` · `npm test -- tests/view/scene-archetype.test.mjs` · `npm test -- tests/view/scene-timeline.test.mjs` · `npm test -- tests/view/world-area.test.mjs` · `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change* · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 24

### Slice 26 — the scene's memory loses what only the old scene called

- **Goal:** From `src/browser/view/scene-memory.ts` go the functions that ended a walk or an effect at the end of a CSS animation, where a search finds no caller in the product, and the keys of elements that nothing reads; their cases in `tests/view/scene-memory.test.mjs` and `tests/view/scene-archetype.test.mjs` go with them only where the requirement stands in a case that uses the advance by time, which the report names one by one. Comments that speak of CSS or of the browser giving the place reached follow the code. No behaviour changes. `tests/view/scene-memory.test.mjs` takes the helpers it repeats from `tests/view/scene-timeline-fixture.mjs`.
- **Change:** `src/browser/view/scene-memory.ts` · `tests/view/scene-memory.test.mjs` · `tests/view/scene-archetype.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `.runs/task-cycles/scena-na-three-js/task.md:64-64` To do, item 16
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-memory.test.mjs` · `npm test -- tests/view/scene-archetype.test.mjs` · `npm test -- tests/view/scene-timeline.test.mjs` · `npm test -- tests/view/scene-host.test.mjs` · `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change* · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 24

### Slice 27 — three.js draws sky, snow and forest, and the held clock is tried

- **Goal:** The first slice that draws. `src/browser/view/stage.ts`, whose interface Slice 15 made, opens three.js on the context the host gives, draws an instant, reports loss, regain and a shader that does not compile, drops the library's messages of level `log` and keeps its warnings and errors, and releases everything. `stage-camera.ts` holds the camera: 56 scene pixels above the ground, 240 in front of the plane of line 136, which keeps today's scale, looking straight ahead. `stage-landscape.ts` draws the sky in `--scene-sky`, the repeated tile of snow and the trees from the data, sized by `scene-depth.ts` alone, with even pixels where the scale is equal. The canvas has CSS size × density of the screen. Things, light, glow, frost come in Slices 29 to 32, so until then no figure is seen; the badge and plaques are. three.js is imported only in files named `stage-*.ts` and `stage.ts`; no colour stands in them, shader text included. Then the clock: hold the browser's clock with the tool before entering the screen, advance it to the wanted moment, take the picture twice; the two files are equal byte for byte. **If holding the clock does not hold the scene, return with a question; add no switch to the game.** The walk also covers: the still picture gives way to the scene with no shift of the forest and no flicker, also on a return from another screen; loss and regain through `WEBGL_lose_context`, the picture after equal to the one before; blocked pictures with and without a successful retry, with the sentence and one line in the console; both sizes; the setting *equal*, whole and not committed. The report gives the commands of the clock, the renderer name and the size of `main.js`. The walk is made in a browser that draws with the graphics card, proved by the renderer name read from the game's own canvas and by the still picture being absent; SwiftShader, llvmpipe and Microsoft Basic Render Driver are no proof, and without such a browser the slice returns with the look unchecked. The trial's drawing code is `(the trial's worktree)/src/browser/view/stage.ts`, outside the repository: look only, change nothing there, and take nothing the task's list of what not to carry over names. From slice 16: after an error the host opens a new stage on the same canvas and context, so `Stage.release` must not lose the context (no `forceContextLoss`).
- **Change:** `src/browser/view/stage.ts` · `src/browser/view/stage-camera.ts` · `src/browser/view/stage-landscape.ts` · `guidelines/coding-browser-module.md`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `.claude/skills/loop2-play/SKILL.md` · `.runs/task-cycles/scena-na-three-js/spec.md:85-109` How tests check the scene · `.runs/task-cycles/scena-na-three-js/spec.md:111-140` Life of the canvas and flow of time · `.runs/task-cycles/scena-na-three-js/spec.md:199-247` The forest in perspective · `.runs/task-cycles/scena-na-three-js/spec.md:268-283` Losing and regaining, the line in the console and the end-of-run window · `.runs/task-cycles/scena-na-three-js/task.md:27-27` To do, item 1 · `.runs/task-cycles/scena-na-three-js/task.md:49-54` To do, item 11 · `.runs/task-cycles/scena-na-three-js/task.md:56-59` To do, item 13 · `.runs/task-cycles/scena-na-three-js/task.md:65-67` To do, item 17 · `.runs/task-cycles/scena-na-three-js/task.md:134-134` Context, what not to carry over from the trial · `.runs/task-cycles/scena-na-three-js/task.md:143-146` Context, the browser of the agent and the clock · `foundations/decisions.md:1706-1770` D-417 · `foundations/invariants.md:477-485` browser-view-token-values · `foundations/invariants.md:35-43` browser-view-framework · Foundation entries, rows 1, 5, 11 and 14
- **Model:** strongest — the first use of the library: camera, scale and release are designed here and every later drawing slice builds on them
- **Risk:** none
- **Checks:** `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change* · `npm test -- tests/view/scene-host.test.mjs` · `npm test -- tests/view/scene-host-failures.test.mjs` · `npm test -- tests/invariants/test_browser_view_framework.py` · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm test -- tests/quality/test_function_and_file_size.py` · in the browser, the two pictures of one held moment compared byte for byte
- **Depends on:** Slices 25 and 26 · Foundation entries, rows 1, 5, 11 and 14

### Slice 28 — the skill loop2-play tells how to hold the clock and prove the graphics card

- **Goal:** `.claude/skills/loop2-play/SKILL.md` and its copy under `.agents/`, kept the same byte for byte, say how to hold and advance the clock of the browser with the tool that drives it, that the picture is taken 200 ms after the last reading because of the badge's bar, how to start a browser that draws with the graphics card, how to read the renderer name from the game's own canvas and which names are no proof, that the still picture must be absent, how to cause a loss of drawing and blocked pictures, and that `scene-not-drawn` is a line of the game's own. The commands are those that worked in Slice 27, taken from its report and run once more here; nothing is written that was not run. Where the skill reads motion or animations of the scene from CSS, it follows the canvas.
- **Change:** `.claude/skills/loop2-play/SKILL.md` · `.agents/skills/loop2-play/SKILL.md`
- **Read:** `guidelines/coding.md` · `.runs/task-cycles/scena-na-three-js/spec.md:85-109` How tests check the scene · `.runs/task-cycles/scena-na-three-js/task.md:65-67` To do, item 17 · `.runs/task-cycles/scena-na-three-js/task.md:69-74` To do, item 19 · `foundations/decisions.md:1706-1770` D-417 · Foundation entries, row 5
- **Model:** cheaper
- **Risk:** none
- **Checks:** `git diff --no-index .claude/skills/loop2-play/SKILL.md .agents/skills/loop2-play/SKILL.md`: no difference · `npm test -- tests/agent_workflow/test_loop2_play_skill.py` · `python -B .the-way/instruction-files/check_instructions.py` · the commands of the changed passages, run as they stand
- **Depends on:** Slice 27 · Foundation entries, row 5

### Slice 29 — the stage draws figures, creatures, fire, props and effects

- **Goal:** `src/browser/view/stage-things.ts` draws the timeline's ordered list of things as cards: props, fire, dust, creature, met archetype, glow of Otulina, the character, cloud of the scuffle, always in that order and never tested for depth against a tree, so no tree covers any of them at any far scale. Every card has today's place, size and equal pixels: a prop on a line farther than 136 is enlarged so that it takes today's place, and the place of a moving figure is rounded to whole pixels of the canvas in each frame. Mirroring, frames and the grey `grayscale(1) brightness(0.55)` of a dead character and an extinguished fire give what CSS gave, the grey before the light. The glow of Otulina has today's two bands of whole scene pixels and today's tokens. The walk goes through the acts of the scene, both archetypes and both sizes, with the clock held where a picture is compared: standing, each walk and a turn on the way, bending at each prop, crafting and an action the scene does not know, the flight and the dust, a wolf, a bear and a fox running in, scuffling, falling and running off, the met craftsman, a death, a pause. One picture of a still moment is laid over the same moment of the game at 32172129 to show that places and sizes agree. The walk is made in a browser that draws with the graphics card, proved by the renderer name read from the game's own canvas and by the still picture being absent; SwiftShader, llvmpipe and Microsoft Basic Render Driver are no proof, and without such a browser the slice returns with the look unchecked. The trial's drawing code is `(the trial's worktree)/src/browser/view/stage.ts`, outside the repository: look only, change nothing there, and take nothing the task's list of what not to carry over names. The sentence that the scene draws no further frames stands in D-555, not in D-316.
- **Change:** `src/browser/view/stage-things.ts` · `src/browser/view/stage.ts` · `guidelines/coding-browser-module.md`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `.claude/skills/loop2-play/SKILL.md` · `.claude/skills/loop2-scene-art/SKILL.md` · `.runs/task-cycles/scena-na-three-js/spec.md:53-83` What the canvas draws, and what stays a page element · `.runs/task-cycles/scena-na-three-js/spec.md:230-232` Equal pixels · `.runs/task-cycles/scena-na-three-js/task.md:28-42` To do, items 2 to 4 · `foundations/decisions.md:13440-13581` D-316 · `foundations/decisions.md:12642-12709` D-349 · `src/browser/run-screen.css:1536-1735` the glow of Otulina, deleted by Slice 24: read it with git show of that file at 32172129 · Foundation entries, rows 9, 10 and 11
- **Model:** strongest — equal pixels under a perspective camera, and an order of drawing no depth test may break
- **Risk:** none
- **Checks:** `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change* · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm test -- tests/view/scene-timeline.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 27 · Foundation entries, rows 9, 10 and 11

### Slice 30 — the light of the scene: day, fire, shadows and fog

- **Goal:** `src/browser/view/stage-light.ts` puts the light on: daylight from above and from the side on everything the canvas draws, the glow of Otulina among it; the burning fire warms what stands near, less with the small flame, an extinguished one gives no light, and the picture of the burning fire does not darken; trees and figures throw shadows on the snow; fog begins at the distance of the ground of the farthest prop or fire, taken from the data, today line 122, and thickens from there into the colour of the sky. Colours and strengths come from the tokens of Slice 14 through `scene-look.ts`; the direction of the sun, the range of the fire and the kind of shadow are geometry and stand in the code. The tokens are tuned on screenshots, each value's source brought to what was judged. No darkened corners. A change of `--scene-sky` or of the forest runs `npm run build` and `node scripts/forest-scene.mjs` and commits its output, `assets/sprites/forest-scene.png`, which is never edited by hand. The walk looks at day, full flame, small flame and extinguished fire, a figure near and far from the fire, at both sizes and at *equal* scale. The walk is made in a browser that draws with the graphics card, proved by the renderer name read from the game's own canvas and by the still picture being absent; SwiftShader, llvmpipe and Microsoft Basic Render Driver are no proof, and without such a browser the slice returns with the look unchecked. The trial's drawing code is `(the trial's worktree)/src/browser/view/stage.ts`, outside the repository: look only, change nothing there, and take nothing the task's list of what not to carry over names. From slice 29: the glow of Otulina is mixed in the canvas's own colour values; if the scene is first drawn into a buffer of linear light, it must still look the same. What reaches below line 136 (bear, fox, dust) stands in the plane of the characters; feet, not the sheet's edge, count for the light.
- **Change:** `src/browser/view/stage-light.ts` · `src/browser/view/stage.ts` · `src/browser/view/stage-landscape.ts` · `src/browser/view/stage-things.ts` · `src/browser/tokens.css` · `assets/sprites/forest-scene.png` · `guidelines/coding-browser-module.md`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `.claude/skills/loop2-play/SKILL.md` · `.runs/task-cycles/scena-na-three-js/spec.md:305-341` Light and colour · `.runs/task-cycles/scena-na-three-js/task.md:37-42` To do, item 4 · `.runs/task-cycles/scena-na-three-js/task.md:45-45` To do, item 7 · `.runs/task-cycles/scena-na-three-js/task.md:47-47` To do, item 9 · `src/browser/tokens.css:206-222` the tokens of the scene · `foundations/invariants.md:507-515` design-token-sources · Foundation entries, rows 4, 9 and 12
- **Model:** strongest — it designs how light, shadow and fog fall on flat pictures without moving a pixel
- **Risk:** trust boundary — `assets/sprites/**`, where the sky's colour changes the still picture
- **Checks:** `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change* · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm test -- tests/invariants/test_design_token_sources.py` · `npm test -- tests/view/scene-look.test.mjs` · `npm test -- tests/forest-scene.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 29 · Foundation entries, rows 4, 9 and 12

### Slice 31 — the finish: glow, blur, tint and cold layer

- **Goal:** `src/browser/view/stage-finish.ts` works on the finished picture, in this order: glow of bright places, set above the brightness of snow in daylight so that neither snow nor sky glows and the fire does; blur, zero below line 64 and growing to the top edge, so no figure and no prop is blurred; then, after the conversion to the colours of the screen, the tint: each pixel moves towards the tint's colour by its strength and keeps its WCAG luminance, a colour outside the screen's range drawn towards grey of the same luminance; then the cold layer with exactly the formula CSS used, `mix-blend-mode: color`, with its two tokens unchanged. The way from the cool to the warm token, the share at the required streak and the return over 2 s come from the timeline. A picture of one colour under the cold layer is compared with what the old rule gives in the browser. Whatever the browser cannot give for the finish is a failure the stage reports, not a scene without it. The walk looks at streak 0, half of the required, required, completion, the loss of a streak, a death of cold and a pause, at both sizes; loss and regain once more. The three numbers of luminance are measured in Slice 33; here one look shows that the tint does not darken the snow. The walk is made in a browser that draws with the graphics card, proved by the renderer name read from the game's own canvas and by the still picture being absent; SwiftShader, llvmpipe and Microsoft Basic Render Driver are no proof, and without such a browser the slice returns with the look unchecked. The trial's drawing code is `(the trial's worktree)/src/browser/view/stage.ts`, outside the repository: look only, change nothing there, and take nothing the task's list of what not to carry over names. From slice 30: snow at the full flame reaches rgb 255, 226, 234, brighter than snow in daylight, so a threshold just above daylight snow would make it glow; few pixels of the flame are brighter than white in linear light, so the flame may need more light of its own. The glow of Otulina is still mixed in the canvas's own colour values.
- **Change:** `src/browser/view/stage-finish.ts` · `src/browser/view/stage.ts` · `src/browser/tokens.css` · `guidelines/coding-browser-module.md`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `.claude/skills/loop2-play/SKILL.md` · `.runs/task-cycles/scena-na-three-js/spec.md:305-341` Light and colour · `.runs/task-cycles/scena-na-three-js/task.md:45-46` To do, items 7 to 8 · `src/browser/tokens.css:206-222` the tokens of the scene · `src/browser/run-screen.css:1736-1762` the tint, deleted by Slice 24: read it with git show of that file at 32172129 · `src/browser/run-screen.css:1905-1921` the cold layer, deleted by Slice 24: read it the same way · Foundation entries, rows 9 and 12
- **Model:** strongest — colour arithmetic in shaders, bound by a luminance limit and by an old formula to repeat exactly
- **Risk:** none
- **Checks:** `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change* · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm test -- tests/invariants/test_design_token_sources.py` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 30 · Foundation entries, rows 9 and 12

### Slice 32 — frost and specks over everything the canvas draws

- **Goal:** `src/browser/view/stage-overlay.ts` draws last, over the tint and the cold layer, the frost on the edges and then the specks of a completion: squares of whole scene pixels on its grid, sharp, in the colours of their tokens, with no light, fog, glow or blur. The frost keeps today's shape and growth: its ragged inner edge, outline alone at one pixel of thickness, then fill and crystals, 8 pixels at 36 °C, 16 at 35 °C and below. The specks keep their two shades and rise by whole pixels at the places Slice 7 set. The walk compares the frost at 1, 8 and 16 pixels with the game at 32172129, at both sizes and with cropped sides, and looks at the specks through a completion, at a return to a completed run, where none stands, and under a pause. With this slice every part of the scene is drawn. The walk is made in a browser that draws with the graphics card, proved by the renderer name read from the game's own canvas and by the still picture being absent; SwiftShader, llvmpipe and Microsoft Basic Render Driver are no proof, and without such a browser the slice returns with the look unchecked. The walk checks in the browser that the frost lies over the tint (D-372); after slice 18 no test holds that order. Quote the D-372 sentence in a test where one can hold it.
- **Change:** `src/browser/view/stage-overlay.ts` · `src/browser/view/stage.ts` · `guidelines/coding-browser-module.md`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `.claude/skills/loop2-play/SKILL.md` · `.claude/skills/loop2-scene-art/SKILL.md` · `.runs/task-cycles/scena-na-three-js/spec.md:322-341` Light and colour, from the cold layer on · `.runs/task-cycles/scena-na-three-js/task.md:45-45` To do, item 7 · `.runs/task-cycles/scena-na-three-js/task.md:48-48` To do, item 10 · `foundations/decisions.md:13968-14005` D-372 · `src/browser/run-screen.css:1763-1904` the frost, deleted by Slice 24: read it with git show of that file at 32172129 · `src/browser/run-screen.css:1978-2000` the specks, deleted by Slice 24: read them the same way · Foundation entries, rows 7 and 9
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change* · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 31 · Foundation entries, rows 7 and 9

### Slice 33 — the luminance of the snow and the contrast of the frost are measured

- **Goal:** Both bounds are measured on the running scene with the clock held, at density 1, as the spec's decision 7 gives. Luminance: one named square of 8 × 8 scene pixels of open snow, at streak 0, at the required streak and after a completion once the specks are gone; the largest mean WCAG luminance divided by the smallest is at most 1.024, and the report gives the three numbers and the place. Frost: every pixel of snow and of sky within the outer 16 scene pixels, trees left out, in the states the spec lists, with and without the full flame, and the snow and sky beside the inner edge after a death of cold; `tests/view/scene-frost-contrast.test.mjs`, changed first so that it fails, keeps for each state the darkest and the lightest snow and sky, and checks that the outline alone holds 3:1 against all of them at one pixel of thickness and that outline or fill does where both stand; its hand check of the helper stays. The tokens of the frost, and where needed the shadow at the edges, are chosen for that; the bounds never move. After Foundation entries, row 7, the test quotes the new sentence of D-271. A changed `--scene-sky` runs `npm run build` and `node scripts/forest-scene.mjs` and commits its output, never edited by hand. The input and the commands of the measurement go beside the report. The walk is made in a browser that draws with the graphics card, proved by the renderer name read from the game's own canvas and by the still picture being absent; SwiftShader, llvmpipe and Microsoft Basic Render Driver are no proof, and without such a browser the slice returns with the look unchecked. The review of slice 8 measured the frost on the new sky below the 3:1 of D-271: outline 2.49:1, fill 2.04:1; this slice brings it above the bound. From slice 30: snow around x 230, line 134, is in no shadow with the mage at the sticks and lies over 64 pixels from the fire.
- **Change:** `tests/view/scene-frost-contrast.test.mjs` · `src/browser/tokens.css` · `assets/sprites/forest-scene.png`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `.claude/skills/loop2-play/SKILL.md:62-102` Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:403-473` Compose a game state · `.runs/task-cycles/scena-na-three-js/spec.md:326-341` The luminance bound, the contrast of the frost and the colours of effects · `.runs/task-cycles/scena-na-three-js/task.md:46-46` To do, item 8 · `.runs/task-cycles/scena-na-three-js/task.md:48-48` To do, item 10 · `src/browser/tokens.css:206-222` the tokens of the scene · `foundations/invariants.md:497-505` design-token-contrast · `foundations/invariants.md:507-515` design-token-sources · Foundation entries, rows 7 and 12
- **Model:** cheaper
- **Risk:** trust boundary — `assets/sprites/**`, where the sky's colour changes the still picture
- **Checks:** `npm test -- tests/view/scene-frost-contrast.test.mjs` · `npm test -- tests/view/scene-look.test.mjs` · `npm test -- tests/forest-scene.test.mjs` · `npm test -- tests/invariants/test_design_token_sources.py` · `npm test -- tests/invariants/test_design_token_contrast.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slice 32 · Foundation entries, rows 7 and 12

### Slice 34 — the styleguide and the token comments describe the new scene

- **Goal:** The styleguide's section "The screen of a map run" says what the code now does, in its own language and form: the points that begin „Warstwy sceny od dołu”, „Odcień miesza się trybem”, „Poświata Otuliny to dwa pasma”, „Szron buduje CSS” and „Ostatni obraz chwili”, and the line „Plik:”; the still picture and its sentence; the list of files that hold the scene's geometry; the sentence that the times of motion stand in the stylesheet, since they stand in `scene-timeline.ts`; the source of a value judged on screenshots, which no longer waits for the human (near line 754), and „jej kontrast ocenia człowiek (D-415)”. The comments at `--scene-otulina-glow*` in `src/browser/tokens.css` that repeat the old D-415 follow the new one; no value changes. The table of files in the coding guidelines of browser modules is compared with the directory: every file of the scene has its line and no deleted one stays. A point states what holds now, never what it was. Meanings come from the decisions and the spec; a new one is a question. Read the code of the scene for names, not from memory. The foundation step named places this slice also settles: the lists **Decision:** near lines 107 and 1685 of the styleguide get the new decisions D-550 to D-555, and the sources of the specks' tokens near lines 220 and 221 of `tokens.css` follow D-271 and D-415. The sentence that the scene draws no further frames stands in D-555, not in D-316. From slice 20: line 152 of the styleguide (the rule of design tokens) names the deleted scene files and belongs to this slice's reach. From slice 24: stale also at styleguide lines 152-153, 174-179 (greys and frost periods as rules of run-screen.css), 875-876 (styles.css holds the scene's frame animation), 1709 and 1718-1725.
- **Change:** `guidelines/styleguide-browser-view.md` · `guidelines/coding-browser-module.md` · `src/browser/tokens.css`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `.runs/task-cycles/scena-na-three-js/spec.md:53-83` What the canvas draws, and what stays a page element · `.runs/task-cycles/scena-na-three-js/spec.md:305-341` Light and colour · `.runs/task-cycles/scena-na-three-js/spec.md:343-371` Foundation entries · `.runs/task-cycles/scena-na-three-js/task.md:69-74` To do, item 19 · `.runs/task-cycles/scena-na-three-js/task.md:152-155` Context, the places that repeat D-415 · `.the-way/product-guidelines/styleguide/template.md` · `foundations/decisions.md:13396-13438` D-315 · `foundations/decisions.md:13440-13581` D-316 · `foundations/decisions.md:14007-14020` D-415 · Foundation entries, rows 4, 9, 10 and 12
- **Model:** cheaper
- **Risk:** none
- **Checks:** a search over the files git lists, `git ls-files -z -- guidelines src/browser | xargs -0 rg -U`, for `ocenia\s+człowiek`, `leaves\s+the\s+colour\s+against`, `Szron\s+buduje\s+CSS` and `mix-blend-mode`: no match that speaks of the scene · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand · `npm test -- tests/invariants/test_design_token_sources.py`
- **Depends on:** Slice 33 · Foundation entries, rows 4, 9, 10 and 12

### Slice 35 — the skill loop2-scene-art and the README describe the new scene

- **Goal:** `.claude/skills/loop2-scene-art/SKILL.md` and its copy under `.agents/`, the same byte for byte, follow the new scene where they speak of the forest, of the layers and of judging an effect: the maker judges and the merge does not wait (the three places the task's *Context* names), the light falls on what the canvas draws, and how to make the still picture anew after a change of the forest, of the far scale or of the sky's colour — `npm run build`, then `node scripts/forest-scene.mjs`. `preview.mjs` and the commands of the skill take `forest-scene.png`, 336 × 152 px, as the ground as before; each command is run once and works. `README.md`: the description of the pictures says what `forest-scene.png` now is and which script draws it, and the description of the build says that the still picture stands in `main.js` and that the licence of three.js is served.
- **Change:** `.claude/skills/loop2-scene-art/SKILL.md` · `.agents/skills/loop2-scene-art/SKILL.md` · `README.md`
- **Read:** `guidelines/coding.md` · `.claude/skills/loop2-scene-art/preview.mjs` · `.runs/task-cycles/scena-na-three-js/task.md:69-74` To do, item 19 · `.runs/task-cycles/scena-na-three-js/task.md:152-155` Context, the places that repeat D-415 · `.runs/task-cycles/scena-na-three-js/spec.md:234-236` The still picture · `foundations/decisions.md:14007-14020` D-415 · Foundation entries, rows 7, 9 and 12
- **Model:** cheaper
- **Risk:** none
- **Checks:** `git diff --no-index .claude/skills/loop2-scene-art/SKILL.md .agents/skills/loop2-scene-art/SKILL.md`: no difference · `npm test -- tests/agent_workflow/test_scene_art_preview.py` · `npm test -- tests/agent_workflow/test_loop2_scene_art_skill.py` · `npm test -- tests/view/icons.test.mjs` · `python -B .the-way/instruction-files/check_instructions.py`
- **Depends on:** Slice 33 · Foundation entries, rows 7, 9 and 12

### Slice 36 — the colours of the effects, and the walk of the whole scene

- **Goal:** With everything drawn, the maker judges the dust, the specks, the glow of Otulina and the frost against the prop or the ground each stands at, in the new light, and changes what does not stand out: the tokens in `src/browser/tokens.css` and, for the dust, `assets/sprites/dust.png`, recoloured with the skill's script, pixels alone. The report gives the numbers and pictures and says for each whether anything covers it. Then the walk of the whole scene on the built game: every map, on each the actions and moments it has; both archetypes; both layouts, at the page width 360 px too; a walk cut at every kind of end; a return from another screen; „Restart” and a load, in a pause too; reduced motion switched while the scene stands; a background tab; a scene scrolled away; loss and regain; blocked pictures; a browser with no WebGL; the end-of-run window in each of these. Nowhere is the scene empty, no action loses the picture it has at 32172129, no character stays half way, no moment unfinished. The pictures for the request, in the place D-418 gives: the scene in the computer layout and at 360 px with the renderer name and the absence of the still picture, the scene beside the trial's `(the trial's worktree)/.runs/shots/full-1440-1.png`, the effects, the scene not drawn, and the scene at *equal* scale, made by the one setting and the script and not committed. A fault outside *Change* goes into the report with its file, for the orchestrator to give to an owner. The walk is made in a browser that draws with the graphics card, proved by the renderer name read from the game's own canvas and by the still picture being absent; SwiftShader, llvmpipe and Microsoft Basic Render Driver are no proof, and without such a browser the slice returns with the look unchecked.
- **Change:** `src/browser/tokens.css` · `assets/sprites/dust.png`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `.claude/skills/loop2-play/SKILL.md` · `.claude/skills/loop2-scene-art/SKILL.md` · `.runs/task-cycles/scena-na-three-js/task.md:27-67` To do, items 1 to 17 · `.runs/task-cycles/scena-na-three-js/task.md:77-81` Acceptance criteria · `.runs/task-cycles/scena-na-three-js/spec.md:373-377` Settled by the orchestrator after the review of the spec · `.runs/task-cycles/scena-na-three-js/spec.md:379-387` Left to the maker · `src/browser/tokens.css:206-222` the tokens of the scene · `src/browser/tokens.css:302-307` the glow of Otulina · `foundations/decisions.md:1772-1785` D-418 · `foundations/decisions.md:13808-13827` D-321 · Foundation entries, rows 2, 5 and 12
- **Model:** cheaper
- **Risk:** trust boundary — `assets/sprites/**`
- **Checks:** `npm test -- tests/invariants/test_design_token_sources.py` · `npm test -- tests/view/scene-look.test.mjs` · `npm test -- tests/view/scene-frost-contrast.test.mjs` · `npm test -- tests/view/icons.test.mjs` · `npm test -- tests/view/scene-picture.test.mjs` · the walk above, each case named in the report with what was seen
- **Depends on:** Slices 28, 34 and 35 · Foundation entries, rows 2, 5 and 12

## Coverage

| What the task requires | Slices or entries |
|---|---|
| To do 1 | Slices 4, 14, 15, 17, 27 · Foundation entries, row 1 |
| To do 2: character | Slices 9, 10, 29 |
| To do 2: props and fire | Slices 10, 29 |
| To do 2: flight and dust | Slices 11, 17, 29 |
| To do 2: the animal | Slices 11, 29 |
| To do 2: the met archetype | Slices 11, 29 |
| To do 2: Otulina, frost, badge | Slices 12, 17, 29, 32 |
| To do 2: pause, moments, last image | Slices 12, 16, 17, 31, 32 |
| To do 3 | Slices 2, 10, 29, 36; an action of project 3 that comes before the merge is a change of `scene-actions.ts`, and of `scene-gathering.ts` where it takes from the backpack, taken over when `main` is merged |
| To do 4 | Slices 6, 7, 27, 29, 30, 31 |
| To do 5 | Slices 7, 8, 27, 30, 36 |
| To do 6 | Slices 7, 12, 17 |
| To do 7 | Slices 30, 31, 32, 17 |
| To do 8 | Slices 12, 31, 33 |
| To do 9 | Slices 14, 30, 33, 36 |
| To do 10 | Slices 32, 33 |
| To do 11 | Slices 16, 17, 20, 27, 36 |
| To do 12 | Slices 5, 6, 8 |
| To do 13 | Slices 5, 13, 16, 17, 20, 27 |
| To do 14 | Slices 16, 19, 21, 22, 36 |
| To do 15 | Slices 9 to 12, 15, 36 |
| To do 16 | Slices 18, 20, 24, 25 |
| To do 17 | Slices 10 to 18, 27, 28, 36 |
| To do 18 | Slice 4 |
| To do 19 | Slices 28, 34, 35; `README.md` also Slice 6 |
| To do 20 | Foundation entries, rows 1 to 16 · Slices 34, 35 for the texts that repeat D-415 |
| Acceptance: playable on every map | Slice 36 |
| Acceptance: no walk or moment stuck | Slices 10, 12, 16, 36 |
| Acceptance: proof of the graphics card | Slices 27, 36 |
| Settlements to record, row 1 | Foundation entries, row 4 · Slice 14 |
| Settlements to record, row 2 | Foundation entries, row 5 |
| Settlements to record, row 3 | Slice 28 |
| Settlements to record, row 4 | Slice 7 |
| Settlements to record, row 5 | Foundation entries, row 3 · Slices 5, 17 |
| Settlements to record, row 6 | Foundation entries, row 10 · Slice 15 |
| Settlements to record, row 7 | Foundation entries, row 3 · Slice 13 |
| Questions carried to cycle | settled by the spec, decisions 1, 6, 3 and 4 · Slices 15 to 17, 13, 15, 1 to 3 and 27 to 32 |

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| `scene-picture.ts` is taken apart first, in three commits in a row, not one | one commit for all four parts: it would change 12 files, over the limit of 10 for one slice | the parallel project meets a file that moves in three commits; it merges once all the same |
| A shared file `scene-sprite.ts` beside the files the spec lists | the shapes stay in `scene-picture.ts`: the files moved out and it would use each other's definitions | one more file to know |
| The set of actions that take pieces out of the backpack goes to `scene-gathering.ts`, with the effect that reads it | to `scene-actions.ts`: the two files would use each other's definitions, and the spec has the actions depend on the gathering | a new action that takes from the backpack changes two files |
| The new parts are built beside the old scene and take its place at Slice 20; from there to Slice 27 the branch shows the still picture | the old scene deleted first: its cases and lengths would have no home while the new ones are written | the look is seen only from Slice 27 on; a fault of the interface between host and stage comes late |
| The new component is `scene-view.tsx` | rewriting `scene.tsx` in place: the old scene would break before the new one is wired | one name differs from the spec, which leaves names to the plan |
| The memory's leftovers go in a slice of their own | with the size of the frame in one slice: over the limit of reading once the timeline stands | one more short slice |
| `three` is a runtime dependency in `package.json` | a development dependency, since esbuild joins it into `main.js`: it would leave the runtime rule of browser-view-framework blind to it | the image of the server carries an unused package, as it does with React |
| The six trees and the snow get the prefix `forest-` | the names of the predecessor game: `ground.png` says nothing in `assets/sprites/` | a rename |
| The script is `scripts/forest-scene.mjs`, the licence `three-LICENSE.txt` | other names | a rename |
| The old tests are deleted in a slice of their own, after a check of the table of fates | deleted with the component: the slice would pass the limit of reading | for two slices the old scene is drawn with fewer tests |
| The clock is tried in Slice 27, the first that draws | an earlier trial on a page of its own: it would prove nothing about this scene | a failure returns the cycle with a question after 26 slices; none of them rests on the held clock |
| The colours are chosen in the slice that draws what they colour, and measured together in Slice 33 | all colours at the end | the sky's colour may change twice, each time with a new still picture |
| Slices 30 and 33 may commit a new still picture and stand as a trust boundary | the sky's colour frozen in Slice 8, before any light is seen | two more reviews of a small file |

## Fates of the cases of the old scene's tests

Every case of `tests/view/scene*.test.mjs` at the base, as the spec's decision 2 asks.

### `tests/view/scene.test.mjs`

| Line at 32172129 | Case | Fate |
|---|---|---|
| 123 | a scene going on draws the background, the three props and the mage with its idle and run sheets, and no fire | moves: Slice 10 |
| 165 | the props and the mage stand at the places of the data, as percentages of the frame | moves: Slice 10 |
| 185 | the mage stands where the activity leads it: the sticks, the fire, the right edge, the clearing | moves: Slice 10 |
| 213 | the badge over the mage holds the icon of the action as a mask and a fill as long as the progress | moves: Slice 17 |
| 250 | no badge while waiting, in combat, after a death and after a completion | moves: Slice 17 |
| 275 | the fire is absent without a campfire on the tile, burning with minutes left and the same picture extinguished | moves: Slice 10 |
| 321 | the scene marks how it stands: going, paused, at a discovery, dead, completed | moves: Slice 17 |
| 354 | the greys: the whole scene at the player's pause, the mage after a death, the extinguished fire; every other stop in colour | moves: Slices 10 and 12 the character's and the fire's grey, Slice 17 the pause |
| 394 | the scene is a picture: hidden from assistive technology, no text, nothing the keyboard reaches | moves: Slice 17 |
| 430 | a click on the scene, on any part of it, does nothing | moves: Slice 17 |
| 466 | a game with no map run draws no scene | moves: Slice 17 |
| 545 | at its first draw, after a load included, the mage stands at its place at once, with no walk | moves: Slice 10 |
| 560 | at an ordinary change of activity the mage walks from where it stands to its next place, facing the way it walks | moves: Slice 10 |
| 588 | at „Restart”, the event of a map run started, the mage stands at its place at once, crossing nothing | moves: Slice 10 |
| 622 | where the activity leaves the mage standing, it keeps the place of the previous reading, in combat and after a death too | moves: Slice 10 |
| 650 | a walk cut by an action that leads nowhere stops the mage where it has reached, and the place it was walking to is not reached | moves: Slice 10 |
| 700 | every stop holds every animation of the scene where it is, and a scene going on runs them | moves: Slice 10 the walk and the frames, Slice 12 the rest, on scene time |
| 731 | a new action's bar starts empty as a bar of its own, and one action's bar stays the same bar from reading to reading | moves: Slice 17 |
| 776 | a redraw at each reading of the clock keeps every element that runs an animation and starts no walk | removed: it checks that a redraw keeps the elements that run CSS animations, and there are none; that a redraw starts no walk: Slice 10 |
| 814 | the screen of a map run hands the events of each update to the scene | moves: Slice 22 |
| 903 | the mage bends while it gathers, „Zbierz” and „Obchód”, fibre included, and stands otherwise | moves: Slice 10 |
| 933 | the mage's bend sheet is the data's file, shown in place of the idle sheet while it bends and hidden otherwise | moves: Slice 10 |
| 963 | a mage that walked left to the sticks bends facing right, toward them | moves: Slice 10 |
| 984 | a gathering that ends with a piece more in the backpack sends the icon of the resource flying, on a plaque | moves: Slice 11 the flight, Slice 17 its plaque |
| 1036 | „Obchód” sends one icon for its whole result, however many pieces it brought | moves: Slice 11 |
| 1053 | the fibre's icon flies up from under the mage's feet, where it has no prop | moves: Slice 11 |
| 1081 | „Zbierz” that ends with no new piece puts a cloud of dust at the prop, and no icon flies | moves: Slice 11 |
| 1109 | a missed „Zbierz” of the fibre puts the cloud under the mage's feet | moves: Slice 11 |
| 1132 | an „Obchód” that brought nothing shows no effect | moves: Slice 11 |
| 1146 | no effect without exactly one end of a gathering in a reading that has a previous reading | moves: Slice 11 |
| 1195 | an effect whose turn comes at a stop is dropped, and one running stands still with the scene at a stop | moves: Slice 11 |
| 1243 | an effect lasts 300 ms, is dropped when its animation ends, and a redraw does not restart it | moves: Slice 11 |
| 1272 | a new effect takes the place of the one still running, and the old one's end does not remove it | moves: Slice 11 |
| 1295 | a map run started drops an effect still standing | moves: Slice 11 |
| 1316 | an effect stands at the mage that gathered, though the next action walks elsewhere | moves: Slice 11 |
| 1410 | the bending mage faces its prop whatever way it walked: sticks and bush to the right, moss to the left | moves: Slice 10 |
| 1490 | the layers: the tint over everything the scene draws, the flying icon and the dust included, the frost and the badge over it | moves: Slice 11 the order of the things, Slice 17 the order of the page elements; the order of CSS layers is removed, D-315 no longer has it |
| 1552 | the badge's carrier stands where the mage stands and walks as it walks | moves: Slice 10 the place, Slice 17 the element |
| 1584 | the tint goes from 0 at streak 0 to 0.8 at the required streak, stays there and is 1 only at a completion | moves: Slice 12 |
| 1602 | a loss of the streak in the map run's course returns the tint to the cool one on a new element, and a rise runs no return | moves: Slice 12 |
| 1637 | a loss of the streak in the player's pause or at a discovery returns the tint only where the scene goes on | moves: Slice 12 |
| 1664 | at a death, a completion, a map run started and a first draw the tint stands at once where the streak puts it | moves: Slice 12 |
| 1700 | the layer of the tint carries the number and no colour in its style | removed: it checks the inline style of the layer of the tint, an element that goes |
| 1715 | the frost is none at 37 °C, 8 pixels at 36 °C, the whole 16 at 35 °C and below, on the scene's pixel | moves: Slice 12 |
| 1747 | warming at the fire takes the frost back, reading by reading | moves: Slice 12 |
| 1763 | a burning fire shows the smaller flame in its last 20 minutes, the full one before and the extinguished fire always the full one | moves: Slice 10 |
| 1785 | the fire's element stays the same when its flame turns small | removed: it checks that one page element stays the same; the flame is a picture in the description |
| 1800 | the pause greys the tint and the frost with the whole scene, because they lie inside it | moves: Slice 17 |
| 1874 | a scene drawn on a moment, as after a return to the screen, a reload or a load, plays no effect and stands on its last image | moves: Slice 12 |
| 1895 | the effect plays in the reading whose events carry its moment, and not at a redraw of the same state | moves: Slice 12 |
| 1926 | the end of an effect's own animation stands the scene on its last image and tells the screen once, as does the cancel of a hidden scene | moves: Slice 12 the last image at the end of its time, Slice 16 the one word to the screen |
| 1985 | an effect or a return of the tint cut by leaving the screen is over as its animation's end makes it, and a scene shown again does not play it | moves: Slice 12 for the description, Slice 15 for a hidden scene |
| 2074 | a moment that has played does not play again, and the next one after the scene went on does | moves: Slice 12 |
| 2091 | a discovery shows a plaque for each icon on the clearing, each coming from the forest, and „Wznów” takes them away | moves: Slice 12 the places in time, Slice 17 the plaques |
| 2142 | a discovery whose things have no icon shows no plaque, and the scene stays in colour | moves: Slice 12 |
| 2155 | a death or a completion in the game minute of a discovery shows no plaque | moves: Slice 12 |
| 2191 | after a death the mage shows its death sheet from the data in place of the other three, and a living mage never does | moves: Slice 12 |
| 2225 | a dead mage falls toward the middle of the frame, whichever way it faced | moves: Slice 12 |
| 2249 | the cold layer stands after a death of cold alone, over the tint and under the frost, with no colour in its style | moves: Slice 12 |
| 2287 | the specks of a completion stand only while the effect plays, over the tint, each a pixel of the scene on its grid | moves: Slice 12 |
| 2319 | a completion's last image is the mage in colour in the full gold, with no speck | moves: Slice 12 |
| 2332 | at its stop only the effect of a moment runs, and every other animation of the scene stands | moves: Slice 12 |
| 2377 | the cold layer blends by colour, so it keeps the brightness of what it lies over | removed: it checks a CSS rule; Slice 31 compares the cold layer's formula with it in the browser |
| 2389 | the screen of a map run tells the game view when the scene's effect has ended | moves: Slice 22 |
| 2450 | in the minutes of a combat the wolf stands beside the mage, on its right, facing it, with the cloud of the scuffle between them | moves: Slice 11 |
| 2509 | in the minutes of a combat the bear's frame is lowered by its rows below the ground line | moves: Slice 11 |
| 2537 | where the mage stands at the right edge the wolf stands on its left, mirrored, and the mage turns toward it | moves: Slice 11 |
| 2571 | the wolf runs in from the right edge at the reading whose events carry the attack, and stands at once at any other | moves: Slice 11 |
| 2620 | a pause and a resumption within the 300 ms of the wolf's run in keep the run, and only the end of its animation ends it | moves: Slice 11 |
| 2649 | at the stop at a discovery the wolf stands beside the mage with no run in, and every stop holds its frames and the cloud's | moves: Slice 11 |
| 2691 | the wolf stands still in its idle frame, with no cloud, beside the mage that died in the fight and after a map run solved in the combat | moves: Slice 11 |
| 2738 | a defeated wolf falls and a departing one runs off to the right, each an effect of 300 ms at the place the wolf stood, and the mage's death shows none | moves: Slice 11 |
| 2822 | the mage keeps the way it turned after the fight, and the wolf and its cloud lie under the tint, the mage between them | moves: Slice 11 |
| 2858 | a reading that carries the attack together with the end of a gathering shows the flight or the dust and the wolf's run in | moves: Slice 11 |
| 2919 | a death or a completion in the 300 ms of the run in leaves the wolf standing beside the mage, not held on its way | moves: Slice 11 |

### `tests/view/scene-otulina.test.mjs` and `tests/view/scene-archetype-figure.test.mjs`

| Line at 32172129 | Case | Fate |
|---|---|---|
| otulina 112 | while Otulina lasts the scene holds its layer once, over the mage and under the tint | moves: Slice 12, as the glow of the description |
| otulina 135 | the layer stands for as long as Otulina lasts and goes when the reading ends it | moves: Slice 12, as the glow of the description |
| otulina 148 | Otulina that holds blows stands its layer while blows are left, and it goes when they are gone | moves: Slice 12, as the glow of the description |
| otulina 160 | the layer stands in the pause, at a discovery, at a death and at a completion | moves: Slice 12, as the glow of the description |
| otulina 192 | the mage stays where it stands at „Otul”, „Wyczuj — stick” and „Odnów — club”, with no walk | moves: Slice 10 |
| figure 107 | the met craftsman stands in its frames of standing beside the held mage, between the creature's layer and the mage | moves: Slice 11 |
| figure 127 | after „Wznów” the craftsman runs off from its place in its frames of running, and is gone when the run has ended or was cancelled | moves: Slice 11 |
| figure 146 | under reduced motion the walk is over at once, and the craftsman stands and leaves beside the place of the next action | moves: Slice 11 |

### `tests/view/scene-badge-words.test.mjs`

| Line at 32172129 | Case | Fate |
|---|---|---|
| 74 | the badge holds the name of the action and its target in small letters, the name alone where there is none, and the three whose name carries the target by that name | stays, drawn by the new component: Slice 17 |
| 105 | the badge draws the icon, the words and the bar of the action as three parts of one element, in that order | stays, drawn by the new component: Slice 17 |
| 129 | no words stand over the mage while it waits, in combat and after an end of the map run | stays, drawn by the new component: Slice 17 |
| 194 | a badge that would overhang the frame at its left or right edge is moved inward by what it overhangs, and one inside is left where it is | stays, drawn by the new component: Slice 17 |
| 222 | a badge moved inward is placed again where the window is resized | stays, drawn by the new component: Slice 17 |

### `tests/view/scene-archetype.test.mjs`

| Line at 32172129 | Case | Fate |
|---|---|---|
| 106 | the met craftsman stands on the right of the mage, the two facing each other, beside where the mage is drawn and not where its next action leads it | stays; Slice 9 gives it the new arguments |
| 117 | the craftsman stands on the left where the figure does not fit on the right, and the mage turns to it though its next action leads it right | stays; Slice 9 gives it the new arguments |
| 147 | with a wolf attacking in the same minute the craftsman stands on the other side of the mage, or behind the wolf where that side has no room | stays; Slice 9 gives it the new arguments |
| 164 | a scene drawn first at the stop, as after a load, puts the craftsman beside the place of the next action, where it draws the mage | stays; Slice 9 gives it the new arguments |
| 172 | no craftsman stands where the map run ends in the minute of the meeting | stays; Slice 9 gives it the new arguments |
| 183 | after „Wznów” the craftsman runs from its place to the right edge, once, and the mage turns the way it walks | stays; Slice 9 gives it the new arguments |
| 203 | after „Wznów” a mage that turned to a craftsman on its left turns back the way it walks | stays; Slice 9 gives it the new arguments |
| 215 | a map run that ends or starts anew at the stop runs no craftsman off | stays; Slice 9 gives it the new arguments |

### `tests/view/scene-frost-contrast.test.mjs`

| Line at 32172129 | Case | Fate |
|---|---|---|
| 40 | the frost's outline stands out from the snow at every tint, 3:1 at least | stays, with the snow and sky measured anew: Slice 33 |
| 59 | the contrast helper reads a measured 3.21:1 of the outline on the snow without a tint | stays |

### `tests/view/scene-picture.test.mjs`

| Line at 32172129 | Case | Fate |
|---|---|---|
| 110 | a game without a map run has no scene | stays |
| 114 | Zbierz walks the mage to the sticks, the berry bush or the moss, as its target says | stays; Slice 2 its imports |
| 130 | Obchód walks the mage to the prop of its target too | stays; Slice 2 its imports |
| 142 | a target with no prop, the fibre, leaves the mage where it stands | stays; Slice 2 its imports |
| 148 | Wytwórz — ognisko, Zapal — ognisko and Zasil — Patyk walk the mage to the place of the fire | stays; Slice 2 its imports |
| 160 | Zapal — Patyk and Zjedz — Jagoda leave the mage where it stands | stays; Slice 2 its imports |
| 171 | Wytwórz and Opatrz with an item as the target leave the mage where it stands | stays; Slice 2 its imports |
| 177 | „Wyrzuć — {rzecz}” leads the mage nowhere: it stays where it stands, as with „Zjedz” and „Wytwórz” with an item as the target | stays; Slice 2 its imports |
| 183 | Uderz with the stick, Kopnij and Odskocz leave the mage where it stands | stays; Slice 2 its imports |
| 194 | Eksploruj, Wędruj, Idź and Idź — ognisko lead the mage to the right edge, always the same place | stays; Slice 2 its imports |
| 207 | while waiting, with no rule fitting, the mage goes to the middle of the clearing | stays; Slice 2 its imports |
| 220 | in combat, with no current activity, the mage stays where it stands | stays; Slice 2 its imports |
| 225 | after a death or a completion the mage stays where it stands | stays; Slice 2 its imports |
| 241 | the mage's two sheets come from the data of its archetype, with the frame size and the frame count of the files | stays |
| 257 | the background is the forest picture, a still frame of 336 × 152 pixels | stays; Slice 2 its quotation, Slice 25 the frame in place of the picture |
| 268 | the props stand always, also on a tile holding none of them, each at its place | stays |
| 312 | the props stand the same whatever the mage is doing | stays |
| 318 | the mage's place is the prop's own mage place: the sticks' is 42, the bush's 224, the moss's 32 | stays |
| 324 | no campfire on the character's tile: no fire, though a campfire stands elsewhere | stays |
| 334 | a burning campfire on the character's tile is drawn with its frames, at its place | stays |
| 350 | an extinguished campfire on the character's tile is drawn in the same picture, not burning | stays |
| 366 | the fire's data hold the place of the fire and the place the mage stands at it | stays |
| 371 | the badge shows the icon of the action, the file of the rule's row, for each action | stays |
| 421 | the badge of „Wytwórz” and „Opatrz” is the icon of the verb, and neither bends the mage | stays |
| 432 | the progress is 0 at the start of the action, 0.45 midway with a carry, and 1 at its end | stays |
| 454 | no badge while waiting, in combat, after a death and after a completion | stays |
| 493 | the badge stays at a pause and at a stop at a discovery | stays |
| 507 | a running map run is going | stays |
| 516 | the player's pause stops the scene, which is then greyed | stays |
| 526 | a loaded map run comes back paused, so it stands as at a pause | stays |
| 541 | a stop at a discovery stands in colour: the discovery is held with the pause | stays |
| 552 | a death stops the scene, the mage then grey | stays |
| 559 | a completion stops the scene in colour | stays |
| 571 | every file the scene's and the picture band's data name stands directly in assets/sprites/ as a .png file | stays; Slice 7 adds the files of the landscape, Slice 25 the still picture |
| 614 | the mage's third sheet, the bend, and the cloud of dust come from the data, with the frame size and the frame count of the files | stays |
| 629 | the mage bends while it gathers, whichever the target, and at nothing else | stays; Slice 2 its imports |
| 697 | a hit flies the resource's icon from the middle of its prop to the mage's body, 32 right of its frame's edge and 18 over the ground line | stays; Slice 2 its imports |
| 724 | a hit of the fibre, which has no prop, flies from under the mage's feet, 3 over the ground line | stays; Slice 2 its imports |
| 734 | „Obchód” flies one icon whatever it brought, and shows nothing when it brought nothing | stays; Slice 2 its imports |
| 744 | a „Zbierz” that put no piece into the backpack puts the cloud of dust at the prop, centred on it with its bottom 2 under its line | stays; Slice 2 its imports |
| 765 | no effect without exactly one end of a gathering, in a reading that has a map run before it | stays; Slice 2 its imports |
| 796 | no effect where an action that takes pieces out of the backpack ended in the same reading | stays; Slice 2 its imports |
| 820 | the end of „Wytwórz” or „Opatrz” starts no effect of a gathering, alone or beside one | stays; Slice 2 its imports |
| 841 | the end of „Wyrzuć” beside a gathering starts no effect of it, as the other actions that take pieces out do | stays; Slice 2 its imports |
| 854 | the bending mage faces its prop: the sticks and the bush lie to its right, the moss to its left, and the fibre has none | stays; Slice 2 its imports |
| 868 | each prop's facing is the side its middle lies on, from the places of the data | stays; Slice 2 its imports |
| 891 | a burning fire draws the smaller flame with 20 minutes of burning left or fewer, and the full flame with more | stays |
| 993 | the smaller flame's file holds pixels alone, is the full flame's sheet with only the flame's pixels cut down, and has no new colour | stays |
| 1044 | the tint is the streak's share of the required streak times 0.8, and 1 at a completion alone | stays |
| 1064 | the tint grows evenly in the streak, never down | stays |
| 1081 | the frost is none at 37 °C, half of 16 pixels at 36 °C and the whole 16 at 35 °C and below | stays |
| 1100 | the frost follows the body's temperature and nothing else, the streak included | stays |
| 1116 | the tint shown stands at once at a first draw and where a map run starts, wherever it stood | stays |
| 1126 | while the scene goes on, a fall of the target starts a return from the tint shown, and a rise only follows | stays |
| 1151 | while time stands, in the player's pause and at a discovery, the tint shown is kept, and the return starts where the scene goes on | stays |
| 1165 | at a death and at a completion the tint stands at once where the streak or the completion puts it, and a return running is dropped | stays |
| 1196 | the scene shows a moment only at a discovery, after a death and after a completion | stays; Slice 2 its imports |
| 1212 | a moment has just begun where the events of the call carry its discovery, death or completion | stays; Slice 2 its imports |
| 1229 | the end effect begins at the game minute of a death or a completion, not at a discovery | stays; Slice 2 its imports |
| 1247 | a discovery shows the icon of each thing it revealed that has one, in a centred row over the clearing | stays; Slice 7 the new places |
| 1274 | a discovery shows an icon once, however many of the things it revealed share it | stays; Slice 2 its imports |
| 1292 | a discovery of conditions and skill trees alone shows no plaque | stays; Slice 2 its imports |
| 1306 | a discovery of the wolf alone shows its head on one plaque in the middle of the row | stays; Slice 2 its imports |
| 1316 | a meeting shows the icon of the archetype on one plaque after the things it revealed | stays; Slice 2 its imports |
| 1331 | the drawing holds the met archetype's sheets at the stop of its meeting alone | stays; Slice 2 its imports |
| 1350 | a discovery of „Opatrz” and of the bandage shows the verb's icon and the bandage's, from its row | stays; Slice 2 its imports |
| 1366 | nine plaques stand in two rows, eight and one, each row centred | stays; Slice 7 the new places |
| 1401 | after a death the scene shows the fall, and the cold layer after a death of cold alone | stays; Slice 2 its imports |
| 1414 | a death or a completion in the game minute of a discovery shows the effect of the end alone | stays; Slice 2 its imports |
| 1433 | the specks of a completion rise over a part of the frame, on the scene's grid, over the open snow alone | stays; Slice 2 its quotation, Slice 7 the new places |
| 1465 | the places of the moments in the data lie inside the frame | stays; Slice 7 the new places |
| 1483 | the death sheet holds pixels alone, six frames of the mage's size, the first standing and the last lying on the ground line | stays |
| 1547 | through the minutes of a combat the scene draws the wolf scuffling, from the files and frames of the data | stays; Slice 3 its imports |
| 1573 | the wolf stays after the mage's death in the fight and after a map run solved in a combat, and after no other end | stays; Slice 3 its imports |
| 1608 | the wolf stands on the right of the mage at each place the data gives but the right edge, and on its left there, the gap of the data from its figure and inside the picture | stays; Slice 3 its imports |
| 1641 | the cloud of the scuffle stands over the middle of the gap, its bottom 3 above the ground line | stays; Slice 3 its imports |
| 1662 | the wolf runs in at the reading whose events carry its attack, and at none else | stays; Slice 3 its imports |
| 1694 | the wolf falls where it stood when defeated and runs off to the right edge when it departs, and the mage's death shows no effect | stays; Slice 3 its imports |
| 1756 | each creature is lowered by the rows its standing figure stops short of the bottom of its frame | stays; Slice 3 its imports |
| 1775 | the drawing of the creature in the scene carries the rows it is lowered by, the bear's 4 and the wolf's none | stays; Slice 3 its imports |
| 1789 | the bear that falls or runs off stands on the ground line lowered by its rows, the wolf on the line | stays; Slice 3 its imports |
| 1812 | the wolf's files hold pixels alone, in frames of 64 × 32 with the feet on the bottom row | stays |
| 1854 | the picture band's files hold pixels alone, in the size of the data | stays |

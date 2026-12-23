# Handoff: executor of slice 27 — task "Scena na three.js"

You make one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the cycle; questions go to the orchestrator, never to a human.

- Worktree (work from its root): 
- Method: `.the-way/task-cycle/change/SKILL.md` — your variant is "a slice, or the retry of a slice". Read it whole, and a file it names only when the step or variant that names it comes.
- Frozen task `.runs/task-cycles/scena-na-three-js/task.md`, spec `spec.md` and plan `plan.md` beside it: read of them what your section's *Read* names (copied below) and no more than you need.
- Slice base: 390e045c, branch task/scena-na-three-js. Task base: 32172129. origin/main was merged twice on the way (PR #233, #235); line numbers of files it touched may have moved.
- Report: `.runs/task-cycles/scena-na-three-js/reports/executor-27-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/executor-27/`
- You do not read `cycle.md` or other files of the record directory beyond those named here.

This slice's *Change* alters what a user sees and you walk through it: the walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives. The limits below on checks do not hold back the walk or its browser.

## Limits on checks

- Run the focused checks of your section. Never run the full gate (`npm test` with no file) or the balance measurement `progression`.
- Node tests may run in the background without asking, one run at a time. Long runs go in the background.
- The trial `(the trial's worktree)` is not saved in git: read only, change and delete nothing there, run nothing that writes there.
- Another session of this computer may run its own start of the game or its tests; stop no process you did not start.

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.

## Your section of the plan

### Slice 27 — three.js draws sky, snow and forest, and the held clock is tried

- **Goal:** The first slice that draws. `src/browser/view/stage.ts`, whose interface Slice 15 made, opens three.js on the context the host gives, draws an instant, reports loss, regain and a shader that does not compile, drops the library's messages of level `log` and keeps its warnings and errors, and releases everything. `stage-camera.ts` holds the camera: 56 scene pixels above the ground, 240 in front of the plane of line 136, which keeps today's scale, looking straight ahead. `stage-landscape.ts` draws the sky in `--scene-sky`, the repeated tile of snow and the trees from the data, sized by `scene-depth.ts` alone, with even pixels where the scale is equal. The canvas has CSS size × density of the screen. Things, light, glow, frost come in Slices 29 to 32, so until then no figure is seen; the badge and plaques are. three.js is imported only in files named `stage-*.ts` and `stage.ts`; no colour stands in them, shader text included. Then the clock: hold the browser's clock with the tool before entering the screen, advance it to the wanted moment, take the picture twice; the two files are equal byte for byte. **If holding the clock does not hold the scene, return with a question; add no switch to the game.** The walk also covers: the still picture gives way to the scene with no shift of the forest and no flicker, also on a return from another screen; loss and regain through `WEBGL_lose_context`, the picture after equal to the one before; blocked pictures with and without a successful retry, with the sentence and one line in the console; both sizes; the setting *equal*, whole and not committed. The report gives the commands of the clock, the renderer name and the size of `main.js`. The walk is made in a browser that draws with the graphics card, proved by the renderer name read from the game's own canvas and by the still picture being absent; SwiftShader, llvmpipe and Microsoft Basic Render Driver are no proof, and without such a browser the slice returns with the look unchecked. The trial's drawing code is `(the trial's worktree)/src/browser/view/stage.ts`, outside the repository: look only, change nothing there, and take nothing the task's list of what not to carry over names. From slice 16: after an error the host opens a new stage on the same canvas and context, so `Stage.release` must not lose the context (no `forceContextLoss`).
- **Change:** `src/browser/view/stage.ts` · `src/browser/view/stage-camera.ts` · `src/browser/view/stage-landscape.ts` · `guidelines/coding-browser-module.md`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `.claude/skills/loop2-play/SKILL.md` · `.runs/task-cycles/scena-na-three-js/spec.md:85-109` How tests check the scene · `.runs/task-cycles/scena-na-three-js/spec.md:111-140` Life of the canvas and flow of time · `.runs/task-cycles/scena-na-three-js/spec.md:199-247` The forest in perspective · `.runs/task-cycles/scena-na-three-js/spec.md:268-283` Losing and regaining, the line in the console and the end-of-run window · `.runs/task-cycles/scena-na-three-js/task.md:27-27` To do, item 1 · `.runs/task-cycles/scena-na-three-js/task.md:49-54` To do, item 11 · `.runs/task-cycles/scena-na-three-js/task.md:56-59` To do, item 13 · `.runs/task-cycles/scena-na-three-js/task.md:65-67` To do, item 17 · `.runs/task-cycles/scena-na-three-js/task.md:134-134` Context, what not to carry over from the trial · `.runs/task-cycles/scena-na-three-js/task.md:143-146` Context, the browser of the agent and the clock · `foundations/decisions.md:1706-1770` D-417 · `foundations/invariants.md:477-485` browser-view-token-values · `foundations/invariants.md:35-43` browser-view-framework · Foundation entries, rows 1, 5, 11 and 14
- **Model:** strongest — the first use of the library: camera, scale and release are designed here and every later drawing slice builds on them
- **Risk:** none
- **Checks:** `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change* · `npm test -- tests/view/scene-host.test.mjs` · `npm test -- tests/view/scene-host-failures.test.mjs` · `npm test -- tests/invariants/test_browser_view_framework.py` · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm test -- tests/quality/test_function_and_file_size.py` · in the browser, the two pictures of one held moment compared byte for byte
- **Depends on:** Slices 25 and 26 · Foundation entries, rows 1, 5, 11 and 14

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Testy automatyczne sprawdzają, co scena ma pokazać, a jej wygląd ogląda agent w prawdziwej przeglądarce; gra nie ma przełącznika do sprawdzania, a zrzutów sceny nie porównuje się z zapisanymi wzorami. — D-554

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — What draws the scene of a map run? — D-550
- Foundation entries, row 5 — How is the scene checked? — D-554
- Foundation entries, row 11 — D-349 — D-349
- Foundation entries, row 14 — three.js 0.187.0 needs WebGL 2 — three-js-webgl-requirement

## Current ranges, where they differ from the plan's

- `foundations/decisions.md:1743-1808` D-417 (the plan gives 1706-1770)
- `foundations/invariants.md:477-486` browser-view-token-values (the plan gives 477-485)
- `foundations/invariants.md:35-44` browser-view-framework (the plan gives 35-43)

## Foundation entries of your *Read*

- row 1: D-550, `foundations/decisions.md:456-472`
- row 5: D-554, `foundations/decisions.md:1284-1298`
- row 11: D-349, `foundations/decisions.md:12675-12757`
- row 14: three-js-webgl-requirement, `foundations/environment_facts.md:1297-1302`

## Passages of the task, spec and plan your *Read* names, word for word

#### `.runs/task-cycles/scena-na-three-js/spec.md` lines 85-109 — How tests check the scene

### 2. How tests check the scene

Four levels, none of which draws:

1. **The description over time.** Tests give a game state, the events and times in milliseconds, and read who stands where, which picture and frame, which way it faces, what is grey, the strength of tint, cold layer and frost, and when a walk, an effect or a moment ends. Most of today's cases of the scene move here.
2. **The life of the scene.** The host (decision 3) runs with a recording stand-in for the drawing side, a hand-made clock and a hand-made loader of pictures. These are arguments of the factory, as the game's other factories take theirs. Tests check attaching, frames asked for and not asked for, loss and regain, the retry, the wait of the window, and the lines in the console.
3. **The page.** Tests on jsdom check the badge, the plaques, the flying icon, the still picture, the sentence and the attributes. jsdom gives no WebGL, so with nothing replaced the game really takes the path "the browser cannot draw", and one case checks it from the run screen to the open end-of-run window.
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

#### `.runs/task-cycles/scena-na-three-js/spec.md` lines 111-140 — Life of the canvas and flow of time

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

#### `.runs/task-cycles/scena-na-three-js/spec.md` lines 199-247 — The forest in perspective

### 5. The forest in perspective

The look follows the trial, as the day's advisor ruled for Mariusz on 2026-12-23 after seeing pictures of both ways: the horizon inside the frame, a tall dense wall of trees, fog between them and sky above the crowns. A smaller clearing behind the characters is accepted.

**Camera.** It is the trial's. It looks straight ahead and is not tilted, so upright pictures keep their shape. The plane of the ground line (line 136 of the frame), where the characters stand, keeps today's scale. The camera stands 56 scene pixels above the ground and 240 in front of that plane, so the **horizon lies on line 80**. The scale of what stands on the ground falls evenly from 1 at line 136 to 0 at line 80.

**Size of the trees.** A tree standing in the plane of the characters would have twice the size of its picture. On line *y* it has 2 × (*y* − 80) / 56 of it: 1.39 at line 119, 1.14 at line 112, 0.82 at line 103. The nearest pines are then about 105 of the frame's 152 lines high, more than twice the character, and the farthest about 60. Without this factor the wall could not be tall: the trees have to stand behind the berry bush and the clearing, where the plain perspective gives them at most three quarters of their picture. The trial enlarged its trees too, by 1.1 to 1.6.

**Bands of trees**, as the probe has them:

- far, foot lines about 103 to 104: tall pines in the gaps of the next band, pale with fog;
- middle, about 107 to 109: tall pines and snowy trees, which make the wall;
- near, behind the clearing, up to line 112: low pines and small trees;
- near, at the two sides, up to line 119: the tallest pines.

**Sky.** Above the horizon the canvas shows one flat colour, a new token of the scene. The fog has the same colour, so the snow and the farthest trees fade into the sky and no line of the horizon is seen. There is no file, no gradient and no cloud. The tint, the cold layer and the blur work on the sky as on the rest.

**Data of a tree.** File, foot point in scene pixels, mirrored or not. The data holds no size and no scale. Every one of the six pictures stands at least once. The number and places of trees are the maker's, within the conditions below.

**The one place of far scale.** `scene-depth.ts` holds one setting with two values, *perspective* and *equal*. The size of trees and the pattern of the snow both come from it. At *equal* every tree has the size of its picture and the snow has even pixels. The horizon, the sky, the foot points, the fog, the shadows and the order do not depend on it. Props, fire and figures do not pass through it: wherever they stand, they keep their full size.

**Conditions on the data**, held by tests at *both* values:

1. Every tree lies whole inside the frame of 336 × 152, its crown below the top edge, so sky stands above it.
2. Every foot line is between the horizon and line 136, so a tree always stands behind the characters.
3. A tree stands farther than a prop or the fire, or its box does not touch the box of that prop or fire. Together with the drawing order of decision 1 this is what "no tree covers" means, also with cropped sides, because cropping moves nothing.
4. Of every tree at least a tenth of its opaque pixels is visible, so none vanishes behind others. The wall may be dense, so the share is low.
5. The path of every speck, from its start to its highest point, lies on snow and touches no box of a tree. The clearing is columns 104 to 248 from line 113 down; today it begins at line 100, so the specks start lower and rise less.
6. The place each plaque of a discovery comes from lies in the crown of a tree: in the upper half of the box of a tall pine.
7. The plaques of a discovery and the badge do not overlap, as today.

No requirement had to be bent for this look. `SCENE_MOMENTS` is adjusted to meet 5 and 6. The number, colours by role and timing of the specks stay.

**Equal pixels.** A prop stands on a line above 136 and thus farther away, and its card is enlarged so that it takes today's place and size. The place of a moving figure is rounded to whole pixels of the canvas in each frame. The canvas has CSS size × density of the screen pixels, so at a whole density every pixel of a figure is equal. At a fractional density, such as 1.25, pixels are uneven today too, and this spec does not change that.

**The still picture.** A script in `scripts/` draws `assets/sprites/forest-scene.png`, 336 × 152 px, from the built game: the data of the forest and `scene-depth.ts`, and the colour of the sky from the token file. It takes the nearest pixel of each source picture and adds no light, shadow, fog, tint, prop or fire. The name and size stay, so `preview.mjs` of the skill `loop2-scene-art` keeps working. After a change of the forest, of the scale or of the sky's colour the script runs again; a test fails while the file differs from the data. The six trees and the tile of snow come unchanged from the predecessor game into `assets/sprites/`.

The request shows a screenshot of the scene at equal scale. It is made by changing the one setting and running the script, and is not committed.

Rejected:

- *A horizon on the top edge of the frame* — the first form of this spec. More open snow and no sky, but the forest is seen from above, as small trees on a plain, and does not resemble the trial.
- *The trial's places of trees* — some stand in front of the berry bush, which the task forbids.
- *A picture file of the sky* — a drawing nobody made, for one flat colour.
- *A size written for each tree* — the return to equal scale would mean editing every tree, and task 3 would repeat it eleven times.
- *Trees placed by a seeded random number* — repeatable, but no condition could be fixed by moving one tree.
- *A screenshot of the scene as the still picture* — it would carry light, and it would depend on the computer that made it.

Cost if wrong: horizon and size of the trees are two numbers in one file, but the places of the trees are chosen for them, so a change means choosing the places again and a new still picture. That is why the picture is shown before any code.

#### `.runs/task-cycles/scena-na-three-js/spec.md` lines 268-283 — Losing and regaining, the line in the console and the end-of-run window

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

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 27-27 — To do, item 1

1. Scenę ekranu wyprawy rysuje three.js na jednym płótnie, w obu układach i w dwóch rozmiarach z D-349 (672 × 304 i 336 × 152 px). Biblioteka wchodzi w wersji 0.187.0, tej z próby, a jej typy (`@types/three`, z tym samym numerem środkowym) tylko do budowania. Ekrany wokół sceny zostają w Reakcie, bez nakładki three.js na Reacta. Rozmiar sceny, gęstość ekranu i kolory z arkusza stylów scena odczytuje ze strony.

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 49-54 — To do, item 11

11. Gdy przeglądarka nie umie narysować sceny albo przestaje umieć w trakcie wyprawy, wyprawa idzie dalej. W miejscu sceny stoi nieruchomy obraz lasu, a pod nim, na jednolitym tle, zdanie „Nie da się teraz pokazać animacji, ale gra działa dalej.”.
    - Na nieruchomym obrazie nic nie leży: ani plakietki, ani szron, ani szarość pauzy, ani chłodna warstwa. Stan wyprawy gracz czyta z reszty ekranu.
    - Gdy przeglądarka znów może rysować, scena wraca sama i pokazuje bieżącą chwilę wyprawy.
    - Błąd w kodzie samej sceny, przy starcie albo w trakcie rysowania, kończy się tak samo i nie psuje reszty ekranu. Scena nie ponawia wtedy próby co klatkę, tylko przy następnym wejściu na ekran wyprawy.
    - Każde przejście w ten stan zostawia jeden wiersz w konsoli przeglądarki, z przyczyną i bez danych gracza (reguła „Hiding a failure” w `guidelines/coding.md`, D-252).
    - Przeglądarka, która rysuje bez karty graficznej, dalej umie rysować, więc gracz dostaje w niej scenę.

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 56-59 — To do, item 13

13. Zanim obrazki sceny się wczytają, w jej miejscu stoi ten sam nieruchomy obraz, bez zdania. Las nie przesuwa się, gdy scena go zastępuje, a gracz nigdy nie widzi pustego miejsca.
    - Gdy któryś obrazek się nie wczyta, gra raz ponawia pobranie brakujących. Dopóki to trwa, zdania nie ma.
    - Gdy i to się nie uda, gracz widzi to, co w punkcie 11: nieruchomy las i zdanie, a w konsoli zostaje wiersz. Przy następnym wejściu na ekran wyprawy gra próbuje wczytać obrazki jeszcze raz.
    - Gdy obrazki są już wczytane, po powrocie na ekran wyprawy od razu stoi scena; nieruchomy obraz nie miga.

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 65-67 — To do, item 17

17. Testy automatyczne sprawdzają to, co scena ma pokazać: kto gdzie stoi, która klatka ruchu, kiedy kończy się chwila i co widać, gdy rysowania nie ma. Wygląd ogląda agent w prawdziwej przeglądarce, a ten sam obraz tej samej chwili dostaje na tym samym komputerze, zatrzymując zegar przeglądarki narzędziem, którym ją prowadzi. Gdy zatrzymanie zegara nie zatrzymuje sceny, wykonawca wraca z pytaniem i nie dodaje do gry żadnego przełącznika.
    - Dowodem karty graficznej jest nazwa, którą podaje płótno samej gry, odczytana narzędziem prowadzącym przeglądarkę. Nazwa rysowania programowego (SwiftShader, llvmpipe, Microsoft Basic Render Driver) dowodem nie jest.
    - Gdy przeglądarka na komputerze wykonawcy nie używa karty graficznej, wygląd zostaje niesprawdzony: wykonawca wraca z tym i nie scala.

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 134-134 — Context, what not to carry over from the trial

- Czego z próby nie przenosić: doby zależnej od minuty wyprawy, padającego śniegu, śladów stóp, przybliżenia kamery i trzęsienia obrazu w walce, postaci składanych w kodzie, śniegu i płomienia rysowanych kodem, ograniczenia gęstości ekranu do 2,5 ani karty postaci przesuniętej o 0,05 w stronę kamery. Pogodę i porę dnia daje zadanie 3, kamerę i ciosy zadanie 6, a postacie zadania 4 i 5.

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 143-146 — Context, the browser of the agent and the clock

- Przeglądarka agenta może rysować bez karty graficznej (ryzyko 1 w tym samym pliku). Próba uruchamiała Chrome z przełącznikami `--use-angle=d3d11 --enable-gpu --ignore-gpu-blocklist` (`trial/check.mjs`).
- Zatrzymanie zegara: dokumentacja Playwrighta (https://playwright.dev/docs/api/class-clock, czytana 2026-12-23) zapowiada, że zegar zastępuje też `requestAnimationFrame` i `performance`. Nikt nie sprawdził tego na tej scenie.
- Nagrzewanie telefonu i zużycie baterii przy dłuższej grze nie są sprawdzone (definicja, *Inputs and constraints*).
- Przeglądarka ogranicza liczbę płócien three.js żywych naraz na stronie (`scene-drawing.md`, „Added after the critique”; liczby nie potwierdzono), więc gra ma w każdej chwili najwyżej jedno. Próba trzyma jedno przez cały czas otwarcia strony i przenosi je między ekranami, co usuwa też miganie po powrocie.


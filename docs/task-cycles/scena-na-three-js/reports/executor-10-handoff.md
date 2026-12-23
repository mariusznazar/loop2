# Handoff: executor of slice 10 — task "Scena na three.js"

You make one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the cycle; questions go to the orchestrator, never to a human.

- Worktree (work from its root): 
- Method: `.the-way/task-cycle/change/SKILL.md` — your variant is "a slice, or the retry of a slice". Read it whole, and a file it names only when the step or variant that names it comes.
- Frozen task `.runs/task-cycles/scena-na-three-js/task.md`, spec `spec.md` and plan `plan.md` beside it: read of them what your section's *Read* names (copied below) and no more than you need.
- Slice base: 3d76c9da, branch task/scena-na-three-js. Task base: 32172129.
- Report: `.runs/task-cycles/scena-na-three-js/reports/executor-10-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/executor-10/`
- You do not read `cycle.md` or other files of the record directory beyond those named here.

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

### Slice 10 — the timeline: the character, what always stands, and the badge's place

- **Goal:** `src/browser/view/scene-timeline.ts` is born: from the description of a game state, the scene's memory with its start times (Slice 9), scene time, moment time and reduced motion it gives everything visible at that instant, as plain data the drawing side needs no knowledge of the game for: an ordered list of things, each with its picture, frame, place, side it faces and whether it is grey, then strengths and page elements, which Slices 11 and 12 fill, whether anything moves, and when the moment ends. It touches no page and no three.js and draws no random number. This slice gives it the props, the fire with its frames and grey, the character standing, walking and bending, the place of the badge, and the place a walk has reached. The lengths of the movements are named constants here: a walk of 640 ms, a frame of 160 ms at every pace. Movements go by time, never by the number of calls. Under reduced motion everything stands at its place on its first frame. The place of a moving thing is given exactly; rounding to pixels is the drawing side's. The tests come first, in `tests/view/scene-timeline.test.mjs`, one time after another in milliseconds; the old cases with the fate "Slice 10" move here in words of the description.
- **Change:** `src/browser/view/scene-timeline.ts` · `tests/view/scene-timeline.test.mjs` · `guidelines/coding-browser-module.md`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `.runs/task-cycles/scena-na-three-js/spec.md:53-83` What the canvas draws, and what stays a page element · `.runs/task-cycles/scena-na-three-js/spec.md:85-109` How tests check the scene · `src/browser/view/scene-memory.ts` · `src/browser/view/scene-picture.ts:112-160` SceneDrawing · `foundations/decisions.md:13677-13726` D-318 · `foundations/decisions.md:13728-13764` D-319 · `foundations/decisions.md:13910-13923` D-364 · `foundations/decisions.md:7405-7444` D-373 · `src/browser/run-screen.css:2010-2084` the lengths and beats of today's motion · `tests/view/scene.test.mjs:545-700` today's cases of the walk · `tests/view/scene.test.mjs:1370-1440` today's case of the bending · `.runs/task-cycles/scena-na-three-js/plan.md:456-534` Fates of the cases of scene.test.mjs
- **Model:** strongest — it settles the one description every later slice of tests and of drawing rests on
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-timeline.test.mjs` · `npm test -- tests/view/scene-memory.test.mjs` · `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change* · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 9

## Current ranges, where they differ from the plan's

- `src/browser/view/scene-picture.ts:41-89` SceneDrawing (the plan gives 112-160)
- `foundations/decisions.md:13719-13769` D-318 (the plan gives 13677-13726)
- `foundations/decisions.md:13770-13807` D-319 (the plan gives 13728-13764)
- `foundations/decisions.md:13952-13966` D-364 (the plan gives 13910-13923)
- `foundations/decisions.md:7434-7474` D-373 (the plan gives 7405-7444)

## Foundation entries of your *Read*

none

## Passages of the task, spec and plan your *Read* names, word for word

#### `.runs/task-cycles/scena-na-three-js/spec.md` lines 53-83 — What the canvas draws, and what stays a page element

### 1. What the canvas draws, and what stays a page element

The canvas draws everything except the badge over the head, the plaques of a discovery and the flying icon on its plaque. These three stay page elements above it, because they carry words or icons of their own size, a solid `panel` background and roles of the styleguide, and because the light must not touch them.

Order from the bottom:

1. sky, ground, then trees from the farthest to the nearest, with their shadows;
2. props, fire, dust of a miss, creature, met archetype, glow of Otulina, the character, cloud of the scuffle;
3. fog, glow of bright places and blur of the top, which work on 1 and 2;
4. tint of the streak;
5. cold layer;
6. frost, then specks, drawn sharp in their own colours;
7. page elements: the flying icon, the plaques of a discovery, then the badge.

Rules:

- The things of group 2 are drawn in this fixed order and never tested for depth against a tree. No tree can therefore cover a figure, the fire or a prop, whatever the scale of far things.
- The **flying icon on its plaque stays a page element**, as D-43 and D-365 have it: a mask in `text-strong` on `panel`, 24 CSS px at both sizes of the scene, outside the light and the tint. The day's advisor ruled this for Mariusz on 2026-12-23. To do 7 and the wording of D-315 name four things outside the light, so this is a fifth, taken knowingly; the request names it.
- The grey of a pause is one CSS filter, `grayscale(1) brightness(0.5)`, on the element that holds the canvas and the page elements, so it covers the badge as today. It is never set while the still picture stands.
- The grey of a dead character and of an extinguished fire, `grayscale(1) brightness(0.55)`, is applied to the pixels of their pictures before the light, with the result CSS gives.
- The root of the scene keeps `aria-hidden` and `data-standing` in every condition, also while the still picture stands, because the filling of the bar „Teraz” reads `data-standing`.
- The badge, the plaques and the flying icon get their place and opacity from the same description as the canvas, written in the same frame, as percentages of the frame. None is moved by a CSS animation. A clock held from outside stops timers and frames of the page, not CSS animations, so a plaque moved by CSS would differ between two screenshots of one moment.
- The bar in the badge keeps today's smooth filling between readings, and it jumps under reduced motion. It has filled 200 ms after the last reading, so a held clock leaves it still; a screenshot is taken after that.

Rejected:

- *Everything on the canvas, words too* — text would lose the browser's rendering and the styleguide's checks, and the small size would need a second typesetting.
- *The flying icon on the canvas* — it would lie under the light, but it would break D-43 and D-365 and their tests.
- *Frost and specks as page elements* — nearer to today's code, but they are parts of the picture on its grid of pixels, and the page would hold dozens of moving elements.

Cost if wrong: moving one element between the canvas and the page touches one drawing file and one component. The description of what is shown stays.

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

#### `.runs/task-cycles/scena-na-three-js/plan.md` lines 456-534 — Fates of the cases of scene.test.mjs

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


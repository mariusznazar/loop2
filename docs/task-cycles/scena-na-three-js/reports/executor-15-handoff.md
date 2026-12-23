# Handoff: executor of slice 15 — task "Scena na three.js"

You make one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the cycle; questions go to the orchestrator, never to a human.

- Worktree (work from its root): 
- Method: `.the-way/task-cycle/change/SKILL.md` — your variant is "a slice, or the retry of a slice". Read it whole, and a file it names only when the step or variant that names it comes.
- Frozen task `.runs/task-cycles/scena-na-three-js/task.md`, spec `spec.md` and plan `plan.md` beside it: read of them what your section's *Read* names (copied below) and no more than you need.
- Slice base: 9a222993, branch task/scena-na-three-js. Task base: 32172129.
- Report: `.runs/task-cycles/scena-na-three-js/reports/executor-15-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/executor-15/`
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

### Slice 15 — the scene's host: time, frames and sight

- **Goal:** `src/browser/view/stage.ts` gives the interface of the drawing side: open on a canvas with its context, the pictures and the look; draw one instant of the timeline at a size and density; report loss, regain and failure; release. Until Slice 27 its opener answers that it cannot draw. `src/browser/view/scene-host.ts` is the one object that owns the canvas, the pictures, the memory of the scene and the loop of frames. The screen tells it that the run screen was entered or left, that the end-of-run window covers it, and gives it each game state with its events; it gives a snapshot components subscribe to, the canvas to place, and what the page elements need in the same frame. It keeps scene time and moment time from `performance.now` and stored starts. It asks for frames only while the scene is in sight and the timeline says something moves, and draws one frame at every change of what is to be seen: a new reading, pictures loaded, size, layout or density changed, reduced motion changed, back in sight. When the canvas comes into the page or changes size it draws at once, in the same task. Leaving the screen and covering it end what runs; a background tab and a scene scrolled away stop only the drawing. A new game view or a map run started begins the memory anew. The opener, the clock, the timers, the frames, the sight, the media setting and the pictures are arguments of its factory. The tests, written first in `tests/view/scene-host.test.mjs`, run it with a recording stand-in. This slice brings the condition *drawn* and *waiting*; how each failure behaves, the lines in the console and the word to the end-of-run window come in Slice 16, so the code leaves a clear place for them. Before writing, read whole the files earlier slices made: `scene-timeline.ts`, `scene-pictures.ts` and `scene-look.ts` in the same directory. The sentence that the scene draws no further frames stands in D-555, not in D-316. The host calls `walkSettled` of `scene-timeline.ts` with the same instant before each `advanceMemory`; without it a finished walk counts as running and the character does not turn to an attacking creature.
- **Change:** `src/browser/view/stage.ts` · `src/browser/view/scene-host.ts` · `tests/view/scene-host.test.mjs` · `guidelines/coding-browser-module.md`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `.runs/task-cycles/scena-na-three-js/spec.md:53-83` What the canvas draws, and what stays a page element · `.runs/task-cycles/scena-na-three-js/spec.md:111-140` Life of the canvas and flow of time · `.runs/task-cycles/scena-na-three-js/task.md:61-63` To do, item 15 · `src/browser/view/scene-memory.ts` · `foundations/decisions.md:4955-4970` D-407 · Foundation entries, rows 1, 10 and 13
- **Model:** strongest — it designs the life of the canvas and both times, which every failure and every drawing file rests on
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-host.test.mjs` · `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change* · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slices 12, 13 and 14 · Foundation entries, rows 1, 10 and 13

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 6 — Gdy czas stoi, a nic się na scenie nie zmienia, i gdy sceny nie widać, scena nie rysuje kolejnych klatek. — D-555

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — What draws the scene of a map run? — D-550
- Foundation entries, row 10 — D-316 — D-316 — D-555
- Foundation entries, row 13 — D-532 — D-532

## Current ranges, where they differ from the plan's

- `foundations/decisions.md:4992-5008` D-407 (the plan gives 4955-4970)

## Foundation entries of your *Read*

- row 1: D-550, `foundations/decisions.md:456-472`
- row 10: D-316, `foundations/decisions.md:13485-13628`
- row 10: D-555, `foundations/decisions.md:14134-14148`
- row 13: D-532, `foundations/decisions.md:439-455`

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

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 61-63 — To do, item 15

15. Scena sama czyta ustawienie ograniczonego ruchu i trzyma się go, jak podaje D-317. Gdy czas stoi, a nic się na scenie nie zmienia, i gdy sceny nie widać, scena nie rysuje kolejnych klatek.
    - Jedną klatkę rysuje jednak zawsze, gdy zmieni się to, co ma być widać: po odzyskaniu rysowania, po wczytaniu obrazków, po zmianie rozmiaru lub układu, po „Restart” i po wczytaniu gry, także w pauzie.
    - Dojścia i efekty biegną według czasu, nie według liczby narysowanych klatek. Po przerwie w rysowaniu postać stoi tam, gdzie powinna być teraz, a efekt, który w tym czasie minął, przepada.


# Handoff: executor of slice 1 — task "Scena na three.js"

You make one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the cycle; questions go to the orchestrator, never to a human.

- Worktree (work from its root): 
- Method: `.the-way/task-cycle/change/SKILL.md` — your variant is "a slice, or the retry of a slice". Read it whole, and a file it names only when the step or variant that names it comes.
- Frozen task `.runs/task-cycles/scena-na-three-js/task.md`, spec `spec.md` and plan `plan.md` beside it: read of them what your section's *Read* names (copied below) and no more than you need.
- Slice base: 478c6ad7, branch task/scena-na-three-js. Task base: 32172129.
- Report: `.runs/task-cycles/scena-na-three-js/reports/executor-1-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/executor-1/`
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

### Slice 1 — the shapes of a sprite get a file of their own

- **Goal:** A pure move, in one commit, with no change of behaviour. `src/browser/view/scene-sprite.ts` holds what several files of the scene share and `scene-picture.ts` holds today: the types `SceneSprite`, `ScenePlacedSprite`, `ScenePoint` and `SceneStanding` and the functions `spriteOf` and `placedOf`. `scene-picture.ts` does not re-export them; every file that takes one of them takes it from the new file. `scene.tsx`, which Slice 20 deletes, names the types of the effects, the moment and the creature through the shapes it draws from (`SceneMemory`, `SceneDrawing`), so that the moves of Slice 2 need not touch it. The table of files in the coding guidelines of browser modules gets the new file. The parallel project adds actions in `scene-picture.ts`, so this slice and the next two come first and change nothing else.
- **Change:** `src/browser/view/scene-sprite.ts` · `src/browser/view/scene-picture.ts` · `src/browser/view/scene.tsx` · `src/browser/view/scene-sheet.tsx` · `src/browser/view/scene-archetype.ts` · `src/browser/view/camp.tsx` · `src/browser/view/camp-picture.ts` · `src/browser/view/character-figure.tsx` · `src/browser/view/body-row-cells.tsx` · `guidelines/coding-browser-module.md`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `.runs/task-cycles/scena-na-three-js/spec.md:142-197` Units and files · `foundations/decisions.md:892-909` D-425
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change* · `npm test -- tests/view/scene-picture.test.mjs` · `npm test -- tests/view/scene.test.mjs` · `npm test -- tests/view/camp-picture.test.mjs` · `npm test -- tests/view/character-screen.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** none

## Current ranges, where they differ from the plan's

- `foundations/decisions.md:912-930` D-425 (the plan gives 892-909)

## Foundation entries of your *Read*

none

## Passages of the task, spec and plan your *Read* names, word for word

#### `.runs/task-cycles/scena-na-three-js/spec.md` lines 142-197 — Units and files

### 4. Units and files

New files lie beside today's in `src/browser/view/` and `src/browser/sim/data/`. No new directory: files that another project is changing keep their paths.

What the scene shows — pure, with no page and no three.js:

| File | Does | Depends on | Later task |
|---|---|---|---|
| `sim/data/scene-landscape.ts` | The forest as data: files of trees and ground, foot point of each tree, whether it is mirrored; names no colour | — | 3 |
| `sim/data/scene.ts` | Figures, creatures, props, fire, moments, as today, without the background | — | 6, 7 |
| `scene-actions.ts` | Where an action leads the character and what it does there. An unknown action leaves it standing; any action on the campfire leads to the fire | gathering | 8 |
| `scene-gathering.ts` | Which prop belongs to which resource, bending, side, flight and dust | data | 7 |
| `scene-fight.ts` | Place of the creature, scuffle, run-in, fall, run-off | data | 6 |
| `scene-moments.ts` | Which moment stands, whether it has just begun, plaques, specks, length of each effect | data | — |
| `scene-archetype.ts` | The met archetype, as today | data | — |
| `scene-picture.ts` | Joins the files above into the description of a game state; tint, frost and badge | the six above | — |
| `scene-memory.ts` | What the scene keeps between readings, now with start times, and its advance | picture | — |
| `scene-timeline.ts` | From description, memory, time and reduced motion: everything visible at that instant, whether anything moves, when the moment ends. Holds the lengths of movements as named constants | memory | — |
| `scene-depth.ts` | The one place of far scale (decision 5): horizon, distance of a line of the ground, size of a tree on it, the point of the snow pattern at a place of the frame | — | — |

Drawing — three.js is imported only in files named `stage-*.ts`:

| File | Does |
|---|---|
| `stage.ts` | Interface of the drawing side: open on a canvas, draw one description at a size, report loss, regain and failure, release |
| `stage-camera.ts` | Camera that keeps the plane of the character at today's scale (6) |
| `stage-landscape.ts` | Sky, ground and trees from the data and `scene-depth.ts` (3) |
| `stage-things.ts` | Cards of figures, creatures, props, fire, dust and the glow of Otulina |
| `stage-light.ts` | Daylight, light of the fire, shadows, fog (3) |
| `stage-finish.ts` | Glow of bright places, blur of the top, tint, cold layer |
| `stage-overlay.ts` | Frost and specks |

The life of the scene in the page:

| File | Does |
|---|---|
| `scene-host.ts` | Decisions 3 and 6: takes readings, runs time and frames, holds the condition of the scene, tells its subscribers |
| `scene-pictures.ts` | Loads the set of pictures and retries once |
| `scene-look.ts` | Reads colours and strengths from the tokens of the page |
| `scene.tsx` | Component: still picture or place of the canvas, badge, plaques, flying icon |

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


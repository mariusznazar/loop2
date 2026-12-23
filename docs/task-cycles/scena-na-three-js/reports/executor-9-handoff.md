# Handoff: executor of slice 9 — task "Scena na three.js"

You make one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the cycle; questions go to the orchestrator, never to a human.

- Worktree (work from its root): 
- Method: `.the-way/task-cycle/change/SKILL.md` — your variant is "a slice, or the retry of a slice". Read it whole, and a file it names only when the step or variant that names it comes.
- Frozen task `.runs/task-cycles/scena-na-three-js/task.md`, spec `spec.md` and plan `plan.md` beside it: read of them what your section's *Read* names (copied below) and no more than you need.
- Slice base: 770f3d86, branch task/scena-na-three-js. Task base: 32172129.
- Report: `.runs/task-cycles/scena-na-three-js/reports/executor-9-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/executor-9/`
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

### Slice 9 — the scene's memory keeps when things started

- **Goal:** `src/browser/view/scene-memory.ts` keeps, beside what it keeps today, the start of each walk, short effect, return of the tint and moment, in milliseconds, and its advance takes two times that whoever advances it gives: *scene time*, which passes only while the scene goes on, and *moment time*. Starting a walk becomes a part of the advance: the place reached at that instant comes in as an argument, as `placeOf` takes it today, so the memory computes no length of a movement and reads no page and no clock. A turn starts from the place reached; an action that leads nowhere, a death and a completion stop the character there. Every rule of today on what plays, what is dropped and what takes the place of what stays. A second function of the memory ends all that runs at once — walk at its place, effects gone, tint at its goal, moment on its last image — for a scene hidden or a change to reduced motion. The old scene in `scene.tsx`, which Slice 20 deletes, gives constant times and goes on working. The failing cases come first, in the new `tests/view/scene-memory.test.mjs`; the cases of `tests/view/scene-archetype.test.mjs` are pointed at the new arguments and keep their expectations.
- **Change:** `src/browser/view/scene-memory.ts` · `src/browser/view/scene.tsx` · `tests/view/scene-memory.test.mjs` · `tests/view/scene-archetype.test.mjs` · `guidelines/coding-browser-module.md`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `.runs/task-cycles/scena-na-three-js/spec.md:111-140` Life of the canvas and flow of time · `foundations/decisions.md:13728-13764` D-319 · `foundations/decisions.md:13955-13966` D-367 · Foundation entries, row 13
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-memory.test.mjs` · `npm test -- tests/view/scene-archetype.test.mjs` · `npm test -- tests/view/scene.test.mjs` · `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change* · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 3 · Foundation entries, row 13

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 13 — D-532 — D-532

## Current ranges, where they differ from the plan's

- `foundations/decisions.md:13770-13807` D-319 (the plan gives 13728-13764)
- `foundations/decisions.md:13997-14009` D-367 (the plan gives 13955-13966)

## Foundation entries of your *Read*

- row 13: D-532, `foundations/decisions.md:441-457`

## Passages of the task, spec and plan your *Read* names, word for word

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


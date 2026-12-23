# Handoff: executor of slice 19 — task "Scena na three.js"

You make one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the cycle; questions go to the orchestrator, never to a human.

- Worktree (work from its root): 
- Method: `.the-way/task-cycle/change/SKILL.md` — your variant is "a slice, or the retry of a slice". Read it whole, and a file it names only when the step or variant that names it comes.
- Frozen task `.runs/task-cycles/scena-na-three-js/task.md`, spec `spec.md` and plan `plan.md` beside it: read of them what your section's *Read* names (copied below) and no more than you need.
- Slice base: 22846494, branch task/scena-na-three-js. Task base: 32172129.
- Report: `.runs/task-cycles/scena-na-three-js/reports/executor-19-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/executor-19/`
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

### Slice 19 — one host for the page, handed down to the run screen

- **Goal:** The page's start makes one scene host, outside every game view, with the still picture's address that `main.ts` gives (Slice 5), and hands it down through the game view and the entry of Przejście to the run screen; game views built one after another share it, and a new one begins the scene's memory anew. The entry tells the host that the screen was entered and left, at the same places it tells the state of the screen; the run screen tells it whether the end-of-run window covers it; the host's word that an effect has ended goes to the same `effectEnded` as today. The old scene is still drawn and nothing gives the host readings before Slice 20, so the player sees no change. A game view, an entry and a screen that a test makes with no host take one that shows nothing and answers at once that the effect has ended. Tests of the page fail on any line of `console.error` they do not name, so where the real host writes its line in jsdom, the case names it or the page gets a host of the test's own. Of `scene-host.ts` read the types and what the factory takes and gives, not its body. The failing test comes first, in the new `tests/view/scene-host-page.test.mjs`: entering, leaving and covering reach the host, and two game views share one. No function may pass 200 counted lines: `createGameView` and `startApp` are long. Where a page test elsewhere breaks, the report names it. The page also gives the host the real loader of one picture (an image element, loaded and decoded) and the real `later` timer that `createScenePictures` of `scene-pictures.ts` takes as arguments; no earlier slice writes them. The page also gives the host `createCanvas`. The literal in `createElement("canvas")` is read by `tests/invariants/test_browser_view_token_values.py` as the CSS system colour `Canvas`: the test learns to leave out the element name given to `createElement`, and only that, with a control case showing `Canvas` as a colour is still caught; splitting the string to get past the guard is not allowed. From slice 16: the host tells the end of an effect synchronously, also inside `read()`, and `run-screen-state.ts` ignores it until it has taken the result; so the screen state takes each result before the host reads it, or the end-of-run window never opens on a death or completion while the scene is not drawn or under reduced motion. Test this case. The component draws no element unless the condition is `drawn`. From slice 17: `SceneView` takes `{ host, state, events?, stillPicture }`; the host does not hold the still picture's address, so it is handed down beside the host to the run screen.
- **Change:** `src/browser/view/app.ts` · `src/browser/view/game-view.ts` · `src/browser/view/run-entry.ts` · `src/browser/view/run-screen.tsx` · `tests/view/scene-host-page.test.mjs` · `guidelines/coding-browser-module.md` · `tests/invariants/test_browser_view_token_values.py`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `.runs/task-cycles/scena-na-three-js/spec.md:111-119` Life of the canvas and flow of time, the host and the canvas
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-host-page.test.mjs` · `npm test -- tests/view/run-screen.test.mjs` · `npm test -- tests/view/end-window-game.test.mjs` · `npm test -- tests/view/page-screens-by-address.test.mjs` · `npm test -- tests/view/page-saved-game.test.mjs` · `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change* · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slices 5 and 16

## Current ranges, where they differ from the plan's

none: the plan's ranges hold

## Foundation entries of your *Read*

none

## Passages of the task, spec and plan your *Read* names, word for word

#### `.runs/task-cycles/scena-na-three-js/spec.md` lines 111-119 — Life of the canvas and flow of time, the host and the canvas

### 3. Life of the canvas and flow of time

**Host.** One object, the *scene host*, is made when the page starts, outside every game view, and is given down to the run screen as a memory of the page (D-407). It owns the canvas, the loaded pictures, the memory of the scene and the loop of frames. Game views built one after another in one page, for example after a conflict of saves, share it, so the pictures stay loaded. A new game view, or a map run started, begins the scene's memory anew, and the canvas and the pictures stay.

**Canvas.** It is made at the first entry of the run screen and kept until the page closes. It is replaced only where decision 6 says so, and the old one is released before the new one is made. The component of the scene holds an empty place, and the host puts the canvas into it. Between entries nothing is drawn.

**No flicker.** When the canvas comes into the page, changes size or takes the place of the still picture, the host draws one frame at once, in the same task and before the browser paints. The still picture goes only in the same update in which the drawn canvas appears.

**Two times**, both computed from `performance.now` and stored starts, never counted in frames:


# Handoff: executor of slice 5 — task "Scena na three.js"

You make one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the cycle; questions go to the orchestrator, never to a human.

- Worktree (work from its root): 
- Method: `.the-way/task-cycle/change/SKILL.md` — your variant is "a slice, or the retry of a slice". Read it whole, and a file it names only when the step or variant that names it comes.
- Frozen task `.runs/task-cycles/scena-na-three-js/task.md`, spec `spec.md` and plan `plan.md` beside it: read of them what your section's *Read* names (copied below) and no more than you need.
- Slice base: 2d7ae07c, branch task/scena-na-three-js. Task base: 32172129.
- Report: `.runs/task-cycles/scena-na-three-js/reports/executor-5-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/executor-5/`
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

### Slice 5 — the still picture comes inside the game's code

- **Goal:** Nobody has tried this, so it stands early. `src/browser/main.ts` imports `assets/sprites/forest-scene.png`; a declaration file beside it gives such an import the type of a text; `scripts/build.mjs` tells esbuild to write a PNG as a data address, so the bytes stand in `dist/public/main.js`. The compiled `dist/browser/main.js` lies as deep as its source, so the relative path holds in both. `startApp` takes the address as an argument with an empty default and keeps it with what the functions of the page share, where the scene's host takes it in Slice 19; the arguments tests give today stay as they are. Only `main.ts` imports the picture. The build still copies the file with the other pictures. The failing test comes first: a case of `tests/invariants/test_application_build_output.py` that decodes the data address in the built `main.js` and finds the bytes of the file. The report gives the growth of `main.js` in bytes. If the import cannot be typed or bundled this way, return with what stopped it; do not write a copy of the picture into a source file.
- **Change:** `src/browser/main.ts` · `src/browser/png.d.ts` · `scripts/build.mjs` · `src/browser/view/app.ts` · `tests/invariants/test_application_build_output.py`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding-node-script.md` · `tsconfig.browser.json` · `.runs/task-cycles/scena-na-three-js/spec.md:285-303` The place is never empty, and what was rejected · `foundations/invariants.md:65-73` application-build-output · `foundations/invariants.md:1217-1225` sprite-file-content
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/invariants/test_application_build_output.py` · `npm run typecheck` · `npm test -- tests/view/page-session-and-forms.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 4

## Current ranges, where they differ from the plan's

- `foundations/invariants.md:65-74` application-build-output (the plan gives 65-73)
- `foundations/invariants.md:1217-1226` sprite-file-content (the plan gives 1217-1225)

## Foundation entries of your *Read*

none

## Passages of the task, spec and plan your *Read* names, word for word

#### `.runs/task-cycles/scena-na-three-js/spec.md` lines 285-303 — The place is never empty, and what was rejected

**The place is never empty (To do 13).** The still picture arrives inside the game's code, not as a request of its own:

- The page's entry module, `main.ts`, imports `forest-scene.png`, and esbuild writes its bytes into `main.js` as a data address. `main.ts` gives it to the start of the page, which gives it to the host. Without `main.js` there is no game and no place of the scene, so wherever the place stands, its picture is there.
- The file in `assets/sprites/` stays the only source, and the build still copies it with the other pictures.
- The picture is decoded in the same step in which it is put on the page, so it is seen in the first paint. The host also keeps it for the whole life of the page.
- Only `main.ts` imports it, so tests, which start from other modules, give a picture of their own.
- Cost: about 10 kB of the file, 13 kB as text, at every opening of the game. Task 3 brings eleven more pictures and decides then whether each comes this way.

Rejected:

- *The still picture as a file with its own retry* — while it is on its way, or if it fails twice, the place is empty.
- *The colour of snow or sky until the file arrives* — still a place with no picture in it.
- *A copy of the picture written into a source file* — two copies to keep equal, for what the bundler does by itself.
- *Retry at once* — it meets the same loss of signal.
- *Retry on the browser's "online" event* — a phone with poor signal is often "online", so the retry might never come.
- *An error boundary of React* — it would catch only errors of rendering, not those of frames and timers.
- *Trying the scene's code again every few seconds* — the task forbids it.

Cost if wrong: the delay is one constant.


# Handoff: executor-5 — obraz-obozu

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer of the orchestrator is that person's approval.

- Worktree (work from its root): `the task's worktree`, branch `task/obraz-obozu`, cycle base `060e67a257e53a32bf246bc86064997242bb5867`, the-way pinned at `bbcd3b94`.
- Frozen task: `.runs/task-cycles/obraz-obozu/task.md`. No spec. Do not open the plan: what you need of it is copied below.
- Two questions at start: trust boundary — yes, new pictures under `assets/sprites/**`; irreversible operation — no.
- Your directory for working copies: `.runs/executor-5/`. Report path: `.runs/task-cycles/obraz-obozu/reports/executor-5-report.md`. That report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it, and return only the short answer your method gives.
- `cycle.md` and the other files of the record directory are not yours to read, except those named here.
- Commit your work on the branch, by paths; do not push the branch. Commit messages in English, in the form of the repository's history, ending with the attribution line your session gives, if any. The repository is public: no absolute path and no title of a private note in a commit or a tracked file.
- Machine limits: before tests or a build check that at least 5 GB of memory is free (PowerShell `Get-CimInstance Win32_OperatingSystem`, FreePhysicalMemory); tests in at most 2 processes; wait for a result with a loop that reads the state, not a fixed sleep; `tests/quality`, `npm ci` and larger packs of tests always in the background through the shared queue `python .runs/heavy/heavy.py -- <command>`; break code on trial only with the test meant to catch it; never run the whole test command nor the whole directories `tests/sim` or `tests/view` (the full run is CI's); one browser at a time, headless, with at least 6 GB free. A fresh worktree may need `npm ci` through the queue.

Working copies (copied word for word): "An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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
shell variable: an empty variable turns the removal on the directory the shell stands in."

## Your stage

You are the executor of Slice 5; your slice's base is `9e597a84b`. Read `.the-way/task-cycle/change/SKILL.md` (`make-change`, variant "a slice, or the retry of a slice") and the files it names as your step comes. Read what the *Read* of the section names. The foundation step has written its entries since the plan was made (D-1690, D-1691 are new), so ranges in the foundation files and in files it changed may have moved: find an entry or passage by its identifier or heading.
Slice 4 made `src/browser/view/camp-figures.ts` (`readCamp(memory, state, screen, nowMs)` with `screen` = "entered" | "shown" | "hidden", from `NO_CAMP_MEMORY`; `campFigures(memory, nowMs, { reducedMotion })` returns `{ id, archetypeId, gear, place, x, y, faces, movement, held, ms, stopped }[]` in the order of the team, `[]` after a hidden reading; `movement` is a described one or a sheet one (`run`, `stand` of the walk), which the drawer lays with `readyFrame` from the `idle`/`run` columns of `SCENE_MAGES`) and `src/browser/view/figure-canvas.ts` (`drawLayers(pen, layers, pictures, left, top)`). Read both whole. Slice 3 made `src/browser/sim/data/camp-scene.ts`.

## Your section of the plan, copied word for word

### Slice 5 — The camp picture is painted

- **Goal:** Two parts of the view that paint the camp, with nothing on a screen yet.
  One, pure: what the picture holds at a moment, as a list in the order of painting: the ground, a soft contact shadow under each figure and thing, then the chest, the log, the fire and the figures by their bottom line, the lower one in front, then the exclamation marks and, on the whole picture alone, the arrow over the chosen character, above the mark where one stands. It also gives the next moment at which the picture changes, or none where nothing moves, and the rectangle of a figure, by which a press is measured. The numbers stand in `src/browser/sim/data/camp-scene.ts`, which Slice 3 makes, and the figures come from `src/browser/view/camp-figures.ts`, which Slice 4 makes.
  The fire is the camp's own, `state.camp.campfireMinutes`: full flame, the small one at 60 minutes left or fewer, and at 0, embers included, the first image of the full flame in `grayscale(1) brightness(0.55)`, still. A burning fire lays a faint warm light on the ground around it, a fixed one that neither flickers nor pulses, in the colour token `--scene-firelight`; no token is added. There is full daylight, no weather and no name.
  Two, the painter: it loads the pictures the camp needs, those common to it and the layers of the archetypes present, each file once, paints the whole on a canvas of 336 × 160 pixels and the closer view as a crop of 84 × 51 pixels centred on the chosen figure and kept inside the picture, without the arrow. Until the pictures have loaded, or where one fails or the browser gives no flat canvas, the page keeps the still ground and the game goes on; a failure writes one line to the console. It wakes only at the next moment the picture changes, at most 20 times a second, and not at all while the screen is not shown, the page is hidden or motion is reduced and nothing new came. It uses no library and no canvas of the scene.
  The case of `tests/view/scene-picture.test.mjs` that carries `invariant: loop2-container-sprites` takes in every file the camp picture's data name; the case on the band's two files quotes D-389 as it now reads.
- **Change:** `src/browser/view/camp-scene.ts` · `src/browser/view/camp-canvas.ts` · `tests/view/camp-scene.test.mjs` · `tests/view/camp-canvas.test.mjs` · `tests/view/scene-picture.test.mjs`
- **Read:** `.runs/task-cycles/obraz-obozu/task.md:31-36` Miejsce, Co stoi w obozie, Ogień · `.runs/task-cycles/obraz-obozu/task.md:44-45` Zbliżenie · `.runs/task-cycles/obraz-obozu/task.md:51-51` Klawiatura, czytnik i ruch · `src/browser/view/scene-pictures.ts` · `src/browser/view/scene-sprite.ts` · `src/browser/view/standing-strip.ts` · `src/browser/view/scene-thing.ts:60-175` the frames of a thing · `tests/view/scene-picture.test.mjs:1-75` the imports · `tests/view/scene-picture.test.mjs:690-732` the files the data name · `tests/view/scene-picture.test.mjs:2045-2081` the files of the band · `foundations/decisions.md:461-479` D-550 · `foundations/invariants.md:1268-1276` loop2-container-sprites · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md`
- **Model:** same — the cost on a phone rests on when the painter wakes
- **Risk:** none
- **Checks:** written first and failing: `tests/view/camp-scene.test.mjs` (the three fires and the edges 61, 60 and 0 minutes, embers, the order of painting, the arrow over the mark, no next moment under reduced motion) and `tests/view/camp-canvas.test.mjs` (the crop at each edge, a picture that fails, no work while not shown) · `tests/view/scene-picture.test.mjs` · `tests/view/scene-pictures.test.mjs` · `python -B .the-way/elements/common/foundation_check.py` no longer names `tests/view/scene-picture.test.mjs` · the check of types
- **Depends on:** Slice 4 · D-1690 · D-389 · `loop2-container-sprites`


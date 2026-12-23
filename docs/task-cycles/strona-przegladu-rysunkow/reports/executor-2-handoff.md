# Handoff — executor of slice 2 (`make-change`, "a slice, or the retry of a slice")

Method: `.the-way/task-cycle/change/SKILL.md`, read whole.

## Your section of the plan, word for word

### Slice 2 — the stage is told its landscape

- **Goal:** The code that draws the scene plants the landscape it is given and no longer takes the forest from the data itself. `StageParts` in `stage.ts` gets a field `landscape` with `trees` (each with picture, place and mirroring) and `snow`; `stage-landscape.ts` plants it and `stage-light.ts` fits the shadows to its farthest tree; sizes still come from `scene-depth.ts` alone. The data get a list of landscapes, in these words of the plan's choice: `SCENE_LANDSCAPES` in `src/browser/sim/data/scene-landscape.ts` is a catalogue by key with one entry for now, the forest under the key `forest`, with `name` („Las”), `treePictures` (by key), `trees` and `snow`; the present exports stay as its parts. The scene's host gives the stage the landscape of that list, so the game draws the same picture as before, and `scripts/forest-scene.mjs` keeps reading the same data. No file of the view names a map by its identifier or name. The slice changes no user interface, so the styleguide is not in its reading; that the game looks the same is measured in Slice 4.
- **Change:** `src/browser/sim/data/scene-landscape.ts` · `src/browser/view/stage.ts` · `src/browser/view/stage-landscape.ts` · `src/browser/view/stage-light.ts` · `src/browser/view/scene-host.ts` · `tests/view/scene-host.test.mjs` · `tests/view/scene-stage-landscape.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` · `.runs/task-cycles/strona-przegladu-rysunkow/spec.md:53-59` 3. The stage is told its landscape · `.runs/task-cycles/strona-przegladu-rysunkow/task.md:106-108` Context, what stands in the way of the page · `src/browser/view/scene-depth.ts` · `tests/view/scene-stage-shader.test.mjs` · `foundations/decisions.md:299-323` D-18 · `foundations/decisions.md:567-580` D-34 · `foundations/decisions.md:597-610` D-36 · `foundations/decisions.md:13486-13509` D-314 · `foundations/decisions.md:456-471` D-550 · `foundations/decisions.md:14153-14168` D-552 · `foundations/invariants.md:236-245` content-identifiers · `foundations/invariants.md:214-224` simulation-isolation
- **Model:** cheaper
- **Risk:** none
- **Checks:** first a failing `npm test -- tests/view/scene-stage-landscape.test.mjs`: a landscape of two made-up trees and another snow, given to the landscape of the stage with stand-in pictures, puts those two trees and no other into the scene, and the shadows reach its farthest tree · `npm test -- tests/view/scene-host.test.mjs`, with a case that the stage gets the landscape of the data · `npm test -- tests/view/scene-landscape.test.mjs` · `npm test -- tests/forest-scene.test.mjs` · `npm test -- tests/sim/content-identifiers.test.mjs` · `npx eslint src/browser` and `npx prettier --check` over the changed files
- **Depends on:** none

Read what its *Read* names. Read the passages of the spec and the task below in place of
opening their line ranges; the plan's other sections and the rest of the spec are not yours.

Foundation entries at their current ranges (where they differ from the plan's, these hold):

- D-18: `foundations/decisions.md:299-324`
- D-34: `foundations/decisions.md:567-581`
- D-36: `foundations/decisions.md:597-611`
- D-314: `foundations/decisions.md:13504-13528`
- D-550: `foundations/decisions.md:456-472`
- D-552: `foundations/decisions.md:14171-14187`
- content-identifiers: `foundations/invariants.md:236-246`
- simulation-isolation: `foundations/invariants.md:214-225`

Earlier commits of this branch changed these files that your *Read* names by ranges of the base; find the passages by name: `foundations/decisions.md`, `foundations/invariants.md`

Your *Read* leaves `guidelines/styleguide-browser-view.md` out on purpose, though the root `AGENTS.md` names it for any file of `browser-view`: the slice changes no look, and the two large guidelines do not fit one slice. The orchestrator accepted this.

Your working directory: `.runs/executor-2/`. Report: `.runs/task-cycles/strona-przegladu-rysunkow/reports/executor-2-report.md`. The report file is the input of the cycle's scripts; where writing it is refused, return the report whole as your answer.

## Passages of the spec and the task

### From `.runs/task-cycles/strona-przegladu-rysunkow/spec.md`, lines 53-59

### 3. The stage is told its landscape

`StageParts` gets a landscape: its trees, each with picture, place and mirroring, and its tile of snow. `stage-landscape.ts` plants what it is given and `stage-light.ts` fits the shadows to it. The scene's host gives the landscape of the data, so the game draws the same.

Commit `810400e5` gives the reason of the present shape: "The sizes of the trees and the pattern of the snow come from scene-depth.ts, as in the still picture, so the forest stays in place where the scene takes over (D-552)." That stays: sizes still come from `scene-depth.ts` alone, and the host's landscape and that of `scripts/forest-scene.mjs` are the same data.

The data gets a list of landscapes in `src/browser/sim/data/scene-landscape.ts`: for now one, the forest, with its name, its tree pictures by key, its trees and its snow. The present exports may stay as its parts. The page's choice of a map and its group of backgrounds both read this list. `krajobrazy-map` widens it to maps; whoever merges later joins the two. Rejected: a switch by a map's identifier in the stage, which would need code for each landscape. Cost if wrong: one field and one list to rename at the merge.
### From `.runs/task-cycles/strona-przegladu-rysunkow/task.md`, lines 106-108

- W tym kodzie stoi na drodze stronie (main 80866e7c):
  - rysuje zawsze cały kadr 336 × 152 px na jednym płótnie i nie umie narysować samego wycinka (`stage.ts:138`, `stage-camera.ts`);
  - las bierze wprost z danych gry, nie z tego, co dostaje: drzewa i śnieg w `stage-landscape.ts:130`–`145`, zasięg cieni w `stage-light.ts:112`. Wariantu lasu ani krajobrazu innej mapy nie da się mu dziś podać;

## Common to every agent of this cycle

The person who requested the cycle has delegated intermediate choices to the orchestrator. Send your questions to the orchestrator by returning them; never to the human.

Worktree (work from its root, never from the main checkout): `the task's worktree`, branch `task/strona-przegladu-rysunkow`, base `80866e7c`. Target branch: `main`. The pinned the-way is `.the-way` of the worktree.

The files of `.runs/task-cycles/strona-przegladu-rysunkow/` that this handoff does not name, `cycle.md` among them, are not yours to read.

Working copies, word for word from the cycle's method:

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

Rules of this computer and of the product:

- Memory is short on this computer today. Before every opening of a browser, check that at least 6 GB of memory is free (`powershell -NoProfile -Command "[math]::Round((Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1MB,1)"`); open one browser at a time and close it right after the check.
- Node tests may run in the background without asking, one run at a time. Do not run the full gate (`npm test`); CI on the pull request runs it. Run long commands with `run_in_background`.
- The strongest model allowed in this session is opus.
- Numbers of new decisions start at D-600: another cycle, running at the same time, numbers from D-560.
- Commit by explicit paths (`git add <file>`), never `git add -A` or `.`; commit messages in English in the style of the history. After your first commit check `git log -1 --format=%ae` ends with `users.noreply.github.com` or is the address the history of the branch uses.
- Code is in English; what the game or the page shows the user is in Polish.
- Every command, Read and Edit works on paths under the worktree. A path of the main checkout (`<file>` without `.runs/worktrees/strona-przegladu-rysunkow`) is never edited; before your first edit check that your shell stands in the worktree.

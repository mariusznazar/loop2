# Handoff — executor of slice 8 (`make-change`, "a slice, or the retry of a slice")

Method: `.the-way/task-cycle/change/SKILL.md`, read whole.

## Your section of the plan, word for word

### Slice 8 — one unit draws every cell with the scene's own code

- **Goal:** `src/browser/drawings/drawing-unit.ts` draws a described cell with the stage of the game and copies its crop, pixel for pixel and unsmoothed, onto the plain 2D canvas of that drawing, as decisions 1 and 2 of the spec give: one drawing canvas for each size, one and two times, each with a stage kept open on the landscape of the chosen map; a third canvas for the backgrounds, made for one round and its context given back after it, so never more than three contexts of WebGL; a drawing drawn again only when its frame, the map, the streak or the density of pixels changes, only while in sight and never in a hidden tab; all drawings due at one instant in one frame of the page. The stage takes its landscape in the field `landscape` (`trees`, `snow`) and knows a flame or dust by the field `mark` of a thing (`full-flame`, `small-flame`, `dust`), both from earlier slices. The strengths it gives the stage hold the tint alone, with no cold, no frost, no glow and no specks. The unit tells the page of a stage that cannot open or fails, of a lost context and of a regained one. It takes the opener of the stage, the making of canvases and the surroundings of the page as arguments, so a test gives it stand-ins. The cells and crops come from `src/browser/drawings/drawings-list.ts` and the frames from `src/browser/drawings/motion.ts`, which the agent reads too. Nothing shows it yet; the page of Slice 13 does, and that slice takes the walk.
- **Change:** `src/browser/drawings/drawing-unit.ts` · `tests/view/drawings-unit.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `.runs/task-cycles/strona-przegladu-rysunkow/spec.md:18-51` Constraints, 1. One canvas draws, many canvases show and 2. The crop is taken from the finished picture · `.runs/task-cycles/strona-przegladu-rysunkow/spec.md:97-97` 7. The page, when nothing can be drawn · `.runs/task-cycles/strona-przegladu-rysunkow/task.md:40-41` To do, items 6 and 7 · `src/browser/view/stage.ts` · `src/browser/view/scene-look.ts` · `src/browser/view/scene-host.ts:285-415` the life of the canvas and the stage · `src/browser/view/scene-host.ts:645-723` the surroundings of the page · `src/browser/view/scene-timeline.ts:64-165` the shapes the stage draws · `foundations/decisions.md:12737-12815` D-349 · `foundations/decisions.md:456-471` D-550 · `foundations/decisions.md:14170-14183` D-553 · `foundations/decisions.md:1284-1297` D-554 · `foundations/decisions.md:14185-14196` D-555 · Foundation entries, row 1
- **Model:** strongest — it designs the life of three shared drawing contexts, their loss and their return
- **Risk:** none
- **Checks:** first a failing `npm test -- tests/view/drawings-unit.test.mjs` with a stand-in stage: never more than three contexts over a change of map, of streak and of density; the crop copied from the right place in both sizes; no drawing without a change, out of sight or in a hidden tab; one coming into sight drawn at once; all cells of a row drawn in one frame; loss, return and failure told once · `npx eslint src/browser tests/view/drawings-unit.test.mjs` and `npx prettier --check` over the changed files
- **Depends on:** Slice 2 · Slice 3 · Slice 5 · Slice 6 · Foundation entries, row 1

Read what its *Read* names. Read the passages of the spec and the task below in place of
opening their line ranges; the plan's other sections and the rest of the spec are not yours.

Foundation entries at their current ranges (where they differ from the plan's, these hold):

- D-349: `foundations/decisions.md:12755-12834`
- D-550: `foundations/decisions.md:456-472`
- D-553: `foundations/decisions.md:14188-14202`
- D-554: `foundations/decisions.md:1284-1298`
- D-555: `foundations/decisions.md:14203-14215`
- Foundation entries, row 1, D-600: `foundations/decisions.md:6061-6079`

Earlier commits of this branch changed these files that your *Read* names by ranges of the base; find the passages by name: `foundations/decisions.md`, `src/browser/view/scene-host.ts`, `src/browser/view/scene-timeline.ts`

Your *Read* leaves `guidelines/styleguide-browser-view.md` out on purpose, though the root `AGENTS.md` names it for any file of `browser-view`: the slice changes no look, and the two large guidelines do not fit one slice. The orchestrator accepted this.

Your working directory: `.runs/executor-8/`. Report: `.runs/task-cycles/strona-przegladu-rysunkow/reports/executor-8-report.md`. The report file is the input of the cycle's scripts; where writing it is refused, return the report whole as your answer.

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Strona przeglądu rysunków powstaje i otwiera się jednym poleceniem na komputerze, na którym powstaje gra, jej kopia trafia na lab Mariusza dopiero, gdy Mariusz o nią poprosi albo się na nią zgodzi, a nic z niej ani z wariantów nie wchodzi do tego, co buduje `npm run build`. — D-600
- Settlements to record, row 2 — Strona pokazuje wszystko, co dane gry wskazują scenie, a zmiana, która wprowadza nowy rodzaj rysunku sceny, dokłada go na stronę. — D-600
- Settlements to record, row 4 — Strona rysuje tym samym kodem, którym rysuje scena, więc wariant wygląda na niej tak jak w grze. — D-600

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-600 — what the drawings page is, how it opens, what it shows, what draws it, and that nothing of it is in what `npm run build` writes — D-600

## Passages of the spec and the task

### From `.runs/task-cycles/strona-przegladu-rysunkow/spec.md`, lines 18-51

## Constraints

- **Number of WebGL contexts.** "Chrome and Safari can only use up to 16 WebGL canvases simultaneously" (https://developer.chrome.com/docs/web-platform/webgpu/from-webgl-to-webgpu). Over its limit Chromium loses the oldest context by force (`ForciblyLoseOldestContext` in https://chromium.googlesource.com/chromium/src/+/refs/heads/main/third_party/blink/renderer/modules/webgl/webgl_rendering_context_base.cc). No document with the limit of Chrome on Android was found, so the page is designed to hold three contexts at most.
- The stage draws the whole frame. Blur, fog, shadows and light count in the coordinates of the whole frame, so a stage that drew only a part would give other pixels.
- One instant gives one picture (D-554), and light comes from the tokens (D-553).
- View code names no map, resource, item or archetype (invariant `content-identifiers`); names come from data.
- The server image is built without `.claude/` (`Dockerfile`, `.dockerignore`), so nothing `npm run build` needs may live in the skill `loop2-scene-art`.
- The page takes no file of `assets/fonts/`: a new recipient of them would owe a refusal test of fonts too (D-76).
- `foundation_check.py` reports a part-map pattern that matches no tracked file, so the place of variants holds one tracked file even when no variant waits.

## Decisions

### 1. One canvas draws, many canvases show

A stage draws the whole frame on a canvas that is not in the document. In the same task of the browser, the page copies the crop it needs, pixel for pixel and with no smoothing, onto the plain 2D canvas of that drawing.

- There is one drawing canvas per size, one and two times, so a stage does not make its buffers anew at every drawing. Each keeps one stage open on the landscape of the chosen map; a change of the map opens the stage again.
- Backgrounds, the present ones and variants, are drawn one after another on a third canvas. It is made for one round of drawing and its context is given back after it, as MDN advises for a context one is done with (https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices, "Lose contexts eagerly"). A background is still, so a round comes only at the start, at a change of the streak, of the pixel density or of the layout, and after a loss.
- A drawing is drawn again only when its frame, the map, the streak or the density changes, and only while its canvas is in sight. What comes into sight is drawn at once. Drawings due at one instant are all drawn in one frame of the page, so a slow computer drops frames and never sets variants apart.
- Nothing is drawn in a hidden tab.

Rejected: a WebGL context for each drawing, which passes the limit with the first two characters; one large WebGL canvas under the whole page, cut into windows, which needs the crop in the stage (decision 2) and slips against the page while it scrolls; keeping every drawn frame in memory, some hundreds of megabytes at the density of a phone. Cost if wrong: the page's drawing unit alone; the scene's code is not touched by this choice.

### 2. The crop is taken from the finished picture

The camera, the finish and the size of the stage stay as they are, and the crop is decision 1's copy. Rejected: a crop in the camera, since the blur and the shadows would then have to be told where the crop lies, and the game would carry that code.

- The crop is 160 × 104 scene pixels, down to the lower edge of the frame. At two times it is 320 px wide and fits a page 360 px wide.
- Where a drawing of a group, with 8 scene pixels around it, does not fit, the crop of the whole group grows, up to the frame. A group is one character, creature or thing with its variants, so its drawings stand at equal height in equal crops.
- A figure stands in the clearing, the middle of its frame on the middle of the waiting mage's frame, column 176 of the scene. The lower edge of a character's frame is on the ground line, that of a creature's as many scene pixels below it as its `sink` says.
- The dust has its middle on the same column and its lower edge `SCENE_FIGHT.cloudUp`, 3 scene pixels, above the ground line, the height it has in a scuffle. Its variants have the same middle and the same lower edge.
- A prop and the campfire stand at their place in the data, a variant with the same middle and line. The crop's middle is the drawing's, moved only as far as the frame's edge asks.
- A figure faces as its sheet does. The death of a character is grey; the fallen creature is not, as in the scene.
- A picture is set at whole scene pixels, so the characters keep equal pixels.
### From `.runs/task-cycles/strona-przegladu-rysunkow/spec.md`, lines 97-97

- Where no context can be had, a stage cannot open, fails or loses its context, or a picture does not load, all drawings go and one Polish sentence says that the drawings cannot be shown now. After a regained context they come back. The still picture of the forest is not used.
### From `.runs/task-cycles/strona-przegladu-rysunkow/task.md`, lines 40-41

6. Strona rysuje tym samym kodem, którym rysuje scena, i w obu wielkościach, w jakich scena stoi na ekranie: jeden i dwa razy kadr 336 × 152 px (D-349). Rysunek na stronie wygląda więc tak, jak będzie wyglądał w grze. Postać, zwierzę i rzecz stoją na wycinku krajobrazu, nie w całym kadrze sceny, a obie wielkości widać naraz, bez przełączania. Całe tło, które w większej wielkości nie mieści się na szerokość telefonu, stoi tam tylko w mniejszej, tak jak scena w grze.
7. Na górze strony Mariusz wybiera mapę. Postacie, zwierzęta i rzeczy stoją na jej krajobrazie, w jej świetle i pogodzie, a zmiana wyboru przestawia wszystkie naraz, razem z ich wariantami. Tła wybór mapy nie zmienia: każde stoi w świetle i pogodzie swojej mapy. Dopóki zadanie 3 nie jest scalone, do wyboru jest tylko las w świetle dnia. Obok wyboru mapy stoi przełącznik passy: passa 0 albo passa, o którą prosi warunek mapy; przestawia wszystkie rysunki naraz, tła i warianty też. Po otwarciu strona pokazuje passę 0, czyli początek przejścia. Pełnego złota, które przychodzi z rozwiązaniem mapy, strona nie pokazuje.

## Common to every agent of this cycle

The person who requested the cycle has delegated intermediate choices to the orchestrator. Send your questions to the orchestrator by returning them; never to the human.

**The first argument of every Read, Edit and Write and every `cd` begins with ``. A session of yours may open in the main checkout `the main checkout`, where the same files exist: executors of this cycle have twice edited them there by mistake.**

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
- Another cycle (`krajobrazy-map`) works from commit `62c32fa5` of this branch: never rebase, amend or reset commits up to it. A change of `stage-landscape.ts`, `scene-host.ts`, `stage-light.ts` or `scene-landscape.ts` is named in your report with its commit.
- Other cycles stand on commits of this branch: never rebase, amend or reset any commit already made; a fix is a new commit.

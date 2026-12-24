# Handoff - executor of slice 23

The user who requested this cycle delegated intermediate choices to the orchestrator. Do not ask the human and do not seek approval.

- Worktree (work from its root): `the worktree`, branch `task/walka-cios-po-ciosie`.
- Your method: `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice". Commit by path, message in English. Boundary: your slice; no review, no next slice.
- Report path: `docs/task-cycles/walka-cios-po-ciosie/reports/executor-23-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as a file, with the sections "Unread material" and "Searches not found or unclear" and each check with its command and exit code.
- Your directory for working copies: `.runs/executor-23/`.
- `cycle.md` and the other files of the record directory are not yours to read, save what this handoff names.
- The frozen task is `docs/task-cycles/walka-cios-po-ciosie/task.md` and the reviewed spec `spec.md` beside it; your section names the passages, copied below. The ranges of code in your section were taken before later commits: find the place by its heading or identifier where a range has moved.
- Memory of this computer is nearly full. Before any test or build at least 5 GB must be free; tests at most 2 processes at once (`--test-concurrency=2`). `npm run build` and `npm run typecheck` run in the background outside the shared queue, when at least 5 GB is free; this holds over the words of your section that send them through the queue. `tests/quality`, `npm ci`, stryker and larger batches of tests go through the queue: `python the shared queue script of the main checkout -- <command>`, which runs three commands at once in the order they arrived. Never the full gate `npm test` without a file. A browser: one at a time, headless, only with at least 6 GB free. Other worktrees are read-only.
- A wait for the queue is not the run of the check: the run starts when the queue prints `heavy: start`, and the limit of 30 minutes counts from there.
- Where you write into `src/browser/sim/`, run `python the shared queue script of the main checkout -- npm test -- tests/invariants/test_simulation_isolation.py` too: a name of a host global there, even as a type parameter, fails it.

## Your section of the plan, word for word

### Slice 23 — the camera in the timeline, the icon and the badge

- **Goal:** What the scene shows carries the rectangle of `src/browser/view/scene-closer-view.ts`, and the stage gets it. The icon of a gathering flies between places turned into the frame through the view at each instant, so it leaves the prop and reaches the character where they are seen, at its own size. The badge stands at its usual place and only while the view is the usual one (Foundation entries, row 17): no badge stands while the camera goes back from a fight, at most 400 ms. The plaques of a discovery keep their places of the frame, and the frost does not move. At a stop the camera goes back on the time of the moment together with its effect (Foundation entries, row 10), and the effect of a stop lasts at least the 400 ms of the return, also at a discovery with no plaque; „Wznów” before that lets it go on from where it is. A stop drawn again on its last image has the usual view. The scene says it moves while the view does. No reading gives a fight yet, so the game does not change; Slice 24 does and takes the walk for To do 7. `scene-timeline.ts` is at the limit of 800 lines a file may have; where the part moved out by slice 21 leaves no room, move more out the same way.
- **Change:** `src/browser/view/scene-timeline.ts` · `src/browser/view/scene-host.ts` · `tests/view/scene-timeline-view.test.mjs` · a new file of `src/browser/view/` for the part moved out of `scene-timeline.ts` · `guidelines/coding-browser-module.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `docs/task-cycles/walka-cios-po-ciosie/task.md:59-66` To do 7 · `docs/task-cycles/walka-cios-po-ciosie/spec.md:168-179` choice 8 · `docs/task-cycles/walka-cios-po-ciosie/spec.md:157-166` choice 7, When and How fast · `src/browser/view/scene-memory.ts` · `tests/view/scene-timeline-fixture.mjs` · `foundations/decisions.md:14040-14078` D-320 · `foundations/decisions.md:14101-14172` D-322 · and, made by earlier slices of this change, each whole: src/browser/view/scene-closer-view.ts
- **Model:** same — the orchestrator of this cycle works on Sonnet, so a class below it would be Haiku, too weak for these slices and their reading
- **Risk:** none
- **Checks:** first the failing `tests/view/scene-timeline-view.test.mjs`: the way there and back at 1× and 16×, a fight that ends on the way, a discovery with no plaque, „Wznów” in the return, the flight seen through the view, the badge absent until the view is back, and no rectangle under reduced motion; `python the shared queue script of the main checkout -- npm run typecheck`; `python the shared queue script of the main checkout -- npm run build`; `node --test --test-concurrency=2 tests/view/scene-timeline-view.test.mjs tests/view/scene-timeline.test.mjs tests/view/scene-timeline-effects.test.mjs tests/view/scene-timeline-moments.test.mjs tests/view/scene-host.test.mjs tests/view/scene-host-page.test.mjs tests/view/scene-badge-words.test.mjs`; `python the shared queue script of the main checkout -- npm test -- tests/quality/test_function_and_file_size.py`; `python -B .the-way/elements/common/foundation_check.py`. **Limits, for every command here:** before any test or build at least 5 GB of memory is free; tests run at most 2 processes at once; `tests/quality`, typecheck, build and `npm ci` always run in the background through the shared queue `python the shared queue script of the main checkout -- <command>`; the full gate, `npm test` with no file, is not run, since CI on the request is the gate; a browser runs one at a time, headless, only with at least 6 GB free, and a check left out for memory is reported as left out.
- **Depends on:** Slice 22 · Slice 18 · Foundation entries, rows 10 and 17

## Current ranges of the foundation entries (these hold over the plan's)

- D-320: `foundations/decisions.md:14023-14063`
- D-322: `foundations/decisions.md:14085-14156`

## Entries written for the plan's Foundation entries rows

- Foundation entries, row 10: D-322 in `foundations/decisions.md`, read whole by its heading
- Foundation entries, row 17: D-320 in `foundations/decisions.md`, read whole by its heading

## Passages of the task and the spec, word for word

### task.md:59-66

7. Kamera podchodzi w walce bliżej, najwyżej 1,28 raza, i wraca, gdy walka się kończy.
   - Podchodzi i wraca płynnie, w tym samym czasie zegarowym przy każdym tempie. Gdy walka kończy się, zanim kamera dojdzie, zawraca z miejsca, w którym jest.
   - Zbliżając się, przesuwa się ku środkowi między obiema stronami walki, w granicach sceny.
   - Po wczytaniu gry albo powrocie na ekran w trakcie walki stoi od razu blisko.
   - Gdy atak jest odkryciem, rusza dopiero po „Wznów”.
   - Gdy walka kończy się śmiercią, odkryciem albo rozwiązaniem mapy, wraca razem z efektem tej chwili, a ostatni obraz jest ze zwykłej odległości (Q3). Tak samo, gdy taka chwila przychodzi tuż po walce i zastaje kamerę w drodze.
   - Obie strony walki mieszczą się w kadrze w całości, także przy obszarze strony szerokim na 360 px, i nic z krajobrazu ich nie zasłania, na żadnej mapie z napaściami.
   - Szron i plakietka nad głową nie ruszają się z kamerą. Obraz się nie trzęsie.

### spec.md:168-179

### 8. The flying icon follows, the badge waits

- **The icon of a gathering** keeps its own size and flies between places of the scene. Its place is turned into a place of the frame through the view at each instant, so it leaves the prop and reaches the character where they are seen.
- **The badge** stands at its usual place over the head, and only while the view is the usual one. No badge stands in a fight (D-320), so this adds only its absence in the return, at most 400 ms; it appears where the camera has come back. A player's pause in those 400 ms holds the scene without it.
- **The plaques** of a discovery keep their places of the frame.

Rejected for the badge:

- *Following the head at its own size.* It would move with the camera, which the task and the wording for D-349 exclude.
- *Standing at its usual place through the return.* The head is then up to about 33 px beside it and 14 px higher, so the badge covers the face of a character or stands beside it.

If wrong: one condition; the badge follows by the same turning of places the icon has.

### spec.md:157-166

If wrong: the rectangle is the only thing the rest knows, so a nearer camera can replace it inside the stage.

**When.** One rule: the view is close while a fight is under way and time is going or the player's pause holds it; else it is the usual one. From this follow the approach at „Wznów” after an attack that is a discovery, the return with the effect of a discovery, a death or a completion, also one just after a fight, and a discovery in the middle of a fight, at which it goes back and comes again.

**How fast.** Every move of the view takes **400 ms of real time** at every pace, starting and ending slowly. It begins from the rectangle that is seen at that moment, so a fight that ends early, or another that begins elsewhere before the return ends, makes no jump. Starting value; judged in the built game at 1× and 16× beside 300 and 600 ms, by whether the eye keeps the two figures.

- A move runs on scene time while time goes, stands in the player's pause, and runs on the time of the moment at a stop. A stop's effect lasts at least as long as the return, also at a discovery with no plaque. „Wznów” before the return ends lets it go on from where it is; where a fight is under way it turns round there.
- After a load or a return to the screen in a fight the view is close at once. Where a stop is drawn again at its last image, and under reduced motion, it is the usual one.

**What follows the view.** The landscape, the figures, the light, the shadows, the grains and the bands of the weather are in the scene and follow it by themselves. Two things count in lines of the canvas and are told the view: the line above which the picture is blurred, which would otherwise reach the figures' heads, and the line and the edges by which heat bends the landscape. The frost and the specks are drawn on the finished picture and stay. Figures are set on whole pixels of the canvas through the view. Where the scene cannot be drawn and the still picture stands, the view is the usual one.


## Since the merge of `main` (the gathering task): where your section no longer fits the code

- **Slice 23:** `flightOf` has another signature, and the end of the flight moves with the character on a round. The change to the view comes after that.

## Working copies (copied from the cycle's rules)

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


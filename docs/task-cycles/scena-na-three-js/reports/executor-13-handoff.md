# Handoff: executor of slice 13 — task "Scena na three.js"

You make one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the cycle; questions go to the orchestrator, never to a human.

- Worktree (work from its root): 
- Method: `.the-way/task-cycle/change/SKILL.md` — your variant is "a slice, or the retry of a slice". Read it whole, and a file it names only when the step or variant that names it comes.
- Frozen task `.runs/task-cycles/scena-na-three-js/task.md`, spec `spec.md` and plan `plan.md` beside it: read of them what your section's *Read* names (copied below) and no more than you need.
- Slice base: 22f15f85, branch task/scena-na-three-js. Task base: 32172129.
- Report: `.runs/task-cycles/scena-na-three-js/reports/executor-13-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/executor-13/`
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

### Slice 13 — the set of pictures, loaded whole with one retry

- **Goal:** `src/browser/view/scene-pictures.ts` loads the scene's one set of pictures — the figures of both archetypes, all creatures, props, both flames, dust, trees and snow, from the data of the scene and of the landscape, the still picture not among them — and tells whoever made it when the set is loaded or has failed. When every request of the first try has ended and some failed, it waits 3 seconds and asks once more for the missing ones only; a second failure ends the try. A new try, which the host asks for at the next entry of the screen, does the same and keeps what has loaded; a call while a try runs starts no second one. The loader of one picture and the timers are arguments of its factory, so the tests, written first in `tests/view/scene-pictures.test.mjs`, draw and fetch nothing.
- **Change:** `src/browser/view/scene-pictures.ts` · `tests/view/scene-pictures.test.mjs` · `guidelines/coding-browser-module.md`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `src/browser/sim/data/scene.ts` · `.runs/task-cycles/scena-na-three-js/spec.md:249-303` When the scene is not drawn · `.runs/task-cycles/scena-na-three-js/task.md:56-59` To do, item 13 · Foundation entries, row 3
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-pictures.test.mjs` · `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change* · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 7 · Foundation entries, row 3

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 5 — Zanim obrazki sceny się wczytają, w jej miejscu stoi nieruchomy obraz krajobrazu, bez zdania. — D-552
- Settlements to record, row 7 — Gdy obrazki sceny się nie wczytają, gra raz ponawia pobranie brakujących, potem pokazuje nieruchomy obraz krajobrazu ze zdaniem jak przy przeglądarce, która nie rysuje, i próbuje znowu przy następnym wejściu na ekran wyprawy. — D-552

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — What stands in the place of the scene until its pictures have loaded? — D-552

## Current ranges, where they differ from the plan's

none: the plan's ranges hold

## Foundation entries of your *Read*

- row 3: D-552, `foundations/decisions.md:14098-14114`

## Passages of the task, spec and plan your *Read* names, word for word

#### `.runs/task-cycles/scena-na-three-js/spec.md` lines 249-303 — When the scene is not drawn

### 6. When the scene is not drawn

The place of the scene is in one of three conditions:

| Condition | Player sees |
|---|---|
| *drawn* | the canvas with its page elements |
| *waiting* — pictures are loading or being retried | the still picture, no sentence |
| *not drawn* — the browser cannot draw, the pictures failed, or the scene's code failed | the still picture and „Nie da się teraz pokazać animacji, ale gra działa dalej.” |

*Not drawn* wins over *waiting*: the canvas is tried at the first entry, before the pictures are loaded, so a browser without WebGL gets the sentence at once. The sentence stands under the picture, above „Teraz” and „Potem”, on the solid `panel` of that card, in `text-secondary`, outside the hidden part of the scene, so a screen reader reads it. Nothing lies on the still picture.

**Pictures.** One set, loaded whole at the first entry of the run screen: figures of both archetypes, all creatures, props, both flames, dust, trees and ground. The set does not depend on the map, so a picture is never missing in the middle of a map run. The badge, the plaques and the flying icon show their icons as the rest of the page does, and these are not in the set.

- When every request of the first try has ended and some failed, the game waits **3 seconds** and asks once more for the missing ones only. If any fails again, the condition is *not drawn*.
- At the next entry of the run screen the game tries again, with the same single retry, and shows *waiting* meanwhile. Closing the end-of-run window is not an entry.
- Leaving the screen does not stop the loading. An entry during it starts no second one.
- Three seconds: one second is shorter than many losses of signal on a phone, and ten would hide the sentence for long from a player whose connection is cut. The player loses nothing by waiting, since no sentence stands.

**Losing and regaining.**

- *No WebGL at the start.* The host asks the canvas for a WebGL 2 context itself and hands it to the library, so its absence is an answer and not an exception. It tries again at each entry. A software renderer counts as able to draw.
- *Context lost.* The condition becomes *not drawn* at once. When the context comes back, the host draws the current moment and the condition becomes *drawn*. If it is still lost at the next entry, the host releases the canvas and makes a new one.
- *Failure of the scene's own code.* Every call into the scene's code from the host is guarded: computing the description, opening, drawing, resizing. A shader that does not compile counts too, because the library only reports it and does not throw. The host stops the loop, releases the stage and does not try again until the next entry.
- When two causes hold, the scene returns only when both are gone.

**Line in the console.** Each change into *not drawn* writes one line of plain text in the form of the game's other lines: `scene-not-drawn kind=… code=… place=…`. The code is one of `webgl-unavailable`, `context-lost`, `pictures-missing`, `scene-error`; the kind is the name of the error where there is one, else `none`. No message and no stack. A second cause during the same condition writes nothing. The library's messages of level `log` are dropped, so its own "Context Lost." does not double the line; its warnings and errors stay.

**End-of-run window.** The host tells the screen that the effect has ended:

- when the effect's time is over;
- at once, when a death or a completion begins while the scene is not *drawn* or stands under reduced motion;
- at once, when during the effect the scene is hidden (decision 3), stops being drawn or gets reduced motion.

From then on the moment counts as played, so a scene that comes back shows its last image and never replays it.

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

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 56-59 — To do, item 13

13. Zanim obrazki sceny się wczytają, w jej miejscu stoi ten sam nieruchomy obraz, bez zdania. Las nie przesuwa się, gdy scena go zastępuje, a gracz nigdy nie widzi pustego miejsca.
    - Gdy któryś obrazek się nie wczyta, gra raz ponawia pobranie brakujących. Dopóki to trwa, zdania nie ma.
    - Gdy i to się nie uda, gracz widzi to, co w punkcie 11: nieruchomy las i zdanie, a w konsoli zostaje wiersz. Przy następnym wejściu na ekran wyprawy gra próbuje wczytać obrazki jeszcze raz.
    - Gdy obrazki są już wczytane, po powrocie na ekran wyprawy od razu stoi scena; nieruchomy obraz nie miga.


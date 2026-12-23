# Handoff: executor of slice 20 — task "Scena na three.js"

You make one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the cycle; questions go to the orchestrator, never to a human.

- Worktree (work from its root): 
- Method: `.the-way/task-cycle/change/SKILL.md` — your variant is "a slice, or the retry of a slice". Read it whole, and a file it names only when the step or variant that names it comes.
- Frozen task `.runs/task-cycles/scena-na-three-js/task.md`, spec `spec.md` and plan `plan.md` beside it: read of them what your section's *Read* names (copied below) and no more than you need.
- Slice base: 2a1f2da8, branch task/scena-na-three-js. Task base: 32172129.
- Report: `.runs/task-cycles/scena-na-three-js/reports/executor-20-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/executor-20/`
- You do not read `cycle.md` or other files of the record directory beyond those named here.

This slice's *Change* alters what a user sees and you walk through it: the walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives. The limits below on checks do not hold back the walk or its browser.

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

### Slice 20 — the run screen shows the new scene and the old one is deleted

- **Goal:** The world area places the component `scene-view.tsx` (Slice 17) with the host the run screen holds (Slice 19); `scene.tsx`, `scene-otulina.tsx` and `scene-archetype-figure.tsx` are deleted, and `scene-sheet.tsx` keeps only what Siedziba and Postać use. The drawing side cannot draw before Slice 27, so the running game shows the still picture and the sentence on every map; the map run goes on and the end-of-run window opens at once. The walk of this slice covers that, and takes over from Slice 17 the requirements To do, item 11, that nothing lies on the still picture and the sentence stands under it, and To do, item 13, that the place is never empty, at both sizes, with one line in the console. It leaves these test files failing: `tests/view/end-window-game.test.mjs`, which Slice 21 makes pass, `tests/view/run-screen.test.mjs`, which Slice 22 makes pass, and `tests/view/world-area.test.mjs`, `tests/view/world-look.test.mjs` and `tests/view/now-frame.test.mjs`, which Slice 23 makes pass; no expectation of theirs is weakened here. Where the styleguide's section "The screen of a map run" still gives the scene to CSS or its judging to the human, the spec holds; Slice 34 rewrites that section. From slice 19: add a case in `tests/view/scene-host-page.test.mjs` that fails when the game view has the host read a result before the screen state takes it; today no test would catch that swap.
- **Change:** `src/browser/view/world-area.tsx` · `src/browser/view/run-screen.tsx` · `src/browser/view/scene.tsx` · `src/browser/view/scene-otulina.tsx` · `src/browser/view/scene-archetype-figure.tsx` · `src/browser/view/scene-sheet.tsx` · `guidelines/coding-browser-module.md` · `tests/view/scene-host-page.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `.claude/skills/loop2-play/SKILL.md` · `.runs/task-cycles/scena-na-three-js/task.md:49-54` To do, item 11 · `.runs/task-cycles/scena-na-three-js/task.md:56-59` To do, item 13 · `.runs/task-cycles/scena-na-three-js/task.md:64-64` To do, item 16 · `.runs/task-cycles/scena-na-three-js/spec.md:183-192` Units and files, the interfaces and what goes · Foundation entries, rows 2, 3 and 6
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change* · `npm test -- tests/view/scene-view.test.mjs` · `npm test -- tests/view/camp-picture.test.mjs` · `npm test -- tests/view/character-screen.test.mjs` · `npm test -- tests/view/headquarters-screen.test.mjs` · `npm test -- tests/view/tutorial-first-run-steps.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slices 17, 18 and 19 · Foundation entries, rows 2, 3 and 6

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 5 — Zanim obrazki sceny się wczytają, w jej miejscu stoi nieruchomy obraz krajobrazu, bez zdania. — D-552
- Settlements to record, row 7 — Gdy obrazki sceny się nie wczytają, gra raz ponawia pobranie brakujących, potem pokazuje nieruchomy obraz krajobrazu ze zdaniem jak przy przeglądarce, która nie rysuje, i próbuje znowu przy następnym wejściu na ekran wyprawy. — D-552

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — What does the player see where the browser cannot draw the scene? — D-551
- Foundation entries, row 3 — What stands in the place of the scene until its pictures have loaded? — D-552
- Foundation entries, row 6 — D-04 — D-04

## Current ranges, where they differ from the plan's

none: the plan's ranges hold

## Foundation entries of your *Read*

- row 2: D-551, `foundations/decisions.md:14085-14101`
- row 3: D-552, `foundations/decisions.md:14102-14118`
- row 6: D-04, `foundations/decisions.md:59-200`

## Passages of the task, spec and plan your *Read* names, word for word

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 49-54 — To do, item 11

11. Gdy przeglądarka nie umie narysować sceny albo przestaje umieć w trakcie wyprawy, wyprawa idzie dalej. W miejscu sceny stoi nieruchomy obraz lasu, a pod nim, na jednolitym tle, zdanie „Nie da się teraz pokazać animacji, ale gra działa dalej.”.
    - Na nieruchomym obrazie nic nie leży: ani plakietki, ani szron, ani szarość pauzy, ani chłodna warstwa. Stan wyprawy gracz czyta z reszty ekranu.
    - Gdy przeglądarka znów może rysować, scena wraca sama i pokazuje bieżącą chwilę wyprawy.
    - Błąd w kodzie samej sceny, przy starcie albo w trakcie rysowania, kończy się tak samo i nie psuje reszty ekranu. Scena nie ponawia wtedy próby co klatkę, tylko przy następnym wejściu na ekran wyprawy.
    - Każde przejście w ten stan zostawia jeden wiersz w konsoli przeglądarki, z przyczyną i bez danych gracza (reguła „Hiding a failure” w `guidelines/coding.md`, D-252).
    - Przeglądarka, która rysuje bez karty graficznej, dalej umie rysować, więc gracz dostaje w niej scenę.

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 56-59 — To do, item 13

13. Zanim obrazki sceny się wczytają, w jej miejscu stoi ten sam nieruchomy obraz, bez zdania. Las nie przesuwa się, gdy scena go zastępuje, a gracz nigdy nie widzi pustego miejsca.
    - Gdy któryś obrazek się nie wczyta, gra raz ponawia pobranie brakujących. Dopóki to trwa, zdania nie ma.
    - Gdy i to się nie uda, gracz widzi to, co w punkcie 11: nieruchomy las i zdanie, a w konsoli zostaje wiersz. Przy następnym wejściu na ekran wyprawy gra próbuje wczytać obrazki jeszcze raz.
    - Gdy obrazki są już wczytane, po powrocie na ekran wyprawy od razu stoi scena; nieruchomy obraz nie miga.

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 64-64 — To do, item 16

16. Stara scena znika z kodu: jej elementy, reguły i animacje CSS oraz testy, które sprawdzają je zamiast wymagania. Nowa scena nie opiera się na żadnym ukrytym elemencie starej (w próbie takie elementy mówiły, kiedy kończy się dojście i chwila). Zostaje to, czego używają inne miejsca: animacja klatek w pasku Siedziby i na ekranie Postać, obrazki postaci na kartach i wiersz ciała.

#### `.runs/task-cycles/scena-na-three-js/spec.md` lines 183-192 — Units and files, the interfaces and what goes

Interfaces that matter between them:

- *Host for the screen:* told that the run screen was entered or left and whether the window covers it; given each game state with its events; gives a snapshot that components subscribe to (drawn, waiting, or not drawn); calls back when the effect of a moment has ended.
- *Stage for the host:* receives a complete description each time and keeps no knowledge of the game; the host never touches an object of three.js.
- The component passes each reading to the host in a layout effect, not while rendering, so an error of the scene's code cannot reach React.
- `run-screen-state.ts` keeps its rule of waiting. The host answers it in every condition (decision 6), so it does not need to know whether the scene draws.

What goes: today's `scene.tsx`, `scene-otulina.tsx`, `scene-archetype-figure.tsx`, their CSS rules and keyframes. What stays because others use it: the frames of `styles.css` for Siedziba and Postać, the parts of `scene-sheet.tsx` those screens use, the attributes the body row reads. The names of the files may change in the plan; the division may not.

Rejected:


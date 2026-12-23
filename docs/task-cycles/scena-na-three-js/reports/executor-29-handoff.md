# Handoff: executor of slice 29 — task "Scena na three.js"

You make one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the cycle; questions go to the orchestrator, never to a human.

- Worktree (work from its root): 
- Method: `.the-way/task-cycle/change/SKILL.md` — your variant is "a slice, or the retry of a slice". Read it whole, and a file it names only when the step or variant that names it comes.
- Frozen task `.runs/task-cycles/scena-na-three-js/task.md`, spec `spec.md` and plan `plan.md` beside it: read of them what your section's *Read* names (copied below) and no more than you need.
- Slice base: f349cc7d, branch task/scena-na-three-js. Task base: 32172129.
- Report: `.runs/task-cycles/scena-na-three-js/reports/executor-29-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/executor-29/`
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

### Slice 29 — the stage draws figures, creatures, fire, props and effects

- **Goal:** `src/browser/view/stage-things.ts` draws the timeline's ordered list of things as cards: props, fire, dust, creature, met archetype, glow of Otulina, the character, cloud of the scuffle, always in that order and never tested for depth against a tree, so no tree covers any of them at any far scale. Every card has today's place, size and equal pixels: a prop on a line farther than 136 is enlarged so that it takes today's place, and the place of a moving figure is rounded to whole pixels of the canvas in each frame. Mirroring, frames and the grey `grayscale(1) brightness(0.55)` of a dead character and an extinguished fire give what CSS gave, the grey before the light. The glow of Otulina has today's two bands of whole scene pixels and today's tokens. The walk goes through the acts of the scene, both archetypes and both sizes, with the clock held where a picture is compared: standing, each walk and a turn on the way, bending at each prop, crafting and an action the scene does not know, the flight and the dust, a wolf, a bear and a fox running in, scuffling, falling and running off, the met craftsman, a death, a pause. One picture of a still moment is laid over the same moment of the game at 32172129 to show that places and sizes agree. The walk is made in a browser that draws with the graphics card, proved by the renderer name read from the game's own canvas and by the still picture being absent; SwiftShader, llvmpipe and Microsoft Basic Render Driver are no proof, and without such a browser the slice returns with the look unchecked. The trial's drawing code is `(the trial's worktree)/src/browser/view/stage.ts`, outside the repository: look only, change nothing there, and take nothing the task's list of what not to carry over names. The sentence that the scene draws no further frames stands in D-555, not in D-316.
- **Change:** `src/browser/view/stage-things.ts` · `src/browser/view/stage.ts` · `guidelines/coding-browser-module.md`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `.claude/skills/loop2-play/SKILL.md` · `.claude/skills/loop2-scene-art/SKILL.md` · `.runs/task-cycles/scena-na-three-js/spec.md:53-83` What the canvas draws, and what stays a page element · `.runs/task-cycles/scena-na-three-js/spec.md:230-232` Equal pixels · `.runs/task-cycles/scena-na-three-js/task.md:28-42` To do, items 2 to 4 · `foundations/decisions.md:13440-13581` D-316 · `foundations/decisions.md:12642-12709` D-349 · `src/browser/run-screen.css:1536-1735` the glow of Otulina, deleted by Slice 24: read it with git show of that file at 32172129 · Foundation entries, rows 9, 10 and 11
- **Model:** strongest — equal pixels under a perspective camera, and an order of drawing no depth test may break
- **Risk:** none
- **Checks:** `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change* · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm test -- tests/view/scene-timeline.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 27 · Foundation entries, rows 9, 10 and 11

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 6 — Gdy czas stoi, a nic się na scenie nie zmienia, i gdy sceny nie widać, scena nie rysuje kolejnych klatek. — D-555

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 9 — D-315 — D-315
- Foundation entries, row 10 — D-316 — D-316 — D-555
- Foundation entries, row 11 — D-349 — D-349

## Current ranges, where they differ from the plan's

- `foundations/decisions.md:13553-13696` D-316 (the plan gives 13440-13581)
- `foundations/decisions.md:12738-12820` D-349 (the plan gives 12642-12709)
- `src/browser/run-screen.css:1329-1337` the glow of Otulina, deleted by Slice 24: read it with git show of that file at 32172129 (the plan gives 1536-1735)

## Foundation entries of your *Read*

- row 9: D-315, `foundations/decisions.md:13514-13552`
- row 10: D-316, `foundations/decisions.md:13553-13696`
- row 10: D-555, `foundations/decisions.md:14202-14216`
- row 11: D-349, `foundations/decisions.md:12738-12820`

## Passages of the task, spec and plan your *Read* names, word for word

#### `.runs/task-cycles/scena-na-three-js/spec.md` lines 53-83 — What the canvas draws, and what stays a page element

### 1. What the canvas draws, and what stays a page element

The canvas draws everything except the badge over the head, the plaques of a discovery and the flying icon on its plaque. These three stay page elements above it, because they carry words or icons of their own size, a solid `panel` background and roles of the styleguide, and because the light must not touch them.

Order from the bottom:

1. sky, ground, then trees from the farthest to the nearest, with their shadows;
2. props, fire, dust of a miss, creature, met archetype, glow of Otulina, the character, cloud of the scuffle;
3. fog, glow of bright places and blur of the top, which work on 1 and 2;
4. tint of the streak;
5. cold layer;
6. frost, then specks, drawn sharp in their own colours;
7. page elements: the flying icon, the plaques of a discovery, then the badge.

Rules:

- The things of group 2 are drawn in this fixed order and never tested for depth against a tree. No tree can therefore cover a figure, the fire or a prop, whatever the scale of far things.
- The **flying icon on its plaque stays a page element**, as D-43 and D-365 have it: a mask in `text-strong` on `panel`, 24 CSS px at both sizes of the scene, outside the light and the tint. The day's advisor ruled this for Mariusz on 2026-12-23. To do 7 and the wording of D-315 name four things outside the light, so this is a fifth, taken knowingly; the request names it.
- The grey of a pause is one CSS filter, `grayscale(1) brightness(0.5)`, on the element that holds the canvas and the page elements, so it covers the badge as today. It is never set while the still picture stands.
- The grey of a dead character and of an extinguished fire, `grayscale(1) brightness(0.55)`, is applied to the pixels of their pictures before the light, with the result CSS gives.
- The root of the scene keeps `aria-hidden` and `data-standing` in every condition, also while the still picture stands, because the filling of the bar „Teraz” reads `data-standing`.
- The badge, the plaques and the flying icon get their place and opacity from the same description as the canvas, written in the same frame, as percentages of the frame. None is moved by a CSS animation. A clock held from outside stops timers and frames of the page, not CSS animations, so a plaque moved by CSS would differ between two screenshots of one moment.
- The bar in the badge keeps today's smooth filling between readings, and it jumps under reduced motion. It has filled 200 ms after the last reading, so a held clock leaves it still; a screenshot is taken after that.

Rejected:

- *Everything on the canvas, words too* — text would lose the browser's rendering and the styleguide's checks, and the small size would need a second typesetting.
- *The flying icon on the canvas* — it would lie under the light, but it would break D-43 and D-365 and their tests.
- *Frost and specks as page elements* — nearer to today's code, but they are parts of the picture on its grid of pixels, and the page would hold dozens of moving elements.

Cost if wrong: moving one element between the canvas and the page touches one drawing file and one component. The description of what is shown stays.

#### `.runs/task-cycles/scena-na-three-js/spec.md` lines 230-232 — Equal pixels

No requirement had to be bent for this look. `SCENE_MOMENTS` is adjusted to meet 5 and 6. The number, colours by role and timing of the specks stay.

**Equal pixels.** A prop stands on a line above 136 and thus farther away, and its card is enlarged so that it takes today's place and size. The place of a moving figure is rounded to whole pixels of the canvas in each frame. The canvas has CSS size × density of the screen pixels, so at a whole density every pixel of a figure is equal. At a fractional density, such as 1.25, pixels are uneven today too, and this spec does not change that.

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 28-42 — To do, items 2 to 4

2. Nowa scena pokazuje wszystko, co pokazuje dzisiejsza, tymi samymi obrazkami postaci, zwierząt, ogniska i rzeczy, w tych samych miejscach i czasach:
   - postać (mag i rzemieślnik) stoi, idzie do miejsca czynności, schyla się przy zbieraniu i obchodzie, zwrócona do rekwizytu (D-318, D-319, D-364, D-540);
   - patyki, krzak jagód i mech stoją zawsze, a ognisko, gdy stoi na kafelku postaci: z pełnym płomieniem, z mniejszym przez ostatnie 20 minut albo wygasłe (D-316, D-373);
   - lot ikony po udanym zbieraniu i obłok kurzu po chybieniu (D-365, D-366, D-367);
   - zwierzę wbiega, szamoce się z postacią w obłoku kurzu, pada, odbiega albo zostaje przy postaci (D-316);
   - spotkana postać archetypu stoi przy odkryciu i odbiega po „Wznów” (D-316, D-322);
   - poświata Otuliny, szron na brzegach i plakietka nad głową ze słowami i paskiem (D-316, D-372, D-320);
   - pauza, odkrycie, śmierć (z chłodną warstwą po śmierci z zimna) i rozwiązanie mapy, z ostatnim obrazem chwili od razu po powrocie na ekran, przeładowaniu i wczytaniu (D-322, D-317).
3. Czynność, której scena nie zna, pokazuje tak, jak dziś pokazuje podobną: przy „Wytwórz” postać stoi tam, gdzie stała, a przy czynności na ognisku idzie do ogniska. Scena nie wywraca się na niej i nie zostaje pusta. Czynność, którą projekt 3 wprowadzi przed scaleniem tego zadania, ma w nowej scenie obraz, który miała w starej.
4. Las stoi w scenie w perspektywie, jak w próbie: drzewa osobno, bliżej i dalej, a dalsze są mniejsze. Zostają też pozostałe cechy próby: mgła gęstniejąca z odległością, cienie, poświata jasnych miejsc i rozmycie górnej części obrazu.
   - Drzewa to wszystkie sześć obrazków paczki Pixel Crawler, z których złożony jest dzisiejszy `assets/sprites/forest-scene.png`, razem z małym ośnieżonym drzewkiem; pliki podaje *Context*.
   - Podłoże to powtarzany kafelek śniegu, ten sam co w dzisiejszym obrazku. Ogień też jest z plików, nie rysowany kodem jak w próbie (D-271).
   - Postacie, zwierzęta, ognisko i rekwizyty mają równe piksele i ten sam rozmiar co dziś (D-349).
   - Żadne drzewo nie zasłania postaci, zwierzęcia, spotkanej postaci, ogniska ani rekwizytu, w żadnym z dwóch rozmiarów i przy przyciętych bokach.
   - Las wygląda tak samo przy każdym otwarciu gry: scena niczego nie losuje za każdym razem inaczej.


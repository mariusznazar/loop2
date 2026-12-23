# Handoff: reviewer of slice 30 — task "Scena na three.js"

You review one slice of a the-way task cycle; you did not make it. Questions go to the orchestrator, never to a human.

- Worktree (work from its root): 
- Method: `.the-way/task-cycle/review/SKILL.md` — read it whole; you review a planned slice. Read a file it names only when the step or variant that names it comes. You are read-only.
- Range to review: 92ffb59b..435e07cc (slice 30). Task base 32172129.
- Risk the slice is marked with: trust boundary — `assets/sprites/**`, where the sky's colour changes the still picture. Check crafted input and what comes in at that boundary.
- The executor's report: `.runs/task-cycles/scena-na-three-js/reports/executor-30-report.md`.
- Report: `.runs/task-cycles/scena-na-three-js/reports/review-30-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/review-30/`
- You do not read `cycle.md` or other files of the record directory beyond those named here.
- The section of the plan below is what the executor got; its *Read* is your selection too.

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

### Slice 30 — the light of the scene: day, fire, shadows and fog

- **Goal:** `src/browser/view/stage-light.ts` puts the light on: daylight from above and from the side on everything the canvas draws, the glow of Otulina among it; the burning fire warms what stands near, less with the small flame, an extinguished one gives no light, and the picture of the burning fire does not darken; trees and figures throw shadows on the snow; fog begins at the distance of the ground of the farthest prop or fire, taken from the data, today line 122, and thickens from there into the colour of the sky. Colours and strengths come from the tokens of Slice 14 through `scene-look.ts`; the direction of the sun, the range of the fire and the kind of shadow are geometry and stand in the code. The tokens are tuned on screenshots, each value's source brought to what was judged. No darkened corners. A change of `--scene-sky` or of the forest runs `npm run build` and `node scripts/forest-scene.mjs` and commits its output, `assets/sprites/forest-scene.png`, which is never edited by hand. The walk looks at day, full flame, small flame and extinguished fire, a figure near and far from the fire, at both sizes and at *equal* scale. The walk is made in a browser that draws with the graphics card, proved by the renderer name read from the game's own canvas and by the still picture being absent; SwiftShader, llvmpipe and Microsoft Basic Render Driver are no proof, and without such a browser the slice returns with the look unchecked. The trial's drawing code is `(the trial's worktree)/src/browser/view/stage.ts`, outside the repository: look only, change nothing there, and take nothing the task's list of what not to carry over names. From slice 29: the glow of Otulina is mixed in the canvas's own colour values; if the scene is first drawn into a buffer of linear light, it must still look the same. What reaches below line 136 (bear, fox, dust) stands in the plane of the characters; feet, not the sheet's edge, count for the light.
- **Change:** `src/browser/view/stage-light.ts` · `src/browser/view/stage.ts` · `src/browser/view/stage-landscape.ts` · `src/browser/view/stage-things.ts` · `src/browser/tokens.css` · `assets/sprites/forest-scene.png` · `guidelines/coding-browser-module.md`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `.claude/skills/loop2-play/SKILL.md` · `.runs/task-cycles/scena-na-three-js/spec.md:305-341` Light and colour · `.runs/task-cycles/scena-na-three-js/task.md:37-42` To do, item 4 · `.runs/task-cycles/scena-na-three-js/task.md:45-45` To do, item 7 · `.runs/task-cycles/scena-na-three-js/task.md:47-47` To do, item 9 · `src/browser/tokens.css:206-222` the tokens of the scene · `foundations/invariants.md:507-515` design-token-sources · Foundation entries, rows 4, 9 and 12
- **Model:** strongest — it designs how light, shadow and fog fall on flat pictures without moving a pixel
- **Risk:** trust boundary — `assets/sprites/**`, where the sky's colour changes the still picture
- **Checks:** `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change* · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm test -- tests/invariants/test_design_token_sources.py` · `npm test -- tests/view/scene-look.test.mjs` · `npm test -- tests/forest-scene.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 29 · Foundation entries, rows 4, 9 and 12

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Kolory i siła światła sceny stoją w pliku tokenów; dane gry nie podają koloru. — D-553

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 4 — Where do the colours and strengths of the scene's light stand? — D-553
- Foundation entries, row 9 — D-315 — D-315
- Foundation entries, row 12 — D-415 — D-415

## Current ranges, where they differ from the plan's

- `src/browser/tokens.css:206-238` the tokens of the scene (the plan gives 206-222)
- `foundations/invariants.md:507-516` design-token-sources (the plan gives 507-515)

## Foundation entries of your *Read*

- row 4: D-553, `foundations/decisions.md:14187-14201`
- row 9: D-315, `foundations/decisions.md:13514-13552`
- row 12: D-415, `foundations/decisions.md:14121-14137`

## Passages of the task, spec and plan your *Read* names, word for word

#### `.runs/task-cycles/scena-na-three-js/spec.md` lines 305-341 — Light and colour

### 7. Light and colour

**Tokens.** Colours and strengths stand in `src/browser/tokens.css` as `--scene-*`: daylight from above and from the side, light of the fire with a share for the small flame, sky, which is also the colour of the fog, strength of the fog, shadow strength, glow, blur. Tint, cold layer, frost, specks and the glow of Otulina keep their tokens. Each new or changed value names its source as the maker's choice under this task and the screenshots on which it was judged. `scene-look.ts` reads them when the stage opens. A token that is missing or cannot be read is a failure of the scene's code, never a silent default. Geometry, such as the direction of the sun or the range of the fire, stands in TypeScript.

**Light.** Everything of groups 1 and 2 is lit, the glow of Otulina included; the sky is what lies behind all things, and its token is its colour in daylight. The burning fire warms what stands near it, less with the small flame, and an extinguished one gives no light. The picture of the burning fire is lit by its own flame as well as by the day, so it does not darken. Trees and figures throw shadows on the snow.

**Fog** begins behind the farthest prop or fire, at the distance of the ground on line 122 where the berry bush stands, and thickens from there with distance. Nearer than that there is none, so figures, props, the fire and the ground they stand on keep their colours alike. The start is taken from the data of the props, so a prop placed farther away moves it.

**Glow** is set above the brightness of snow in daylight, so neither snow nor sky ever glows; the fire does.

**Blur** grows from line 64 to the top edge and is zero below. A figure reaches line 72, so no figure and no prop is blurred. The crowns of the tall trees and the sky are. The darkened corners of the trial are not taken over: the task does not name them, and they would change the brightness of the snow.

**Tint.** It is a step on the finished picture, after light, fog, glow and blur and after the conversion to the colours of the screen. Each pixel moves towards the tint's colour by the tint's strength and keeps its WCAG luminance; where a colour would leave the range of the screen it is drawn towards grey of the same luminance. The way from the cool to the warm token, its share at the required streak and the return over 2 s stay as today.

- Rejected: *colouring the lamps* — it darkens each thing by a different amount, and only a white surface could be corrected. The fire would mix with it too.
- Rejected: *today's CSS blend on the canvas* — it keeps a brightness computed in another way than WCAG luminance, so the bound would depend on the new colour of the snow.

**Cold layer.** It lies over the tint with exactly today's formula of blending, because Mariusz chose its colour and strength as that formula shows them. Its two tokens do not change.

**Frost and specks** are drawn last, on the grid of the scene's pixels, in the colours of their tokens, with no light, fog, glow or blur. The shape and growth of the frost stay.

**The luminance bound (To do 8).**

- Where: a square of 8 × 8 scene pixels of open snow in the clearing, at least 64 scene pixels from the place of the fire, with no fire on the tile, nearer than line 122, where there is no fog, and outside every shadow, speck, figure and the frost. The maker names it in the request.
- When: streak 0, required streak, and after a completion once the specks are gone. Same map, clock held, no frost.
- How: screenshots at density 1, the mean WCAG luminance of the square in each. The largest divided by the smallest is at most 1.024. The request gives the three numbers.

**The contrast of the frost (To do 10).**

- Measured in the same way, at 37 °C where no frost stands: every pixel of snow and of sky within the outer 16 scene pixels of the frame, since the frost at the top edge lies on the sky and D-271 speaks of the ground the frost lies on. Pixels of trees are left out.
- States: streak 0, half of the required, required, completion; without a fire and with the full flame; and the cold layer, over the tints a death of cold can meet. A scene after a death of cold always has frost, so its colours are taken from the visible snow and sky beside the inner edge, in shadow and in light.
- For each state the test file keeps the darkest and the lightest measured colour of snow and the same two of the sky. The outline, or the fill where both stand, has at least 3:1 against each. At one pixel of thickness only the outline stands, so the outline alone must hold against every colour of snow and sky measured at the edge of the frame.
- Aim for the maker: an outline of luminance at most 0.06 with a fill as bright as today's. Then for any brightness of the ground one of the two has 3:1, also over a dark tree. Today's outline has 0.15 and would miss 3:1 on snow in shadow. If deep shadow under the first pixel of frost still fails, the shadow is weakened there, not the bound.

**Colours of effects.** The maker chooses the dust, the specks and the frost for the new light and shows the numbers and screenshots (D-415).

Cost if wrong: every value is a token or one step of the finish, and none is tied to the description of the scene.

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 37-42 — To do, item 4

4. Las stoi w scenie w perspektywie, jak w próbie: drzewa osobno, bliżej i dalej, a dalsze są mniejsze. Zostają też pozostałe cechy próby: mgła gęstniejąca z odległością, cienie, poświata jasnych miejsc i rozmycie górnej części obrazu.
   - Drzewa to wszystkie sześć obrazków paczki Pixel Crawler, z których złożony jest dzisiejszy `assets/sprites/forest-scene.png`, razem z małym ośnieżonym drzewkiem; pliki podaje *Context*.
   - Podłoże to powtarzany kafelek śniegu, ten sam co w dzisiejszym obrazku. Ogień też jest z plików, nie rysowany kodem jak w próbie (D-271).
   - Postacie, zwierzęta, ognisko i rekwizyty mają równe piksele i ten sam rozmiar co dziś (D-349).
   - Żadne drzewo nie zasłania postaci, zwierzęcia, spotkanej postaci, ogniska ani rekwizytu, w żadnym z dwóch rozmiarów i przy przyciętych bokach.
   - Las wygląda tak samo przy każdym otwarciu gry: scena niczego nie losuje za każdym razem inaczej.

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 45-45 — To do, item 7

7. Światło sceny pada na wszystko, co scena rysuje, i nie jest wrysowane w żaden plik. Płonące ognisko oświetla ciepło to, co stoi blisko, słabiej przy mniejszym płomieniu, a wygasłe nie świeci. Poza światłem, we własnych kolorach, zostają plakietka nad głową, plakietki odkrycia, drobinki po rozwiązaniu mapy i szron. Nie obejmują ich też mgła, poświata jasnych miejsc ani rozmycie góry obrazu, więc zawsze są ostre. Chłodna warstwa po śmierci z zimna leży nad światłem, pod szronem.

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 47-47 — To do, item 9

9. Kolory i siła światła stoją w pliku tokenów `src/browser/tokens.css`, a kod sceny je stamtąd czyta. Kolory światła, szronu i efektów (kurzu, drobinek) dobiera wykonawca do nowego światła. Prośba o scalenie pokazuje liczby i zrzuty: czy efekt odróżnia się od rzeczy, przy której stoi, i czy nic go nie zasłania. Koloru i krycia chłodnej warstwy (`--scene-chill`, `--scene-chill-opacity`) zadanie nie zmienia: robi to tylko Mariusz.


Note: the plan's risk is the still picture under assets/sprites/**, which the slice in the end did not change; check that this is so.

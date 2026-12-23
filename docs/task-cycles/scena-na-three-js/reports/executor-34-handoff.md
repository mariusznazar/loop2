# Handoff: executor of slice 34 — task "Scena na three.js"

You make one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the cycle; questions go to the orchestrator, never to a human.

- Worktree (work from its root): 
- Method: `.the-way/task-cycle/change/SKILL.md` — your variant is "a slice, or the retry of a slice". Read it whole, and a file it names only when the step or variant that names it comes.
- Frozen task `.runs/task-cycles/scena-na-three-js/task.md`, spec `spec.md` and plan `plan.md` beside it: read of them what your section's *Read* names (copied below) and no more than you need.
- Slice base: 4bfaa389, branch task/scena-na-three-js. Task base: 32172129.
- Report: `.runs/task-cycles/scena-na-three-js/reports/executor-34-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/executor-34/`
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

### Slice 34 — the styleguide and the token comments describe the new scene

- **Goal:** The styleguide's section "The screen of a map run" says what the code now does, in its own language and form: the points that begin „Warstwy sceny od dołu”, „Odcień miesza się trybem”, „Poświata Otuliny to dwa pasma”, „Szron buduje CSS” and „Ostatni obraz chwili”, and the line „Plik:”; the still picture and its sentence; the list of files that hold the scene's geometry; the sentence that the times of motion stand in the stylesheet, since they stand in `scene-timeline.ts`; the source of a value judged on screenshots, which no longer waits for the human (near line 754), and „jej kontrast ocenia człowiek (D-415)”. The comments at `--scene-otulina-glow*` in `src/browser/tokens.css` that repeat the old D-415 follow the new one; no value changes. The table of files in the coding guidelines of browser modules is compared with the directory: every file of the scene has its line and no deleted one stays. A point states what holds now, never what it was. Meanings come from the decisions and the spec; a new one is a question. Read the code of the scene for names, not from memory. The foundation step named places this slice also settles: the lists **Decision:** near lines 107 and 1685 of the styleguide get the new decisions D-550 to D-555, and the sources of the specks' tokens near lines 220 and 221 of `tokens.css` follow D-271 and D-415. The sentence that the scene draws no further frames stands in D-555, not in D-316. From slice 20: line 152 of the styleguide (the rule of design tokens) names the deleted scene files and belongs to this slice's reach. From slice 24: stale also at styleguide lines 152-153, 174-179 (greys and frost periods as rules of run-screen.css), 875-876 (styles.css holds the scene's frame animation), 1709 and 1718-1725.
- **Change:** `guidelines/styleguide-browser-view.md` · `guidelines/coding-browser-module.md` · `src/browser/tokens.css`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `.runs/task-cycles/scena-na-three-js/spec.md:53-83` What the canvas draws, and what stays a page element · `.runs/task-cycles/scena-na-three-js/spec.md:305-341` Light and colour · `.runs/task-cycles/scena-na-three-js/spec.md:343-371` Foundation entries · `.runs/task-cycles/scena-na-three-js/task.md:69-74` To do, item 19 · `.runs/task-cycles/scena-na-three-js/task.md:152-155` Context, the places that repeat D-415 · `.the-way/product-guidelines/styleguide/template.md` · `foundations/decisions.md:13396-13438` D-315 · `foundations/decisions.md:13440-13581` D-316 · `foundations/decisions.md:14007-14020` D-415 · Foundation entries, rows 4, 9, 10 and 12
- **Model:** cheaper
- **Risk:** none
- **Checks:** a search over the files git lists, `git ls-files -z -- guidelines src/browser | xargs -0 rg -U`, for `ocenia\s+człowiek`, `leaves\s+the\s+colour\s+against`, `Szron\s+buduje\s+CSS` and `mix-blend-mode`: no match that speaks of the scene · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand · `npm test -- tests/invariants/test_design_token_sources.py`
- **Depends on:** Slice 33 · Foundation entries, rows 4, 9, 10 and 12

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Kolory i siła światła sceny stoją w pliku tokenów; dane gry nie podają koloru. — D-553
- Settlements to record, row 6 — Gdy czas stoi, a nic się na scenie nie zmienia, i gdy sceny nie widać, scena nie rysuje kolejnych klatek. — D-555

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 4 — Where do the colours and strengths of the scene's light stand? — D-553
- Foundation entries, row 9 — D-315 — D-315
- Foundation entries, row 10 — D-316 — D-316 — D-555
- Foundation entries, row 12 — D-415 — D-415

## Current ranges, where they differ from the plan's

- `foundations/decisions.md:13514-13552` D-315 (the plan gives 13396-13438)
- `foundations/decisions.md:13553-13696` D-316 (the plan gives 13440-13581)

## Foundation entries of your *Read*

- row 4: D-553, `foundations/decisions.md:14187-14201`
- row 9: D-315, `foundations/decisions.md:13514-13552`
- row 10: D-316, `foundations/decisions.md:13553-13696`
- row 10: D-555, `foundations/decisions.md:14202-14216`
- row 12: D-415, `foundations/decisions.md:14121-14137`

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

#### `.runs/task-cycles/scena-na-three-js/spec.md` lines 343-371 — Foundation entries

## Foundation entries

Decisions:

- **New — What draws the scene of a map run?** three.js on one canvas; the wording of the definition without "and what it wears".
- **New — What does the player see where the browser cannot draw the scene?** A still picture of the forest and the sentence; the scene returns by itself; no second scene; a failure of the scene's own code ends the same way and is tried again at the next entry.
- **New — What stands in the place of the scene until its pictures have loaded?** The still picture without a sentence; it comes with the game's code, so the place is never empty; one retry of the missing pictures; then the sentence, and a new try at the next entry (settlements 5 and 7).
- **New — Where do the colours and strengths of the scene's light stand?** In the file of design tokens; the game's data names no colour (settlement 1).
- **New — How is the scene checked?** Tests hold what the scene is to show, an agent looks at it in a real browser drawn by the graphics card; the game has no switch for checking and no saved screenshots are compared (settlement 2).
- **D-04** — without the place the browser gives for the walking mage; with the three places of its explanation the task names.
- **D-271** — last paragraph only: what may be drawn without a file, and the contrast of the frost against the ground it lies on. The definition's list there, "light, weather, specks and the frost", gets **the sky**, a flat colour from the token file; without it the sky of this look would have no permission. The request names the addition.
- **D-314** — the background is a forest in snow made of the same pictures of Pixel Crawler; it is no longer one still picture.
- **D-315** — light and warmth fall on everything the scene draws and stand in no file. What stays outside them: the badge, the plaques of a discovery, the specks, the frost and, as a **fifth exception ruled by the day's advisor on 2026-12-23, the flying icon on its plaque** (D-365). The glow of Otulina is no exception.
- **D-316** — the scene is drawn frame by frame while time goes on; it draws no further frames while nothing changes or it is not in sight (settlement 6); the sentence on CSS motion goes.
- **D-349** — landscape in perspective, whose pixels may be uneven, while characters, creatures, fire and props keep equal ones.
- **D-415** — the maker picks and judges the colours, and the merge does not wait; the cold layer stays Mariusz's. Its explanation says who gave the answers, and that is checked again before writing.
- **D-532** — the scene also draws from where a thing stands and how far it has moved, whether its pictures have loaded and whether the browser can draw it.

Each enters in the part the task's *Decisions in play* gives, with its *Verification* and *Rationale* brought in line.

D-43 and D-365 do not change, and the tests they name stay.

Invariants: no new one. The texts of `sprite-credits` and `loop2-container-sprites` stay true; the test of the second also reads the files named in the data of the landscape. `application-build-output` stays true.

Part map: `build-tools` gets the script of the still picture and its test. The other new files fall under existing patterns.

Environment facts: that three.js 0.187.0 needs WebGL 2, and that its MIT licence asks for its text in every copy, each if an entry above rests on it.

Texts that change with the entries: those of To do 19 and of *Context* in the task. Also in the styleguide: in "The screen of a map run" the line that begins "Plik:", which gives the motion of the scene to `run-screen.css` and names `scene-sheet.tsx` and `scene-archetype-figure.tsx`; the list of files that hold the scene's geometry; the sentence that the times of the scene's motion stand in the stylesheet, since they now stand in `scene-timeline.ts`; the source of a value judged on screenshots, which no longer waits for the human. In the skill `loop2-play` also: that `scene-not-drawn` is a line of the game's own.

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 69-74 — To do, item 19

19. Teksty dla agentów i opisy opisują nową scenę:
    - `guidelines/styleguide-browser-view.md`, rozdział „The screen of a map run”: punkty, które zaczynają się od „Warstwy sceny od dołu”, „Odcień miesza się trybem”, „Poświata Otuliny to dwa pasma”, „Szron buduje CSS” i „Ostatni obraz chwili”;
    - tabela plików w `guidelines/coding-browser-module.md`;
    - skill `loop2-play`: jak zatrzymać i przesunąć zegar oraz jak dowieść, że ogląda się scenę narysowaną przez kartę graficzną;
    - skill `loop2-scene-art` tam, gdzie mówi o lesie, warstwach i ocenie efektu, razem z tym, jak zrobić od nowa nieruchomy obraz po zmianie lasu albo skali; jego skrypt `preview.mjs` i polecenia w `SKILL.md` biorą dziś `forest-scene.png` o wymiarach 336 × 152 px za tło i dalej mają działać; oba skille w `.claude/skills/` i w kopii w `.agents/skills/`;
    - `README.md`, opis obrazków z `assets/sprites/`.

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 152-155 — Context, the places that repeat D-415

- Miejsca, które powtarzają dzisiejszą D-415 i zmieniają się razem z nią:
  - `guidelines/styleguide-browser-view.md`: zdanie „czy efekt z tą wartością wygląda dobrze, ocenia człowiek na tych zrzutach przy prośbie o scalenie” (około linii 754) i słowa „jej kontrast ocenia człowiek (D-415)” w punkcie o poświacie Otuliny (około linii 1702);
  - skill `loop2-scene-art`: „D-415 (the human judges the colour of an effect against its prop…” na początku (około linii 17), „the human judges them (D-415)” pod „The three checks” (około linii 86) i pod „Who judges, and the reviewer” (około linii 180);
  - `src/browser/tokens.css`, komentarz przy `--scene-otulina-glow`: „D-415 leaves the colour against the ground and the prop to the human at the request” (około linii 304).


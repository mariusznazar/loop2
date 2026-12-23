# Handoff: executor of slice 14 — task "Scena na three.js"

You make one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the cycle; questions go to the orchestrator, never to a human.

- Worktree (work from its root): 
- Method: `.the-way/task-cycle/change/SKILL.md` — your variant is "a slice, or the retry of a slice". Read it whole, and a file it names only when the step or variant that names it comes.
- Frozen task `.runs/task-cycles/scena-na-three-js/task.md`, spec `spec.md` and plan `plan.md` beside it: read of them what your section's *Read* names (copied below) and no more than you need.
- Slice base: 01f4135e, branch task/scena-na-three-js. Task base: 32172129.
- Report: `.runs/task-cycles/scena-na-three-js/reports/executor-14-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/executor-14/`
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

### Slice 14 — the light's colours and strengths stand in the token file and the scene reads them

- **Goal:** `src/browser/tokens.css` gets the `--scene-*` tokens of the light: daylight from above and from the side with their strengths, the light of the fire with its strength and the share of the small flame, strength of the fog (its colour is `--scene-sky`, which Slice 8 brought), of the shadows, of the glow of bright places and of the blur. Each names its source as the maker's choice under this task; the first values follow the trial's look, and Slices 30 to 33 judge them on screenshots. `src/browser/view/scene-look.ts` reads these tokens and those of the tint, the cold layer, the frost, the specks and the glow of Otulina from the styles of the page and gives them as numbers; no colour stands in it. A token that is missing or cannot be read throws an error of its own kind that names the token; there is no silent default. `--scene-chill` and `--scene-chill-opacity` do not change. The test, written first in `tests/view/scene-look.test.mjs`, reads the real token file, and takes a token away.
- **Change:** `src/browser/tokens.css` · `src/browser/view/scene-look.ts` · `tests/view/scene-look.test.mjs` · `guidelines/coding-browser-module.md`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `src/browser/tokens.css:206-222` the tokens of the scene · `src/browser/tokens.css:302-307` the glow of Otulina · `src/browser/tokens.css:325-325` the last token of the scene · `.runs/task-cycles/scena-na-three-js/spec.md:305-341` Light and colour · `.runs/task-cycles/scena-na-three-js/task.md:47-47` To do, item 9 · `foundations/decisions.md:5350-5363` D-43 · `foundations/invariants.md:477-485` browser-view-token-values · `foundations/invariants.md:497-505` design-token-contrast · `foundations/invariants.md:507-515` design-token-sources · Foundation entries, rows 4 and 12
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-look.test.mjs` · `npm test -- tests/invariants/test_design_token_sources.py` · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm test -- tests/invariants/test_design_token_contrast.py` · `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change*
- **Depends on:** Slice 8 · Foundation entries, rows 4 and 12

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Kolory i siła światła sceny stoją w pliku tokenów; dane gry nie podają koloru. — D-553

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 4 — Where do the colours and strengths of the scene's light stand? — D-553
- Foundation entries, row 12 — D-415 — D-415

## Current ranges, where they differ from the plan's

- `src/browser/tokens.css:206-225` the tokens of the scene (the plan gives 206-222)
- `src/browser/tokens.css:305-310` the glow of Otulina (the plan gives 302-307)
- `src/browser/tokens.css:328-328` the last token of the scene (the plan gives 325-325)
- `foundations/decisions.md:5385-5399` D-43 (the plan gives 5350-5363)
- `foundations/invariants.md:477-486` browser-view-token-values (the plan gives 477-485)
- `foundations/invariants.md:497-506` design-token-contrast (the plan gives 497-505)
- `foundations/invariants.md:507-516` design-token-sources (the plan gives 507-515)

## Foundation entries of your *Read*

- row 4: D-553, `foundations/decisions.md:14115-14129`
- row 12: D-415, `foundations/decisions.md:14049-14065`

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

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 47-47 — To do, item 9

9. Kolory i siła światła stoją w pliku tokenów `src/browser/tokens.css`, a kod sceny je stamtąd czyta. Kolory światła, szronu i efektów (kurzu, drobinek) dobiera wykonawca do nowego światła. Prośba o scalenie pokazuje liczby i zrzuty: czy efekt odróżnia się od rzeczy, przy której stoi, i czy nic go nie zasłania. Koloru i krycia chłodnej warstwy (`--scene-chill`, `--scene-chill-opacity`) zadanie nie zmienia: robi to tylko Mariusz.


# Handoff: executor of slice 33 — task "Scena na three.js"

You make one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the cycle; questions go to the orchestrator, never to a human.

- Worktree (work from its root): 
- Method: `.the-way/task-cycle/change/SKILL.md` — your variant is "a slice, or the retry of a slice". Read it whole, and a file it names only when the step or variant that names it comes.
- Frozen task `.runs/task-cycles/scena-na-three-js/task.md`, spec `spec.md` and plan `plan.md` beside it: read of them what your section's *Read* names (copied below) and no more than you need.
- Slice base: 79ad381d, branch task/scena-na-three-js. Task base: 32172129.
- Report: `.runs/task-cycles/scena-na-three-js/reports/executor-33-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/executor-33/`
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

### Slice 33 — the luminance of the snow and the contrast of the frost are measured

- **Goal:** Both bounds are measured on the running scene with the clock held, at density 1, as the spec's decision 7 gives. Luminance: one named square of 8 × 8 scene pixels of open snow, at streak 0, at the required streak and after a completion once the specks are gone; the largest mean WCAG luminance divided by the smallest is at most 1.024, and the report gives the three numbers and the place. Frost: every pixel of snow and of sky within the outer 16 scene pixels, trees left out, in the states the spec lists, with and without the full flame, and the snow and sky beside the inner edge after a death of cold; `tests/view/scene-frost-contrast.test.mjs`, changed first so that it fails, keeps for each state the darkest and the lightest snow and sky, and checks that the outline alone holds 3:1 against all of them at one pixel of thickness and that outline or fill does where both stand; its hand check of the helper stays. The tokens of the frost, and where needed the shadow at the edges, are chosen for that; the bounds never move. After Foundation entries, row 7, the test quotes the new sentence of D-271. A changed `--scene-sky` runs `npm run build` and `node scripts/forest-scene.mjs` and commits its output, never edited by hand. The input and the commands of the measurement go beside the report. The walk is made in a browser that draws with the graphics card, proved by the renderer name read from the game's own canvas and by the still picture being absent; SwiftShader, llvmpipe and Microsoft Basic Render Driver are no proof, and without such a browser the slice returns with the look unchecked. The review of slice 8 measured the frost on the new sky below the 3:1 of D-271: outline 2.49:1, fill 2.04:1; this slice brings it above the bound. From slice 30: snow around x 230, line 134, is in no shadow with the mage at the sticks and lies over 64 pixels from the fire.
- **Change:** `tests/view/scene-frost-contrast.test.mjs` · `src/browser/tokens.css` · `assets/sprites/forest-scene.png`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `.claude/skills/loop2-play/SKILL.md:62-102` Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:403-473` Compose a game state · `.runs/task-cycles/scena-na-three-js/spec.md:326-341` The luminance bound, the contrast of the frost and the colours of effects · `.runs/task-cycles/scena-na-three-js/task.md:46-46` To do, item 8 · `.runs/task-cycles/scena-na-three-js/task.md:48-48` To do, item 10 · `src/browser/tokens.css:206-222` the tokens of the scene · `foundations/invariants.md:497-505` design-token-contrast · `foundations/invariants.md:507-515` design-token-sources · Foundation entries, rows 7 and 12
- **Model:** cheaper
- **Risk:** trust boundary — `assets/sprites/**`, where the sky's colour changes the still picture
- **Checks:** `npm test -- tests/view/scene-frost-contrast.test.mjs` · `npm test -- tests/view/scene-look.test.mjs` · `npm test -- tests/forest-scene.test.mjs` · `npm test -- tests/invariants/test_design_token_sources.py` · `npm test -- tests/invariants/test_design_token_contrast.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slice 32 · Foundation entries, rows 7 and 12

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 7 — D-271 — D-271
- Foundation entries, row 12 — D-415 — D-415

## Current ranges, where they differ from the plan's

- `.claude/skills/loop2-play/SKILL.md:376-449` Compose a game state (the plan gives 403-473)
- `src/browser/tokens.css:206-238` the tokens of the scene (the plan gives 206-222)
- `foundations/invariants.md:497-506` design-token-contrast (the plan gives 497-505)
- `foundations/invariants.md:507-516` design-token-sources (the plan gives 507-515)

## Foundation entries of your *Read*

- row 7: D-271, `foundations/decisions.md:5536-5674`
- row 12: D-415, `foundations/decisions.md:14121-14137`

## Passages of the task, spec and plan your *Read* names, word for word

#### `.runs/task-cycles/scena-na-three-js/spec.md` lines 326-341 — The luminance bound, the contrast of the frost and the colours of effects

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

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 46-46 — To do, item 8

8. Do zadania 3 każda mapa ma to samo światło dnia, a jego odcień idzie za passą tak jak dziś (D-316): bez błękitu i bez szarości pauzy. Odcień nie zmienia jasności obrazu: na tym samym kawałku odkrytego śniegu, z dala od ogniska, jasność (luminancja WCAG) przy passie 0, przy passie wymaganej i po rozwiązaniu mapy różni się najwyżej o 2,4%, tyle co dziś. Prośba o scalenie podaje te trzy liczby. Nocy, pory dnia i pogody to zadanie nie wprowadza.

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 48-48 — To do, item 10

10. Kontrast szronu wobec śniegu, co najmniej 3:1 (D-271), jest zmierzony na nowo na śniegu w świetle nowej sceny, przy każdym odcieniu passy, w najmniej korzystnym miejscu, na którym leży krawędź szronu, z cieniem, mgłą i światłem ogniska włącznie, a `tests/view/scene-frost-contrast.test.mjs` trzyma nowe zmierzone kolory śniegu.


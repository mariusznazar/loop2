# Handoff: executor of slice 32 — task "Scena na three.js"

You make one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the cycle; questions go to the orchestrator, never to a human.

- Worktree (work from its root): 
- Method: `.the-way/task-cycle/change/SKILL.md` — your variant is "a slice, or the retry of a slice". Read it whole, and a file it names only when the step or variant that names it comes.
- Frozen task `.runs/task-cycles/scena-na-three-js/task.md`, spec `spec.md` and plan `plan.md` beside it: read of them what your section's *Read* names (copied below) and no more than you need.
- Slice base: 359f0454, branch task/scena-na-three-js. Task base: 32172129.
- Report: `.runs/task-cycles/scena-na-three-js/reports/executor-32-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/executor-32/`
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

### Slice 32 — frost and specks over everything the canvas draws

- **Goal:** `src/browser/view/stage-overlay.ts` draws last, over the tint and the cold layer, the frost on the edges and then the specks of a completion: squares of whole scene pixels on its grid, sharp, in the colours of their tokens, with no light, fog, glow or blur. The frost keeps today's shape and growth: its ragged inner edge, outline alone at one pixel of thickness, then fill and crystals, 8 pixels at 36 °C, 16 at 35 °C and below. The specks keep their two shades and rise by whole pixels at the places Slice 7 set. The walk compares the frost at 1, 8 and 16 pixels with the game at 32172129, at both sizes and with cropped sides, and looks at the specks through a completion, at a return to a completed run, where none stands, and under a pause. With this slice every part of the scene is drawn. The walk is made in a browser that draws with the graphics card, proved by the renderer name read from the game's own canvas and by the still picture being absent; SwiftShader, llvmpipe and Microsoft Basic Render Driver are no proof, and without such a browser the slice returns with the look unchecked. The walk checks in the browser that the frost lies over the tint (D-372); after slice 18 no test holds that order. Quote the D-372 sentence in a test where one can hold it.
- **Change:** `src/browser/view/stage-overlay.ts` · `src/browser/view/stage.ts` · `guidelines/coding-browser-module.md`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `.claude/skills/loop2-play/SKILL.md` · `.claude/skills/loop2-scene-art/SKILL.md` · `.runs/task-cycles/scena-na-three-js/spec.md:322-341` Light and colour, from the cold layer on · `.runs/task-cycles/scena-na-three-js/task.md:45-45` To do, item 7 · `.runs/task-cycles/scena-na-three-js/task.md:48-48` To do, item 10 · `foundations/decisions.md:13968-14005` D-372 · `src/browser/run-screen.css:1763-1904` the frost, deleted by Slice 24: read it with git show of that file at 32172129 · `src/browser/run-screen.css:1978-2000` the specks, deleted by Slice 24: read them the same way · Foundation entries, rows 7 and 9
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run typecheck` · `npx eslint src/browser/view` and `npx prettier --check` over the files of *Change* · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 31 · Foundation entries, rows 7 and 9

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 7 — D-271 — D-271
- Foundation entries, row 9 — D-315 — D-315

## Current ranges, where they differ from the plan's

- `foundations/decisions.md:14082-14120` D-372 (the plan gives 13968-14005)
- `src/browser/run-screen.css:1345-1366` the frost, deleted by Slice 24: read it with git show of that file at 32172129 (the plan gives 1763-1904)
- `src/browser/run-screen.css:1428-1428` the specks, deleted by Slice 24: read them the same way (the plan gives 1978-2000)

## Foundation entries of your *Read*

- row 7: D-271, `foundations/decisions.md:5536-5674`
- row 9: D-315, `foundations/decisions.md:13514-13552`

## Passages of the task, spec and plan your *Read* names, word for word

#### `.runs/task-cycles/scena-na-three-js/spec.md` lines 322-341 — Light and colour, from the cold layer on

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

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 45-45 — To do, item 7

7. Światło sceny pada na wszystko, co scena rysuje, i nie jest wrysowane w żaden plik. Płonące ognisko oświetla ciepło to, co stoi blisko, słabiej przy mniejszym płomieniu, a wygasłe nie świeci. Poza światłem, we własnych kolorach, zostają plakietka nad głową, plakietki odkrycia, drobinki po rozwiązaniu mapy i szron. Nie obejmują ich też mgła, poświata jasnych miejsc ani rozmycie góry obrazu, więc zawsze są ostre. Chłodna warstwa po śmierci z zimna leży nad światłem, pod szronem.

#### `.runs/task-cycles/scena-na-three-js/task.md` lines 48-48 — To do, item 10

10. Kontrast szronu wobec śniegu, co najmniej 3:1 (D-271), jest zmierzony na nowo na śniegu w świetle nowej sceny, przy każdym odcieniu passy, w najmniej korzystnym miejscu, na którym leży krawędź szronu, z cieniem, mgłą i światłem ogniska włącznie, a `tests/view/scene-frost-contrast.test.mjs` trzyma nowe zmierzone kolory śniegu.


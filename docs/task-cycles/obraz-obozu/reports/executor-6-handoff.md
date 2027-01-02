# Handoff: executor-6 — obraz-obozu

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer of the orchestrator is that person's approval.

- Worktree (work from its root): `the task's worktree`, branch `task/obraz-obozu`, cycle base `060e67a257e53a32bf246bc86064997242bb5867`, the-way pinned at `bbcd3b94`.
- Frozen task: `.runs/task-cycles/obraz-obozu/task.md`. No spec. Do not open the plan: what you need of it is copied below.
- Two questions at start: trust boundary — yes, new pictures under `assets/sprites/**`; irreversible operation — no.
- Your directory for working copies: `.runs/executor-6/`. Report path: `.runs/task-cycles/obraz-obozu/reports/executor-6-report.md`. That report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it, and return only the short answer your method gives.
- `cycle.md` and the other files of the record directory are not yours to read, except those named here.
- Commit your work on the branch, by paths; do not push the branch. Commit messages in English, in the form of the repository's history, ending with the attribution line your session gives, if any. The repository is public: no absolute path and no title of a private note in a commit or a tracked file.
- Machine limits: before tests or a build check that at least 5 GB of memory is free (PowerShell `Get-CimInstance Win32_OperatingSystem`, FreePhysicalMemory); tests in at most 2 processes; wait for a result with a loop that reads the state, not a fixed sleep; `tests/quality`, `npm ci` and larger packs of tests always in the background through the shared queue `python .runs/heavy/heavy.py -- <command>`; break code on trial only with the test meant to catch it; never run the whole test command nor the whole directories `tests/sim` or `tests/view` (the full run is CI's); one browser at a time, headless, with at least 6 GB free. A fresh worktree may need `npm ci` through the queue.

Working copies (copied word for word): "An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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
shell variable: an empty variable turns the removal on the directory the shell stands in."

## Your stage

You are the executor of Slice 6; your slice's base is `f7b332ed3`. Read `.the-way/task-cycle/change/SKILL.md` (`make-change`, variant "a slice, or the retry of a slice") and the files it names as your step comes. Read what the *Read* of the section names. The foundation step has written its entries since the plan was made (D-1690, D-1691 are new), so ranges in the foundation files and in files it changed may have moved: find an entry or passage by its identifier or heading.
Slice 5 made `src/browser/view/camp-scene.ts` (what the picture holds at a moment) and `src/browser/view/camp-canvas.ts` (the painter), and added numbers to `src/browser/sim/data/camp-scene.ts`. Read the two view modules whole. From its report: the painter has no listeners of its own — its owner calls `show(null)` when the screen is not shown or the page is hidden, and `show(view)` again on every new reading of the camp, of the chosen character or of the reduced-motion setting; it gives `later`, `now`, `loadPicture` and `firelight` (the value of `--scene-firelight`); it signals nothing when painted, and until then and after a failure the canvases are clear, so the still ground has to lie under them. In the closer view the crop moves up where the followed character's mark needs it. Slice 4 made `src/browser/view/camp-figures.ts`.

## Your section of the plan, copied word for word

### Slice 6 — A character is chosen and seen from close

- **Goal:** The component of the camp picture with its closer view, tested on the page document and not yet placed on Siedziba.
  The choice, pure: a press chooses the character whose figure is nearest to the point, at most 24 pixels of the page from the figure's rectangle, and beyond that nothing happens, a press on the fire, the log or the chest away from a figure included. ‹ and › go to the previous and the next character in the order of the team, round in a circle. In the computer layout an entering of Siedziba chooses the first character of the camp; where the chosen one leaves, the next in that order is chosen; where the camp is empty, the one who comes is chosen at once. In the phone layout an entering leaves the closer view closed, it closes where the chosen one leaves or at ✕, and nobody who comes opens it. The choice lasts until Siedziba is left, over a change of its tab too. Where the window crosses 1280 px, an open choice stays, and with none the computer layout chooses the first.
  The component: the painted picture, hidden from readers, at twice its pixels in the computer layout with the closer view at its right; in the phone layout at the larger of 1× and 2× that fits the width of the content, never between, 336 × 160 at a page 360 px wide with nothing cut and no scroll to the side, the closer view under it. Over each figure lies a button with no drawing of its own but the outline of focus, in the order of the team, named by the character's name and its `campLine`, the chosen one marked as pressed; a press by a pointer is answered by the nearest figure, and one from the keyboard or a reader by the button it stands on. The closer view is the crop at 336 × 204 in both layouts, never squeezed, the name, the archetype's name, the whole line of `campLine`, ‹ and › where the camp holds more than one character, the link „Postać →” to the character's screen and, on the phone, ✕; text stands beside or under the picture, never on it. ‹, ›, „Postać →” and ✕ are the shared controls of the game, at least 48 × 48 px on the phone. ✕ gives the focus back to the button of the character that was shown, and a character that leaves drops no focus to the page. With nobody in the camp the computer layout shows „W obozie nie ma nikogo.” in the place of the closer view and the phone layout nothing.
  Style lengths come from the data and from tokens; no token and no shared control is added. The painting comes from `src/browser/view/camp-canvas.ts` and `src/browser/view/camp-scene.ts` (Slice 5), the figures and the memory from `src/browser/view/camp-figures.ts` (Slice 4). A page document with no canvas still shows the buttons and the closer view's words.
  In `tests/view/character-screen.test.mjs` the three quotations of D-445 and D-272 follow their entries, and the figure's strip is taken from the archetype of the character and no longer from `campDrawing`.
  The walk in the running game is left to Slice 7, which places the component: To do 5 and 6 and the first acceptance criterion.
- **Change:** `src/browser/view/camp-choice.ts` · `src/browser/view/camp-view.tsx` · `src/browser/headquarters.css` · `tests/view/camp-choice.test.mjs` · `tests/view/camp-view.test.mjs` · `tests/view/character-screen.test.mjs`
- **Read:** `.runs/task-cycles/obraz-obozu/task.md:43-51` Zbliżenie, Klawiatura, czytnik i ruch · `src/browser/view/camp-lines.ts:40-66` the line of the camp · `src/browser/view/over-screen.tsx:40-75` the width of the phone layout · `src/browser/view/controls/react-button.tsx:30-130` the kinds of button · `src/browser/view/team-cards.tsx:225-260` a link of a card · `src/browser/headquarters.css:1-90` the band and the screen · `src/browser/headquarters.css:530-560` the phone layout · `tests/view/character-screen.test.mjs:1-60` the imports · `tests/view/character-screen.test.mjs:1128-1200` the figure among the slots · `tests/view/character-screen.test.mjs:2255-2270` the craftsman · `foundations/decisions.md:5238-5244` D-445 · `foundations/decisions.md:6034-6044` D-396 · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md`
- **Model:** same — focus, touch and two layouts meet in one component
- **Risk:** none
- **Checks:** written first and failing: `tests/view/camp-choice.test.mjs` (24 and 25 pixels, two figures under one point, the circle, each case of leaving and coming in both layouts) and `tests/view/camp-view.test.mjs` (names read, no arrows at one character, the empty camp, focus after ✕ and after a leaving) · `tests/view/character-screen.test.mjs` · `tests/invariants/test_browser_view_token_values.py` · `tests/invariants/test_browser_view_focus_outline.py` · `python -B .the-way/elements/common/foundation_check.py` no longer names `tests/view/character-screen.test.mjs` · the check of types
- **Depends on:** Slice 5 · D-1691 · D-396 · D-272 · D-445


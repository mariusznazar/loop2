# Handoff — slice 10 (executor, `make-change`), task `mapy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; any answer the orchestrator gives is the orchestrator's, never the human's approval.

## Where and how

- Worktree: `the worktree of the task`, branch `task/mapy`. Work from its root. The slice's base is `503aa955`; no other agent writes in this worktree while you work.
- Method, read whole: `.the-way/task-cycle/change/SKILL.md`; your variant is „a slice, or the retry of a slice”; then `.the-way/task-cycle/change/slice.md` and the files the method names when the step that names them comes (`ui_check.md`, `walkthrough.md` where your slice changes what a user sees).
- Frozen task: `.runs/task-cycles/mapy/task.md`; the plan: `.runs/task-cycles/mapy/plan.md` (your slice, copied below, and the passages its *Read* names; the rest of the plan and of the task you read only where the slice names it). `cycle.md` and the other files of `.runs/task-cycles/mapy/` — handoffs, reports, findings — are not yours to read.
- Answers of step 4 of the cycle: trust boundary: **yes** (the part map names `assets/sprites/**`, `assets/icons/**`, `src/browser/view/screen-address.ts` and `src/browser/view/judging-cache.ts`); this slice's *Risk*: none; irreversible operation: no.
- Your directory for working copies: `.runs/executor-10/`. Report path: `.runs/task-cycles/mapy/reports/executor-10-report.md` (the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; name it exactly so). A red run you keep goes beside it as `reports/executor-10-red-run.txt`.
- Commits: your commits go to the branch `task/mapy` after `503aa955`; `git add <path> …` by path, never `-A`, `.` or `commit -a`; messages in English in the style of the log (`git log --oneline -8`); tests first in their own commit where the method asks; commit before you return (a dirty tree returns to you).
- Tests that fail on the base and that no *Goal* names are not yours; you measure each failing test on the slice's base as `slice.md` gives; the handoff lists none.
- The outside sources: mockup M is `the file mapy.html in the author's private notes`, the notes of the agreed look `ustalenia_makiet_interfejsu_loop2.md` beside it, the sample pictures `a folder of the author's private notes`. Where your *Read* gives a range of mockup M, read exactly that range; where your slice changes a look, measure the game against the mockup's values and say what you measured.

## Limits on running checks

The product's full gate (`npm test` with no file argument, the CI run, `task-cycle/gate_times.py`) is held back until the day advisor's start signal; no agent of this cycle runs it, and your *Checks* name none. Focused checks, the invariant tests your *Checks* name and the walk through the running game are not held back; your slice changes what a user sees, so its walk runs the product as `task-cycle/change/walkthrough.md` gives, with the browser, at both sizes the *Goal* names.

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

## The foundation as it stands now (after the foundation step; ranges in the worktree at `503aa955`)

Agents A–D wrote the entries of the plan's *Foundation entries* before slice 1. Note what differs from the plan's words: D-329's card held in the window is **D-504** and its dimmed tile and the words of its line are **D-505** (D-329 keeps rows 4, 5 and 18); D-40's binding sentences are unchanged (D-40 stood at its 600 words), so the colours of the padlock are quoted from D-149, and the frame and the dot of the picked tile from D-329 and D-499; where your *Goal* says a sentence of D-329 about the card held in the window, the dimmed tile or its words, quote D-504 or D-505 in a `decision:` line. Open whole each entry your slice changes or quotes:

- D-499: `foundations/decisions.md:5702-5720`
- D-40: `foundations/decisions.md:5155-5177`

## The slice, word for word (`.runs/task-cycles/mapy/plan.md`)

### Slice 10 — the tile of a character in the shared pick cell

- **Goal:** The shared pick cell (`src/browser/view/controls/react-pick-cell.tsx`, D-44) can stand as
  the tile of a character, as Choices, „tile of a character” gives: „The tile of a character is the
  shared pick cell in the look of a tile: the picture of the character, its name and under it its
  line, and the round mark of the pick at its right.” — a prop the screen gives chooses that look and
  carries the picture before the name and the line under it as parts the screen gives, each in its
  role (D-395: the control knows no screen); in that look the cell stands on the standing background
  `highlight` with its frame in `control-border`, unchanged under the pointer (Settlements to record,
  row 14), framed in `selected` when chosen, its round mark showing the dot of the chosen option in
  `accent` (Foundation entries, row 35), and, where it takes no pick, its texts and its frame in
  `text-disabled` and its picture darkened by the token Slice 8 added, never by opacity (Settlements
  to record, rows 11 and 13); the name breaks in its line and is never cut (rule „A name typed by the
  player breaks in its row”); its touch target holds the minimum in the phone layout (D-396). The look
  stands in `src/browser/styles.css`, the kitchen-sink page shows the tile in its states — at rest,
  chosen, taking no pick, under the pointer, focused — and `tests/view/shared-controls.test.mjs`
  draws each and its click, a tile that takes no pick never calling the pick. The pick cell of the
  rule panel and of the gear pick keeps its look and its cases. Every line `decision:` of
  `tests/view/shared-controls.test.mjs` that the foundation check reports quotes the wording the
  foundation step wrote (Foundation entries, rows 35, 36 and 38), as Slice 3 does for its files. No
  walk: no screen draws the tile before Slice 18; the kitchen-sink page is opened in a real browser
  in both layouts, its states seen.
- **Change:** `src/browser/view/controls/react-pick-cell.tsx` · `src/browser/styles.css` ·
  `src/browser/kitchen-sink/control-samples.tsx` · `tests/view/shared-controls.test.mjs`
- **Read:** `.runs/task-cycles/mapy/task.md:46-58` To do ·
  `.runs/task-cycles/mapy/task.md:246-246` Questions carried to cycle ·
  `.runs/task-cycles/mapy/task.md:622-626` Settlements to record ·
  Foundation entries, rows 35, 36 and 38 · `foundations/decisions.md:5223-5245` D-44 ·
  `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:291-300` States of shared controls, its head ·
  `guidelines/styleguide-browser-view.md:490-520` States of shared controls, the pick cell ·
  `guidelines/styleguide-browser-view.md:758-800` The kitchen-sink page ·
  `guidelines/styleguide-browser-view.md:1174-1194` A name typed by the player breaks in its row ·
  `tests/view/shared-controls.test.mjs:1-60` the head of the file ·
  `tests/view/shared-controls.test.mjs:130-146` the case that quotes D-274 ·
  `tests/view/shared-controls.test.mjs:1560-1580` · `tests/view/shared-controls.test.mjs:1750-1770` ·
  `tests/view/shared-controls.test.mjs:2095-2170` the cases of the pick cell ·
  mockup M:113-120 the tile
- **Model:** same — raised from `cheaper` by the orchestrator in the review of the plan: the shared pick cell is used by other screens (Postać, Siedziba); the look of a tile must not change them
- **Risk:** none
- **Checks:** `npm ci` where `node_modules` is absent · the failing cases first ·
  `npm test -- tests/view/shared-controls.test.mjs` · `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/invariants/test_browser_view_focus_outline.py` · `npm run typecheck` · `npm run kitchen-sink` opened in a real browser ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  `python -B .the-way/elements/common/foundation_check.py` (no report about `tests/view/shared-controls.test.mjs`)
- **Depends on:** Slice 9 · Foundation entries, rows 35, 36 and 38

Rows of the task's *Settlements to record* that the section above names:
- row 11 — Kafelek postaci, której nie da się wybrać, stoi przygaszony przez role, nie przez przezroczystość: jego napisy i ramka stoją w `text-disabled`, a obraz postaci jest przyciemniony. [entry: D-505]
- row 13 — Na ekranie Mapy kafelek postaci, której nie da się wybrać, i pas krainy samych kłódek stoją przygaszone przez role i przyciemnienie obrazu, nie przez przezroczystość, która spycha tekst i ramki poniżej progów D-42: kafelek — napisy i ramka w `text-disabled`, obraz postaci przyciemniony; pas — ciemniejsza warstwa na samym obrazie krainy, kółka kłódek i ich warunki w pełnym kolorze. Reguła mówi tylko o tych dwóch rzeczach ekranu Mapy; kółko, którego wyszukiwarka nie znajduje, gaśnie tak, jak daje wiersz 9. [entry: styleguide text (Slice 1)]
- row 14 — Kafelek postaci w karcie „Wyślij na wyprawę” strony mapy stoi stale na tle `highlight`, jaśniejszy od karty, jak na makiecie, z ramką w `control-border`, bo się go klika, a pod kursorem tło i ramka zostają. [entry: D-40 (the sentence of task 2, kept)]

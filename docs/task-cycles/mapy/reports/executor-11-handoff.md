# Handoff — slice 11 (executor, `make-change`), task `mapy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; any answer the orchestrator gives is the orchestrator's, never the human's approval.

## Where and how

- Worktree: `the worktree of the task`, branch `task/mapy`. Work from its root. The slice's base is `2597045f`; no other agent writes in this worktree while you work.
- Method, read whole: `.the-way/task-cycle/change/SKILL.md`; your variant is „a slice, or the retry of a slice”; then `.the-way/task-cycle/change/slice.md` and the files the method names when the step that names them comes (`ui_check.md`, `walkthrough.md` where your slice changes what a user sees).
- Frozen task: `.runs/task-cycles/mapy/task.md`; the plan: `.runs/task-cycles/mapy/plan.md` (your slice, copied below, and the passages its *Read* names; the rest of the plan and of the task you read only where the slice names it). `cycle.md` and the other files of `.runs/task-cycles/mapy/` — handoffs, reports, findings — are not yours to read.
- Answers of step 4 of the cycle: trust boundary: **yes** (the part map names `assets/sprites/**`, `assets/icons/**`, `src/browser/view/screen-address.ts` and `src/browser/view/judging-cache.ts`); this slice's *Risk*: none; irreversible operation: no.
- Your directory for working copies: `.runs/executor-11/`. Report path: `.runs/task-cycles/mapy/reports/executor-11-report.md` (the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; name it exactly so). A red run you keep goes beside it as `reports/executor-11-red-run.txt`.
- Commits: your commits go to the branch `task/mapy` after `2597045f`; `git add <path> …` by path, never `-A`, `.` or `commit -a`; messages in English in the style of the log (`git log --oneline -8`); tests first in their own commit where the method asks; commit before you return (a dirty tree returns to you).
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

## The foundation as it stands now (after the foundation step; ranges in the worktree at `2597045f`)

Agents A–D wrote the entries of the plan's *Foundation entries* before slice 1. Note what differs from the plan's words: D-329's card held in the window is **D-504** and its dimmed tile and the words of its line are **D-505** (D-329 keeps rows 4, 5 and 18); D-40's binding sentences are unchanged (D-40 stood at its 600 words), so the colours of the padlock are quoted from D-149, and the frame and the dot of the picked tile from D-329 and D-499; where your *Goal* says a sentence of D-329 about the card held in the window, the dimmed tile or its words, quote D-504 or D-505 in a `decision:` line. Open whole each entry your slice changes or quotes:

- D-325: `foundations/decisions.md:11500-11519`
- D-331: `foundations/decisions.md:11622-11638`
- D-149: `foundations/decisions.md:6214-6228`
- D-134: `foundations/decisions.md:6143-6157`
- D-39: `foundations/decisions.md:5126-5154`
- D-499: `foundations/decisions.md:5702-5720`
- D-40: `foundations/decisions.md:5155-5177`
- D-42: `foundations/decisions.md:5193-5213`
- D-272: `foundations/decisions.md:5450-5510`

## The slice, word for word (`.runs/task-cycles/mapy/plan.md`)

### Slice 11 — the strips of the regions, as a part of the screen

- **Goal:** A new part `src/browser/view/region-strips.tsx` draws the tab „Krainy” from what
  `strip-lines.ts` (Slice 9: the circles of each region, their positions, the counters and the circle
  a strip opens at) gives: each region of the data in order, with its name as a section heading, the
  counter „{m} z {n} rozwiązanych” in the computer layout and „{m} z {n}” in the phone layout
  (Choices, „region counter”) and the bar of that share, its fill in `positive` on a track in
  `highlight`, in both layouts (task To do 2); under them the strip: the region's picture (the file
  its data names, Slice 7) at twice its pixels under the dark layer, repeated sideways (Settlements to
  record, row 3; Choices, „strip geometry”: „The strip is 200 px high in the computer layout and
  180 px in the phone layout, the top of the page of a map 180 px and 120 px; the picture of the
  region stands at twice its pixels in both layouts, 1344 × 200 px, centred in height, the part
  outside the area cut off.”), the dashed path, and each circle on `panel` — solved with its frame and
  „✓” in `positive`, waiting with its frame and its icon or „●” in `accent`, the name under either on
  the picture in light text with a dark shadow (D-272); a padlock on `panel` framed in `divider`, the
  icon `padlock` (Slice 7) by its mask in `text-label`, no name, and its condition under it in
  `text-label` (D-149); a click or tap on a solved or waiting circle opens `#/mapy/{map}` as a link,
  and a padlock opens nothing (task To do 3-4). A strip whose every map is a padlock has its picture
  under the darker layer, its padlocks and conditions in full colour, no opacity (Settlements to
  record, rows 12 and 13). A circle the search does not find (the screen gives the text) still works
  and draws its frame, icon and label in its colour mixed with `panel` at the share of the token file
  (Choices, „dimmed circle”: „The circle the search does not find draws its frame and its icon in its
  colour of D-331 mixed with `panel` at the share the token file gives, 80 %, and its label at the
  same share.”; task To do 6). The values come from the tokens Slice 8 added; the positions from the
  pure module. Its rules stand in `src/browser/maps-screen.css`. Written first, in a new
  `tests/view/region-strips.test.mjs` on the document imitation: each kind of circle, the padlock's
  condition, the link of a circle and none of a padlock, the counter and bar of a region with
  unopened maps, the strip of padlocks, the dimmed circle. The part is not yet on the screen: the walk
  of what it draws is Slice 12's, which mounts it (task To do 2-4 and 6, the part on the strips).
- **Change:** `src/browser/view/region-strips.tsx` · `src/browser/maps-screen.css` · `tests/view/region-strips.test.mjs`
- **Read:** `.runs/task-cycles/mapy/task.md:30-38` To do ·
  `.runs/task-cycles/mapy/task.md:614-614` Settlements to record · `.runs/task-cycles/mapy/task.md:620-620` Settlements to record ·
  `.runs/task-cycles/mapy/task.md:623-624` Settlements to record ·
  Foundation entries, rows 1, 4, 5, 7, 17, 35-37, 40 and 48-49 ·
  `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:12-52` Roles · `guidelines/styleguide-browser-view.md:100-168` No value in place of a design token ·
  `guidelines/styleguide-browser-view.md:633-672` A stylesheet of its own for each screen and each shared part ·
  `guidelines/styleguide-browser-view.md:1309-1558` Section headings, group headings and cards; The screen Mapy ·
  `src/browser/view/screen-address.ts` · `src/browser/view/credits.ts:370-388` the icons of the interface ·
  the module Slice 9 made, src/browser/view/strip-lines.ts ·
  `tests/view/page-document.mjs` · `tests/view/map-catalog.test.mjs:1-76` the head of a test of a part of Mapy ·
  mockup M:151-170 the circles · mockup M:181-209 the strips · mockup M:267-303 the drawing of a strip
- **Model:** same — raised from `cheaper` by the orchestrator in the review of the plan: the strips with a zigzag, a dashed path, circles in four states and a picture under a dark layer are drawn from measured values of the mockup
- **Risk:** none
- **Checks:** the failing cases first · `npm test -- tests/view/region-strips.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm run typecheck` ·
  `npm test -- tests/quality/test_function_and_file_size.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files
- **Depends on:** Slice 10 · Foundation entries, rows 1, 4, 5, 7, 17, 35-37, 40 and 48-49

Rows of the task's *Settlements to record* that the section above names:
- row 2 — Pas krainy stoi tam, gdzie gracz go zostawił, dopóki stoi ekran Mapy, a do pierwszej czekającej mapy przewija się przy wejściu na ekran Mapy z innego ekranu; pas krainy bez czekającej mapy otwiera się przy ostatniej rozwiązanej mapie krainy, a gdy żadna nie jest rozwiązana, na początku. [entry: D-331]
- row 3 — Obraz krainy stoi na pasie i na górze strony mapy w dwukrotnym powiększeniu pikseli, w obu układach, nigdy przeskalowany ułamkowo, pod ciemną warstwą, a pas dłuższy od obrazu powtarza obraz w bok. [entry: styleguide text (Slice 1)]
- row 8 — Kółko mapy otwiera stronę mapy od góry okna, z obrazem krainy i nazwą mapy w oknie; „← Mapy” wraca do „Krainy” przewiniętej w pionie tam, gdzie gracz ją zostawił, dopóki stoi ekran Mapy, a wejście na ekran Mapy z innego ekranu otwiera go od góry. [entry: D-325]
- row 9 — Kółko, którego wyszukiwarka nie znajduje, dalej działa i ma kolory D-331 przyciemnione tylko tak daleko, że jego ramka i ikona trzymają co najmniej 4,5:1 na tle kółka, a podpis pod nim może zgasnąć mocniej; „stands dimmed” obejmuje takie przyciemnienie kolorów, które daje kółku D-331. [entry: D-325]
- row 12 — Pas krainy, której każda mapa stoi jako kłódka, stoi przygaszony mocniej przyciemnionym samym obrazem krainy, ciemniejszą warstwą, a kółka kłódek i ich warunki stoją w pełnym kolorze, bez przezroczystości pasa. [entry: D-149]
- row 13 — Na ekranie Mapy kafelek postaci, której nie da się wybrać, i pas krainy samych kłódek stoją przygaszone przez role i przyciemnienie obrazu, nie przez przezroczystość, która spycha tekst i ramki poniżej progów D-42: kafelek — napisy i ramka w `text-disabled`, obraz postaci przyciemniony; pas — ciemniejsza warstwa na samym obrazie krainy, kółka kłódek i ich warunki w pełnym kolorze. Reguła mówi tylko o tych dwóch rzeczach ekranu Mapy; kółko, którego wyszukiwarka nie znajduje, gaśnie tak, jak daje wiersz 9. [entry: styleguide text (Slice 1)]
- row 14 — Kafelek postaci w karcie „Wyślij na wyprawę” strony mapy stoi stale na tle `highlight`, jaśniejszy od karty, jak na makiecie, z ramką w `control-border`, bo się go klika, a pod kursorem tło i ramka zostają. [entry: D-40 (the sentence of task 2, kept)]
- row 17 — W zakładce „Co daje” wiersz mapy ma pod nazwą i linię faktów mapy z jej krótkim żądaniem, tę samą co wiersz tej mapy w „Postęp”, i liczby zasobu swojej grupy, jak dziś: ile go na mapie i jak szybko wraca. [entry: D-325]

## From the orchestrator, after slices 8–10

- The values of the screen Mapy are tokens in `src/browser/tokens.css` (slice 8, report `.runs/task-cycles/mapy/reports/executor-8-report.md`), the pure functions of the strip are `src/browser/view/strip-lines.ts` (slice 9, report `reports/executor-9-report.md`: its `x` is the centre of a circle and `share` is a percentage, the view adds the half circle and the scroll offset), the tile look is in the shared pick cell (slice 10). The reports are yours to read for what they give.
- The dark layer of a strip of padlocks (0.3) and the darkening of a tile (0.5) are slice 8's values chosen by the agent and not seen by eye: look at them in your walk and say what you saw.

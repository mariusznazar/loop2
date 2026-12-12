# Handoff — slice 12 (executor, `make-change`), task `mapy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; any answer the orchestrator gives is the orchestrator's, never the human's approval.

## Where and how

- Worktree: `the worktree of the task`, branch `task/mapy`. Work from its root. The slice's base is `b75e759f`; no other agent writes in this worktree while you work.
- Method, read whole: `.the-way/task-cycle/change/SKILL.md`; your variant is „a slice, or the retry of a slice”; then `.the-way/task-cycle/change/slice.md` and the files the method names when the step that names them comes (`ui_check.md`, `walkthrough.md` where your slice changes what a user sees).
- Frozen task: `.runs/task-cycles/mapy/task.md`; the plan: `.runs/task-cycles/mapy/plan.md` (your slice, copied below, and the passages its *Read* names; the rest of the plan and of the task you read only where the slice names it). `cycle.md` and the other files of `.runs/task-cycles/mapy/` — handoffs, reports, findings — are not yours to read.
- Answers of step 4 of the cycle: trust boundary: **yes** (the part map names `assets/sprites/**`, `assets/icons/**`, `src/browser/view/screen-address.ts` and `src/browser/view/judging-cache.ts`); this slice's *Risk*: none; irreversible operation: no.
- Your directory for working copies: `.runs/executor-12/`. Report path: `.runs/task-cycles/mapy/reports/executor-12-report.md` (the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; name it exactly so). A red run you keep goes beside it as `reports/executor-12-red-run.txt`.
- Commits: your commits go to the branch `task/mapy` after `b75e759f`; `git add <path> …` by path, never `-A`, `.` or `commit -a`; messages in English in the style of the log (`git log --oneline -8`); tests first in their own commit where the method asks; commit before you return (a dirty tree returns to you).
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

## The foundation as it stands now (after the foundation step; ranges in the worktree at `b75e759f`)

Agents A–D wrote the entries of the plan's *Foundation entries* before slice 1. Note what differs from the plan's words: D-329's card held in the window is **D-504** and its dimmed tile and the words of its line are **D-505** (D-329 keeps rows 4, 5 and 18); D-40's binding sentences are unchanged (D-40 stood at its 600 words), so the colours of the padlock are quoted from D-149, and the frame and the dot of the picked tile from D-329 and D-499; where your *Goal* says a sentence of D-329 about the card held in the window, the dimmed tile or its words, quote D-504 or D-505 in a `decision:` line. Open whole each entry your slice changes or quotes:

- D-325: `foundations/decisions.md:11500-11519`
- D-331: `foundations/decisions.md:11622-11638`
- D-149: `foundations/decisions.md:6214-6228`
- D-499: `foundations/decisions.md:5702-5720`

## The slice, word for word (`.runs/task-cycles/mapy/plan.md`)

### Slice 12 — the top of the screen Mapy, its tabs and the strips in „Krainy”

- **Goal:** Under `#/mapy` the screen Mapy is one area: the title „Mapy”, beside it the search (its
  magnifying glass, label and hint as today, the shared text field), and the bar of tabs `ReactTabBar`
  with „Krainy”, „Co daje” and „Postęp”, the screen opening on „Krainy” with no text; under each tab
  its counter (Choices, „tab counters”: „Under the name of a tab of Mapy stands a counter as the
  mockup draws it: „{n} czeka” in `accent` under „Krainy” while a map waits, nothing at none; „lista
  po zasobach” in `text-label` under „Co daje”; „{m} z {n}” in `text-label` under „Postęp”, the
  solved maps over all the maps of the data.”); „Krainy” holds the strips of Slice 11
  (`region-strips.tsx`), given the text of the search; „Co daje” and „Postęp” hold today's lists of
  those views, whose new look is Slice 14's; the view „Dokąd” and the buttons of the views are gone.
  The tab and the text live while the screen stands, under both of its addresses (D-325). Under
  `#/mapy/{map}` the link „← Mapy” to `#/mapy` stands above today's card of the map and „Kto idzie”,
  which stand in place of the catalog until Slices 16 and 18 replace them, and „Wybierz mapę z
  listy.” is gone. The component modules follow Choices, „modules”. Written first: the cases of these
  requirements in `tests/view/map-catalog.test.mjs` and `tests/view/maps-screen.test.mjs`, the cases of
  the old two areas, the views as buttons and „Dokąd” removed or rewritten, each changed case naming
  the entry whose new wording forces it, and every line `decision:` of these files that the
  foundation check reports quoting the wording of Foundation entries, rows 1, 4 and 5; a map off the
  list of open maps still draws no page, and the case „a map off the list of open maps gives Siedziba:
  a map whose opening map is not solved” of `tests/view/screen-address.test.mjs` passes unchanged
  (task To do 4). The walk covers „Krainy” in both layouts, 1280 × 720 and 360 × 740 — the title,
  search and tabs, the strips with solved, waiting and padlock circles, a strip of padlocks, the
  dimmed circles while text is typed, a click on a circle opening the map — and the requirements
  Slice 11 left to it: task To do 2-4 and 6, the part on the strips.
- **Announced failing tests:** from this slice on `tests/view/account-screen.test.mjs`, whose flows go
  through the catalog's markup, fails where it reads the old catalog; Slice 22 rewrites it and holds
  it in its *Checks*. `tests/view/maps-record.test.mjs` fails where it reads the record in a row of
  „Dokąd”; Slice 26 rewrites those cases and holds it in its *Checks*.
- **Change:** `src/browser/view/maps-screen.tsx` · `src/browser/view/map-catalog.tsx` ·
  `src/browser/maps-screen.css` · `tests/view/map-catalog.test.mjs` · `tests/view/maps-screen.test.mjs`
- **Read:** `.runs/task-cycles/mapy/task.md:29-38` To do · `.runs/task-cycles/mapy/task.md:86-89` Acceptance criteria ·
  `.runs/task-cycles/mapy/task.md:252-252` Questions carried to cycle ·
  Foundation entries, rows 1, 4, 5, 35 and 39 ·
  `foundations/invariants.md:1408-1417` page-address-fragment ·
  `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:1359-1558` The screen Mapy ·
  the part Slice 11 made, src/browser/view/region-strips.tsx · `src/browser/view/controls/react-tab-bar.tsx` ·
  `tests/view/maps-screen.test.mjs:1-329` the head of the file and the cases of the catalog ·
  `tests/view/maps-screen.test.mjs:970-1016` the case of the two areas ·
  `tests/view/maps-screen.test.mjs:3009-3035` the case of update and dispose ·
  `.the-way/task-cycle/change/walkthrough.md` ·
  mockup M:38-66 the title, the search and the tabs · mockup M:221-231 their markup
- **Model:** same — raised from `cheaper` by the orchestrator in the review of the plan: the top of the screen, the tabs, the search and the strips are joined into one screen and the tests of `maps-screen` are rewritten
- **Risk:** none
- **Checks:** the failing cases first · `npm test -- tests/view/map-catalog.test.mjs` ·
  `npm test -- tests/view/maps-screen.test.mjs` · `npm test -- tests/view/region-strips.test.mjs` ·
  `npm test -- tests/view/screen-address.test.mjs` · `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm run typecheck` · `npm test -- tests/quality/test_function_and_file_size.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  `python -B .the-way/elements/common/foundation_check.py` (no report about the two test files) ·
  the walk of „Krainy” in both layouts, as `.claude/skills/loop2-play/SKILL.md` gives
- **Depends on:** Slice 11 · Foundation entries, rows 1, 4, 5, 35 and 39

Rows of the task's *Settlements to record* that the section above names:
- row 2 — Pas krainy stoi tam, gdzie gracz go zostawił, dopóki stoi ekran Mapy, a do pierwszej czekającej mapy przewija się przy wejściu na ekran Mapy z innego ekranu; pas krainy bez czekającej mapy otwiera się przy ostatniej rozwiązanej mapie krainy, a gdy żadna nie jest rozwiązana, na początku. [entry: D-331]
- row 8 — Kółko mapy otwiera stronę mapy od góry okna, z obrazem krainy i nazwą mapy w oknie; „← Mapy” wraca do „Krainy” przewiniętej w pionie tam, gdzie gracz ją zostawił, dopóki stoi ekran Mapy, a wejście na ekran Mapy z innego ekranu otwiera go od góry. [entry: D-325]
- row 9 — Kółko, którego wyszukiwarka nie znajduje, dalej działa i ma kolory D-331 przyciemnione tylko tak daleko, że jego ramka i ikona trzymają co najmniej 4,5:1 na tle kółka, a podpis pod nim może zgasnąć mocniej; „stands dimmed” obejmuje takie przyciemnienie kolorów, które daje kółku D-331. [entry: D-325]
- row 12 — Pas krainy, której każda mapa stoi jako kłódka, stoi przygaszony mocniej przyciemnionym samym obrazem krainy, ciemniejszą warstwą, a kółka kłódek i ich warunki stoją w pełnym kolorze, bez przezroczystości pasa. [entry: D-149]
- row 17 — W zakładce „Co daje” wiersz mapy ma pod nazwą i linię faktów mapy z jej krótkim żądaniem, tę samą co wiersz tej mapy w „Postęp”, i liczby zasobu swojej grupy, jak dziś: ile go na mapie i jak szybko wraca. [entry: D-325]

## From the orchestrator, after slice 11

- Slice 11 made the part `src/browser/view/region-strips.tsx` (report `.runs/task-cycles/mapy/reports/executor-11-report.md`, yours to read). It left a gap against mockup M that this slice closes, and the orchestrator widens your *Change* by `src/browser/view/region-strips.tsx`, `tests/view/region-strips.test.mjs` and `src/browser/tokens.css` for it: the circle's drop shadow, the glow ring of the circle that waits, the colour and the dark shadow of the label under a circle and the size of the glyph in a circle are values of mockup M that slice 11 did not draw or took from the nearest token. Read their lines in mockup M (the circles' CSS around lines 180–215 of `mapy.html`), add each as a token with its `Source:` as the styleguide rule on values gives, draw the shadow and the ring, and say what you measured. Tokens the file already has stay.
- The condition under a padlock on the open strips is faint (slice 11 measured 2.29–2.92:1 against the mean colour of the pictures at brightness 0.5): D-42 judges short labels on a darkened picture by eye, so change nothing for it; in your walk say what you saw and name the screenshots' place as `task-cycle/change/ui_check.md` gives.

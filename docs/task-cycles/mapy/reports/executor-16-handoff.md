# Handoff — slice 16 (executor, `make-change`), task `mapy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; any answer the orchestrator gives is the orchestrator's, never the human's approval.

## Where and how

- Worktree: `the worktree of the task`, branch `task/mapy`. Work from its root. The slice's base is `26a6a6d8`; no other agent writes in this worktree while you work.
- Method, read whole: `.the-way/task-cycle/change/SKILL.md`; your variant is „a slice, or the retry of a slice”; then `.the-way/task-cycle/change/slice.md` and the files the method names when the step that names them comes (`ui_check.md`, `walkthrough.md` where your slice changes what a user sees).
- Frozen task: `.runs/task-cycles/mapy/task.md`; the plan: `.runs/task-cycles/mapy/plan.md` (your slice, copied below, and the passages its *Read* names; the rest of the plan and of the task you read only where the slice names it). `cycle.md` and the other files of `.runs/task-cycles/mapy/` — handoffs, reports, findings — are not yours to read.
- Answers of step 4 of the cycle: trust boundary: **yes** (the part map names `assets/sprites/**`, `assets/icons/**`, `src/browser/view/screen-address.ts` and `src/browser/view/judging-cache.ts`); this slice's *Risk*: none; irreversible operation: no.
- Your directory for working copies: `.runs/executor-16/`. Report path: `.runs/task-cycles/mapy/reports/executor-16-report.md` (the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; name it exactly so). A red run you keep goes beside it as `reports/executor-16-red-run.txt`.
- Commits: your commits go to the branch `task/mapy` after `26a6a6d8`; `git add <path> …` by path, never `-A`, `.` or `commit -a`; messages in English in the style of the log (`git log --oneline -8`); tests first in their own commit where the method asks; commit before you return (a dirty tree returns to you).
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

## The foundation as it stands now (after the foundation step; ranges in the worktree at `26a6a6d8`)

Agents A–D wrote the entries of the plan's *Foundation entries* before slice 1. Note what differs from the plan's words: D-329's card held in the window is **D-504** and its dimmed tile and the words of its line are **D-505** (D-329 keeps rows 4, 5 and 18); D-40's binding sentences are unchanged (D-40 stood at its 600 words), so the colours of the padlock are quoted from D-149, and the frame and the dot of the picked tile from D-329 and D-499; where your *Goal* says a sentence of D-329 about the card held in the window, the dimmed tile or its words, quote D-504 or D-505 in a `decision:` line. Open whole each entry your slice changes or quotes:

- D-325: `foundations/decisions.md:11500-11519`
- D-327: `foundations/decisions.md:11539-11557`
- D-133: `foundations/decisions.md:6103-6142`
- D-134: `foundations/decisions.md:6143-6157`
- D-328: `foundations/decisions.md:11558-11577`
- D-333: `foundations/decisions.md:11656-11680`
- glossary „page of a map”: `foundations/glossary.md:375-380`
- D-272: `foundations/decisions.md:5450-5510`

## The slice, word for word (`.runs/task-cycles/mapy/plan.md`)

### Slice 16 — the page of a map

- **Goal:** Under `#/mapy/{map}`, in place of the catalog and under „← Mapy”, stands the page of the
  map (task To do 8-9; Foundation entries, rows 1, 2, 6-9, 12, 40 and 44), drawn by a new
  `src/browser/view/map-page.tsx` from the words of `map-lines.ts` (Slice 15 made them: the tag, „Cel”
  with its bars, „Teren”, „Co tu jest” and „Odbiera”), in place of `src/browser/view/map-card.tsx`,
  which is removed: at its top the picture of the map's region (Slice 7) at twice its pixels under the
  dark gradient (Settlements to record, row 3; Choices, „strip geometry” for its heights: „The strip
  is 200 px high in the computer layout and 180 px in the phone layout, the top of the page of a map
  180 px and 120 px; the picture of the region stands at twice its pixels in both layouts,
  1344 × 200 px, centred in height, the part outside the area cut off.”), on it the name of the map at
  the size of the title of a screen, 24 px in both layouts, the tag „✓ rozwiązana” in `positive` or
  „● czeka” in `accent` beside it and the name of the region under it, short labels with a dark
  shadow (D-272); under it, in the computer layout, „Cel” in the left column with „Teren” and „Co tu
  jest” side by side under it and „Odbiera” under that pair across the left column (Settlements to
  record, row 10), the right column, 380 px wide, holding today's „Kto idzie” until Slice 18 puts the
  card there; in the phone layout all one under another in that order. Each section is a card with its
  heading (D-276). A map whose opening map is not solved still draws no page. Written first: these
  cases in a new `tests/view/map-page.test.mjs`, the card's cases of `tests/view/maps-screen.test.mjs`
  removed or moved there, each naming the entry that forces it; every line `decision:` of these files
  that the foundation check reports quotes the wording of Foundation entries, rows 1, 2 and 6-9; the
  record of D-440 on the page is Slice 26's. The walk covers the page of Skraj lasu, of Las — głębiej
  (a creature, the opener), of Zbocze (the stones) and of a map with „Odbiera”, in both layouts, and
  „Otwarte: {mapa} →” after a completion landing on the page (D-53, D-132).
- **Announced failing tests:** from this slice on `tests/view/hints-maps-screen.test.mjs`, which finds
  hint 1 on the card of a map, fails; Slice 20 rewrites it and holds it in its *Checks*.
- **Change:** `src/browser/view/map-page.tsx` · `src/browser/view/map-card.tsx` ·
  `src/browser/view/maps-screen.tsx` · `src/browser/maps-screen.css` · `tests/view/map-page.test.mjs` ·
  `tests/view/maps-screen.test.mjs`
- **Read:** `.runs/task-cycles/mapy/task.md:44-45` To do · `.runs/task-cycles/mapy/task.md:614-614` Settlements to record ·
  `.runs/task-cycles/mapy/task.md:621-621` Settlements to record ·
  Foundation entries, rows 1, 2, 6-9 and 40 · `src/browser/view/map-lines.ts` ·
  `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:1359-1558` The screen Mapy ·
  `tests/view/maps-screen.test.mjs:1-232` the head of the file ·
  `tests/view/maps-screen.test.mjs:330-757` the cases of the card ·
  `tests/view/maps-screen.test.mjs:872-1016` the cases of the roles and of the parts' headings ·
  `.the-way/task-cycle/change/walkthrough.md` · mockup M:95-111 the top and the columns · mockup M:305-321 their markup
- **Model:** same — raised from `cheaper` by the orchestrator in the review of the plan: the page of a map holds six files and every number of it is read from the simulation's functions
- **Risk:** none
- **Checks:** the failing cases first · `npm test -- tests/view/map-page.test.mjs` · `npm test -- tests/view/maps-screen.test.mjs` ·
  `npm test -- tests/view/screen-address.test.mjs` ·
  `npm test -- tests/view/end-window-game.test.mjs` · `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm run typecheck` · `npm test -- tests/quality/test_function_and_file_size.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  `python -B .the-way/elements/common/foundation_check.py` (no report about the two test files) ·
  the walk of the page in both layouts, as `.claude/skills/loop2-play/SKILL.md` gives
- **Depends on:** Slice 15 · Foundation entries, rows 1, 2, 6-9 and 40

Rows of the task's *Settlements to record* that the section above names:
- row 3 — Obraz krainy stoi na pasie i na górze strony mapy w dwukrotnym powiększeniu pikseli, w obu układach, nigdy przeskalowany ułamkowo, pod ciemną warstwą, a pas dłuższy od obrazu powtarza obraz w bok. [entry: styleguide text (Slice 1)]
- row 8 — Kółko mapy otwiera stronę mapy od góry okna, z obrazem krainy i nazwą mapy w oknie; „← Mapy” wraca do „Krainy” przewiniętej w pionie tam, gdzie gracz ją zostawił, dopóki stoi ekran Mapy, a wejście na ekran Mapy z innego ekranu otwiera go od góry. [entry: D-325]
- row 9 — Kółko, którego wyszukiwarka nie znajduje, dalej działa i ma kolory D-331 przyciemnione tylko tak daleko, że jego ramka i ikona trzymają co najmniej 4,5:1 na tle kółka, a podpis pod nim może zgasnąć mocniej; „stands dimmed” obejmuje takie przyciemnienie kolorów, które daje kółku D-331. [entry: D-325]
- row 10 — W układzie komputera „Odbiera” stoi pod parą „Teren” i „Co tu jest”, na całą szerokość lewej kolumny. [entry: D-327]
- row 17 — W zakładce „Co daje” wiersz mapy ma pod nazwą i linię faktów mapy z jej krótkim żądaniem, tę samą co wiersz tej mapy w „Postęp”, i liczby zasobu swojej grupy, jak dziś: ile go na mapie i jak szybko wraca. [entry: D-325]

## From the orchestrator, after slices 12–15

- Slice 15's report, `.runs/task-cycles/mapy/reports/executor-15-retry-report.md`, lists the page's functions and types under „The page's functions”; use them. It kept the old exports of `src/browser/view/map-lines.ts` that `map-card.tsx` imports: this slice replaces the card, so remove from `map-lines.ts` and from `tests/view/map-lines.test.mjs` the words of the old card that nothing imports any more. The orchestrator widens your *Change* by `src/browser/view/map-lines.ts`, `tests/view/map-lines.test.mjs` and `src/browser/tokens.css`.
- Tokens: the page-top text colours (`#fff`, `#e9e1d6`) and the gradient stop (50 %) of mockup M are not in the token file (slice 8's report, `reports/executor-8-report.md`); add each as a token with its `Source:` in this slice.
- The pieces of an item: D-327 reads as a bar for the pieces and the report of slice 15 says `goalBars` gives the bar and `holdRow` a row „{n} × {przedmiot} w plecaku”. Follow mockup M's markup of „Cel”: where the mockup draws both, both stand; where one, only that one — say in your report what the mockup showed.
- The page's picture and name in the window: slice 13 made the page open at the top of the window; this slice gives it the picture of the region and the name, so the opening at the top shows them (task *To do* 8, Settlements row 8).
- The screenshots of your walk go to the public screenshots repository on the branch `loop2/mapy` as the earlier slices' did; the record holds addresses only.

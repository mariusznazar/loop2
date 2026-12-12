# Handoff — slice 13 (executor, `make-change`), task `mapy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; any answer the orchestrator gives is the orchestrator's, never the human's approval.

## Where and how

- Worktree: `the worktree of the task`, branch `task/mapy`. Work from its root. The slice's base is `1daa304a`; no other agent writes in this worktree while you work.
- Method, read whole: `.the-way/task-cycle/change/SKILL.md`; your variant is „a slice, or the retry of a slice”; then `.the-way/task-cycle/change/slice.md` and the files the method names when the step that names them comes (`ui_check.md`, `walkthrough.md` where your slice changes what a user sees).
- Frozen task: `.runs/task-cycles/mapy/task.md`; the plan: `.runs/task-cycles/mapy/plan.md` (your slice, copied below, and the passages its *Read* names; the rest of the plan and of the task you read only where the slice names it). `cycle.md` and the other files of `.runs/task-cycles/mapy/` — handoffs, reports, findings — are not yours to read.
- Answers of step 4 of the cycle: trust boundary: **yes** (the part map names `assets/sprites/**`, `assets/icons/**`, `src/browser/view/screen-address.ts` and `src/browser/view/judging-cache.ts`); this slice's *Risk*: none; irreversible operation: no.
- Your directory for working copies: `.runs/executor-13/`. Report path: `.runs/task-cycles/mapy/reports/executor-13-report.md` (the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; name it exactly so). A red run you keep goes beside it as `reports/executor-13-red-run.txt`.
- Commits: your commits go to the branch `task/mapy` after `1daa304a`; `git add <path> …` by path, never `-A`, `.` or `commit -a`; messages in English in the style of the log (`git log --oneline -8`); tests first in their own commit where the method asks; commit before you return (a dirty tree returns to you).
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

## The foundation as it stands now (after the foundation step; ranges in the worktree at `1daa304a`)

Agents A–D wrote the entries of the plan's *Foundation entries* before slice 1. Note what differs from the plan's words: D-329's card held in the window is **D-504** and its dimmed tile and the words of its line are **D-505** (D-329 keeps rows 4, 5 and 18); D-40's binding sentences are unchanged (D-40 stood at its 600 words), so the colours of the padlock are quoted from D-149, and the frame and the dot of the picked tile from D-329 and D-499; where your *Goal* says a sentence of D-329 about the card held in the window, the dimmed tile or its words, quote D-504 or D-505 in a `decision:` line. Open whole each entry your slice changes or quotes:

- D-325: `foundations/decisions.md:11500-11519`
- D-331: `foundations/decisions.md:11622-11638`

## The slice, word for word (`.runs/task-cycles/mapy/plan.md`)

### Slice 13 — the strips scroll sideways, and the screen keeps its places

- **Goal:** A strip longer than its area scrolls sideways inside its own frame, the page keeping the
  width of the window (D-396): by the arrows at the heading of its region in the computer layout
  (Choices, „arrows”: „The arrows at the heading of a region are plain shared buttons in the variant
  `square` with the sign „‹” or „›”, named „W lewo” and „W prawo”, inactive at the end their strip
  stands at, and none stands in the phone layout, where the strip scrolls by a drag.”), each moving
  the strip by most of its width, and by a drag in the phone layout; with a fade at each edge beyond
  which circles stand and the counter „jeszcze {n} →” of the circles whose centre stands beyond the
  right edge, padlocks included, gone at none (task To do 5; the count from Slice 9's module). A strip
  opens at the circle Slice 9 names (the first map that waits, else the last solved, else the start)
  when the player enters Mapy from another screen; while the screen stands each strip keeps where the
  player left it, also after „← Mapy” (Settlements to record, row 2). A click or tap on a circle opens
  the page at the top of the window, its picture and name in the window; „← Mapy” brings the catalog
  back at the vertical place the player left, whatever tab stands (Choices, „vertical place of the
  lists”: „The catalog keeps one vertical place while the screen Mapy stands, whatever tab stands:
  „← Mapy” brings it back, and entering the screen from another opens it at the top.”), and entering
  Mapy from another screen opens it at the top (Settlements to record, row 8). Written first: these
  cases in a new `tests/view/maps-scroll.test.mjs` on the document imitation and in
  `tests/view/region-strips.test.mjs` — the opening place of each kind of region, the place kept after
  „← Mapy”, the counter and the arrows at the ends, the vertical places. The walk in a real browser
  at 1280 × 720 and 360 × 740 covers the arrows, the drag, the fades, the counter, the opening place,
  the place kept after „← Mapy” and the vertical places after a circle and after „← Mapy”, and the
  measure of the phone layout, which lists the strip as content wider than its box and nothing else
  new.
- **Change:** `src/browser/view/region-strips.tsx` · `src/browser/view/maps-screen.tsx` ·
  `src/browser/maps-screen.css` · `tests/view/region-strips.test.mjs` · `tests/view/maps-scroll.test.mjs`
- **Read:** `.runs/task-cycles/mapy/task.md:34-36` To do · `.runs/task-cycles/mapy/task.md:249-249` Questions carried to cycle ·
  `.runs/task-cycles/mapy/task.md:613-613` Settlements to record · `.runs/task-cycles/mapy/task.md:619-619` Settlements to record ·
  Foundation entries, rows 1, 4 and 41 · the module Slice 9 made, src/browser/view/strip-lines.ts ·
  `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:878-990` Nothing scrolls to the side; Everything is done by touch; A change is checked in both layouts ·
  `guidelines/styleguide-browser-view.md:1195-1212` Focus does not fall to the page ·
  `guidelines/styleguide-browser-view.md:1359-1558` The screen Mapy ·
  `src/browser/view/over-screen.tsx:1-60` the layout read from the page area ·
  `src/browser/view/run-entry.ts:250-270` the screen of a map run opened at the top ·
  `src/browser/view/maps-entry.ts` · `.the-way/task-cycle/change/walkthrough.md` · `.claude/skills/loop2-play/SKILL.md` ·
  mockup M:181-209 the strips · mockup M:286-300 the scroll, the fades and the counter
- **Model:** same — the places of the strips and of the window across the two addresses and the two layouts are measured in a real browser, which the document imitation does not prove
- **Risk:** none
- **Checks:** the failing cases first · `npm test -- tests/view/maps-scroll.test.mjs` ·
  `npm test -- tests/view/region-strips.test.mjs` · `npm test -- tests/view/maps-screen.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm run typecheck` ·
  `npm test -- tests/quality/test_function_and_file_size.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  the walk in both layouts, as `.claude/skills/loop2-play/SKILL.md` gives
- **Depends on:** Slice 12 · Foundation entries, rows 1, 4 and 41

Rows of the task's *Settlements to record* that the section above names:
- row 2 — Pas krainy stoi tam, gdzie gracz go zostawił, dopóki stoi ekran Mapy, a do pierwszej czekającej mapy przewija się przy wejściu na ekran Mapy z innego ekranu; pas krainy bez czekającej mapy otwiera się przy ostatniej rozwiązanej mapie krainy, a gdy żadna nie jest rozwiązana, na początku. [entry: D-331]
- row 8 — Kółko mapy otwiera stronę mapy od góry okna, z obrazem krainy i nazwą mapy w oknie; „← Mapy” wraca do „Krainy” przewiniętej w pionie tam, gdzie gracz ją zostawił, dopóki stoi ekran Mapy, a wejście na ekran Mapy z innego ekranu otwiera go od góry. [entry: D-325]
- row 9 — Kółko, którego wyszukiwarka nie znajduje, dalej działa i ma kolory D-331 przyciemnione tylko tak daleko, że jego ramka i ikona trzymają co najmniej 4,5:1 na tle kółka, a podpis pod nim może zgasnąć mocniej; „stands dimmed” obejmuje takie przyciemnienie kolorów, które daje kółku D-331. [entry: D-325]
- row 17 — W zakładce „Co daje” wiersz mapy ma pod nazwą i linię faktów mapy z jej krótkim żądaniem, tę samą co wiersz tej mapy w „Postęp”, i liczby zasobu swojej grupy, jak dziś: ile go na mapie i jak szybko wraca. [entry: D-325]

## From the orchestrator, after slice 12

- Slice 12 made the screen's top, tabs and strips mounted (report `.runs/task-cycles/mapy/reports/executor-12-report.md`, yours to read); slice 11's part is `src/browser/view/region-strips.tsx`. The screenshots of earlier walks lie in the public screenshots repository on the branch `loop2/mapy`; yours go there too, as `task-cycle/change/ui_check.md` gives, and the record holds their addresses, never the files.
- The places that stand while the screen stands (the strip of each region, the vertical place of „Krainy”) are measured in a real browser at both sizes, not on the document imitation alone; say in the report what you measured and how.

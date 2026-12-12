# Handoff — slice 14 (executor, `make-change`), task `mapy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; any answer the orchestrator gives is the orchestrator's, never the human's approval.

## Where and how

- Worktree: `the worktree of the task`, branch `task/mapy`. Work from its root. The slice's base is `04ec2616`; no other agent writes in this worktree while you work.
- Method, read whole: `.the-way/task-cycle/change/SKILL.md`; your variant is „a slice, or the retry of a slice”; then `.the-way/task-cycle/change/slice.md` and the files the method names when the step that names them comes (`ui_check.md`, `walkthrough.md` where your slice changes what a user sees).
- Frozen task: `.runs/task-cycles/mapy/task.md`; the plan: `.runs/task-cycles/mapy/plan.md` (your slice, copied below, and the passages its *Read* names; the rest of the plan and of the task you read only where the slice names it). `cycle.md` and the other files of `.runs/task-cycles/mapy/` — handoffs, reports, findings — are not yours to read.
- Answers of step 4 of the cycle: trust boundary: **yes** (the part map names `assets/sprites/**`, `assets/icons/**`, `src/browser/view/screen-address.ts` and `src/browser/view/judging-cache.ts`); this slice's *Risk*: none; irreversible operation: no.
- Your directory for working copies: `.runs/executor-14/`. Report path: `.runs/task-cycles/mapy/reports/executor-14-report.md` (the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; name it exactly so). A red run you keep goes beside it as `reports/executor-14-red-run.txt`.
- Commits: your commits go to the branch `task/mapy` after `04ec2616`; `git add <path> …` by path, never `-A`, `.` or `commit -a`; messages in English in the style of the log (`git log --oneline -8`); tests first in their own commit where the method asks; commit before you return (a dirty tree returns to you).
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

## The foundation as it stands now (after the foundation step; ranges in the worktree at `04ec2616`)

Agents A–D wrote the entries of the plan's *Foundation entries* before slice 1. Note what differs from the plan's words: D-329's card held in the window is **D-504** and its dimmed tile and the words of its line are **D-505** (D-329 keeps rows 4, 5 and 18); D-40's binding sentences are unchanged (D-40 stood at its 600 words), so the colours of the padlock are quoted from D-149, and the frame and the dot of the picked tile from D-329 and D-499; where your *Goal* says a sentence of D-329 about the card held in the window, the dimmed tile or its words, quote D-504 or D-505 in a `decision:` line. Open whole each entry your slice changes or quotes:

- D-325: `foundations/decisions.md:11500-11519`
- D-149: `foundations/decisions.md:6214-6228`
- D-134: `foundations/decisions.md:6143-6157`
- D-464: `foundations/decisions.md:6417-6433`
- D-466: `foundations/decisions.md:6449-6463`

## The slice, word for word (`.runs/task-cycles/mapy/plan.md`)

### Slice 14 — „Co daje” and „Postęp” in the new look

- **Goal:** „Co daje” and „Postęp” are lists in the new look, with no new mockup (task To do 7): a row
  is a link to `#/mapy/{map}` with the state circle (filled once solved, D-134), the name and the
  short demand of the map. A row of „Co daje” holds under the name two lines, as Choices, „lines of
  „Co daje”” gives: „A row of „Co daje” holds under the name first the line of the facts of the map,
  with its short demand, and under it the numbers of the resource of its group.” — the facts line
  being the one the row of that map in „Postęp” holds (today `rowFacts`), the numbers being today's
  „≈ {n} z {kafelki} · po {zapas}” and „+1 co {min} min” or „nie wraca” in `warning`
  (Settlements to record, row 17); the search finds by the name of the map or of a resource as today,
  so the groups and what stays in them do not change (the case „the search by a resource's name keeps
  that resource's group and no other” of `tests/view/catalog-lines.test.mjs` keeps passing). „Postęp”
  shows each region of the data with its heading, a region with no open map included, its open maps
  in the order of the data and an empty place with no name for each map not yet opened, as today a
  dashed line in `text-disabled` of three lengths in turn, none while text is typed. The number of
  D-440 stands in the row of the map in both lists. The words of the lists come from
  `src/browser/view/catalog-lines.ts`, which loses the view „Dokąd”; the sentence when nothing
  matches stays „Nic nie pasuje do „{zapytanie}”.” in `text-secondary`. Written first: these cases in
  `tests/view/catalog-lines.test.mjs` and `tests/view/map-catalog.test.mjs`, each changed case naming
  the entry that forces it, and every line `decision:` of these files that the foundation check
  reports quoting the wording of Foundation entries, rows 1, 5, 7, 10, 11 and 44; the cases of the
  record in `tests/view/maps-record.test.mjs` are Slice 26's. The walk covers both tabs in both
  layouts, with and without text typed, a region with no open map and the record of Las — matecznik
  after a judging.
- **Change:** `src/browser/view/catalog-lines.ts` · `src/browser/view/map-catalog.tsx` ·
  `src/browser/maps-screen.css` · `tests/view/catalog-lines.test.mjs` · `tests/view/map-catalog.test.mjs`
- **Read:** `.runs/task-cycles/mapy/task.md:37-43` To do · `.runs/task-cycles/mapy/task.md:250-250` Questions carried to cycle ·
  `.runs/task-cycles/mapy/task.md:628-628` Settlements to record ·
  Foundation entries, rows 1, 5, 7, 10, 11 and 44 ·
  `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:1359-1558` The screen Mapy ·
  `.the-way/task-cycle/change/walkthrough.md`
- **Model:** same — raised from `cheaper` by the orchestrator in the review of the plan: two lists with the search, the empty places and the record, in a file the size rule watches
- **Risk:** none
- **Checks:** the failing cases first · `npm test -- tests/view/catalog-lines.test.mjs` ·
  `npm test -- tests/view/map-catalog.test.mjs` ·
  `npm test -- tests/invariants/test_content_identifiers.py` · `npm run typecheck` ·
  `npm test -- tests/quality/test_function_and_file_size.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  `python -B .the-way/elements/common/foundation_check.py` (no report about the two test files) ·
  the walk of both tabs in both layouts, as `.claude/skills/loop2-play/SKILL.md` gives
- **Depends on:** Slice 13 · Foundation entries, rows 1, 5, 7, 10, 11 and 44

Rows of the task's *Settlements to record* that the section above names:
- row 8 — Kółko mapy otwiera stronę mapy od góry okna, z obrazem krainy i nazwą mapy w oknie; „← Mapy” wraca do „Krainy” przewiniętej w pionie tam, gdzie gracz ją zostawił, dopóki stoi ekran Mapy, a wejście na ekran Mapy z innego ekranu otwiera go od góry. [entry: D-325]
- row 9 — Kółko, którego wyszukiwarka nie znajduje, dalej działa i ma kolory D-331 przyciemnione tylko tak daleko, że jego ramka i ikona trzymają co najmniej 4,5:1 na tle kółka, a podpis pod nim może zgasnąć mocniej; „stands dimmed” obejmuje takie przyciemnienie kolorów, które daje kółku D-331. [entry: D-325]
- row 12 — Pas krainy, której każda mapa stoi jako kłódka, stoi przygaszony mocniej przyciemnionym samym obrazem krainy, ciemniejszą warstwą, a kółka kłódek i ich warunki stoją w pełnym kolorze, bez przezroczystości pasa. [entry: D-149]
- row 17 — W zakładce „Co daje” wiersz mapy ma pod nazwą i linię faktów mapy z jej krótkim żądaniem, tę samą co wiersz tej mapy w „Postęp”, i liczby zasobu swojej grupy, jak dziś: ile go na mapie i jak szybko wraca. [entry: D-325]

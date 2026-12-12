# Handoff — the unread decisions (`review-change`), task `mapy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; any answer the orchestrator gives is the orchestrator's, never the human's approval. You made no part of this change and wrote no review of it.

## Why you read

The review of the whole change left part of its selection unread, and the human asked for it to be read in this request (correction 1). The remarks, word for word, as the human gave them (`reports/correction-1-remarks.md`; they bind):

Uwagi doradcy dnia w imieniu Mariusza

1. Stany niewidziane w działającej grze (odznaka „wszystkie dwanaście ziaren”, linie ziaren, komunikat pustego wyszukiwania, linia wyłączanej umiejętności, Firefox, Edge, prawdziwy telefon) — przepuść: zachowanie trzymają testy.

2. Trzy drobiazgi — bez zmian w tym PR-ze:
   - warunek pod kłódką słabo czytelny na jasnym pasie — dopisany jako punkt *To do* 23 do zadania 4 (ekran_wyprawy_loop2.md), następnego w kolejce;
   - podpowiedź nad kartą na telefonie mija przycisk o 3 px — do doprecyzowania zadania 6 (samouczek), które przebudowuje podpowiedzi;
   - kontrolka z fokusem za paskiem u dołu w wąskim oknie (niesprawdzone) — przepuść.

3. Niepełne czytanie recenzenta całości (12 z 76 decyzji w całości) — popraw w tym PR-ze: świeży czytelnik czyta w całości pozostałe wybrane decyzje (najpierw te, które ruszają też zadania 4–7: D-39, D-40, D-42, D-44, D-217, D-274, D-276, D-280, D-282, D-287, D-325, D-327, D-329, D-331, D-504) oraz nowe testy; to, co znajdzie, idzie do tej samej rundy poprawek.

4.–9. (You accept by merging) — przyjęte; pozycję 5 (brak oceny programu dla zajętej postaci) doradca zapisuje Mariuszowi do decyzji po zobaczeniu gry.

Your share of point 3: read **whole** every decision of the earlier review's selection that it did not read whole, those the remarks name first (D-39, D-40, D-42, D-44, D-217, D-274, D-276, D-280, D-282, D-287, D-325, D-327, D-329, D-331, D-504), then the rest of the decisions it listed in full (make the index of the same selection with `python -B .the-way/elements/common/decision_index.py` and the switches its *Unread material* gives, `--decision` for the entries the task's *Decisions in play* and sources name, into your own directory), and, of those it saw by heading alone, every one whose question bears on the change. A decision read whole is its heading to the next, with *Verification*, *Rationale* and *Rejected*. For each, compare it with what the change does (the diff, the code, the styleguide) and with the other entries you read: report a contradiction between entries, between an entry and the code, or between an entry and the styleguide, a promise the screen does not keep, and a *Verification* that names a test, control or screen that does not stand. Say in your report how many decisions you read whole, by number.

## Where and how

- Method, read whole: `.the-way/task-cycle/review/SKILL.md`; then the files it names when the step that names them comes.
- Worktree: `the worktree of the task`, branch `task/mapy`. The range under review: base `d88545cf`, head `0143c683` (`git diff d88545cf..0143c683`; confirm `git rev-parse HEAD`). Read-only: you change nothing and commit nothing.
- Frozen task: `.runs/task-cycles/mapy/task.md` (read what your share needs, its *To do*, *Acceptance criteria*, *Questions to settle* answers and *Settlements to record* among it). Plan: `.runs/task-cycles/mapy/plan.md`.
- What the review of the whole change read and did not read, copied from its report (`reports/review-whole-report.md`, which you read only for this section and for no finding):

## Unread material

- **Decisions:** the index of my selection (`decision_index.py --section "Screen Mapy and Siedziba" --section "Look of the browser view: styleguide, controls, pictures and fonts" --section "Judging a program" --section "Tutorial" --part browser-view --part simulation --part agent-workflow` plus `--decision` for the 61 entries of the task's *Decisions in play* and its sources) listed 76 in full and 361 by heading. **I read 12 decisions whole:** D-327, D-328, D-329, D-330, D-331, D-332, D-333, D-389, D-502, D-503, D-504, D-505. Read in part: D-274 (binding sentences and the start of *Verification*), D-439 (first two paragraphs and the start of *Verification*), D-325 and D-149 (binding sentences), D-43 (binding sentence and *Verification*), D-217 (two lines). Bearing on the change and not read whole: D-325, D-149, D-217, D-287, D-39, D-280, D-282, D-53, D-133, D-134, D-170, D-180, D-188, D-243, D-244, D-440, D-441, D-499, D-40, D-42, D-272, D-276, D-396, D-271 and the other entries of *Decisions in play* — read through their projected wording in `task.md` and the foundation agents' reports, not in the log. The index itself I read by filtered search, not whole.
- **Guidelines:** `guidelines/styleguide-browser-view.md` (46 900 words) — read only the rule „The screen Mapy” (1402–1479) and lines 503–520; `guidelines/coding.md` — only „Size of a function and a file”; `guidelines/testing.md` — only line 178; `guidelines/coding-browser-module.md` and `src/browser/AGENTS.md` — not read.
- **Task and plan:** `task.md` read whole. `plan.md`: lines 1–150 and 1131–1200, and lines found by search; the slices 2–26 not read whole.
- **Reports:** whole — `foundation-a-report.md`, `foundation-d-report.md`, `executor-21-report.md`, `executor-25-report.md`; in part — `executor-12-report.md` (39–108), `foundation-b`, `-c`, `-e` (concerns and entries), the own-work checks and concerns of executors 1, 2, 8–18, 20, 22, 23, 26, the line of D-439 in `executor-19-report.md`. Not read: executors 3–7, 15 (first), 19 (but one line), 24, and the reports of the slice reviews and the fix (their findings taken from the handoff).
- **Code:** read whole — `send-lines.ts`, `send-card.tsx`, `maps-screen.tsx`, `maps-phone-bar.tsx`, `strip-lines.ts`, `region-strips.tsx`; in part — `map-page.tsx` (1–80), `maps-screen.css` (280–580, 1100–1211), `react-pick-cell.tsx`, the diffs of `test_design_token_contrast.py`, `README.md`, `maps.ts`, `hints.ts`, `test_icon_credits.py`, `judging-cache-gear.test.mjs`, `maps-entry.ts`, `team-lines.ts`, `character-portrait.tsx`. Not read: `map-catalog.tsx`, `catalog-lines.ts`, `map-lines.ts`, the diffs of `styles.css`, `tokens.css` (but two tokens), the kitchen sink, the play skill, `coding-browser-module.md`, the diff of `decisions.md` outside the entries named, the styleguide's diff outside its Mapy rule, and the test files beyond the passages named (so a test that asserts nothing could stand among the 11 667 added lines unseen).
- **Sources:** mockup M and the definition — not opened; their lines were taken from the task and the executors' measurements.

- What is already known and recorded, so you do not report it again as new: the items of the request's *For you to decide* and the lists *Minor findings* and *Findings outside the task's scope* of `.runs/task-cycles/mapy/request.md`. The human accepted items 4–9 of that description and let items 1 and 2 through; report a contradiction you find even where it touches them.
- Human decisions since that review: D-504 holds the card in the window only once the page has scrolled it to the top of the window; D-506 records that the page judges only for the picked character.
- Trust boundary: yes (`assets/sprites/**`, `assets/icons/**`, `src/browser/view/screen-address.ts`, `src/browser/view/judging-cache.ts`). Irreversible operation: no.
- Your directory for working copies: `.runs/review-reading-decisions/`. Report: `.runs/task-cycles/mapy/reports/review-reading-decisions-report.md` (first line `PASS <sha>` or `FAIL <sha>`; name it exactly so), with each finding graded and marked whether within the task and whether it contradicts a settlement, the checks you ran, **Unread material** (what of your share you did not read, or `none`) and **Searches not found or unclear**.
- The product's full gate (`npm test` with no file argument, CI, `task-cycle/gate_times.py`) stays held back until the day advisor's start signal: do not run it; focused test files are not held back.
- `cycle.md` and the other handoffs are not yours to read.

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

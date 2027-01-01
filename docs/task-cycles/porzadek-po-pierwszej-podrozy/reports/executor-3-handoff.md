# Handoff — executor of slice 3

The person who requested this cycle delegated intermediate choices to the orchestrator.
- Your worktree: .runs/slice-3 (branch task/porzadek-po-pierwszej-podrozy--slice-3, base 62b15e56e). Work from its root; edit nothing outside it but your report.
- Method: .the-way/task-cycle/change/SKILL.md (read it whole). Your variant: "a slice, or the retry of a slice".
- Your report: .runs/task-cycles/porzadek-po-pierwszej-podrozy/reports/executor-3-report.md — write it even if your tool warns about report files: it is the input of the cycle's scripts.
- Your directory for working copies: .runs/executor-3/ (inside your worktree).
- Do not read cycle.md or other files of the record directory except those named here.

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

## Rules of this machine and of the human (they bind)
- Before any test or build, at least 5 GB of memory is free. Tests run in 2 processes (`--test-concurrency=2`). Wait for a result with a loop or a background notification, never a fixed sleep.
- `tests/quality`, `npm ci` and any larger batch of tests run always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Never run the whole of tests/sim or tests/view, nor all tests, nor the gate; run only the test files your section names (GitHub runs the rest).
- Break code on purpose only together with the test that should catch it.
- A browser: one at a time, only with at least 6 GB free, headless.
- The repository is public: no path of a private note and no absolute path in any committed file or commit message.
- Commit on your branch, by path; do not push. The saved-game version stays 52. New decisions, if one were needed, are numbered D-1610 to D-1619.
- Dependencies: node_modules resolve from the parent directory of your worktree; do not install.
- Ask nothing of the human; send a question back to the orchestrator in your report.

## Answers of step 4
Trust boundary: yes (src/browser/sim/saved-game.ts and what the plan marks). Irreversible operation: no.

## Your section of the plan (.runs/task-cycles/porzadek-po-pierwszej-podrozy/plan.md)

### Slice 3 — the reason of a greyed cell in a journey, and the comment remarks

- **Goal:** In a journey, an action or a condition that takes a resource („Zbierz”, „Idź”, „Obchód”, „Tu leży” and every other such) reads „nie ma go w odkrytym świecie” where the player knows at least one resource it may take and none of those lies on a revealed tile (Foundation entries, row 1); who knows none reads „nie znasz jeszcze celu” as today. „Knows” is what the Understanding holds, not what the character's archetype teaches. When a cell is greyed does not change, the new reason stands at the same place in the order of reasons as „nie znasz jeszcze celu”, „Zapas” is unchanged (it takes from the backpack), „Wyczuj” stays open, and on a map nothing changes. The existing test of „Wyczuj” in `journey-picks.test.mjs` that holds the old reason of „Zbierz” changes with it. Besides, five comment remarks, comments only: in `journey-body.test.mjs` the comment „Catches a row of those fed that reads the data of a map a journey does not have.” goes back above the test „a journey has no row of those fed”; the comment line of `styles.css` that begins „map run or a journey, whose picture is 336 px wide” is wrapped as its neighbours are; the comment at `--tile-forest` in `tokens.css` says that the value is the colour of the task pierwsza-podroz, lightened by one step for the 3:1 threshold and accepted by the merge of PR 335, and no longer a provisional choice of an agent (the rest of its source stays); the comment above the screen's header in `run-screen.css` („The header of the screen of a map run”) and the comment above `archetypeCellReason` in `rule-picks.ts` („in a map run”) name the journey too.
- **Change:** `src/browser/view/rule-picks.ts` · `tests/view/journey-picks.test.mjs` · `tests/view/journey-body.test.mjs` · `src/browser/styles.css` · `src/browser/tokens.css` · `src/browser/run-screen.css`
- **Read:** `.runs/task-cycles/porzadek-po-pierwszej-podrozy/task.md:36-49` To do · `.runs/task-cycles/porzadek-po-pierwszej-podrozy/task.md:50-55` Acceptance criteria · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-36` browser-view · `foundations/decisions.md:12646-12699` D-289 · `foundations/decisions.md:12969-13015` D-310, with Foundation entries, row 1 · `src/browser/sim/understanding.ts:460-520` editorRepertoire and understoodRepertoire · `src/browser/tokens.css:51-51` --tile-forest · `src/browser/styles.css:300-318` the shell of the page in the phone layout · `src/browser/run-screen.css:228-245` the header of the screen
- **Model:** same — the three slices run in parallel and five tasks wait, so a retry would hold them all
- **Risk:** none
- **Checks:** write first the failing test in `tests/view/journey-picks.test.mjs`; then `npm run typecheck`, `npm run build`, `node --test tests/view/journey-picks.test.mjs tests/view/rule-picks.test.mjs tests/view/branch-picks.test.mjs tests/view/suppressed-pick.test.mjs tests/view/program-editor.test.mjs tests/view/rule-editor.test.mjs tests/view/item-at-least-editor.test.mjs tests/view/journey-body.test.mjs`, `python -B tests/invariants/test_browser_view_token_values.py`, `python -B tests/invariants/test_design_token_sources.py` and `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries, row 1


The other two slices and the Foundation entries are made at the same time in other worktrees; change only your *Change*.

Your change alters what a player sees: walk through it as .the-way/task-cycle/change/walkthrough.md gives (the product: .claude/skills/loop2-play/SKILL.md), within the browser limits above. The entry of Foundation entries row 1 is written by another agent as a sentence of D-310.

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — W podróży czynność albo warunek, które potrzebują zasobu, mówią „nie ma go w odkrytym świecie”, gdy gracz zna choć jedną taką rzecz, a żadna nie leży na odkrytych kafelkach; kto nie zna żadnej, czyta „nie znasz jeszcze celu”. — D-310

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. D-310, one more sentence: in a journey an action or a condition that needs a resource reads „nie ma go w odkrytym świecie” where the player knows one and none lies on a revealed tile; who knows none reads „nie znasz jeszcze celu” — D-310

## Passages of the task (.runs/task-cycles/porzadek-po-pierwszej-podrozy/task.md)

Lines 36-49:

6. **Powód przy wygaszonej czynności w podróży.** Gracz zna choć jedną rzecz, której czynność albo warunek potrzebuje, ale żadna taka nie leży na odkrytych kafelkach: w podróży czynność albo warunek mówi „nie ma go w odkrytym świecie”, tak jak rzeczy pod nim. Dotyczy to każdej czynności i każdego warunku, które biorą zasób, na przykład „Zbierz”, „Idź”, „Obchód” i „Tu leży”.
   - Kto nie zna żadnej takiej rzeczy, czyta dalej „nie znasz jeszcze celu”.
   - Liczy się to, co zna gracz, a nie to, czego uczy archetyp postaci. To, kiedy czynność albo warunek jest wygaszony, się nie zmienia.
   - Nowy powód stoi w tym samym miejscu kolejności co „nie znasz jeszcze celu”.
   - „Zapas” bierze rzecz z plecaka, a nie z kafelka, więc zostaje bez zmiany.
   - „Wyczuj” zostaje otwarte, a na mapach powody się nie zmieniają.
7. **Sześć drobnych uwag po PR 335.**
   - W `tests/view/journey-body.test.mjs` komentarz „Catches a row of those fed that reads the data of a map a journey does not have.” wraca nad test „a journey has no row of those fed”.
   - Linia komentarza w `src/browser/view/scene-view.tsx` („journey is that of the land of the character's tile…”) i w `src/browser/styles.css` („map run or a journey, whose picture is 336 px wide…”) jest złamana jak sąsiednie.
   - Z D-21 znika powiązanie „derives from D-130”; D-130 dalej wynika z D-21.
   - W *Rejected* D-21 i D-164 zdania o tym, że nie wiadomo, co rozważano przy czasie podróży i przy zmianie jej programu, ustępują drogom odrzuconym w definicji projektu. Dla D-21: „the paces of a game map up to 16× — a journey would be skipped in place of watched; one pace with no doubling — each journey shows the same calm start in full”. Dla D-164: „no change during a journey — the player watches a known mistake for minutes and cannot use a discovery at once”.
   - Komentarz przy `--tile-forest` w `src/browser/tokens.css` mówi, że wartość to kolor z zadania pierwsza-podroz, rozjaśniony o jeden stopień dla progu 3:1 i przyjęty scaleniem PR 335, a nie tymczasowy wybór agenta.
   - Komentarz nad nagłówkiem ekranu w `src/browser/run-screen.css` („The header of the screen of a map run”) i nad `archetypeCellReason` w `src/browser/view/rule-picks.ts` („in a map run”) wymieniają też podróż.


Lines 50-55:

### Acceptance criteria

- Gra działa tak samo: to samo ziarno daje ten sam wynik i te same zdarzenia przejścia mapy i podróży, a wynik `sweep` przed zmianą i po niej jest identyczny.
- Kształt zapisu i numer jego wersji (52) się nie zmieniają, a zapis zrobiony przed zmianą wczytuje się tak samo.
- Poza powodem z punktu 6 żaden napis gry się nie zmienia, na mapach także ten powód.
- Test bierze podróż z walką złożoną w teście i sprawdza, że scena pokazuje jej tury.

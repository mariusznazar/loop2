# Handoff — executor of Slice 11a, task `ekran-wyprawy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; nothing the orchestrator answers is that person's approval. You never ask the human; questions go back to the orchestrator in your answer.

- Worktree (work only here): `the task's worktree`, branch `task/ekran-wyprawy`; the base of your slice is the commit `git rev-parse HEAD` prints when you start (the orchestrator wrote it in the record). `.the-way` is at `389d57f1`.
- You make: a slice. Method: read whole `.the-way/task-cycle/change/SKILL.md` and then `.the-way/task-cycle/change/slice.md` (variant "a slice, or the retry of a slice"); read the other files that method names only when the step that names them comes. You have no skill tool.
- Your slice's section of the plan, the passages of the task its *Read* names, and the foundation entries, are below. You open neither the whole plan nor the whole task. The task binds where your section says less. Guideline files named in *Read* are read whole; code and tests by the ranges named, each file you change whole (a file the plan counts by ranges you read by those ranges and the part you change).
- Report path: `.runs/task-cycles/ekran-wyprawy/reports/slice-11a-report.md` (first line is your status). It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); the note on files named `report...` leaves that case open. If the harness refuses the write, return the report whole.
- Your directory for working copies: `.runs/slice-11a/`.
- `cycle.md` and other files of the record directory (other agents' handoffs, reports) are not yours to read unless this handoff names them.
- Commits: on the task branch, by path (`git add <paths>`, never `-A`, `.` or `-a`), messages in English in the repository's style (see `git log`), no push. Commit your work; leave a clean tree.
- Do not run the product's full gate (`npm test` with no file, or `python -B .the-way/gate/...`) — it is the orchestrator's or CI's (WAY-160); run the focused checks your slice's *Checks* name, and report each with its command and exit code. The mock-up the plan cites lies outside the repository, read-only, at `the folder of the mock-ups in the author's notes` (`przejscie.html`), its line numbers as the plan gives them.
- Your report holds your own-work check (WAY-164), **Other places that state what changed**, **Unread material**, **Searches not found or unclear**, the commands and exit codes of every check, for each failing test its result on your slice's base, and the working copies line.

## Working copies (word for word)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository.

Remove your copies by full path before returning and say in the report where each stood and that it was removed.

## The walk

This slice alters what a user sees in the running product and its Goal names a walk: run the product as `.the-way/task-cycle/change/walkthrough.md` gives (read that file whole at the walk; read only the sections of `.claude/skills/loop2-play/SKILL.md` you need to run the game on this computer and to operate it in a browser, after you have read the code). The full gate (`npm test` without a file, the whole `npm test`) is held back and is not run by you; the walk is not held back. Where the Playwright MCP is unavailable, use the Playwright CLI as `loop2-play` gives. Screenshots go where `.the-way/task-cycle/change/ui_check.md` says; none stays in `reports/`.

## The foundation entries your slice reads, by identifier with the range as it stands now

- Foundation entries, row 8 = D-335 (written by the foundation step, commit 33778b83)
- Foundation entries, row 19 = D-334 (written by the foundation step, commit 33778b83)
- Foundation entries, row 27 = rule-state-from-pick (invariants) (written by the foundation step, commit 33778b83)
- D-334: `foundations/decisions.md:12321-12376` as it stands now
- D-335: `foundations/decisions.md:12377-12447` as it stands now
- D-425: `foundations/decisions.md:865-883` as it stands now

(Entries marked "tied" were not edited because the current entry already states the part; read the current one.)

## The passages of the task your *Read* names (copied word for word, each with its file as its address)

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:51-52` (To do, point 6).

   - Plakietka to zaokrąglona pigułka po prawej stronie wiersza reguły, nad liczbą minut i „Wykonano {n}×”, jak w makiecie (linie 117–118 i 235), w dzisiejszej części wiersza z jego danymi (`src/browser/view/rule-list.tsx`, `rule-list-meta`). Czy zaokrąglenie pigułki potrzebuje tokenu (rzutowana D-43), sprawdza cykl.
   - Słowo plakietki stoi w rozmiarze 11 px, jak w makiecie (linia 117: `.tag { font-size:11px; … }`) — rozmiar, którego skala tekstu zadania 1 nie ma, więc własność nazwana po tym, do czego służy, ze źródłem z tej linii (D-48), tak jak liczba sztuk na kaflu skrzynki w zadaniu 2 (`siedziba_i_postac_loop2.md`, punkt 4).

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:50-57` To do, point 6

6. W programie ekranu wyprawy wiersz reguły, którą nazywa „Teraz”, nosi plakietkę „teraz”, jej słowo i ramka w `running`, a wiersz reguły, którą nazywa „Potem”, plakietkę „potem” w `positive`; żaden inny wiersz ich nie nosi (rzutowane D-334, D-335; makieta, linie 117–118, 232 i 235). Który wiersz je nosi, podaje funkcja symulacji, która wybiera regułę (rzutowany niezmiennik `rule-state-from-pick`). Pasek reguły, której czynność trwa, gdy wygrywa inna, stoi w `running` niezależnie od jej warunku (rzutowana D-308; makieta, linia 111).
   - Plakietka to zaokrąglona pigułka po prawej stronie wiersza reguły, nad liczbą minut i „Wykonano {n}×”, jak w makiecie (linie 117–118 i 235), w dzisiejszej części wiersza z jego danymi (`src/browser/view/rule-list.tsx`, `rule-list-meta`). Czy zaokrąglenie pigułki potrzebuje tokenu (rzutowana D-43), sprawdza cykl.
   - Słowo plakietki stoi w rozmiarze 11 px, jak w makiecie (linia 117: `.tag { font-size:11px; … }`) — rozmiar, którego skala tekstu zadania 1 nie ma, więc własność nazwana po tym, do czego służy, ze źródłem z tej linii (D-48), tak jak liczba sztuk na kaflu skrzynki w zadaniu 2 (`siedziba_i_postac_loop2.md`, punkt 4).
   - Gdy „Teraz” i „Potem” nazywają tę samą regułę, jej wiersz nosi obie plakietki, „teraz” przed „potem”, tak jak wiersz „Teraz” stoi nad „Potem”.
   - Dopóki reguła, którą nazywa „Teraz” albo „Potem”, leży w zwiniętej grupie, jej plakietka nie stoi nigdzie: zwinięta grupa nie rysuje wierszy reguł (`src/browser/view/rule-list.tsx`), a nagłówek grupy to „other row” rzutowanych D-334 i D-335 (Q7, droga a); po rozwinięciu grupy plakietka stoi na wierszu reguły. Kliknięcie „Teraz” albo „Potem” dalej przewija program do nagłówka tej grupy (D-336).
   - Plakietki stoją tylko na wierszach kopii, a nie na zapisanym programie, który gracz wybrał w czasie przejścia, jak inne znaki stanu reguły (rzutowana D-308, *Verification*: „the signs standing at the copy alone, not at a saved program picked during a map run”).
   - Po śmierci i po rozwiązaniu wiersz „Teraz” nie nazywa reguły, tylko przyczynę albo napis rozwiązania, więc plakietka „teraz” nie stoi nigdzie (rzutowana D-334: „while the row „Teraz” names a rule, the row of that rule carries the plaque „teraz””), także gdy pasek reguły, której czynność trwa na zatrzymanej minucie, stoi w `running` (rzutowana D-308, *Verification*: „on the stopped game minute after a death of cold and after a completion while the action still goes on”).
   - Pasek nagłówka grupy zostaje jak dziś, podsumowaniem jej reguł („a rule group when one of its rules can”, rzutowana D-308); `running` dostaje tylko pasek reguły.

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:434-435` Settlements to record

| 11 | Plakietka „potem” nie stoi nigdzie, dopóki reguła, którą nazywa „Potem”, leży w zwiniętej grupie: nagłówek grupy to „other row” tego wpisu; po rozwinięciu grupy plakietka stoi na wierszu reguły. | sentence of D-335 | Q7 w *Questions to settle* (wybór człowieka, droga a; *Not chosen* trzyma b i b2) | cykl przeczytałby „no other row” jako „żaden inny wiersz reguły” i postawił plakietkę na nagłówku grupy |
| 12 | Plakietka „teraz” nie stoi nigdzie, dopóki reguła, którą nazywa „Teraz”, leży w zwiniętej grupie: nagłówek grupy to „other row” tego wpisu; po rozwinięciu grupy plakietka stoi na wierszu reguły. | sentence of D-334 | Q7 w *Questions to settle* (wybór człowieka, droga a; *Not chosen* trzyma b i b2) | jak w wierszu 11, dla plakietki „teraz” |


## Your section of the plan (copied word for word)

### Slice 11a — the plaques „teraz” and „potem” on the lines of the program

- **Goal:** `src/browser/view/rule-list.tsx`, on the copy of a map run alone (where the list is given the signs of the copy): the line of the rule „Teraz” names carries the plaque „teraz” and the line of the rule „Potem” names the plaque „potem”, both from what `nowAndNext` names (invariant rule-state-from-pick; Foundation entries, row 27), worked out once for the list outside `RuleListView`, which stands at 189 of the 200 lines of D-425, the file growing from 739 to about 765 of its 800; each plaque an element of its own with its word, at the right of its line in its part with the data, above the minutes and „Wykonano {n}×”; one line carrying both, „teraz” before „potem”; no plaque on the header of a folded group nor anywhere for its rule while it is folded (Settlements to record, rows 11 and 12); none on a saved program the panel shows; no „teraz” after a death or a completion (To do 6). The look of the plaques and of the bar of the running rule is Slice 11b's. The tests the task leaves to this cycle, the plaques at their lines and at no other, stand in the new `tests/view/rule-plaques.test.mjs`, written first. Walk, as `.the-way/task-cycle/change/walkthrough.md` gives, in the game in Chrome at 1280 × 720 px: the plaques in the program of a running map run, with a folded group, with a saved program shown, after a death; Slice 11b takes over the walk of their look, `.runs/task-cycles/ekran-wyprawy/frozen-task.md:51-52` (To do, point 6).
- **Change:** `src/browser/view/rule-list.tsx` · `tests/view/rule-plaques.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md`
  · `src/browser/sim/now-next.ts:18-36` · `src/browser/sim/game.ts:205-276`
  · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:50-57` To do, point 6 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:434-435` Settlements to record
  · Foundation entries, row 19 · Foundation entries, row 8 · Foundation entries, row 27 · `foundations/invariants.md:1228-1236` rule-state-from-pick
- **Model:** same — orchestrator raised it from `cheaper` at the plan review: a slice of the look or the behaviour of the screen reads about 120 000 tokens of guidelines and ranges of large stylesheets, and a failed retry would cost more than the class (WAY-229)
- **Risk:** none
- **Checks:** `npm test -- tests/view/rule-plaques.test.mjs` (written first) · `npm test -- tests/view/rule-signs.test.mjs` · `npm test -- tests/view/program-panel.test.mjs` · `npm test -- tests/view/rule-editor.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `npx eslint src/browser/view/rule-list.tsx tests/view/rule-plaques.test.mjs` · `npx prettier --check src/browser/view/rule-list.tsx tests/view/rule-plaques.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 9 · Foundation entries, row 19 · Foundation entries, row 8 · Foundation entries, row 27

Rows of the task's *Settlements to record* that the section above names:
- row 11 — Plakietka „potem” nie stoi nigdzie, dopóki reguła, którą nazywa „Potem”, leży w zwiniętej grupie: nagłówek grupy to „other row” tego wpisu; po rozwinięciu grupy plakietka stoi na wierszu reguły. — D-335
- row 12 — Plakietka „teraz” nie stoi nigdzie, dopóki reguła, którą nazywa „Teraz”, leży w zwiniętej grupie: nagłówek grupy to „other row” tego wpisu; po rozwinięciu grupy plakietka stoi na wierszu reguły. — D-334
- row 17 — Pasek postępu „Teraz” rośnie płynnie między odczytami zegara, jak pasek nad głową maga, a przy ustawieniu ograniczenia ruchu skacze przy odczytach. — D-334


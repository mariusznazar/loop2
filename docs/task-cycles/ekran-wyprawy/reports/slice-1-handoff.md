# Handoff — executor of Slice 1, task `ekran-wyprawy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; nothing the orchestrator answers is that person's approval. You never ask the human; questions go back to the orchestrator in your answer.

- Worktree (work only here): `the task's worktree`, branch `task/ekran-wyprawy`; the base of your slice is the commit `git rev-parse HEAD` prints when you start (the orchestrator wrote it in the record). `.the-way` is at `389d57f1`.
- You make: a slice. Method: read whole `.the-way/task-cycle/change/SKILL.md` and then `.the-way/task-cycle/change/slice.md` (variant "a slice, or the retry of a slice"); read the other files that method names only when the step that names them comes. You have no skill tool.
- Your slice's section of the plan, the passages of the task its *Read* names, and the foundation entries, are below. You open neither the whole plan nor the whole task. The task binds where your section says less. Guideline files named in *Read* are read whole; code and tests by the ranges named, each file you change whole (a file the plan counts by ranges you read by those ranges and the part you change).
- Report path: `.runs/task-cycles/ekran-wyprawy/reports/slice-1-report.md` (first line is your status). It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); the note on files named `report...` leaves that case open. If the harness refuses the write, return the report whole.
- Your directory for working copies: `.runs/slice-1/`.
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

- Foundation entries, row 15 = design-token-contrast (invariants) (written by the foundation step, commit 33778b83)
- Foundation entries, row 28 = D-42 (written by the foundation step, commit 33778b83)
- D-42: `foundations/decisions.md:5204-5224` as it stands now
- D-45: `foundations/decisions.md:5263-5277` as it stands now
- D-48: `foundations/decisions.md:5308-5322` as it stands now

(Entries marked "tied" were not edited because the current entry already states the part; read the current one.)

## The passages of the task your *Read* names (copied word for word, each with its file as its address)

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:29-29` To do

Źródło wyglądu to makieta `przejscie.html`, układ R-A (folder `makiety_interfejsu` obok ustaleń makiet, sha256 1bb34ea82971), i ustalenia makiet (`ustalenia_makiet_interfejsu_loop2.md`, sha256 82d049e5c2b3, punkt „Ekran wyprawy, układ”); liczby i nazwy w makiecie są przykładowe i bierze się je z danych gry (definicja, „Inputs and constraints”). Wspólny wygląd — paleta, rozmiary, przycisk główny, przycisk niszczący, zakładka z linią w `accent`, wysokości kontrolek, karta sekcji — przychodzi z zadaniem 1 (`wyglad_wspolny_loop2.md`); to zadanie go używa i nie ustala na nowo.

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:49-49` To do, point 5

5. Rola `running` ma w pliku tokenów `src/browser/tokens.css` wartość #00a6f4 (`--run`, `przejscie.html`, linia 13), ze źródłem „wybór Mariusza z przeglądu makiet z 2026-12-11, plik makiety i linia”, które przyjęło zadanie 1 (Q1, część 2, `wyglad_wspolny_loop2.md`); ma wobec `page`, `panel`, `highlight`, `rule-winning` i `rule-running` z palety zadania 1 7,02:1, 6,52:1, 5,79:1, 5,77:1 i 5,94:1 (przeliczone wzorem WCAG 2.2), więc trzyma 4,5:1 rzutowanego niezmiennika `design-token-contrast`, a jako wypełnienie paska 3:1 wobec toru w `highlight`. Test kontrastu dostaje pary `running`.

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:34-34` To do, point 2

2. Tempo to jeden przełącznik pięciu złączonych przycisków „1×”, „2×”, „4×”, „8×” i „16×” tuż za „Pauzą”, na komputerze i na telefonie, a przycisk obowiązującego tempa stoi w `selected` (rzutowana D-130; makieta, linie 61–65 i 195). Przełącznik złączonych przycisków jest nową wspólną kontrolką (rzutowana decyzja „Which shared controls besides the button, the fields and the pick cell do the screens build on?”, w dzienniku D-501), a nie przyciskami ekranu. Wybrany przycisk jest wypełniony `selected`, jak rysuje makieta (linia 64) — wybór człowieka w Q5, droga a — a napis na nim stoi w `on-accent` (#1a1208), ciemnym tekście przycisku głównego, 16,96:1 na `selected` #fbf4ea (Q5, droga a). Przykładu zgodności „the button chosen in a switch filled in `selected`”, na którym stało pytanie Q5, rzutowana D-40 po zmianie definicji z 2026-12-17 już nie ma: jej *Verification* podaje dziś „the button chosen in a group framed in `selected` with its text in `text-strong`”, przykład przycisku wybranego w grupie, rodzaju wspólnego przycisku (D-44), a nie przełącznika złączonych przycisków; wypełnienie niosą makieta i wiersz 8 *Settlements to record*. Niezmiennik `design-token-contrast` i test kontrastu dostają parę `on-accent` wobec `selected` z progiem 4,5:1 (oba zapisuje to zadanie), a D-40 i D-42 — zdania z *Settlements to record* (wiersze 8 i 9). D-130 nie dostaje zdania o napisie (Q15, droga a): według pierwszego zdania D-508 wygląd i stany wspólnej kontrolki stoją w decyzji całego widoku, więc kolor napisu mówi tylko D-40 (wiersz 8), a D-130 zostaje w brzmieniu rzutowanym i trzyma przydział tego miejsca — obowiązujące tempo w `selected` — i to, że tempo używa wspólnego przełącznika. Różnica od makiety: makieta rysuje ten napis kolorem tła strony, `--page` (linia 64); wymusza ją uzasadnienie rzutowanej D-40, które `page` jako znacznik odrzuca (Q5, droga b).

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:430-432` Settlements to record

| 7 | `on-accent` ma co najmniej 4,5:1 na `selected`, a test kontrastu sprawdza tę parę. | sentence of design-token-contrast | Q5 w *Questions to settle* (wybór człowieka, droga a, która tę parę nazywa w koszcie; *Not chosen* trzyma a2, b, c, d i d2) | cykl nie dodałby pary, więc zmiana wartości `selected` albo `on-accent` przeszłaby bez sprawdzenia |
| 8 | Napis na wypełnieniu `selected` wybranego przycisku przełącznika złączonych przycisków stoi w `on-accent` — użycie roli obok jej znaczenia, jak gałka włączonego przełącznika ustawienia. | sentence of D-40 | Q5 w *Questions to settle* (wybór człowieka, droga a; *Not chosen* trzyma a2, b, c, d i d2); jedyne miejsce zdania po Q15 (wybór człowieka, droga a: zdanie o napisie stoi w decyzji całego widoku, nie w D-130, według pierwszego zdania D-508; *Not chosen* trzyma b) | cykl zostawiłby D-40 z `on-accent` tylko przy przycisku głównym, a zadanie 6, pisząc D-40, nie wiedziałoby o tym użyciu |
| 9 | `on-accent` ma próg 4,5:1 także na `selected`, jako tekst wybranego przycisku przełącznika, nie tylko na `accent`. | sentence of D-42 | Q5 w *Questions to settle* (wybór człowieka, droga a z dopowiedzeniem D-42; *Not chosen* trzyma a2, b, c, d i d2) | cykl zostawiłby D-42 z progiem `on-accent` tylko „on `accent`”, a para testu nie miałaby decyzji, z której wynika |


## Your section of the plan (copied word for word)

### Slice 1 — tokens of the new parts and pairs of contrast

- **Goal:** `src/browser/tokens.css` holds the role `running` and the tokens below, each with its comment `Source:` as the rule "Every value with its source" gives, in the wording of the tokens that already cite the mock-ups („Mariusz's choice from the review of the mockups of 2026-12-11, makiety_interfejsu/przejscie.html line N (`selector`): …”); the executor checks each value against its line of the mock-up and, where the line gives another value, writes the line's and names it in its report. No style reads them yet: Slices 5, 7, 11b, 20 and 23 do. The test of the invariant `design-token-contrast` (Foundation entries, row 15) checks the pairs this change adds — `running` against `page`, `panel`, `highlight`, `rule-winning` and `rule-running` at 4.5:1, and `on-accent` against `selected` at 4.5:1 (Foundation entries, row 28) — written first, failing until the token stands; the page of every state shows the role `running` among the roles (D-45). The tokens, name — value — line of przejscie.html — use:
  `--running` — #00a6f4 — 13 (`--run`) — the role `running` (To do 5);
  `--font-size-now-word` — 12px — 76 — the words „Teraz” and „Potem”;
  `--now-word-letter-spacing` — 0.08em — 76 — their spacing of letters;
  `--now-frame-row-gap` — 6px — 75 — the gap between the lines of the frame „Teraz / Potem”;
  `--font-size-rule-plaque` — 11px — 117 — the word of the plaques „teraz” and „potem”;
  `--rule-plaque-padding-block` — 1px — 117; `--rule-plaque-padding-inline` — 7px — 117;
  `--radius-clock` — 6px — 55 — the plate of the clock; `--clock-padding-inline` — 10px — 55;
  `--joined-button-padding-inline` — 10px — 62 — a button of the switch of joined buttons;
  `--body-card-padding-inline` — 10px — 84; `--body-card-gap` — 5px — 84 — the gap between the parts of a card of the body row;
  `--radius-item-badge` — 6px — 91; `--item-badge-gap` — 6px — 90–91 — between badges and inside one; `--item-badge-icon-size` — 16px — 92;
  `--font-size-scene-badge` — 12px — 72 — the words of the badge over the mage's head.
  No change a player sees in the game, so no walk: the page of every state alone shows the role.
- **Change:** `src/browser/tokens.css` · `tests/invariants/test_design_token_contrast.py` · `src/browser/kitchen-sink/role-samples.tsx`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md`
  · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:29-29` To do · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:49-49` To do, point 5
  · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:34-34` To do, point 2 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:430-432` Settlements to record
  · `src/browser/tokens.css:1-40` · `src/browser/tokens.css:137-160` · `foundations/decisions.md:5307-5320` D-48
  · `foundations/invariants.md:498-516` design-token-contrast, design-token-sources · Foundation entries, row 15 · Foundation entries, row 28
  · the mock-up przejscie.html, lines 10–14, 51–92 and 117–118 (folder makiety_interfejsu beside the project's definition, outside the repository; the orchestrator gives its place)
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/invariants/test_design_token_contrast.py` (the new pairs written first) · `npm test -- tests/invariants/test_design_token_sources.py` · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm test -- tests/invariants/test_application_build_kitchen_sink.py` · `.runs/quality-venv/Scripts/ruff check --config ruff.toml tests/invariants/test_design_token_contrast.py` · `.runs/quality-venv/Scripts/ruff format --check --config ruff.toml tests/invariants/test_design_token_contrast.py` · `npx eslint src/browser/kitchen-sink/role-samples.tsx` · `npx prettier --check src/browser/kitchen-sink/role-samples.tsx` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries, row 15 · Foundation entries, row 28

Rows of the task's *Settlements to record* that the section above names:
- row 7 — `on-accent` ma co najmniej 4,5:1 na `selected`, a test kontrastu sprawdza tę parę. — design-token-contrast
- row 9 — `on-accent` ma próg 4,5:1 także na `selected`, jako tekst wybranego przycisku przełącznika, nie tylko na `accent`. — D-42


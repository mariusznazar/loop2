# Handoff — executor of Slice 5, task `ekran-wyprawy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; nothing the orchestrator answers is that person's approval. You never ask the human; questions go back to the orchestrator in your answer.

- Worktree (work only here): `the task's worktree`, branch `task/ekran-wyprawy`; the base of your slice is the commit `git rev-parse HEAD` prints when you start (the orchestrator wrote it in the record). `.the-way` is at `389d57f1`.
- You make: a slice. Method: read whole `.the-way/task-cycle/change/SKILL.md` and then `.the-way/task-cycle/change/slice.md` (variant "a slice, or the retry of a slice"); read the other files that method names only when the step that names them comes. You have no skill tool.
- Your slice's section of the plan, the passages of the task its *Read* names, and the foundation entries, are below. You open neither the whole plan nor the whole task. The task binds where your section says less. Guideline files named in *Read* are read whole; code and tests by the ranges named, each file you change whole (a file the plan counts by ranges you read by those ranges and the part you change).
- Report path: `.runs/task-cycles/ekran-wyprawy/reports/slice-5-report.md` (first line is your status). It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); the note on files named `report...` leaves that case open. If the harness refuses the write, return the report whole.
- Your directory for working copies: `.runs/slice-5/`.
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

- Foundation entries, row 16 = glossary: badge of an item (written by the foundation step, commit 33778b83)
- Foundation entries, row 21 = D-501 (written by the foundation step, commit 33778b83)
- Foundation entries, row 25 = D-40 (written by the foundation step, commit 33778b83)
- D-40: `foundations/decisions.md:5166-5188` as it stands now
- D-45: `foundations/decisions.md:5263-5277` as it stands now
- D-501: `foundations/decisions.md:5756-5772` as it stands now

(Entries marked "tied" were not edited because the current entry already states the part; read the current one.)

## The passages of the task your *Read* names (copied word for word, each with its file as its address)

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:34-35` To do, point 2

2. Tempo to jeden przełącznik pięciu złączonych przycisków „1×”, „2×”, „4×”, „8×” i „16×” tuż za „Pauzą”, na komputerze i na telefonie, a przycisk obowiązującego tempa stoi w `selected` (rzutowana D-130; makieta, linie 61–65 i 195). Przełącznik złączonych przycisków jest nową wspólną kontrolką (rzutowana decyzja „Which shared controls besides the button, the fields and the pick cell do the screens build on?”, w dzienniku D-501), a nie przyciskami ekranu. Wybrany przycisk jest wypełniony `selected`, jak rysuje makieta (linia 64) — wybór człowieka w Q5, droga a — a napis na nim stoi w `on-accent` (#1a1208), ciemnym tekście przycisku głównego, 16,96:1 na `selected` #fbf4ea (Q5, droga a). Przykładu zgodności „the button chosen in a switch filled in `selected`”, na którym stało pytanie Q5, rzutowana D-40 po zmianie definicji z 2026-12-17 już nie ma: jej *Verification* podaje dziś „the button chosen in a group framed in `selected` with its text in `text-strong`”, przykład przycisku wybranego w grupie, rodzaju wspólnego przycisku (D-44), a nie przełącznika złączonych przycisków; wypełnienie niosą makieta i wiersz 8 *Settlements to record*. Niezmiennik `design-token-contrast` i test kontrastu dostają parę `on-accent` wobec `selected` z progiem 4,5:1 (oba zapisuje to zadanie), a D-40 i D-42 — zdania z *Settlements to record* (wiersze 8 i 9). D-130 nie dostaje zdania o napisie (Q15, droga a): według pierwszego zdania D-508 wygląd i stany wspólnej kontrolki stoją w decyzji całego widoku, więc kolor napisu mówi tylko D-40 (wiersz 8), a D-130 zostaje w brzmieniu rzutowanym i trzyma przydział tego miejsca — obowiązujące tempo w `selected` — i to, że tempo używa wspólnego przełącznika. Różnica od makiety: makieta rysuje ten napis kolorem tła strony, `--page` (linia 64); wymusza ją uzasadnienie rzutowanej D-40, które `page` jako znacznik odrzuca (Q5, droga b).
   - Niewybrane przyciski przełącznika mają tekst w `text`, a ramka przełącznika i linie między przyciskami stoją w `control-border`, jak u zwykłego przycisku i u niewybranych przycisków filtra kroniki (punkt 11; rzutowana D-40: „`control-border` that something can be clicked or typed into”; uzasadnienie: „its text is `text` where no decision gives it another role”). Różnica od makiety: makieta rysuje tekst niewybranych przycisków w `--text2` (`text-secondary`), a linie między nimi w `--line` (`divider`) (linia 62), czyli w rolach opisu i końca sekcji; wymusza ją znaczenie ról w rzutowanej D-40.

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:37-37` To do, point 3

   - Układ jak w makiecie (linie 153–162): w pierwszym rzędzie „← {imię postaci}” i nazwa mapy, zegar po prawej (linia 154), na plamie w `highlight` jak w punkcie 1; pod nimi pasek warunku rozwiązania na całą szerokość; pod nim „Pauza”, przełącznik tempa i „⋯” przy prawej krawędzi. Każdy z tych przycisków, także każdy z pięciu przycisków przełącznika, ma co najmniej 48 × 48 px (D-396: „has a touch target at least 48 px high and 48 px wide”; `wyglad_wspolny_loop2.md`, Q7, 3 a), a ramki złączonych przycisków mieszczą się w tych 48 px. Między „Pauzą”, przełącznikiem i „⋯” stoi odstęp `--space-xs`, więc trzy kontrolki mieszczą się w jednym rzędzie przy obszarze strony 360 px: 48 + 5 × 48 + 48 + 2 × 4 = 344 px, czyli 360 px bez odstępu strony 2 × 8 px; przy odstępie `--space-s` makiety byłoby 352 px i rząd by się złamał. Cykl sprawdza nagłówek przy 360 px w przeglądarce. Różnica od makiety: makieta ma w tym rzędzie odstęp 8 px (linia 153: `.phone .rhead { gap:8px; }`), a przyciski tempa o szerokości z napisu, `min-height:44px; padding:0 9px` (linia 65); wymusza ją próg 48 × 48 px rzutowanej D-396 i zadania 1 (`wyglad_wspolny_loop2.md`, Q7, 3 a), przy którym rząd z odstępem 8 px ma 352 px i się łamie.

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:67-67` To do, point 9

   - Plakietka przedmiotu stoi stale na tle `highlight`, jaśniejsza od karty, w której stoi, z ramką w `divider`, jak w makiecie (linia 91: `.pslot { … border:1px solid var(--line); background:var(--panel2); … }`); plakietki się nie klika, więc stoi jak pole obrazka w zadaniu 2 (Q8, droga 2 a pytania kanonicznego zadania 2), i pod kursorem się nie zmienia.

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:72-72` To do, point 9

   - Napis dłuższy niż wiersz łamie się wewnątrz plakietki, która rośnie w dół; nie kończy się wielokropkiem, bo liczby zużycia mają być przeczytane (rzutowana D-467: „violates: the same badge crossing its frame or scrolling the page to the side at a page area 360 px wide”).

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:91-91` To do, point 16

16. Strona wszystkich stanów (`src/browser/kitchen-sink/`) pokazuje trzy nowe wspólne kontrolki — przełącznik złączonych przycisków, przycisk „⋯” z menu i plakietkę przedmiotu — w każdym ich stanie albo z powodem, dla którego stan nie dotyczy, oraz rolę `running` (D-45). Stanami są te, które wytyczne stylu dają każdej wspólnej kontrolce — default, hover, visible focus, disabled, error, empty i loading (reguła „States of shared controls”) — a do tego przełącznik z każdym przyciskiem wybranym i niewybranym, „⋯” z menu zamkniętym i otwartym, z ostrzeżeniem i bez (zamknięte „⋯” wygląda tak samo z ostrzeżeniem i bez, Q12, droga a), i plakietka z samą nazwą, z liczbą, ze słowami zużycia i z napisem dłuższym niż wiersz przy 360 px, każda na tle `highlight` z ramką w `divider` (punkt 9); przycisk wybrany w przełączniku stoi wypełniony `selected` z napisem w `on-accent` (punkt 2); stan, który nie dotyczy, stoi z powodem, jak przy przycisku („error nie dotyczy, bo przycisk nie ma niepoprawnej wartości”). Zdanie reguły „States of shared controls” o przycisku wybranym w grupie, „ten wygląd zachowują przyciski tempa (D-276)”, zmienia się: przyciski tempa stoją w przełączniku złączonych przycisków, a wybrany jest wypełniony `selected` z napisem w `on-accent` (Q5, droga a).


## Your section of the plan (copied word for word)

### Slice 5 — the look of the switch of joined buttons and of the badge of an item, on the page of every state

- **Goal:** `src/browser/styles.css` draws the switch of joined buttons of Slice 2: one frame of `--frame-width` in `control-border` around the buttons, corners `--radius-control`, lines between the buttons in `control-border`, the button not in force with its text in `text`, the one in force filled with `selected`, its text in `on-accent` (Foundation entries, row 25; To do 2), each button `--pace-height` high with `--joined-button-padding-inline` at its sides and its text at `--font-size-label` in the computer layout, and in the phone layout each button at least `--touch-target-min` high and wide, the frames inside those 48 px (To do 3), under the pointer the button not in force on `highlight`, the focus by the rule Visible focus; and the badge of an item: always on `highlight`, framed `--frame-width` in `divider`, corners `--radius-item-badge`, padding `--space-xs` and `--space-s`, gap `--item-badge-gap`, its icon `--item-badge-icon-size` drawn in the colour of its text, its text `--font-size-label` in `text-strong` as the mock-up draws it, a longer text breaking inside the badge, which grows down, with no ellipsis, nothing changing under the pointer (Settlements to record, row 13). The page of every state shows both in the new module `src/browser/kitchen-sink/run-control-samples.tsx`, which `kitchen-sink.tsx` draws: the switch with each button in force and not, under the pointer and at the focus; the badge with a name alone, with a count, with the words of wear and with a text longer than its line in a box 360 px wide; each state that does not apply with its reason (To do 16). Their cases through the real stylesheet stand in the new `tests/view/run-controls-look.test.mjs`, written first. The header shows the switch in Slice 8a and the world the badges in Slice 13, whose walks cover them.
- **Change:** `src/browser/styles.css` · `src/browser/kitchen-sink/run-control-samples.tsx` · `src/browser/kitchen-sink/kitchen-sink.tsx` · `src/browser/kitchen-sink/kitchen-sink.css` · `tests/view/run-controls-look.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md`
  · `src/browser/styles.css:422-470` · `src/browser/styles.css:794-890` · `src/browser/styles.css:1173-1240` · `src/browser/styles.css:1422-1546`
  · `src/browser/kitchen-sink/sample-parts.tsx` · `tests/view/game-stylesheets.mjs`
  · the two files Slice 2 creates, react-joined-switch.tsx and react-item-badge.tsx in src/browser/view/controls/
  · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:34-35` To do, point 2 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:37-37` To do, point 3 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:67-67` To do, point 9 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:72-72` To do, point 9 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:91-91` To do, point 16
  · `foundations/decisions.md:5262-5275` D-45 · Foundation entries, row 25 · Foundation entries, row 21 · Foundation entries, row 16
  · the mock-up przejscie.html, lines 61–65 and 90–92 (outside the repository; the orchestrator gives its place)
- **Model:** same — orchestrator raised it from `cheaper` at the plan review: a slice of the look or the behaviour of the screen reads about 120 000 tokens of guidelines and ranges of large stylesheets, and a failed retry would cost more than the class (WAY-229)
- **Risk:** none
- **Checks:** `npm test -- tests/view/run-controls-look.test.mjs` (written first) · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm test -- tests/invariants/test_browser_view_focus_outline.py` · `npm test -- tests/invariants/test_application_build_kitchen_sink.py` · `npx eslint src/browser/kitchen-sink/run-control-samples.tsx src/browser/kitchen-sink/kitchen-sink.tsx tests/view/run-controls-look.test.mjs` · `npx prettier --check src/browser/styles.css src/browser/kitchen-sink/kitchen-sink.css src/browser/kitchen-sink/run-control-samples.tsx src/browser/kitchen-sink/kitchen-sink.tsx tests/view/run-controls-look.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1 · Slice 2 · Foundation entries, row 25

Rows of the task's *Settlements to record* that the section above names:
- row 8 — Napis na wypełnieniu `selected` wybranego przycisku przełącznika złączonych przycisków stoi w `on-accent` — użycie roli obok jej znaczenia, jak gałka włączonego przełącznika ustawienia. — D-40
- row 13 — Plakietka przedmiotu na ekranie wyprawy stoi stale na tle `highlight` z ramką w `divider`, a zegar w nagłówku na plamie w `highlight` bez ramki — rzeczy wyodrębnione na swojej karcie, których gracz nie klika, w szerokim odczycie „marked”. — D-40
- row 16 — Wspólna kontrolka „⋯” otwiera swoje menu kliknięciem i z klawiatury, a zamyka je klawiszem Escape, kliknięciem poza nim, drugim kliknięciem „⋯” i wyborem akcji, której wynik stoi poza menu; fokus wraca jak w menu „Konto” (D-285), a po wyborze akcji, po której gracz zostaje na tym samym ekranie, jak „Restart”, wraca na „⋯”, chyba że wynik akcji sam bierze fokus, jak pytanie D-173 po „Zakończ”. — D-501


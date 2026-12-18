# Handoff — executor of Slice 6, task `ekran-wyprawy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; nothing the orchestrator answers is that person's approval. You never ask the human; questions go back to the orchestrator in your answer.

- Worktree (work only here): `the task's worktree`, branch `task/ekran-wyprawy`; the base of your slice is the commit `git rev-parse HEAD` prints when you start (the orchestrator wrote it in the record). `.the-way` is at `389d57f1`.
- You make: a slice. Method: read whole `.the-way/task-cycle/change/SKILL.md` and then `.the-way/task-cycle/change/slice.md` (variant "a slice, or the retry of a slice"); read the other files that method names only when the step that names them comes. You have no skill tool.
- Your slice's section of the plan, the passages of the task its *Read* names, and the foundation entries, are below. You open neither the whole plan nor the whole task. The task binds where your section says less. Guideline files named in *Read* are read whole; code and tests by the ranges named, each file you change whole (a file the plan counts by ranges you read by those ranges and the part you change).
- Report path: `.runs/task-cycles/ekran-wyprawy/reports/slice-6-report.md` (first line is your status). It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); the note on files named `report...` leaves that case open. If the harness refuses the write, return the report whole.
- Your directory for working copies: `.runs/slice-6/`.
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

- Foundation entries, row 21 = D-501 (written by the foundation step, commit 33778b83)
- Foundation entries, row 25 = D-40 (written by the foundation step, commit 33778b83)
- D-40: `foundations/decisions.md:5166-5188` as it stands now
- D-45: `foundations/decisions.md:5263-5277` as it stands now
- D-501: `foundations/decisions.md:5756-5772` as it stands now

(Entries marked "tied" were not edited because the current entry already states the part; read the current one.)

## The passages of the task your *Read* names (copied word for word, each with its file as its address)

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:38-41` To do, point 3

   - Menu „⋯” otwiera się kliknięciem i z klawiatury i zamyka się klawiszem Escape, kliknięciem poza nim, drugim kliknięciem „⋯” i wyborem „Restart” albo „Zakończ”, bo wynik każdego z nich stoi poza menu; fokus wraca jak w menu „Konto” (D-285): po Escape i po drugim kliknięciu na „⋯”, po kliknięciu poza menu zostaje tam, gdzie gracz kliknął, a gdzie to miejsce nie bierze fokusu — wraca na „⋯”. Ostrzeżenie o przyciętym planie wyprawy stoi w menu jako wiersz tekstu w `warning`, nie przycisk (dziś `.trip-warning`, `src/browser/styles.css`). Po wyborze „Restart” fokus wraca na „⋯”, który zostaje w nagłówku; po „Zakończ” bierze go pytanie D-173, gdy stoi (punkt 12). Zamknięte „⋯” nie niesie znaku, że w menu czeka ostrzeżenie: wygląda tak samo z ostrzeżeniem i bez, jak w makiecie (`przejscie.html`, linia 196) i jak zamknięte menu „Konto” (D-157) (Q12, droga a). Otwarte menu nie zatrzymuje czasu.
   - Otwarte menu „⋯” stoi pod „⋯”, prawą krawędzią równo z jego prawą krawędzią, szerokie jak jego najdłuższa pozycja i nie szersze niż okno, a zdania łamią się w nim — jak menu „Konto” (`src/browser/styles.css`, `.account-menu-block`: „under „Konto” and level with its right edge, over the content under the bar”, `width: max-content`, `max-width: calc(100vw - 2 * var(--space-l))`).
   - Okno końca wyprawy bierze fokus, gdy się otwiera, a „✕” i Escape oddają go „Koniec przejścia” w nagłówku, także w układzie telefonu, a nie „⋯” (obecna D-370: „„✕” and Escape move the focus to „Koniec przejścia” in the header”). Menu „⋯” otwarte w chwili końca przejścia zamyka się, gdy okno końca wyprawy się otwiera, więc po „✕” nagłówek stoi z zamkniętym „⋯” (Q19, droga a); D-370, która mówi, że nagłówek zostaje w stronie „with their state”, dostaje o tym zdanie (wiersz 20 *Settlements to record*), a test sprawdza, że menu otwarte przy końcu przejścia po „✕” stoi zamknięte.
   - Otwarte menu „⋯” leży nad ekranem, więc stoi na `panel` z ramką w `accent` (rzutowana D-40, ostatni akapit części wiążącej, ok. linii 234 definicji przy d4c0265fe124: „A block over the screen, a step and a window of the tutorial (D-482) among them, stands on `panel`, framed in `accent` at 3:1 or more against what it touches (D-42), and may cast a shadow.”), bez cienia, jak menu „Konto” w zadaniu 1 (`wyglad_wspolny_loop2.md`, Q10, 1 a) i bloki nad ekranem w zadaniu 2 — według zasady, którą człowiek podał przy odpowiedzi na rundę 2 (2026-12-11 17:40, doradca dnia w imieniu Mariusza, rozmowa doprecyzowania, tura 24): „jedna zasada z zadaniem 1 (menu „Konto” bez cienia): blok nad ekranem, który nie jest przyciemniony samouczkiem, odcina się bursztynową ramką”.

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:91-91` To do, point 16

16. Strona wszystkich stanów (`src/browser/kitchen-sink/`) pokazuje trzy nowe wspólne kontrolki — przełącznik złączonych przycisków, przycisk „⋯” z menu i plakietkę przedmiotu — w każdym ich stanie albo z powodem, dla którego stan nie dotyczy, oraz rolę `running` (D-45). Stanami są te, które wytyczne stylu dają każdej wspólnej kontrolce — default, hover, visible focus, disabled, error, empty i loading (reguła „States of shared controls”) — a do tego przełącznik z każdym przyciskiem wybranym i niewybranym, „⋯” z menu zamkniętym i otwartym, z ostrzeżeniem i bez (zamknięte „⋯” wygląda tak samo z ostrzeżeniem i bez, Q12, droga a), i plakietka z samą nazwą, z liczbą, ze słowami zużycia i z napisem dłuższym niż wiersz przy 360 px, każda na tle `highlight` z ramką w `divider` (punkt 9); przycisk wybrany w przełączniku stoi wypełniony `selected` z napisem w `on-accent` (punkt 2); stan, który nie dotyczy, stoi z powodem, jak przy przycisku („error nie dotyczy, bo przycisk nie ma niepoprawnej wartości”). Zdanie reguły „States of shared controls” o przycisku wybranym w grupie, „ten wygląd zachowują przyciski tempa (D-276)”, zmienia się: przyciski tempa stoją w przełączniku złączonych przycisków, a wybrany jest wypełniony `selected` z napisem w `on-accent` (Q5, droga a).


## Your section of the plan (copied word for word)

### Slice 6 — the look of the button „⋯” and its menu, on the page of every state

- **Goal:** `src/browser/styles.css` draws the button „⋯” of Slice 3 as a plain shared button, at least `--touch-target-min` high and wide in the phone layout, and its open menu as a block over the screen, as the menu „Konto” stands (`.account-menu-block`): under „⋯”, its right edge level with the right edge of „⋯”, as wide as its longest item and no wider than the window (`max-width: calc(100vw - 2 * var(--space-l))`), the sentences breaking inside it, on `panel` with its text in `text`, framed in `accent`, corners `--radius-block`, with no shadow (To do 3; Foundation entries, row 25); its actions plain shared buttons, „Zakończ” the destructive one, and its line of the warning in `warning`, the shared sentence `trip-warning`. The page of every state shows „⋯” closed and open, with the warning in the menu and without, closed alike with it and without, and each state that does not apply with its reason (To do 16), in `src/browser/kitchen-sink/run-control-samples.tsx`; its cases through the real stylesheet go into `tests/view/run-controls-look.test.mjs`, written first. The game shows it in Slice 18, whose walk covers it, and Slices 22 and 23 walk its place. The slice reads `src/browser/styles.css` by the ranges *Read* names and changes it by search, as a slice that fits by the ranges of a file does.
- **Change:** `src/browser/styles.css` · `src/browser/kitchen-sink/run-control-samples.tsx` · `tests/view/run-controls-look.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md`
  · `src/browser/styles.css:129-200` · `src/browser/styles.css:422-470` · `src/browser/styles.css:1422-1546` · `src/browser/styles.css:1608-1612`
  · the file Slice 3 creates, react-more-menu.tsx in src/browser/view/controls/
  · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:38-41` To do, point 3 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:91-91` To do, point 16
  · `foundations/decisions.md:5262-5275` D-45 · Foundation entries, row 25 · Foundation entries, row 21
- **Model:** same — orchestrator raised it from `cheaper` at the plan review: a slice of the look or the behaviour of the screen reads about 120 000 tokens of guidelines and ranges of large stylesheets, and a failed retry would cost more than the class (WAY-229)
- **Risk:** none
- **Checks:** `npm test -- tests/view/run-controls-look.test.mjs` (the new cases written first) · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm test -- tests/invariants/test_browser_view_focus_outline.py` · `npm test -- tests/invariants/test_application_build_kitchen_sink.py` · `npx eslint src/browser/kitchen-sink/run-control-samples.tsx tests/view/run-controls-look.test.mjs` · `npx prettier --check src/browser/styles.css src/browser/kitchen-sink/run-control-samples.tsx tests/view/run-controls-look.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3 · Slice 5 · Foundation entries, row 25

Rows of the task's *Settlements to record* that the section above names:
- row 8 — Napis na wypełnieniu `selected` wybranego przycisku przełącznika złączonych przycisków stoi w `on-accent` — użycie roli obok jej znaczenia, jak gałka włączonego przełącznika ustawienia. — D-40
- row 13 — Plakietka przedmiotu na ekranie wyprawy stoi stale na tle `highlight` z ramką w `divider`, a zegar w nagłówku na plamie w `highlight` bez ramki — rzeczy wyodrębnione na swojej karcie, których gracz nie klika, w szerokim odczycie „marked”. — D-40
- row 16 — Wspólna kontrolka „⋯” otwiera swoje menu kliknięciem i z klawiatury, a zamyka je klawiszem Escape, kliknięciem poza nim, drugim kliknięciem „⋯” i wyborem akcji, której wynik stoi poza menu; fokus wraca jak w menu „Konto” (D-285), a po wyborze akcji, po której gracz zostaje na tym samym ekranie, jak „Restart”, wraca na „⋯”, chyba że wynik akcji sam bierze fokus, jak pytanie D-173 po „Zakończ”. — D-501


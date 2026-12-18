# Handoff — executor of Slice 8b, task `ekran-wyprawy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; nothing the orchestrator answers is that person's approval. You never ask the human; questions go back to the orchestrator in your answer.

- Worktree (work only here): `the task's worktree`, branch `task/ekran-wyprawy`; the base of your slice is the commit `git rev-parse HEAD` prints when you start (the orchestrator wrote it in the record). `.the-way` is at `389d57f1`.
- You make: a slice. Method: read whole `.the-way/task-cycle/change/SKILL.md` and then `.the-way/task-cycle/change/slice.md` (variant "a slice, or the retry of a slice"); read the other files that method names only when the step that names them comes. You have no skill tool.
- Your slice's section of the plan, the passages of the task its *Read* names, and the foundation entries, are below. You open neither the whole plan nor the whole task. The task binds where your section says less. Guideline files named in *Read* are read whole; code and tests by the ranges named, each file you change whole (a file the plan counts by ranges you read by those ranges and the part you change).
- Report path: `.runs/task-cycles/ekran-wyprawy/reports/slice-8b-report.md` (first line is your status). It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); the note on files named `report...` leaves that case open. If the harness refuses the write, return the report whole.
- Your directory for working copies: `.runs/slice-8b/`.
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

- Foundation entries, row 17 = D-515 (the phone layout of the screen of a map run) (written by the foundation step, commit 33778b83)
- Foundation entries, row 23 = D-274 (unchanged, tied) (written by the foundation step, commit 33778b83)
- Foundation entries, row 24 = D-44 (unchanged, tied) (written by the foundation step, commit 33778b83)
- Foundation entries, row 32 = D-370 (written by the foundation step, commit 33778b83)
- D-44: `foundations/decisions.md:5240-5262` as it stands now
- D-274: `foundations/decisions.md:5562-5593` as it stands now
- D-370: `foundations/decisions.md:12781-12811` as it stands now
- D-425: `foundations/decisions.md:865-883` as it stands now
- D-515: `foundations/decisions.md:12961-12985` as it stands now

(Entries marked "tied" were not edited because the current entry already states the part; read the current one.)

## The passages of the task your *Read* names (copied word for word, each with its file as its address)

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:36-40` (To do, point 3).

3. Nagłówek na telefonie (rzutowana decyzja „How is the screen of a map run laid out in the phone layout?”; makieta, linie 150–162): „← {imię postaci}”, nazwa mapy, zegar i pasek warunku rozwiązania, „Pauza” albo „Wznów” jako przycisk główny narysowany samym znakiem, z nazwą dla czytnika ekranu, przełącznik tempa i przycisk „⋯”, który otwiera menu z „Restart”, ostrzeżeniem o przyciętym planie wyprawy i „Zakończ”; po końcu przejścia „Koniec przejścia” stoi w samym nagłówku. Przycisk „⋯” z menu jest nową wspólną kontrolką (ta sama rzutowana decyzja).
   - Układ jak w makiecie (linie 153–162): w pierwszym rzędzie „← {imię postaci}” i nazwa mapy, zegar po prawej (linia 154), na plamie w `highlight` jak w punkcie 1; pod nimi pasek warunku rozwiązania na całą szerokość; pod nim „Pauza”, przełącznik tempa i „⋯” przy prawej krawędzi. Każdy z tych przycisków, także każdy z pięciu przycisków przełącznika, ma co najmniej 48 × 48 px (D-396: „has a touch target at least 48 px high and 48 px wide”; `wyglad_wspolny_loop2.md`, Q7, 3 a), a ramki złączonych przycisków mieszczą się w tych 48 px. Między „Pauzą”, przełącznikiem i „⋯” stoi odstęp `--space-xs`, więc trzy kontrolki mieszczą się w jednym rzędzie przy obszarze strony 360 px: 48 + 5 × 48 + 48 + 2 × 4 = 344 px, czyli 360 px bez odstępu strony 2 × 8 px; przy odstępie `--space-s` makiety byłoby 352 px i rząd by się złamał. Cykl sprawdza nagłówek przy 360 px w przeglądarce. Różnica od makiety: makieta ma w tym rzędzie odstęp 8 px (linia 153: `.phone .rhead { gap:8px; }`), a przyciski tempa o szerokości z napisu, `min-height:44px; padding:0 9px` (linia 65); wymusza ją próg 48 × 48 px rzutowanej D-396 i zadania 1 (`wyglad_wspolny_loop2.md`, Q7, 3 a), przy którym rząd z odstępem 8 px ma 352 px i się łamie.
   - Menu „⋯” otwiera się kliknięciem i z klawiatury i zamyka się klawiszem Escape, kliknięciem poza nim, drugim kliknięciem „⋯” i wyborem „Restart” albo „Zakończ”, bo wynik każdego z nich stoi poza menu; fokus wraca jak w menu „Konto” (D-285): po Escape i po drugim kliknięciu na „⋯”, po kliknięciu poza menu zostaje tam, gdzie gracz kliknął, a gdzie to miejsce nie bierze fokusu — wraca na „⋯”. Ostrzeżenie o przyciętym planie wyprawy stoi w menu jako wiersz tekstu w `warning`, nie przycisk (dziś `.trip-warning`, `src/browser/styles.css`). Po wyborze „Restart” fokus wraca na „⋯”, który zostaje w nagłówku; po „Zakończ” bierze go pytanie D-173, gdy stoi (punkt 12). Zamknięte „⋯” nie niesie znaku, że w menu czeka ostrzeżenie: wygląda tak samo z ostrzeżeniem i bez, jak w makiecie (`przejscie.html`, linia 196) i jak zamknięte menu „Konto” (D-157) (Q12, droga a). Otwarte menu nie zatrzymuje czasu.
   - Otwarte menu „⋯” stoi pod „⋯”, prawą krawędzią równo z jego prawą krawędzią, szerokie jak jego najdłuższa pozycja i nie szersze niż okno, a zdania łamią się w nim — jak menu „Konto” (`src/browser/styles.css`, `.account-menu-block`: „under „Konto” and level with its right edge, over the content under the bar”, `width: max-content`, `max-width: calc(100vw - 2 * var(--space-l))`).
   - Okno końca wyprawy bierze fokus, gdy się otwiera, a „✕” i Escape oddają go „Koniec przejścia” w nagłówku, także w układzie telefonu, a nie „⋯” (obecna D-370: „„✕” and Escape move the focus to „Koniec przejścia” in the header”). Menu „⋯” otwarte w chwili końca przejścia zamyka się, gdy okno końca wyprawy się otwiera, więc po „✕” nagłówek stoi z zamkniętym „⋯” (Q19, droga a); D-370, która mówi, że nagłówek zostaje w stronie „with their state”, dostaje o tym zdanie (wiersz 20 *Settlements to record*), a test sprawdza, że menu otwarte przy końcu przejścia po „✕” stoi zamknięte.

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:36-40` To do, point 3

3. Nagłówek na telefonie (rzutowana decyzja „How is the screen of a map run laid out in the phone layout?”; makieta, linie 150–162): „← {imię postaci}”, nazwa mapy, zegar i pasek warunku rozwiązania, „Pauza” albo „Wznów” jako przycisk główny narysowany samym znakiem, z nazwą dla czytnika ekranu, przełącznik tempa i przycisk „⋯”, który otwiera menu z „Restart”, ostrzeżeniem o przyciętym planie wyprawy i „Zakończ”; po końcu przejścia „Koniec przejścia” stoi w samym nagłówku. Przycisk „⋯” z menu jest nową wspólną kontrolką (ta sama rzutowana decyzja).
   - Układ jak w makiecie (linie 153–162): w pierwszym rzędzie „← {imię postaci}” i nazwa mapy, zegar po prawej (linia 154), na plamie w `highlight` jak w punkcie 1; pod nimi pasek warunku rozwiązania na całą szerokość; pod nim „Pauza”, przełącznik tempa i „⋯” przy prawej krawędzi. Każdy z tych przycisków, także każdy z pięciu przycisków przełącznika, ma co najmniej 48 × 48 px (D-396: „has a touch target at least 48 px high and 48 px wide”; `wyglad_wspolny_loop2.md`, Q7, 3 a), a ramki złączonych przycisków mieszczą się w tych 48 px. Między „Pauzą”, przełącznikiem i „⋯” stoi odstęp `--space-xs`, więc trzy kontrolki mieszczą się w jednym rzędzie przy obszarze strony 360 px: 48 + 5 × 48 + 48 + 2 × 4 = 344 px, czyli 360 px bez odstępu strony 2 × 8 px; przy odstępie `--space-s` makiety byłoby 352 px i rząd by się złamał. Cykl sprawdza nagłówek przy 360 px w przeglądarce. Różnica od makiety: makieta ma w tym rzędzie odstęp 8 px (linia 153: `.phone .rhead { gap:8px; }`), a przyciski tempa o szerokości z napisu, `min-height:44px; padding:0 9px` (linia 65); wymusza ją próg 48 × 48 px rzutowanej D-396 i zadania 1 (`wyglad_wspolny_loop2.md`, Q7, 3 a), przy którym rząd z odstępem 8 px ma 352 px i się łamie.
   - Menu „⋯” otwiera się kliknięciem i z klawiatury i zamyka się klawiszem Escape, kliknięciem poza nim, drugim kliknięciem „⋯” i wyborem „Restart” albo „Zakończ”, bo wynik każdego z nich stoi poza menu; fokus wraca jak w menu „Konto” (D-285): po Escape i po drugim kliknięciu na „⋯”, po kliknięciu poza menu zostaje tam, gdzie gracz kliknął, a gdzie to miejsce nie bierze fokusu — wraca na „⋯”. Ostrzeżenie o przyciętym planie wyprawy stoi w menu jako wiersz tekstu w `warning`, nie przycisk (dziś `.trip-warning`, `src/browser/styles.css`). Po wyborze „Restart” fokus wraca na „⋯”, który zostaje w nagłówku; po „Zakończ” bierze go pytanie D-173, gdy stoi (punkt 12). Zamknięte „⋯” nie niesie znaku, że w menu czeka ostrzeżenie: wygląda tak samo z ostrzeżeniem i bez, jak w makiecie (`przejscie.html`, linia 196) i jak zamknięte menu „Konto” (D-157) (Q12, droga a). Otwarte menu nie zatrzymuje czasu.
   - Otwarte menu „⋯” stoi pod „⋯”, prawą krawędzią równo z jego prawą krawędzią, szerokie jak jego najdłuższa pozycja i nie szersze niż okno, a zdania łamią się w nim — jak menu „Konto” (`src/browser/styles.css`, `.account-menu-block`: „under „Konto” and level with its right edge, over the content under the bar”, `width: max-content`, `max-width: calc(100vw - 2 * var(--space-l))`).
   - Okno końca wyprawy bierze fokus, gdy się otwiera, a „✕” i Escape oddają go „Koniec przejścia” w nagłówku, także w układzie telefonu, a nie „⋯” (obecna D-370: „„✕” and Escape move the focus to „Koniec przejścia” in the header”). Menu „⋯” otwarte w chwili końca przejścia zamyka się, gdy okno końca wyprawy się otwiera, więc po „✕” nagłówek stoi z zamkniętym „⋯” (Q19, droga a); D-370, która mówi, że nagłówek zostaje w stronie „with their state”, dostaje o tym zdanie (wiersz 20 *Settlements to record*), a test sprawdza, że menu otwarte przy końcu przejścia po „✕” stoi zamknięte.

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:443-443` Settlements to record

| 20 | Menu „⋯” otwarte w chwili końca przejścia zamyka się, gdy otwiera się okno końca wyprawy, więc po „✕” nagłówek stoi z zamkniętym „⋯”, a fokus na „Koniec przejścia”. | sentence of D-370 | Q19 w *Questions to settle* (wybór człowieka, droga a; *Not chosen* trzyma b) | cykl zostawiłby menu otwarte pod oknem, czytając „with their state” D-370 dosłownie, albo zamknąłby je bez zdania, a recenzja wzięłaby to za błąd wobec D-370 |


## Your section of the plan (copied word for word)

### Slice 8b — the header of the phone: the sign alone and the menu „⋯”

- **Goal:** `src/browser/view/run-header.tsx` takes from the screen whether it stands in the phone layout, the computer layout where it is not told (the screen tells it in Slice 17, the game in Slice 18). In the phone layout (Foundation entries, row 17; To do 3) „Pauza” or „Wznów” is drawn by its sign alone, with its word as its name for a reader of the screen (Foundation entries, row 23); the switch of the pace stands as in the computer layout; „⋯” of Slice 3 holds „Restart”, the warning of a cut trip plan as a line of text and „Zakończ”, the destructive button (Foundation entries, row 24), and „Restart”, the warning and „Zakończ” stand nowhere else in the header; after the end „Koniec przejścia” stands in the header itself; „⋯” open when the end-of-run window opens closes, so the header stands with „⋯” closed after „✕” (Settlements to record, row 20; Foundation entries, row 32). The function `RunHeader` grows by about 40 lines, under the 200 of D-425. The cases stand in the new `tests/view/run-header-phone.test.mjs`, written first. The phone layout reaches the game in Slice 18, which takes over the walk of `.runs/task-cycles/ekran-wyprawy/frozen-task.md:36-40` (To do, point 3).
- **Change:** `src/browser/view/run-header.tsx` · `tests/view/run-header-phone.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md`
  · `tests/view/run-header.test.mjs:1-110`
  · the file Slice 3 creates, react-more-menu.tsx in src/browser/view/controls/
  · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:36-40` To do, point 3 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:443-443` Settlements to record
  · Foundation entries, row 17 · Foundation entries, row 32 · Foundation entries, row 23 · Foundation entries, row 24
- **Model:** same — orchestrator raised it from `cheaper` at the plan review: a slice of the look or the behaviour of the screen reads about 120 000 tokens of guidelines and ranges of large stylesheets, and a failed retry would cost more than the class (WAY-229)
- **Risk:** none
- **Checks:** `npm test -- tests/view/run-header-phone.test.mjs` (written first) · `npm test -- tests/view/run-header.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `npx eslint src/browser/view/run-header.tsx tests/view/run-header-phone.test.mjs` · `npx prettier --check src/browser/view/run-header.tsx tests/view/run-header-phone.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3 · Slice 8a · Foundation entries, row 17 · Foundation entries, row 32 · Foundation entries, row 23 · Foundation entries, row 24

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Licznik nowych wpisów pod zakładką „Kronika” jest częścią kroniki z D-339 i żyje z jej wpisami w pamięci strony, poza stanem gry, zapisem i pamięcią przeglądarki, więc D-339 i rzutowana D-04 zostają bez zmian: nowy wpis przy niepokazanej zakładce go podbija, pokazanie zakładki go zeruje, wysłanie postaci i „Restart” zerują go z wpisami, po przeładowaniu strony startuje od zera, a przy zerze pod nazwą zakładki nie stoi nic. — D-515
- row 20 — Menu „⋯” otwarte w chwili końca przejścia zamyka się, gdy otwiera się okno końca wyprawy, więc po „✕” nagłówek stoi z zamkniętym „⋯”, a fokus na „Koniec przejścia”. — D-370


# Handoff — executor of Slice 3, task `ekran-wyprawy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; nothing the orchestrator answers is that person's approval. You never ask the human; questions go back to the orchestrator in your answer.

- Worktree (work only here): `the task's worktree`, branch `task/ekran-wyprawy`; the base of your slice is the commit `git rev-parse HEAD` prints when you start (the orchestrator wrote it in the record). `.the-way` is at `389d57f1`.
- You make: a slice. Method: read whole `.the-way/task-cycle/change/SKILL.md` and then `.the-way/task-cycle/change/slice.md` (variant "a slice, or the retry of a slice"); read the other files that method names only when the step that names them comes. You have no skill tool.
- Your slice's section of the plan, the passages of the task its *Read* names, and the foundation entries, are below. You open neither the whole plan nor the whole task. The task binds where your section says less. Guideline files named in *Read* are read whole; code and tests by the ranges named, each file you change whole (a file the plan counts by ranges you read by those ranges and the part you change).
- Report path: `.runs/task-cycles/ekran-wyprawy/reports/slice-3-report.md` (first line is your status). It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); the note on files named `report...` leaves that case open. If the harness refuses the write, return the report whole.
- Your directory for working copies: `.runs/slice-3/`.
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
- Foundation entries, row 32 = D-370 (written by the foundation step, commit 33778b83)
- D-173: `foundations/decisions.md:9599-9632` as it stands now
- D-267: `foundations/decisions.md:4450-4478` as it stands now
- D-285: `foundations/decisions.md:4724-4779` as it stands now
- D-370: `foundations/decisions.md:12781-12811` as it stands now
- D-501: `foundations/decisions.md:5756-5772` as it stands now

(Entries marked "tied" were not edited because the current entry already states the part; read the current one.)

## The passages of the task your *Read* names (copied word for word, each with its file as its address)

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:36-41` To do, point 3

3. Nagłówek na telefonie (rzutowana decyzja „How is the screen of a map run laid out in the phone layout?”; makieta, linie 150–162): „← {imię postaci}”, nazwa mapy, zegar i pasek warunku rozwiązania, „Pauza” albo „Wznów” jako przycisk główny narysowany samym znakiem, z nazwą dla czytnika ekranu, przełącznik tempa i przycisk „⋯”, który otwiera menu z „Restart”, ostrzeżeniem o przyciętym planie wyprawy i „Zakończ”; po końcu przejścia „Koniec przejścia” stoi w samym nagłówku. Przycisk „⋯” z menu jest nową wspólną kontrolką (ta sama rzutowana decyzja).
   - Układ jak w makiecie (linie 153–162): w pierwszym rzędzie „← {imię postaci}” i nazwa mapy, zegar po prawej (linia 154), na plamie w `highlight` jak w punkcie 1; pod nimi pasek warunku rozwiązania na całą szerokość; pod nim „Pauza”, przełącznik tempa i „⋯” przy prawej krawędzi. Każdy z tych przycisków, także każdy z pięciu przycisków przełącznika, ma co najmniej 48 × 48 px (D-396: „has a touch target at least 48 px high and 48 px wide”; `wyglad_wspolny_loop2.md`, Q7, 3 a), a ramki złączonych przycisków mieszczą się w tych 48 px. Między „Pauzą”, przełącznikiem i „⋯” stoi odstęp `--space-xs`, więc trzy kontrolki mieszczą się w jednym rzędzie przy obszarze strony 360 px: 48 + 5 × 48 + 48 + 2 × 4 = 344 px, czyli 360 px bez odstępu strony 2 × 8 px; przy odstępie `--space-s` makiety byłoby 352 px i rząd by się złamał. Cykl sprawdza nagłówek przy 360 px w przeglądarce. Różnica od makiety: makieta ma w tym rzędzie odstęp 8 px (linia 153: `.phone .rhead { gap:8px; }`), a przyciski tempa o szerokości z napisu, `min-height:44px; padding:0 9px` (linia 65); wymusza ją próg 48 × 48 px rzutowanej D-396 i zadania 1 (`wyglad_wspolny_loop2.md`, Q7, 3 a), przy którym rząd z odstępem 8 px ma 352 px i się łamie.
   - Menu „⋯” otwiera się kliknięciem i z klawiatury i zamyka się klawiszem Escape, kliknięciem poza nim, drugim kliknięciem „⋯” i wyborem „Restart” albo „Zakończ”, bo wynik każdego z nich stoi poza menu; fokus wraca jak w menu „Konto” (D-285): po Escape i po drugim kliknięciu na „⋯”, po kliknięciu poza menu zostaje tam, gdzie gracz kliknął, a gdzie to miejsce nie bierze fokusu — wraca na „⋯”. Ostrzeżenie o przyciętym planie wyprawy stoi w menu jako wiersz tekstu w `warning`, nie przycisk (dziś `.trip-warning`, `src/browser/styles.css`). Po wyborze „Restart” fokus wraca na „⋯”, który zostaje w nagłówku; po „Zakończ” bierze go pytanie D-173, gdy stoi (punkt 12). Zamknięte „⋯” nie niesie znaku, że w menu czeka ostrzeżenie: wygląda tak samo z ostrzeżeniem i bez, jak w makiecie (`przejscie.html`, linia 196) i jak zamknięte menu „Konto” (D-157) (Q12, droga a). Otwarte menu nie zatrzymuje czasu.
   - Otwarte menu „⋯” stoi pod „⋯”, prawą krawędzią równo z jego prawą krawędzią, szerokie jak jego najdłuższa pozycja i nie szersze niż okno, a zdania łamią się w nim — jak menu „Konto” (`src/browser/styles.css`, `.account-menu-block`: „under „Konto” and level with its right edge, over the content under the bar”, `width: max-content`, `max-width: calc(100vw - 2 * var(--space-l))`).
   - Okno końca wyprawy bierze fokus, gdy się otwiera, a „✕” i Escape oddają go „Koniec przejścia” w nagłówku, także w układzie telefonu, a nie „⋯” (obecna D-370: „„✕” and Escape move the focus to „Koniec przejścia” in the header”). Menu „⋯” otwarte w chwili końca przejścia zamyka się, gdy okno końca wyprawy się otwiera, więc po „✕” nagłówek stoi z zamkniętym „⋯” (Q19, droga a); D-370, która mówi, że nagłówek zostaje w stronie „with their state”, dostaje o tym zdanie (wiersz 20 *Settlements to record*), a test sprawdza, że menu otwarte przy końcu przejścia po „✕” stoi zamknięte.
   - Otwarte menu „⋯” leży nad ekranem, więc stoi na `panel` z ramką w `accent` (rzutowana D-40, ostatni akapit części wiążącej, ok. linii 234 definicji przy d4c0265fe124: „A block over the screen, a step and a window of the tutorial (D-482) among them, stands on `panel`, framed in `accent` at 3:1 or more against what it touches (D-42), and may cast a shadow.”), bez cienia, jak menu „Konto” w zadaniu 1 (`wyglad_wspolny_loop2.md`, Q10, 1 a) i bloki nad ekranem w zadaniu 2 — według zasady, którą człowiek podał przy odpowiedzi na rundę 2 (2026-12-11 17:40, doradca dnia w imieniu Mariusza, rozmowa doprecyzowania, tura 24): „jedna zasada z zadaniem 1 (menu „Konto” bez cienia): blok nad ekranem, który nie jest przyciemniony samouczkiem, odcina się bursztynową ramką”.

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:439-439` Settlements to record

| 16 | Wspólna kontrolka „⋯” otwiera swoje menu kliknięciem i z klawiatury, a zamyka je klawiszem Escape, kliknięciem poza nim, drugim kliknięciem „⋯” i wyborem akcji, której wynik stoi poza menu; fokus wraca jak w menu „Konto” (D-285), a po wyborze akcji, po której gracz zostaje na tym samym ekranie, jak „Restart”, wraca na „⋯”, chyba że wynik akcji sam bierze fokus, jak pytanie D-173 po „Zakończ”. | sentence of „Which shared controls besides the button, the fields and the pick cell do the screens build on?” (nowy wpis rzutowany; część czyni prawdziwą to zadanie, cały wpis zapisuje zadanie 6) | To do 3 (wyprowadzone przez refinera z D-285; lista decyzji `.runs/decisions-list/ekran-wyprawy.md`, pozycja 6 z werdyktem; fokus po „Restart” dopisany w turze 30); przyjęty przez człowieka 2026-12-11 19:05 — doradca dnia w imieniu Mariusza — „Wyprawa wiersz 16 — przyjąć” (rozmowa doprecyzowania, tura 43) | cykl zamykałby menu tylko kliknięciem poza nim albo zostawiałby je otwarte po „Restart”, jak „Konto” po zdaniu wyniku, i sam wybrałby, gdzie po „Restart” idzie fokus; zadanie 5, które stawia „⋯” pod wierszem warunku (rzutowana D-288), i zadanie 6, piszące cały wpis o wspólnych kontrolkach, ustalałyby zamykanie i fokus od nowa, więc menu dwóch ekranów mogłyby się zamykać różnie |

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:443-443` Settlements to record

| 20 | Menu „⋯” otwarte w chwili końca przejścia zamyka się, gdy otwiera się okno końca wyprawy, więc po „✕” nagłówek stoi z zamkniętym „⋯”, a fokus na „Koniec przejścia”. | sentence of D-370 | Q19 w *Questions to settle* (wybór człowieka, droga a; *Not chosen* trzyma b) | cykl zostawiłby menu otwarte pod oknem, czytając „with their state” D-370 dosłownie, albo zamknąłby je bez zdania, a recenzja wzięłaby to za błąd wobec D-370 |


## Your section of the plan (copied word for word)

### Slice 3 — the button „⋯” with its menu in its React form

- **Goal:** the shared button „⋯” with its menu, `ReactMoreMenu` in the new `src/browser/view/controls/react-more-menu.tsx`, in its React form, each state with its case in `tests/view/shared-controls.test.mjs`, written first (Foundation entries, row 21; To do 3): „⋯” is a plain shared button, named for a reader of the screen, saying by `aria-expanded` whether the menu stands open; the menu holds the actions and the lines of text the screen gives (the warning of a cut trip plan is such a line, no button); it opens on a click and from the keyboard and closes on Escape, read in the menu, on a click outside it, on a second click on „⋯” and on the pick of an action whose result stands outside the menu; the focus follows Settlements to record, row 16, as D-285 gives it for „Konto”: after Escape and a second click to „⋯”, after a click outside where the player clicked, or to „⋯” where that place takes none, after an action that leaves the player on the screen, such as „Restart”, back to „⋯”, unless the result of the action takes the focus itself, as the question of D-173 after „Zakończ”; the screen can close it from outside, as the end-of-run window does when it opens (Settlements to record, row 20). Its events of the document stand in an Effect with its list of dependencies and its cleanup, as `menu-bar.tsx` does for „Konto” (D-267). Its look comes in Slice 6; the header takes it in Slice 8b and the game shows it in Slice 18, whose walk covers it.
- **Change:** `src/browser/view/controls/react-more-menu.tsx` · `tests/view/shared-controls.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md`
  · `src/browser/view/menu-bar.tsx:1-30` · `src/browser/view/menu-bar.tsx:147-340` · `src/browser/view/controls/react-button.tsx:180-300`
  · `tests/view/shared-controls.test.mjs:1-68` · `tests/view/shared-controls.test.mjs:215-320`
  · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:36-41` To do, point 3 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:439-439` Settlements to record · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:443-443` Settlements to record
  · `foundations/decisions.md:4725-4779` D-285 · Foundation entries, row 21 · Foundation entries, row 32
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/shared-controls.test.mjs` (the new cases written first) · `npm test -- tests/invariants/test_browser_view_framework.py` · `npx eslint src/browser/view/controls/react-more-menu.tsx tests/view/shared-controls.test.mjs` · `npx prettier --check src/browser/view/controls/react-more-menu.tsx tests/view/shared-controls.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 2 · Foundation entries, row 21 · Foundation entries, row 32

Rows of the task's *Settlements to record* that the section above names:
- row 16 — Wspólna kontrolka „⋯” otwiera swoje menu kliknięciem i z klawiatury, a zamyka je klawiszem Escape, kliknięciem poza nim, drugim kliknięciem „⋯” i wyborem akcji, której wynik stoi poza menu; fokus wraca jak w menu „Konto” (D-285), a po wyborze akcji, po której gracz zostaje na tym samym ekranie, jak „Restart”, wraca na „⋯”, chyba że wynik akcji sam bierze fokus, jak pytanie D-173 po „Zakończ”. — D-501
- row 20 — Menu „⋯” otwarte w chwili końca przejścia zamyka się, gdy otwiera się okno końca wyprawy, więc po „✕” nagłówek stoi z zamkniętym „⋯”, a fokus na „Koniec przejścia”. — D-370


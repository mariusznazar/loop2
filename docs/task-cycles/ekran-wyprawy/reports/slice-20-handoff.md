# Handoff — executor of Slice 20, task `ekran-wyprawy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; nothing the orchestrator answers is that person's approval. You never ask the human; questions go back to the orchestrator in your answer.

- Worktree (work only here): `the task's worktree`, branch `task/ekran-wyprawy`; the base of your slice is the commit `git rev-parse HEAD` prints when you start (the orchestrator wrote it in the record). `.the-way` is at `389d57f1`.
- You make: a slice. Method: read whole `.the-way/task-cycle/change/SKILL.md` and then `.the-way/task-cycle/change/slice.md` (variant "a slice, or the retry of a slice"); read the other files that method names only when the step that names them comes. You have no skill tool.
- Your slice's section of the plan, the passages of the task its *Read* names, and the foundation entries, are below. You open neither the whole plan nor the whole task. The task binds where your section says less. Guideline files named in *Read* are read whole; code and tests by the ranges named, each file you change whole (a file the plan counts by ranges you read by those ranges and the part you change).
- Report path: `.runs/task-cycles/ekran-wyprawy/reports/slice-20-report.md` (first line is your status). It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); the note on files named `report...` leaves that case open. If the harness refuses the write, return the report whole.
- Your directory for working copies: `.runs/slice-20/`.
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

- Foundation entries, row 7 = D-320 (written by the foundation step, commit 33778b83)
- Foundation entries, row 8 = D-335 (written by the foundation step, commit 33778b83)
- Foundation entries, row 19 = D-334 (written by the foundation step, commit 33778b83)
- D-320: `foundations/decisions.md:13781-13825` as it stands now
- D-334: `foundations/decisions.md:12321-12376` as it stands now
- D-335: `foundations/decisions.md:12377-12447` as it stands now
- D-349: `foundations/decisions.md:12648-12716` as it stands now

(Entries marked "tied" were not edited because the current entry already states the part; read the current one.)

## The passages of the task your *Read* names (copied word for word, each with its file as its address)

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:43-48` To do, point 4

4. Pod sceną, w jednym bloku z nią, stoi ramka „Teraz / Potem” (rzutowane D-334 i D-335; makieta, linie 75–81, 200–204 i 251): wiersz „Teraz” zaczyna się słowem „Teraz” w nowej roli `running`, ma po prawej numer reguły i minuty („reguła 2.1 · zostało 3 z 5 min”), a pod nimi pasek postępu czynności, wypełniony `running` na torze w `highlight`, rosnący z minutami czynności; wiersz trzyma jedną wysokość, a przy czekaniu, w walce i po końcu przejścia paska nie ma. Wiersz „Potem” zaczyna się słowem „Potem” w `positive`. „Czeka — pauza” z rzutowanej D-334 przychodzi z zadaniem 6, które daje wyprawę zaczynaną na pauzie.
   - Scena i oba wiersze stoją w jednej karcie, bez tytułu (makieta, linia 251).
   - Na telefonie scena stoi w tej karcie cała przy obszarze strony 360 px: obecna D-349 podaje w *Verification* jako zgodną scenę „drawn whole at 336 × 152 px in the phone layout at a page area 360 px wide”, więc odstęp karty nie zwęża miejsca sceny poniżej 336 px. Dziś (fakt kodu przy 13b1327b, nie wymaganie) scena sięga ramki obszaru świata (`src/browser/run-screen.css`, `.scene-place`: „In a page area 360 px wide the place is 360 - 2 × 8 (the page) - 2 × 1 (the area's frame) = 342 px and holds the whole picture of 336 px”); wiersze „Teraz / Potem” trzymają odstęp karty. Różnica od makiety: makieta daje karcie sceny odstęp 10 px (linia 251), który przy 360 px przyciąłby scenę o 14 px.
   - Wiersz „Teraz” trzyma swoją stałą wysokość jak dziś (`src/browser/view/now-rows.tsx`, opis modułu: „in the computer layout it cuts a longer text, in the phone layout it wraps it inside that height”): na komputerze dłuższy tekst kończy się wielokropkiem, na telefonie łamie się w tej wysokości, która mieści dwie linie tekstu i pasek; numer reguły i minuty po prawej się nie kurczą. Cykl sprawdza w przeglądarce, że dwie linie i pasek mieszczą się na telefonie.
   - Słowa „Teraz” i „Potem” stoją wielkimi literami z odstępem między literami, jak w makiecie (linia 76: `letter-spacing:.08em; text-transform:uppercase`), w rozmiarze 12 px, jak w makiecie (linia 76: `font-size:12px`) — ten rozmiar zadanie 1 daje już na tym ekranie filtrom kroniki (`wyglad_wspolny_loop2.md`, To do 4: „filtry kroniki jako zaokrąglone pigułki z tekstem 12 px”). W stronie zostają słowa „Teraz” i „Potem” zapisane zwykle. Odstęp liter jest rozmiarem w rozumieniu rzutowanej D-43, więc dostaje token w `src/browser/tokens.css` ze źródłem „wybór Mariusza z przeglądu makiet z 2026-12-11, `przejscie.html`, linia 76”, jak `running` w punkcie 5.
   - Pasek „Teraz” ma grubość dwóch `--bar-width` (`calc(var(--bar-width) * 2)`, 4 px), jak rysuje go makieta (linia 81: `height:4px`); żadne zatwierdzone zdanie nie wiąże jego grubości. Pasek nad głową maga ma 6 px, `calc(var(--bar-width) * 3)`, dwie grubości paska warunku w nagłówku (punkt 1; Q10, droga d), więc jest grubszy od paska „Teraz”; dziś ma 4 px (`src/browser/run-screen.css`, `.scene-badge-bar`). Różnica od makiety uzgodniona zatwierdzoną definicją: makieta rysuje go 4 px (linia 74), a uzasadnienie D-513 (obecnej i rzutowanej; do zmiany definicji z 2026-12-17 — rzutowanej D-40) każe mu mieć dwie grubości paska w nagłówku, jak pasek wprawy drzewa (punkt 1). Końce obu są zaokrąglone, jak w makiecie (promień połowy grubości, te same linie), z tokenem promienia, jeśli rzutowana D-43 go wymaga (punkt 1). Pasek „Teraz” rośnie płynnie między odczytami zegara, jak pasek nad głową maga (rzutowana D-320: „Under the system's setting for reduced motion the bar jumps at the readings of the clock instead of filling smoothly between them”), a przy ustawieniu ograniczenia ruchu skacze przy odczytach — oba paski tej samej czynności stoją na ekranie naraz, więc nie mogą się rozjeżdżać.

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:58-62` To do, points 7 and 8

7. Plakietka nad głową maga ma obok ikony czynności jej słowa z celem, „Zbierz · patyk”, albo samą czynność, gdy celu nie ma, „Eksploruj”, obie w `text-strong`, a obok nich pasek postępu; przy czekaniu nie ma niczego, w walce ani ikony, ani słów (rzutowana D-320; makieta, linie 72–74 i 199). Ikona w tej plakietce ma już tekst obok, więc rzutowana D-43 nie wymienia jej wśród ikon bez tekstu, a rzutowana D-320 traci relację `narrows D-40`, którą obecna D-320 ma dla ikony bez tekstu obok. Test, który *Verification* rzutowanej D-320 zostawia temu zadaniu („beside it the words of the action and its target (TODO — this test, which the task that rebuilds the screen of a map run writes)”), pisze cykl tego zadania.
   - Słowa w plakietce to nazwa czynności, „ · ” i jej cel małą literą, z tych samych części, z których wiersz reguły składa „Zbierz — Patyk” (`src/browser/view/rule-sentence.ts`, `actionSentence`); trzy czynności, których nazwa w danych już niesie cel — „Idź — ognisko”, „Wytwórz — ognisko” i „Zapal — ognisko” (`src/browser/sim/data/actions.ts`) — stoją swoją nazwą, jak jest.
   - Plakietka ma jeden rozmiar przy obu rozmiarach sceny, na komputerze i na telefonie (D-349: „drawn at a size of their own, independent of the scale of the scene”). Różnica od makiety: makieta rysuje ją na telefonie mniejszą, 10 px (linia 164).
   - Szersza o słowa plakietka stoi cała w kadrze sceny także wtedy, gdy mag stoi przy jej krawędzi: przesuwa się do środka zamiast dać się przyciąć, bo jej słowa mają być przeczytane tam, gdzie gracz patrzy (rzutowana D-320, uzasadnienie: „so that a new player reads what the character does where the player looks”).
8. Wiersz ciała stoi jako cztery karty, każda z paskiem swojej wartości i minutami potrzeby, z objaśnieniem wartości tuż pod kartami (rzutowana D-311; dzisiejsze D-337 i D-450 bez zmiany), na telefonie w dwóch rzędach po dwie (makieta, linie 82–89 i 205–210). Tor paska stoi w `highlight`, a nie w ciemniejszej szarości makiety (rzutowana D-40, część wiążąca: „The bar of the button of a cell of the body row (D-44) has its track in `highlight`”; uzasadnienie: „The bar of the button of a cell of the body row takes the dark track of loop's bars”). Który kolor wypełnia pasek której wartości, jak stoi skala temperatury i ramka komórki temperatury oraz progi 3:1 stref, znacznika i ramki — to D-509, którą zapisuje to zadanie (punkt 19); przebudowa na karty ich nie zmienia.

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:440-440` Settlements to record

| 17 | Pasek postępu „Teraz” rośnie płynnie między odczytami zegara, jak pasek nad głową maga, a przy ustawieniu ograniczenia ruchu skacze przy odczytach. | sentence of D-334 | To do 4 (wyprowadzone przez refinera z rzutowanej D-320: „Under the system's setting for reduced motion the bar jumps at the readings of the clock instead of filling smoothly between them”; lista decyzji, pozycja 9 z werdyktem); w tabeli roboczej wiersz 19, przyjęty przez człowieka 2026-12-11 19:05 — doradca dnia w imieniu Mariusza — „wiersz 19 — przyjąć” (rozmowa doprecyzowania, tura 43) | cykl dałby paskowi „Teraz” skoki co odczyt zegara, a dwa paski tej samej czynności na ekranie rozjeżdżałyby się; zadanie 6, piszące całą D-334, zapisałoby ją bez tego zdania, a późniejsza zmiana paska „Teraz” mogłaby dać mu skoki, choć pasek nad głową maga dalej rośnie płynnie (D-320) |


## Your section of the plan (copied word for word)

### Slice 20 — the look of the frame „Teraz / Potem”, of the body row and of the badge over the mage's head

- **Goal:** `src/browser/run-screen.css` (To do 4, 7, 8): the frame is the card of the world's top, no title; at a page area 360 px wide the scene stands whole in it at 336 × 152 px, the card's padding not narrowing its place, while the lines „Teraz” and „Potem” keep the card's padding (D-349); the lines in a grid with the gaps `--now-frame-row-gap` and `--space-m`; the words „Teraz” and „Potem” in capitals, `--font-size-now-word`, `--now-word-letter-spacing`, `--font-weight-emphasis`, „Teraz” in `running`, „Potem” in `positive`; the bar of „Teraz” `calc(var(--bar-width) * 2)` thick, its ends rounded by `var(--bar-width)`, its fill in `running` on its track in `highlight`, growing smoothly between the readings of the clock as the bar over the mage's head does and jumping at them under the system's setting for reduced motion (Settlements to record, row 17); „Teraz” keeping one height that holds two lines and the bar on the phone, cutting a longer text with an ellipsis on the computer, its number and minutes not shrinking. The body row: four cards in one line in the computer layout and in two lines of two in the phone layout, the pairs of `.body-cell-pair` kept, gap `--space-s`. The badge over the mage's head: its words in `text-strong` at `--font-size-scene-badge`, one size at both sizes of the scene, its bar `calc(var(--bar-width) * 3)` thick with its ends rounded by `calc(var(--bar-width) * 1.5)`. Cases through the real stylesheet in the new `tests/view/world-look.test.mjs`, written first. Walk, as `.the-way/task-cycle/change/walkthrough.md` gives, in the game in Chrome at 1280 × 720 px and at 360 px with touch: the frame, the words, the bar while an action runs, waits, fights and after the end, under reduced motion, the cards, the badge with its words and at the edge of the scene — the walk Slices 9 and 10 left to this one.
 Added at the mechanical check of Slice 9: `nowProgress` (`src/browser/view/now-lines.ts`, made in Slice 9) shows whole minutes, while the bar over the mage's head adds `realMsCarry / 1000`; the two bars of one action stand on the screen together and must not drift apart (Settlements to record, row 17), so this slice makes the bar of „Teraz” grow smoothly between the readings of the clock in the same way, and jump at the readings under the system's setting for reduced motion; if `now-lines.ts` or `now-rows.tsx` lies outside this slice's *Change*, the executor names the place in its report and does the least that holds the row.
- **Change:** `src/browser/run-screen.css` · `tests/view/world-look.test.mjs` · `src/browser/view/now-lines.ts` · `src/browser/view/now-rows.tsx`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md`
  · `src/browser/run-screen.css:611-830` · `src/browser/run-screen.css:1052-1090` · `src/browser/run-screen.css:1257-1303` · `.claude/skills/loop2-scene-art/SKILL.md`
  · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:43-48` To do, point 4 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:58-62` To do, points 7 and 8 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:440-440` Settlements to record
  · Foundation entries, row 19 · Foundation entries, row 8 · Foundation entries, row 7 · `foundations/decisions.md:12644-12711` D-349
  · the mock-up przejscie.html, lines 69–89 (outside the repository; the orchestrator gives its place)
- **Model:** same — orchestrator raised it from `cheaper` at the plan review: a slice of the look or the behaviour of the screen reads about 120 000 tokens of guidelines and ranges of large stylesheets, and a failed retry would cost more than the class (WAY-229)
- **Risk:** none
- **Checks:** `npm test -- tests/view/world-look.test.mjs` (written first) · `npm test -- tests/view/world-area.test.mjs` · `npm test -- tests/view/scene.test.mjs` · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npx eslint tests/view/world-look.test.mjs` · `npx prettier --check src/browser/run-screen.css tests/view/world-look.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1 · Slice 9 · Slice 10 · Foundation entries, row 19 · Foundation entries, row 8 · Foundation entries, row 7

Rows of the task's *Settlements to record* that the section above names:
- row 11 — Plakietka „potem” nie stoi nigdzie, dopóki reguła, którą nazywa „Potem”, leży w zwiniętej grupie: nagłówek grupy to „other row” tego wpisu; po rozwinięciu grupy plakietka stoi na wierszu reguły. — D-335
- row 12 — Plakietka „teraz” nie stoi nigdzie, dopóki reguła, którą nazywa „Teraz”, leży w zwiniętej grupie: nagłówek grupy to „other row” tego wpisu; po rozwinięciu grupy plakietka stoi na wierszu reguły. — D-334
- row 17 — Pasek postępu „Teraz” rośnie płynnie między odczytami zegara, jak pasek nad głową maga, a przy ustawieniu ograniczenia ruchu skacze przy odczytach. — D-334


# Handoff — executor of Slice 22, task `ekran-wyprawy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; nothing the orchestrator answers is that person's approval. You never ask the human; questions go back to the orchestrator in your answer.

- Worktree (work only here): `the task's worktree`, branch `task/ekran-wyprawy`; the base of your slice is the commit `git rev-parse HEAD` prints when you start (the orchestrator wrote it in the record). `.the-way` is at `389d57f1`.
- You make: a slice. Method: read whole `.the-way/task-cycle/change/SKILL.md` and then `.the-way/task-cycle/change/slice.md` (variant "a slice, or the retry of a slice"); read the other files that method names only when the step that names them comes. You have no skill tool.
- Your slice's section of the plan, the passages of the task its *Read* names, and the foundation entries, are below. You open neither the whole plan nor the whole task. The task binds where your section says less. Guideline files named in *Read* are read whole; code and tests by the ranges named, each file you change whole (a file the plan counts by ranges you read by those ranges and the part you change).
- Report path: `.runs/task-cycles/ekran-wyprawy/reports/slice-22-report.md` (first line is your status). It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); the note on files named `report...` leaves that case open. If the harness refuses the write, return the report whole.
- Your directory for working copies: `.runs/slice-22/`.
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
- Foundation entries, row 26 = D-499 (unchanged, tied) (written by the foundation step, commit 33778b83)
- D-370: `foundations/decisions.md:12781-12811` as it stands now
- D-396: `foundations/decisions.md:5701-5721` as it stands now
- D-499: `foundations/decisions.md:5722-5740` as it stands now
- D-515: `foundations/decisions.md:12961-12985` as it stands now

(Entries marked "tied" were not edited because the current entry already states the part; read the current one.)

## The passages of the task your *Read* names (copied word for word, each with its file as its address)

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:42-42` To do, point 3

   - Gdy gracz przewija treść zakładki, u góry okna trzyma się sam pasek zakładek (punkt 12), a nagłówek, scena z „Teraz / Potem” i wiersz ciała odjeżdżają ze stroną (Q6, droga a; makieta, linia 121).

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:77-85` To do, point 12

12. Na telefonie (rzutowana decyzja o układzie telefonu; makieta, linie 142–148, 246 i 254) ekran ma jedną kolumnę: nagłówek, scena z ramką „Teraz / Potem”, wiersz ciała i otwarte objaśnienie wartości stoją nad zakładkami „Program”, „Kronika” i „Plecak”, którakolwiek jest wybrana, a pasek odkrycia (D-122) stoi nad zakładkami, pod wierszem ciała. „Program” trzyma program, „Kronika” kronikę, „Plecak” plecak, wyposażenie i wiersze pod nimi (D-186), rysunek mapy z linią kafelka i pod nim tabelę odkrytych kafelków. „Program” jest wybrany przy wysłaniu postaci na mapę i po przeładowaniu strony, a wybór trwa przez całe przejście, przez wyjście z ekranu i powrót i przez „Restart”. „Zakończ” z pytaniem D-173 i kliknięcie „Teraz” albo „Potem”, które nazywa regułę (D-336), najpierw wybierają „Program”. Pasek zakładek trzyma się góry okna, gdy treść pod nim się przewija (rzutowana D-276).
    - Pod wierszem ciała stoi najpierw otwarte objaśnienie wartości, potem pasek odkrycia, potem pasek zakładek (obecna D-450: objaśnienie „right under the four cells and above the backpack”; wpis o układzie telefonu: pasek odkrycia „above the tabs, under the body row”).
    - Póki stoi okno końca wyprawy, pasek zakładek, pasek odkrycia i treść zakładek są ukryte razem z resztą ekranu i zostają w stronie z wybraną zakładką (obecna D-370: „the header and the three areas of the screen of a map run are not shown, though they stay in the page with their state”), więc przyklejony pasek zakładek nie stoi nad oknem, a po „✕” stoi wybrana wcześniej zakładka.
    - Każdy układ pamięta swój wybór zakładki osobno przez całe przejście: wybór „Kronika” albo „Teren” układu komputera (D-346) i wybór „Program”, „Kronika” albo „Plecak” układu telefonu. Gdy okno w trakcie przejścia przechodzi przez szerokość 1280 px, z układu komputera do układu telefonu albo odwrotnie, żaden wybór się nie zmienia, a stoi wybór nowego układu — w układzie, w którym gracz jeszcze nic nie wybrał, „Program” na telefonie i „Kronika” na komputerze (Q18, droga a). Licznik „Kronika” (punkty 13 i 14) liczy, póki kronika nie jest pokazana w obecnym układzie. Pamięć strony trzyma więc drugi wybór obok dzisiejszego (`src/browser/view/chronicle.ts`, typ `ChronicleTab`), test sprawdza zmianę szerokości w trakcie przejścia w obie strony, a D-346 dostaje o tym zdanie (wiersz 19 *Settlements to record*).
    - Treść niewybranych zakładek zostaje w stronie ukryta, a nie wyjęta, tak jak dziś ekran ukrywa obszary pod oknem końca wyprawy (`src/browser/view/run-screen.tsx`, opis `RunScreenView`: „`hidden`, not left out”), więc po powrocie do zakładki stoi to, co w niej było, także okno listy kroniki (D-382) i miejsce przewinięcia. Zwinięte grupy i filtr kroniki trzymają i tak D-294 i D-383, a otwarta edycja reguły żyje w elemencie panelu programu, który ekran tylko wkłada w swoje miejsce (`run-screen.tsx`: „The program panel is an element outside this tree”).
    - Kliknięcie „Teraz” albo „Potem”, które nazywa regułę kopii, wybiera „Program” także wtedy, gdy panel programu pokazuje zapisany program albo trwa edycja reguły; dalej działa jak dziś: przy zapisanym programie niczego nie przewija (D-336), przy edycji niczego nie przewija, a edycja zostaje otwarta. Warunkiem w zatwierdzonym zdaniu jest to, że wiersz nazywa regułę („a click on „Teraz” or „Potem” that names a rule (D-336) pick „Program” first”).
    - Wybór „Program” stoi narysowany, zanim program się przewinie i zanim pytanie „Zapisać, odrzucić, wrócić?” dostanie fokus — ukryty element ani się nie przewija, ani fokusu nie bierze.
    - Reguła, do której przewija kliknięcie, staje na środku okna, jak dziś (`src/browser/view/program-panel.tsx`, `scrollToRule`: „stands in the middle of the window”), a nie na środku części okna pod paskiem zakładek; u góry okna trzyma się sam pasek zakładek (Q6, droga a), więc środek okna nie leży pod nieruchomym blokiem.
    - Podpowiedzi samouczka ze stosu kolumny programu (4, 7, 8 i 5) stoją na telefonie w treści zakładki „Program”. Gdy wybrana jest inna zakładka, ich stos jest ukryty razem z tą treścią i żadna z nich nie liczy się jako pokazana, a gdy gracz wybierze „Program”, póki ich chwila trwa, stają i liczą się jak dziś — tak każe obecna D-482: „A hint counts as shown only once it has stood on the screen at least once”, a jej uzasadnienie: „so that a moment gone by at a fast pace or while its place was covered does not use the hint up”. Dziś stos w ukrytej części strony niczego nie liczy (`src/browser/view/controls/react-hint.tsx`, opis funkcji `lay`: „A stack not drawn, in a hidden part of the page or not in the page gives every element back its reach and counts nothing”); cykl sprawdza, że pokazanie zakładki „Program” odczytuje stos na nowo. Podpowiedź 6 („tuż pod czterema komórkami wiersza ciała”) leży na telefonie na pasku odkrycia albo na pasku zakładek, które stoją teraz pod wierszem ciała, i to, na czym leży, jest poza zasięgiem, aż gracz zamknie ją „✕” albo minie jej chwila (D-482: „While the frame stands, what it lies over is out of the reach of the keyboard and the mouse”).

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:426-426` Settlements to record

| 2 | Zakładka telefonu trzyma tę samą wysokość z licznikiem pod nazwą i bez niego, żeby pasek zakładek nie skakał, gdy licznik „Kronika” znika przy zerze. | guidelines: styleguide | Q1 w *Questions to settle* (wybór człowieka, droga 2 a, która to zdanie wytycznych nazywa; *Not chosen* trzyma 2 a2 i 2 b) | cykl dałby zakładce bez licznika niższą wysokość, a pasek skakałby przy pierwszym nowym wpisie |

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:433-433` Settlements to record

| 10 | Na telefonie ekranu wyprawy u góry okna trzyma się przy przewijaniu sam pasek zakładek; nagłówek, scena z „Teraz / Potem” i wiersz ciała odjeżdżają ze stroną, a „in sight” uzasadnienia układu telefonu znaczy „w nagłówku, a nie za „⋯””. | guidelines: styleguide | Q6 w *Questions to settle* (wybór człowieka, droga a; *Not chosen* trzyma a2, b, b2, c i c2) | cykl przykleiłby nagłówek albo cały górny blok według słów „zawsze widoczne” ustaleń makiet i notatki makiety |


## Your section of the plan (copied word for word)

### Slice 22 — the look of the phone layout: one column and the bar of tabs that sticks

- **Goal:** `src/browser/run-screen.css`, in its blocks `@media (width < 1280px)` (To do 12; Foundation entries, row 17): the tree of Slice 17 in one column — the header, the frame „Teraz / Potem”, the body row, the open explanation, the band of a discovery, the bar of the tabs „Program”, „Kronika” and „Plecak” and under it the content of the tab picked; the bar of the tabs alone sticks to the top of the window while the content under it scrolls, the header, the frame and the body row scrolling away (Settlements to record, row 10); the tabs share the bar's width with the side padding `--tab-padding-inline-run-phone`, their line of choice in `accent` (Foundation entries, row 26), each tab of one height with its counter and without; the rules of the computer layout untouched. Cases of the rules' text through the real stylesheet in the new `tests/view/run-screen-phone-look.test.mjs`, written first, as jsdom applies no `@media`. Walk, as `.the-way/task-cycle/change/walkthrough.md` gives, in the game in Chrome at a page area 360 px wide with touch and the measure of `.claude/skills/loop2-play/SKILL.md` (no scroll to the side, no text over its frame, no control under 48 px): each tab, a long program and a long chronicle scrolled under the sticking bar, the hint 6 over the band or the tabs, the menu „⋯” open under „⋯”. Added at the mechanical check of Slice 17: the tree of Slice 17 keeps every part in one order for both layouts, so on the phone the two cards of „Plecak” come in the page before the band and the bar of tabs; the order the player sees must follow the order the player reads, so the executor puts them in order by `order` or by grid areas, and says in its report how the keyboard order (Tab) compares with the visible order and what it did about a difference (name it; do not leave it silent).
- **Change:** `src/browser/run-screen.css` · `tests/view/run-screen-phone-look.test.mjs` · `src/browser/view/run-screen.tsx` · `src/browser/view/tabs-area.tsx` · `src/browser/view/world-area.tsx` (added at the review of Slice 18: where the order of the tab „Plecak” — the backpack, the gear and the drawing with its line of a tile, then the table of revealed tiles — cannot be reached by the stylesheet alone, the executor changes the markup, and names it in its report)
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md`
  · `src/browser/run-screen.css:1-148`
  · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:42-42` To do, point 3 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:77-85` To do, point 12 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:426-426` Settlements to record · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:433-433` Settlements to record
  · Foundation entries, row 17 · Foundation entries, row 26 · `foundations/decisions.md:5699-5718` D-396 · `foundations/decisions.md:12776-12802` D-370
  · the mock-up przejscie.html, lines 121–126 and 142–148 (outside the repository; the orchestrator gives its place)
- **Model:** same — one tree is arranged for two layouts by `@media` alone
- **Risk:** none
- **Checks:** `npm test -- tests/view/run-screen-phone-look.test.mjs` (written first) · `npm test -- tests/view/run-screen-phone.test.mjs` · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npx eslint tests/view/run-screen-phone-look.test.mjs` · `npx prettier --check src/browser/run-screen.css tests/view/run-screen-phone-look.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 18 · Slice 21 · Foundation entries, row 17 · Foundation entries, row 26

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Licznik nowych wpisów pod zakładką „Kronika” jest częścią kroniki z D-339 i żyje z jej wpisami w pamięci strony, poza stanem gry, zapisem i pamięcią przeglądarki, więc D-339 i rzutowana D-04 zostają bez zmian: nowy wpis przy niepokazanej zakładce go podbija, pokazanie zakładki go zeruje, wysłanie postaci i „Restart” zerują go z wpisami, po przeładowaniu strony startuje od zera, a przy zerze pod nazwą zakładki nie stoi nic. — D-515
- row 10 — Na telefonie ekranu wyprawy u góry okna trzyma się przy przewijaniu sam pasek zakładek; nagłówek, scena z „Teraz / Potem” i wiersz ciała odjeżdżają ze stroną, a „in sight” uzasadnienia układu telefonu znaczy „w nagłówku, a nie za „⋯””. — guidelines: styleguide, written by Slice 27


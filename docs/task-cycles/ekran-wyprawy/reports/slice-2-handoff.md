# Handoff — executor of Slice 2, task `ekran-wyprawy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; nothing the orchestrator answers is that person's approval. You never ask the human; questions go back to the orchestrator in your answer.

- Worktree (work only here): `the task's worktree`, branch `task/ekran-wyprawy`; the base of your slice is the commit `git rev-parse HEAD` prints when you start (the orchestrator wrote it in the record). `.the-way` is at `389d57f1`.
- You make: a slice. Method: read whole `.the-way/task-cycle/change/SKILL.md` and then `.the-way/task-cycle/change/slice.md` (variant "a slice, or the retry of a slice"); read the other files that method names only when the step that names them comes. You have no skill tool.
- Your slice's section of the plan, the passages of the task its *Read* names, and the foundation entries, are below. You open neither the whole plan nor the whole task. The task binds where your section says less. Guideline files named in *Read* are read whole; code and tests by the ranges named, each file you change whole (a file the plan counts by ranges you read by those ranges and the part you change).
- Report path: `.runs/task-cycles/ekran-wyprawy/reports/slice-2-report.md` (first line is your status). It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); the note on files named `report...` leaves that case open. If the harness refuses the write, return the report whole.
- Your directory for working copies: `.runs/slice-2/`.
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

- Foundation entries, row 1 = D-130 (written by the foundation step, commit 33778b83)
- Foundation entries, row 16 = glossary: badge of an item (written by the foundation step, commit 33778b83)
- Foundation entries, row 21 = D-501 (written by the foundation step, commit 33778b83)
- Foundation entries, row 22 = D-276 (written by the foundation step, commit 33778b83)
- D-44: `foundations/decisions.md:5240-5262` as it stands now
- D-130: `foundations/decisions.md:6039-6058` as it stands now
- D-265: `foundations/decisions.md:4402-4449` as it stands now
- D-276: `foundations/decisions.md:5635-5665` as it stands now
- D-501: `foundations/decisions.md:5756-5772` as it stands now

(Entries marked "tied" were not edited because the current entry already states the part; read the current one.)

## The passages of the task your *Read* names (copied word for word, each with its file as its address)

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:34-35` To do, point 2

2. Tempo to jeden przełącznik pięciu złączonych przycisków „1×”, „2×”, „4×”, „8×” i „16×” tuż za „Pauzą”, na komputerze i na telefonie, a przycisk obowiązującego tempa stoi w `selected` (rzutowana D-130; makieta, linie 61–65 i 195). Przełącznik złączonych przycisków jest nową wspólną kontrolką (rzutowana decyzja „Which shared controls besides the button, the fields and the pick cell do the screens build on?”, w dzienniku D-501), a nie przyciskami ekranu. Wybrany przycisk jest wypełniony `selected`, jak rysuje makieta (linia 64) — wybór człowieka w Q5, droga a — a napis na nim stoi w `on-accent` (#1a1208), ciemnym tekście przycisku głównego, 16,96:1 na `selected` #fbf4ea (Q5, droga a). Przykładu zgodności „the button chosen in a switch filled in `selected`”, na którym stało pytanie Q5, rzutowana D-40 po zmianie definicji z 2026-12-17 już nie ma: jej *Verification* podaje dziś „the button chosen in a group framed in `selected` with its text in `text-strong`”, przykład przycisku wybranego w grupie, rodzaju wspólnego przycisku (D-44), a nie przełącznika złączonych przycisków; wypełnienie niosą makieta i wiersz 8 *Settlements to record*. Niezmiennik `design-token-contrast` i test kontrastu dostają parę `on-accent` wobec `selected` z progiem 4,5:1 (oba zapisuje to zadanie), a D-40 i D-42 — zdania z *Settlements to record* (wiersze 8 i 9). D-130 nie dostaje zdania o napisie (Q15, droga a): według pierwszego zdania D-508 wygląd i stany wspólnej kontrolki stoją w decyzji całego widoku, więc kolor napisu mówi tylko D-40 (wiersz 8), a D-130 zostaje w brzmieniu rzutowanym i trzyma przydział tego miejsca — obowiązujące tempo w `selected` — i to, że tempo używa wspólnego przełącznika. Różnica od makiety: makieta rysuje ten napis kolorem tła strony, `--page` (linia 64); wymusza ją uzasadnienie rzutowanej D-40, które `page` jako znacznik odrzuca (Q5, droga b).
   - Niewybrane przyciski przełącznika mają tekst w `text`, a ramka przełącznika i linie między przyciskami stoją w `control-border`, jak u zwykłego przycisku i u niewybranych przycisków filtra kroniki (punkt 11; rzutowana D-40: „`control-border` that something can be clicked or typed into”; uzasadnienie: „its text is `text` where no decision gives it another role”). Różnica od makiety: makieta rysuje tekst niewybranych przycisków w `--text2` (`text-secondary`), a linie między nimi w `--line` (`divider`) (linia 62), czyli w rolach opisu i końca sekcji; wymusza ją znaczenie ról w rzutowanej D-40.

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:66-67` To do, point 9

9. Na komputerze pod wierszem ciała, obok rysunku mapy z linią kafelka pod nim, stoją plecak i wyposażenie jako plakietki przedmiotów (rzutowana D-311; makieta, linie 90–92, 211–214, 225 i 252): plecak pod nagłówkiem „Plecak {pieces}/{cap}”, jedna plakietka na rodzaj, z ikoną, nazwą i liczbą, dwa tłuki w jednej plakietce; wyposażenie pod nagłówkiem „Wyposażenie”, ręka główna przed kieszeniami, każda plakietka z ikoną, sztuką i miejscem, jak „tłuk w ręku” albo „2 × opatrunek pod ręką”, a „nic”, gdy postać nic nie trzyma. Plakietka broni w ręku głównej daje jej słowa z rzutowanej D-467, „{Przedmiot} — {n}/{limit} ciosów”, a dla egzemplarza „{Przedmiot} — {n}/{limit} ciosów, {d} obrażeń”, zaraz po sztuce; każdy toporek w kieszeni stoi w osobnej plakietce, w kolejności kieszeni, jako „{rzecz} pod ręką ({Przedmiot} — {n}/{limit} użyć)”, bez minut. Wyposażenie nie wchodzi do plakietek plecaka (rzutowana D-455). Wiersze pod plecakiem (D-186) stoją pod plakietkami wyposażenia. Plakietki łamią się w rzędy w swojej kolumnie i niczego nie przewijają w bok, także przy obszarze strony 360 px (rzutowane D-311, D-467). Plakietka przedmiotu jest nową wspólną kontrolką (rzutowana decyzja o wspólnych kontrolkach, w dzienniku D-501, i hasło „badge of an item”), której używa i plecak, i wyposażenie.
   - Plakietka przedmiotu stoi stale na tle `highlight`, jaśniejsza od karty, w której stoi, z ramką w `divider`, jak w makiecie (linia 91: `.pslot { … border:1px solid var(--line); background:var(--panel2); … }`); plakietki się nie klika, więc stoi jak pole obrazka w zadaniu 2 (Q8, droga 2 a pytania kanonicznego zadania 2), i pod kursorem się nie zmienia.

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:72-72` To do, point 9

   - Napis dłuższy niż wiersz łamie się wewnątrz plakietki, która rośnie w dół; nie kończy się wielokropkiem, bo liczby zużycia mają być przeczytane (rzutowana D-467: „violates: the same badge crossing its frame or scrolling the page to the side at a page area 360 px wide”).

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:89-89` To do, point 14

14. Na komputerze pod nazwą zakładki „Kronika” stoi „+{n} nowe” w `text-label`, liczone z tej samej pamięci co licznik „Kronika” telefonu (punkt 13), a gdy nowych wpisów nie ma, nie stoi nic; pod nazwą zakładki „Teren” stoi stały opis „tabela odkrytych kafelków” w `text-secondary` (Q2, droga a; makieta, linia 253). Różnica od makiety: makieta rysuje oba napisy szarością liczników, `--label` (linia 124); opis dostaje rolę, którą rzutowana D-40 daje opisowi („`text-secondary` a description, explanation or note”). D-276 dostaje zdanie, że pod nazwą zakładki może stać też opis w `text-secondary` (*Settlements to record*).


## Your section of the plan (copied word for word)

### Slice 2 — the switch of joined buttons, the badge of an item and the description of a tab in their React form

- **Goal:** three shared things in their React form, each kind and state with its case in `tests/view/shared-controls.test.mjs` (rule "Wspólna kontrolka w jednej postaci"), written first:
  the switch of joined buttons, `ReactJoinedSwitch` in the new `src/browser/view/controls/react-joined-switch.tsx` — one group, named for a reader of the screen, of joined buttons, each the shared `ReactButton` of the variant `pace` with `selected` (`aria-pressed` true on the one in force alone), the options and the one in force given by the screen, a click asking for its value, knowing no game state (Foundation entries, row 21; To do 2);
  the badge of an item, `ReactItemBadge` in the new `src/browser/view/controls/react-item-badge.tsx` — no button and no stop of the keyboard, since nothing clicks it, holding the icon of an item drawn as a mask of its file of `assets/icons/`, hidden from a reader of the screen, and the text the screen gives (Foundation entries, row 16; To do 9);
  the description under the name of a tab: `TabCounter` of `src/browser/view/controls/react-button.tsx` takes, beside `invites`, a description, drawn under the name with a class of its own, read apart from the name by a space as the counter is (Foundation entries, row 22; To do 14).
  Their looks come in Slices 5 and 7. None stands on a screen yet: the header takes the switch in Slice 8a, the world the badge in Slice 13, the tab „Teren” its description in Slice 19; the walk of each is there.
- **Change:** `src/browser/view/controls/react-joined-switch.tsx` · `src/browser/view/controls/react-item-badge.tsx` · `src/browser/view/controls/react-button.tsx` · `tests/view/shared-controls.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md`
  · `tests/view/shared-controls.test.mjs:1-68` · `tests/view/shared-controls.test.mjs:117-176` · `tests/view/shared-controls.test.mjs:215-320`
  · `src/browser/view/controls/react-switch.tsx`
  · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:34-35` To do, point 2 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:66-67` To do, point 9 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:72-72` To do, point 9 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:89-89` To do, point 14
  · `foundations/decisions.md:5239-5260` D-44 · `foundations/decisions.md:4402-4448` D-265 · Foundation entries, row 21 · Foundation entries, row 16 · Foundation entries, row 22 · Foundation entries, row 1
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/shared-controls.test.mjs` (the new cases written first) · `npm test -- tests/invariants/test_browser_view_framework.py` · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npx eslint src/browser/view/controls/react-joined-switch.tsx src/browser/view/controls/react-item-badge.tsx src/browser/view/controls/react-button.tsx tests/view/shared-controls.test.mjs` · `npx prettier --check src/browser/view/controls/react-joined-switch.tsx src/browser/view/controls/react-item-badge.tsx src/browser/view/controls/react-button.tsx tests/view/shared-controls.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries, row 21 · Foundation entries, row 16 · Foundation entries, row 22

Rows of the task's *Settlements to record* that the section above names:
- row 3 — Pod nazwą zakładki może stać obok licznika w `text-label` także opis w `text-secondary`. — D-276
- row 16 — Wspólna kontrolka „⋯” otwiera swoje menu kliknięciem i z klawiatury, a zamyka je klawiszem Escape, kliknięciem poza nim, drugim kliknięciem „⋯” i wyborem akcji, której wynik stoi poza menu; fokus wraca jak w menu „Konto” (D-285), a po wyborze akcji, po której gracz zostaje na tym samym ekranie, jak „Restart”, wraca na „⋯”, chyba że wynik akcji sam bierze fokus, jak pytanie D-173 po „Zakończ”. — D-501


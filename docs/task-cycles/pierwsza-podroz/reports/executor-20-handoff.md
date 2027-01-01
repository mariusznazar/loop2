# Handoff — slice 20 (executor)

You act on the delegation of the person who requested this cycle. Never label an answer as that person's approval.

- You make: a slice, or the retry of a slice — Slice 20.
- Worktree (work from its root and commit there, on its branch): .runs/slice-20
- Base of the slice: 417c7dfca2d9da8e6fa5926b4bc636476d3c02c7
- Your method: .the-way/task-cycle/change/SKILL.md (`make-change`). Read it whole; a file it names only when the step that names it comes.
- Frozen task: docs/task-cycles/pierwsza-podroz/task.md (read the passages below; the rest only where your slice needs it). Plan: docs/task-cycles/pierwsza-podroz/plan.md (your section is below; `task.md:...` ranges in it mean the frozen task).
- Spec: none. Answers of the start: trust boundary yes (the saved game: `src/browser/sim/saved-game.ts` and the `carried-*.ts` readers; the page address: `src/browser/view/screen-address.ts`), irreversible operation no.
- Report: docs/task-cycles/pierwsza-podroz/reports/executor-20-report.md. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: .runs/slice-20/.runs/executor-20/
- Do not read cycle.md or the other files of the record directory that this handoff does not name.
- New decision numbers D-1470 to D-1489 belong to this task. A new saved-game version is the next number of this branch (the plan's *Choices*).

## Limits of this computer

- Run focused test files only. Never run the whole `npm test`, nor the whole `tests/sim` or `tests/view`, and no full gate; whole runs are ordered in CI by the orchestrator.
- `node_modules` of this worktree is a junction to the task worktree's. Do not run `npm ci`, and never delete it, recursively or otherwise; the orchestrator removes the link.
- Before tests or a build check that at least 5 GB of memory is free; run tests in at most 2 processes (`LOOP2_INVARIANT_PROCESSES=2`). Several slices run beside yours.
- `tests/quality` and any larger pack of tests go in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`; wait for a result by a loop on the condition, not by a fixed sleep.
- Break code on purpose only with the test that is to catch it. No browser unless your slice's walk asks for one (this plan leaves the walks to Slice 25).
- Do not push and do not merge.

## Your section of the plan

### Slice 20 — The strip and the page of the journey on Mapy

- **Goal:** When the journeys are open, the strip „Podróż” stands over the regions of the tab „Krainy”: the heading, „świat bez końca, za każdym razem nowy”, the pictures of the three lands, „Las · Pustkowie · Martwa strefa” and „Wyrusz w podróż →”, in whose place „Wróć do podróży →” stands while a journey goes on or waits for its end. The search and the switch of characters do not change it. The page „Podróż” has „← Mapy”, the picture of the three lands with the title and „Świat bez końca, za każdym razem nowy”, the section „Krainy” with its three lines from the data, and the card „Wyślij w podróż”: the tiles of the characters, the list „Program” with the program the character has on the card of a map, „Wejdzie: …”, „Wyrusz jako {imię} →” and, under „Czekaj na komplet” with things missing, a disabled button with „Brakuje do kompletu: …”. It has no judging, loop, line of practice, warning or list of rules. Where no character can be picked the button is a disabled „Wyrusz →”. While a journey stands the button is disabled over „Podróż jest niezakończona. Wróć do niej i ją zakończ, żeby wysłać postać.”, whose second sentence links to it. In the phone layout the card stands first and a bar at the bottom holds the character, the program and „Wyrusz →”. „Wyrusz” starts the journey through the store and leads to its screen with no pause. Slice 25 walks it in the running game.
- **Change:** `src/browser/view/maps-screen.tsx` ·
  `src/browser/view/send-card.tsx` ·
  `src/browser/view/journey-strip.tsx` ·
  `src/browser/view/journey-page.tsx` ·
  `src/browser/view/journey-card.tsx` ·
  `src/browser/view/journey-page-entry.ts` ·
  `src/browser/journey-strip.css` ·
  `src/browser/journey-page.css` ·
  `tests/view/journey-strip.test.mjs` ·
  `tests/view/journey-page.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `src/browser/view/maps-screen.tsx:1-130` the props and the tabs ·
  `src/browser/view/maps-screen.tsx:300-480` MapsView ·
  `src/browser/view/maps-phone-bar.tsx` ·
  `src/browser/view/maps-entry.ts:60-130` mapsAct, enter ·
  `src/browser/view/map-page.tsx:1-120` the head of a page ·
  `docs/task-cycles/pierwsza-podroz/task.md:30-35` To do 2 ·
  `docs/task-cycles/pierwsza-podroz/task.md:36-43` To do 3 ·
  Foundation entries, rows 1, 14 and the row of D-1471 ·
  the mock-ups in the folder that the task's Context names, for the look
- **Model:** same — two places of the player are made from the parts of Mapy
- **Risk:** none
- **Checks:** `npm test -- tests/view/journey-strip.test.mjs` ·
  `npm test -- tests/view/journey-page.test.mjs` ·
  `npm test -- tests/view/maps-screen.test.mjs` ·
  `npm test -- tests/view/map-catalog.test.mjs` ·
  `npm test -- tests/view/send-card.test.mjs`
- **Depends on:** Slices 5, 9, 19, 21 · row 1, D-1471 (Slice 1)
- **Can run beside:** Slices 7, 8, 10–18, 22, 23

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Nad krainami ekranu Mapy stoi pas „Podróż” z obrazkami trzech krain, który prowadzi na stronę podróży z kartą „Wyślij w podróż”, a gdy podróż trwa, na jej ekran; karta nie ma oceny programu, pętli, linii o wprawie ani listy reguł, których postać nie wykona. — D-1470, strip, page and card of the journey, with D-272, D-325 and D-329 (entry)
- Settlements to record, row 14 — Strona podróży ma adres `#/mapy/podroz`, a jej ekran `#/postac/{n}/podroz`. — D-281, invariant page-address-fragment (entry)

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-1470, strip, page and card of the journey, with D-272, D-325 and D-329 — D-1470 — D-1470, strip, page and card of the journey, with D-272, D-325 and D-329 (entry)
- Foundation entries, row 14 — D-281, invariant page-address-fragment — D-281 — D-281, invariant page-address-fragment (entry)

## Passages of the task that your section names

task.md lines 30-35:

2. **Pas „Podróż” na ekranie Mapy**, w zakładce „Krainy”, nad krainami:
   - nagłówek „Podróż”, obok „świat bez końca, za każdym razem nowy”, obrazki Lasu, Pustkowia i Martwej strefy, napis „Las · Pustkowie · Martwa strefa” i przycisk „Wyrusz w podróż →”, który prowadzi na stronę podróży;
   - gdy podróż trwa albo czeka na zakończenie, w miejscu tego przycisku stoi „Wróć do podróży →”, który prowadzi na jej ekran;
   - rekordów nie ma, dodaje je zadanie 9;
   - wyszukiwarka i przełącznik postaci nie zmieniają pasa;
   - przed rozwiązaniem „Las — głębiej” pasa nie ma (pytanie 1, wybór Mariusza).
task.md lines 36-43:

3. **Strona podróży** pod adresem `#/mapy/podroz`, z „← Mapy”: obrazek trzech krain z tytułem „Podróż” i zdaniem „Świat bez końca, za każdym razem nowy”, pod nim sekcja „Krainy” i karta „Wyślij w podróż”. Przed otwarciem podróży adres prowadzi do Siedziby, jak adres zamkniętej mapy.
   - „Krainy” mają trzy linie, z temperaturą z danych krain: „Las — 0 do −9 °C, patyki i jedzenie”, „Pustkowie — −13 do −22 °C, prawie nic”, „Martwa strefa — 37 °C, magia nie działa”.
   - Karta ma kafelki postaci, listę „Program” z tym samym programem na mapę, który postać ma na karcie wysyłania na mapę, „Wejdzie: …”, „Wyrusz jako {imię} →”, a przy „Czekaj na komplet” i brakach nieczynny przycisk z „Brakuje do kompletu: …” w miejscu „Wejdzie: …”.
   - Nie ma w niej oceny programu, pętli, linii o wprawie, żadnego z ostrzeżeń karty mapy ani listy reguł, których postać nie wykona. Przy „Restart” na ekranie podróży ostrzeżeń też nie ma.
   - Gdy żadnej postaci nie da się wybrać, przycisk na karcie i w pasku telefonu to nieczynne „Wyrusz →”, a reszta zachowuje się jak na karcie mapy.
   - Postać w podróży, w przejściu mapy albo w pętli ma kafelek przygaszony. W podróży jego linia brzmi „Podróż: {kraina}”, a po końcu „Podróż: {kraina} · postać zginęła” albo „ · postać wróciła”, tak samo na karcie wysyłania na mapę.
   - Gdy podróż trwa albo czeka na zakończenie, „Wyrusz jako {imię} →” jest nieczynny, a pod nim stoi „Podróż jest niezakończona. Wróć do niej i ją zakończ, żeby wysłać postać.”, w tym drugie zdanie jako odnośnik do niej. Przejście mapy innej postaci wyruszenia nie blokuje, a podróż nie blokuje wysłania innej postaci na mapę.
   - Na telefonie karta stoi pierwsza, a na dole pasek z postacią, programem i „Wyrusz →”.

## Current ranges of the decisions your section names (in your worktree; they replace the plan's ranges)

- D-272: foundations/decisions.md:5785-5879
- D-281: foundations/decisions.md:4962-5002
- D-325: foundations/decisions.md:13162-13184
- D-329: foundations/decisions.md:13249-13271
- D-1470: foundations/decisions.md:17657-17673
- D-1471: foundations/decisions.md:17675-17689

## Working copies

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

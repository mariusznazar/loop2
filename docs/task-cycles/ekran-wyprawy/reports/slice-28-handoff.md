# Handoff — executor of Slice 28, task `ekran-wyprawy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; nothing the orchestrator answers is that person's approval. You never ask the human; questions go back to the orchestrator in your answer.

- Worktree (work only here): `the task's worktree`, branch `task/ekran-wyprawy`; the base of your slice is the commit `git rev-parse HEAD` prints when you start (the orchestrator wrote it in the record). `.the-way` is at `389d57f1`.
- You make: a slice. Method: read whole `.the-way/task-cycle/change/SKILL.md` and then `.the-way/task-cycle/change/slice.md` (variant "a slice, or the retry of a slice"); read the other files that method names only when the step that names them comes. You have no skill tool.
- Your slice's section of the plan, the passages of the task its *Read* names, and the foundation entries, are below. You open neither the whole plan nor the whole task. The task binds where your section says less. Guideline files named in *Read* are read whole; code and tests by the ranges named, each file you change whole (a file the plan counts by ranges you read by those ranges and the part you change).
- Report path: `.runs/task-cycles/ekran-wyprawy/reports/slice-28-report.md` (first line is your status). It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); the note on files named `report...` leaves that case open. If the harness refuses the write, return the report whole.
- Your directory for working copies: `.runs/slice-28/`.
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
- D-501: `foundations/decisions.md:5756-5772` as it stands now

(Entries marked "tied" were not edited because the current entry already states the part; read the current one.)

## The passages of the task your *Read* names (copied word for word, each with its file as its address)

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:102-102` To do, point 18

18. `guidelines/coding-browser-module.md`, przykład „Kontrolki i ich aktualizacja” (lista, która zaczyna się od „Wspólne kontrolki w `src/browser/view/controls/` to `ReactButton`”), wymienia trzy nowe wspólne kontrolki — przez `the-way-maintain-coding-guidelines`; reguła „Wspólna kontrolka w jednej postaci” tej wytycznej obowiązuje je, z przypadkiem każdego ich stanu w `tests/view/shared-controls.test.mjs`.

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:116-116` To do, point 24

    - Wraca wszystko, co dają punkty 17, 18 i 24, każda reguła w skróconym brzmieniu, choć pięć plików wytycznych przekracza już granicę 120 000 tokenów, którą człowiek dał przy zadaniu 8 („Przewodnik 4: a”; *Context*): dla tego zadania granica to 127 000 (Q16, droga b, z zawężeniem człowieka), podana w kryteriach akceptacji. Ta granica jest granicą tego zadania, nie zadań 5–7; dla nich pytanie o miejsce w wytycznych wraca przy doprecyzowaniu zadania 5.

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:122-122` Acceptance criteria

- Po zmianie pięć plików wytycznych, które czyta kawałek części `browser-view` (`guidelines/styleguide-browser-view.md`, `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-browser-api-client.md`), ma razem najwyżej 127 000 tokenów liczonych jak `.the-way/task-cycle/slice_size.py` (znaki ÷ 2,5), a opis zgłoszenia podaje zmierzoną liczbę; gdy brzmienie cyklu wychodzi ponad 127 000, cykl staje na zablokowanym zgłoszeniu (Q16, droga b — granica tylko tego zadania).

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:262-263` Questions to settle, Q16

- Ile z tego, co punkty 17, 18 i 24 dopisują do plików wytycznych części `browser-view`, wchodzi do nich i skąd bierze się na to miejsce, skoro pięć plików ma już ok. 120 283 tokenów, ponad granicę 120 000 z „Przewodnik 4: a” (odpowiedź człowieka przy zadaniu 8), a zmierzone dopiski dają ok. 125 378 (*Context*)? (Q16)
  - Answer: b, z zawężeniem człowieka. Dla tego zadania granica pięciu plików wytycznych części `browser-view` to 127 000 tokenów liczonych metodą zadania 8 (znaki ÷ 2,5, jak `.the-way/task-cycle/slice_size.py`): zmierzone ok. 125 378 i zapas ok. 1 600 na to, że brzmienie cyklu wyjdzie dłuższe od próbki — zapas wybrany, nie zmierzony. Wraca wszystko, co dają punkty 17, 18 i 24, w skróconym brzmieniu; cykl mierzy pięć plików po swojej zmianie i podaje liczbę w opisie zgłoszenia, a ponad 127 000 staje na zablokowanym zgłoszeniu (kryteria akceptacji). Słowa człowieka: „granica 127 000 obowiązuje dla zadania 4, a cykl mierzy i podaje liczbę w zgłoszeniu. Zapisz w dokumencie wprost, że to granica tego zadania, a dla zadań 5–7 pytanie wraca przy doprecyzowaniu zadania 5.” Granica 127 000 jest więc granicą tego zadania, nie zadań 5–7: dla nich pytanie o miejsce w wytycznych wraca przy doprecyzowaniu zadania 5. Źródło nacisku, słowami człowieka: „Źródłem nacisku są wytyczne testów (testing.md ok. 41 650). Mariusz zaparkował na to osobne zadanie the way, a decyzję, czy je przyspieszyć przed zadaniem 5, zostawiam jemu.” Co się stanie: żadna reguła ekranu wyprawy nie przepada; kawałkom zostaje co najmniej 23 000 tokenów z limitu 150 000 na dokument, decyzje i kod. Koszt: odejście od „Przewodnik 4: a” — przy zadaniu 8 człowiek wybrał 120 000, nie 125 000; jego zapisany powód („Zatrzymanie na pytaniu jest uczciwym sygnałem, że zapas jest za mały, i to lepsze niż kryterium, które przepuści kawałek bez miejsca na kod.”) stał przy drodze „bez liczby”, a ta droga liczbę i zatrzymanie ma — i 23 000 zamiast 30 000 dla kawałków, mniej niż 25 000 z drogi „najwyżej 125 000”, której wtedy nie wybrał; cofnięcie tanie. Słaby punkt, który pytanie podało: zadaniom 5–7, których ekrany też dopiszą reguły, zostaje to, czego nie zużyje brzmienie tego cyklu — najwyżej ok. 1 600 — więc przy zadaniu 5 to samo pytanie wróci, a wtedy zostanie już tylko granica wyżej albo skrócenie innego pliku, jak w c.


## Your section of the plan (copied word for word)

### Slice 28 — the coding guideline of browser modules, and the measure of the five guideline files

- **Goal:** the example „Kontrolki i ich aktualizacja” of `guidelines/coding-browser-module.md`, through `the-way-maintain-coding-guidelines` as `.the-way/product-guidelines/coding/template.md` gives the cycle's author, names the three new shared controls — `ReactJoinedSwitch`, `ReactMoreMenu` and `ReactItemBadge`, a sentence each — and the description of a tab, in the list that begins „Wspólne kontrolki w `src/browser/view/controls/` to `ReactButton`”; the rule „Wspólna kontrolka w jednej postaci” holds them, with a case of each state in `tests/view/shared-controls.test.mjs` (To do 18). Then the slice measures the five guideline files of the part `browser-view` as `.the-way/task-cycle/slice_size.py` counts, characters ÷ 2.5, and reports the number for the request: at 127 000 or under, the cycle goes on; above, it stops on a blocked draft request (Acceptance criteria; Q16 — the limit of this task alone). No change a player sees: no walk.
- **Change:** `guidelines/coding-browser-module.md`
- **Read:** `.claude/skills/the-way-maintain-coding-guidelines/SKILL.md` · `.the-way/product-guidelines/coding/SKILL.md` · `.the-way/product-guidelines/coding/template.md` · `.the-way/product-guidelines/template.md`
  · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:102-102` To do, point 18 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:116-116` To do, point 24 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:122-122` Acceptance criteria · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:262-263` Questions to settle, Q16
  · Foundation entries, row 21
- **Model:** cheaper
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `python -B .the-way/instruction-files/check_instructions.py` · `python -B -c "import pathlib; f=['guidelines/styleguide-browser-view.md','guidelines/testing.md','guidelines/coding.md','guidelines/coding-browser-module.md','guidelines/coding-browser-api-client.md']; n=sum(len(pathlib.Path(p).read_text(encoding='utf-8')) for p in f); print(n, n / 2.5)"` (prints at most 127000 after the space)
- **Depends on:** Slice 27 · Foundation entries, row 21

Rows of the task's *Settlements to record* that the section above names:
- row 16 — Wspólna kontrolka „⋯” otwiera swoje menu kliknięciem i z klawiatury, a zamyka je klawiszem Escape, kliknięciem poza nim, drugim kliknięciem „⋯” i wyborem akcji, której wynik stoi poza menu; fokus wraca jak w menu „Konto” (D-285), a po wyborze akcji, po której gracz zostaje na tym samym ekranie, jak „Restart”, wraca na „⋯”, chyba że wynik akcji sam bierze fokus, jak pytanie D-173 po „Zakończ”. — D-501


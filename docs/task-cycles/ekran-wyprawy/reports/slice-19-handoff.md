# Handoff — executor of Slice 19, task `ekran-wyprawy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; nothing the orchestrator answers is that person's approval. You never ask the human; questions go back to the orchestrator in your answer.

- Worktree (work only here): `the task's worktree`, branch `task/ekran-wyprawy`; the base of your slice is the commit `git rev-parse HEAD` prints when you start (the orchestrator wrote it in the record). `.the-way` is at `389d57f1`.
- You make: a slice. Method: read whole `.the-way/task-cycle/change/SKILL.md` and then `.the-way/task-cycle/change/slice.md` (variant "a slice, or the retry of a slice"); read the other files that method names only when the step that names them comes. You have no skill tool.
- Your slice's section of the plan, the passages of the task its *Read* names, and the foundation entries, are below. You open neither the whole plan nor the whole task. The task binds where your section says less. Guideline files named in *Read* are read whole; code and tests by the ranges named, each file you change whole (a file the plan counts by ranges you read by those ranges and the part you change).
- Report path: `.runs/task-cycles/ekran-wyprawy/reports/slice-19-report.md` (first line is your status). It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); the note on files named `report...` leaves that case open. If the harness refuses the write, return the report whole.
- Your directory for working copies: `.runs/slice-19/`.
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

- Foundation entries, row 22 = D-276 (written by the foundation step, commit 33778b83)
- D-276: `foundations/decisions.md:5635-5665` as it stands now

(Entries marked "tied" were not edited because the current entry already states the part; read the current one.)

## The passages of the task your *Read* names (copied word for word, each with its file as its address)

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:89-89` To do, point 14

14. Na komputerze pod nazwą zakładki „Kronika” stoi „+{n} nowe” w `text-label`, liczone z tej samej pamięci co licznik „Kronika” telefonu (punkt 13), a gdy nowych wpisów nie ma, nie stoi nic; pod nazwą zakładki „Teren” stoi stały opis „tabela odkrytych kafelków” w `text-secondary` (Q2, droga a; makieta, linia 253). Różnica od makiety: makieta rysuje oba napisy szarością liczników, `--label` (linia 124); opis dostaje rolę, którą rzutowana D-40 daje opisowi („`text-secondary` a description, explanation or note”). D-276 dostaje zdanie, że pod nazwą zakładki może stać też opis w `text-secondary` (*Settlements to record*).

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:143-149` Questions to settle, Q2

- Czy zakładki „Kronika” i „Teren” na komputerze niosą pod nazwą napisy, które rysuje makieta R-A — licznik „+2 nowe” i opis „tabela odkrytych kafelków” — choć rzutowana D-311 o nich nie mówi, a rzutowana D-276 pozwala zakładce nieść pod nazwą licznik („under its name a tab may carry a counter in `text-label`”)? (Q2)
  - Answer: a. Pod „Kronika” stoi „+{n} nowe” w `text-label`, liczone z tej samej pamięci co licznik telefonu (Q1), a gdy nowych wpisów nie ma, nie stoi nic, jak daje Q1, część 2 (na komputerze przy wysłaniu postaci wybrana jest „Kronika”, więc licznik stoi na zerze przez większość czasu); pod „Teren” stoi stały opis „tabela odkrytych kafelków” w `text-secondary`, roli, którą rzutowana D-40 daje opisowi („a description, explanation or note”, linia 234). Różnica od makiety wymuszona znaczeniem roli: makieta rysuje ten opis szarością licznika, `--label` (`przejscie.html`, linie 124 i 253). Odczyt przyjęty tą odpowiedzią: rzutowana D-276 pozwala na licznik pod nazwą zakładki i nie zamyka tego, co może tam stać, więc opis dopowiada to, czego zdanie nie mówi. Koszt: zdanie D-276, że pod nazwą zakładki może stać też opis w `text-secondary`; całą D-276 zapisuje zadanie 7, więc to zdanie musi trafić do jej zapisu; cofnięcie tanie. Słaby punkt, który pytanie podało: „tabela odkrytych kafelków” nic nie liczy i nigdy się nie zmienia, a w tej samej linii 253 makieta kładzie w treść zakładki „Teren” zastępczy napis „Tabela odkrytych kafelków — jak dziś.”, więc i napis pod nazwą może być tylko zastępczym opisem.
  - Not chosen:
    - a2 — ten sam wygląd przy odczycie, że pod nazwą zakładki D-276 dopuszcza tylko licznik, więc opis jej przeczy — koszt: ponowne otwarcie definicji i jej ponowne zatwierdzenie gotowości; cofnięcie drogie.
    - b — pod „Kronika” „+{n} nowe”, także przy zerze, a pod „Teren” liczba odkrytych kafelków mapy, „{n} z {m}”, w `text-label`, jak rysował odrzucony układ R-C (`przejscie.html`, linia 269) — koszt: wiersz tego zadania; cofnięcie tanie; brakuje napisu makiety R-A pod „Teren”, a tej różnicy nie wymusza żaden próg ani zatwierdzone zdanie.
    - c — bez napisów pod zakładkami komputera, jak mówi sama D-311 — koszt: wiersz tego zadania; cofnięcie tanie; brakuje obu napisów makiety R-A — gracz na komputerze nie widzi nowych wpisów kroniki, gdy patrzy na „Teren”.
  - Source: człowiek, 2026-12-11 17:40 (wyżej): „Wyprawa 2 a”; drogi i koszty z pytania Wyprawa 2 paczki i z Q2 rozmowy doprecyzowania.

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:427-427` Settlements to record

| 3 | Pod nazwą zakładki może stać obok licznika w `text-label` także opis w `text-secondary`. | sentence of D-276 | Q2 w *Questions to settle* (wybór człowieka, droga a z jej odczytem D-276; *Not chosen* trzyma a2, b i c); zawężony w turze 30 do zdania, które odpowiedź nazwała kosztem — co stoi pod zakładkami komputera, niosą punkty 14 i 17 | cykl zostawiłby zakładki komputera bez napisów, jak mówi sama D-311, albo dał opisowi szarość licznika z makiety |


## Your section of the plan (copied word for word)

### Slice 19 — the counter under „Kronika” and the description under „Teren” of the computer layout

- **Goal:** `src/browser/view/tabs-area.tsx`: under „Kronika” „+{n} nowe”, a counter in `text-label`, from the memory's count of Slice 16, nothing at zero; under „Teren” the description „tabela odkrytych kafelków”, the description of a tab of Slice 2 in `text-secondary` (To do 14; Foundation entries, row 22). The cases go into `tests/view/tabs-area.test.mjs`, written first. Walk, as `.the-way/task-cycle/change/walkthrough.md` gives, in the game in Chrome at 1280 × 720 px: the counter growing while „Teren” is picked, gone once „Kronika” is picked, the description under „Teren”.
- **Change:** `src/browser/view/tabs-area.tsx` · `tests/view/tabs-area.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md`
  · `tests/view/tabs-area.test.mjs:1-160` · `tests/view/tabs-area.test.mjs:181-265`
  · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:89-89` To do, point 14 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:143-149` Questions to settle, Q2 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:427-427` Settlements to record
  · Foundation entries, row 22
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/tabs-area.test.mjs` (the new cases written first) · `npm test -- tests/view/run-screen.test.mjs` · `npx eslint src/browser/view/tabs-area.tsx tests/view/tabs-area.test.mjs` · `npx prettier --check src/browser/view/tabs-area.tsx tests/view/tabs-area.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 7 · Slice 18 · Foundation entries, row 22

Rows of the task's *Settlements to record* that the section above names:
- row 3 — Pod nazwą zakładki może stać obok licznika w `text-label` także opis w `text-secondary`. — D-276


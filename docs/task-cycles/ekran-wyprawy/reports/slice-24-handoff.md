# Handoff — executor of Slice 24, task `ekran-wyprawy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; nothing the orchestrator answers is that person's approval. You never ask the human; questions go back to the orchestrator in your answer.

- Worktree (work only here): `the task's worktree`, branch `task/ekran-wyprawy`; the base of your slice is the commit `git rev-parse HEAD` prints when you start (the orchestrator wrote it in the record). `.the-way` is at `389d57f1`.
- You make: a slice. Method: read whole `.the-way/task-cycle/change/SKILL.md` and then `.the-way/task-cycle/change/slice.md` (variant "a slice, or the retry of a slice"); read the other files that method names only when the step that names them comes. You have no skill tool.
- Your slice's section of the plan, the passages of the task its *Read* names, and the foundation entries, are below. You open neither the whole plan nor the whole task. The task binds where your section says less. Guideline files named in *Read* are read whole; code and tests by the ranges named, each file you change whole (a file the plan counts by ranges you read by those ranges and the part you change).
- Report path: `.runs/task-cycles/ekran-wyprawy/reports/slice-24-report.md` (first line is your status). It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); the note on files named `report...` leaves that case open. If the harness refuses the write, return the report whole.
- Your directory for working copies: `.runs/slice-24/`.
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

- D-482: `foundations/decisions.md:14810-14927` as it stands now

(Entries marked "tied" were not edited because the current entry already states the part; read the current one.)

## The passages of the task your *Read* names (copied word for word, each with its file as its address)

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:109-109` To do, point 21

21. Drugie zdanie podpowiedzi 4, „Co leży na odkrytych polach, pokazuje zakładka „Teren”.” (`src/browser/sim/data/hints.ts`, podpowiedź `discovery`), przestaje być prawdą w układzie telefonu — na telefonie i w każdym oknie węższym niż 1280 px, także na komputerze (definicja, linia 1556) — gdzie zakładki „Teren” nie ma, a tabela odkrytych kafelków stoi w zakładce „Plecak” (punkt 12). Obecna D-482 każe poprawić je w tej samej zmianie („A change that makes a hint's sentence untrue, or no longer the whole truth about the game, corrects that sentence in the same change”), razem z testem, który wypisuje słowa podpowiedzi (`tests/sim/hints.test.mjs`). Drugie zdanie brzmi po zmianie, jedno dla obu układów: „Co leży na odkrytych polach, pokazuje tabela odkrytych kafelków — w zakładce „Teren”, a gdy jej nie ma, w zakładce „Plecak”.” (Q13, droga a); pierwsze zdanie, miejsce i chwila podpowiedzi zostają. Podpowiedzi zastępuje potem samouczek zadania 6 (rzutowana D-482, definicja, linia 1410; plan: realizuje i zapisuje zadanie 6), więc zdanie stoi do jego scalenia.

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:240-247` Questions to settle, Q13

- Jak brzmi po tej zmianie drugie zdanie podpowiedzi 4 przy pasku odkrycia, „Co leży na odkrytych polach, pokazuje zakładka „Teren”.”, skoro w układzie telefonu zakładki „Teren” nie ma, a tabela odkrytych kafelków stoi w zakładce „Plecak” — a obecna D-482 każe poprawić zdanie podpowiedzi, które zmiana czyni nieprawdziwym, w tej samej zmianie? (Q13)
  - Answer: dwie części o różnych źródłach.
    - Że zdanie zmienia się w tym zadaniu — odpowiedź z dokumentu, nie wybór. Obecna D-482 (`foundations/decisions.md:14472–14473` przy a2d43a64): „A change that makes a hint's sentence untrue, or no longer the whole truth about the game, corrects that sentence in the same change.”; jej sprawdzian (`:14516–14517`): „violates: … a change that makes a hint's sentence untrue and leaves it”. Zatwierdzony wpis o układzie telefonu (definicja, linia 1037): „„Plecak” the backpack, the gear and the lines below them (D-186), the drawing of the map with the line of a tile and the table of revealed tiles under it”; układ komputera zakładkę zachowuje (linia 918): „an area with the tabs „Kronika” and „Teren” holding one content at a time, the chronicle or the table of revealed tiles”. Fakt kodu, osobno (jak jest dziś): słowa i miejsce podpowiedzi stoją w `src/browser/sim/data/hints.ts:61–65` przy a2d43a64 (`discovery`, `place: { kind: "programColumn" }`), a `tests/sim/hints.test.mjs:18` wypisuje te same słowa.
    - Słowa zdania — droga a, wybór człowieka: „Co leży na odkrytych polach, pokazuje tabela odkrytych kafelków — w zakładce „Teren”, a gdy jej nie ma, w zakładce „Plecak”.” Jedno zdanie prawdziwe w każdym oknie, z obiema zakładkami i bez nazw urządzeń; gracz w każdym układzie wie, gdzie szukać tabeli. Koszt: linia danych podpowiedzi i słowa w teście, który je wypisuje — wiersz tego zadania; cofnięcie tanie. Słaby punkt, który pytanie podało: drugie zdanie jest ponad dwa razy dłuższe, cała podpowiedź o połowę dłuższa, w układzie telefonu ramka podpowiedzi rośnie o linię, a gracz czyta nazwę zakładki, której w jego oknie nie ma. Podpowiedź żyje do scalenia zadania 6, które zastępuje podpowiedzi samouczkiem (rzutowana D-482, definicja, linia 1410; plan: realizuje i zapisuje zadanie 6); ustalenia makiet zostawiają w nim chwilę przy odkryciu (`ustalenia_makiet_interfejsu_loop2.md`, linie 128–131), więc refiner zadania 6 zastanie te słowa.
  - Not chosen:
    - b — zdanie bez nazwy zakładki: „Co leży na odkrytych polach, pokazuje tabela odkrytych kafelków.”; krótkie i prawdziwe w każdym oknie, ale gracz w układzie telefonu nie dowie się z niego, że tabela stoi w zakładce „Plecak”, czego sama nazwa zakładki nie podpowiada — koszt: jak w a; cofnięcie tanie.
    - c — dwa brzmienia w danych podpowiedzi, z „Teren” w układzie komputera i z „Plecak” w układzie telefonu, a widok wybiera brzmienie według układu, nie według urządzenia; każdy gracz czyta krótkie zdanie o swojej zakładce — koszt: nowe pole danych podpowiedzi i wybór według układu w kodzie widoku, z testem, dla jednej podpowiedzi, którą zadanie 6 i tak zastąpi — wiersz tego zadania; cofnięcie tanie, ale kod znika dopiero z zadaniem 6.
  - Source: część z dokumentu — cytaty wyżej, sprawdzone słowo w słowo w rozmowie doprecyzowania (tury 35 i 45); słowa — człowiek, 2026-12-11 19:05 (wyżej): „Wyprawa 13 a”; drogi i koszty z pytania Wyprawa 13 drugiej paczki i z Q13 rozmowy doprecyzowania (tury 34, 35, 38 i 41).


## Your section of the plan (copied word for word)

### Slice 24 — the sentence of hint 4

- **Goal:** the second sentence of the hint `discovery` in `src/browser/sim/data/hints.ts` reads „Co leży na odkrytych polach, pokazuje tabela odkrytych kafelków — w zakładce „Teren”, a gdy jej nie ma, w zakładce „Plecak”.”; its first sentence, its place and its moment stay (To do 21; D-482); `tests/sim/hints.test.mjs`, which writes the words out, changes with it, first. Walk, as `.the-way/task-cycle/change/walkthrough.md` gives, in the game in Chrome at 1280 × 720 px and at 360 px with touch: the hint at the band of a discovery, after „Pokaż podpowiedzi od nowa”.
- **Change:** `src/browser/sim/data/hints.ts` · `tests/sim/hints.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` · `src/browser/AGENTS.md`
  · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:109-109` To do, point 21 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:240-247` Questions to settle, Q13 · `foundations/decisions.md:14788-14891` D-482
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/hints.test.mjs` (changed first) · `npm test -- tests/view/hints-program-panel.test.mjs` · `npx eslint src/browser/sim/data/hints.ts tests/sim/hints.test.mjs` · `npx prettier --check src/browser/sim/data/hints.ts tests/sim/hints.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 18


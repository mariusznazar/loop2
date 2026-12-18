# Handoff — executor of Slice 12, task `ekran-wyprawy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; nothing the orchestrator answers is that person's approval. You never ask the human; questions go back to the orchestrator in your answer.

- Worktree (work only here): `the task's worktree`, branch `task/ekran-wyprawy`; the base of your slice is the commit `git rev-parse HEAD` prints when you start (the orchestrator wrote it in the record). `.the-way` is at `389d57f1`.
- You make: a slice. Method: read whole `.the-way/task-cycle/change/SKILL.md` and then `.the-way/task-cycle/change/slice.md` (variant "a slice, or the retry of a slice"); read the other files that method names only when the step that names them comes. You have no skill tool.
- Your slice's section of the plan, the passages of the task its *Read* names, and the foundation entries, are below. You open neither the whole plan nor the whole task. The task binds where your section says less. Guideline files named in *Read* are read whole; code and tests by the ranges named, each file you change whole (a file the plan counts by ranges you read by those ranges and the part you change).
- Report path: `.runs/task-cycles/ekran-wyprawy/reports/slice-12-report.md` (first line is your status). It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); the note on files named `report...` leaves that case open. If the harness refuses the write, return the report whole.
- Your directory for working copies: `.runs/slice-12/`.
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

- Foundation entries, row 5 = D-64 (written by the foundation step, commit 33778b83)
- Foundation entries, row 10 = D-467 (map-run part) (written by the foundation step, commit 33778b83)
- Foundation entries, row 12 = D-455 (written by the foundation step, commit 33778b83)
- Foundation entries, row 18 = D-311 (written by the foundation step, commit 33778b83)
- D-64: `foundations/decisions.md:7070-7098` as it stands now
- D-311: `foundations/decisions.md:12143-12299` as it stands now
- D-455: `foundations/decisions.md:14392-14408` as it stands now
- D-467: `foundations/decisions.md:14556-14572` as it stands now
- D-474: `foundations/decisions.md:14711-14725` as it stands now

(Entries marked "tied" were not edited because the current entry already states the part; read the current one.)

## The passages of the task your *Read* names (copied word for word, each with its file as its address)

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:66-72` To do, point 9

9. Na komputerze pod wierszem ciała, obok rysunku mapy z linią kafelka pod nim, stoją plecak i wyposażenie jako plakietki przedmiotów (rzutowana D-311; makieta, linie 90–92, 211–214, 225 i 252): plecak pod nagłówkiem „Plecak {pieces}/{cap}”, jedna plakietka na rodzaj, z ikoną, nazwą i liczbą, dwa tłuki w jednej plakietce; wyposażenie pod nagłówkiem „Wyposażenie”, ręka główna przed kieszeniami, każda plakietka z ikoną, sztuką i miejscem, jak „tłuk w ręku” albo „2 × opatrunek pod ręką”, a „nic”, gdy postać nic nie trzyma. Plakietka broni w ręku głównej daje jej słowa z rzutowanej D-467, „{Przedmiot} — {n}/{limit} ciosów”, a dla egzemplarza „{Przedmiot} — {n}/{limit} ciosów, {d} obrażeń”, zaraz po sztuce; każdy toporek w kieszeni stoi w osobnej plakietce, w kolejności kieszeni, jako „{rzecz} pod ręką ({Przedmiot} — {n}/{limit} użyć)”, bez minut. Wyposażenie nie wchodzi do plakietek plecaka (rzutowana D-455). Wiersze pod plecakiem (D-186) stoją pod plakietkami wyposażenia. Plakietki łamią się w rzędy w swojej kolumnie i niczego nie przewijają w bok, także przy obszarze strony 360 px (rzutowane D-311, D-467). Plakietka przedmiotu jest nową wspólną kontrolką (rzutowana decyzja o wspólnych kontrolkach, w dzienniku D-501, i hasło „badge of an item”), której używa i plecak, i wyposażenie.
   - Plakietka przedmiotu stoi stale na tle `highlight`, jaśniejsza od karty, w której stoi, z ramką w `divider`, jak w makiecie (linia 91: `.pslot { … border:1px solid var(--line); background:var(--panel2); … }`); plakietki się nie klika, więc stoi jak pole obrazka w zadaniu 2 (Q8, droga 2 a pytania kanonicznego zadania 2), i pod kursorem się nie zmienia.
   - Rysunek mapy stoi po prawej, plecak i wyposażenie po lewej, jak w makiecie (linia 252). Kolumna rysunku ma 220 px, jak w makiecie (linia 252: `grid-template-columns:1fr 220px`), a plecak i wyposażenie biorą resztę. Rysunek jest obrazem SVG z `viewBox` (`src/browser/view/terrain-drawing.tsx`: `width={width} height={height} viewBox=…`) i z `max-width: 100%` (`src/browser/styles.css`, `.terrain-drawing`), więc szerszy rysunek zmniejsza się w tej kolumnie równo, z kafelkami i ikonami, i nic nie jest ucięte; ikony to pliki SVG z `assets/icons/`, rysowane jako maska, więc się nie rozmywają. Przeliczone, nie zmierzone: w karcie z odstępem `--pad` 16 px i ramką 1 px (makieta, linia 36; `wyglad_wspolny_loop2.md`, To do 1) rysunek ma około 186 px, a rysunki map szerokich na 4, 5 i 6 kafelków mają z marginesem obrysu około 195, 237 i 278 px (sześciokąty wierzchołkiem do góry, `src/browser/sim/hex.ts`, `hexCenter`; `TILE_SIZE = 24`, `src/browser/view/terrain-picture.ts`; `MARGIN = 4`, `terrain-drawing.tsx`; szerokości map w `src/browser/sim/data/maps.ts`), więc stoją w około 95, 79 i 67 % swojej wielkości; makieta rysuje rysunek szeroki na 170 px (linia 225: `hexes(170)`). Cykl sprawdza w przeglądarce, że ikony rysunku mapy szerokiej na 6 kafelków („Las — matecznik”) dają się rozpoznać.
   - Plakietka plecaka czyta „{n} × {nazwa}”, także „1 × patyk” (makieta, linia 212: „5 × patyk”; rzutowana D-311: „its name and its count”); plakietki stoją w kolejności przedmiotów w danych, jak dziś wiersz plecaka (`src/browser/view/body-row.ts`, `backpackText`). Pusty plecak to sam nagłówek „Plecak 0/15”, bez „nic” — „nic” daje D-311 tylko wyposażeniu.
   - Wyposażenie ma plakietki tylko ręki głównej i kieszeni (rzutowana D-311: „the main hand first and the pockets after it”; `src/browser/sim/data/gear.ts`, miejsca z `line`). Przedmioty liczone sztukami, jak opatrunki, stoją w jednej plakietce z liczbą, w miejscu pierwszej kieszeni, która je trzyma, a każdy toporek osobno, w kolejności kieszeni — jak dziś wiersz wyposażenia (`src/browser/view/gear-lines.ts`; test „each toporek of the pockets stands on its own in the order of the pockets, the counted items staying grouped” w `tests/view/gear-lines.test.mjs`).
   - Plakietka ręki głównej czyta „{rzecz} w ręku ({Przedmiot} — {n}/{limit} ciosów, {d} obrażeń)”, np. „tłuk w ręku (Tłuk — 16/22 ciosów, 14 obrażeń)”, w kształcie dzisiejszego wiersza (`tests/view/gear-lines.test.mjs`: „Wyposażenie: tłuk w ręku (Tłuk — 14/20 ciosów, 12 obrażeń)”) i plakietki toporka z rzutowanej D-467. Różnica od makiety: makieta rysuje skrót „tłuk w ręku · 16/22 ciosów” (linia 214), bez nazwy egzemplarza i obrażeń, których D-467 wymaga.
   - Napis dłuższy niż wiersz łamie się wewnątrz plakietki, która rośnie w dół; nie kończy się wielokropkiem, bo liczby zużycia mają być przeczytane (rzutowana D-467: „violates: the same badge crossing its frame or scrolling the page to the side at a page area 360 px wide”).


## Your section of the plan (copied word for word)

### Slice 12 — the words of the badges of the backpack and the gear

- **Goal:** pure functions give what the badges of a map run say, each badge its icon and its text (To do 9): `backpackBadges` beside `backpackText` in `src/browser/view/body-row.ts` — one badge for each kind with a piece, in the order of the items in the data, „{n} × {nazwa}”, „1 × patyk” too, and the heading „Plecak {pieces}/{cap}” with the height of the backpack (Foundation entries, row 5), the gear out of them (Foundation entries, row 12); `gearBadges` beside `gearLine` in `src/browser/view/gear-lines.ts`, from the parts `gearLine` composes: the main hand first, „{rzecz} w ręku”, a weapon kept piece by piece „{rzecz} w ręku ({Przedmiot} — {n}/{limit} ciosów, {d} obrażeń)”, then the pockets, an item counted in pieces in one badge with its count at the first pocket that holds it, „2 × opatrunek pod ręką”, each toporek in a badge of its own in the order of the pockets, „{rzecz} pod ręką ({Przedmiot} — {n}/{limit} użyć)”, no badge where the character holds nothing (Foundation entries, row 10). The line functions stay until Slices 15a and 15b take them away. Their cases, with each value written out, stand in the new `tests/view/item-badges.test.mjs`, written first. No change a player sees: Slice 13 shows the badges and walks them.
- **Change:** `src/browser/view/body-row.ts` · `src/browser/view/gear-lines.ts` · `tests/view/item-badges.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md`
  · `src/browser/view/counted-name.ts` · `tests/view/gear-lines.test.mjs:1-60`
  · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:66-72` To do, point 9
  · Foundation entries, row 10 · Foundation entries, row 12 · Foundation entries, row 5 · Foundation entries, row 18 · `foundations/decisions.md:14689-14702` D-474
- **Model:** same — orchestrator raised it from `cheaper` at the plan review: a slice of the look or the behaviour of the screen reads about 120 000 tokens of guidelines and ranges of large stylesheets, and a failed retry would cost more than the class (WAY-229)
- **Risk:** none
- **Checks:** `npm test -- tests/view/item-badges.test.mjs` (written first) · `npm test -- tests/view/body-row.test.mjs` · `npm test -- tests/view/gear-lines.test.mjs` · `npx eslint src/browser/view/body-row.ts src/browser/view/gear-lines.ts tests/view/item-badges.test.mjs` · `npx prettier --check src/browser/view/body-row.ts src/browser/view/gear-lines.ts tests/view/item-badges.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries, row 10 · Foundation entries, row 12 · Foundation entries, row 5


# Handoff — executor of Slice 25, task `ekran-wyprawy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; nothing the orchestrator answers is that person's approval. You never ask the human; questions go back to the orchestrator in your answer.

- Worktree (work only here): `the task's worktree`, branch `task/ekran-wyprawy`; the base of your slice is the commit `git rev-parse HEAD` prints when you start (the orchestrator wrote it in the record). `.the-way` is at `389d57f1`.
- You make: a slice. Method: read whole `.the-way/task-cycle/change/SKILL.md` and then `.the-way/task-cycle/change/slice.md` (variant "a slice, or the retry of a slice"); read the other files that method names only when the step that names them comes. You have no skill tool.
- Your slice's section of the plan, the passages of the task its *Read* names, and the foundation entries, are below. You open neither the whole plan nor the whole task. The task binds where your section says less. Guideline files named in *Read* are read whole; code and tests by the ranges named, each file you change whole (a file the plan counts by ranges you read by those ranges and the part you change).
- Report path: `.runs/task-cycles/ekran-wyprawy/reports/slice-25-report.md` (first line is your status). It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); the note on files named `report...` leaves that case open. If the harness refuses the write, return the report whole.
- Your directory for working copies: `.runs/slice-25/`.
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

- D-42: `foundations/decisions.md:5204-5224` as it stands now
- D-272: `foundations/decisions.md:5464-5528` as it stands now

(Entries marked "tied" were not edited because the current entry already states the part; read the current one.)

## The passages of the task your *Read* names (copied word for word, each with its file as its address)

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:111-111` To do, point 23

23. Dopisane przez doradcę dnia w imieniu Mariusza, 2026-12-12, z PR https://github.com/mariusznazar/loop2/pull/215 (*Fix or let through*, pozycja 2, pierwszy drobiazg; drobna poprawka przy okazji, bo w kolejce projektu nie ma zadania, które rusza ekran Mapy): warunek pod kłódką na pasie krainy (ekran Mapy, „? · po: {mapa}”) słabo się czyta na jasnym pasie — cykl tego zadania sprawdza jego kontrast wobec tła pasa i, gdzie nie trzyma progu D-42 dla tekstu, poprawia wygląd warunku (np. tło pod napisem albo ciemniejsza warstwa pasa), bez zmiany układu ekranu Mapy. Obecna D-42 mówi o takich napisach: „The short labels laid on a darkened picture (D-272) are judged by eye in the game, since no check measures the picture under them.” Rozstrzygnięcie (Q17, droga a): warunek ocenia się okiem, jak każe D-42, a nie progiem, a poprawką jest ciemniejsza warstwa obrazka pod warunkiem, w granicach tego, co obecna D-272 już mówi („on a part of the picture that a dark layer darkens”) — bez pigułki pod warunkiem i bez zmiany D-42 ani D-272. Wartość warstwy stoi w pliku tokenów `src/browser/tokens.css`, a cykl daje zrzuty pasów krain w układzie komputera i telefonu, z najjaśniejszym pasem wśród nich, do oceny okiem. Dolna część pasa ciemnieje także pod nazwami map.

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:271-277` Questions to settle, Q17

- Jak cykl ocenia warunek pod kłódką na pasie krainy (punkt 23) i czym go poprawia, skoro punkt 23 każe sprawdzić go progiem D-42 dla tekstu, a obecna D-42 mówi, że krótkie napisy na przyciemnionym obrazku ocenia się okiem, bo żaden pomiar nie zna obrazka pod nimi? (Q17)
  - Answer: a. Warunek pod kłódką ocenia się okiem w grze, jak każe obecna D-42 („The short labels laid on a darkened picture (D-272) are judged by eye in the game, since no check measures the picture under them.”), a poprawką jest ciemniejsza warstwa obrazka pod warunkiem, w granicach tego, co obecna D-272 już mówi („Each of the others stands with a dark shadow on a part of the picture that a dark layer darkens, … the opening condition under a padlock in `text-label` (D-149)”). Odczyt przyjęty tą odpowiedzią: pomiar, który zapisał punkt 23 („gdzie nie trzyma progu D-42 dla tekstu”), ustępuje ocenie okiem z D-42, bo pod napisem leży obrazek, nie jeden kolor; ocena z gry już raz wypadła źle (recenzja całej zmiany PR #215: „the padlock's condition is faint on a lit strip”). Co się stanie: warunek czyta się lepiej; ciemnieje dolna część pasa, także pod nazwami map, więc obraz krainy widać tam słabiej. Koszt: wartość warstwy w pliku tokenów i zrzuty pasów obu układów do oceny okiem; żadna decyzja się nie zmienia; cofnięcie tanie. Słaby punkt, który pytanie podało: czy ciemniejsza warstwa wystarczy na najjaśniejszym pasie, pokaże dopiero oko; ciemniejszy dół pasa przygasza obraz krainy; b czytałoby się pewniej, ale kosztuje otwarcie definicji.
  - Not chosen:
    - b — ocena okiem i warunek na ciemnej pigułce, jak licznik „jeszcze {n} →”; warunek czytałby się na każdym obrazku tak samo pewnie, a na pasie przybyłoby rzeczy — koszt: zmiana obecnej D-272 (zdanie o warunku i linia sprawdzenia „each with a dark shadow”) i jej testu w tym cyklu, i ta sama zmiana w rzutowanej D-272, którą pisze zadanie 6 — ponowne otwarcie definicji i jej ponowne zatwierdzenie gotowości; cofnięcie drogie.
    - c — pomiar progu 4,5:1 wobec najjaśniejszego piksela pod warunkiem, jak mówi punkt 23 — koszt: zmiana obecnej D-42 (zdanie o ocenie okiem) i rzutowanej D-42 — ponowne otwarcie definicji i jej ponowne zatwierdzenie gotowości — i nowy test, który czyta obrazek pasa; cofnięcie drogie.
    - d — bez poprawki — koszt: żaden; brakuje: warunek dalej czyta się słabo, czyli punkt 23 nie zostaje zrobiony.
  - Source: człowiek, 2026-12-17 (wyżej): „Wyprawa … 17 a”; drogi i koszty z pytania Wyprawa 17 paczki i z Q17 rozmowy doprecyzowania (brzmienie tury 6); dwa źródła, które się rozjeżdżały: punkt 23 tego dokumentu (dopisany przez doradcę dnia w imieniu Mariusza 2026-12-12) i D-42 — `foundations/decisions.md:5207` przy `origin/main` 13b1327b, to samo zdanie w rzutowanej D-42 (definicja, linia 253); D-272 — dziennik przy 13b1327b; uwaga recenzji — opis PR https://github.com/mariusznazar/loop2/pull/215, „Minor findings”.


## Your section of the plan (copied word for word)

### Slice 25 — a darker layer under the conditions of the padlocks on the strips of Mapy

- **Goal:** on the strip of a region the lower part of the picture lies under a darker layer, under the conditions of the padlocks and the names of the maps alike, within what D-272 says („on a part of the picture that a dark layer darkens”), with no pill and no change of D-42 or D-272 (To do 23; Q17); the value of the layer is a new token of `src/browser/tokens.css`, a choice the task leaves to the agent, with its source as the rule "Every value with its source" gives such a choice; `src/browser/maps-screen.css` draws it. A case through the real stylesheet in the new `tests/view/region-strip-layer.test.mjs`, written first, holds that the layer stands under the labels and reads its token; the eye judges the rest (D-42). Walk, as `.the-way/task-cycle/change/walkthrough.md` gives, in the game in Chrome at 1280 × 720 px and at 360 px with touch: screenshots of the strips of the regions in both layouts, the lightest strip among them, for the human to judge.
- **Change:** `src/browser/tokens.css` · `src/browser/maps-screen.css` · `tests/view/region-strip-layer.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md`
  · `src/browser/tokens.css:220-240`
  · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:111-111` To do, point 23 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:271-277` Questions to settle, Q17
  · `foundations/decisions.md:5463-5526` D-272 · `foundations/decisions.md:5203-5222` D-42
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/region-strip-layer.test.mjs` (written first) · `npm test -- tests/view/region-strips.test.mjs` · `npm test -- tests/invariants/test_design_token_sources.py` · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npx eslint tests/view/region-strip-layer.test.mjs` · `npx prettier --check src/browser/tokens.css src/browser/maps-screen.css tests/view/region-strip-layer.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1


# Handoff: executor of slice 18 (make-change, "a slice, or the retry of a slice")

You work for the orchestrator of a the-way task cycle, under the user's delegation of intermediate choices to the cycle. Ask the orchestrator, never the human.

- Worktree (work from its root): the task worktree - branch task/spotkanie-rzemieslnika, task base 6dfcbd7e, pin .the-way 52807c1d
- Your slice's base: bd2e97c24c9a2bce965fc7a110988176baa5e501
- Method: `.the-way/task-cycle/change/SKILL.md`; read it whole, and a file it names only when that step comes.
- Report: `.runs/task-cycles/spotkanie-rzemieslnika/reports/executor-18-report.md` - this absolute path; every file you write or edit, source files included, lies under the worktree: begin each path of Read, Edit and Write with the worktree's path, never under the main checkout `` outside `.runs/worktrees/`, nor `.runs/`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Do not read `cycle.md`, `plan.md`, `task.md` or other files of the record directory: what you need of them stands below.
- Your directory for working copies: `.runs/executor-18/`
- Commit by explicit paths, messages in English in the form of the repository's commits. Do not push.
- Limits of the human: never run the full gate (`npm test` with no file argument) nor a full `progression` measurement; run a long command in the background. Focused checks only.
- Before each commit run, besides your slice's checks, `npx prettier --check` and `npx eslint` on the files you changed, and `python -B .the-way/elements/common/foundation_check.py` (a line `decision:` of a test must quote from the start of a sentence).
- Where you add an import, a test's included, run `npm test -- tests/invariants/test_cross_part_imports.py`; after your last edit run `npm test -- tests/quality/test_quality_invariants.py`.
- The foundation entries of the change are already written (they stand ahead of the code). Read each one your slice names, whole, at the range below; ranges of code and tests in the plan's section are those of the task base, find them again by their names.

## Your section of the plan, word for word

### Slice 18 — the judging rows name the archetype, and no view file writes its word

- **Goal:** The rows of the judging on twelve seeds take the word of the judged character's archetype, as in „Ziarno 2: rzemieślnik zamarzł w 37. minucie”, and the mage's stay. The old text of a death in `now-lines.ts` goes, so no file outside the data writes „mag” or „Mag”. The invariant `content-identifiers` covers the word of an archetype already (Foundation entries, row 26), and this slice makes its test find it as it stands in the data and with a capital first letter. The styleguide's rule „Wynik oceny” says the archetype's word instead of „mag”. A new game has no craftsman yet and no control makes one, so the running product does not show this before slice 24, which lets the player create the craftsman; slice 25, the walk of a craftsman, takes the walk over, with these requirements of the task: *To do* 15, the judging rows. Limits: comments that say „mag” may stay, since the invariant leaves comments out.
- **Change:** `src/browser/view/judging-lines.ts` · `src/browser/view/judging-result.tsx` · `src/browser/view/send-card.tsx` · `src/browser/view/now-lines.ts` · `tests/view/judging-lines.test.mjs` · `tests/sim/content-identifiers.test.mjs` · `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:47-53` To do, point 13 · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:54-54` To do, point 14 · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:55-55` To do, point 15 · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:318-318` Settlements to record, item 15 · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:319-319` Settlements to record, item 16 · `foundations/decisions.md:11581-11604` D-329 · `foundations/invariants.md:236-246` content-identifiers, changed by Foundation entries, row 26 · the small file src/browser/view/archetype-words.ts, which slice 16 writes
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/judging-lines.test.mjs`, a craftsman's rows added first, failing · `npm test -- tests/sim/content-identifiers.test.mjs`, the word added first, failing on the old text of `now-lines.ts` · `npm test -- tests/view/now-lines.test.mjs` · `npm test -- tests/view/headquarters-screen.test.mjs` · `python -B .the-way/elements/common/foundation_check.py` · `npm run build`
- **Depends on:** Slice 13 · Slice 17 · Foundation entries, row 26

Rows of the task's *Settlements to record* that the section above names:
- row 15 — Każdy archetyp ma w danych, obok nazwy, słowo, którym stoi w zdaniach gry — „mag”, „rzemieślnik” — a nazwa „Mag żywiołów” zostaje na kafelku „+ nowa postać” i na ekranie Postać; niezmiennik `content-identifiers` i jego test obejmują też to słowo.


## Foundation entries, current ranges

- D-329: foundations/decisions.md:11690-11714
- content-identifiers: foundations/invariants.md:236-246
- Foundation entries, row 26: content-identifiers

## Passages of the task and the spec your Read names, word for word

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:47-53 To do, point 13

13. Reguły `guidelines/styleguide-browser-view.md`, które opisują zmieniane zachowanie, cykl dostosowuje w tej samej zmianie, bez nowej roli i bez nowej wartości tokenu. Styleguide napisano od nowa po aaa97ac4; przy 6dfcbd7e są to sekcje:
    - „The screen Siedziba” — reguły o otwartym „+ nowa postać” („z polem „Imię nowej postaci”, głównym „Załóż” i pod nimi akcją poboczną „Anuluj””; „„Anuluj” i Escape zamykają kafelek i czyszczą pole”): dochodzi wybór archetypu;
    - „The screen of a map run” — reguła „Karty wiersza ciała stoją w parach, temperatura z sytością i zdrowie z energią natury: w komputerze w jednej linii po równo, w telefonie dwie linie po dwie”: u postaci bez energii natury karty są trzy — w komputerze w jednej linii po równo, w telefonie temperatura z sytością w parze, a zdrowie samo pod nimi, na całą szerokość wiersza; dzisiejszy arkusz dałby w komputerze samemu zdrowiu pół wiersza, bo każda para bierze połowę (`.body-cell-pair` w `src/browser/run-screen.css`, pary w `src/browser/view/body-row-cells.tsx`);
    - ta sama sekcja, reguły sceny, które mówią „mag” („Warstwy sceny od dołu: …”, „Poświata Otuliny …”, „Schylenie zbierającego maga …”): czytają się dla postaci każdego archetypu, a dochodzi rzemieślnik przy odkryciu i jego odejście;
    - „The screen Mapy” — reguła „Wynik oceny” („mag zamarzł”, „mag umarł z głodu” albo „mag zginął w walce”): słowo archetypu ocenianej postaci zamiast „mag” (Q11 a, punkt 15).

    Powodów szarej komórki i wiersza reguły styleguide nie wylicza (odsyła do D-289), a tekstu śmierci w oknie końca już nie podaje, więc tam nic się nie zmienia.

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:54-54 To do, point 14

14. Każdy archetyp ma w danych, obok nazwy, słowo, którym stoi w zdaniach gry — mag „mag”, rzemieślnik „rzemieślnik” — a nazwa „Mag żywiołów” zostaje na kafelku „+ nowa postać”, na karcie postaci w Siedzibie i na ekranie Postać (Q10 b). Zdania gry, które nazywają archetyp — pasek odkrycia i wpis kroniki „Poznano: rzemieślnik” (punkt 4), powód „robi to {archetyp}” (punkt 3) i teksty śmierci i walki (punkt 15) — biorą to słowo z danych. Niezmiennik `content-identifiers` i jego test (`tests/sim/content-identifiers.test.mjs`) obejmują także to słowo, tak jak dziś nazwę z danych, tak żeby słowo wpisane wprost w plik widoku, np. „robi to mag”, nie przeszło testu — także z wielką pierwszą literą, bo tak słowo zaczyna zdanie (punkt 15): test, który szuka słowa z wielkością liter z danych, nie złapałby „Mag zamarzł” ani „Mag odskakuje”, które dziś stoją wprost w `src/browser/view/now-lines.ts` i `src/browser/view/combat-line.ts`, a jedyne „mag” małą literą poza danymi stoi w komentarzu (`judging-lines.ts`, `deathWords`); test danych archetypów sprawdza nowe pole.

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:55-55 To do, point 15

15. Teksty śmierci i walki zaczynają się od słowa archetypu postaci (Q11 a; słowo z punktu 14), a teksty maga się nie zmieniają: u rzemieślnika „Teraz” na ekranie przejścia, tytuł okna końca przejścia i wpis kroniki mówią „Rzemieślnik zamarzł”, „Rzemieślnik umarł z głodu” albo „Rzemieślnik zginął w walce”; wiersze oceny programu na 12 ziarnach w karcie „Wyślij na wyprawę” na stronie mapy (D-329) — „Ziarno 2: rzemieślnik zamarzł w 37. minucie” dla ocenianej postaci rzemieślnika; zapis walki zaczyna każdy wiersz postaci od „Rzemieślnik” („Rzemieślnik odskakuje”) i kończy się „Rzemieślnik zginął w walce.”. Zmieniają się zdania D-334, D-368, D-344 (z jego *Verification*) i zdanie D-147 o „Teraz” — „{archetyp}” zamiast „Mag” — oraz teksty śmierci w `src/browser/view/now-lines.ts` i wiersze zapisu walki w `src/browser/view/combat-line.ts`; wiersze oceny biorą tekst śmierci z małą pierwszą literą (`deathWords` w `src/browser/view/judging-lines.ts`). Oczekiwane teksty w testach maga zostają, jakie są. Czasowniki stoją w rodzaju męskim — pasują do maga i rzemieślnika, a archetyp o żeńskiej nazwie wymagałby drugiej formy (słaby punkt przyjęty z Q11 a).

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:318-318 Settlements to record, item 15

| 15 | Każdy archetyp ma w danych, obok nazwy, słowo, którym stoi w zdaniach gry — „mag”, „rzemieślnik” — a nazwa „Mag żywiołów” zostaje na kafelku „+ nowa postać” i na ekranie Postać; niezmiennik `content-identifiers` i jego test obejmują też to słowo. | data or code: `src/browser/sim/data/archetypes.ts` · sentence of invariant `content-identifiers` | Q10 b (Not chosen: a, c) — wybór człowieka | „robi to mag żywiołów” z nazwy małą literą albo zmianę nazwy maga; słowo wpisane wprost w widok, którego test nie łapie |

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:319-319 Settlements to record, item 16

| 16 | Teksty śmierci i walki zaczynają się od słowa archetypu postaci — „Rzemieślnik zamarzł”, „Rzemieślnik odskakuje”, „Ziarno 2: rzemieślnik zamarzł w 37. minucie” — a teksty maga się nie zmieniają. | sentence of D-334 · sentence of D-368 · sentence of D-344 · sentence of D-147 · data or code: `src/browser/view/combat-line.ts` | Q11 a (Not chosen: b, c) — wybór człowieka | „Mag zamarzł” u rzemieślnika albo „Postać zamarzła” u każdego archetypu |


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

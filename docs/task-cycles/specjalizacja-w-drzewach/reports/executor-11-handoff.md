# Handoff: executor of slice 11

You are a stage agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; no go-ahead you get is that person's approval.

## Where you work

- Worktree (work from its root): `the task's worktree`
- Branch `task/specjalizacja-w-drzewach`; your slice starts at its present head. Dependencies are installed (`npm ci`).
- Your directory for working copies: `.runs/executor-11/`
- Your report: `.runs/task-cycles/specjalizacja-w-drzewach/reports/executor-11-report.md`. This file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it. If the write is refused, return the whole report as your answer.

## Your stage

Make slice 11 of the plan. Method: `.the-way/task-cycle/change/SKILL.md`, read whole, in the variant "a slice, or the retry of a slice"; a file it names, only when the step that names it comes. Boundary: this slice and nothing more; commit your work by path in this repository's commit style and leave the worktree clean. Questions go to the orchestrator, never to the human.

`cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read, beyond those this handoff names.

## Rules of the cycle for your run

- Every path you edit lies under the worktree above; the main checkout `the repository's main checkout` outside `.runs/worktrees/` is another session's. Every scratch file stands in your directory for working copies.
- Write your report file yourself at the path above: the cycle's scripts read it, which is the case a general note against report files leaves open.
- A new test file under `tests/sim/` is registered in `stryker.config.json`, `tap.testFiles`. Before you commit, run `npx prettier --check` on every file you changed, `npm test -- tests/quality/test_quality_invariants.py` and, where you add a test file, `npm test -- tests/quality/test_mutation_test_selection.py`.
- Read what your *Read* names before you change code. `foundation_check.py` reads only files git tracks: run it after staging a new file.

- Do not run the product's full gate (`npm test` with no file): the orchestrator holds it back until a start signal. This holds back the full gate alone — not the focused tests (`npm test -- <file>`), not your walk through the running game.
- Your report holds each check with its command and exit code, for each failing test its result on your slice's base, your own-work check, **Other places that state what changed**, **Unread material** and **Searches not found or unclear** (each `none` where nothing), as your method gives them. Return your status, your commits, a one-line check result and the report's path.

## Notes of the orchestrator for this slice

- Done before you: the foundation step and slices 1-10 (head `2711b13d`): `tierReached`, `buyBranch` and `takeBackBranch` stand in `src/browser/sim/skills.ts`; the screen has no control for the take-back yet and still offers „Kup” as active at a tier not reached.
- The styleguide ranges of your *Read* stand in place of reading `guidelines/styleguide-browser-view.md` whole, which `AGENTS.md` asks and which does not fit one agent beside the rest.
- Your Change alters what a user sees: walk it in the running game in both layouts, and run the product for the walk as `.the-way/task-cycle/change/walkthrough.md` gives. A new character knows no tree, so compose a game state with the practice and ranks you need, as `.claude/skills/loop2-play/SKILL.md`, section „Compose a game state”, gives. The walk includes: a press of „Kup” at a tier not reached (greyed), the thresholds in a tree's line, and „Ucisk” standing before „Szybkie gojenie”, which no earlier slice could walk.
- Do the walk in the browser; a probe of the functions does not stand for it. Your report has a section headed "Own-work check".

## Your section of the plan (word for word)

### Slice 11 — „Cofnij” on the screen Postać, „Kup” greyed above a tier and the sentence of a waiting run

- **Goal:** In today's list of branches on Postać, every branch has a shared button „Cofnij” beside „Kup”
  with the accessible name „Cofnij: {nazwa gałęzi}”, always present, disabled at a branch with no bought
  rank and where purchases are closed; it calls the take-back of Slice 9 (`takeBackBranch`) the way
  „Kup” calls the purchase, with no catch-up of time. „Kup” is also disabled at a branch whose tier is not
  reached (`tierReached`). The sentence over „Umiejętności” at a waiting map run is Slice 12's. The rules of the screen Postać in the styleguide say what „Cofnij” shows. Written first: the
  cases in `tests/view/character-screen.test.mjs`, whose quotations of D-199 follow the changed entry. The accessible names „Kup: {nazwa}” stay. Walk in the running game, in both layouts: To do 4,
  5 and 6, the judging badge on Mapy gone after a take-back included.
- **Change:** `src/browser/view/character-trees.tsx` · `src/browser/view/character-screen.tsx` ·
  `src/browser/view/character-entry.ts` · `guidelines/styleguide-browser-view.md` ·
  `tests/view/character-screen.test.mjs`
- **Read:** `.runs/task-cycles/specjalizacja-w-drzewach/task.md:97-99` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:103-103` To do ·
  Foundation entries, row 1 · Foundation entries, row 11 ·
  `foundations/decisions.md:7841-7883` D-199 · `foundations/decisions.md:7884-7907` D-200 ·
  `foundations/invariants.md:236-246` content-identifiers ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:12-91` Roles; Each role in its meaning; Every background with its text ·
  `guidelines/styleguide-browser-view.md:243-449` States of shared controls ·
  `guidelines/styleguide-browser-view.md:583-617` The kitchen-sink page ·
  `guidelines/styleguide-browser-view.md:689-861` Nothing scrolls; touch; both layouts; buttons ·
  `guidelines/styleguide-browser-view.md:909-920` Focus does not fall to the page ·
  `guidelines/styleguide-browser-view.md:1284-1465` The screen Postać ·
  `tests/view/character-screen.test.mjs:1-60` · `tests/view/character-screen.test.mjs:300-520` ·
  `.claude/skills/loop2-play/SKILL.md` ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:95-96` To do
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing cases of `tests/view/character-screen.test.mjs` first ·
  `npm test -- tests/view/character-screen.test.mjs` · `npm test -- tests/view/account-screen.test.mjs` ·
  `npm test -- tests/view/shared-controls.test.mjs` · `npm test -- tests/invariants/test_content_identifiers.py` ·
  `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 9 · Foundation entries, row 11

Rows of the task's *Settlements to record* that the section above names:
- row 3 — Rozwinięte drzewo na ekranie Postać to kafelki gałęzi w rzędach z nagłówkiem „od poziomu {n}”, rząd, do którego postać nie doszła, wyszarzony z tym nagłówkiem jako powodem, a kafelek ma nazwę, kropki stopni, opis, „teraz → po kupnie”, cenę, „Kup” i „Cofnij”. — entry: D-199
- row 5 — „Cofnij” to zwykły przycisk obok „Kup”, zawsze obecny, nieczynny przy gałęzi bez kupionego stopnia i wtedy, gdy kupno jest zamknięte. — entry: D-199

## Foundation entries as they stand now

The ranges of the plan's *Read* were taken before the foundation step; these current ranges hold. Read each entry whole.

- D-199: `foundations/decisions.md:7851-7902`
- D-200: `foundations/decisions.md:7903-7925`
- D-492: `foundations/decisions.md:8124-8140`

The rows of the plan's *Foundation entries* your section names:

- Foundation entries, row 1: D-492 (new, take-back of a rank)
- Foundation entries, row 11: D-199 (changed)

The other entries of your *Read* (invariants, part map, glossary entries not listed here) stand where the plan says.

## Passages of the task and the spec your *Read* names (word for word)

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:97-99`

4. Gracz cofa ostatni wykupiony stopień gałęzi przyciskiem „Cofnij” przy tej gałęzi na ekranie Postać, zawsze wtedy, gdy gra pozwala kupić stopień (D-200): przy postaci w obozie, przy postaci w pętli zarobkowej i przy postaci przejścia ręcznego, które czeka w pauzie albo skończyło się i czeka na „Restart” albo „Zakończ”; gdy przejście ręczne trwa, gra cofnięcia odmawia, jak odmawia kupna. Postać odzyskuje punkty, które ten stopień kosztował, bez innego kosztu. „Cofnij” to zwykły wspólny przycisk obok „Kup”, zawsze obecny przy każdej gałęzi, nieczynny przy gałęzi bez kupionego stopnia i wtedy, gdy kupno jest zamknięte (Q8, punkt 8.1).
5. Cofnięty stopień przestaje działać od następnego przejścia tej postaci, także następnego przejścia jej pętli zarobkowej, a przejście, które trwa, zostaje przy umiejętnościach swojego początku; „Restart” po cofnięciu w czekaniu zaczyna z umiejętnościami przejścia, które zastępuje, więc z cofniętym stopniem, jak zaczyna bez stopnia kupionego w czekaniu (D-200). Reguła z czynnością gałęzi, której stopień cofnięto, zostaje w programie i podaje powód „gałąź niewykupiona”, jak przy postaci, która tej gałęzi nie kupiła (D-289, D-310).
6. Cofnięcie stopnia na ekranie Postać kasuje wszystkie oceny zapamiętane dla tej postaci, na każdej mapie, tak jak zmiana wyposażenia zrobiona przez gracza na ekranie Postać (Q6; D-440, D-463); kupno stopnia ocen dalej nie kasuje.

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:103-103`

10. Reguły „The screen Postać” i „The screen Wiedza” w `guidelines/styleguide-browser-view.md` mówią, co pokazują nowy wygląd drzew, rzędy, „Cofnij” i „od poziomu {n}”, a strona wszystkich stanów dostaje każdą nową wspólną kontrolkę i każdy nowy stan wspólnej kontrolki, jeśli zmiana je wnosi (reguła „The kitchen-sink page”); nowa rola albo nowe znaczenie roli to decyzja przyjęta przed kodem, który jej używa (reguła „Each role in its meaning”). W regule „The screen Wiedza” wpis *Bad* („Przy drzewie albo gałęzi poziom, wprawa, punkty do wydania, […]”) i zdanie „Ekran nie pokazuje poziomu, wprawy, punktów do wydania, kupionych stopni ani „Kup” […]” mówią o poziomie postaci, a zdanie o pierwszej linii gałęzi („Gałąź rozwiniętego drzewa stoi pod wierszem, wcięta: […]”) dostaje „· od poziomu {n}”. W układzie telefonu „Kup”, „Cofnij” i każda inna kontrolka drzewa trzymają cel dotyku `--touch-target-min`, a nic nie przewija się w bok.

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:95-96`

2. Każda gałąź każdego drzewa gry, także „Wytwarzania prostych narzędzi”, stoi w rzędzie, który ma poziom umiejętności „od poziomu {n}”; gra odmawia kupna stopnia gałęzi, której rząd stoi wyżej niż poziom umiejętności postaci, tak jak odmawia kupna bez punktów, a poziom bierze się z wprawy, nie z wydanych punktów, więc cofnięcie stopnia nigdy nie zamyka innej gałęzi (Q1). Przyrząd balansu kupuje postaci budowanej dla mapy gałęzie przez tę samą funkcję gry, więc reguła działa w pomiarze bez zmiany przyrządu. W danych gałęzie każdego drzewa stoją rzędami od najniższego, a w rzędzie w dzisiejszej kolejności, z nową gałęzią za dzisiejszymi; ekrany Postać i Wiedza i przyrząd czytają gałęzie w tej kolejności, a z dzisiejszych przesuwa się tylko „Ucisk” przed „Szybkie gojenie”, co nie zmienia zakupów przyrządu (żaden program wzorcowy nie potrzebuje dwóch gałęzi „Opatrywania”). Gałąź, która działa na czynność innej gałęzi tego drzewa — „Tańsza zawierucha” na „Zawieruchę”, „Trwała otulina” przy „Drugiej skórze” — da się kupić bez tamtej, jak każdą gałąź jej rzędu: „Kup” jest czynny, podgląd bierze się z danych, a kupiony stopień nic nie daje, dopóki postać nie ma tamtej gałęzi.
3. W każdym drzewie gry punkty ze wszystkich jego poziomów kupują mniej niż całe drzewo (wpis rzutowany „Do the points of a character skill buy its whole tree?”), także w drzewie, którego zadanie nie pogłębia; test sprawdza to dla każdego drzewa w danych gry, więc drzewo dołożone później przez zadania 5, 7, 8 i 9 spełnia regułę albo test pada.

## Working copies (word for word from the cycle)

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

# Handoff: executor of slice 14

You are a stage agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; no go-ahead you get is that person's approval.

## Where you work

- Worktree (work from its root): `the task's worktree`
- Branch `task/specjalizacja-w-drzewach`; your slice starts at its present head. Dependencies are installed (`npm ci`).
- Your directory for working copies: `.runs/executor-14/`
- Your report: `.runs/task-cycles/specjalizacja-w-drzewach/reports/executor-14-report.md`. This file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it. If the write is refused, return the whole report as your answer.

## Your stage

Make slice 14 of the plan. Method: `.the-way/task-cycle/change/SKILL.md`, read whole, in the variant "a slice, or the retry of a slice"; a file it names, only when the step that names it comes. Boundary: this slice and nothing more; commit your work by path in this repository's commit style and leave the worktree clean. Questions go to the orchestrator, never to the human.

`cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read, beyond those this handoff names.

## Rules of the cycle for your run

- Every path you edit lies under the worktree above; the main checkout `the repository's main checkout` outside `.runs/worktrees/` is another session's. Every scratch file stands in your directory for working copies.
- Write your report file yourself at the path above: the cycle's scripts read it, which is the case a general note against report files leaves open.
- A new test file under `tests/sim/` is registered in `stryker.config.json`, `tap.testFiles`. Before you commit, run `npx prettier --check` on every file you changed, `npm test -- tests/quality/test_quality_invariants.py` and, where you add a test file, `npm test -- tests/quality/test_mutation_test_selection.py`.
- Read what your *Read* names before you change code. `foundation_check.py` reads only files git tracks: run it after staging a new file.

- Do not run the product's full gate (`npm test` with no file): the orchestrator holds it back until a start signal. This holds back the full gate alone — not the focused tests (`npm test -- <file>`), not your walk through the running game.
- Your report holds each check with its command and exit code, for each failing test its result on your slice's base, your own-work check, **Other places that state what changed**, **Unread material** and **Searches not found or unclear** (each `none` where nothing), as your method gives them. Return your status, your commits, a one-line check result and the report's path.

## Notes of the orchestrator for this slice

- Done before you: slices 1-13 (head `8c7ddb2a`): `branchCard` in `src/browser/view/character-skills.ts` gives the words of a tile; „Cofnij” and the greyed „Kup” stand on today's list. One broken quotation is left in `foundation_check.py`, a later slice's.
- Your Change alters what a user sees: walk it in the running game in both layouts, and run the product for the walk as `.the-way/task-cycle/change/walkthrough.md` gives. A new character knows no tree, so compose a game state with the practice and ranks you need (`.claude/skills/loop2-play/SKILL.md`, „Compose a game state”).
- Your walk also takes what an earlier slice could not: the paragraph of a fight with „Odskocz” and „Kontra”, with no shield and with a shield in the second hand, in both layouts („Mag odskakuje: wilk 20/24” against „Mag odskakuje”). A composed state that reached a wolf fight: a warm character on „Las — głębiej”, saved shortly before the wolf attacks (minute 220 of the map run).
- The comparison of screenshots (task, *To do* 11) is part of your section: the „before” side from a worktree of the base `aaa97ac4` in your own directory, with its own `npm ci` run inside that worktree after you checked that its `package.json` stands there; never `npm ci` in the task's worktree or in a directory that holds no `package.json`. Push the screenshots as D-418 and D-419 give, and report their links and the practice and ranks of each side: the request shows them to the human. Check that no screenshot shows an e-mail address or another personal datum.
- *To do* 7 is a threshold, not a pattern. Report what you departed from and why, in Polish, for the request's description.
- Give your editing tools paths that contain `.runs/worktrees/specjalizacja-w-drzewach`; before you return run `git -C the repository's main checkout status --short`, which must print nothing of yours.
- Your report has a section headed "Own-work check".

## Your section of the plan (word for word)

### Slice 14 — the new look of an open tree: tiles in tiers

- **Goal:** An open tree on Postać stands as tiles of its branches in tiers, one tier after another, each
  under the heading „od poziomu {n}”; a tier the character has not reached is greyed with that heading as
  its reason; within a tier the tiles stand side by side as the area holds, and one under another in the
  phone layout at 360 px. A tile draws the parts that `branchCard` of Slice 13 gives (name, dots of the
  ranks, description, „teraz → po kupnie”, price, tier) with „Kup” and „Cofnij” as Slice 11 left them;
  `branchText`, with no use left, goes. To do 7 is a threshold, not a pattern: you may depart in look,
  words, proportions, spacing and arrangement, not to a way Q7 did not choose (a list with headings, a
  drawn tree, „−”/„+”), and report what and why. A new role or meaning of a role would need a decision
  before the code: use roles the styleguide has. A new shared control or state of one goes on the
  kitchen-sink page. The rules of the screen Postać in the styleguide say the new look. Written first: the
  cases in `tests/view/character-screen.test.mjs`. Walk, in both layouts, To do 7 and 10, and make the
  comparison of screenshots of To do 11: „before” from a worktree of the base aaa97ac4 and „after” from
  this tree, the same practice of every skill and the same bought ranks, composed as the play skill's
  „Compose a game state” gives, an open deep tree, a tier not reached (the „after” side only), a branch
  bought partly, fully and not at all, desktop and 360 px; push them as D-418 and D-419 give and report
  their links and the practice and ranks of each side.
- **Change:** `src/browser/view/character-trees.tsx` · `src/browser/view/character-skills.ts` ·
  `src/browser/character-screen.css` · `guidelines/styleguide-browser-view.md` ·
  `tests/view/character-screen.test.mjs`
- **Read:** `.runs/task-cycles/specjalizacja-w-drzewach/task.md:100-100` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:103-104` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:155-162` Questions to settle, Q7 ·
  Foundation entries, row 11 · `foundations/decisions.md:7841-7883` D-199 ·
  `foundations/decisions.md:1692-1721` D-418; D-419 ·
  `foundations/invariants.md:478-507` browser-view-token-values; browser-view-focus-outline; design-token-contrast ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:12-174` Roles to Visible focus ·
  `guidelines/styleguide-browser-view.md:465-617` Stylesheets; values; the kitchen-sink page ·
  `guidelines/styleguide-browser-view.md:618-793` Layouts; scrolling; touch; both layouts ·
  `guidelines/styleguide-browser-view.md:909-920` Focus does not fall to the page ·
  `guidelines/styleguide-browser-view.md:1284-1465` The screen Postać ·
  `tests/view/character-screen.test.mjs:1-60` · `tests/view/character-screen.test.mjs:300-520` ·
  `tests/view/character-screen.test.mjs:720-862` · `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — it designs a look the human judges on screenshots, within the styleguide's roles and two layouts
- **Risk:** none
- **Checks:** the failing cases of `tests/view/character-screen.test.mjs` first ·
  `npm test -- tests/view/character-screen.test.mjs` · `npm test -- tests/view/account-screen.test.mjs` ·
  `npm test -- tests/view/character-skills.test.mjs` · `npm test -- tests/view/spell-trees.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/invariants/test_design_token_contrast.py` · `npm test -- tests/invariants/test_content_identifiers.py` ·
  `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 12 · Slice 13 · Foundation entries, row 11

Rows of the task's *Settlements to record* that the section above names:
- row 3 — Rozwinięte drzewo na ekranie Postać to kafelki gałęzi w rzędach z nagłówkiem „od poziomu {n}”, rząd, do którego postać nie doszła, wyszarzony z tym nagłówkiem jako powodem, a kafelek ma nazwę, kropki stopni, opis, „teraz → po kupnie”, cenę, „Kup” i „Cofnij”. — entry: D-199
- row 5 — „Cofnij” to zwykły przycisk obok „Kup”, zawsze obecny, nieczynny przy gałęzi bez kupionego stopnia i wtedy, gdy kupno jest zamknięte. — entry: D-199

## Foundation entries as they stand now

The ranges of the plan's *Read* were taken before the foundation step; these current ranges hold. Read each entry whole.

- D-199: `foundations/decisions.md:7851-7902`
- D-418: `foundations/decisions.md:1692-1706`
- D-419: `foundations/decisions.md:1707-1721`

The rows of the plan's *Foundation entries* your section names:

- Foundation entries, row 11: D-199 (changed)

The other entries of your *Read* (invariants, part map, glossary entries not listed here) stand where the plan says.

## Passages of the task and the spec your *Read* names (word for word)

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:100-100`

7. Rozwinięte drzewo na ekranie Postać stoi w nowym wyglądzie (Q7, punkt 7.1): kafelki gałęzi w rzędach, rząd za rzędem, każdy rząd z nagłówkiem „od poziomu {n}”, a rząd, do którego postać jeszcze nie doszła, wyszarzony z tym nagłówkiem jako powodem; w rzędzie kafelki stoją obok siebie, tyle, ile zmieści obszar, a w układzie telefonu przy 360 px jeden pod drugim; kafelek ma nazwę gałęzi, kropki stopni (●●○ — kupione i niekupione), opis z danych, „teraz → po kupnie” przy gałęzi-liczbie, cenę, „Kup” i „Cofnij”. Wygląd czyta rzędy, progi, gałęzie i ceny z danych gry, jak dziś. Odpowiedź jest progiem, nie wzorem do odtworzenia (Q7, punkt 7.2): cykl może od niej odejść w wyglądzie, słowach, proporcjach, odstępach i ułożeniu, pokazuje to na zrzutach i mówi w opisie prośby o scalenie, od czego odszedł i dlaczego, ale nie sięga po drogi niewybrane w Q7.

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:103-104`

10. Reguły „The screen Postać” i „The screen Wiedza” w `guidelines/styleguide-browser-view.md` mówią, co pokazują nowy wygląd drzew, rzędy, „Cofnij” i „od poziomu {n}”, a strona wszystkich stanów dostaje każdą nową wspólną kontrolkę i każdy nowy stan wspólnej kontrolki, jeśli zmiana je wnosi (reguła „The kitchen-sink page”); nowa rola albo nowe znaczenie roli to decyzja przyjęta przed kodem, który jej używa (reguła „Each role in its meaning”). W regule „The screen Wiedza” wpis *Bad* („Przy drzewie albo gałęzi poziom, wprawa, punkty do wydania, […]”) i zdanie „Ekran nie pokazuje poziomu, wprawy, punktów do wydania, kupionych stopni ani „Kup” […]” mówią o poziomie postaci, a zdanie o pierwszej linii gałęzi („Gałąź rozwiniętego drzewa stoi pod wierszem, wcięta: […]”) dostaje „· od poziomu {n}”. W układzie telefonu „Kup”, „Cofnij” i każda inna kontrolka drzewa trzymają cel dotyku `--touch-target-min`, a nic nie przewija się w bok.
11. Opis prośby o scalenie pokazuje zestawienie zrzutów ekranu Postać przed zmianą i po niej, w tym samym oknie i w możliwie podobnym stanie — obie strony z tą samą wprawą każdej umiejętności i tymi samymi kupionymi stopniami, stan złożony tak, jak daje `.claude/skills/loop2-play/SKILL.md`, sekcja „Compose a game state”; rząd, do którego postać nie doszła, ma tylko strona „po”, bo przed zmianą rzędów nie ma; opis prośby podaje wprawę i stopnie każdej strony — w układzie komputera i przy 360 px, z rozwiniętym głębokim drzewem, z rzędem, do którego postać jeszcze nie doszła, i z gałęzią kupioną częściowo, w pełni i bez kupionego stopnia; zrzuty leżą w repozytorium zrzutów tak, jak dają D-418 i D-419, a Mariusz ocenia na nich, czy drzewa są czytelniejsze niż dzisiejsza lista gałęzi.

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:155-162`

- Q7. Jak wyglądają drzewa na ekranie Postać po zmianie?
  - Answer: 7.1 a — kafelki gałęzi w rzędach, jak w punkcie 7 *To do*; 7.2 a — próg, jak w zadaniach wyglądu Projektu 2: odpowiedź jest punktem wyjścia, agent może od niej odejść w wyglądzie, słowach, proporcjach, odstępach i ułożeniu, pokazuje to na zrzutach i mówi, od czego odszedł i dlaczego, a po warianty niewybrane nie sięga; 7.3 a — ekran Wiedza zostaje w dzisiejszym wyglądzie, pokazuje nowe gałęzie, a przy gałęzi wyższego rzędu dochodzi „od poziomu {n}”.
  - Not chosen:
    - 7.1 b) dzisiejsza lista z nagłówkami rzędów, kropkami stopni i „Cofnij” obok „Kup” — najmniej pracy, ale przy dłuższych drzewach lista dalej jest listą, więc „czytelniejszy niż dzisiejsza lista” może nie wyjść na zrzutach.
    - 7.1 c) rysowane drzewo z węzłami i liniami — koszt największy, trudny przy 360 px, a linie niczego nie mówią, bo rząd otwiera poziom, nie inna gałąź; cofnięcie później średnie.
    - 7.2 b) ściśle według odpowiedzi — lepszy pomysł, który wyjdzie dopiero przy robocie, wymaga uwagi Mariusza przy przeglądzie.
    - 7.3 b) Wiedza dostaje ten sam wygląd co Postać, bez „Kup” i cofania — drugi ekran w zadaniu, którego cel nazywa tylko Postać; cofnięcie później średnie.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-10, odpowiedź na pakiet rundy 1, pozycja „T2 Q7”, rekomendacje 7.1 a, 7.2 a i 7.3 a.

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

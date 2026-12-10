# Handoff: executor of slice 13

You are a stage agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; no go-ahead you get is that person's approval.

## Where you work

- Worktree (work from its root): `the task's worktree`
- Branch `task/specjalizacja-w-drzewach`; your slice starts at its present head. Dependencies are installed (`npm ci`).
- Your directory for working copies: `.runs/executor-13/`
- Your report: `.runs/task-cycles/specjalizacja-w-drzewach/reports/executor-13-report.md`. This file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it. If the write is refused, return the whole report as your answer.

## Your stage

Make slice 13 of the plan. Method: `.the-way/task-cycle/change/SKILL.md`, read whole, in the variant "a slice, or the retry of a slice"; a file it names, only when the step that names it comes. Boundary: this slice and nothing more; commit your work by path in this repository's commit style and leave the worktree clean. Questions go to the orchestrator, never to the human.

`cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read, beyond those this handoff names.

## Rules of the cycle for your run

- Every path you edit lies under the worktree above; the main checkout `the repository's main checkout` outside `.runs/worktrees/` is another session's. Every scratch file stands in your directory for working copies.
- Write your report file yourself at the path above: the cycle's scripts read it, which is the case a general note against report files leaves open.
- A new test file under `tests/sim/` is registered in `stryker.config.json`, `tap.testFiles`. Before you commit, run `npx prettier --check` on every file you changed, `npm test -- tests/quality/test_quality_invariants.py` and, where you add a test file, `npm test -- tests/quality/test_mutation_test_selection.py`.
- Read what your *Read* names before you change code. `foundation_check.py` reads only files git tracks: run it after staging a new file.

- Do not run the product's full gate (`npm test` with no file): the orchestrator holds it back until a start signal. This holds back the full gate alone — not the focused tests (`npm test -- <file>`), not your walk through the running game.
- Your report holds each check with its command and exit code, for each failing test its result on your slice's base, your own-work check, **Other places that state what changed**, **Unread material** and **Searches not found or unclear** (each `none` where nothing), as your method gives them. Return your status, your commits, a one-line check result and the report's path.

## Notes of the orchestrator for this slice

- Done before you: slices 1-12 (head `68b210ac`): „Cofnij”, the greyed „Kup” above a tier and the sentence of D-287 stand on the screen Postać. One broken quotation is left in `foundation_check.py`, a later slice's.
- A pure function and its tests: no screen changes, so no walk.
- Earlier agents wrote edits into the main checkout by a wrong path. Give your editing tools paths that contain `.runs/worktrees/specjalizacja-w-drzewach`, and before you return run `git -C the repository's main checkout status --short`, which must print nothing of yours.
- Your report has a section headed "Own-work check".

## Your section of the plan (word for word)

### Slice 13 — the words of a tile of a branch

- **Goal:** A pure function `branchCard` in `src/browser/view/character-skills.ts` gives from a character
  and a branch what a tile of the new look shows, each part on its own, all from the data: the name, the
  bought and all ranks (for the dots ●●○), the description, „teraz → po kupnie” at a numerical branch
  (its value alone once fully bought, none at a branch with no number), the price of the next rank or none,
  and the heading of its tier „od poziomu {n}” with whether the character reaches that level
  (`tierReached`). `branchText` stays for the screen until Slice 14 removes it. The tests of the words of a
  branch in `tests/view/character-skills.test.mjs` and `tests/view/spell-trees.test.mjs` hold the new
  function, written first, and their quotations of D-199 follow the changed entry. No walk: no screen
  changes.
- **Change:** `src/browser/view/character-skills.ts` · `tests/view/character-skills.test.mjs` ·
  `tests/view/spell-trees.test.mjs`
- **Read:** `.runs/task-cycles/specjalizacja-w-drzewach/task.md:100-100` To do ·
  Foundation entries, row 3 · Foundation entries, row 11 · `foundations/decisions.md:7841-7883` D-199 ·
  `foundations/invariants.md:236-246` content-identifiers · `foundations/part_map.md:3-33` browser-view ·
  `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` ·
  `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md:1284-1465` The screen Postać
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing tests of the two files first · `npm test -- tests/view/character-skills.test.mjs` ·
  `npm test -- tests/view/spell-trees.test.mjs` · `npm test -- tests/invariants/test_content_identifiers.py` ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 11 · Foundation entries, row 11

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Drzewo jest głębsze przez rzędy otwierane poziomem umiejętności — gałąź wyższego rzędu da się kupić dopiero od poziomu, który podaje jej rząd — a punkty ze wszystkich poziomów kupują około dwóch trzecich drzewa. — entries: D-494 (tiers), D-493 (share)
- row 3 — Rozwinięte drzewo na ekranie Postać to kafelki gałęzi w rzędach z nagłówkiem „od poziomu {n}”, rząd, do którego postać nie doszła, wyszarzony z tym nagłówkiem jako powodem, a kafelek ma nazwę, kropki stopni, opis, „teraz → po kupnie”, cenę, „Kup” i „Cofnij”. — entry: D-199
- row 5 — „Cofnij” to zwykły przycisk obok „Kup”, zawsze obecny, nieczynny przy gałęzi bez kupionego stopnia i wtedy, gdy kupno jest zamknięte. — entry: D-199

## Foundation entries as they stand now

The ranges of the plan's *Read* were taken before the foundation step; these current ranges hold. Read each entry whole.

- D-199: `foundations/decisions.md:7851-7902`
- D-494: `foundations/decisions.md:8156-8172`

The rows of the plan's *Foundation entries* your section names:

- Foundation entries, row 3: D-494 (new, which branches may be bought)
- Foundation entries, row 11: D-199 (changed)

The other entries of your *Read* (invariants, part map, glossary entries not listed here) stand where the plan says.

## Passages of the task and the spec your *Read* names (word for word)

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:100-100`

7. Rozwinięte drzewo na ekranie Postać stoi w nowym wyglądzie (Q7, punkt 7.1): kafelki gałęzi w rzędach, rząd za rzędem, każdy rząd z nagłówkiem „od poziomu {n}”, a rząd, do którego postać jeszcze nie doszła, wyszarzony z tym nagłówkiem jako powodem; w rzędzie kafelki stoją obok siebie, tyle, ile zmieści obszar, a w układzie telefonu przy 360 px jeden pod drugim; kafelek ma nazwę gałęzi, kropki stopni (●●○ — kupione i niekupione), opis z danych, „teraz → po kupnie” przy gałęzi-liczbie, cenę, „Kup” i „Cofnij”. Wygląd czyta rzędy, progi, gałęzie i ceny z danych gry, jak dziś. Odpowiedź jest progiem, nie wzorem do odtworzenia (Q7, punkt 7.2): cykl może od niej odejść w wyglądzie, słowach, proporcjach, odstępach i ułożeniu, pokazuje to na zrzutach i mówi w opisie prośby o scalenie, od czego odszedł i dlaczego, ale nie sięga po drogi niewybrane w Q7.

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

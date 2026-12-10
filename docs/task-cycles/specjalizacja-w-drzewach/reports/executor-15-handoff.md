# Handoff: executor of slice 15

You are a stage agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; no go-ahead you get is that person's approval.

## Where you work

- Worktree (work from its root): `the task's worktree`
- Branch `task/specjalizacja-w-drzewach`; your slice starts at its present head. Dependencies are installed (`npm ci`).
- Your directory for working copies: `.runs/executor-15/`
- Your report: `.runs/task-cycles/specjalizacja-w-drzewach/reports/executor-15-report.md`. This file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it. If the write is refused, return the whole report as your answer.

## Your stage

Make slice 15 of the plan. Method: `.the-way/task-cycle/change/SKILL.md`, read whole, in the variant "a slice, or the retry of a slice"; a file it names, only when the step that names it comes. Boundary: this slice and nothing more; commit your work by path in this repository's commit style and leave the worktree clean. Questions go to the orchestrator, never to the human.

`cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read, beyond those this handoff names.

## Rules of the cycle for your run

- Every path you edit lies under the worktree above; the main checkout `the repository's main checkout` outside `.runs/worktrees/` is another session's. Every scratch file stands in your directory for working copies.
- Write your report file yourself at the path above: the cycle's scripts read it, which is the case a general note against report files leaves open.
- A new test file under `tests/sim/` is registered in `stryker.config.json`, `tap.testFiles`. Before you commit, run `npx prettier --check` on every file you changed, `npm test -- tests/quality/test_quality_invariants.py` and, where you add a test file, `npm test -- tests/quality/test_mutation_test_selection.py`.
- Read what your *Read* names before you change code. `foundation_check.py` reads only files git tracks: run it after staging a new file.

- Do not run the product's full gate (`npm test` with no file): the orchestrator holds it back until a start signal. This holds back the full gate alone — not the focused tests (`npm test -- <file>`), not your walk through the running game.
- Your report holds each check with its command and exit code, for each failing test its result on your slice's base, your own-work check, **Other places that state what changed**, **Unread material** and **Searches not found or unclear** (each `none` where nothing), as your method gives them. Return your status, your commits, a one-line check result and the report's path.

## Notes of the orchestrator for this slice

- Done before you: slices 1-14 (head `99fc80b7`): the screen Postać shows tiles in tiers. One broken quotation is left in `foundation_check.py`, and it is yours (`tests/view/knowledge-screen.test.mjs`, D-416): after your slice the check reports none.
- Your Change alters what a user sees: walk it in the running game in both layouts, and run the product for the walk as `.the-way/task-cycle/change/walkthrough.md` gives. A new character knows no tree, so compose a game state (`.claude/skills/loop2-play/SKILL.md`, „Compose a game state”).
- Give your editing tools paths that contain `.runs/worktrees/specjalizacja-w-drzewach`; before you return run `git -C the repository's main checkout status --short`, which must print nothing of yours.
- Your report has a section headed "Own-work check".

## Your section of the plan (word for word)

### Slice 15 — the screen Wiedza shows „od poziomu {n}”

- **Goal:** The screen Wiedza keeps today's look and shows the new branches with their lines of steps as
  today; at each branch of a tier above the first it adds „od poziomu {n}”, by default in the branch's
  first line after „· {n} stopni” as „· od poziomu {n}”. It is the level of the tier from the data, never
  the character's level; the screen still shows no level of a character, no practice, no points, no bought
  ranks and no purchase. The default may be departed from as in To do 7. The rules of the screen Wiedza in
  the styleguide say so (the *Bad* entry and the sentence on what the screen does not show speak of the
  character's level; the sentence on the first line of a branch gains the addition). The quotations of
  D-416 in `tests/view/knowledge-screen.test.mjs` follow
  the changed entry. After this slice the foundation check reports no
  broken quotation. Written first: the cases of the two knowledge tests. Walk in the running game, in both
  layouts.
- **Change:** `src/browser/view/knowledge-lines.ts` · `src/browser/view/knowledge-screen.tsx` ·
  `src/browser/knowledge-screen.css` · `guidelines/styleguide-browser-view.md` ·
  `tests/view/knowledge-lines.test.mjs` · `tests/view/knowledge-screen.test.mjs`
- **Read:** `.runs/task-cycles/specjalizacja-w-drzewach/task.md:101-101` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:103-103` To do ·
  Foundation entries, row 12 · `foundations/decisions.md:4855-4910` D-416 ·
  `foundations/invariants.md:236-246` content-identifiers ·
  `foundations/part_map.md:3-33` browser-view · `guidelines/coding.md` · `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:12-91` Roles; Each role in its meaning; Every background with its text ·
  `guidelines/styleguide-browser-view.md:689-793` Scrolling; touch; both layouts ·
  `guidelines/styleguide-browser-view.md:1208-1283` The screen Wiedza ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing cases of the knowledge tests first · `npm test -- tests/view/knowledge-lines.test.mjs` ·
  `npm test -- tests/view/knowledge-screen.test.mjs` · `npm test -- tests/invariants/test_content_identifiers.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 14 · Foundation entries, row 12

Rows of the task's *Settlements to record* that the section above names:
- row 4 — Ekran Wiedza zostaje w dzisiejszym wyglądzie, a przy gałęzi rzędu wyższego niż pierwszy dochodzi „od poziomu {n}”. — entry: D-416

## Foundation entries as they stand now

The ranges of the plan's *Read* were taken before the foundation step; these current ranges hold. Read each entry whole.

- D-416: `foundations/decisions.md:4855-4918`

The rows of the plan's *Foundation entries* your section names:

- Foundation entries, row 12: D-416 (changed)

The other entries of your *Read* (invariants, part map, glossary entries not listed here) stand where the plan says.

## Passages of the task and the spec your *Read* names (word for word)

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:101-101`

8. Ekran Wiedza zostaje w dzisiejszym wyglądzie (D-416): pokazuje nowe gałęzie, każdą z linią stopni jak dziś, a przy gałęzi rzędu wyższego niż pierwszy dochodzi „od poziomu {n}” (Q7, punkt 7.3), domyślnie w pierwszej linii gałęzi po „· {n} stopni”, jako „· od poziomu {n}”, przy każdej gałęzi takiego rzędu, w progu z Q7, punkt 7.2. „od poziomu {n}” to poziom rzędu z danych gry, nie poziom postaci: poziomu postaci, jej wprawy, punktów do wydania, kupionych stopni ani kupna ekran dalej nie pokazuje.

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:103-103`

10. Reguły „The screen Postać” i „The screen Wiedza” w `guidelines/styleguide-browser-view.md` mówią, co pokazują nowy wygląd drzew, rzędy, „Cofnij” i „od poziomu {n}”, a strona wszystkich stanów dostaje każdą nową wspólną kontrolkę i każdy nowy stan wspólnej kontrolki, jeśli zmiana je wnosi (reguła „The kitchen-sink page”); nowa rola albo nowe znaczenie roli to decyzja przyjęta przed kodem, który jej używa (reguła „Each role in its meaning”). W regule „The screen Wiedza” wpis *Bad* („Przy drzewie albo gałęzi poziom, wprawa, punkty do wydania, […]”) i zdanie „Ekran nie pokazuje poziomu, wprawy, punktów do wydania, kupionych stopni ani „Kup” […]” mówią o poziomie postaci, a zdanie o pierwszej linii gałęzi („Gałąź rozwiniętego drzewa stoi pod wierszem, wcięta: […]”) dostaje „· od poziomu {n}”. W układzie telefonu „Kup”, „Cofnij” i każda inna kontrolka drzewa trzymają cel dotyku `--touch-target-min`, a nic nie przewija się w bok.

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

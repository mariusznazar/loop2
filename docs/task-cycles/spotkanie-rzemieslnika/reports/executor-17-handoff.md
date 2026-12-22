# Handoff: executor of slice 17 (make-change, "a slice, or the retry of a slice")

You work for the orchestrator of a the-way task cycle, under the user's delegation of intermediate choices to the cycle. Ask the orchestrator, never the human.

- Worktree (work from its root): the task worktree - branch task/spotkanie-rzemieslnika, task base 6dfcbd7e, pin .the-way 52807c1d
- Your slice's base: a651162040de110a6f43cd5a0b504f813bdd6225
- Method: `.the-way/task-cycle/change/SKILL.md`; read it whole, and a file it names only when that step comes.
- Report: `.runs/task-cycles/spotkanie-rzemieslnika/reports/executor-17-report.md` - this absolute path; every file you write or edit, source files included, lies under the worktree: begin each path of Read, Edit and Write with the worktree's path, never under the main checkout `` outside `.runs/worktrees/`, nor `.runs/`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Do not read `cycle.md`, `plan.md`, `task.md` or other files of the record directory: what you need of them stands below.
- Your directory for working copies: `.runs/executor-17/`
- Commit by explicit paths, messages in English in the form of the repository's commits. Do not push.
- Limits of the human: never run the full gate (`npm test` with no file argument) nor a full `progression` measurement; run a long command in the background. Focused checks only.
- Before each commit run, besides your slice's checks, `npx prettier --check` and `npx eslint` on the files you changed, and `python -B .the-way/elements/common/foundation_check.py` (a line `decision:` of a test must quote from the start of a sentence).
- The foundation entries of the change are already written (they stand ahead of the code). Read each one your slice names, whole, at the range below; ranges of code and tests in the plan's section are those of the task base, find them again by their names.

## Your section of the plan, word for word

### Slice 17 — the texts of a death begin with the archetype's word

- **Goal:** „Teraz” on the screen of a map run, the entry of the chronicle and the title of the end window read „{archetyp} zamarzł”, „{archetyp} umarł z głodu” and „{archetyp} zginął w walce”, with the word of the run's character and a capital first letter, from the small file of slice 16; the mage's texts stay (Foundation entries, row 24). The judging rows still take their words from the old text in `now-lines.ts`, kept for them alone until slice 18, which changes them and removes it. A new game has no craftsman yet and no control makes one, so the running product does not show this before slice 24, which lets the player create the craftsman; slice 25, the walk of a craftsman, takes the walk over, with these requirements of the task: *To do* 15, „Teraz”, the chronicle and the end window. Limits: the expected texts of the mage's tests do not change.
- **Change:** `src/browser/view/now-lines.ts` · `src/browser/view/now-rows.tsx` · `src/browser/view/chronicle-entries.ts` · `src/browser/view/end-window-lines.ts` · `tests/view/archetype-death.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:55-55` To do, point 15 · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:319-319` Settlements to record, item 16 · `foundations/decisions.md:12220-12270` D-334, changed by Foundation entries, row 24 · `foundations/decisions.md:12606-12644` D-368, changed by Foundation entries, row 24 · `foundations/decisions.md:13136-13169` D-344, changed by Foundation entries, row 24 · `foundations/decisions.md:7718-7753` D-147, changed by Foundation entries, row 24
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/archetype-death.test.mjs`, written first, failing · `npm test -- tests/view/now-lines.test.mjs` · `npm test -- tests/view/now-frame.test.mjs` · `npm test -- tests/view/chronicle.test.mjs` · `npm test -- tests/view/end-window-lines.test.mjs` · `npm test -- tests/view/end-window.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py` · `npm run build`
- **Depends on:** Slice 16 · Foundation entries, row 24

Rows of the task's *Settlements to record* that the section above names:
- row 16 — Teksty śmierci i walki zaczynają się od słowa archetypu postaci — „Rzemieślnik zamarzł”, „Rzemieślnik odskakuje”, „Ziarno 2: rzemieślnik zamarzł w 37. minucie” — a teksty maga się nie zmieniają.


## Foundation entries, current ranges

- D-334: foundations/decisions.md:12328-12377
- D-368: foundations/decisions.md:12711-12749
- D-344: foundations/decisions.md:13236-13269
- D-147: foundations/decisions.md:7775-7810
- Foundation entries, row 24: D-334, foundations/decisions.md:12328-12377
- Foundation entries, row 24: D-368, foundations/decisions.md:12711-12749
- Foundation entries, row 24: D-344, foundations/decisions.md:13236-13269
- Foundation entries, row 24: D-147, foundations/decisions.md:7775-7810

## Passages of the task and the spec your Read names, word for word

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:55-55 To do, point 15

15. Teksty śmierci i walki zaczynają się od słowa archetypu postaci (Q11 a; słowo z punktu 14), a teksty maga się nie zmieniają: u rzemieślnika „Teraz” na ekranie przejścia, tytuł okna końca przejścia i wpis kroniki mówią „Rzemieślnik zamarzł”, „Rzemieślnik umarł z głodu” albo „Rzemieślnik zginął w walce”; wiersze oceny programu na 12 ziarnach w karcie „Wyślij na wyprawę” na stronie mapy (D-329) — „Ziarno 2: rzemieślnik zamarzł w 37. minucie” dla ocenianej postaci rzemieślnika; zapis walki zaczyna każdy wiersz postaci od „Rzemieślnik” („Rzemieślnik odskakuje”) i kończy się „Rzemieślnik zginął w walce.”. Zmieniają się zdania D-334, D-368, D-344 (z jego *Verification*) i zdanie D-147 o „Teraz” — „{archetyp}” zamiast „Mag” — oraz teksty śmierci w `src/browser/view/now-lines.ts` i wiersze zapisu walki w `src/browser/view/combat-line.ts`; wiersze oceny biorą tekst śmierci z małą pierwszą literą (`deathWords` w `src/browser/view/judging-lines.ts`). Oczekiwane teksty w testach maga zostają, jakie są. Czasowniki stoją w rodzaju męskim — pasują do maga i rzemieślnika, a archetyp o żeńskiej nazwie wymagałby drugiej formy (słaby punkt przyjęty z Q11 a).

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:319-319 Settlements to record, item 16

| 16 | Teksty śmierci i walki zaczynają się od słowa archetypu postaci — „Rzemieślnik zamarzł”, „Rzemieślnik odskakuje”, „Ziarno 2: rzemieślnik zamarzł w 37. minucie” — a teksty maga się nie zmieniają. | sentence of D-334 · sentence of D-368 · sentence of D-344 · sentence of D-147 · data or code: `src/browser/view/combat-line.ts` | Q11 a (Not chosen: b, c) — wybór człowieka | „Mag zamarzł” u rzemieślnika albo „Postać zamarzła” u każdego archetypu |


## Note of the orchestrator

- Where your section names D-425 as the source of the archetype word in a sentence: D-425 is the rule of the size of functions and files, not that source. Cite it in no comment or `decision:` line; the task points are the source.
- Read the exit code of `foundation_check.py` directly, after your last edit.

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

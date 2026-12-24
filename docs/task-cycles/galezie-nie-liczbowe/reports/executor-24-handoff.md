# Handoff: executor of Slice 24

Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
A skill a method names by name alone is read as a file.
Stage and boundary: make this slice alone, commit it by path, return before any review. Do not push.
Base of the slice: dd54e34a. Report path: `.runs/task-cycles/galezie-nie-liczbowe/reports/executor-24-report.md`
Your directory for working copies: `.runs/executor-24/`.

Commit messages: English, as the recent commits of the repository (type, emoji code, short text).
Read every file your *Read* names before you write. Write every file with its present line endings. Do not install packages unless a build fails for want of them.

## Your section of the plan (copied word for word from `.runs/task-cycles/galezie-nie-liczbowe/plan.md`)

### Slice 24 — tests hold the loot of the last fight and the count of things made on the map

- **Goal:** Two tests of behaviour the task promises. In `tests/sim/held-items.test.mjs`, on a map made up in the test that asks for pieces in the backpack: the loot of the fight that ends in a minute counts in the same minute; the game does so already, so the test is shown to fail with the two steps turned round, a change that is not kept. In `tests/sim/made-here.test.mjs`: a throw of a weapon made on the map lowers the count, „Rozbierz — ognisko” and „Przywołaj” do not change it, and a throw from the backpack takes the piece that came first, also a made one. No product code changes. Added after Slice 23: `tests/sim/discovery.test.mjs` fails `prettier --check` since Slice 20; format it with prettier, nothing else.
- **Change:** `tests/sim/held-items.test.mjs` · `tests/sim/made-here.test.mjs` · `tests/sim/discovery.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:284-592` AI in tests to Where in code · `.runs/task-cycles/galezie-nie-liczbowe/task.md:333-336` To do, point 17 · `.runs/task-cycles/galezie-nie-liczbowe/task.md:344-348` To do, point 19 · `src/browser/sim/made-here.ts` · `src/browser/sim/run.ts:500-760` minuteBeforePick to finishMinute · `foundations/decisions.md:6316-6331` D-71 · `foundations/decisions.md:6564-6611` D-136
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/sim/held-items.test.mjs tests/sim/made-here.test.mjs` (before each run at least 5 GB of free memory) · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 23 · Foundation entries, row 9

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 18 — Kolejność w minucie gry obejmuje ubranie, które zwalnia stygnięcie i zużywa się w kroku ciała, i łup, który wchodzi do plecaka przed sprawdzeniem rozwiązania mapy. — D-71

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 9 — 9. D-71: clothing in the step of the body, the minute of the meal, the loot before the completion; *Verification* with the three tests — D-71

## Where the foundation entries of your *Read* stand now (these ranges hold over the ones above)

- D-71: `foundations/decisions.md:6316-6336`
- D-136: `foundations/decisions.md:6568-6616`

The new entries of this task, written before Slice 1; read the ones your slice implements: D-770 `foundations/decisions.md:9000-9014`; D-771 `foundations/decisions.md:8215-8231`; D-772 `foundations/decisions.md:9015-9029`; D-773 `foundations/decisions.md:9030-9048`; D-774 `foundations/decisions.md:8232-8248`; D-775 `foundations/decisions.md:9049-9067`.
Other files of your *Read* (guidelines, code, skills) you read at the paths and ranges above. A range of a code or test file an earlier slice changed: find the passage again by its name.

## Passages of the task your *Read* names (copied word for word)

#### task.md:333-336 — To do, point 17

17. Kolejność w minucie gry i jeden test, z przeglądu fundamentu:
   - D-71 dostaje kroki, które gra już robi, a wpis pomija: ubranie zwalnia stygnięcie ciała i w tym samym kroku zużywa się o minutę, a łup pokonanego stworzenia wchodzi do plecaka przed sprawdzeniem, czy mapa jest rozwiązana. Obok staje nowy krok tego zadania, minuta ciepłego posiłku (punkt 3). Kolejności dzisiejszych kroków w kodzie to nie zmienia.
   - Test trzyma, że na mapie, która prosi o sztuki przedmiotu w plecaku, łup z ostatniej walki liczy się w tej samej minucie. Dziś takiego testu nie ma, a żadna mapa w danych nie prosi o łup, więc cykl dopisuje go na mapie zmyślonej w teście, jak w `tests/sim/held-items.test.mjs`.
   - Test, że reguła „Obchód” na nieodkrytą rzecz stoi poza repertuarem, już jest (`tests/sim/repertoire.test.mjs`), więc cykl go nie pisze.

#### task.md:344-348 — To do, point 19

19. Rzeczy zrobione na mapie i rzeczy, których nie wolno wnieść (zadanie 14: D-136, D-327, `src/browser/sim/made-here.ts`). Nowe czynności tych reguł nie obchodzą i niczego w nich nie zmieniają:
   - „Rzuć”: rzucona broń zrobiona na tej mapie przestaje się liczyć, jak zużyta, złamana i wyrzucona (D-136 mówi to już dziś). Gra liczy znaki na egzemplarzach w plecaku i w wyposażeniu, więc dzieje się to samo. Rzut bierze egzemplarz, który trafił do plecaka pierwszy, także zrobiony na mapie; tylko „Wyrzuć” zaczyna od niezrobionych.
   - „Rozbierz” i „Przywołaj”: patyki i jedzenie nie są zrobione przez „Wytwórz”, więc nie liczą się jako zrobione na mapie. Liczą się jak zebrane tam, gdzie mapa prosi o sztuki w plecaku.
   - Lista rzeczy, których nie wolno wnieść, dotyczy tylko wejścia na mapę; żadna z trzech czynności niczego nie wnosi.
   - Test: rzut bronią zrobioną na mapie zmniejsza licznik zrobionych, a „Rozbierz” i „Przywołaj” go nie zmieniają.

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


## Rules of this cycle that bind every agent

- Delegation: the person who requested this cycle delegated intermediate choices to the orchestrator. Questions go back to the orchestrator in your return, never to the human.
- Worktree: `the worktree of the task`, branch `task/galezie-nie-liczbowe`. Work from its root. Every other worktree and checkout of this repository is read-only for you; other cycles work in them now. Never run `git stash`.
- The files of `.runs/task-cycles/galezie-nie-liczbowe/` other than those this handoff names are not yours to read.
- Memory of the computer is nearly full. Before every test run and every build check the free physical memory and go on only with at least 5 GB free (PowerShell: `(Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1MB`); if it is less, wait and check again. Tests run with at most 2 processes at once (`node --test --test-concurrency=2 <files>`). Do NOT run `npm test` or any other run of the whole gate: CI on the request is the gate. Run focused tests of what you change.
- Browser: at most one at a time, only with at least 6 GB free, headless (no window). Close it when done.
- Do not run a `progression` measurement of the balance instrument; the human gives its start signal later.
- New decisions of this task are numbered D-770 to D-789, and no other number. D-790 and above belong to other tasks.
- After this task `src/browser/sim/data/skills.ts` must keep at least 40 free lines of code under the limit of 800.
- The version of the saved game is one higher than the one on `main` today (29); it is checked again just before the merge, since parallel cycles raise it too.
- The pinned the-way is `.the-way` in the worktree. Name of the other parallel cycles: enchanting (`task/zaklinanie`, merges after this one) and hints of program errors (`task/podpowiedzi-bledow-programu`). Their shared behaviour is written by the cycle merged second, not by this one.
- Your report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so writing it is required; write it at the report path given.
- `npm run build` and `npm run typecheck` run directly (outside the queue), only with at least 5 GB free. `tests/quality` checks, `npm ci`, stryker and larger batches of test files go through the queue shared by all cycles: `python .runs/heavy/heavy.py -- <command>`, in the background. A command that has waited long at its start runs an old version of the queue: stop it and start it again; do not interrupt one that already runs. A single test file and the browser never go through the queue.
- Every path you edit lies under this worktree: the main checkout `src` and `.../tests` are not yours.
- Make no junction and no link to `node_modules`. A working copy under `.runs/` has none of its own and `npm run build` fails there; compile it with the parent worktree's `tsc -p tsconfig.browser.json`.

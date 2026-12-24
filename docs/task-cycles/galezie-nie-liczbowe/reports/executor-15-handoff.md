# Handoff: executor of Slice 15

Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
A skill a method names by name alone is read as a file.
Stage and boundary: make this slice alone, commit it by path, return before any review. Do not push.
Base of the slice: 8ff539ed. Report path: `.runs/task-cycles/galezie-nie-liczbowe/reports/executor-15-report.md`
Your directory for working copies: `.runs/executor-15/`.

Your *Goal* holds a walk: run the product as `.the-way/task-cycle/change/walkthrough.md` gives, one headless browser, at least 6 GB free, closed at the end.

Commit messages: English, as the recent commits of the repository (type, emoji code, short text).
Read every file your *Read* names before you write. Write every file with its present line endings. Do not install packages unless a build fails for want of them.

## Your section of the plan (copied word for word from `.runs/task-cycles/galezie-nie-liczbowe/plan.md`)

### Slice 15 — the paragraph of a fight tells the kick and the throw, and the temperature tells the meal

- **Goal:** The paragraph writes „Mag kopie w łapę: niedźwiedź 70/70” and „Mag rzuca kamiennym nożem: niedźwiedź 46/70”; the thrown weapon stands in the instrumental that „Uderz” already reads from the item's data, no second list, and a weapon out of the backpack is named twice: „Mag bierze kamienny nóż z plecaka do ręki · Mag rzuca kamiennym nożem: niedźwiedź 46/70”. No „{Przedmiot} pękł” stands at a throw. The explanation of the temperature ends, while a meal lasts, with „Po ciepłym posiłku ciało jeszcze przez {n} min stygnie o 50 % wolniej.”, and its degrees a minute count the meal; on a map that does not cool the sentence is absent; the frame of the cell stays that of cooling. The failing tests to start from: the paragraph for each of the four weapons and for the kick; the explanation with 37 minutes left, with clothing at the cap, and on a map that does not cool. The walk, in both layouts: a fight with a kick and a throw, and the open explanation after a meal at a fire. Added after the review of Slice 8: the paragraph of a throw was brought forward into the fix of that slice; check it and make only what still misses (the kick, the temperature, the walk).
- **Change:** `src/browser/view/combat-line.ts` · `src/browser/view/body-row.ts` · `src/browser/view/body-row-cells.tsx` · `tests/view/combat-line.test.mjs` · `tests/view/body-row-explanation.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:284-592` AI in tests to Where in code · `guidelines/styleguide-browser-view.md:1-104` When to read to Every background with its text · `.claude/skills/loop2-play/SKILL.md` · `.the-way/task-cycle/change/ui_check.md` · `guidelines/styleguide-browser-view.md:951-1026` Two layouts and one threshold between them · `guidelines/styleguide-browser-view.md:1113-1145` A change is checked in both layouts · `guidelines/styleguide-browser-view.md:1846-1889` The screen of a map run · `.runs/task-cycles/galezie-nie-liczbowe/task.md:73-73` To do, point 3, where the player sees it · `.runs/task-cycles/galezie-nie-liczbowe/task.md:159-160` To do, point 4, the paragraph and the word of state · `.runs/task-cycles/galezie-nie-liczbowe/task.md:275-275` To do, point 14, the paragraph · `foundations/decisions.md:7979-8037` D-147
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/view/combat-line.test.mjs tests/view/combat-line-spells.test.mjs tests/view/body-row-explanation.test.mjs tests/view/body-row-clothing.test.mjs tests/view/body-row.test.mjs` (before each run at least 5 GB of free memory) · `npm run typecheck` · the walk named in *Goal* (headless, one browser, at least 6 GB of free memory, closed at the end) · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 14 · Foundation entries, rows 16 and 26

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 19 — Opis walki nazywa rzuconą broń w narzędniku, z tego samego miejsca w danych co zwykły cios. — D-147

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 16 — 16. D-147: the throw names its weapon — D-147
- Foundation entries, row 26 — 26. D-450: the sentence of the meal — D-450

## Where the foundation entries of your *Read* stand now (these ranges hold over the ones above)

- D-147: `foundations/decisions.md:8003-8064`

The new entries of this task, written before Slice 1; read the ones your slice implements: D-770 `foundations/decisions.md:9000-9014`; D-771 `foundations/decisions.md:8215-8231`; D-772 `foundations/decisions.md:9015-9029`; D-773 `foundations/decisions.md:9030-9048`; D-774 `foundations/decisions.md:8232-8248`; D-775 `foundations/decisions.md:9049-9067`.
Other files of your *Read* (guidelines, code, skills) you read at the paths and ranges above. A range of a code or test file an earlier slice changed: find the passage again by its name.

## Passages of the task your *Read* names (copied word for word)

#### task.md:73-73 — To do, point 3, where the player sees it

   - Gdzie gracz to widzi: „bez ognia {n} min” pod temperaturą liczy już wolniejsze stygnięcie (D-337), a objaśnienie temperatury dostaje na końcu zdanie „Po ciepłym posiłku ciało jeszcze przez {n} min stygnie o 50 % wolniej.”; liczba stopni na minutę w tym objaśnieniu też je uwzględnia (D-450). Na mapie, która ciała nie chłodzi, zdania nie ma, bo stoi tam „ciało tu nie stygnie”; minuty posiłku płyną i tam. Obwódka komórki zostaje niebieskawa, bo posiłek nie grzeje. Pod Otuliną w komórce stoi dalej „otulina {n} min”.

#### task.md:159-160 — To do, point 4, the paragraph and the word of state

   - Akapit walki: „Mag kopie w łapę: niedźwiedź 70/70”, a następne ciosy piszą swoje mniejsze liczby jak dziś (D-147).
   - Słowo stanu czynności w danych: „Kopie w łapę”; z niego powstaje akapit walki. „Teraz” mówi w walce dalej „Walczy z niedźwiedziem” (D-147). Opis czynności: „W walce kopie stworzenie w łapę, bez obrażeń, tak że do końca walki bije ono słabiej.”

#### task.md:275-275 — To do, point 14, the paragraph

   - Akapit walki: „Mag rzuca kamiennym nożem: niedźwiedź 46/70” (D-147, Q15), tak samo „tłukiem”, „nożem z kła” i „włócznią”. Narzędnik nazwy pochodzi z tego samego miejsca w danych przedmiotu, z którego bierze go zwykły cios „Mag uderza włócznią”; druga lista nie powstaje. Gdy broń wychodzi z plecaka, jej nazwa pada dwa razy: „Mag bierze kamienny nóż z plecaka do ręki · Mag rzuca kamiennym nożem: niedźwiedź 46/70”. Test sprawdza każdą z czterech broni. Słowo stanu czynności w danych: „Rzuca”, jak „Uderza” przy „Uderz”: akapit dokłada do niego narzędnik broni (`characterTurnWords` w `src/browser/view/combat-line.ts`), dziś tylko przy zwykłym ciosie; „Teraz” mówi w walce dalej „Walczy z niedźwiedziem” (D-147). Osobnego wpisu o stracie nie ma, a „{Przedmiot} pękł” się nie pisze, bo broń nie pękła (D-340).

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
- Make no junction and no link to `node_modules`. A working copy under `.runs/` has none of its own and `npm run build` fails there; compile it with the parent worktree's `tsc -p tsconfig.browser.json`.

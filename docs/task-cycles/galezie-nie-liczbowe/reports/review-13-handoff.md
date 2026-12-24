# Handoff: reviewer of Slice 13

Method: read `.the-way/task-cycle/review/SKILL.md` whole and follow it. Read-only: change no tracked file, commit nothing.
A skill a method names by name alone is read as a file.
Range to review: 7a0608a7..8d357980 (Slice 13 alone). The plan's *Risk* marks a trust boundary for it: check crafted input there.
The author's report: `.runs/task-cycles/galezie-nie-liczbowe/reports/executor-13-report.md`.
Report path: `.runs/task-cycles/galezie-nie-liczbowe/reports/review-13-report.md`. Your directory for working copies: `.runs/review-13/`.
The first line of your report is `PASS 8d357980` or `FAIL 8d357980`.

## The executor's selection (section of the plan, entries, passages)

## Your section of the plan (copied word for word from `.runs/task-cycles/galezie-nie-liczbowe/plan.md`)

### Slice 13 — the five actions have their own icons and credits

- **Goal:** Five files from game-icons.net, CC BY 3.0: `crowbar` by Delapouite for „Rozbierz — ognisko”, `foot-trip`, `anvil-impact`, `thrown-knife` and `magnet` by Lorc for „Kopnij w łapę”, „Wielka odnowa”, „Rzuć” and „Przywołaj”, each prepared as `assets/icons/hatchet.svg` is: no black background, the shape in `#f4f4f5`, nothing that runs or refers outside. The data name them in place of the borrowed icons, each has its credit with the change „zmienione (bez tła, jasny kolor)”, and the tests that hold authors, titles and icons by hand gain them. The failing test to start from is `tests/view/icon-credits.test.mjs` with the five new lines. A file that cannot be fetched from its page is reported, never drawn. The look of the icons on the screens is walked by Slice 16.
- **Change:** `assets/icons/crowbar.svg` · `assets/icons/foot-trip.svg` · `assets/icons/anvil-impact.svg` · `assets/icons/thrown-knife.svg` · `assets/icons/magnet.svg` · `src/browser/view/credits.ts` · `src/browser/sim/data/actions.ts` · `tests/view/icon-credits.test.mjs` · `tests/view/icons.test.mjs` · `tests/sim/spells-data.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:284-592` AI in tests to Where in code · `guidelines/styleguide-browser-view.md:1-104` When to read to Every background with its text · `guidelines/coding-content-data.md` · `guidelines/testing.md:197-198` Trust boundaries, the head of the table and assets/icons/ · `.runs/task-cycles/galezie-nie-liczbowe/task.md:213-213` To do, point 11 · `.runs/task-cycles/galezie-nie-liczbowe/task.md:49-49` To do, point 2, the icon · `.runs/task-cycles/galezie-nie-liczbowe/task.md:162-162` To do, point 4, the icon · `.runs/task-cycles/galezie-nie-liczbowe/task.md:226-226` To do, point 13, the icon · `.runs/task-cycles/galezie-nie-liczbowe/task.md:278-278` To do, point 14, the icon · `.runs/task-cycles/galezie-nie-liczbowe/task.md:288-288` To do, point 15, the icon · Foundation entries, rows 28 and 29 · `assets/icons/hatchet.svg` · `foundations/decisions.md:5320-5394` D-27 · `foundations/invariants.md:318-328` icon-file-content · `foundations/invariants.md:330-340` icon-credits
- **Model:** cheaper
- **Risk:** trust boundary — `assets/icons/**`
- **Checks:** `npm run build`, then `node --test --test-concurrency=2 tests/view/icon-credits.test.mjs tests/view/icons.test.mjs tests/sim/spells-data.test.mjs` (before each run at least 5 GB of free memory) · `python -B tests/invariants/test_icon_file_content.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 12 · Foundation entries, rows 28 and 29

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 28 — 28. `game-icons-crowbar-title`, `game-icons-foot-trip-title`, `game-icons-anvil-impact-title`, `game-icons-thrown-knife-title`, `game-icons-magnet-title`
- Foundation entries, row 29 — 29. `icon-credits`: *Rests on* gains the five facts of row 28

## Where the foundation entries of your *Read* stand now (these ranges hold over the ones above)

- D-27: `foundations/decisions.md:5320-5395`
- icon-file-content: `foundations/invariants.md:318-329`
- icon-credits: `foundations/invariants.md:330-341`

The new entries of this task, written before Slice 1; read the ones your slice implements: D-770 `foundations/decisions.md:9000-9014`; D-771 `foundations/decisions.md:8215-8231`; D-772 `foundations/decisions.md:9015-9029`; D-773 `foundations/decisions.md:9030-9048`; D-774 `foundations/decisions.md:8232-8248`; D-775 `foundations/decisions.md:9049-9067`.
Other files of your *Read* (guidelines, code, skills) you read at the paths and ranges above. A range of a code or test file an earlier slice changed: find the passage again by its name.

## Passages of the task your *Read* names (copied word for word)

#### task.md:213-213 — To do, point 11

11. Ikony. Wszystkie pięć (punkty 2, 4, 13, 14 i 15) dochodzi do `assets/icons/`, przygotowane jak dzisiejsze z tego źródła, z wpisem w podziękowaniach (D-27), faktem środowiska z tytułem ze strony ikony i miejscem w *Rests on* niezmiennika `icon-credits`. Warunek i zmiana reguły ikon nie mają.

#### task.md:49-49 — To do, point 2, the icon

   - Ikona: „Crowbar icon” (`https://game-icons.net/1x1/delapouite/crowbar.html`, autor Delapouite, CC BY 3.0).

#### task.md:162-162 — To do, point 4, the icon

   - Ikona: „Foot trip icon” (`https://game-icons.net/1x1/lorc/foot-trip.html`, autor Lorc, CC BY 3.0).

#### task.md:226-226 — To do, point 13, the icon

   - Ikona: „Anvil impact icon” (`https://game-icons.net/1x1/lorc/anvil-impact.html`, autor Lorc, CC BY 3.0). Scena: postać zostaje na miejscu, jak przy „Odnów” (D-318). Kronika: zwykły wpis o początku czynności, „Wielka odnowa” (D-340).

#### task.md:278-278 — To do, point 14, the icon

   - Ikona: „Thrown knife icon” (`https://game-icons.net/1x1/lorc/thrown-knife.html`, autor Lorc, CC BY 3.0). Scena bez nowego obrazu: postać stoi, jak w każdej walce (D-318).

#### task.md:288-288 — To do, point 15, the icon

   - Ikona: „Magnet icon” (`https://game-icons.net/1x1/lorc/magnet.html`, autor Lorc, CC BY 3.0). Scena: postać zostaje na miejscu, jak przy „Wyczuj” (D-318), a na końcu ikona rzeczy leci do niej jak przy udanym „Zbierz” — jagoda od krzaka, grzyb spod stóp (D-365); pudła nie ma. Dla D-367 koniec „Przywołaj” liczy się jak koniec zbierania: gdy w jednym odczycie skończyło się i to, i to, scena nie pokazuje nic. Kronika: „Przywołaj — Jagoda”. Wiersz „Skąd” na karcie jagody i grzyba się nie zmienia (D-487).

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

# Handoff — executor of slice 5, task mapy-maga

## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send questions to the orchestrator in your report; never ask the human, never label anything as the human's approval.

## Worktree, method and boundary

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-maga`; the base of your slice: `110536932fb30a76f476ca256250638fcccb1a35`.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), your variant: "a slice, or the retry of a slice". Read it whole; read a file it names only when the step or variant that names it comes.
- Your stage: make slice 5 of the plan and nothing of any other slice; commit your work by path on the task branch; return before review.
- The frozen task: `.runs/task-cycles/mapy-maga/task.md`; the reviewed spec: `.runs/task-cycles/mapy-maga/spec.md`; the plan: `.runs/task-cycles/mapy-maga/plan.md`. Read of them the passages copied below.

## Answers of the two questions at start

- Trust boundary: yes — `src/browser/sim/saved-game.ts` (slice 9).
- Irreversible operation: no.

## Your slice, word for word from the plan

### Slice 5 — The branches of a suppressed skill do nothing on its map

- **Goal:** on a map whose data suppress a skill, no passive effect of a branch of that skill acts, though the character bought it (*To do* 3, first bullet: „ani gałęzi” covers the passive effects of bought branches, as in the predecessor game). Each place of the map run and of combat that reads a branch's rank or a skill's bonus from the character's skills (`branchRank`, `skillBonus`, `actsFirst` and the like, in `src/browser/sim/run.ts`, `src/browser/sim/combat.ts`, `src/browser/sim/combat-spells.ts`, `src/browser/sim/spells.ts`, `src/browser/sim/skills.ts`) reads them as the map of the map run lets them act — the order of a turn with the character first from „Rozbłysk” among them; the bought ranks and the practice of the character stay as they are, in the run and after it. One function of the simulation gives the skills as a map lets them act, beside the check of Slice 4. The failing test comes first, in a new file `tests/sim/suppression-effects.test.mjs`, on `deadZone`: a character that bought „Rozbłysk” fights a wolf on Martwa strefa with the creature first, and with the character first on a map that suppresses nothing; and a case of its own for each other passive effect the slice finds of a branch of the six spell trees. `run.ts` stays under the threshold of D-425.
- **Change:** `src/browser/sim/run.ts` · `src/browser/sim/combat.ts` · `src/browser/sim/combat-spells.ts` · `src/browser/sim/spells.ts` · `src/browser/sim/skills.ts` · `tests/sim/suppression-effects.test.mjs`
- **Read:** `.runs/task-cycles/mapy-maga/task.md:30-31` To do, item 3 · `.runs/task-cycles/mapy-maga/task.md:142-143` Context · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `foundations/decisions.md:7914-7944` D-120 · `foundations/decisions.md:7013-7067` D-140 · `foundations/decisions.md:7696-7719` D-200 · `foundations/decisions.md:854-872` D-425 · Foundation entries row D-120
- **Model:** same — it finds every passive effect of a branch that the run and combat read from the character's skills, across several modules.
- **Risk:** none
- **Checks:** `npm test -- tests/sim/suppression-effects.test.mjs` (written first, failing on the base of the slice) · `npm test -- tests/sim/suppression.test.mjs` · `npm test -- tests/sim/skills.test.mjs` · `npm test -- tests/sim/spells-actions.test.mjs` · `npm test -- tests/balance/agreement.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3 · Slice 4 · Foundation entries row D-120

## Passages your *Read* names, word for word


`.runs/task-cycles/mapy-maga/task.md:30-31` To do, item 3:

3. Wygaszanie umiejętności przez mapę (Q3): dane mapy wymieniają wygaszone umiejętności, a na tej mapie postać nie używa ich czynności ani gałęzi, choćby je miała, tak jakby nie stały wśród predyspozycji jej archetypu. Reguła z taką czynnością jest pomijana jak reguła spoza repertuaru (D-126) i w edytorze kopii przejścia ma powód „wygaszone na tej mapie”; karta mapy ma w części „Odbiera” wiersz „gasi: {umiejętność}”, jak karta starej gry. Zmienia to D-120, D-327 i zdania o powodach D-289, D-308 i D-310, jak podaje *Decisions in play*. Dalej, z rozstrzygnięć listy decyzji (`.runs/decisions-list/mapy-maga.md` repozytorium loop2, *Verdicts* V1–V4):
   - wygaszenie odbiera tylko użycie: odkrycie działa na tej mapie jak na każdej (D-119), a „ani gałęzi” obejmuje też bierne skutki wykupionych gałęzi wygaszonej umiejętności, jak w starej grze (`src/sim/focus.ts`: „wygaszenie drzewa zdejmuje jedno i drugie, nie tylko czynności, które ono hoduje”);

`.runs/task-cycles/mapy-maga/task.md:142-143` Context:

- Pustkowie w danych starej gry: 5 × 5, losowe wejście, 5 °C („31 minut do wychłodzenia bez ognia — najzimniej w katalogu”), passa 480 minut, bez napaści, wnoszenie do 10 sztuk, rzadkie jagody (gęstość 0.3, zapas 6, odnowienie 60) i kamień, który się nie odnawia (0.3, 15), ani jednego patyka; otwiera je Las; cel „Osiem godzin bez poprawki, na mrozie i bez jednego patyka.”; komentarz danych: „Mag przechodzi ją Otuliną, każdy inny musi wnieść drewno — a dziesięć sztuk to jedno ognisko i dwa dorzucenia, około stu minut ognia. Mapa nie pyta „czy masz X" (D28), tylko „czy przetrwasz bez ognia".” (`the repository of the predecessor game`, gałąź `feat/archetypes`, cdc7c0d, `src/sim/data/maps.ts`, mapa `wasteland`).
- Martwa strefa w danych starej gry: 5 × 5, losowe wejście, 37 °C, bez passy, trzy pokonane napaści wilka (szansa 0.015 na minutę po 90 minutach spokoju), pula zasobów lasu; otwiera ją Pustkowie; cel „Trzy wilki bez jednego czaru.”; wygasza umiejętności `flame`, `wrap`, `spark`, `gust`, `sense`, `mend` — wszystkie drzewa czarów maga; komentarz danych: „wygaszony Płomyk znaczy, że mag nie rozpali tu ognia wcale, więc mapa musi dać się przeżyć bez ognia. Dopiero przy 37 °C ciało nie stygnie” (tamże, mapa `deadZone`, i pole `suppresses` typu `MapDef`: „Umiejętności wygaszone na tej mapie — postać ich tu nie użyje, choćby je miała i wykupiła w nich stopnie.”).

## Foundation entries to read, each whole, with their current ranges

- D-120: `foundations/decisions.md:7914-7958`
- D-140: `foundations/decisions.md:7013-7067`
- D-200: `foundations/decisions.md:7696-7719`
- D-425: `foundations/decisions.md:854-872`
- D-120, as the foundation step wrote it: `foundations/decisions.md:7914-7958`

## Guidelines, code and tests to read

- `guidelines/coding.md`
- `guidelines/coding-simulation-module.md`
- `guidelines/testing.md`

Slice 4 (commit 11053693) added `suppressedOn(mapId)` in `src/browser/sim/understanding.ts`, the check this slice stands beside.

## Your files

- Do not read `.runs/task-cycles/mapy-maga/cycle.md` or other files of the record directory, other than those this handoff names.
- Your directory for working copies: `.runs/executor-5/`.
- Report: `.runs/task-cycles/mapy-maga/reports/executor-5-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as your method gives it, with each check's command and exit code, your own-work check, the sections **Unread material** and **Searches not found or unclear** (`none` where nothing) and your line on working copies. Return your status, your commits, a one-line check result and the report's path.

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

## A rule of this session

Never run `npm test` without a file, or any other full run of the product's test gate: the human asked that the full gate wait for a signal of the day's advisor, which only the orchestrator handles. A focused test runs with `npm test -- <one file>`, as your slice's *Checks* give.

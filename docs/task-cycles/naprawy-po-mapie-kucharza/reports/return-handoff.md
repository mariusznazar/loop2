# Handoff — the return step

You take the return step of a task cycle of the-way. The person who requested this cycle delegated the intermediate choices to the orchestrator.

- Worktree (work from its root): `the worktree of the task`
- Stage: the return step. Read `.the-way/task-cycle/skill/return_step.md` and `.the-way/task-cycle/skill/foundation_step.md` whole (the return step writes as the foundation step writes); the method for reports and commits is `.the-way/task-cycle/change/SKILL.md`. Commit by path; push nothing.
- Frozen task: `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md`. The change: `git diff b287155ad..b6d34f87e` (`main` b287155ad is merged into the branch).
- New decisions, if any, are D-1180 to D-1189. The version of the saved game is not raised.
- The review of the whole change left you finding M1: the *Verification* of D-302 and of D-131 (`foundations/decisions.md`) still say tests are missing that now stand: the two cases of `tests/view/rule-editing.test.mjs` on a map that asks that those fed stay fed, and in `tests/sim/fed.test.mjs` the test "discarding the copy's rule changes ends the count of the fed, …".
- Decisions in play and entries the cycle read: D-302, D-131, D-126, D-1091, D-1097, D-396, D-1130; the parts simulation and browser-view of `foundations/part_map.md`.
- Choices made in the cycle: the one function that zeroes the map's counts stands in `programs.ts`; the sentence for a map with those fed is chosen before those for extraction and for an order, since no map asks for two; a sheet no longer closes at the scroll a tutorial step makes, which the styleguide's rule on a block over the screen says, with no new decision since the task settles the behaviour; the mark of a hint's scroll lasts until `scrollend` or the player's next act.
- Directory for your working copies: `.runs/return/`
- Report path: `.runs/task-cycles/naprawy-po-mapie-kucharza/reports/return-report.md`. This file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so writing it is required.
- `cycle.md` and the other files of the record directory not named here are not yours to read.

## Passages of the task

### Acceptance criteria

- Poza punktami 4, 7 i 8 gra zachowuje się tak samo: przejście z tego samego ziarna daje ten sam wynik i te same zdarzenia, a postać stoi na scenie w tych samych miejscach.
- Zapis gry nie dostaje nowej wersji.
- W `landing.ts` i `run.ts` nie ma warunku ani kosztu karmienia, a `made-here.ts` nie zna czasu najedzonych.
- Zmiana reguły kopii, „Porzuć zmiany” i zamiana programu zerują te same liczniki co dziś.
- Test w przeglądarce mierzy ekran przejścia w układzie telefonu z długą nazwą programu i pada na dzisiejszym zapisie kolumny.
- Test panelu reguły sprawdza nowe zdanie na mapie z wędrowcami.
- Opis prośby o scalenie mówi, co wyszło z odtworzenia punktu 4.

### Questions to settle

- 1. Co z powtórzeniami, które przegląd znalazł poza tym zakresem?
  - Answer: odłożone, z powodem i etapem w a private note of the author, sekcja „Znane powtórzenia”. Słaby punkt: do tego czasu stoją w dwóch miejscach.
  - Not chosen:
    - naprawa razem z tym zadaniem — opóźnia walkę, a ona od nich nie zależy.
  - Source: doradca dnia za autora, niepotwierdzone, 2026-12-30
- 2. Jak brzmi zdanie z punktu 8?
  - Answer: „Zmiana zeruje passę i czas najedzonych wędrowców.”, w kształcie zdań o zamówieniu i wydobyciu. Słaby punkt: słowo „wędrowców” pasuje do jedynej dziś mapy z karmieniem; gdy dojdzie mapa, na której karmi się kogoś innego, zdanie trzeba uzależnić od tego, kogo się karmi.
  - Source: propozycja z przeglądu, na prośbę doradcy dnia, 2026-12-30

## Context

- Skąd to jest: przegląd porządku po PR 306 (https://github.com/mariusznazar/loop2/pull/306), wynik w `the result file of the order review, outside the repository`. Kod czytany na `main` 98dace9c4; numery linii niżej są z tego stanu i trzeba je potwierdzić.
- Punkt 1: `src/browser/sim/landing.ts:499-504`; warunek powtarza część `feedRefusal` (`src/browser/sim/fed.ts:112`). Punkt 2: `src/browser/sim/run.ts:430`. Regułę, że wspólny plik tylko woła plik mechaniki, podaje `guidelines/coding-simulation-module.md`, „Gdzie dochodzi nowa mechanika”.
- Punkt 3: `src/browser/view/scene-actions.ts:57`, `:60`, `:86`, `:95`.
- Punkt 4: w kodzie wygląda to na możliwe, w grze nikt tego nie widział. Przewija `src/browser/view/controls/react-tutorial-step.tsx:589`, a zamyka `onScroll` w `src/browser/view/over-screen.tsx`, które nie rozróżnia, kto przewinął. Panelu na telefonie używają skrzynka (`chest-grid.tsx`), autorzy (`credits-section.tsx`) i Wiedza (`knowledge-kind-tab.tsx`), wszystkie w `src/browser/view/`.
- Punkt 5: `src/browser/sim/made-here.ts:55`, `src/browser/sim/programs.ts:519` i `:686`. Pliki zasad nie mogą zależeć od siebie w kółko; pilnuje tego `tests/sim/import-cycles.test.mjs`.
- Punkt 6: `src/browser/sim/waited-things.ts:54-55`, importy w liniach 4 i 9. Warunek niczego nie odrzuca, bo `campProgramFor` w `src/browser/sim/camp-pick.ts` wcześniej przycina program do tego, co postać umie. Funkcja `cooksAt` zostaje, bo używa jej `camp-pick.ts`. Gałąź funkcji zmienia sąsiednią linię.
- Punkt 7: przyczyną jest `grid-template-columns: 1fr` w `.screen` (`src/browser/styles.css:270`), bo taka kolumna nie może być węższa niż jej treść. Na stronie próbnej z arkuszami gry, przy 360 px, długa nazwa dała stronę szeroką na 664 px, a po zmianie na `minmax(0, 1fr)` na 360 px; samo `min-width: 0` na liście programów nie pomogło. W samej grze poprawki nie sprawdzono. Ten sam zapis ma ekran Programy (linia 292). Pomiar ekranów stoi w `tests/browser/screen-layout.test.mjs`.
- Punkt 8: `copyNote` w `src/browser/view/rule-editing.tsx:67`; mapę poznaje się po `solving.fedStreak`. Testy zdań: `tests/view/rule-editing.test.mjs`, `tests/view/program-panel.test.mjs` i `tests/view/extraction-words.test.mjs`; dwa ostatnie cytują D-302 w całości.

## Human actions

none

## Decisions in play

Nowe decyzje, jeśli będą potrzebne, dostają numery od D-1180 do D-1189.

- D-302 — co panel reguły kopii mówi o passie — zmienia się: dochodzi zdanie z punktu 8 na mapie, której warunek prosi o najedzonych.
- D-131 — które zmiany programu zerują postęp — zostaje; punkt 5 zmienia tylko miejsce w kodzie.
- D-1097 — jak scena pokazuje karmionych — zostaje.
- D-396 — ekran telefonu mieści się w szerokości okna — zostaje; punkt 7 ją przywraca.
- D-126 — co z regułą spoza umiejętności postaci — zostaje.

## Limits of this computer (set by the user, they hold for you)

- Before every test run and every build, check that at least 5 GB of memory is free.
- Tests run in 2 processes. Wait for a result by a loop on a condition, never by a fixed sleep.
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python <the shared queue script of this computer> -- <command>`.
- Never run the whole directories `tests/sim` or `tests/view` locally, only named files. All tests run on GitHub, which the orchestrator orders.
- Break code on purpose (a mutation probe) only together with the test that is to catch it.
- Never run the full gate locally.
- One browser at a time, headless, and only with at least 6 GB of memory free.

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

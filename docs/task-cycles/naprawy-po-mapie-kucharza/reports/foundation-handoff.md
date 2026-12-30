# Handoff — the plan's Foundation entries

You write the foundation entry of a task cycle of the-way. The person who requested this cycle delegated the intermediate choices to the orchestrator.

- Worktree (work from its root): `the worktree of the task`
- Stage: the plan's *Foundation entries*. Read `.the-way/task-cycle/skill/foundation_step.md` whole and follow it; read the element's `SKILL.md` it names (`.the-way/elements/decisions/skill/SKILL.md`) when you write the entry. The method of the change for reports and commits is `.the-way/task-cycle/change/SKILL.md`.
- Boundary: write row 1 only; no code and no test (slice 5 changes them after you); commit by path; push nothing.
- Frozen task: `.runs/task-cycles/naprawy-po-mapie-kucharza/task.md`. Base: `1f642366f`. `main` with the functions in programs is merged into the branch.
- New decisions, if any, are D-1180 to D-1189.
- Entries of the foundation to read: D-302 `foundations/decisions.md:12298-12311`, D-131 `foundations/decisions.md:6466-6499`; further ones as the element's skill gives.
- Directory for your working copies: `.runs/foundation/`
- Report path: `.runs/task-cycles/naprawy-po-mapie-kucharza/reports/foundation-report.md`. This file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so writing it is required.
- `cycle.md` and the other files of the record directory not named here are not yours to read.

## The row (word for word from the plan)

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 1. D-302 gains the sentence „Zmiana zeruje passę i czas najedzonych wędrowców.” for a map whose condition asks that those fed stay fed | decision (change of D-302) | task: point 8, Decisions in play, question 2 | Slice 5 |

Row 1 is written after `main` with the functions in programs is merged into the task branch and before Slice 5, not before Slice 1: that branch changes `foundations/decisions.md` heavily, and tests quote D-302 until Slice 5 changes them.

Slices 1 and 2 are made before that merge. Slices 3, 4 and 5 start only after it: the human gives the sign, the orchestrator merges `main`, then dispatches Slice 3. Line ranges under *Read* are those of the plan's base; after the merge the identifier or heading is the address.

## Passages of the task

Lines 47-51, 64-72 and 89-97:

8. **Zdanie o zerowaniu.** Na mapie, której warunek prosi o najedzonych, panel reguły kopii mówi:

   > Zmiana zeruje passę i czas najedzonych wędrowców.

   Na pozostałych mapach zdania zostają bez zmian.


- 1. Co z powtórzeniami, które przegląd znalazł poza tym zakresem?
  - Answer: odłożone, z powodem i etapem w a private note of the author, sekcja „Znane powtórzenia”. Słaby punkt: do tego czasu stoją w dwóch miejscach.
  - Not chosen:
    - naprawa razem z tym zadaniem — opóźnia walkę, a ona od nich nie zależy.
  - Source: doradca dnia za autora, niepotwierdzone, 2026-12-30
- 2. Jak brzmi zdanie z punktu 8?
  - Answer: „Zmiana zeruje passę i czas najedzonych wędrowców.”, w kształcie zdań o zamówieniu i wydobyciu. Słaby punkt: słowo „wędrowców” pasuje do jedynej dziś mapy z karmieniem; gdy dojdzie mapa, na której karmi się kogoś innego, zdanie trzeba uzależnić od tego, kogo się karmi.
  - Source: propozycja z przeglądu, na prośbę doradcy dnia, 2026-12-30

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

# Handoff: executor of slice 12, task pierwsze-narzedzie

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human, and never label an answer as the human's approval. Your stage is the executor of one slice: make this slice alone, commit it by path, and return before any review.

- Worktree: `the task's worktree` — work from its root. Branch `task/pierwsze-narzedzie`.
- Method: `.the-way/task-cycle/change/SKILL.md`, variant: "a slice, or the retry of a slice".
- Slice 12. Base of the slice: `a7c0ecef45a01fb269c493d27c3b8ced162a03e2`. Head you start from: `a7c0ecef45a01fb269c493d27c3b8ced162a03e2`.
- Frozen task: `docs/task-cycles/pierwsze-narzedzie/task.md` (sha256 8e29635210a1200e). Plan: `docs/task-cycles/pierwsze-narzedzie/plan.md`. Spec: none. Read of both only what stands below or what *Read* names.
- Trust boundary of the task: `src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`, `assets/icons/**`. The plan marks no risk on this slice.
- Operation that cannot be undone: none.
- Report: `docs/task-cycles/pierwsze-narzedzie/reports/executor-12-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/executor-12/`.
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read unless this handoff names them.
- This computer is low on memory. Run the focused checks of the slice, one command at a time; never the whole suite (`npm test` with no file), and no test in the background beside another.
- The dependencies of the worktree are installed.

## Notes of the orchestrator

- **Read before you edit.** Read every file and range under *Read* before the first change of a file.
- Slices 1 to 11 are made. The toporek's row stands in `src/browser/sim/data/items.ts` under the identifier `stoneHatchet`. Slice 11 added the reference program with the toporek as the last of `REFERENCE_PROGRAMS`; the registry holds 30 programs.
- **Time of the measurement.** The skill `loop2-balance` gives about 27 minutes for one full run of `progression` before the last maps and programs were added. Run each measurement in the background and wait for its completion notice. Where one full run would not end within 30 minutes, split it with `--maps` into groups of maps, each run with every reference program and the seeds 1-500, so that every map of the game stands in the tables, and say so in your report. This computer is low on memory: one measurement at a time, and no test beside it.
- **What „loses” means.** The task changes numbers only where a map loses its order or its solving by this change. The tables of the measurement before this task stand in the description of the merged request 194 of `mariusznazar/loop2`, read with `gh pr view 194 --json body`. Where a map fails in your tables, compare it there and, where it failed already, report it as failing before the change and change no number for it.
- Las — matecznik is excepted from the solving of D-438; report a seed of it that a program solves.
- Your report holds the tables as the instrument prints them, in full, for the description of the request, with no text of any program; the programs stand there by their labels (D-428). No result enters the repository (D-429); write output files under your directory for working copies and keep beside your report only what the report needs.
- At the head you start from, `python -B .the-way/elements/common/foundation_check.py` exits 0 with 0 errors; keep it so.
- Where no number changes, your slice changes no file and has no commit; say so in your report.

## Your section of the plan, word for word (from `plan.md`)

### Slice 12 — measuring every map with the toporek

- **Goal:** The executor measures every map of the game with the mode `progression` of the balance instrument on the seeds 1 to 500, as `.claude/skills/loop2-balance/SKILL.md` gives.
  - **Report:** it puts the tables in its report for the description of the request, with no text of any program and the programs named by their labels (D-428). No result enters the repository (D-429).
  - **Where a map loses its order (D-448) or its solving (D-438):**
    1. it changes first the numbers of the toporek in `src/browser/sim/data/items.ts`, never so that the lowest end of its interval of minutes at the first level falls below 1 minute (row 16);
    2. then the free numbers of that map in `src/browser/sim/data/maps.ts`, by the smallest change, and measures again;
    3. where that does not bring the map back, it stops and reports, for the orchestrator to ask. A number of a map that a decision or an invariant names is no free number (D-449).
  - **Las — matecznik:** a seed of Las — matecznik that the best program solves is reported, and the exception of D-438 stays.
  - **No change:** where no number changes, the slice changes no file.
- **Change:** `src/browser/sim/data/items.ts` · `src/browser/sim/data/maps.ts`
- **Read:** `.claude/skills/loop2-balance/SKILL.md` · `guidelines/coding.md` · `guidelines/coding-content-data.md` ·
  `docs/task-cycles/pierwsze-narzedzie/task.md:40-40` To do · `docs/task-cycles/pierwsze-narzedzie/task.md:84-89` Questions to settle · `docs/task-cycles/pierwsze-narzedzie/task.md:215-215` Settlements to record ·
  `foundations/decisions.md:6237-6255` D-438 · `foundations/decisions.md:6256-6272` D-448 · `foundations/decisions.md:6273-6287` D-449 · `foundations/decisions.md:13192-13208` D-428 · `foundations/decisions.md:13209-13223` D-429 · `foundations/decisions.md:13224-13247` D-468 · `foundations/decisions.md:13248-13274` D-477 · `foundations/decisions.md:6768-6787` D-387
- **Model:** same — it judges the measurement and, where a map moves, chooses the smallest change of numbers
- **Risk:** none
- **Checks:** the tables of the mode `progression` for every map in the report; where a number changed, `npm test -- tests/sim/hatchet.test.mjs` · `npm test -- tests/sim/hatchet-gathering.test.mjs` · `npm test -- tests/sim/catalog-maps.test.mjs` · `npm test -- tests/sim/first-map-balance.test.mjs`
- **Depends on:** Slice 11

Rows of the task's *Settlements to record* that the section above names:
- row 16 — Każdy egzemplarz toporka skraca „Zbierz — Patyk” co najmniej o jedną minutę gry, więc najgorszy toporek też daje przewagę: przy wstępnym środku 4 minut przedział losu przy pierwszym poziomie umiejętności wytwórcy nie schodzi poniżej 1 minuty, a zmiana liczb toporka według pytania 4 nie przesuwa dolnego końca przedziału poniżej 1 minuty.

## The plan's *Choices* your section names, word for word

none

## Read, with the current ranges

Where a range below differs from the one in the section above, the range below holds. A file marked whole is read whole.

- `.claude/skills/loop2-balance/SKILL.md` — whole
- `guidelines/coding.md` — whole
- `guidelines/coding-content-data.md` — whole
- `foundations/decisions.md:6237-6254` D-438
- `foundations/decisions.md:6256-6271` D-448
- `foundations/decisions.md:6273-6286` D-449
- `foundations/decisions.md:13205-13220` D-428
- `foundations/decisions.md:13222-13235` D-429
- `foundations/decisions.md:13237-13259` D-468
- `foundations/decisions.md:13261-13286` D-477
- `foundations/decisions.md:6768-6790` D-387

## Passages of the task, word for word (from `task.md`)

### `task.md:40-40` To do

14. Cykl mierzy trybem `progression` przyrządu balansu wszystkie mapy gry i pokazuje tabele, bez treści programów, w opisie prośby o scalenie. Gdy któraś mapa straci kolejność (D-448) albo rozwiązywalność (D-438), cykl zmienia najpierw liczby toporka, potem wolne liczby tej mapy najmniejszą zmianą, a na końcu zatrzymuje się w zablokowanej prośbie i pyta. Ziarno Lasu — matecznika rozwiązane przez najlepszy program zgłasza, zamiast usuwać wyjątek D-438 (pytanie 4).

### `task.md:84-89` Questions to settle

- Pytanie 4. Co robi cykl, gdy toporek sprawi, że mapa, która już jest w grze, przestanie dawać się rozwiązać albo być trudniejsza od mapy, która ją otwiera?
  - Answer: a — jak w zadaniach 9, 10, 11 i 12: cykl mierzy trybem `progression` przyrządu balansu wszystkie mapy gry i pokazuje tabele bez treści programów w opisie prośby o scalenie; gdy któraś straci kolejność albo rozwiązywalność, zmienia najpierw liczby toporka, potem wolne liczby tej mapy najmniejszą zmianą, a na końcu zatrzymuje się w zablokowanej prośbie i pyta; ziarno Lasu — matecznika rozwiązane przez najlepszy program zgłasza, zamiast usuwać wyjątek D-438.
  - Not chosen:
    - b) jak a, ale cykl zmienia tylko liczby toporka, a map nie rusza; gdy to nie wystarcza, pyta — koszt: możliwa dodatkowa runda pytań w cyklu; cofnięcie tanie.
    - c) cykl nie mierzy map; pilnują ich tylko dzisiejsze testy — koszt najmniejszy, cofnięcie zerowe; czego brakuje celowi: nic nie pokaże, że któraś mapa przestała spełniać D-448 i D-438.
  - Source: Mariusz przez doradcę dnia, 2026-11-29, rozmowa `.runs/project-refinement/pierwsze-narzedzie.md` (tura 13): „4 a.”; pytanie: tamże, tura 11, Q4.

### `task.md:215-215` Settlements to record

| 16 | Każdy egzemplarz toporka skraca „Zbierz — Patyk” co najmniej o jedną minutę gry, więc najgorszy toporek też daje przewagę: przy wstępnym środku 4 minut przedział losu przy pierwszym poziomie umiejętności wytwórcy nie schodzi poniżej 1 minuty, a zmiana liczb toporka według pytania 4 nie przesuwa dolnego końca przedziału poniżej 1 minuty. | sentence of D-387 (beside row 1; it bounds the toporek's number that row 1 puts there, as a requirement of the game that tests hold) | Wywód agenta (*To do* 5), przyjęty: Mariusz przez doradcę dnia, 2026-11-30, „3: przyjmuję” | czy dopuścić przedział losu, z którego wypada toporek, który zbierania nie skraca wcale albo je wydłuża |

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

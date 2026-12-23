# Handoff — review-slice-21

You are the reviewer of slice 21 of one task cycle of the-way; you did not make the change. The person who requested
the cycle delegated intermediate choices to the orchestrator; send questions back to it, never to a human.

- Worktree (run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/review/SKILL.md — read it whole. Read-only.
- Range to review: 192abf2c..2116c91c
- The author's report: docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-21-report.md
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md. Spec: none. The slice's section of the plan and the task passages are copied below; do not open plan.md.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/review-slice-21-report.md (input of the cycle's scripts: write it as a file).
- Your directory for working copies: .runs/review-slice-21/
- cycle.md and other files of the cycle's record directory are not yours to read, apart from those named here.
- Trust boundary of this task: src/browser/sim/saved-game.ts and the carried-*.ts readers, assets/icons/**, /package-lock.json — check crafted input at the boundary this slice touches. Irreversible operation: none.
- Node tests may run in the background, one run at a time; do not run the full gate; no full progression measurement. The mutation run (StrykerJS) does not start with the project's settings; choose its tests by hand if you use it.

## Working copies (copied from the cycle)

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


## Your section of the plan (word for word)

### Slice 21 — the load accepts a tool that shortens nothing

- **Goal:** The strict load of version 27 and the reader of older saves accept a tool kept piece by piece whose shortening is 0, as the flint of slice 23 will be; below 0, a fraction and text stay refused, uses stay at least 1, and no upper bound is added. The bound is `PIECE_NUMBER_BOUNDS` in `src/browser/sim/saved-game.ts`, which both read. The comment above it and the sentence „ciosy, minuty, użycia i skrócenie narzędzia od 1” of the guideline of the saved game say so. The test starts red: a hatchet with shortening 0 loads and saves back alike; the test „a tool kept piece by piece with no shortening or use …” keeps its other refusals.
- **Change:** `src/browser/sim/saved-game.ts` · `guidelines/coding-saved-game.md` · `tests/sim/saved-game-pieces.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:198-198` Trust boundaries, src/browser/sim/saved-game.ts · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:119-119` To do, point 10, the strict load · `foundations/decisions.md:4451-4470` D-386 · `foundations/decisions.md:14844-14863` D-469 · `foundations/invariants.md:1047-1055` save-version · `foundations/invariants.md:1387-1395` saved-game-reader · `src/browser/sim/saved-game.ts:705-740` PIECE_NUMBER_BOUNDS
- **Model:** cheaper
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** `npm test -- tests/sim/saved-game-pieces.test.mjs` · `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/carried-team.test.mjs` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 12

## Passages of the task your section reads (word for word)

### task.md lines 119-119

   - **Ścisłe wczytanie bieżącej wersji.** Odczyt zapisu przyjmuje krzesiwo ze skróceniem 0 (punkt 4): dziś przyjmuje skrócenie narzędzia dopiero od 1 (`src/browser/sim/saved-game.ts`, `PIECE_NUMBER_BOUNDS`, „a tool shortens by a whole minute at least”; main 6dfcbd7e; to samo mówi zdanie `guidelines/coding-saved-game.md` „ciosy, minuty, użycia i skrócenie narzędzia od 1”, które cykl zmienia razem z kodem, i test `tests/sim/saved-game-pieces.test.mjs`, „a tool kept piece by piece with no shortening or use”), a D-386 wymienia jako naruszenie „a game state made by the game's own functions in a play that the load refuses”. Nowych górnych granic liczb egzemplarza odczyt nie dostaje: z góry ogranicza dziś tylko ocieplenie, od 0 do 100, a test danych, który trzyma ocieplenie ubrań w tych granicach dla najwyższego poziomu dzisiejszego drzewa wytwarzania (`tests/sim/data.test.mjs`, „every row of clothing draws its insulation within 0 to 100, the bonus of a maker at the highest level of simple tools included”, z progami `SKILLS.toolmaking`), liczy odtąd premię do poziomu 4 (Q13.3 b) i trzy stopnie „Ciepłego splotu” — kaftan z futra najwyżej 40 + 2 + 3 + 6 = 51 %.


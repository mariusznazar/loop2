# Handoff: executor of slice 2, task pierwsze-narzedzie

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human, and never label an answer as the human's approval. Your stage is the executor of one slice: make this slice alone, commit it by path, and return before any review.

- Worktree: `the task's worktree` — work from its root. Branch `task/pierwsze-narzedzie`.
- Method: `.the-way/task-cycle/change/SKILL.md`, variant: "a slice, or the retry of a slice".
- Slice 2. Base of the slice: `35b1f2f8f794723ec107d11bbdc8c1472e850c04`. Head you start from: `35b1f2f8f794723ec107d11bbdc8c1472e850c04`.
- Frozen task: `docs/task-cycles/pierwsze-narzedzie/task.md` (sha256 8e29635210a1200e). Plan: `docs/task-cycles/pierwsze-narzedzie/plan.md`. Spec: none. Read of both only what stands below or what *Read* names.
- Trust boundary of the task: `src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`, `assets/icons/**`. The plan marks this slice: trust boundary — `src/browser/sim/saved-game.ts`.
- Operation that cannot be undone: none.
- Report: `docs/task-cycles/pierwsze-narzedzie/reports/executor-2-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/executor-2/`.
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read unless this handoff names them.
- This computer is low on memory. Run the focused checks of the slice, one command at a time; never the whole suite (`npm test` with no file), and no test in the background beside another.
- The dependencies of the worktree are installed.

## Notes of the orchestrator

- The entries your goal names (D-469, D-471) stand as the foundation step wrote them before slice 1; read them at the ranges below. You write no foundation entry.
- At the head you start from, `python -B .the-way/elements/common/foundation_check.py` exits 1 with 17 errors, quotations of rewritten sentences. Those in `tests/sim/pieces.test.mjs` and `tests/sim/saved-game-pieces.test.mjs` are yours; those in `tests/sim/data.test.mjs`, `tests/sim/gear-wear.test.mjs`, `tests/sim/gear-combat-wear.test.mjs`, `tests/sim/pressure.test.mjs` and `tests/sim/skills.test.mjs` belong to slices 4, 7 and 8.
- Slice 1 moved `finishGathering` into `src/browser/sim/gathering.ts`.

## Your section of the plan, word for word (from `plan.md`)

### Slice 2 — a tool's numbers among the numbers of a piece

- **Goal:** The data can give a kind kept piece by piece the numbers of a tool, a fourth group beside those of a weapon, a piece of clothing and a shield.
  - **The two numbers:** the minutes the tool shortens the action it serves, and the uses it withstands before it breaks. The uses are the number its wear reaches when it breaks (`wearLimit`).
  - **The use it serves:** the row of a tool names, apart from those two numbers, the action and the target of that use (Choices, row 2: „the tool row gives its two numbers as a fourth group of piece numbers, and names apart from them the verb and the target it serves”).
  - **Drawing:** `src/browser/sim/pieces.ts` draws and reads the two numbers as it does the others.
  - **Load:** the load of a saved game state (`src/browser/sim/saved-game.ts`) admits the shortening as a whole number from 1 and the uses as a whole number from 1, the wear below the uses (Choices, row 4). No item of the data is a tool yet, so the shape of the saved game state and its version do not change.
  - **Tests:** a test lays a tool kind in the data, as the present tests lay a kind kept piece by piece, and shows its two numbers drawn by its row, with the uses as its wear limit. This makes true D-469's sentence on the kinds of numbers with its *Verification*, and D-471's sentence on the wear, both standing as written before Slice 1. `tests/sim/pieces.test.mjs` and `tests/sim/saved-game-pieces.test.mjs` quote any sentence of D-469 or D-471 that they quote as it stands.
  - **Guideline:** `guidelines/coding-saved-game.md` names the tool's numbers and their bounds where it lists the numbers of a piece by kind.
  - **Places the foundation step left:** the entries written before Slice 1 give a tool numbers of its own (D-469) and count wear in uses too (D-471). These places still state otherwise: the comment of `src/browser/sim/data/items.ts` (about line 18) that names the groups of numbers of a kind kept piece by piece; the comments of `src/browser/sim/pieces.ts` (about lines 28, 37 and 71) on the wear of a piece as blows or minutes and on its numbers; `guidelines/coding-saved-game.md` (about line 127 and its sentence on wear), where it names the numbers of a piece by kind and the wear in blows or minutes.
- **Change:** `src/browser/sim/data/items.ts` · `src/browser/sim/pieces.ts` · `src/browser/sim/saved-game.ts` · `tests/sim/pieces.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `guidelines/coding-saved-game.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `docs/task-cycles/pierwsze-narzedzie/task.md:28-28` To do · `docs/task-cycles/pierwsze-narzedzie/task.md:31-32` To do ·
  `foundations/decisions.md:13687-13701` D-469 · `foundations/decisions.md:13702-13714` D-470 · `foundations/decisions.md:13715-13733` D-471 · `foundations/decisions.md:13734-13746` D-472 · `foundations/decisions.md:4269-4287` D-386 · `foundations/decisions.md:3918-3970` D-206 ·
  `foundations/invariants.md:1048-1057` save-version · `foundations/invariants.md:226-235` simulation-inputs ·
  `foundations/part_map.md:34-65` simulation · `.the-way/product-guidelines/coding/SKILL.md`
- **Model:** cheaper
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** the failing case first in `tests/sim/pieces.test.mjs`, then `npm test -- tests/sim/pieces.test.mjs` · `npm test -- tests/sim/saved-game-pieces.test.mjs` · `npm test -- tests/sim/saved-game.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1 · D-469 · D-471

Rows of the task's *Settlements to record* that the section above names:
- row 2 — Czynność skrócona kupionymi gałęziami albo narzędziem trwa co najmniej minutę gry.
- row 4 — Pęknięcie toporka daje wpis kroniki „Toporek pękł” w minucie gry, w której kończy się zbieranie, które zabrało mu ostatnie użycie.

Where your section writes „Choices, row N” (N: 2, 4), it means that row of the plan's *Choices* below, not the row of *Settlements to record* with the same number; the check adds the words of a settlement row by the number alone.

## The plan's *Choices* your section names, word for word

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| 2. The tool row gives its two numbers as a fourth group of piece numbers, and names apart from them the verb and the target it serves | the code naming the gathering of sticks (against D-18); the clothing's number `minutes` reused for the shortening (it is the clothing's wear limit) | a later tool serving two actions needs a list there; cheap |
| 4. The load admits a tool's shortening and uses as whole numbers from 1, the wear below the uses | the shortening from 0 | a later data change that lets a piece shorten 0 minutes needs the bound lowered; row 16 forbids it today |

## Read, with the current ranges

Where a range below differs from the one in the section above, the range below holds. A file marked whole is read whole.

- `guidelines/coding.md` — whole
- `guidelines/coding-content-data.md` — whole
- `guidelines/coding-simulation-module.md` — whole
- `guidelines/testing.md` — whole
- `src/browser/AGENTS.md` — whole
- `foundations/decisions.md:13713-13730` D-469
- `foundations/decisions.md:13732-13743` D-470
- `foundations/decisions.md:13745-13763` D-471
- `foundations/decisions.md:13765-13776` D-472
- `foundations/decisions.md:4269-4286` D-386
- `foundations/decisions.md:3918-3969` D-206
- `foundations/invariants.md:1048-1056` save-version
- `foundations/invariants.md:226-234` simulation-inputs
- `foundations/part_map.md:34-65` simulation
- `.the-way/product-guidelines/coding/SKILL.md` — whole

## Passages of the task, word for word (from `task.md`)

### `task.md:28-28` To do

2. Toporek jest rodzajem trzymanym egzemplarzami samym znacznikiem w danych (dokument zadania 10, *Settlements to record*, wiersz 1: „kolejny rodzaj trzymany egzemplarzami dochodzi samą zmianą znacznika w danych”). Obie liczby, które dane gry dają toporkowi — o ile minut skraca zbieranie i wytrzymałość w użyciach — są liczbami egzemplarza z umiejętności wytwórcy i z losu, mechanizmem zadania 10: liczba rodzaju w danych jest środkiem przedziału, z którego los wybiera liczbę egzemplarza, a każdy poziom ponad pierwszy umiejętności, którą rośnie wytworzenie toporka, przesuwa przedział w górę o premię z danych (dokument zadania 10, pytania 2, 3 i 8). Zużycie, czyli ile użyć egzemplarz już zniósł, jest liczbą egzemplarza (tamże, pytanie 2).

### `task.md:31-32` To do

5. „Zbierz — Patyk” z toporkiem w kieszeni trwa krócej o liczbę egzemplarza toporka, więc lepszy egzemplarz skraca je bardziej: liczba rodzaju w danych, środek przedziału, to 4 minuty, czyli 6 minut zamiast 10; szerokość przedziału losu i premię za poziom umiejętności wytwórcy ustala cykl, jak przy tłuku (dokument zadania 10, pytanie 3). Czynność trwa co najmniej minutę gry (D-374, rozszerzony o narzędzie). Każdy egzemplarz toporka skraca zbieranie co najmniej o jedną minutę gry, więc najgorszy toporek też daje przewagę: przy wstępnym środku 4 minut przedział losu przy pierwszym poziomie umiejętności wytwórcy nie schodzi poniżej 1 minuty, więc jego połowa ma najwyżej 3 minuty, a cykl, zmieniając liczby toporka według pytania 4, nie przesunie dolnego końca przedziału poniżej 1 minuty. Ta granica trafia do D-387, więc jest wymaganiem gry, którego pilnuje test, a nie wstępną liczbą jak liczby toporka (*Settlements to record*, wiersz 16). Wywód stoi na celu definicji („zużywalnym przedmiotom dającym przewagę”, definicja, *Goal*), na ustawieniu wspólnym pytania 1 („narzędzie daje tylko przewagę”, postawionym przeciw narzędziu wymaganemu) i na tym, że gra liczy minuty czynności w całych minutach (fakt z kodu na 71cb1f1c: `actionMinutes` w `src/browser/sim/skills.ts` odejmuje od minut z danych całe minuty gałęzi), więc najmniejsza przewaga w czasie to minuta; przyjął go Mariusz przez doradcę dnia, 2026-11-30: „3: przyjmuję”. Szansa zbioru, liczba sztuk, „Wprawne oko” i „Pełna garść” zostają bez zmiany (pytanie 2, punkt 4).
6. Każde ukończone „Zbierz — Patyk” z toporkiem w kieszeni, udane albo chybione (D-66), zabiera egzemplarzowi jedno użycie. Wytrzymałość to liczba rodzaju w danych, środek 30 użyć. Gdy zużycie egzemplarza dojdzie do jego wytrzymałości, toporek pęka i znika z kieszeni, a kronika dostaje wpis „Toporek pękł” w minucie gry, w której kończy się to zbieranie. Zużycie trwa z przejścia na przejście (pytanie 2, punkt 5).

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

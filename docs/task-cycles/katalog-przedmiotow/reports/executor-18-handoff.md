# Handoff — executor of slice 18 of the task katalog-przedmiotow

## Delegation

The person who requested this task cycle has delegated its intermediate choices to the orchestrator of the cycle. Send your questions back to the orchestrator; never ask a human, and never label an answer as the person's approval.

## Worktree, method and stage

- Worktree: `the task's worktree` — work from its root. Task branch `task/katalog-przedmiotow`. Base of your slice: `9f6c0609`; the head now: `9f6c06097c322e6d070f4bcd12767ac3c7e0a600`.
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it. Your variant, in the words of its table: "a slice, or the retry of a slice".
- Boundary: slice 18 alone, as its section below gives it. Commit on the task branch, files by path. Do not start another slice.
- `.runs/task-cycles/katalog-przedmiotow/cycle.md`, the whole plan, the whole task and the other handoffs, reports and findings of the record directory are not yours to read.
- Answers of the start of the cycle: trust boundary — yes for the task (none for this slice); irreversible operation — no.

## Your section of the plan, word for word (`.runs/task-cycles/katalog-przedmiotow/plan.md`)

### Slice 18 — A beaten attack leaves its loot

- **Goal:** The row of a creature holds its loot (Choice C8): the wolf `[{ item: "wolfHide", count: 1 }, { item: "wolfFang", count: 1 }]`, the bear `[{ item: "bearFur", count: 1 }]`, the fox none. In the minute the turns of an encounter resolve, a beaten attack puts its creature's loot into the backpack, in the order of the row, each piece while the backpack has room under its cap of all pieces together (D-64), and the pieces with no room are lost, as loot beyond the free room of the chest is (D-460); no action and no time are spent. This makes true the decision of the loot, Foundation entries row 13. The minute returns one event of the loot, `looted`, naming the creature, the pieces taken and the pieces lost, after the events of the turns, which Slice 25's entry of the chronicle reads; the event is not kept in the game state (D-339 keeps the chronicle in the page's memory). The code of the loot stands in a new module, `src/browser/sim/loot.ts`, and `src/browser/sim/run.ts` only calls it, so that `run.ts`, at 766 lines of code at the base, stays under the 800 of D-425 (Choice C21). The loot reaches the chest as any piece of the backpack does, by the trip plan at a completion. A new test file, written first, holds a beaten wolf with room, with room for one piece, with a full backpack, a beaten bear, an unbeaten attack and a flight by „Podmuch” leaving nothing, and the loot in a map run of an earning loop, and `stryker.config.json` lists it.
- **Change:** `src/browser/sim/data/creatures.ts` · `src/browser/sim/loot.ts` · `src/browser/sim/run.ts` · `src/browser/sim/types.ts` · `tests/sim/loot.test.mjs` · `stryker.config.json`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `.runs/task-cycles/katalog-przedmiotow/task.md:47-47` To do · `.runs/task-cycles/katalog-przedmiotow/task.md:127-132` Questions to settle · `.runs/task-cycles/katalog-przedmiotow/task.md:248-248` Settlements to record · Foundation entries, row 13 · `foundations/decisions.md:6817-6837` D-64 · `foundations/decisions.md:7251-7275` D-146 · `foundations/decisions.md:7068-7094` D-141 · `foundations/decisions.md:13328-13340` D-460 · `foundations/decisions.md:9026-9047` D-179 · `foundations/decisions.md:12016-12074` D-340 · `foundations/invariants.md:548-557` minute-span-split · `foundations/invariants.md:1148-1157` catch-up-state · `foundations/invariants.md:978-987` trip-transfer · `foundations/invariants.md:1428-1437` function-and-file-size · `foundations/glossary.md:168-178` beaten attack, combat turn · `foundations/part_map.md:34-65` simulation
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/loot.test.mjs` (written first) · `npm test -- tests/sim/encounters.test.mjs` · `npm test -- tests/sim/combat.test.mjs` · `npm test -- tests/sim/loop.test.mjs` · `npm test -- tests/sim/catch-up.test.mjs` · `npm test -- tests/invariants/test_minute_span_split.py` · `npm test -- tests/quality/test_function_and_file_size.py` · `npm test -- tests/quality/test_mutation_test_selection.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 17

## The rows of the plan's *Foundation entries* your slice rests on, word for word

Rows 1 to 18 are written (commits `81bfa931..c8bbbed1`), with the decision lines of the tests that quote a sentence they change. In the plan's table below, `shirt` and `wool` may be read as the icons `poncho` (delapouite) and `paw` (lorc), which replaced them.

| 13. A beaten attack leaves loot from the creature's data — from each wolf 1 skin and 1 fang, from the bear 1 fur, always — counted in pieces, coming by itself at the beating with no action, into the backpack in the order of the creature's row; what the backpack cannot hold is lost; the chronicle gives the loot and what was lost in an entry of its own | decision (new) | Settlements row 1; Choice C8 | Slices 18, 25 |
  - written as: D-480 (new)

## Passages of the task your *Read* names, word for word

### `.runs/task-cycles/katalog-przedmiotow/task.md:47-47` To do

8. Pobita napaść zostawia łup, który przychodzi sam, przy pobiciu, bez nowej czynności (pytanie Q1), i trafia do plecaka: z każdego pobitego wilka 1 skóra i 1 kieł, z pobitego niedźwiedzia 1 futro, zawsze; czego plecak nie zmieści (D-64), przepada, tak jak przepada to, czego nie zmieści skrzynka (D-460); kronika podaje łup i to, co przepadło, własnym wpisem, tak jak podaje uzupełnienie pustej ręki (D-340) (pytanie Q8). Słowa tego wpisu wybiera cykl wzorem wpisu uzupełnienia z D-340 — bez nazwy wykonawcy — a opis prośby o scalenie je cytuje. Programy wzorcowe łupu nie przerabiają, więc gdy pomiar z punktu 11 pokaże mapę, która przez łup przestaje się rozwiązywać, żadna liczba łupu tego nie naprawi: cykl zmienia wtedy wolne liczby mapy, najpierw watahy, a gdy to nie wystarcza, zatrzymuje się i pyta Mariusza (pytania Q8 i Q6).

### `.runs/task-cycles/katalog-przedmiotow/task.md:127-132` Questions to settle

- Q8. Ile łupu zostawia pobita napaść, dokąd trafia i co, gdy plecak jest pełny? Las — wataha rozwiązuje sześć pokonanych napaści wilka (`src/browser/sim/data/maps.ts`, `forestPack`), plecak mieści 15 sztuk wszystkich przedmiotów razem (D-64), a gra nie ma czynności, która coś z plecaka wyrzuca.
  - Answer: droga a — „Do plecaka: z każdego wilka 1 skóra i 1 kieł, z niedźwiedzia 1 futro, zawsze; czego plecak nie zmieści, przepada — tak jak dziś przepada to, co nie mieści się w skrzynce (D-460); kronika podaje łup i to, co przepadło, własnym wpisem, tak jak dziś podaje wzięcie patyka do ręki (D-340).” Koszt, który pytanie podało: „na watasze i na mapach Las — głębiej z wilkami łup wypiera zapas; programy wzorcowe przyrządu balansu łupu nie przerabiają, więc pomiar wszystkich map z punktu 11 zadania może pokazać, że któraś z nich przestaje się rozwiązywać. Żadna liczba tej drogi tego nie naprawi — łup jest stały, a przepisów programy wzorcowe nie używają — więc według Twojej odpowiedzi 26 a cykl zmienia wtedy od razu wolne liczby mapy, najpierw watahy, w którą już grasz, a gdy to nie wystarcza, zatrzymuje się i pyta Ciebie”; koszt cofnięcia mały. Słaby punkt, który pytanie podało: „gracz, który takiej reguły nie napisze, na watasze dostaje pełny plecak i gaśnie mu ogień”.
  - Not chosen:
    - b) jak a, ale kieł nie z każdego wilka, tylko z szansą, którą ustala cykl — „jedna liczba więcej i mniej sztuk (około 9 na watasze zamiast 12); odchodzi od Twoich słów „zostawia skórę i kieł”, a gracz nie wie z góry, ile noży zrobi. Szansa na kieł to też jedyna liczba tego zadania, którą cykl mógłby stroić, zanim ruszy liczby mapy”; koszt cofnięcia mały.
    - c) poza plecakiem: łup odkłada się osobno i trafia do skrzynki przy ukończeniu przejścia (D-189) — „nowe miejsce w stanie gry, w zapisie i na ekranie przejścia oraz zmiana D-64 („The backpack's cap counts the pieces of all items together”); noża z kła ani kaftana ze skóry nie zrobi się w tym samym przejściu, tylko z łupu przyniesionego na następne”; koszt cofnięcia średni.
  - Source: Mariusz przez doradcę dnia, 2026-11-29, drugi pakiet rundy, pozycja 6 (`katalog-przedmiotow.md`, tura 26; treść pozycji: `kamien-i-tluk.md`, tura 27): „6 a”.

### `.runs/task-cycles/katalog-przedmiotow/task.md:248-248` Settlements to record

| 1 | Pobita napaść zostawia łup z danych stworzenia — z każdego wilka 1 skórę i 1 kieł, z niedźwiedzia 1 futro, zawsze — liczony w sztukach, który przychodzi sam, przy pobiciu, bez nowej czynności, i trafia do plecaka; czego plecak nie zmieści, przepada, a kronika podaje łup i to, co przepadło, własnym wpisem. | decision | pytania Q1 i Q8 (ich *Not chosen*) — wybór Mariusza | czy łup zbiera czynność gracza, czy przychodzi sam, czy jest sztuką z liczbami, czy materiałem liczonym w sztukach, czy idzie do plecaka, czy poza nim, i co, gdy brak na niego miejsca |

## What else you read

Foundation entries, by identifier with their current ranges (read each whole):

- D-64: `foundations/decisions.md:6837-6856`
- D-146: `foundations/decisions.md:7298-7321`
- D-141: `foundations/decisions.md:7095-7120`
- D-460: `foundations/decisions.md:13542-13553`
- D-179: `foundations/decisions.md:9204-9224`
- D-340: `foundations/decisions.md:12204-12275`
- minute-span-split: `foundations/invariants.md:548-556`
- catch-up-state: `foundations/invariants.md:1148-1156`
- trip-transfer: `foundations/invariants.md:978-986`
- function-and-file-size: `foundations/invariants.md:1428-1436`
- beaten attack: `foundations/glossary.md:168-172`
- combat turn: `foundations/glossary.md:174-178`
- simulation: `foundations/part_map.md:34-65`
- D-480 (written for row 13): `foundations/decisions.md:7416-7453`

Files:

- `guidelines/coding.md` (whole)
- `guidelines/testing.md` (whole)
- `guidelines/coding-simulation-module.md` (whole)
- `guidelines/coding-content-data.md` (whole)

## Limits of this cycle

- Never run the product's full gate (`npm test` with no file): a full run waits for a start signal from outside this cycle, because it takes several gigabytes of memory. Run the focused checks of your section and what your method needs.
- Do not push, open a request or deploy.
- `.runs/base/` is the orchestrator's checkout of the base; do not touch it.
- Dependencies are installed in the worktree.

## Working copies

Your directory for working copies is `.runs/executor-18/` of the worktree. The rule, word for word:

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

## Report

Write your full report to `.runs/task-cycles/katalog-przedmiotow/reports/executor-18-report.md`, as your method gives it. That file is the input of the cycle's scripts (`.the-way/task-cycle/remarks_check.py` reads it), so write it as a file. Return your status, your commits, a one-line check result and the path of the report.

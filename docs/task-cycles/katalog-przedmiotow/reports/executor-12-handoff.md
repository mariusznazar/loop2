# Handoff — executor of slice 12 of the task katalog-przedmiotow

## Delegation

The person who requested this task cycle has delegated its intermediate choices to the orchestrator of the cycle. Send your questions back to the orchestrator; never ask a human, and never label an answer as the person's approval.

## Worktree, method and stage

- Worktree: `the task's worktree` — work from its root. Task branch `task/katalog-przedmiotow`. Base of your slice: `c73c36f1`; the head now: `c73c36f1663fc4dc71e76ffab61ec7fb204ef687`.
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it. Your variant, in the words of its table: "a slice, or the retry of a slice".
- Boundary: slice 12 alone, as its section below gives it. Commit on the task branch, files by path. Do not start another slice.
- `.runs/task-cycles/katalog-przedmiotow/cycle.md`, the whole plan, the whole task and the other handoffs, reports and findings of the record directory are not yours to read.
- Answers of the start of the cycle: trust boundary — yes for the task (none for this slice); irreversible operation — no.

## Your section of the plan, word for word (`.runs/task-cycles/katalog-przedmiotow/plan.md`)

### Slice 12 — Eating lasts as long as its food's row says

- **Goal:** The row of a food holds the game minutes of eating one piece, `food.minutes`, and „Zjedz — {rzecz}” takes its minutes from its target (Choice C2: `ActionMinutes` gains `{ fromTarget: "food" }` beside `{ fromTarget: "recipe" }`); the berry's row holds 5, so eating a berry lasts 5 game minutes as D-387 requires, and „Szybki posiłek” shortens eating with every food, never below one minute (D-374, and D-379 as Foundation entries row 6 changed it). Feeding and lighting keep the fixed 5 minutes of their verb. The time the pick of a target shows during a map run follows the target, as for „Wytwórz”. A new test file holds that eating a food lasts the minutes of its row and that „Szybki posiłek” shortens it, and `stryker.config.json` lists it.
- **Change:** `src/browser/sim/data/actions.ts` · `src/browser/sim/data/items.ts` · `src/browser/sim/run.ts` · `tests/sim/eating-time.test.mjs` · `stryker.config.json`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `.runs/task-cycles/katalog-przedmiotow/task.md:30-41` To do · Foundation entries, row 6 · `foundations/decisions.md:6758-6778` D-387 · `foundations/decisions.md:7740-7752` D-374 · `foundations/decisions.md:9989-10019` D-293 · `foundations/decisions.md:7784-7835` D-379 · `foundations/invariants.md:618-627` mutation-test-selection · `foundations/invariants.md:598-607` node-test-selection · `foundations/invariants.md:1428-1437` function-and-file-size · `foundations/part_map.md:34-65` simulation · `foundations/part_map.md:91-126` build-tools · `src/browser/view/item-target-pick.ts`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/eating-time.test.mjs` (written first) · `npm test -- tests/sim/campfire.test.mjs` · `npm test -- tests/sim/skills.test.mjs` · `npm test -- tests/view/item-verb-panel.test.mjs` · `npm test -- tests/quality/test_mutation_test_selection.py` · `npm test -- tests/quality/test_function_and_file_size.py` · `npm test -- tests/invariants/test_simulation_type_check.py`
- **Depends on:** Slice 11

Rows of the task's *Settlements to record* that the section above names:
- row 6 — Odzież zużywa się minutami noszenia w przejściu, a tarcza ciosami stworzenia, które przyjmie; każda pęka po liczbie z danych i znika z miejsca wyposażenia, a licznik trwa z przejścia na przejście i jest liczbą sztuki.

Where the section above writes "Foundation entries row N" or "Foundation entries, rows N", it means the plan's table below, not the rows of *Settlements to record* listed here, which stand because the row check asks for every row number. Only "Settlements row N" names a row listed here.

## The rows of the plan's *Foundation entries* your slice rests on, word for word

Rows 1 to 18 are written (commits `81bfa931..c8bbbed1`), with the decision lines of the tests that quote a sentence they change. In the plan's table below, `shirt` and `wool` may be read as the icons `poncho` (delapouite) and `paw` (lorc), which replaced them.

| 6. D-379 — „Szybki posiłek” on „Zjedz” with every food and „Szybka ręka” on „Zapal — ognisko” and „Zapal” with every thing to light; „Mocniejszy zwój” +5 health from every item that heals; its *Verification* naming the spear among the items of „Mocne wiązanie” and the new items of the tree among those of „Sprawne ręce” | decision (changed) | Settlements row 9; *Decisions in play* (task 202); Choice C15 | Slices 1, 27 |
  - written as: D-379

## Passages of the task your *Read* names, word for word

### `.runs/task-cycles/katalog-przedmiotow/task.md:30-41` To do

1. Do gry wchodzą nowe przedmioty katalogu (pytanie Q1, droga c ze zmianą łupu), każdy z tym, skąd gracz go bierze, czym go używa w programie i jak go zużywa:
   - jedzenie: suszone jagody — wytwarzane z 3 jagód, sycą jak 3 jagody, a zajmują 1 miejsce w plecaku; grzyby — zbierane, sycą mniej, je się je krócej;
   - opał: szczapy — wytwarzane z patyków, zasilają ognisko dłużej za 1 miejsce w plecaku;
   - rzecz do zapalenia: pochodnia — z patyka i włókna, pali się i grzeje dłużej niż patyk;
   - leczenie: zioła — zbierane, materiał okładu, same nie leczą (jak mech przy opatrunku, D-121); okład z ziół — leczy więcej niż opatrunek, dłużej się go robi, pasuje do kieszeni, więc jest celem „Ucisk” tak jak opatrunek (D-456, D-144);
   - broń do ręki głównej: kamienny nóż — słabszy od tłuka, wolniej się zużywa; włócznia — z patyka, kamienia i sznura, mocniejsza od tłuka, szybciej się zużywa; nóż z kła — wytwarzany przepisem z kła;
   - odzież: czapka, kaftan i nogawice z włókna — na głowę, tułów i nogi, postać w nich wolniej się wychładza; kaftan ze skóry — cieplejszy niż kaftan z włókna; kaftan z futra — z futra, najcieplejszy z odzieży na tułów (pytanie Q10, część 2);
   - osłona: tarcza ze skóry — z patyków i skóry wilka, do drugiej ręki, mniejsze obrażenia od ciosu stworzenia, np. wilka; kory w grze nie ma (pytanie Q10, część 1);
   - łup z walki: skóra i kieł z pobitego wilka, futro z pobitego niedźwiedzia; skóra jest materiałem kaftana ze skóry i tarczy, kieł — noża z kła, futro — kaftana z futra.

   Jedzenie, opał, pochodnia i zioła nie pasują do żadnego miejsca wyposażenia (D-456: „An item whose data name no place fits no slot.”).
2. Liczby każdego nowego przedmiotu — sytość, minuty palenia i ciepło, leczenie, obrażenia, wytrzymałość (u odzieży w minutach noszenia, u tarczy w przyjętych ciosach, punkt 7), przepisy z minutami — ustala cykl jako wstępne, tak że skutek każdego przedmiotu jest zyskiem wobec tego, co gra dawała bez niego (pytanie Q3); testy symulacji sprawdzają ten skutek, a opis prośby o scalenie wypisuje przy każdym przedmiocie, co daje i co kosztuje. Zysk mierzy się cechą, którą nazywa linia przedmiotu w punkcie 1, wobec tego, co gra dawała w tej roli bez niego: suszone jagody — sytość na miejsce w plecaku wobec jagody; grzyby — czas jedzenia wobec jagody („je się je krócej”); szczapy — minuty palenia na miejsce w plecaku wobec patyka; pochodnia — minuty palenia i ciepło wobec patyka; okład — leczenie wobec opatrunku; kamienny nóż — wolniejsze zużycie wobec tłuka; włócznia — obrażenia wobec tłuka; nóż z kła — liczby wobec kamiennego noża; odzież — wolniejsze wychładzanie wobec ciała bez niej, kaftan ze skóry także wobec kaftana z włókna, a kaftan z futra także wobec kaftana ze skóry; tarcza — obrażenia od ciosu wobec ręki bez tarczy. Jak sumują się kawałki odzieży i czy tarcza zdejmuje stałą liczbę, czy część ciosu, to liczby tego punktu. Próg naprawy włóczni nie jest liczbą tego punktu: włócznia ma ten sam próg co tłuk, 10 straconych ciosów (punkt 6).

## What else you read

Foundation entries, by identifier with their current ranges (read each whole):

- D-387: `foundations/decisions.md:6766-6784`
- D-374: `foundations/decisions.md:7823-7834`
- D-293: `foundations/decisions.md:10146-10175`
- D-379: `foundations/decisions.md:7867-7924`
- mutation-test-selection: `foundations/invariants.md:618-626`
- node-test-selection: `foundations/invariants.md:598-606`
- function-and-file-size: `foundations/invariants.md:1428-1436`
- simulation: `foundations/part_map.md:34-65`
- build-tools: `foundations/part_map.md:91-126`

Files:

- `guidelines/coding.md` (whole)
- `guidelines/testing.md` (whole)
- `guidelines/coding-simulation-module.md` (whole)
- `guidelines/coding-content-data.md` (whole)
- `src/browser/view/item-target-pick.ts` (whole)

## Limits of this cycle

- Never run the product's full gate (`npm test` with no file): a full run waits for a start signal from outside this cycle, because it takes several gigabytes of memory. Run the focused checks of your section and what your method needs.
- Do not push, open a request or deploy.
- `.runs/base/` is the orchestrator's checkout of the base; do not touch it.
- Dependencies are installed in the worktree.

## Working copies

Your directory for working copies is `.runs/executor-12/` of the worktree. The rule, word for word:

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

Write your full report to `.runs/task-cycles/katalog-przedmiotow/reports/executor-12-report.md`, as your method gives it. That file is the input of the cycle's scripts (`.the-way/task-cycle/remarks_check.py` reads it), so write it as a file. Return your status, your commits, a one-line check result and the path of the report.

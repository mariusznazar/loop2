# Handoff — executor-19

You are the executor of slice 19 of one task cycle of the-way: variant "a slice, or the retry of a slice".
The person who requested the cycle delegated intermediate choices to the orchestrator; send
questions back to the orchestrator, never to a human.

- Worktree (your working directory, run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/change/SKILL.md — read it, and the files it names only when the step or variant that names them comes.
- Stage and boundary: make slice 19 alone, commit it, and return.
- Slice base: 563bf9310899c16ac0befff6568acba76b70d4cc
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md (the passages your slice needs are copied below). Plan: docs/task-cycles/wytwarzanie-rzemieslnika/plan.md (your section is copied below; do not open the plan). Spec: none.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-19-report.md. The report file is an input of the cycle's scripts (task-cycle/remarks_check.py reads it): write it as a file.
- Your directory for working copies: .runs/executor-19/
- cycle.md and the other files of the cycle's record directory are not yours to read, apart from those this handoff names.
- Read everything that the slice's *Read* below names; ranges of foundations/ were measured at the plan's base, so find an entry by its identifier where an earlier slice moved it.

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


## Answers of the cycle's step 4
- Trust boundary: yes — src/browser/sim/saved-game.ts and the carried-*.ts readers, assets/icons/**, /package-lock.json.
- Irreversible operation: no.

## Binding words of the human
- Node tests may run in the background without asking, one test run at a time. Do not run the full gate (`npm test` with no argument); CI on the request is the final gate. Long runs go through run_in_background.
- The deliberately-broken-code test (StrykerJS) does not start with the project's settings; its set of tests is chosen by hand.
- New decisions are numbered from D-560; lower numbers are taken by other branches.
- D-416, D-380, D-96, D-145, D-379 and D-199 are at the limit of 600 words.
- A new action looks in the scene like today's similar one.
- Before you commit, run `npx prettier --check` and `npx eslint` on the files you changed and fix what they report; CI runs both over the whole repository.
- If you change TypeScript under src/browser/, also run `npm test -- tests/sim/content-identifiers.test.mjs` and `npm test -- tests/sim/rules.test.mjs`: no file outside sim/data may name an item, skill, archetype or other content by identifier or word.
- One test run at a time. A browser may be opened, one at a time, only while at least 6 GB of memory is free; say in the report what that left unchecked.
- Other branches (a new scene, four defects from play) run beside this one; whoever merges later merges main. Do not merge or fetch yourself.
- Do not make a full `progression` measurement unless your slice asks for it.

## Your section of the plan (word for word)

### Slice 19 — the mode `progression` measures with the craftsman's things

- **Goal:** In the mode `progression` a program is measured, on every map after the meeting map, with the things of the craftsman's it names in its gear or on „Zabierz”, made from the stock brought out; the stock is gathered for their raw ingredients. On the meeting map and before it, today Zbocze, the instrument neither looks for them, nor makes them, nor gathers for them, and their place in the gear and on the list stays empty. `balance/craftwork.mjs` of slice 18 gives the four functions: which things these are, whether a map has them, the raw list, the making. The stock keeps what is brought out raw; the making comes after the stock runs and before the gear is put on. In a fed attempt the candidate's best program goes with its things too where the candidate stands after the meeting map. The comparison of a map with its opener takes the opener's own stock, so it goes without them where the opener is the meeting map or stands before it; the comparison of a wall with and without its thing takes the wall's stock in both rows (`comparisonOf`). The threads take the same functions, so one thread and many give one result. The failing tests come first: a wall after the meeting map measured with a tunic made of 2 wolf hides; the same program on the meeting map with an empty slot; a stock short of one ingredient; an opener's comparison without the things. Both copies of the balance skill say in the section „What a reference program names” how a thing of the craftsman's reaches a program, and stay identical.
- **Change:** `balance/stock.mjs` · `balance/character.mjs` · `balance/progression.mjs` · `balance/threads.mjs` · `tests/balance/progression-character.test.mjs` · `tests/balance/progression-feed.test.mjs` · `tests/balance/threads.test.mjs` · `.claude/skills/loop2-balance/SKILL.md` · `.agents/skills/loop2-balance/SKILL.md`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:282-563` from AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:78-83` To do, point 7 · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:517-517` Settlements to record, row 9 · `foundations/decisions.md:14313-14349` D-477 · `foundations/decisions.md:14289-14311` D-468 · `foundations/decisions.md:6727-6744` D-448 · `foundations/invariants.md:1477-1485` balance-instrument-repeatability · `foundations/invariants.md:1487-1495` balance-instrument-threads · `foundations/invariants.md:1457-1465` instrument-game-agreement · Foundation entries, rows 3, 18 and 19
- **Model:** same — the stock, its suppliers, the gear, the comparisons and the threads have to agree on when a thing exists
- **Risk:** none
- **Checks:** `npm test -- tests/balance/progression-character.test.mjs` · `npm test -- tests/balance/progression-feed.test.mjs` · `npm test -- tests/balance/progression.test.mjs` · `npm test -- tests/balance/threads.test.mjs` · `npm test -- tests/balance/craftwork.test.mjs` · `npm test -- tests/balance/pieces.test.mjs` · `git diff --no-index .claude/skills/loop2-balance/SKILL.md .agents/skills/loop2-balance/SKILL.md` prints nothing · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 18

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 9 — Przyrząd balansu robi wyroby rzemieślnika z zapasu wyniesionego z map przed mierzoną mapą, według przepisu, tylko te, które program wzorcowy nazywa w wyposażeniu albo na liście „Zabierz”, a egzemplarz dostaje liczby ze środka przedziału, jak u wytwórcy na pierwszym poziomie, bez gałęzi i bez losu. — D-477

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — D-438: the first sentence of its fourth paragraph, with its *Rationale* and *Rejected* — D-438
- Foundation entries, row 18 — D-477: how the instrument makes the craftsman's things, what the stock aims at, the meeting map; a new example in place of the club — D-477
- Foundation entries, row 19 — D-468: the words of its *Rationale* about the club of Martwa strefa — D-468

## Passages of the task your section reads (word for word)

### task.md lines 78-83

7. Przyrząd balansu w trybie `progression` mierzy każdą mapę stojącą w kolejności danych map za mapą spotkania rzemieślnika z przedmiotami, które rzemieślnik zrobi z łupu map przed nią, obok tego, co te mapy wyniosły (wpis D-438 z definicji).
   - **Jak powstaje wyrób.** Z zapasu wyniesionego z map przed mierzoną mapą przyrząd robi każdy przedmiot rzemieślnika, który program wzorcowy nazywa w wyposażeniu albo na liście „Zabierz”, według przepisu — zużywa składniki z tego zapasu, a bez składników przedmiotu nie ma. Egzemplarz dostaje liczby ze środka przedziału swojego rodzaju, jak u rzemieślnika na pierwszym poziomie, bez gałęzi i bez losu (Q8).
   - **Czego szuka zapas.** Zapas, który przyrząd wynosi dla takiego programu (D-477: „until the chest holds the list or the bound of stock runs is reached”), celuje w miejsce wyrobu w jego składniki według przepisów, rozwinięte aż do rzeczy, które nie są wyrobami rzemieślnika, i zsumowane: toporek to kamień, patyk i sznur, a sznur to 3 włókna (`src/browser/sim/data/items.ts`). Samego wyrobu zapas by nie zebrał, bo żadna mapa go nie kładzie, a żaden program maga już go nie robi (`balance/stock.mjs`, `ownItemsOf`).
   - **Mapa spotkania i mapy przed nią** mierzą się bez wyrobów rzemieślnika (wpis D-438): przyrząd ich na taką mapę nie szuka, nie robi i nie zbiera na nie składników, a miejsce wyposażenia i pozycja „Zabierz”, które je nazywały, zostają puste. Mapę spotkania przyrząd czyta z danych map, więc próbne przestawienie z punktu 9 przesuwa tę granicę samo.
   - **Porównanie mapy z mapą, która ją otwiera** (D-448): postać jest na obu ta sama i bierze zapas mapy otwierającej. Gdy mapą otwierającą jest mapa spotkania albo mapa przed nią, porównanie idzie więc bez wyrobów rzemieślnika, choć własny pomiar otwieranej mapy je ma. Przy spotkaniu na Zboczu dotyczy to Zbocza — grani i Zbocza II, które otwiera Zbocze, oraz Lasu — matecznika, Lasu — jaru i Lasu — watahy II, które otwiera Las — wataha.
   - **Porównanie ściany z rzeczą i bez niej** (D-468): oba wiersze biorą zapas tak samo jak własny pomiar ściany (`comparisonOf` w `balance/progression.mjs`), więc za mapą spotkania z wyrobami rzemieślnika, a na niej i przed nią bez nich.

### task.md lines 517-517

| 9 | Przyrząd balansu robi wyroby rzemieślnika z zapasu wyniesionego z map przed mierzoną mapą, według przepisu, tylko te, które program wzorcowy nazywa w wyposażeniu albo na liście „Zabierz”, a egzemplarz dostaje liczby ze środka przedziału, jak u wytwórcy na pierwszym poziomie, bez gałęzi i bez losu. | sentence of D-477 | Q8, z *Not chosen* | cykl losowałby liczby egzemplarzy z ziarna pomiaru albo budował w przyrządzie postać rzemieślnika z programami |


# Handoff — executor-40

You are the executor of slice 40 of one task cycle of the-way: variant "a slice, or the retry of a slice".
The person who requested the cycle delegated intermediate choices to the orchestrator; send
questions back to the orchestrator, never to a human.

- Worktree (your working directory, run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/change/SKILL.md — read it, and the files it names only when the step or variant that names them comes.
- Stage and boundary: make slice 40 alone, commit it, and return.
- Slice base: 634d0a95a6bceafe558401fd9d1f13b77d7f65db
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md (the passages your slice needs are copied below). Plan: docs/task-cycles/wytwarzanie-rzemieslnika/plan.md (your section is copied below; do not open the plan). Spec: none.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-40-report.md. The report file is an input of the cycle's scripts (task-cycle/remarks_check.py reads it): write it as a file.
- Your directory for working copies: .runs/executor-40/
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
- Memory is short: one test run at a time; Node tests with at most 3 processes (`--test-concurrency=3` for every `node --test` run), the same tests as otherwise; before a full set of tests check the free memory and under 6 GB wait in the background, checking every minute; a background command killed for lack of memory is not a failed test: run it again later. A browser may be opened, one at a time, only while at least 6 GB is free; say in the report what that left unchecked.
- Every file you read or edit for this slice lies under  ; a path under src or tests is the main checkout and must never be edited.
- Another branch starts from this one: never rewrite a commit (no rebase, no amend, no reset below your slice base); correct with new commits. Do not change src/browser/sim/combat.ts, combat-spells.ts or combat-line.ts; if your slice needs one of them, return and say so.
- Other branches (a new scene, four defects from play) run beside this one; whoever merges later merges main. Do not merge or fetch yourself.
- Do not make a full `progression` measurement unless your slice asks for it.

## Your section of the plan (word for word)

### Slice 40 — every map passes one full `progression` measurement

- **Goal:** **The last slice: before it the orchestrator writes to the human's deputy and waits for the start signal.** One full run of `progression`, every map, seed and reference program as by default, in the background, one run at a time, shows every map passing every condition: each „Can be solved” and „Harder than the opener” `yes` and no map named under the second table (D-438, D-448, D-488). The planner's basis for the time is the balance skill: about 6 minutes 36 seconds for one full run on this machine. The craftsman stands on Zbocze (`src/browser/sim/data/maps.ts`). Where every map passes, nothing changes. Where one fails, in this order: (1) once, the figure of the craftsman moves in the data from Zbocze to „Las — głębiej”, never to another map, and the full run is repeated. It stays there when at least one failure goes and none new comes; it returns to Zbocze when none goes; when some go and new ones come, the slice stops with both tables. (2) For the failures that remain, only the lists „Zabierz” and „Wynieś” of the programs this task changed may change, by the smallest change; no number of a map, no other reference program and no rule „Wyrzuć — skóra wilka”. The other numbers the task brings do not reach the measurement and are not tried. Where that does not suffice, the slice stops and returns the tables with the question. If the craftsman's map is no longer Zbocze at the end, the slice stops too, with the table and the question about the flint of stone: keep it, a recipe of sticks and fibre with the same name, or that recipe with a new name. After a move the test of the meeting's map and its comment follow the data. The report gives the tables without the contents of the programs (D-428), the command, the time and the commit, for the merge request.
- **Change:** `src/browser/sim/data/maps.ts` · `tests/sim/reference-programs.mjs` · `tests/sim/archetype-meeting.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:282-563` from AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:96-104` To do, point 8, the full measurement, and point 9 · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:67-67` To do, point 4, the question about the recipe · `foundations/decisions.md:6706-6725` D-438 · `foundations/decisions.md:6727-6744` D-448 · `foundations/decisions.md:14364-14379` D-488 · `foundations/decisions.md:14257-14272` D-428 · `foundations/decisions.md:9285-9298` D-542 · `.claude/skills/loop2-balance/SKILL.md` · `guidelines/coding-balance-instrument.md`
- **Model:** same — a failed map needs a judgement within the task's rules, and most ways end in a stop
- **Risk:** none
- **Checks:** the full `progression` by the balance skill, in the background · `npm test -- tests/sim/archetype-meeting.test.mjs` · `npm test -- tests/balance/progression-character.test.mjs` where data changed
- **Depends on:** Slice 39 · Slice 20 · the start signal through the orchestrator

## Passages of the task your section reads (word for word)

### task.md lines 96-104

   **Pełny pomiar i naprawa.** Przed scaleniem cykl robi jeden pełny pomiar `progression`, w którym każda mapa spełnia każdy warunek (D-438, D-448, D-488), i pokazuje tabele bez treści programów w opisie prośby o scalenie (D-428; `AGENTS.md` loop2 i sekcja „Changes that need a full measurement before the merge” w `.claude/skills/loop2-balance/SKILL.md`: pełnego pomiaru wymaga zmiana programów wzorcowych, krzywych wprawy, rzędów i cen gałęzi — to zadanie zmienia je wszystkie). Gdy mapa oblewa, najpierw działa reguła mapy spotkania z punktu 9. Porażki, które po niej zostają, cykl naprawia, zmieniając najpierw liczby, które wnosi to zadanie, najmniejszą zmianą, w granicach udziału z Q6.2, i mówi o tym w opisie prośby o scalenie; gdy to nie wystarcza, zatrzymuje się w zablokowanej prośbie i pyta człowieka. Liczb map nie rusza, a programów wzorcowych — poza tym, co zmienia samo zadanie (Q12).
   - „Liczby, które wnosi zadanie” to progi, ceny i gałęzie drzew rzemieślnika i to, skąd zmieniane programy wzorcowe biorą jego wyroby, a także czas wytworzenia krzesiwa, liczba sztuk każdej rzeczy jego przepisu i liczba jego użyć, oraz liczby dwóch nowych czynności z punktu 12 — 10 użyć i 1 kamień „Naostrz”, 120 minut i 2 włókna „Załataj”, 10 minut każdej z nich (Q13.1). Nie należą do nich rzeczy, z których krzesiwo się robi (Q3), ani to, jak przyrząd robi wyroby rzemieślnika (Q8) — porażka, która bierze się z jednej z tych odpowiedzi, zatrzymuje cykl (Q12).
   - Z tych liczb pomiar widzi tylko listy „Zabierz” i „Wynieś” zmienianych programów: wyroby powstają bez gałęzi (Q8), a krzesiwa, „Naostrz” ani „Załataj” żaden program wzorcowy nie używa. Gdy zmiana list nie wystarcza, cykl nie próbuje pozostałych liczb, tylko staje i pyta.
9. Mapa spotkania rzemieślnika, Zbocze, którą tymczasowo wybrało zadanie 4 (jego Q3 a), zostaje albo rzemieślnik zostaje przestawiony według reguły z Q7 (7.1 a):
   - Cykl mierzy z rzemieślnikiem na Zboczu; gdy każda mapa przechodzi pomiar (D-438, D-448, D-488), mapa zostaje.
   - Gdy któraś oblewa, cykl próbnie przestawia rzemieślnika o mapę wcześniej na drodze do Zbocza — grani, czyli na Las — głębiej, i robi pełny pomiar jeszcze raz. Dalej nie przestawia: nigdy na „pierwsze mapy”, Skraj lasu i Las (7.2 a), ani na mapę spoza drogi. Ponowny pomiar musi być pełny, bo przyrząd mierzy każdą mapę z wprawą i zapasem, które dają najlepsze programy map przed nią (`balance/progression.mjs`, komentarz na początku pliku; `balance/stock.mjs`), więc przestawienie może zmienić wynik każdej mapy dalej.
   - Przestawienie zostaje, gdy znika choć jedna porażka, a nie przychodzi żadna nowa, a cykl opisuje je w prośbie o scalenie. Gdy nie znika żadna, rzemieślnik wraca na Zbocze. Gdy jedne porażki znikają, a przychodzą nowe, cykl zatrzymuje się w zablokowanej prośbie o scalenie z tabelami obu pomiarów i pyta człowieka.
   - Porażki, których przestawienie nie usunęło albo nie mogło usunąć, idą do reguły naprawy z punktu 8; gdy tam cykl stanie i zapyta, przestawienie na mapę, którą wpis o spotkaniu odrzuca, wraca do definicji (WAY-118).
   - Szczeble mapy spotkania nie stawiają rzemieślnika (zadanie 4, punkt 4 *To do*), więc po przestawieniu nie stawiają go też Las — głębiej II, III i IV, które biorą resztę mapy od mapy, która je otwiera. Zbocze stoi wtedy już za mapą spotkania, więc jego program może odzyskać nosidło, ze skór z wyrębu, ale nie toporek, bo kamień leży dopiero na Zboczu.

### task.md lines 67-67

   - gdy mapą spotkania rzemieślnika po pomiarze z punktu 9 nie jest Zbocze, cykl zatrzymuje się w zablokowanej prośbie o scalenie z tabelą pomiaru i pyta człowieka: zostać przy krzesiwie z kamienia, przejść na przepis z patyków i włókna (np. 2 patyki i 1 włókno, odsłaniany pierwszym zebranym włóknem) z nazwą „krzesiwo”, czy na ten przepis z nową nazwą — ta ostatnia wraca do definicji i jej ponownego zatwierdzenia gotowości (WAY-118), zanim cykl pójdzie dalej (Q3).


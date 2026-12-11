# Handoff: executor of slice 16

You are a stage agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; no go-ahead you get is that person's approval.

## Where you work

- Worktree (work from its root): `the task's worktree`
- Branch `task/specjalizacja-w-drzewach`; your slice starts at its present head. Dependencies are installed (`npm ci`).
- Your directory for working copies: `.runs/executor-16/`
- Your report: `.runs/task-cycles/specjalizacja-w-drzewach/reports/executor-16-report.md`. This file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it. If the write is refused, return the whole report as your answer.

## Your stage

Make slice 16 of the plan. Method: `.the-way/task-cycle/change/SKILL.md`, read whole, in the variant "a slice, or the retry of a slice"; a file it names, only when the step that names it comes. Boundary: this slice and nothing more; commit your work by path in this repository's commit style and leave the worktree clean. Questions go to the orchestrator, never to the human.

`cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read, beyond those this handoff names.

## Rules of the cycle for your run

- Every path you edit lies under the worktree above; the main checkout `the repository's main checkout` outside `.runs/worktrees/` is another session's. Every scratch file stands in your directory for working copies.
- Write your report file yourself at the path above: the cycle's scripts read it, which is the case a general note against report files leaves open.
- A new test file under `tests/sim/` is registered in `stryker.config.json`, `tap.testFiles`. Before you commit, run `npx prettier --check` on every file you changed, `npm test -- tests/quality/test_quality_invariants.py` and, where you add a test file, `npm test -- tests/quality/test_mutation_test_selection.py`.
- Read what your *Read* names before you change code. `foundation_check.py` reads only files git tracks: run it after staging a new file.

- Do not run the product's full gate (`npm test` with no file): the orchestrator holds it back until a start signal. This holds back the full gate alone — not the focused tests (`npm test -- <file>`), not your walk through the running game.
- Your report holds each check with its command and exit code, for each failing test its result on your slice's base, your own-work check, **Other places that state what changed**, **Unread material** and **Searches not found or unclear** (each `none` where nothing), as your method gives them. Return your status, your commits, a one-line check result and the report's path.

## Notes of the orchestrator for this slice

- Done before you: slices 1-15 (head `05ab1461`); `foundation_check.py` reports no error.
- The full measurement takes about 7 minutes on this computer when nothing else runs (the balance skill, *Timing*). Run it as the skill gives, with `--out` under your reports directory (`.runs/task-cycles/specjalizacja-w-drzewach/reports/executor-16-progression.md`), in the background if your tool allows, and wait for it; note its time. Run no test beside it.
- Put into your report the two tables of the measurement as the instrument writes them, and the few sentences in Polish the request must hold (what the measurement does not check, every number changed or that none was).
- If you change any number, say so first in your report: the foundation entry that holds it must follow, and the orchestrator handles it.
- Give your editing tools paths that contain `.runs/worktrees/specjalizacja-w-drzewach`; before you return run `git -C the repository's main checkout status --short`, which must print nothing of yours.
- Your report has a section headed "Own-work check".

## Your section of the plan (word for word)

### Slice 16 — the full measurement, the balance skill's rule and the instructions

- **Goal:** One full run of the balance instrument's mode `progression` (every map, seeds 1-500) on the
  finished data passes every condition. Where a map fails, change first the numbers this task brings
  (thresholds, prices, branches, their tiers), by the smallest change, within 63-71 % of each deepened
  tree; never a map's numbers or a reference program; where that does not suffice, stop and report the
  question to the human. A changed number is changed in the data, in the tests that hold it and named in
  the report, together with the entry that must follow; after a change of the numbers of „Walka bronią
  jednoręczną”, „Unik przed ciosem” or a creature, run the computation of Slice 5 again. Both copies of
  the skill of the balance instrument, byte for byte equal, get in „Changes that need a full measurement
  before the merge” the rule of Foundation entries, row 14, with no name of the project, a task or a
  question and no example of task 5: where a map fails the measurement, follow first the rule for such
  failures that the task's own document accepted; without one, or where it does not suffice, change first
  the numbers the task brings, also those of a map the task itself adds or changes, by the smallest change,
  and say so in the request for the merge; where that does not suffice, stop in a blocked request and ask
  the human; never the numbers of a map the task does not change, nor a reference program beyond what the
  task itself changes. The first sentence of that section and the sentence of `AGENTS.md` that sends to it
  name the tiers of the branches beside the curves and prices. Run the foundation check clean. Report for
  the request: the two tables of the measurement, that it does not check the numbers of „Parowanie”,
  „Podcięcie” and „Kontra” (the character it builds does not reach their tiers, and the reference programs
  do not dodge and kick only at the end of a fight), and every number changed.
  The sentences of `AGENTS.md` and of both copies of the balance skill that send to D-379 for the curves of practice and the prices now also name D-495 (curves), D-496 (tiers), D-497 and D-498 (prices of new branches).
- **Change:** `.claude/skills/loop2-balance/SKILL.md` · `.agents/skills/loop2-balance/SKILL.md` ·
  `AGENTS.md` · `src/browser/sim/data/skills.ts`
- **Read:** `.runs/task-cycles/specjalizacja-w-drzewach/task.md:105-105` To do ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:170-175` Questions to settle, Q9 ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:213-218` Context ·
  `.runs/task-cycles/specjalizacja-w-drzewach/task.md:314-314` Settlements to record ·
  Foundation entries, row 5 · `foundations/decisions.md:6269-6321` D-438; D-448; D-449 ·
  `foundations/decisions.md:13672-13688` D-488 · `foundations/invariants.md:1438-1467` instrument-game-agreement; balance instrument ·
  `foundations/part_map.md:129-159` balance-tools; agent-workflow · `guidelines/coding.md` ·
  `guidelines/coding-content-data.md` · `guidelines/testing.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run --silent balance -- progression`, its flags as the skill gives, with the full seeds and a
  file of `--out` under `.runs/` · `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` ·
  `npm test -- tests/balance/progression.test.mjs` · `npm test -- tests/balance/campaign.test.mjs` ·
  `npm test -- tests/balance/overlay.test.mjs` · `python -B .the-way/instruction-files/check_instructions.py` ·
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 15

Rows of the task's *Settlements to record* that the section above names:
- row 7 — Gdy po zmianie, która wymaga pełnego pomiaru przed scaleniem, mapa nie przejdzie tego pomiaru, cykl idzie najpierw za regułą na takie porażki, którą zadanie ma przyjętą w swoim dokumencie (np. przestawienie spotkania rzemieślnika na inną mapę w zadaniu 5, jego Q7, punkt 7.1 a); bez takiej reguły albo gdy ona nie wystarcza, zmienia najpierw liczby, które wnosi zadanie — także liczby mapy, którą zadanie samo dodaje albo zmienia — najmniejszą zmianą, i mówi o tym w opisie prośby o scalenie; gdy to nie wystarcza, zatrzymuje się w zablokowanej prośbie i pyta człowieka. Liczb mapy, której zadanie samo nie zmienia, nie rusza, a programów wzorcowych — poza tym, co zmienia samo zadanie. Reguła wiąże każdą taką zmianę, także po Projekcie 3. — entry: skill text, no foundation entry (this slice writes it)
- row 8 — Treść czternastu pogłębionych drzew i rzędy „Wytwarzania prostych narzędzi” — progi, rzędy, gałęzie, stopnie, ceny i skutki, z czterema nowymi rodzajami skutku — jak w punkcie 1 *To do*, a liczby „Kontry” i „Zwinnego odskoku” takie, jakie dobierze cykl według punktu 14. — entries: D-379, D-495, D-496, D-497, D-498

## Foundation entries as they stand now

The ranges of the plan's *Read* were taken before the foundation step; these current ranges hold. Read each entry whole.

- D-438: `foundations/decisions.md:6277-6295`
- D-448: `foundations/decisions.md:6296-6314`
- D-449: `foundations/decisions.md:6315-6329`
- D-488: `foundations/decisions.md:13808-13824`
- D-379: `foundations/decisions.md:7992-8054`
- D-495: `foundations/decisions.md:8173-8191`
- D-496: `foundations/decisions.md:8192-8207`
- D-497: `foundations/decisions.md:8208-8224`
- D-498: `foundations/decisions.md:8225-8239`

The rows of the plan's *Foundation entries* your section names:

- Foundation entries, row 5: D-379, D-495, D-496, D-497, D-498 (D-379 split: effects and prices of today's and six new branches; curves; tier levels; cheaper spells; „Parowanie”, „Podcięcie”, „Kontra”)
- Foundation entries, row 14: no foundation entry: skill text

The other entries of your *Read* (invariants, part map, glossary entries not listed here) stand where the plan says.

## Passages of the task and the spec your *Read* names (word for word)

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:105-105`

12. Po zmianie progów, rzędów, gałęzi i cen cykl robi jeden pełny pomiar trybem `progression` przyrządu balansu, w którym każda mapa gry spełnia każdy warunek (`AGENTS.md` repozytorium i `.claude/skills/loop2-balance/SKILL.md`, sekcja „Changes that need a full measurement before the merge”; D-438, D-448, D-488), i pokazuje jego wynik w opisie prośby o scalenie. Liczby dzisiejszych gałęzi zmieniają się tylko tam, gdzie wymaga tego pogłębienie — rząd, cena — i tam, gdzie punkt 14 dobiera liczby „Zwinnego odskoku”, a wyważenia gałęzi, które podnoszą wynik niezmienionego programu, zadanie nie robi (Q5). Gdy mapa nie przejdzie pomiaru, cykl zmienia najpierw liczby, które wnosi to zadanie — progi, ceny, gałęzie i ich rzędy — najmniejszą zmianą, w granicach udziału z Q2, i mówi o tym w opisie prośby o scalenie; gdy to nie wystarcza, zatrzymuje się w zablokowanej prośbie i pyta człowieka; liczb map i programów wzorcowych nie rusza (Q9). Opis prośby mówi też wprost, że pełny pomiar nie sprawdza liczb „Parowania”, „Podcięcia” i „Kontry”: postać, którą przyrząd buduje, nie dochodzi do ich rzędów, a programy wzorcowe nie odskakują i kopią tylko na końcu walki (Q11, warunek człowieka przy 11.3 a); liczby „Kontry” i „Zwinnego odskoku” sprawdza zamiast pomiaru rachunek walki z punktu 14.

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:170-175`

- Q9. Co cykl zmienia, gdy po jego zmianie mapa nie przejdzie pełnego pomiaru? (Pytanie wspólne z zadaniem 5, kanoniczne w rozmowie tego zadania; zadanie 5 ma je jako swoje Q12, dla porażek, które zostają po regule przestawienia spotkania rzemieślnika z jego Q7, odpowiedzianej tam drogą 7.1 a.)
  - Answer: a — cykl zmienia najpierw liczby, które wnosi zadanie — w zadaniu 2 progi, ceny, gałęzie i ich rzędy — najmniejszą zmianą, w granicach odpowiedzi na Q2, i mówi o tym w opisie prośby o scalenie; gdy to nie wystarcza, zatrzymuje się w zablokowanej prośbie i pyta człowieka. Liczb map nie rusza, a programów wzorcowych — poza tym, co zmienia samo zadanie (zadanie 2 programów wzorcowych nie zmienia). Koszt: czasem kilka pomiarów zamiast jednego.
  - Not chosen:
    - b) jak a, ale cykl może też zmienić program wzorcowy mapy albo liczby mapy, które nie są wymaganiem gry — mapa zmienia się pod drzewa, a zmiana jednej mapy przesuwa porównania z mapami, które ona otwiera (D-448), więc pomiarów może być więcej; cofnięcie później średnie.
    - c) przy pierwszej porażce cykl staje w zablokowanej prośbie i pyta, nic nie zmieniając sam — każda porażka to tura człowieka, nawet gdy wystarczyłoby przesunąć jedną gałąź o rząd niżej.
  - Source: human — doradca dnia w imieniu Mariusza, 2026-12-10, odpowiedź na pakiet rundy 1, pozycja „T2 Q9”, rekomendacja a.

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:213-218`

- Przyrząd balansu kupuje postaci budowanej dla mapy tylko gałęzie, które otwierają czynność reguł jej programu wzorcowego, i gałęzie bierne, które ten program nazywa, przez tę samą funkcję gry `buyBranch`, w kolejności danych gałęzi, „as far as the practice goes” (`balance/character.mjs`, `skillsFor`; D-438), więc reguła rzędów działa w pomiarze bez osobnej zmiany przyrządu.
- Pomiar trybem `progression` przy 432adf8d (500 ziaren, 29 map, zrobiony w doprecyzowaniu, wynik poza repozytorium): każda mapa przechodzi każdy warunek; postać zbudowana dla mapy kupuje „Obchód” od Lasu — głębiej III, przy 176 wprawy zbierania (poziom 4), „Mocniejszą iskrę” w trzech stopniach od Lasu — wyrębu, przy 80 wprawy Iskry (poziom 4), „Czysty płomień” na Pustkowiu, przy 58 wprawy Płomyka (poziom 4), „Dłuższą otulinę” w dwóch stopniach na Pustkowiu, przy 21 wprawy Otuliny (poziom 3), „Tańszą otulinę” w jednym stopniu i „Drugą skórę” od Zbocza — grani, przy 39 wprawy Otuliny (poziom 4), a „Ucisk” od Lasu — matecznika, przy 11 wprawy opatrywania (poziom 2); najwyższa wprawa Otuliny, jaką przyrząd buduje postaci, to 74 (Las — wataha III).
- Program wzorcowy Lasu — matecznika używa „Ucisk”, który postać zbudowana dla tej mapy kupuje za 1 punkt przy 11 wprawy „Opatrywanie małych ran”, przy progu 10 (D-488, *Rationale*); przesunięcie tego progu albo tej gałęzi wyżej bez zmiany programu oblewa warunek D-488. Gałąź bierna postawiona za wysoko nie oblewa mapy od razu, ale przyrząd jej nie kupi i zmierzy mapę bez niej; na Pustkowiu program z „Czystym płomieniem” rozwiązał 94,6 % przejść, a bez tej gałęzi program z „Otul” jedno z 500, a program z drewnem żadnego (D-438, *Rejected*).
- Postać, którą przyrząd buduje dla ostatniej mapy drabiny (Las — wataha III), ma w tym pomiarze, z samych pierwszych rozwiązań map, bez pętli zarobkowej, wprawę: eksploracja 96, zbieranie 602, ognisko 9, jedzenie 372, Płomyk 72, walka 64, kopanie 0, unik 0, opatrywanie 37, narzędzia 14, Otulina 74, Iskra 178, Podmuch 5, Wyczucie 0, Odnowa 0; nowe górne rzędy z punktu 1 *To do* osiąga więc tylko w Zbieraniu, Jedzeniu, Płomyku i Iskrze, a resztę odblokowuje wprawa z pętli zarobkowej albo z dłuższego grania.
- Nowy próg Otuliny 80 stoi powyżej wprawy 74: przy niższym progu postać zbudowana dla późnych map dostałaby punkt więcej, kupiłaby drugi stopień „Tańszej otuliny” i zmieniłby się wynik programu Pustkowia z „Otul”, jedynego programu wzorcowego, który tej gałęzi potrzebuje (`REFERENCE_PROGRAM_NEEDS` w `tests/sim/reference-programs.mjs`). 74 to wprawa przy 432adf8d, a zadanie 1 (wprawa za mapę dla postaci, w cyklu) zmienia, kto dostaje wprawę, więc zapas może zniknąć; pokaże to pełny pomiar, a cykl przesunie próg wyżej (Q9).
- Że pomiar po zmianie wyjdzie jak dziś, przewidział agent doprecyzowujący, nie zmierzył: krytyka pakietu przeliczyła regułę kupna przyrządu na każdej mapie i każdym programie wzorcowym z rzędami z punktu 1 i nie znalazła różnicy w kupionych gałęziach; sprawdza to dopiero pełny pomiar cyklu.

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:314-314`

| 7 | Gdy po zmianie, która wymaga pełnego pomiaru przed scaleniem, mapa nie przejdzie tego pomiaru, cykl idzie najpierw za regułą na takie porażki, którą zadanie ma przyjętą w swoim dokumencie (np. przestawienie spotkania rzemieślnika na inną mapę w zadaniu 5, jego Q7, punkt 7.1 a); bez takiej reguły albo gdy ona nie wystarcza, zmienia najpierw liczby, które wnosi zadanie — także liczby mapy, którą zadanie samo dodaje albo zmienia — najmniejszą zmianą, i mówi o tym w opisie prośby o scalenie; gdy to nie wystarcza, zatrzymuje się w zablokowanej prośbie i pyta człowieka. Liczb mapy, której zadanie samo nie zmienia, nie rusza, a programów wzorcowych — poza tym, co zmienia samo zadanie. Reguła wiąże każdą taką zmianę, także po Projekcie 3. | skill or instruction file: `.claude/skills/loop2-balance/SKILL.md` i jego kopia `.agents/skills/loop2-balance/SKILL.md`, sekcja „Changes that need a full measurement before the merge” | Q9 w *Questions to settle* (odpowiedź dla zadań 2 i 5); rozciągnięcie na każdą późniejszą zmianę wyprowadził agent doprecyzowujący, a przyjął człowiek — doradca dnia w imieniu Mariusza, 2026-12-10, odpowiedź na pakiet `tasks-2-6-package.md`: „T2 wiersz 7 przyjęty.” | bez reguły pytanie musi paść od nowa w doprecyzowaniu każdego zadania, które zmienia drzewa, przedmioty albo mapy — w tym projekcie zadań 7, 8, 9 i 10; zadanie, w którego doprecyzowaniu nie padnie, także po tym projekcie, zostawia wybór cyklowi: przestroić mapę już w grze, zmienić program wzorcowy albo stanąć |

## Working copies (word for word from the cycle)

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

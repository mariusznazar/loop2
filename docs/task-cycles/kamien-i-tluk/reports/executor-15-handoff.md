# Handoff - executor of Slice 15 (stage `make-change`)

**Your stage and variant.** The executor of a slice: under `.the-way/task-cycle/change/SKILL.md` (`make-change`), the variant row “a slice, or the retry of a slice”. Read that `SKILL.md` whole; a file it names (`task-cycle/change/slice.md` among them) when the step that names it comes. Your boundary: Slice 15 of the plan, nothing else; the slices before it are committed on the branch, the slices after it are not yours.

**Your slice's base:** `d532a9eb1aee9f28062cd9aedd2c909e6761b840` (the head of the branch when you were dispatched; your range starts there). Commit on the branch `task/kamien-i-tluk`, each commit by path (`git add <path>...`, never `git add -A`, `git add .` or `git commit -a`), English messages of the form the repository's log uses (`type: :emoji: what and why`, as `git log --oneline -10` shows). Never push.

**Model class asked:** same as the orchestrator (sonnet)

**Your directory for working copies:** `.runs/executor-15/`. **Your report path:** `.runs/task-cycles/kamien-i-tluk/reports/executor-15-report.md`.

**Where the foundation stands.** The foundation entries of this task were written before Slice 1 (commits `3b95cc34`, `14b879ea`, `dea58c3d`); a decision named below is read as it stands now. Line ranges of the plan's *Read* into `foundations/decisions.md` are given again below as they stand now; ranges into test files and code may have moved by a few lines (the foundation step and earlier slices edited them): find a passage by its content where the numbers differ, and the current numbers hold. The tests a slice leaves failing and the foundation step's note on the `decision:` lines of tests are in the slice's *Goal*; the handoff lists no failing test of its own - the executor measures each test that fails for its slice on the slice's base, as `slice.md` gives.

## The slice, word for word from `plan.md`

### Slice 15 — „Napraw — {rzecz}”: the repair with rope that the branch „Naprawa” opens

- **Goal:** a new ordinary action, `repair`, labelled „Napraw”, with the icon `auto-repair`, in the group „Wytwarzanie” right after „Wytwórz” (its place in `ACTIONS`), lasting 10 game minutes, revealed together with the tree „Wytwarzanie prostych narzędzi” as „Ucisk” is with its tree, opened by the branch „Naprawa” of that tree (price 3, a branch that is no number); „Napraw — Tłuk” grows the tree. Its targets are the items whose row carries the mark of the repair with rope — the club alone: one rope used, 10 blows given back, carried out only once 10 blows are lost. It acts on the piece in the main hand and takes none from the backpack into an empty hand. Its refusals, in this order (D-380 as rewritten): another item in the main hand, „w ręku: {rzecz}”; an empty hand, „w ręku: nic”; a piece that lost fewer blows, „za małe zużycie: {n} z 10 ciosów”, {n} the blows lost; no rope, „brakuje 1 × sznur”; in the minutes of an attack, „trwa walka”, as every ordinary action. When it ends it uses one rope and lowers the count of the hand's kind by 10 (`wear.ts`). `actionPrice` gives it the price of its target, one rope (D-363). The program check accepts it only with such a target, and the test of `program-closed-lists` lists the kind. Cases first, appended to `tests/sim/actions.test.mjs`: each refusal and its order; the effect; no refill of an empty hand; the price; the branch opening the action to its buyer alone; the pair growing the tree; the action revealed with the tree.
- **Change:** `src/browser/sim/data/actions.ts` · `src/browser/sim/data/items.ts` · `src/browser/sim/data/skills.ts` · `src/browser/sim/types.ts` · `src/browser/sim/program.ts` · `src/browser/sim/programs.ts` · `src/browser/sim/run.ts` · `src/browser/sim/wear.ts` · `tests/sim/actions.test.mjs` · `tests/invariants/test_program_closed_lists.py`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` ·
  `foundations/part_map.md:34-65` simulation ·
  `foundations/decisions.md:7123-7142` D-145 · `foundations/decisions.md:8465-8482` D-380 · `foundations/decisions.md:10451-10466` D-363 · `foundations/decisions.md:10110-10137` D-290 · `foundations/decisions.md:7497-7511` D-197 · `foundations/decisions.md:10348-10386` D-309 · `foundations/decisions.md:12950-12961` D-457 · `foundations/decisions.md:7473-7495` D-196 ·
  `foundations/invariants.md:364-373` program-closed-lists ·
  `.runs/task-cycles/kamien-i-tluk/task-frozen.md:36-36` To do 8 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:76-82` Q2 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:141-146` Q10 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:157-163` Q13 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:255-255` Settlements to record, row 2 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:267-267` row 14 · `.runs/task-cycles/kamien-i-tluk/task-frozen.md:272-272` row 23 ·
  `src/browser/sim/action-targets.ts` · `src/browser/sim/programs.ts:181-232` checkAction
- **Model:** same — a new action with an order of refusals and an effect on the counts.
- **Risk:** none
- **Checks:** `npm test -- tests/sim/actions.test.mjs` (its new cases written first) · `npm test -- tests/invariants/test_program_closed_lists.py` · `npm test -- tests/sim/rule-signs.test.mjs` · `npm test -- tests/sim/weapon-wear.test.mjs` · `npm test -- tests/sim/skills.test.mjs` · `npm run typecheck` · `node tests/quality/eslint-size-rules.mjs` · `npx eslint` and `npx prettier --check` on the changed `.ts` and `.mjs` files · `npm test -- tests/quality/test_quality_invariants.py`
- **Depends on:** Slice 14 · Slice 2 · Foundation entries D-145, D-380, D-290, D-363, D-379, D-121

## Passages of the task the *Read* names (word for word from `task-frozen.md`)

### task-frozen.md lines 36-36

8. Tłuk naprawia się sznurem (pytania Q2, Q10 i Q13): gałąź „Naprawa” nowego drzewa otwiera czynność „Napraw — {rzecz}” z ikoną `auto-repair`, tak jak gałąź Ucisk otwiera „Ucisk”. Jej celami są przedmioty, którym dane gry dają znak naprawy sznurem — dziś sam tłuk; patyk znaku nie ma. Naprawa działa poza walką, naprawia przedmiot w ręce głównej, zużywa jeden sznur z plecaka, trwa 10 minut gry i cofa 10 ciosów zużycia; nie wykonuje się, dopóki tłuk nie stracił co najmniej 10 ciosów. Przy pustej ręce naprawa się nie wykonuje i nie bierze tłuka z plecaka, inaczej niż cios (D-457 zostaje bez zmiany). Powody, którymi reguła mówi, czemu naprawa się nie wykonuje (D-380; pytanie Q13): „w ręku: {rzecz}” przy innej broni w ręce głównej, np. „w ręku: patyk”; „w ręku: nic” przy pustej ręce; „za małe zużycie: {n} z 10 ciosów” przy przedmiocie, który stracił mniej niż 10 ciosów, {n} to ciosy stracone, np. „za małe zużycie: 3 z 10 ciosów”; brak sznura w plecaku — „brakuje 1 × sznur”; w minutach napaści — „trwa walka” (D-309). Kolejność: ręka, zużycie, brak sznura — powody o stanie rzeczy przed brakiem w plecaku (D-380). Cenę naprawy, jeden sznur, gracz czyta przy celu w wyborze celu, a komórka „Napraw” w wyborze czynności ceny nie ma, jak przy „Wytwórz”, „Opatrz” i „Ucisk” (D-363). Stoi w wyborze czynności w grupie „Wytwarzanie”, za „Wytwórz” (D-290; pytanie Q9, punkt 4); odkrywa się razem z drzewem, jak Ucisk (pytanie Q9, punkt 2).

### task-frozen.md lines 76-82

- Q2. Jak działa naprawa tłuka sznurem i ile naprawia?
  - Answer: Część 1: gałąź naprawy nowego drzewa prostych narzędzi (pytanie Q3) otwiera czynność naprawy z celem, tak jak gałąź Ucisk otwiera „Ucisk”, a gałąź Obchód — „Obchód”. Jej celami są przedmioty, którym dane gry dają znak naprawy sznurem — dziś sam tłuk. Patyk, który też się zużywa (pytanie S1), znaku nie ma: zbiera się go z ziemi, a sznur to trzy włókna, więc naprawa patyka kosztowałaby więcej niż nowy patyk. Naprawa działa poza walką, naprawia tłuk w ręce głównej i zużywa jeden sznur z plecaka. Słaby punkt podany przy drodze: postać, która nie kupi gałęzi, nie naprawi tłuka wcale, tylko zrobi nowy. Część 2 (liczby jako propozycja, nie źródło): jedna naprawa trwa 10 minut gry i cofa 10 ciosów zużycia; nie wykonuje się, dopóki tłuk nie stracił co najmniej 10 ciosów, więc reguła „Zawsze → naprawa tłuka” nie wydaje sznura na tłuk prawie cały. Słaby punkt podany przy drodze: próg „co najmniej 10 ciosów” to nowy powód odmowy z własnymi słowami, którego gracz musi się nauczyć. Słowo czynności, nazwę gałęzi, ikonę i jednostkę daje pytanie Q10.
  - Not chosen:
    - część 1 b) naprawa bez gałęzi: zwykła czynność, którą odsłania pierwszy wytworzony sznur — nowe drzewo ma wtedy same gałęzie liczbowe, wbrew zdaniu koncepcji „Każde drzewo powinno mieć co najmniej jedną gałąź, która nie jest liczbą”.
    - część 2 b) naprawa do pełna w 10 minut, która nie wykonuje się tylko przy tłuku niezużytym — reguła „Zawsze → naprawa tłuka” naprawia wtedy po każdej walce i wydaje sznur (trzy włókna) na kilka ciosów, a gracz nie ma warunku o zużyciu, którym by to powstrzymał.
    - część 2 c) inne liczby, które Mariusz poda.
  - Source: human — Mariusz, przez doradcę dnia w jego imieniu, 2026-11-29, pakiet rundy, pozycja 2 = pytanie Q2 rozmowy `.runs/project-refinement/kamien-i-tluk.md` repozytorium loop2 (tura 17): „2 część 1 a, część 2 a”. Żadne zatwierdzone źródło nie podaje mechanizmu ani liczb: definicja, pozycja 4; plan, wiersz 9; `szkielet_progresji_loop2.md`, wiersz 7 („tłuk z kamienia, patyka i sznura (sznur z włókna), naprawiany sznurem”).

### task-frozen.md lines 141-146

- Q10. Jak nazywa się naprawa sznurem, jej gałąź i ikona, gdy zadanie 12 wnosi też czar naprawy, i w jakiej jednostce gracz czyta zużycie i to, co cofa każda naprawa? (Pytanie kanoniczne rundy dla zadań 9 i 12.)
  - Answer: Naprawa sznurem zostaje „Napraw — {rzecz}”, z gałęzią „Naprawa” i ikoną `auto-repair`. Czar dostaje słowo „Odnów — {rzecz}”, drzewo „Rzucanie czaru Odnowa”, gałąź „Głębsza odnowa” i ikonę `glowing-hands` (game-icons.net, autor Lorc) — to wnosi zadanie 12. Obie naprawy liczą zużycie i to, co cofają, w ciosach. Pytanie stanęło, bo w zadaniu 12 czar naprawy wchodzi (jego pytanie Q1, droga a). Słaby punkt podany przy drodze: „gracz ma dwie czynności, które robią to samo z tym samym tłukiem pod dwoma różnymi czasownikami, „Napraw” i „Odnów”, i musi się nauczyć, że obie cofają zużycie; czar traci słowo, pod którym znała go stara gra”.
  - Not chosen:
    - a) czar zostaje przy słowie starej gry „Napraw — {rzecz}”, a naprawa sznurem dostaje słowo „Owiń — {rzecz}”, gałąź „Owijanie” i ikonę `knot` — zadanie 9 wybiera swojej czynności słowo z powodu czaru, który przyjdzie później; „Owiń — Tłuk” w regule nie mówi sam, że coś naprawia (tę drogę polecał wcześniej refiner tego zadania).
    - c) jedno słowo i jedna ikona dla obu — „Napraw — Tłuk” znaczy dwie różne czynności, które różni tylko grupa w wyborze czynności.
  - Source: human — Mariusz, przez doradcę dnia w jego imieniu, 2026-11-29, pakiet rundy, pozycja 22 = pytanie Q10 rozmowy `.runs/project-refinement/kamien-i-tluk.md` repozytorium loop2, połączone z pytaniem Q5 rozmowy `.runs/project-refinement/czary-maga.md` (tura 19): „22 b”; pozycja 9 = pytanie Q1 rozmowy `czary-maga.md` (tura 18): „9 a”.

### task-frozen.md lines 157-163

- Q13. Jakimi słowami reguła „Napraw — Tłuk” mówi, czemu się nie wykonuje, i czy przy pustej ręce bierze tłuk z plecaka?
  - Answer: Przy pustej ręce naprawa się nie wykonuje, tak jak czar naprawy zadania 12. Słowa: „w ręku: patyk” przy innej broni (jak przy ciosie), „w ręku: nic” przy pustej ręce („nic” to słowo, którym wiersz wyposażenia mówi o pustej ręce, D-457), „za małe zużycie: 3 z 10 ciosów” przy tłuku zużytym o mniej niż 10 ciosów (wzór „brak energii natury: 7 z 10”); kolejność: ręka, zużycie, brak sznura. Koszt podany przy drodze: trzy brzmienia w D-380 i ich testy. Słaby punkt podany przy drodze: gracz z pustą ręką i tłukiem w plecaku musi napisać nad naprawą „Załóż — Tłuk”, choć cios tym samym tłukiem bierze go z plecaka sam; do tego czar naprawy mówi w tych samych stanach „nic do naprawy” (przyjęte dla zadania 12, wiersz 14 jego tabeli ustaleń, pierwszy pakiet, odpowiedź 23, punkt 7: „niewykonalny, gdy w ręce głównej nie ma przedmiotu do naprawy albo nie jest on zużyty („nic do naprawy”)”), więc dwie naprawy tego samego tłuka odmawiają różnymi słowami. Część ze źródeł, poza pytaniem: brak sznura — „brakuje 1 × sznur”, jak przy „Wytwórz” (forma „brakuje {ile} × {rzecz}” z D-380); w czasie napaści — „trwa walka” (D-309); powód o stanie rzeczy stoi przed brakiem w plecaku (D-380, *Rationale*). Słowa trzeba było ustalić teraz, bo D-380 odrzuca „the reasons written by the author of the work itself and judged only when the work is merged”.
  - Not chosen:
    - b) jak a, ale pusta ręka bierze tłuk z plecaka i naprawia go, tak jak cios bierze broń (D-457), a powodu „w ręku: nic” nie ma — uzupełnienie ręki poza walką, wpis kroniki „Bierze tłuk z plecaka do ręki” poza starciem, którego D-340 dziś nie daje, i zmiana weryfikacji D-457; czar naprawy traktowałby wtedy pustą rękę inaczej niż naprawa sznurem; cofnięcie średnie.
    - c) jak przy czarze naprawy: jeden powód „nic do naprawy” przy innej broni w ręce, przy pustej ręce i przy tłuku zużytym o mniej niż 10 ciosów, potem brak sznura — gracz z tłukiem zużytym o 5 ciosów czyta „nic do naprawy” i nie wie, ile brakuje; obie naprawy mówiłyby jednym słowem.
    - d) słowa, które Mariusz poda.
  - Source: human — Mariusz, przez doradcę dnia w jego imieniu, 2026-11-29, drugi pakiet rundy, pozycja 3 = pytanie Q13 rozmowy `.runs/project-refinement/kamien-i-tluk.md` repozytorium loop2 (tura 28): „3 a”; `foundations/decisions.md`, D-380 (tekst, *Rationale*, *Rejected*), D-309, D-457, 71cb1f1c; `src/browser/sim/program.ts` („trwa walka”), 71cb1f1c.

### task-frozen.md lines 255-255

| 2 | Gałąź „Naprawa” drzewa prostych narzędzi otwiera czynność „Napraw — {rzecz}”, której celami są przedmioty ze znakiem naprawy sznurem w danych gry — dziś sam tłuk, patyk nie; działa poza walką na przedmiot w ręce głównej, zużywa jeden sznur z plecaka, trwa 10 minut gry, cofa 10 ciosów i nie wykonuje się, dopóki przedmiot nie stracił co najmniej 10 ciosów. | sentence of D-145 | Pytanie Q2, części 1 i 2 (Not chosen tam) — wybór Mariusza; nazwa: pytanie Q10 (Not chosen: a, c) — wybór Mariusza | czy naprawa jest zwykłą czynnością, czy gałęzią, ile cofa, czy wolno nią naprawić patyk i od jakiego zużycia |

### task-frozen.md lines 267-267

| 14 | „Napraw” stoi w wyborze czynności w grupie „Wytwarzanie”, za „Wytwórz”, a „Uderz” zastępuje „Uderz — patyk” w „Żywność i walka”. | sentence of D-290 | Pytanie Q9, punkt 4 (Not chosen tam) — ustawienie domyślne bez weta; pytanie Q4 — wybór Mariusza | czy naprawa stoi przy ciosie w „Żywność i walka” |

### task-frozen.md lines 272-272

| 23 | „Napraw — {rzecz}” nie wykonuje się przy pustej ręce i mówi wtedy „w ręku: nic”, przy innej broni w ręce głównej „w ręku: {rzecz}”, przy przedmiocie, który stracił mniej niż 10 ciosów, „za małe zużycie: {n} z 10 ciosów”, a bez sznura „brakuje 1 × sznur”, w kolejności: ręka, zużycie, brak sznura. | sentence of D-380 | Pytanie Q13 (Not chosen: b, c, d) — wybór Mariusza | czy pusta ręka bierze tłuk z plecaka i jakimi słowami, napisanymi przez siebie, naprawa odmawia |

## The decisions the *Read* names, with their ranges in `foundations/decisions.md` now

- D-145: `foundations/decisions.md:7149-7181` (the plan gave 7123-7142)
- D-380: `foundations/decisions.md:8526-8546` (the plan gave 8465-8482)
- D-363: `foundations/decisions.md:10520-10536` (the plan gave 10451-10466)
- D-290: `foundations/decisions.md:10174-10207` (the plan gave 10110-10137)
- D-197: `foundations/decisions.md:7538-7553` (the plan gave 7497-7511)
- D-309: `foundations/decisions.md:10417-10456` (the plan gave 10348-10386)
- D-457: `foundations/decisions.md:13055-13067` (the plan gave 12950-12961)
- D-196: `foundations/decisions.md:7514-7537` (the plan gave 7473-7495)

Also read, whole, each file and entry the *Read* names that is not a decision of the list above (guidelines, invariants by the lines the plan gives, the part map, the glossary, the code files). Where the work reaches something the *Read* does not name, read it and name the reach in the report.

## Common part of every handoff of this cycle

**Delegation.** The person who requested this cycle has delegated intermediate choices to the orchestrator (me). Nothing I answer is that person's approval. The human's only contact in this cycle is the pull request, so you ask the human nothing; a question goes to me in your report with status `questions`.

**Worktree.** Work from the root of the task's worktree, `the task's worktree`, branch `task/kamien-i-tluk`, base `71cb1f1c` on `main`. The pinned the-way is its `.the-way` (commit `6ed3cb364adedacea214d2a0df690cea32f2e72f`; verified). Read your stage's method by its path under `.the-way/task-cycle/`, whole; read a file it names, one beside it included, only when the step or variant that names it comes. Run the-way's scripts from the worktree's root as `.the-way/<path>`. Dependencies are installed (`npm ci` done). Read the product's `AGENTS.md` (it names the guidelines and skills for each kind of work).

**The task.** The frozen task is `.runs/task-cycles/kamien-i-tluk/task-frozen.md` (a copy of the task document, Polish; its `Status: ready for cycle`, approved 2026-11-29). Its sections *To do*, *Questions to settle* (S1–S4, Q1–Q13, the joint question), *Decisions in play*, *Settlements to record* and *Out of scope* bind. Reports, code comments and commit messages are in English; strings the game shows stay in Polish as the task gives them.

**The two answers at start.** (1) Trust boundary: yes — `assets/icons/**` and `assets/sprites/**` (the change adds game-icons.net icons and the pictures of the fox from a pack of free licence) and `src/browser/sim/previous-programs.ts`, `src/browser/sim/saved-game.ts` (programs and saved game from the server). Crafted input at these boundaries is to be considered. (2) Irreversible operation: no.

**Route.** Planned slices (orchestrator's judgment). No spec exists: the task leaves no open design choice. A decision-sized choice that you meet and that the task, the foundation and its sources do not settle is returned as `returned` with no code (see your method), never made silently.

**The foundation you read.** What the slice's *Read* names (above); the index of decisions `.runs/orchestrator/decision-index.md` may be used to find a decision a wider reach needs.

**Working copies.** An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule.

Before you return, remove each working copy by its full path (a worktree with `git worktree remove --force`, then `git worktree prune`), keep in `reports/` what the report needs, and state in the report where each copy stood and that it was removed.

**Files of the cycle.** `cycle.md` and the other files of `.runs/task-cycles/kamien-i-tluk/` — other agents' handoffs, reports and findings — are not yours to read unless this handoff names them.

**The gate.** Do not run the product's full gate (`npm test`): its run is mine or CI's. Run only the focused checks your method asks for (a single test file, the type check, the linter on the files you changed). Windows, Git Bash and PowerShell are both available; before you write any script read `a note of the author's vault`.

**Your report.** Write the full report to the path named below. The file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); its name begins with your role as required. Its last parts are **Unread material** (what this handoff names that stayed unread or was read in part, or `none`) and **Searches not found or unclear** (each thing you looked for and did not find or found unclear, or `none`). Return to me: your status, your commits, a one-line check result naming what failed or did not run, the report's path, your questions and concerns, each reach beyond this handoff. Never start the next stage.

# Handoff — executor-26

You are the executor of slice 26 of one task cycle of the-way: variant "a slice, or the retry of a slice".
The person who requested the cycle delegated intermediate choices to the orchestrator; send
questions back to the orchestrator, never to a human.

- Worktree (your working directory, run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/change/SKILL.md — read it, and the files it names only when the step or variant that names them comes.
- Stage and boundary: make slice 26 alone, commit it, and return.
- Slice base: a8eddb773316b08f979492f47643ba9332ed5ef3
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md (the passages your slice needs are copied below). Plan: docs/task-cycles/wytwarzanie-rzemieslnika/plan.md (your section is copied below; do not open the plan). Spec: none.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-26-report.md. The report file is an input of the cycle's scripts (task-cycle/remarks_check.py reads it): write it as a file.
- Your directory for working copies: .runs/executor-26/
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

### Slice 26 — „Naostrz — {narzędzie}” gives a hatchet its uses back

- **Goal:** The bought branch „Ostrzenie” of „Wytwarzanie narzędzi” — tier 4, price 3, description „Kamień cofa 10 użyć zużycia toporka.”, no before-and-after value — opens „Naostrz — {narzędzie}”, in the group Wytwarzanie right after „Napraw”, 10 game minutes, description „Ostrzy toporek w kieszeni pasa, oddając mu część zużycia.”, brought into the Understanding with the tree. Its targets are the things the data mark for sharpening, today the hatchet alone; the mark holds what one sharpening uses up, 1 stone, and what it gives back, 10 uses, and the code names no item. Outside combat it sharpens the hatchet of the first pocket that holds one, the one „Zbierz — Patyk” takes, and grows „Wytwarzanie narzędzi”. It is refused, in this order: no hatchet in a pocket, „w kieszeni: nic”; „za małe zużycie: {n} z 10 użyć”; „brakuje 1 × kamień”. Its price is the stone. A new module, `src/browser/sim/mending.ts`, holds the refusal and the effect of an action that takes wear off a piece of the gear, so that slice 27 adds clothing to it and `program.ts`, at 712 of 800 lines of code, stays small. Its icon is for now that of „Napraw”. The note in the hatchet's row „No mark of repair: a broken piece is replaced by a new one from the recipe, not mended.” is no longer true and changes. The tests that list every action by hand stay red until slices 31 (simulation) and 33 (view), and the load of the fixture, whose record counts minutes for each action, until slice 28.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/data/actions.ts` · `src/browser/sim/data/items.ts` · `src/browser/sim/program-check.ts` · `src/browser/sim/program.ts` · `src/browser/sim/run.ts` · `src/browser/sim/landing.ts` · `src/browser/sim/data/skills.ts` · `src/browser/sim/mending.ts` · `tests/sim/mending.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:282-563` from AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md:208-208` Trust boundaries, src/browser/sim/program-check.ts · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:121-122` To do, point 12, Naostrz · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:124-125` To do, point 12, the group, the texts and the numbers · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:127-132` To do, point 14 · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:522-522` Settlements to record, row 14 · `foundations/decisions.md:7801-7870` D-145 · `foundations/decisions.md:9341-9389` D-23 · `foundations/decisions.md:14878-14897` D-471 · `foundations/decisions.md:14844-14863` D-469 · Foundation entries, rows 6, 8 and 20 · `foundations/invariants.md:1447-1455` function-and-file-size · `src/browser/sim/wear.ts` · `src/browser/sim/tools.ts`
- **Model:** cheaper
- **Risk:** trust boundary — `src/browser/sim/program-check.ts`
- **Checks:** `npm test -- tests/sim/mending.test.mjs` · `npm test -- tests/sim/actions.test.mjs` · `npm test -- tests/sim/hatchet.test.mjs` · `npm test -- tests/sim/tiers.test.mjs` · `npm test -- tests/sim/rules.test.mjs` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 25

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 3 — Krzesiwo jest narzędziem trzymanym w egzemplarzach: jego wytworzenie rozwija wytwarzanie narzędzi, a dane dają mu liczby narzędzia — użycia i minuty skrócenia. — D-469
- Settlements to record, row 4 — Krzesiwo leży w plecaku, każde skończone „Skrzesaj” zdejmuje mu jedno użycie, a krzesiwo pęka przy granicy użyć swojego egzemplarza; to wyjątek od zasady, że czynność bierze egzemplarz z wyposażenia. — D-145, D-561, D-451
- Settlements to record, row 14 — „Naostrz — {narzędzie}” (gałąź „Ostrzenie” drzewa narzędzi) i „Załataj — {ubranie}” (gałąź „Łatanie” drzewa ubrań): cele, to, co zużywają i cofają, kiedy się nie wykonują, grupa „Wytwarzanie” po „Napraw”, wejście do Zrozumienia z drzewem; dane oznaczają do ostrzenia tylko narzędzie trzymane w egzemplarzach, a do łatania tylko ubranie. — D-145, D-561, D-469, D-121, D-290
- Settlements to record, row 20 — W D-380 zostają tylko powody kolejności odmów, a słowa każdej odmowy trzyma kod z testami. — D-380

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 6 — new decision — how a flint wears, and how „Naostrz” and „Załataj” give wear back; the overflow of D-145, which has 553 of 600 words — D-561
- Foundation entries, row 8 — D-469: the flint a tool kept piece by piece, the actions it serves, the marks of sharpening and patching — D-469
- Foundation entries, row 20 — D-380 again, after slice 3: the order of the four new actions — D-380

## Passages of the task your section reads (word for word)

### task.md lines 121-122

12. Do gry wchodzą dwie nowe czynności, które otwierają gałęzie, które nie są liczbą, drzew narzędzi i ubrań (punkt 3) (Q13.1):
   - „Naostrz — {narzędzie}”, otwiera ją „Ostrzenie”. Cele: rzeczy, które dane gry oznaczają do ostrzenia — dziś sam toporek; krzesiwa dane do ostrzenia nie oznaczają. Poza walką ostrzy toporek z pierwszej kieszeni pasa, która go trzyma — ten, który weźmie „Zbierz — Patyk” (D-145, D-23) — zużywa 1 kamień z plecaka, trwa 10 minut gry i cofa 10 użyć zużycia tego egzemplarza; nie wykonuje się, dopóki ten toporek nie zużył co najmniej 10 użyć, ani bez toporka w kieszeni. Rozwija „Wytwarzanie narzędzi”. Uwaga w danych toporka „No mark of repair: a broken piece is replaced by a new one from the recipe, not mended.” (`src/browser/sim/data/items.ts`, wiersz `stoneHatchet`; żadna decyzja jej nie trzyma) przestaje być prawdziwa i cykl ją zmienia.

### task.md lines 124-125

   - Obie stoją w grupie „Wytwarzanie” wyboru panelu reguły po „Napraw”, w kolejności „Wytwórz”, „Napraw”, „Naostrz”, „Załataj” (D-290), i wchodzą do Zrozumienia razem ze swoim drzewem, jak „Napraw” (D-121, D-195). Opisy z danych: „Ostrzy toporek w kieszeni pasa, oddając mu część zużycia.” i „Łata noszone ubranie, oddając mu część zużycia.”; ikony z game-icons.net z wpisami w „Autorzy grafiki” wybiera cykl (D-27, niezmiennik `icon-credits`). W pozostałych miejscach, które wymieniają czynności po nazwie, idą za „Napraw”: cena stoi przy celu — „Naostrz — Toporek (1 kamień)”, „Załataj — {ubranie} (2 włókna)” (D-363) — a pod celem nie ma uwagi o plecaku, bo rzecz leży w wyposażeniu (D-306). Mag tych umiejętności nie ma, więc u niego stoją wyszarzone z powodem z punktu 6.
   - 10 użyć, 1 kamień, 120 minut, 2 włókna i 10 minut to liczby, które wnosi to zadanie — cykl może je zmienić tak, jak daje Q12 (punkt 8).

### task.md lines 127-132

14. Odmowy czterech nowych czynności mają słowa, które stoją w kodzie i w testach, a nie w D-380. Pierwszy powód z listy, który zachodzi, wygrywa:
   - „Skrzesaj — ognisko”: „tu nie stoi ognisko”, „ognisko już płonie”, „brakuje {ile} × patyk”, „brakuje 1 × krzesiwo”;
   - „Skrzesaj — {rzecz}”: słowa i kolejność „Zapal — {rzecz}”, a w miejscu braku energii natury „brakuje 1 × krzesiwo”;
   - „Naostrz — {narzędzie}”: brak toporka w kieszeni pasa, „za małe zużycie: {n} z 10 użyć”, „brakuje {ile} × kamień”;
   - „Załataj — {ubranie}”: brak noszonego ubrania, „za małe zużycie: {n} z 120 min”, „brakuje {ile} × włókno”.
   Słowa braku toporka w kieszeni i nienoszonego ubrania dobiera cykl, w kroju „w ręku: nic”. Gdy na miejscu łatanego ubrania postać nosi inne, odmowa je nazywa, jak „w ręku: {rzecz}” przy „Napraw”.

### task.md lines 522-522

| 14 | „Naostrz — {narzędzie}” (gałąź „Ostrzenie” drzewa narzędzi) i „Załataj — {ubranie}” (gałąź „Łatanie” drzewa ubrań): cele, to, co zużywają i cofają, kiedy się nie wykonują, grupa „Wytwarzanie” po „Napraw”, wejście do Zrozumienia z drzewem; dane oznaczają do ostrzenia tylko narzędzie trzymane w egzemplarzach, a do łatania tylko ubranie. | sentences of D-145 (akapity jak przy „Naprawie”), D-290, D-121 i D-469 | Q13.1 i Q13.2, z *Not chosen*; punkt 12 *To do* | cykl wymyśliłby czynności, ich cele i liczby sam albo dał „Napraw” cele narzędzi i ubrań, czego dziś żadna gałąź nie robi |


# Handoff — review-slice-27

You are the reviewer of slice 27 of one task cycle of the-way; you did not make the change. The person who requested
the cycle delegated intermediate choices to the orchestrator; send questions back to it, never to a human.

- Worktree (run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/review/SKILL.md — read it whole. Read-only.
- Range to review: cac5e6a9..bee8b376
- The author's report: docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-27-report.md
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md. Spec: none. The slice's section of the plan and the task passages are copied below; do not open plan.md.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/review-slice-27-report.md (input of the cycle's scripts: write it as a file).
- Your directory for working copies: .runs/review-slice-27/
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

### Slice 27 — „Załataj — {ubranie}” gives worn clothing its minutes back

- **Goal:** The bought branch „Łatanie” of „Wytwarzanie ubrań” — tier 5, price 3, description „Włókno cofa 120 minut zużycia noszonego ubrania.”, no before-and-after value — opens „Załataj — {ubranie}”, in the group Wytwarzanie right after „Naostrz”, 10 game minutes, description „Łata noszone ubranie, oddając mu część zużycia.”, brought into the Understanding with the tree. Its targets are the things the data mark for patching: the fibre cap, tunic and leggings, the leather tunic and the fur tunic, not the shield; the mark holds 2 fibre and 120 minutes. Outside combat it patches the piece the character wears in that clothing's place and grows „Wytwarzanie ubrań”. It is refused, in this order: nothing in that place, „na sobie: nic”, or another piece of clothing there, „na sobie: {rzecz}”; „za małe zużycie: {n} z 120 min”; „brakuje {ile} × włókno”. The clothing also wears in the minutes of the patching, before the effect: a piece that breaks meanwhile ends the action with no effect, the fibre stays and no practice comes, and a test holds that. The refusal and the effect stand in `src/browser/sim/mending.ts` beside those of „Naostrz”. Its icon is for now that of „Napraw”. The tests that list every action by hand stay red until slices 31 (simulation) and 33 (view), and the load of the fixture, whose record counts minutes for each action, until slice 28.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/data/actions.ts` · `src/browser/sim/data/items.ts` · `src/browser/sim/program-check.ts` · `src/browser/sim/program.ts` · `src/browser/sim/run.ts` · `src/browser/sim/landing.ts` · `src/browser/sim/data/skills.ts` · `src/browser/sim/mending.ts` · `tests/sim/mending.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:282-563` from AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md:208-208` Trust boundaries, src/browser/sim/program-check.ts · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:123-125` To do, point 12, Załataj, the group, the texts and the numbers · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:127-132` To do, point 14 · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:522-522` Settlements to record, row 14 · `foundations/decisions.md:7801-7870` D-145 · `foundations/decisions.md:14783-14838` D-481 · `foundations/decisions.md:14533-14549` D-451 · `foundations/decisions.md:14878-14897` D-471 · Foundation entries, rows 6, 8 and 20 · `foundations/invariants.md:1447-1455` function-and-file-size · `src/browser/sim/wear.ts` · `src/browser/sim/worn.ts`
- **Model:** cheaper
- **Risk:** trust boundary — `src/browser/sim/program-check.ts`
- **Checks:** `npm test -- tests/sim/mending.test.mjs` · `npm test -- tests/sim/clothing.test.mjs` · `npm test -- tests/sim/tiers.test.mjs` · `npm test -- tests/sim/rules.test.mjs` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 26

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

### task.md lines 123-125

   - „Załataj — {ubranie}”, otwiera ją „Łatanie”. Cele: rzeczy, które dane oznaczają do łatania — każde ubranie (czapka, kaftan i nogawice z włókna, kaftan ze skóry, kaftan z futra), bez tarczy, która zużywa się ciosami, nie minutami. Poza walką łata egzemplarz, który postać nosi na miejscu tego ubrania (D-451), zużywa 2 włókna z plecaka, trwa 10 minut gry i cofa 120 minut zużycia; nie wykonuje się, dopóki ten egzemplarz nie zużył co najmniej 120 minut, ani gdy postać nie nosi tego ubrania. Rozwija „Wytwarzanie ubrań”. Ubranie zużywa się także w minutach łatania, a zużycie minuty liczy się przed skutkiem czynności (`src/browser/sim/run.ts`: „The clothing that slowed this minute's cooling bears the minute, before an action lands (D-481).”), więc egzemplarz, któremu zostało mniej, niż trwa łatanie, może pęknąć w jego trakcie: czynność kończy się wtedy bez skutku, włókna zostają w plecaku, a wprawa nie rośnie, jak przy „Opatrz”, które kończy się przy pełnym zdrowiu (D-145).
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


## Where to work, binding
Another agent writes the task's worktree while you review. Do not build, test or check anything there. Make your own detached worktree of bee8b376 under .runs/worktrees/review-slice-27 (with `npm ci`, or a junction to the task worktree's node_modules), work there, and remove it when done (junction first). Write your report to the path this handoff names. Memory is short: one test file at a time, --test-concurrency=3, only with at least 6 GB free, no browser. Known and not this slice's: the foundation check error at tests/sim/mending.test.mjs:164 (from slice 26, being corrected), tests/sim/repertoire.test.mjs (corrected later), tests/view/program-editor.test.mjs (3) and two assertions of tests/sim/actions.test.mjs.
- The executor wrote the new mending tests after the code and never saw them fail: judge whether they can fail.

# Handoff — executor-10

You are the executor of slice 10 of one task cycle of the-way: variant "a slice, or the retry of a slice".
The person who requested the cycle delegated intermediate choices to the orchestrator; send
questions back to the orchestrator, never to a human.

- Worktree (your working directory, run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/change/SKILL.md — read it, and the files it names only when the step or variant that names them comes.
- Stage and boundary: make slice 10 alone, commit it, and return.
- Slice base: 8d97c4210ee47a93d307fb8f8c0d384585236569
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md (the passages your slice needs are copied below). Plan: docs/task-cycles/wytwarzanie-rzemieslnika/plan.md (your section is copied below; do not open the plan). Spec: none.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-10-report.md. The report file is an input of the cycle's scripts (task-cycle/remarks_check.py reads it): write it as a file.
- Your directory for working copies: .runs/executor-10/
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
- Other branches (a new scene, four defects from play) run beside this one; whoever merges later merges main. Do not merge or fetch yourself.
- Do not make a full `progression` measurement unless your slice asks for it.

## Your section of the plan (word for word)

### Slice 10 — the tests of discovery and of the repertoire know the three trees

- **Goal:** The tests of what enters the Understanding, of the repertoire and of the team pass again: the first fibre brings the rope with the tree „Wytwarzanie narzędzi” and the things of fibre with „Wytwarzanie ubrań”, the first stone the club with „Wytwarzanie broni”, and „Napraw” enters in the minute of the tree of weapons (D-195, D-121). A new character of the mage has no skill of making, one of the craftsman has all three. Tests keep what they prove, and no product code changes. A new case: a rule „Obchód” on a thing not discovered yet stands outside the repertoire (*To do*, point 16), held in the test of the repertoire. Besides: by D-121 as the foundation step changed it, „Napraw” enters the Understanding with the first gathered stone (the tree „Wytwarzanie broni”), not with the first fibre; the test that expects the fibre changes with it.
- **Change:** `tests/sim/discovery.test.mjs` · `tests/sim/tree-entry.test.mjs` · `tests/sim/action-targets.test.mjs` · `tests/sim/repertoire.test.mjs` · `tests/sim/team.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:282-562` from AI in tests to the end · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:29-34` To do, point 1 · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:134-138` To do, point 16 · `foundations/decisions.md:8793-8906` D-121 · `foundations/decisions.md:8187-8199` D-195 · Foundation entries, row 9 · `src/browser/sim/understanding.ts:166-180` repertoireOf · `src/browser/sim/understanding.ts:268-275` actionInRepertoire · `src/browser/sim/understanding.ts:294-298` ruleInRepertoire
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/discovery.test.mjs` · `npm test -- tests/sim/tree-entry.test.mjs` · `npm test -- tests/sim/action-targets.test.mjs` · `npm test -- tests/sim/repertoire.test.mjs` · `npm test -- tests/sim/team.test.mjs` · `npm test -- tests/sim/completed-understanding.test.mjs` · `npm test -- tests/sim/understanding-order.test.mjs` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 9

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 5 — Pierwszy zebrany kamień odsłania też krzesiwo, które robi się z 1 kamienia i 1 patyka. — D-121
- Settlements to record, row 14 — „Naostrz — {narzędzie}” (gałąź „Ostrzenie” drzewa narzędzi) i „Załataj — {ubranie}” (gałąź „Łatanie” drzewa ubrań): cele, to, co zużywają i cofają, kiedy się nie wykonują, grupa „Wytwarzanie” po „Napraw”, wejście do Zrozumienia z drzewem; dane oznaczają do ostrzenia tylko narzędzie trzymane w egzemplarzach, a do łatania tylko ubranie. — D-145, D-561, D-469, D-121, D-290
- Settlements to record, row 17 — Pierwsze skończone „Skrzesaj” odkrywa „Zasil”, a warunku „Energia natury poniżej” nie. — D-121

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 9 — D-121: what brings the flint, both „Skrzesaj”, „Napraw”, „Naostrz”, „Załataj”, and „Zasil” by the first „Skrzesaj” — D-121

## Passages of the task your section reads (word for word)

### task.md lines 29-34

1. Do gry wchodzą cztery umiejętności rzemieślnika, które stoją wśród predyspozycji rzemieślnika, a nie maga: „Wytwarzanie broni”, „Wytwarzanie narzędzi”, „Wytwarzanie ubrań” (Q10) i „Krzesanie ognia” (Q4, 4.1). „Wytwarzanie prostych narzędzi” znika z gry i z predyspozycji maga (Q10). Co rozwija każda z nich (wpis D-479 z definicji, Q1, Q4):
   - „Wytwarzanie broni” — „Wytwórz” tłuka, kamiennego noża, włóczni i noża z kła oraz „Napraw” tłuka i włóczni;
   - „Wytwarzanie narzędzi” — „Wytwórz” sznura, toporka, nosidła ze skóry i krzesiwa (krzesiwo jest narzędziem, Q4, 4.2) oraz „Naostrz — Toporek” (punkt 12, Q13.1);
   - „Wytwarzanie ubrań” — „Wytwórz” czapki, kaftana i nogawic z włókna, kaftana ze skóry, kaftana z futra i tarczy ze skóry oraz „Załataj — {ubranie}” (punkt 12, Q13.1);
   - „Krzesanie ognia” — „Skrzesaj — ognisko” i „Skrzesaj — {rzecz}” (punkt 5).
   W kolejności danych umiejętności, którą czytają ekrany Postać i Wiedza, cztery umiejętności rzemieślnika stoją tam, gdzie dziś „Wytwarzanie prostych narzędzi” — po „Opatrywaniu małych ran”, przed drzewami czarów — w kolejności: broń, narzędzia, ubrania, krzesanie ognia (Q13.1). Dane trzymają więc obok siebie trzy grupy drzew, po kolei: wspólne dla obu archetypów, tylko rzemieślnika, tylko maga. Dziś „Rzucanie czaru Płomyk”, drzewo tylko maga, stoi między wspólnymi, po „Jedzeniu”, więc przechodzi na początek drzew czarów, przed „Rzucanie czaru Otulina”. Na ekranach Postać i Wiedza zmienia się przez to tylko jego miejsce. Test danych sprawdza trzy grupy z predyspozycji archetypów, żeby drzewo dodane w złym miejscu dało czerwony test (Q22).

### task.md lines 134-138

16. Dochodzą testy, których dziś brakuje:
   - toporek w kieszeni pasa nie zmienia siły ciosu ani tego, ile tarcza zdejmuje z ciosu (D-456);
   - w drzewie broni da się kupić każdy stopień „Mocnego wiązania”; dziś trzeci jest nieosiągalny, bo drzewo daje 3 punkty, a stopnie kosztują 4;
   - scena przejścia rysuje postać rzemieślnika jego plikami, a maga plikami maga: stanie, bieg, praca i śmierć (D-540);
   - reguła „Obchód” na nieodkrytą rzecz stoi poza repertuarem (`src/browser/sim/understanding.ts`, który to zadanie zmienia w punkcie 5).


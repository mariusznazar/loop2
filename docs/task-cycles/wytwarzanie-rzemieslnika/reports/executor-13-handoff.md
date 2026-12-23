# Handoff — executor-13

You are the executor of slice 13 of one task cycle of the-way: variant "a slice, or the retry of a slice".
The person who requested the cycle delegated intermediate choices to the orchestrator; send
questions back to the orchestrator, never to a human.

- Worktree (your working directory, run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/change/SKILL.md — read it, and the files it names only when the step or variant that names them comes.
- Stage and boundary: make slice 13 alone, commit it, and return.
- Slice base: 763d68d0ebb9aa967c8391bd8706fbe4280cc3b1
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md (the passages your slice needs are copied below). Plan: docs/task-cycles/wytwarzanie-rzemieslnika/plan.md (your section is copied below; do not open the plan). Spec: none.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-13-report.md. The report file is an input of the cycle's scripts (task-cycle/remarks_check.py reads it): write it as a file.
- Your directory for working copies: .runs/executor-13/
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
- The computer is short of memory: run one test run at a time and do not start a browser (no Playwright, no local game, no view walk) until told otherwise; say in the report what that left unchecked.
- Other branches (a new scene, four defects from play) run beside this one; whoever merges later merges main. Do not merge or fetch yourself.
- Do not make a full `progression` measurement unless your slice asks for it.

## Your section of the plan (word for word)

### Slice 13 — the notice names the programs whose rules the mage now passes over

- **Goal:** Above a game carried from a version before 27 stands, as the last sentence of the notice, „Broń, narzędzia i ubrania robi i naprawia teraz rzemieślnik. Mag pominie te reguły w programach: {nazwy}.”, naming every program of the player's list with at least one rule „Wytwórz” of a thing whose making a craftsman's skill grows, the rope, the hide carrier and the shield included, or one rule „Napraw”. It does not look at who last went with the program nor at a bought „Naprawa”. The report of the reader gains one list for it, filled only where the document's version is below 27; the sentence is missing without such a program, and for a save of version 27, a rescued one included. A program that also holds an element that does not work stands in both sentences about programs. The things are read from the data — what the mage's archetype does not teach and another does — not from a list of names. The test with `DOCUMENT_OF_26` expects both sentences: the lost skill and the program with „Wytwórz — Tłuk” and „Wytwórz — Sznur” and the one with „Napraw” alone, and not the third.
- **Change:** `src/browser/sim/carried-save.ts` · `src/browser/view/carried-notice.ts` · `tests/sim/carried-save.test.mjs` · `tests/sim/carried-versions.test.mjs` · `tests/view/carried-notice.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:282-563` from AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md:1-104` styleguide, its opening rules · `guidelines/coding-saved-game.md` · `guidelines/testing.md:199-199` Trust boundaries, src/browser/sim/carried-save.ts · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:108-116` To do, point 10, the programs and the sentence about them · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:527-527` Settlements to record, row 19 · `foundations/decisions.md:3184-3201` D-96 · `foundations/decisions.md:9882-9898` D-170 · `foundations/invariants.md:1387-1395` saved-game-reader · Foundation entries, row 32 · `tests/view/page-carried-save.test.mjs`
- **Model:** cheaper
- **Risk:** trust boundary — `src/browser/sim/carried-save.ts`
- **Checks:** `npm test -- tests/sim/carried-save.test.mjs` · `npm test -- tests/sim/carried-versions.test.mjs` · `npm test -- tests/view/carried-notice.test.mjs` · `npm test -- tests/view/page-carried-save.test.mjs` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 12

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 18 — Przy przejściu starszej gry do wersji bez „Wytwarzania prostych narzędzi” wprawa i kupione gałęzie maga w tej umiejętności przepadają, a „Przepadło” wymienia ją raz dla każdego maga, który miał w niej wprawę. — D-96, D-563
- Settlements to record, row 19 — Po przejściu z wersji sprzed tego zadania komunikat wymienia programy z regułami wytwarzania i naprawy, które mag odtąd pomija: „Broń, narzędzia i ubrania robi i naprawia teraz rzemieślnik. Mag pominie te reguły w programach: {nazwy}.” — D-96, D-563

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 32 — D-96: the lost skill named once for each mage that practised it, and the sentence about the programs — D-96

## Passages of the task your section reads (word for word)

### task.md lines 108-116

   - **Programy, które robią tłuk albo sznur.** „Wytwórz”, „Napraw”, tłuk i sznur zostają w grze dla rzemieślnika, więc nie dostają wiersza ze starą nazwą ani powodu „nie działa w tej wersji: …”, a program przechodzi bez zmian:
     - w edytorze poza przejściem reguła „Wytwórz — Tłuk” stoi jak przedtem, bez żadnego powodu; nową taką regułę gracz doda tam dopiero wtedy, gdy zna rzemieślnika (D-196 po zadaniu 4);
     - w przejściu maga reguła jest pomijana (D-126) i ma powód „robi to rzemieślnik” (punkt 6), a działa następna; w przejściu rzemieślnika reguła działa;
     - tłuk i sznur na listach „Zabierz” i „Wynieś” działają jak przedtem: mag bierze je ze skrzynki, dopóki są, ale nowych już nie zrobi;
     - pętla zatrzymana przy przeniesieniu nie rusza sama i nie da się jej wznowić z jej kopii programu: kopia znika razem z pętlą, a „Puść w pętlę” bierze program z listy gracza (D-243; `startLoop` w `src/browser/sim/loop.ts`).
   - **Zdanie komunikatu o tych programach** (Q21 b). Po pozostałych zdaniach komunikatu (punkt 8 *To do* zadania o przenoszeniu zapisów) stoi: „Broń, narzędzia i ubrania robi i naprawia teraz rzemieślnik. Mag pominie te reguły w programach: Las nocą.”
     - Wymienia każdy program z listy gracza, który ma choć jedną regułę „Wytwórz” z wyrobem rzemieślnika (punkt 1, także sznur, nosidło i tarcza) albo „Napraw”. Nie patrzy, kto ostatnio szedł z programem, ani na to, czy mag tę regułę już wcześniej pomijał, np. bez kupionej „Naprawy”: program należy do gracza i może z nim pójść każda postać (D-170), a mag pominie te reguły zawsze.
     - Program, w którym nie działa też inny element, stoi w obu zdaniach o programach.
     - Bez takiego programu zdania nie ma. Nie ma go też, gdy zapis pochodzi z wersji tego zadania albo późniejszej, bo wtedy „teraz” byłoby nieprawdą; dotyczy to także uratowanego zapisu bieżącej wersji.

### task.md lines 527-527

| 19 | Po przejściu z wersji sprzed tego zadania komunikat wymienia programy z regułami wytwarzania i naprawy, które mag odtąd pomija: „Broń, narzędzia i ubrania robi i naprawia teraz rzemieślnik. Mag pominie te reguły w programach: {nazwy}.” | sentence of D-96 | Q21, z *Not chosen*; punkt 10 *To do* | cykl przemilczałby te programy, bo zdanie o elementach, które nie działają, ich nie obejmuje |


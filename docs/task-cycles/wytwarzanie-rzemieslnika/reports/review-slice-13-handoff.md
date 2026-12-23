# Handoff — review-slice-13

You are the reviewer of slice 13 of one task cycle of the-way; you did not make the change. The person who requested
the cycle delegated intermediate choices to the orchestrator; send questions back to it, never to a human.

- Worktree (run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/review/SKILL.md — read it whole. Read-only.
- Range to review: 763d68d0..8ac0ef0a
- The author's report: docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-13-report.md
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md. Spec: none. The slice's section of the plan and the task passages are copied below; do not open plan.md.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/review-slice-13-report.md (input of the cycle's scripts: write it as a file).
- Your directory for working copies: .runs/review-slice-13/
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


## To judge besides
- The executor's concern 1 says D-96 lacks the new sentence. The orchestrator reads that D-96 holds it by reference ("and that of D-563"), so judge the code and the test citations against D-96 and D-563.
- The computer is short of memory: one test run at a time, no browser.

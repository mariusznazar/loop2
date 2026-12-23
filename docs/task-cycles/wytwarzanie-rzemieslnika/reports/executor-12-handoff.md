# Handoff — executor-12

You are the executor of slice 12 of one task cycle of the-way: variant "a slice, or the retry of a slice".
The person who requested the cycle delegated intermediate choices to the orchestrator; send
questions back to the orchestrator, never to a human.

- Worktree (your working directory, run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/change/SKILL.md — read it, and the files it names only when the step or variant that names them comes.
- Stage and boundary: make slice 12 alone, commit it, and return.
- Slice base: 450866cdcd65306c55ca4d284d6baa4f214cc378
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md (the passages your slice needs are copied below). Plan: docs/task-cycles/wytwarzanie-rzemieslnika/plan.md (your section is copied below; do not open the plan). Spec: none.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-12-report.md. The report file is an input of the cycle's scripts (task-cycle/remarks_check.py reads it): write it as a file.
- Your directory for working copies: .runs/executor-12/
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

### Slice 12 — the reader names the lost skill once for each mage that practised it

- **Goal:** A saved game of version 24, 25 or 26 is carried so that „Przepadło” reads „umiejętność Wytwarzanie prostych narzędzi (Mag Jan)” once for each mage that had practice in it after the reader paid the practice of a stopped loop or of an unsettled run, and says nothing of it for a mage without practice. Today `carriedSkills` in `src/browser/sim/carried-team.ts` names a gone skill for every character that has its key, also at practice 0, and `discovered` in `src/browser/sim/carried-save.ts` names its tree a second time as a discovery: both change. Bought branches of the skill are not named, the tree does not stand in „Drzewa z oddanymi punktami”, and pieces the mage made keep their numbers. The Understanding that knows „Wytwórz” with the club, the rope or the fibre cap gets the tree of weapons, tools or clothing, and with the trees the actions they bring; a carried craftsman has the new skills at practice 0. The number of discoveries already seen on Wiedza goes down by the gone tree alone when it was seen, as the reader does today; a test holds it for a tree from the middle of the list. The expectations of versions 24, 25 and 26 change the same way; the test that every identifier of version 24 is in today's data now names the two gone ones. The rule is general: a gone skill, whatever it is, is named only where practice is lost. Besides: `guidelines/coding-saved-game.md` asks every version from 24 to have its fields checked in `tests/sim/carried-fields.test.mjs`; slice 6 added `DOCUMENT_OF_26` to the carried documents alone, so this slice adds the field check of version 26.
- **Change:** `src/browser/sim/carried-team.ts` · `src/browser/sim/carried-save.ts` · `tests/sim/carried-save.test.mjs` · `tests/sim/carried-versions.test.mjs` · `tests/sim/carried-fields.test.mjs` · `tests/sim/carried-documents.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `src/browser/AGENTS.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md:199-199` Trust boundaries, src/browser/sim/carried-save.ts · `guidelines/testing.md:200-200` Trust boundaries, src/browser/sim/carried-team.ts · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:105-107` To do, point 10, the skill that goes and the trees that enter · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:118-118` To do, point 10, the saves in the test · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:526-526` Settlements to record, row 18 · `foundations/decisions.md:3149-3166` D-96 · `foundations/decisions.md:3998-4066` D-206 · `foundations/decisions.md:682-771` D-213 · `foundations/decisions.md:4512-4525` D-545 · `foundations/invariants.md:1387-1395` saved-game-reader · `foundations/invariants.md:1397-1405` former-identifiers · `foundations/invariants.md:1187-1195` understanding-order · Foundation entries, row 32 · `src/browser/sim/completed-understanding.ts` · `src/browser/sim/former-names-lookup.ts` · `src/browser/sim/knowledge-seen.ts`
- **Model:** same — the reader pays practice, loses a skill and completes the Understanding in one order, and a wrong order hides a loss from the player
- **Risk:** trust boundary — `src/browser/sim/carried-team.ts`, `src/browser/sim/carried-save.ts`
- **Checks:** `npm test -- tests/sim/carried-save.test.mjs` · `npm test -- tests/sim/carried-versions.test.mjs` · `npm test -- tests/sim/carried-fields.test.mjs` · `npm test -- tests/sim/carried-team.test.mjs` · `npm test -- tests/sim/carried-outings.test.mjs` · `npm test -- tests/sim/knowledge-seen.test.mjs` · `npm test -- tests/view/page-carried-save.test.mjs` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 11 · Foundation entries, row 32

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 18 — Przy przejściu starszej gry do wersji bez „Wytwarzania prostych narzędzi” wprawa i kupione gałęzie maga w tej umiejętności przepadają, a „Przepadło” wymienia ją raz dla każdego maga, który miał w niej wprawę. — D-96, D-563
- Settlements to record, row 19 — Po przejściu z wersji sprzed tego zadania komunikat wymienia programy z regułami wytwarzania i naprawy, które mag odtąd pomija: „Broń, narzędzia i ubrania robi i naprawia teraz rzemieślnik. Mag pominie te reguły w programach: {nazwy}.” — D-96, D-563

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 32 — D-96: the lost skill named once for each mage that practised it, and the sentence about the programs — D-96

## Passages of the task your section reads (word for word)

### task.md lines 105-107

10. Wersja kształtu zapisanego stanu gry rośnie o jeden, a cykl robi przy tym to, co każe reguła „Co robi autor zmiany kształtu zapisu” (`zadanie_loop2_postac_i_programy_miedzy_wersjami_zapisu.md`, *Context*; po scaleniu tamtego zadania stoi w `guidelines/coding-saved-game.md`, „Wersja podnoszona razem z kształtem”). Zapis starszej wersji nie jest odrzucany: przenosi go czytnik, który wnosi tamto zadanie. Dla tego zadania wynika z reguły:
   - **Umiejętność, która znika.** „Wytwarzanie prostych narzędzi” dostaje wiersz ze starą nazwą; dostaje go też każda gałąź, której identyfikator znika z danych. Drzewo znika razem z umiejętnością, więc nie wraca puste i nie stoi w zdaniu „Drzewa z oddanymi punktami: …”. Wprawa i kupione gałęzie maga przepadają (Q20 a), także wprawa, którą czytnik najpierw wypłaca z zatrzymanej pętli albo z nierozliczonego pierwszego przejścia mapy. „Przepadło” wymienia tę umiejętność raz dla każdego maga, który po tej wypłacie miał w niej wprawę: „Przepadło: umiejętność Wytwarzanie prostych narzędzi (Mag Jan).” Kupionych gałęzi ani drzewa w Zrozumieniu osobno nie wymienia, a gdy żaden mag nie miał w niej wprawy, komunikat o niej milczy. Broń, narzędzia i ubrania zrobione przez maga zostają ze swoimi liczbami, także z ciosami z „Mocnego wiązania” (D-473).
   - **Drzewa i czynności, które wchodzą.** Zrozumienie, które zna „Wytwórz” i wyrób danego drzewa, dostaje to drzewo przy przeniesieniu: tłuk daje „Wytwarzanie broni”, sznur „Wytwarzanie narzędzi”, czapka z włókna „Wytwarzanie ubrań”, a z drzewami wchodzą „Napraw”, „Naostrz” i „Załataj” (D-195). Rzemieślnik z przeniesionej gry ma cztery nowe umiejętności z wprawą 0. Krzesiwa przeniesienie nie odsłania, choćby gracz miał kamienie w skrzynce, bo odsłania je zdarzenie, a zdarzeń czytnik się nie domyśla: krzesiwo wchodzi przy następnym zebranym kamieniu, którąkolwiek postacią.

### task.md lines 118-118

   - **Zapisy w teście.** Pełny zapis wersji, którą zastaje cykl, zostaje w teście z tym, co ma z niego zostać; ma w nim być mag z wprawą i kupioną gałęzią „Wytwarzania prostych narzędzi” oraz program z „Wytwórz — Tłuk” i „Wytwórz — Sznur”, program z samym „Napraw” i program bez takich reguł. Test sprawdza oba zdania komunikatu: o utraconej umiejętności i o programach. Oczekiwania zapisów wcześniejszych wersji, które trzymają tę umiejętność, zmieniają się tak samo.

### task.md lines 526-526

| 18 | Przy przejściu starszej gry do wersji bez „Wytwarzania prostych narzędzi” wprawa i kupione gałęzie maga w tej umiejętności przepadają, a „Przepadło” wymienia ją raz dla każdego maga, który miał w niej wprawę. | sentence of D-96 | Q20, z *Not chosen* | cykl przeniósłby wprawę na rzemieślnika albo wymieniał umiejętność także wtedy, gdy nikt nic nie stracił |


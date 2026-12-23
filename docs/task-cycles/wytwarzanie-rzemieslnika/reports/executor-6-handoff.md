# Handoff — executor-6

You are the executor of slice 6 of one task cycle of the-way: variant "a slice, or the retry of a slice".
The person who requested the cycle delegated intermediate choices to the orchestrator; send
questions back to the orchestrator, never to a human.

- Worktree (your working directory, run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/change/SKILL.md — read it, and the files it names only when the step or variant that names them comes.
- Stage and boundary: make slice 6 alone, commit it, and return.
- Slice base: 22e23049ab4e36f12b9b8b187d6704b2969a570d
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md (the passages your slice needs are copied below). Plan: docs/task-cycles/wytwarzanie-rzemieslnika/plan.md (your section is copied below; do not open the plan). Spec: none.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-6-report.md. The report file is an input of the cycle's scripts (task-cycle/remarks_check.py reads it): write it as a file.
- Your directory for working copies: .runs/executor-6/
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
- Other branches (a new scene, four defects from play) run beside this one; whoever merges later merges main. Do not merge or fetch yourself.
- Do not make a full `progression` measurement unless your slice asks for it.

## Your section of the plan (word for word)

### Slice 6 — the saved game has version 27, and the document of version 26 is kept in a test

- **Goal:** `SAVED_GAME_VERSION` is 27, and a document of version 26 is carried by the reader of older saves with nothing lost, before any shape changes. The version rises once in the whole change: slices 8, 23, 25 to 29 change the shape further under 27, which no saved game outside the branch holds. A full document of version 26, `DOCUMENT_OF_26`, joins `DOCUMENT_OF_24` and `DOCUMENT_OF_25` in the carried documents. It is taken from the full document of `tests/sim/saved-game-fixture.mjs` as it stands at version 26, written out and not built from it, and holds what later slices need: a mage with practice and a bought branch of „Wytwarzanie prostych narzędzi” (`toolmaking`), a second mage with that skill at practice 0, a program with „Wytwórz — Tłuk” and „Wytwórz — Sznur”, a program with „Napraw” alone and a program with no such rule. The test of this slice expects the characters, the programs and the skills carried and nothing named as lost; slices 12 and 13 change that expectation. The literals 26 in the tests become 27.
- **Change:** `src/browser/sim/saved-game.ts` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/carried-documents.mjs` · `tests/sim/carried-versions.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/saved-game-spells.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:282-562` from AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `src/browser/AGENTS.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md:198-198` Trust boundaries, src/browser/sim/saved-game.ts · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:105-119` To do, point 10 · `foundations/decisions.md:3998-4066` D-206 · `foundations/decisions.md:682-771` D-213 · `foundations/invariants.md:1047-1055` save-version · `foundations/invariants.md:1387-1395` saved-game-reader · `src/browser/sim/saved-game.ts:90-115` the version · `tests/sim/saved-game-pieces.test.mjs:270-295` the literal of the version · `tests/sim/carried-documents.mjs:1-60` the head of the documents · `tests/sim/carried-documents.mjs:1525-1580` the head of DOCUMENT_OF_25
- **Model:** cheaper
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** `npm test -- tests/sim/carried-versions.test.mjs` · `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/saved-game-pieces.test.mjs` · `npm test -- tests/sim/saved-game-spells.test.mjs`
- **Depends on:** Slice 3

## Passages of the task your section reads (word for word)

### task.md lines 105-119

10. Wersja kształtu zapisanego stanu gry rośnie o jeden, a cykl robi przy tym to, co każe reguła „Co robi autor zmiany kształtu zapisu” (`zadanie_loop2_postac_i_programy_miedzy_wersjami_zapisu.md`, *Context*; po scaleniu tamtego zadania stoi w `guidelines/coding-saved-game.md`, „Wersja podnoszona razem z kształtem”). Zapis starszej wersji nie jest odrzucany: przenosi go czytnik, który wnosi tamto zadanie. Dla tego zadania wynika z reguły:
   - **Umiejętność, która znika.** „Wytwarzanie prostych narzędzi” dostaje wiersz ze starą nazwą; dostaje go też każda gałąź, której identyfikator znika z danych. Drzewo znika razem z umiejętnością, więc nie wraca puste i nie stoi w zdaniu „Drzewa z oddanymi punktami: …”. Wprawa i kupione gałęzie maga przepadają (Q20 a), także wprawa, którą czytnik najpierw wypłaca z zatrzymanej pętli albo z nierozliczonego pierwszego przejścia mapy. „Przepadło” wymienia tę umiejętność raz dla każdego maga, który po tej wypłacie miał w niej wprawę: „Przepadło: umiejętność Wytwarzanie prostych narzędzi (Mag Jan).” Kupionych gałęzi ani drzewa w Zrozumieniu osobno nie wymienia, a gdy żaden mag nie miał w niej wprawy, komunikat o niej milczy. Broń, narzędzia i ubrania zrobione przez maga zostają ze swoimi liczbami, także z ciosami z „Mocnego wiązania” (D-473).
   - **Drzewa i czynności, które wchodzą.** Zrozumienie, które zna „Wytwórz” i wyrób danego drzewa, dostaje to drzewo przy przeniesieniu: tłuk daje „Wytwarzanie broni”, sznur „Wytwarzanie narzędzi”, czapka z włókna „Wytwarzanie ubrań”, a z drzewami wchodzą „Napraw”, „Naostrz” i „Załataj” (D-195). Rzemieślnik z przeniesionej gry ma cztery nowe umiejętności z wprawą 0. Krzesiwa przeniesienie nie odsłania, choćby gracz miał kamienie w skrzynce, bo odsłania je zdarzenie, a zdarzeń czytnik się nie domyśla: krzesiwo wchodzi przy następnym zebranym kamieniu, którąkolwiek postacią.
   - **Programy, które robią tłuk albo sznur.** „Wytwórz”, „Napraw”, tłuk i sznur zostają w grze dla rzemieślnika, więc nie dostają wiersza ze starą nazwą ani powodu „nie działa w tej wersji: …”, a program przechodzi bez zmian:
     - w edytorze poza przejściem reguła „Wytwórz — Tłuk” stoi jak przedtem, bez żadnego powodu; nową taką regułę gracz doda tam dopiero wtedy, gdy zna rzemieślnika (D-196 po zadaniu 4);
     - w przejściu maga reguła jest pomijana (D-126) i ma powód „robi to rzemieślnik” (punkt 6), a działa następna; w przejściu rzemieślnika reguła działa;
     - tłuk i sznur na listach „Zabierz” i „Wynieś” działają jak przedtem: mag bierze je ze skrzynki, dopóki są, ale nowych już nie zrobi;
     - pętla zatrzymana przy przeniesieniu nie rusza sama i nie da się jej wznowić z jej kopii programu: kopia znika razem z pętlą, a „Puść w pętlę” bierze program z listy gracza (D-243; `startLoop` w `src/browser/sim/loop.ts`).
   - **Zdanie komunikatu o tych programach** (Q21 b). Po pozostałych zdaniach komunikatu (punkt 8 *To do* zadania o przenoszeniu zapisów) stoi: „Broń, narzędzia i ubrania robi i naprawia teraz rzemieślnik. Mag pominie te reguły w programach: Las nocą.”
     - Wymienia każdy program z listy gracza, który ma choć jedną regułę „Wytwórz” z wyrobem rzemieślnika (punkt 1, także sznur, nosidło i tarcza) albo „Napraw”. Nie patrzy, kto ostatnio szedł z programem, ani na to, czy mag tę regułę już wcześniej pomijał, np. bez kupionej „Naprawy”: program należy do gracza i może z nim pójść każda postać (D-170), a mag pominie te reguły zawsze.
     - Program, w którym nie działa też inny element, stoi w obu zdaniach o programach.
     - Bez takiego programu zdania nie ma. Nie ma go też, gdy zapis pochodzi z wersji tego zadania albo późniejszej, bo wtedy „teraz” byłoby nieprawdą; dotyczy to także uratowanego zapisu bieżącej wersji.
   - **Nowe pola.** Egzemplarz krzesiwa w skrzynce czytnik przenosi jak każdy egzemplarz, z liczbą użyć, skróceniem i zużyciem; zapis bez krzesiwa nie dostaje żadnego. Generator szansy „Oszczędnego krzesania” (punkt 3) stoi na liście pól pomijanych, bo należy do przejścia mapy, a wyprawy i pętle przy przeniesieniu się kończą; następne przejście zakłada własny. Zapis bez niego niczego nie traci.
   - **Zapisy w teście.** Pełny zapis wersji, którą zastaje cykl, zostaje w teście z tym, co ma z niego zostać; ma w nim być mag z wprawą i kupioną gałęzią „Wytwarzania prostych narzędzi” oraz program z „Wytwórz — Tłuk” i „Wytwórz — Sznur”, program z samym „Napraw” i program bez takich reguł. Test sprawdza oba zdania komunikatu: o utraconej umiejętności i o programach. Oczekiwania zapisów wcześniejszych wersji, które trzymają tę umiejętność, zmieniają się tak samo.
   - **Ścisłe wczytanie bieżącej wersji.** Odczyt zapisu przyjmuje krzesiwo ze skróceniem 0 (punkt 4): dziś przyjmuje skrócenie narzędzia dopiero od 1 (`src/browser/sim/saved-game.ts`, `PIECE_NUMBER_BOUNDS`, „a tool shortens by a whole minute at least”; main 6dfcbd7e; to samo mówi zdanie `guidelines/coding-saved-game.md` „ciosy, minuty, użycia i skrócenie narzędzia od 1”, które cykl zmienia razem z kodem, i test `tests/sim/saved-game-pieces.test.mjs`, „a tool kept piece by piece with no shortening or use”), a D-386 wymienia jako naruszenie „a game state made by the game's own functions in a play that the load refuses”. Nowych górnych granic liczb egzemplarza odczyt nie dostaje: z góry ogranicza dziś tylko ocieplenie, od 0 do 100, a test danych, który trzyma ocieplenie ubrań w tych granicach dla najwyższego poziomu dzisiejszego drzewa wytwarzania (`tests/sim/data.test.mjs`, „every row of clothing draws its insulation within 0 to 100, the bonus of a maker at the highest level of simple tools included”, z progami `SKILLS.toolmaking`), liczy odtąd premię do poziomu 4 (Q13.3 b) i trzy stopnie „Ciepłego splotu” — kaftan z futra najwyżej 40 + 2 + 3 + 6 = 51 %.


# Handoff — executor of slice 18

You are the executor of one slice of a planned change. The person who requested this cycle has delegated intermediate choices to the orchestrator; send questions to the orchestrator, never to the human.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant is "a slice, or the retry of a slice".
- Frozen task: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md` (the passages your slice needs are copied below; you do not open the plan).
- Report path: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-18-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-18/`
- Commit by path on the branch, messages in English in the manner of `git log`. Do not push.
- Node tests run one run at a time: never start two test commands at once, and run your focused checks only, never the whole gate (`npm test` with no file) and no full `progression` measurement.
- Before you commit, run `npx prettier --check` and `npx eslint` on the files you changed; the whole gate fails on either.
- Trust boundary: yes for the load of a saved game state, the reader and `src/server/**`. No operation that cannot be undone.
- The other files of the record directory are not yours to read.
- Earlier slices changed these files, so the line ranges the copied section gives are stale: `src/browser/sim/saved-game.ts:99-131`, `src/browser/sim/saved-game.ts:1615-1868`, `src/browser/sim/game.ts:236-300`, `src/browser/sim/game.ts:570-600`, `tests/sim/saved-game.test.mjs:5732-5865`. Find the passages by their headings and by search.

## From the orchestrator

## From the orchestrator

The readers of the earlier slices are: carried-numbers.ts, carried-programs.ts, carried-team.ts, carried-outings.ts, closed-outings.ts, kept-copy.ts, carried-trees.ts, completed-understanding.ts. Their reviews found holes at these joints: a bound on nested values that no test held; values of the document under keys the data no longer has, dropped silently; gear that could return twice; things dropped with no name in the losses. In your unit look at what the document holds, not only at what today's data list, give every bound a case that fails without it, and name every thing you do not give back (except the lost practice of an outing, which the task accepts with no naming). Write the part map changes following .the-way/elements/part-map/skill/SKILL.md.

## Your slice, copied from the plan

### Slice 18 — carrying: the reader's one entry, its report and its last gate

- **Goal:** `src/browser/sim/carried-save.ts` is the reader's one public entry. Given a document and the real
  moment it answers *too old*, *not readable*, or a game state with a report: *too old* below version
  24, *not readable* above the current version, with no whole version, or with no plain object as the
  game. It starts from a new game made at the moment, so the moment of making is new, and runs the
  units of the earlier slices in the spec's order: programs (`carried-programs.ts`, Slice 12), team
  (`carried-team.ts`, Slice 16), outings read and closed (`carried-outings.ts`, Slice 17;
  `closed-outings.ts`, Slice 13), the kept copy (`kept-copy.ts`, Slice 14), the trees after the
  practice is paid (`carried-trees.ts`, Slice 15), the Understanding (`completed-understanding.ts`,
  Slice 15). It reads itself the maps opened, the program choices, the last used and last entered
  program, the hints, the pace, the counters and what was seen on Wiedza. The report is plain data in
  the order the spec gives, with equal losses added up. The result is stamped with the save time and
  passed through `savedGame` and `loadSavedGame`; a refusal there is thrown as an error of the code,
  never given as an answer. The invariant of Foundation entries, row 37 gets its test here: over every
  place of the full documents and the table of hostile values, in the manner of the case „no value a
  document can hold, at any place of it, throws out of the load” of the strict load, carrying throws
  for none and the strict load takes each game it gives. The first case: the full document of the
  current version, carried, keeps the characters and the programs and reports the outing ended. The
  test carries `decision:` lines of Foundation entries, rows 1, 11, 14 and 31 and the `invariant:` line
  of Foundation entries, row 35. From slice 13 (closed-outings.ts, closedOutings): the goods given to it must not include a piece an outing already holds (for a loop, only the character's gear of the changed slots), or the piece is doubled; after it the caller drops the run and the loops and clears ruleCounts and paused, or the strict load refuses the state; the clock given to it is a readable, safe one. From slice 16: the team reader (carried-team.ts) keeps a gone branch under its raw key so that keptTrees of Slice 15 empties the tree, so keptTrees runs on every character it returns; the reader does not apply „known by having” (the archetype of a carried character and the tree of a skill with practice or ranks enter the Understanding, spec section of the Understanding) nor add a completed map to the opened maps — this slice does both and tests them. From slice 17: the pile of carried-team.ts counts the kinds kept piece by piece only through their pieces, carried-outings.ts adds them to the counts (withPieceCounts) and closed-outings.ts counts all items in counts; this slice uses one convention at every joint, with a test that the chest holds each such piece once. From the review of slice 17: the raw pile of carried-team.ts is not passed to closedOutings as given without bringing it to the closing's convention. From the review of slice 17: a run whose end is not null gives neither holding nor backpack back; the outing reader names lost gear one entry per kind with no count, while the notice writes „{rzecz} × {n}”: the losses this slice reports carry counts.
- **Change:** `src/browser/sim/carried-save.ts` · `tests/sim/carried-save.test.mjs` · `stryker.config.json` · `foundations/part_map.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` · `src/browser/sim/types.ts` · `src/browser/sim/document-checks.ts` · `src/browser/sim/saved-game.ts:99-131` version and types · `src/browser/sim/saved-game.ts:1615-1868` the game and the load · `src/browser/sim/game.ts:236-300` newGame · `src/browser/sim/game.ts:570-600` withSaveTime · `tests/sim/saved-game.test.mjs:5732-5865` hostile values and the places of a document · `foundations/part_map.md:30-48` simulation · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:130-232` 3. The units of the reader, to the test of the fields · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:32-36` To do, items 1 to 5 · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:61-67` Acceptance criteria · `foundations/decisions.md:59-200` D-04 · `foundations/decisions.md:4000-4077` D-206 · `foundations/decisions.md:684-769` D-213 · Foundation entries, rows 1, 11, 14, 31, 35, 37 and 42
- **Model:** strongest — it puts seven units into one order in which each rests on the ones before, and it holds the invariant of the whole reader
- **Risk:** trust boundary — the entry of the reader of a stored document
- **Checks:** `npm test -- tests/sim/carried-save.test.mjs` · `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/quality/test_mutation_test_selection.py` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slices 12, 13, 14, 15, 16 and 17 · Foundation entries, rows 1, 11, 14, 31, 35, 37 and 42

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Zapis starszej wersji, od 24 wzwyż, przechodzi do gry częściami: osobny czytnik bierze to, co rozumie, a resztę pomija i wymienia graczowi. — entry: D-206
- Settlements to record, row 2 — Zapis bieżącej wersji, którego ścisłe wczytanie nie przyjmuje, przechodzi przez ten sam czytnik, a konsola dostaje jedną linię bez treści zapisu. — entry: D-213
- Settlements to record, row 4 — Wyprawa i pętle trwające w chwili przeniesienia kończą się: wyposażenie wraca do postaci, plecak idzie do skrzynki, a wprawa czekająca w pętli jest wypłacona. — entry: D-546

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — D-04 — the moment of making of a carried and of a restored game — D-04
- Foundation entries, row 11 — D-206 — a save from version 24 up is carried in parts — D-206
- Foundation entries, row 14 — D-213 — a refused document of the current version goes to the reader, with one console line; the strict load is the last gate — D-213
- Foundation entries, row 31 — Outings — a carried run and loops end; what returns, what is paid, the order of room in the chest, an unsettled end, the program kept from the copy — entry: D-546
- Foundation entries, row 35 — save-version — nothing of a save of another version enters the game except through the reader, from version 24 on; check: `tests/sim/saved-game.test.mjs` and the tests of Slice 18
- Foundation entries, row 37 — The reader — it throws for no document value, and every game it gives is accepted by the strict load; in place of previous-save-programs-reader; check: `tests/sim/document-checks.test.mjs` from Slice 3, `tests/sim/carried-save.test.mjs` from Slice 18 — entry: saved-game-reader
- Foundation entries, row 42 — Part map, *simulation*, *Trust boundary* — `previous-programs.ts` out, the reader's files in; each change written by the slice that removes or adds the file — entry: no entry

## Current ranges of the foundation entries

These hold where they differ from the ranges in the copied section. Read each whole.

- simulation: not found in the worktree (withdrawn or written by a slice)
- `foundations/decisions.md:59-199` D-04
- `foundations/decisions.md:3991-4052` D-206
- `foundations/decisions.md:682-765` D-213
- `foundations/invariants.md:1387-1396` saved-game-reader
- `foundations/decisions.md:4470-4488` D-546
- `foundations/invariants.md:1047-1056` save-version

## Passages the slice's Read names

### From `spec.md`, lines 130-232

### 3. The units of the reader

**Chosen: a separate lenient reader that calls the strict checks one value at a time, and a strict load as its last gate.**

`loadSavedGame` keeps its behaviour. The small checks inside `saved-game.ts` that read one value — an identifier, a count, a piece, a gear slot, the wear, a skill entry, a program's envelope — are exported from that file for the reader, together with one function that runs a check and gives "nothing" when it refuses, letting every other error through. No check is copied, and none moves out of the file D-425 excepts.

| Unit | What it does | How it is used | Depends on |
|---|---|---|---|
| **Carrying** (the reader's one public entry) | Takes the document and the real moment. Gives either *too old*, *not readable*, or a game state with a carrying report. Runs the units below in order and passes the result through the last gate. | The page's opening function. | all below, `loadSavedGame`, `newGame`, `withSaveTime` |
| **Programs** | Reads the list of programs: numbers, names, contents, gone parts. | Carrying. | rows of old names, program check |
| **Team** | Reads the characters, their gear and wear, the chest and its pieces, the resurrections. Whatever does not fit goes to a pile *taken-off gear*. | Carrying. | strict checks, rows |
| **Closing of outings** | Ends a manual run and the loops of a team: gear back, backpack to the chest, waiting practice paid, an unsettled end settled. Gives the team and what did not fit. | Carrying, and the reset's field „Mapy”. | `teamAtRunEnd`, `waitingPractice`, `paidPractice`, the settlements of `resurrection.ts` |
| **Unsaved copy** | Keeps the unsaved changes of a manual run's copy as a new program. | Carrying, and the reset with „Mapy” or „Postacie”. | `programs.ts` |
| **Trees** | Empties each tree whose bought ranks cannot be held today; names it. | Carrying, after the practice is paid. | `skills.ts` |
| **Understanding completed** | Adds what follows from what is held. | Carrying. | `understanding.ts`, the data |
| **Reset by scope** | Takes a game state, a scope and the real moment; gives a game state. | The page, after the window's confirmation. | closing of outings, `newGame` |
| **Opening of a save** (page) | Takes a document; gives the game to show, with the notice to show and whether to save at once. | The load from the server, the state kept over an expired session (D-211), and the restore. | `loadSavedGame`, carrying |

The reader stands in files of its own beside `saved-game.ts`, split along these units, each under the limit of D-425.

#### The opening of a save

1. The strict load accepts: the game goes on as today, with no notice.
2. The strict load refuses, and the version is a whole number from 24 up to the current one: carrying. For the current version the notice begins with the sentence of the damaged save, and the page writes one console line with the fact, the version and the kind of the refusal, and nothing of the document.
3. Otherwise — older than 24, above the current one, no readable version, or no plain object as the game — today's refusal: a new game with the sentence of D-96.

A carried or rescued game is saved at once with the mark. After a raise the server moves the old save by its version anyway; after a rescue the mark is what moves it. Once that save stands, the next load is strict, so the notice stands once. If the save fails and the player reloads, the same old document is carried again and the notice stands again, which is true. The kept state of D-211 takes the same path.

#### What each part does with a bad or unknown value

The base is a new game made at the given moment; the parts below are put into it.

- **Document.** An unknown extra field is passed over; a missing one counts as unreadable, and only its own part suffers. An unreadable whole part, such as the team or the chest, leaves that part as in a new game, and the report names it by its name on the screen.
- **Programs.** A lost program is named by its name. A program with an unreadable name takes the name of a new program; a name already taken is numbered as D-169 gives. An unreadable or repeated number becomes the next free one. The content revision starts at 0 (nothing remembered compares with it, D-441). With no readable program the game holds one empty program, as a new game does. The rules and groups keep their order and identities.
- **Characters.** Lost, and named, only when the archetype is unknown or unreadable; its gear goes to the pile. An unreadable name becomes the word of the archetype as its name; an unreadable generation becomes 1; an unreadable or repeated number becomes the next free one, and then no choice or outing is tied to it. Unreadable practice counts as 0 and the skill is named. A skill the archetype does not teach today is lost and named; a skill it teaches and the document lacks comes with practice 0.
- **Known by having.** The archetype of a carried character, and the tree of a skill in which it has practice or ranks, enter the Understanding if missing, since the strict load wants them and the character is proof of them.
- **Gear and pieces.** A good item in a slot it no longer fits, or in a slot that is gone, goes to the pile. A piece kept one by one whose numbers are unreadable is lost and named; so is an unknown item. In the chest, the count of such a kind follows its readable pieces. Unreadable wear counts as a new piece's.
- **Maps.** An unknown map is lost and named. A map a character completed enters the opened maps if missing.
- **Choices, hints, pace, counters.** The program choice of a character and the last used and last entered program are kept where they name a carried program, otherwise dropped in silence; hints likewise. An unreadable pace becomes a new game's. Each counter is the larger of the document's and one above the greatest number in use, by the rule of *Numbers*.
- **Numbers.** A value may pass its own check and still not bear being added to, so these rules hold everywhere the reader reckons, and the first one also in the closing of outings and the kept copy when a reset uses them:
  - *A sum* — practice paid from a loop or a run, counts of an item or of a trip position put together, pieces put into the chest — that would pass the largest safe integer stops at it. Nothing is named as lost: no player reaches such a number by playing.
  - *A number that hands out the next one* — of a character, of a program, and the two counters — is readable only up to 2^52. A greater one counts as unreadable: the thing gets the next free number, and the counter is reckoned from the numbers in use. The document's size bounds how many numbers the reader can give, so the next one is always safe.
  - A moment of the resurrection's clock from which the next one cannot be reckoned as a safe integer counts as unreadable.
- **Resurrections.** The spent uses are kept, cut to today's number; an unreadable moment of return starts the clock anew from the given moment.
- **What the player has seen on Wiedza** is kept, lowered by the entries that are gone; the entries carrying adds count as not seen.

#### The closing of outings

- **A manual run** counts as ended when its death or its completion is held and is not null.
  - *Going on:* gear and wear return as the end of a run returns them, slots the player changed meanwhile included; the backpack goes to the chest whatever the bring list and the exit cap, which the task's „ile się zmieści” does not name; its practice is lost.
  - *Ended:* nothing is given back, since the end already gave it. A first completion not settled is settled at the given moment. A death not settled is settled the same way, so that carrying never spares the penalty of a death; the task names only the completion, and this is the reading taken for the other case.
- **A loop** pays the practice of its finished runs and of the run going on, as „Zatrzymaj” does, gives the gear back, and its backpack goes to the chest too.
- **Room in the chest.** First the pile and all gear returned to a slot changed meanwhile, then the backpack of the manual run, then those of the loops in the order of the characters. What does not fit is named with its count. A chest over its capacity takes nothing and loses nothing (D-386).
- **An outing whose own data are unreadable** gives what can be read of it and ends. An outing of a character that was lost gives its gear and backpack to the chest and pays no practice.
- The lists of stopped loops, the report on absence, the map of the run and its discoveries are not carried.

#### The unsaved changes of the copy

The task's Q15 settles it: they are kept as a new program „{name} (z wyprawy)”.

- **When.** A manual run is closed by carrying, or by a reset with „Mapy” or „Postacie” and without „Programy”, whether it was going on or had ended, since the copy can be edited after a death too. With „Programy” ticked as well, the copy goes with the programs. „Programy” alone leaves the run and its copy.
- **What counts as unsaved.** The game's own measure (`copyHasUnsavedChanges`): the copy differs from the content it was last taken from or saved into, or its program is no longer on the list. A copy that equals what its program holds at the closing adds nothing. In carrying, the copy, its base and the program are compared after the reader has read all three, so a gone or renamed element alone is no change. A program lost by the reader is no longer on the list, so a readable copy of it is kept.
- **The new program** stands at the end of the list under the next number, at content revision 0, with the content of the copy; gone parts stand in it as in any program. Its source program stays untouched, and no character's choice moves to it.
- **Its name** is the name of the copy's program, or the name that program had when it was deleted, with „ (z wyprawy)”; where that is taken, it is numbered as D-169 gives. With no readable name the name of a new program stands in for {name}.
- **Limits.** The game limits neither the length of a program's name (D-169) nor the number of programs, and the numbers cannot run out: carrying follows the rule of *Numbers*, and in a reset only a save the player crafted could hold a counter at the bound, which then fails as every new program of that game does today. The save's size does not stop it either: the document already held the copy and its base beside the run, and all but the copy goes. So no case is left today in which the program cannot be added, and no sentence is built for one. A change that brings such a limit adds the sentence that Q15 asks for: the notice says so plainly and the source program stays untouched.
- **An unreadable copy** is lost and named in „Przepadło” under the name it would have had. An unreadable base counts as a difference.
- **What the player reads.** The notice after carrying, and the sentence after the reset, name the new program. Before a reset with „Mapy” or „Postacie” and without „Programy”, the window says that the unsaved changes from the run will be kept as a separate program — only when there are some; with „Programy” it says that they are lost with the programs.
- **A loop** has no such changes: the player cannot edit the program it goes on.

This is one unit, used by carrying and by the reset: it takes the list of programs, the next number and the copy, and gives the list with or without the new program and the name it gave.

#### The trees

After the practice is paid, a tree is kept whole when for every bought branch: the branch is in the data and belongs to that skill; its ranks are no more than today's; the character's practice reaches its tier; and the cost of all ranks in the tree is at most the points the practice has earned. The last comparison is made on earned and spent points themselves, since `skillProgress` never shows a shortage. Otherwise the whole tree is emptied and named with the skill and the character. A renamed branch stays bought.

#### What follows from the discovered

The held part of the document joined with what a new game holds from its start (so D-403's case passes), then these repeated until nothing new comes:

- a skill tree enters where the Understanding holds a pair of verb and target the tree grows — not where the data give the tree an event of its own;
- an entry of the data enters where its event *is* the discovery of a held entry: „tree discovered” of a held tree, „attacked” by a held creature, „met” of a held archetype, „tile holds” of a held item.

Any other event — something gathered, crafted, lit, beaten, a full backpack, the first exploration — is something the player probably lived through, so it adds nothing. An archetype that the data add with an event of its own is likewise not given.

#### The carrying report and the notice

The report is plain data: carried or rescued; whether an outing ended; the emptied trees; the losses in the order archetypes and characters, skills, items with counts, maps, discoveries, programs, unreadable parts; the names of the programs that hold a gone part; the name of the program made from the copy. The view makes the sentences of point 8 and the one of Q15 from it and shows only those with something to say. Equal losses are added up („tłuk × 2”). A gone part a program already held in the current version is listed again after a rescue, since the sentence is true.

#### The last gate

The state is stamped with the save time and passed through `savedGame` and `loadSavedGame`. A refusal there is a defect of the reader's code, so it is thrown: the page treats it as an error and the server's save stays. The player then cannot play until a fix, as today with an error of the load; the alternative, a new game over the save, loses the save.

#### The test of the fields

The tests hold the full current documents, of three kinds: a manual run going on, with unsaved changes of its copy, and a loop; a run that ended, whose copy's program was deleted; and headquarters with no outing. One test over them:

1. Every field of the document — each key at each depth, elements of lists and entries of tables each counted as one place — holds in at least one document a value that is not empty and, unless it is on the list of skipped fields, not what the reader puts in for a missing one.
2. For each such place, the place is taken out of the document in turn and the document is carried. If the place is on the test's list of skipped fields, the outcome — state and report — must be the same in every document; if it is not, the outcome must differ in at least one.
3. A row of the list that names no field of any document fails.

A new field with neither handling nor a row changes nothing in the outcome and fails point 2 with its name. The list of skipped fields stands in the test, each row with its reason; the product would have no use for it. A row names one field. A row for a whole branch of the document is allowed only for the report on absence, the lists of stopped loops, the map of a run, its running activity, its encounter and its counters, of which the reader opens nothing.

Beside it, the numbers at their edge, which the strict load of the document's own version admits: a loop's waiting practice of 9007199254740991 beside practice 1 in the same skill; a character, a program and each counter at 9007199254740991; two trip positions of one gone name and two items merged by a made-up *became* row with counts at that bound; a resurrection moment at both ends of the safe integers. Each is carried with no exception and passes the last gate.

### From `task.md`, lines 32-36

1. Gra przenosi starszy zapis. Osobny czytnik, obok ścisłego wczytania bieżącej wersji, bierze ze starego dokumentu znane części i wkłada je do świeżej gry; część, której nie rozumie, pomija i podaje jej nazwę (Q1). Pierwsza przenoszona wersja to 24 (Q2). Starszy zapis kończy się jak dziś: nową grą ze zdaniem z D-96.
2. Przechodzą: postacie (imię, archetyp, wprawa, wyposażenie ze zużyciem, przebyte mapy, pokolenie), skrzynka z egzemplarzami, zużyte wskrzeszenia, Zrozumienie, otwarte mapy, programy z planem wyprawy i wybór programu przy postaci, pokazane podpowiedzi samouczka, tempo i liczniki numerów programów i postaci. Zła wartość jednej rzeczy zabiera tylko tę rzecz (egzemplarz, umiejętność, program), a nie całą postać. Postać o archetypie, którego gra nie ma, przepada, a jej wyposażenie idzie do skrzynki.
3. Drzewo umiejętności zostaje kupione, jeśli wszystkie kupione stopnie da się mieć według nowych danych. Wraca puste, z oddanymi punktami, gdy kupiona gałąź zniknęła, ma mniej stopni, wymaga wyższego poziomu, niż postać ma, albo całość kosztuje więcej punktów, niż postać ma (Q3).
4. Trwająca wyprawa się kończy: postać odzyskuje założone wyposażenie, a zawartość plecaka idzie do skrzynki, ile się zmieści. Pętle się zatrzymują tak samo, z plecakiem do skrzynki, a czekająca w nich wprawa jest wypłacona. Wyprawa, która już skończyła się przejściem mapy albo śmiercią, zamyka się jak „Zakończ”: niczego nie oddaje drugi raz, a nierozliczone pierwsze przejście mapy najpierw się rozlicza. Przepada wprawa z trwającej wyprawy ręcznej i czas pętli od ostatniego zapisu (Q4).
5. Gra dopisuje do Zrozumienia to, co wynika wprost z już odkrytego, np. nowe drzewo dla czynności odkrytej dawno; postać dostaje nowe umiejętności swojego archetypu z wprawą 0 (Q6).

### From `task.md`, lines 61-67

### Acceptance criteria

- Test trzyma po jednym pełnym zapisie każdej przenoszonej wersji i sprawdza, co z niego zostało i co zostało nazwane jako utracone.
- Każda kombinacja pól okna „Zacznij od nowa” daje grę, którą ścisłe wczytanie przyjmuje i w której da się założyć postać, jeśli żadnej nie ma, i wysłać ją na mapę.
- Test wymaga, żeby każde pole pełnego zapisu bieżącej wersji było albo przeniesione, albo wymienione wprost jako pomijane; nowe pole bez jednego z tych dwóch oblewa test (Q1).
- Test oblewa zmianę, która usuwa z danych gry element możliwy w programie, przedmiot, umiejętność, gałąź, mapę, stworzenie albo archetyp bez wiersza ze starą nazwą.
- Żadna wartość, jaką może zawierać stary dokument, nie powoduje wyjątku, a błąd kodu czytnika zostawia zapis na serwerze nietknięty, jak dziś (D-213).

## Working copies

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

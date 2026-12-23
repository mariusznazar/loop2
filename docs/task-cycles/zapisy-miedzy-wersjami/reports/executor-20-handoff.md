# Handoff — executor of slice 20

You are the executor of one slice of a planned change. The person who requested this cycle has delegated intermediate choices to the orchestrator; send questions to the orchestrator, never to the human.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant is "a slice, or the retry of a slice".
- Frozen task: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md` (the passages your slice needs are copied below; you do not open the plan).
- Report path: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-20-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-20/`
- Commit by path on the branch, messages in English in the manner of `git log`. Do not push.
- Node tests run one run at a time: never start two test commands at once, and run your focused checks only, never the whole gate (`npm test` with no file) and no full `progression` measurement.
- Before you commit, run `npx prettier --check` and `npx eslint` on the files you changed; the whole gate fails on either.
- Trust boundary: yes for the load of a saved game state, the reader and `src/server/**`. No operation that cannot be undone.
- The other files of the record directory are not yours to read.

## Your slice, copied from the plan

### Slice 20 — one full document of each carried version, and the numbers at their edge

- **Goal:** `tests/sim/carried-versions.test.mjs` holds one full document of version 24 and one of version 25 and
  writes out, for each, what stayed and what was named as lost when `src/browser/sim/carried-save.ts`
  of Slice 18 carries it. The document of version 24 is the test's own full document as it stood
  before commit `0b7b33d4`, taken with `git show 0b7b33d4^:tests/sim/saved-game.test.mjs`; that of
  version 25 is the one at the plan's base, `git show 32172129:tests/sim/saved-game.test.mjs`. They
  stand in `tests/sim/carried-documents.mjs`, whole and unchanged. A case compares every identifier
  the document of version 24 holds with today's data and finds each there, so the empty tables of
  former names of Slice 4 are right. Beside them stand the numbers at their edge that the spec lists,
  each carried with no exception and through the last gate, and the merges and renames shown with
  made-up former names, *removed* and *became*, given to the reader. The two identifiers numbered
  9007199254740991, of a character and of a program, are inputs of the reader only, since the strict
  load does not admit them. The first case: the document of version 24 keeps its characters and its
  programs. A fault of the reader found here is fixed in the file that holds it only where the fix is
  a line or two, and named in the report; otherwise it is reported. The test carries the `invariant:`
  lines of Foundation entries, rows 35 and 37.
- **Change:** `tests/sim/carried-versions.test.mjs` · `tests/sim/carried-documents.mjs` · `stryker.config.json`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` · `src/browser/sim/types.ts` · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:98-128` 2. The rows of old names and the test that demands them · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:158-234` What each part does with a bad or unknown value, to the test of the fields · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:290-292` Settled by the orchestrator after the review of the revision · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:61-67` Acceptance criteria · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:152-162` Co robi autor zmiany kształtu zapisu · Foundation entries, rows 35 and 37
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/carried-versions.test.mjs` · `npm test -- tests/quality/test_mutation_test_selection.py` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slices 4, 18 and 19 · Foundation entries, rows 35 and 37

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 35 — save-version — nothing of a save of another version enters the game except through the reader, from version 24 on; check: `tests/sim/saved-game.test.mjs` and the tests of Slice 18
- Foundation entries, row 37 — The reader — it throws for no document value, and every game it gives is accepted by the strict load; in place of previous-save-programs-reader; check: `tests/sim/document-checks.test.mjs` from Slice 3, `tests/sim/carried-save.test.mjs` from Slice 18 — entry: saved-game-reader

## Current ranges of the foundation entries

These hold where they differ from the ranges in the copied section. Read each whole.

- `foundations/invariants.md:1047-1056` save-version
- `foundations/invariants.md:1387-1396` saved-game-reader

## Passages the slice's Read names

### From `spec.md`, lines 98-128

### 2. The rows of old names and the test that demands them

**Chosen: one data file of rows, and one register of identifiers in the tests.**

**The rows** stand in `src/browser/sim/data/former-names.ts`, one table per catalogue, keyed by the identifier the data no longer hold.

- Catalogues: actions, conditions, connectives, places of the gear, items, skills, branches, maps, creatures, archetypes. A resource of a map is always an item of the same identifier, so the items cover the resources.
- A row says one of two things: *removed*, with the old name as the player read it — for an action or a condition its label alone — or *became*, with the identifier that took its place.
- The unit has one use: give it a catalogue and an identifier, and it answers "today's identifier", "gone, with this name" or, with no row, "gone, with the raw identifier as the name". It follows *became* from row to row until it reaches today's data or a *removed* row.
- The reader uses today's table by default and accepts another one, so a test can hand it rows of made-up content.
- No identifier has left the data since version 24, so the tables start empty; a test of the data compared with the full save of version 24 confirms it. `FORMER_ACTION_ITEMS` goes, since it serves versions before 24.
- Hints and slots of the gear need no row: a hint is no thing the player loses, and a slot that is gone sends its gear to the chest under the item's own name.

**When both identifiers of a *became* row stand in one document** (two things merged into one): counts of an item and pieces add up (see *Numbers*); maps and discoveries join; of two skills or two branches of one character the one under today's identifier stays and the other is named as lost.

**The register** stands in a test file of its own under `tests/sim/`: every identifier each catalogue has had since version 24, written out. The test fails, naming the line or the row to write, when:

1. a registered identifier is neither in today's data nor in a row — the removal without a row the task asks about;
2. an identifier of today's data is not in the register — without this a later removal of it would go unseen;
3. a row stands for an identifier that is still in the data, or for one the register lacks;
4. a chain of *became* rows does not end in today's data or in a *removed* row, or runs in a circle.

A control shows on made-up catalogues that each of the four fails.

**Rejected:**

- *Taking the known identifiers from the full saves the tests hold.* No register to keep, but a save holds only what its game had, and an identifier added and removed between two raises of the version, or added with no raise, is never seen.
- *Comparing the data with an earlier commit through git.* Nothing to write by hand, but the tests also run where git tracks nothing (the mutation tool's sandbox), and a shallow clone in CI lacks the commit.
- *Leaving a removed entry in the data with a flag.* The name stays where it was, but every loop over the catalogue would have to skip it.

Cost: whoever adds a map, an item or a branch writes one more line in the register, as `content-identifiers` already asks for maps, resources, items and archetypes. The register does not take over that list, since that test also needs the names. Cost if wrong: low; the table and the register can move with no change of the save.

### From `spec.md`, lines 158-234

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

Beside that: one full document of each carried version (24, 25, and each version that stops being current), with what stayed and what was named as lost written out. The document of version 24 is taken from the test's own full document as it stood before commit `0b7b33d4`.

### From `spec.md`, lines 290-292

### Settled by the orchestrator after the review of the revision

D-04 is among the decisions the change writes: every save and every strict load of a stored game keep the moment of making, and a carried or restored game takes the moment of the carrying or of the restore. The verification of D-04 gets those two paths. In *The test of the fields*, a character or a program numbered 9007199254740991 is an input of the reader only; the strict load of its own version does not admit it.

### From `task.md`, lines 61-67

### Acceptance criteria

- Test trzyma po jednym pełnym zapisie każdej przenoszonej wersji i sprawdza, co z niego zostało i co zostało nazwane jako utracone.
- Każda kombinacja pól okna „Zacznij od nowa” daje grę, którą ścisłe wczytanie przyjmuje i w której da się założyć postać, jeśli żadnej nie ma, i wysłać ją na mapę.
- Test wymaga, żeby każde pole pełnego zapisu bieżącej wersji było albo przeniesione, albo wymienione wprost jako pomijane; nowe pole bez jednego z tych dwóch oblewa test (Q1).
- Test oblewa zmianę, która usuwa z danych gry element możliwy w programie, przedmiot, umiejętność, gałąź, mapę, stworzenie albo archetyp bez wiersza ze starą nazwą.
- Żadna wartość, jaką może zawierać stary dokument, nie powoduje wyjątku, a błąd kodu czytnika zostawia zapis na serwerze nietknięty, jak dziś (D-213).

### From `task.md`, lines 152-162

## Context

### Co robi autor zmiany kształtu zapisu

Reguła zakłada, że to zadanie jest już scalone; dotyczy każdego następnego, które zmienia kształt zapisu.

1. Podnosi wersję zapisu o jeden, jak dziś, i dopisuje nowe pole do pełnego zapisu bieżącej wersji w teście.
2. Mówi, co czytnik robi z nowym polem: przenosi je (i jaką wartość dostaje zapis, który go nie ma) albo wymienia je jako pomijane. Bez tego test nie przechodzi.
3. Gdy usuwa z danych gry czynność, warunek, przedmiot, umiejętność, gałąź, mapę, stworzenie albo archetyp, dopisuje jeden wiersz z jej starą nazwą. Gdy ją przemianowuje, dopisuje jeden wiersz „stare → nowe”.
4. Zapis wersji, która przestaje być bieżąca, zostawia w teście w całości, z tym, co ma z niego zostać.
5. Samych zmian liczb i nowych gałęzi drzew nie opisuje nigdzie: czytnik sprawdza przy najbliższej zmianie wersji, czy kupione stopnie da się dalej mieć. Do tego czasu drzewo zostaje takie, jakie jest, jak dziś.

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

# Spec — loop2: postać i programy przechodzą do nowej wersji zapisu gry, a reset da się zrobić częściami

- Task: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md`
- Open choice: four choices the settlements leave open —
  (1) the shape of a program element or trip-plan thing the game no longer has;
  (2) the place of the rows of old names, and the test that demands them;
  (3) the units of the reader beside the strict load, and the test of its fields;
  (4) the way restore and the partial reset reach the server.

## Intent

A game saved by an older version goes on in the new one: the player keeps the characters, the chest, the discoveries and the programs, loses only what the new version does not understand, and reads what that was. A player who wants to start again picks what to erase and can take it back. Someone who later changes the shape of the save normally writes nothing for the reader but one line of a test, and one row where the change removes or renames something.

## Goals and non-goals

Goals:

- Saves of version 24 and every later one are carried in parts; a current-version save the strict load refuses is rescued by the same code.
- A program keeps an element the game no longer has in its place, under its old name, passed over by the game and untouched by edits elsewhere.
- Losses are data the reader returns, so the notice can name each of them.
- A reset by scope and a restore, both built on what the server already does.
- Tests that stop a later change which forgets the reader.

Non-goals:

- No chain of steps from version to version, no history of saves, no new server route, no new table or schema step.
- No reset or restore for accounts without the privilege.
- No revival: an element once marked as not working stays marked in later versions, also when a later version brings the thing back; the player replaces it by hand.
- No guess of events the player probably lived through.
- No merge of two games or of two lists of programs. The unsaved changes of a map run's copy are no other list: they are kept as a program of their own (task, Q15).

## Constraints

- **Strict load.** `loadSavedGame` stays the one door into the game (D-213, D-386). It repairs nothing, and whatever the reader or a reset makes must pass it.
- **One checked file.** D-425 lets `src/browser/sim/saved-game.ts` stand over 800 lines because it "keeps the whole turning of a saved document into game state, or into a refusal, in one checked file at a trust boundary". The strict checks therefore stay in it.
- **Trust boundary.** The document is crafted input. The reader throws for no value a document can hold, reads own data properties only, looks identifiers up as own keys only, and goes no deeper into conditions than `CONDITION_DEPTH_BOUND`. It checks the form of a document with the functions of `document-checks.ts` and holds no copy of them.
- **A code error keeps the save.** An error of the reader's code reaches the page as an error, not as a refusal, and the server's save stays untouched (D-213).
- **Simulation module.** The simulation reaches neither clock nor console: the page gives the moment, and the page writes the console line. No module re-exports another.
- **One previous save.** The server holds one, replaced only in the transactions the invariant `previous-save-slot` names (D-399). The server reads nothing of the game's text.
- **Content by identifier.** No file outside `src/browser/sim/data/` names content by identifier or name (invariant `content-identifiers`).
- **Unchanged.** D-126, D-209, D-210, D-211, D-308, D-386.

Reasons of the existing code this change rebuilds, as the commits hold them:

- `src/browser/sim/previous-programs.ts`, commit `6a9283c4`: "The reader takes an unknown document of an older version and gives its programs in order, each through the program check of the editor; a program refused or an item of the wrong shape is skipped and named, the others go on." The new reader keeps "skipped and named, the others go on" and drops "a program refused" for an element that is merely gone, since the task asks exactly that.
- `src/browser/sim/document-checks.ts`, commit `776c0599`: "read a saved game and the programs of a previous save through one set of checking functions in a file of its own". Kept.
- The mark `afterRefusedLoad`, commit `3cc99126`: "move the stored saved game state to the previous save at an accepted save marked as the first after a refused load, whatever the version … The move at a marked save is the same move a higher version makes, once, in the same transaction, and writes no business event." This is the property choice 4 uses.
- The reset, commit `896b7509`: "The reset write reads the block, the privilege and the current save in one transaction and moves the current save into the slot, deleting the current row; blocked, unprivileged and nothing-to-move are distinct results." Kept for „Wszystko”.

## Decisions

### 1. The shape of an element the game no longer has

**Chosen: a small record of its own that holds only the name, standing in the element's place.** Called here a *gone part*: an object with the single field `gone`, the old name as the player reads it — in a trip list with `count` beside it.

| Where it stands | What it replaces | Example of the name |
|---|---|---|
| the action of a rule | the whole action, verb and target | „Wytwórz — tłuk” |
| a condition of a rule or a group, or one part of a list | that one condition, with its number and target | „Zapas poniżej 8 szt. · tłuk” |
| a list whose connective the game no longer has | the whole list | the name of the connective |
| a position of „Zabierz” or „Wynieś” | the item; the count stays | „tłuk” |

What it is in the types: the program's action, condition, condition part and trip position each admit a gone part. `Action`, `Condition` and the `TripEntry` of a run, a deposit, a loot or a judging do not. A running activity, a combat record, a bring list frozen at the start of a run and a judging's equipment thus never hold one, and the type checker shows every place that reads a program and must say what it does with one.

Rules of its life:

- **Name.** Not empty after trimming, at most 100 characters. It is made once, by the reader, and never looked up again, so the state needs no row to show it.
- **Strict load.** A saved program with a well-formed gone part loads as it stands. A gone part anywhere else is refused.
- **Making one.** Only the reader makes one. A stored gone part that the reader meets passes unchanged.
- **Editing.** The editor's check accepts a gone part only where the program before the edit held one of the same name in the same kind of place — action, condition, „Zabierz”, „Wynieś” — and no more of them than before. Moving a rule or a row, wrapping a row in a bracket and changing the count of a marked trip thing pass; adding one, doubling one or renaming one is refused. A copy of a program carries its gone parts. A copy of a run saved into a program compares with what that copy held.
- **Running.** A gone part of a condition does not hold, and it lies outside every repertoire. A rule with one in its action or anywhere in its condition is passed over whole, whatever the connectives (D-126), and a group with one in its own condition is passed over whole. A trip position with one is neither taken nor brought, and is left out of the sentences about what goes in and out, of the frozen bring list and of a judging.
- **Loop with nothing to bring.** The mark „Pętla nic nie zarobi do skrzynki” counts only the positions that work, since a list of gone things alone earns nothing.
- **What stands in its place.** The element's own place — the action, the row of the condition, the bracket of a gone connective, the trip position — always shows „nie działa w tej wersji: {name}”, in a map run and outside one, in a group that holds and in one that does not. This is a text of the element, not the reason of a rule, so D-308 says nothing about it and stays as it is.
- **Reason and bar.** The reason of a rule with a gone part is „nie działa w tej wersji: {name}”, before every other reason of D-310; the first gone part in reading order, condition before action, gives the name. It is shown exactly where D-308 and D-310 show the reason of a rule outside the repertoire, so in a map run:
  - in a group whose condition holds, the rule's bar is amber with that reason, whether or not the rule's own condition would hold;
  - in a group whose condition does not hold now, the rule is dark with no reason, as every rule there;
  - a group with a gone part in its own condition is dark, as a group outside the repertoire is, and has no reason of its own; every rule in it is dark with no reason. The player reads why in the place of the condition.
- **Fixing.** The element's own field shows the marked text as its present value and offers today's choices; choosing one replaces the gone part. Deleting works as for any row, rule or position. The marked text is never among the choices of another field.

When the reader makes one:

- An action, or a condition that is no list, whose `kind` is a text and which the check of a stored element refuses — the kind is gone, its target is gone, the verb no longer takes that target, or its number is unreadable — becomes a gone part.
- Its name is composed as the player reads that element today: label, number and target. A piece the data no longer hold takes the name of its former row, and with no row its raw identifier. An unreadable number or target is left out.
- An element renamed in the data, target included, is translated to its new identifier and works on; no gone part is made.
- What has no text `kind`, is no list, is nested deeper than the bound or would have a name over 100 characters cannot be named. Its program is lost and named in „Przepadło”.
- A trip position whose item is gone or unknown and whose count is good becomes a gone part; two of one name in one list become one with the counts added (see *Numbers*). A position with no readable item text or a bad count costs its program.

**Rejected:**

- *A new kind „gone” inside `Action` and `Condition`.* Fewer types, and the discriminator `kind` stays everywhere. But every table keyed by the kinds — labels, minutes, prices, counts by action, the picks — gets a kind with no row, and a running activity or a combat record could hold one. Each such place fails at run time instead of at the type check.
- *Keeping the old element as it was, looking its name up when shown.* It would allow a revival. But the state would hold unchecked data from a document, and the row of the old name would be needed in every later version by saves already in the current shape.
- *A mark on the rule beside a legal stand-in element.* Little change of types, but the program would hold an element the player never wrote, and any place that forgets the mark runs it.

Cost if wrong: the shape goes into the saved document, so changing it later is one more raise of the version, with this same reader to carry it. Cost accepted: no revival, and about a dozen places of the view and of `balance/` that must handle the new case.

The document and the state hold the same shape, so `SAVED_GAME_VERSION` becomes 26 with no other new field.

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

Beside that: one full document of each carried version (24, 25, and each version that stops being current), with what stayed and what was named as lost written out. The document of version 24 is taken from the test's own full document as it stood before commit `0b7b33d4`.

**Rejected:**

- *One reader with a switch „strict or lenient” inside `saved-game.ts`.* No second walk over the document. But each line of the strict load gets a second meaning, the file at the trust boundary grows, and D-213's "trimming and repairing nothing" could no longer be read from the code.
- *A schema that describes the document once, from which both the strict and the lenient reading follow.* The field test would come free. But it rewrites 1462 lines of checked code whose rules mostly bind several fields together, for no gain the player sees.
- *Moving the shared checks into a third file.* Cleaner imports, but it breaks the reason of the exception in D-425, so a human would have to accept a change of that decision.

Cost if wrong: the units are inside the simulation and can be redrawn with no change of the save. The greatest risk is in the losses not named; the test of the full documents and the last gate cover it only for the values they hold.

### 4. How restore and the partial reset reach the server

**Chosen: both are an ordinary save with the mark `afterRefusedLoad`; „Wszystko” keeps the route `POST /api/saved-game-reset`.** The server gets no new route and does nothing new.

What the mark says becomes wider: "this save replaces the stored game by another game, so keep the stored one". Its name in the body stays, since an open older tab sends it.

**The steps**, the same for each, after the confirmation:

1. The control is disabled and the game takes no command. The saver sends the present game and waits for the answer, as before a logout, a request already on its way first. From the moment that last request is sent the game *stands still* (below). Anything but `saved` ends here: nothing changed, the game goes on, one sentence says so, and a conflict, an outdated page or an ended session goes its usual way (D-209, D-210, D-211).
2. The next game is made:
   - *Partial reset:* the reset by scope, on the state just saved.
   - *„Wszystko”:* `POST /api/saved-game-reset`, then a new game at revision 0, as D-402 does today.
   - *Restore:* `GET /api/previous-saved-game`, then the opening of a save. No previous save, a failed fetch, or a document of a version older than 24, above the current one or not readable: nothing changes and one sentence says which; for the version, that this version of the game cannot read it.
3. Partial reset and restore: the page builds the game on the revision step 1 answered, with the mark waiting, and saves at once. The server moves the stored game to the previous save and writes the new one in one transaction.

**Standing still.** From the last request of step 1 until the act ends, the clock makes no reading, the store takes no result, and the saver sends nothing: no moment of saving, no 30-second check, no save on hiding the page, no retry. So the state held is the state saved, and the revision of step 1 is the one step 3 needs; no save of the old game can make a false conflict. On a success the old game leaves the page with its clock and saver. On any failure they start again, and the first reading passes the time that went by, as after a slow reading today. „Wyloguj” is not pressable meanwhile, as in D-402. The wait is bounded by the time limit of the account client's requests. An error that no code handled during it is D-323's: the page then builds no game.

**When the code fails on a restore.** If the reader or the strict load throws on the previous save, the present game stays on the screen and goes on, nothing is sent, one sentence says that the previous save could not be loaded, and the page writes the console line of a load failure, as for any load. The opening of a save therefore gives its caller the error as an outcome; it does not take the game off the page itself. The load at the start keeps today's sentence and screen.

Why this is a swap: step 1 makes the stored game the present one, so step 3 puts exactly it in the slot. The slot changes only in a transaction that also changes the current save, so a change made by another device between the fetch and step 3 makes step 3 a conflict and nothing is lost. If the page closes before step 3 is answered, the server still holds both games as they were. If step 3 fails, the saver retries with the mark, as after a refused load, and the player sees the sentence of D-208.

What the restored game shows: the notice of point 8 when it was carried or rescued, otherwise none. A restored current-version game catches up its absence as any load does. Every restored game, carried or strictly loaded, takes a new moment of making, the moment of the restore. Two games that came from one by a reset would otherwise share a moment while each hands out the same next numbers, and a badge of one could stand beside a character of the other, also in another browser that had no part in the swap. With a new moment each opening removes the judgings of the former one, as D-441 already gives. Cost accepted: after a restore the player judges the programs again, and the record of a map's creature (D-440) starts anew in that browser.

All five fields ticked by hand are „Wszystko”; one function of the simulation answers whether a scope is the whole, so the window and the page cannot differ.

**The reset by scope**

- Order: „Odkrycia” adds „Postacie”; then, for „Mapy”, the closing of outings, unless „Postacie” is ticked, which drops the outings with their backpacks; then, without „Programy”, the unsaved changes of the copy kept as a program; then the fields.
- *Postacie:* no character, no loop, no run, no list of stopped loops, no report on absence, no program choices; the resurrections full. The number for the next character goes on.
- *Skrzynka:* the chest and its pieces empty; going outings untouched. With „Mapy” the emptying comes after the closing. The window then says that the backpacks are lost. With „Mapy” alone, what does not fit in the chest is lost, and the window says that too.
- *Mapy:* the opened maps of a new game, no completed map of any character, no list of stopped loops, no report on absence.
- *Odkrycia:* the Understanding and the counts seen on Wiedza of a new game.
- *Programy:* one empty program under the next number; the choices, the last entered program and the counts by rule go as after the deletion of every other program, and a run going on keeps its copy, which then belongs to no program.
- *Everything:* a new game made at the given moment. In every other scope the moment of making, the hints, the pace and the counters stay.
- A scope with nothing ticked is a programming error; the window cannot confirm it.

**Who may do it.** In the browser one function of the account answers whether resets and the restore are offered, and both controls ask it. On the server one function answers it from the account's flag, asked by the route of the previous save and by the reset inside its transaction. The business event `saved-game-reset` covers the whole reset alone. A partial reset and a restore write none, as a save after a refused load writes none: the server sees only a marked save and cannot tell them apart, and a further value in the body would be the browser's word, not a fact the server knows. The list in `guidelines/coding.md`, *Logging scope*, says so after the change. Opening them to everyone is then one line on each side. A partial reset cannot be refused by the server, since any account may send a marked save of its own game and the server does not judge games (D-07); it touches only that account's own two saves, as today.

**Rejected:**

- *A new route that swaps the two rows on the server.* One request instead of three, and no fetch. But the server would put back a game of an older version as the current one, which D-210 refuses to do by any other way; the browser would then carry it, saving a third game over the slot, and the swap would be gone.
- *Also „Wszystko” through a marked save, removing the route.* One way less. But the route is what holds the privilege on the server and writes the business event `saved-game-reset` (D-252); removing it loses both and rewrites its tests and D-402, for no change the player sees.
- *Every scope through the reset route with the scope in the body.* The privilege would hold for all of them. But the server would have to read and rebuild the game, which it never does (D-07, D-399).

Cost if wrong: small and on one side; a route can be added later with no change of the save. Cost accepted: „Wszystko” now fails when the present game cannot be saved, where today it goes on from the last stored save, losing up to the last minutes of play in silence.

### Settled by the orchestrator after the review of the revision

D-04 is among the decisions the change writes: every save and every strict load of a stored game keep the moment of making, and a carried or restored game takes the moment of the carrying or of the restore. The verification of D-04 gets those two paths. In *The test of the fields*, a character or a program numbered 9007199254740991 is an input of the reader only; the strict load of its own version does not admit it.

## Foundation entries

- **D-04** — see *Settled by the orchestrator*.

Decisions changed (the quoted sentence and the change stand in the task, *Decisions in play*):

- **D-96** — the sentence stays for a save discarded whole; a carried or rescued one gets the notice of point 8 (settlement 10).
- **D-204** — the field `afterRefusedLoad` also stands on the first save after a carrying, a rescue, a restore and a partial reset.
- **D-206** — a save from version 24 up is carried in parts; only an older one, or one the reader cannot open, is discarded whole (settlement 1).
- **D-213** — a current-version document the strict load refuses goes to the reader, with one console line; the strict load is the last gate of what the reader makes (settlement 2).
- **D-310** — the reason „nie działa w tej wersji: {name}” and its place before the others (settlement 5, the reason only).
- **D-399** — the same moves of the slot, with the mark's wider meaning.
- **D-400** — the privilege covers the restore and „Zacznij od nowa”; carrying needs none; one place decides on each side (settlement 9).
- **D-402** — „Zacznij od nowa” with its scope, the save sent before every reset, and the marked save of a partial one (settlement 8).
- **D-441** — a restored game takes a new moment of making, so its remembered judgings go; without it the sentence that a character or a program made later cannot meet a value of its number would be untrue after a swap.
- **D-173** — an outing closed by carrying or by a reset asks no question „Zapisać, odrzucić, wrócić?”; its unsaved changes are kept as a program (Q15).
- **D-118** and **D-195** — besides play, carrying adds to the Understanding what follows from the discovered, a skill tree with it (settlement 6).
- **D-169** — a program kept from a copy is named „{name} (z wyprawy)”; the numbering of a taken name covers it and a carried program, in place of a pulled one.
- **D-207** — besides the save at once after a carrying, a restore and a partial reset, no moment of saving counts while the game stands still.
- **D-403** — the case is completed by the reader, no longer discarded.
- Sentences elsewhere that name the pull, „Zacznij od zera”, the mark or what a program holds, corrected with no new choice: **D-44**, **D-280**, **D-507**, **D-514** and **D-532** (the names of the two controls and their waiting), **D-167** (the buttons of the list), **D-208** (a save at once after a carrying, a restore and a partial reset, in place of the pull), **D-435** (the wider meaning of the mark), **D-442** (a carried program starts at content revision 0, in place of a pulled one), **D-443** (the former verbs of versions before 24 are read no more), **D-491** (a part of a condition may be a gone part), **D-181** (so may a position of the trip plan).

D-308 is named here as unchanged on purpose: the reason of choice 1 stays within it. D-252 stays too, its list of events being in `guidelines/coding.md`.

Decisions new:

- **In place of D-401** — „Przywróć poprzedni zapis” swaps the present game and the previous save; every reset first puts the present game away (settlement 7).
- **Trees** — a carried tree is emptied only when its ranks cannot be held today (settlement 3).
- **Outings** — a carried run and loops end; gear returns, backpacks go to the chest, waiting practice is paid, unsaved changes of the copy become a program (settlement 4, Q15). It also holds the order of the room in the chest and the settling of an unsettled end.
- **Gone elements** — an element the game lacks stays in its place as its old name, is passed over, cannot be added and is not revived (settlement 5; choice 1).
- **Understanding** — carrying adds only what follows from the discovered itself, and gives new skills practice 0 (settlement 6).
- **Rows of old names** — where they stand, what a row says, and the register that demands them (choice 2).

Invariants:

- **save-version**, changed — nothing of a save of another version enters the game except through the reader, from version 24 on.
- **previous-save-slot**, changed — the marked save named by its wider meaning; the moves stay the same three.
- **previous-save-programs-reader**, replaced by one about the reader — it throws for no document value, and every game it gives is accepted by the strict load.
- A new one — every identifier that ever stood in a catalogue since the first carried version is in the data or has a row.

Glossary: **previous save** (the replacement by a restore and a partial reset), **previous-save privilege** (restoring and starting anew), and one new term for the gone part, named as the player reads it, an element that does not work in this version.

Part map: the trust boundary of the document — `previous-programs.ts` out, the reader's files in; `former-names.ts` among the content data.

Guidelines:

- `coding-saved-game.md` — under „Wersja podnoszona razem z kształtem” the author's rule of the task's *Context* (settlement 11), with the register line for a new identifier added; the sentence about a document of every previous version.
- `coding.md`, *Logging scope* — the line of `saved-game-reset` says that it is the reset of the whole game, not of a part and not a restore.
- `coding.md`, `coding-simulation-module.md`, `coding-content-data.md` — the examples and lists that name the reader of previous programs; the rows of old names among the data.
- `testing.md` — the two-button sentences, the sentence near line 174, the row of the previous save and of the reset in the trust table, the field test and the register.
- `styleguide-browser-view.md` — the two-button sentences and the window with fields.
- `.claude/skills/loop2-deploy/SKILL.md` — the description of the privilege.

## Left to the maker

- The names of types, functions and files other than `former-names.ts`, and how the reader's units are divided among files.
- Whether the window „Zacznij od nowa” and the confirmation of the restore are one component; the layout, within the styleguide.
- The sentences the task does not give: what each field of the window says will vanish, that the game can be restored, the sentence after a reset, the sentences of Q15 about the program kept from the copy, and the failures of a restore. They follow the wording of D-402 and D-401 today.
- The wording of the console line, in the manner of the load-failure line of the page.
- The look of a gone part in a row, a field and the trip plan, within the styleguide's role for a reason that a rule does not run.
- Whether the reason beside an amber rule repeats the words that already stand in the element's place or only marks the rule.
- How the steps of a reset share code with the save before a logout.
- The fallback words for an unreadable part in „Przepadło”.
- Which of the old tests of the previous-programs reader have a counterpart and move.

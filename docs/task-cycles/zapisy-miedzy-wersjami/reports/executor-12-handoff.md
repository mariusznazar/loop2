# Handoff — executor of slice 12

You are the executor of one slice of a planned change. The person who requested this cycle has delegated intermediate choices to the orchestrator; send questions to the orchestrator, never to the human.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant is "a slice, or the retry of a slice".
- Frozen task: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md` (the passages your slice needs are copied below; you do not open the plan).
- Report path: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-12-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-12/`
- Commit by path on the branch, messages in English in the manner of `git log`. Do not push.
- Node tests run one run at a time: never start two test commands at once, and run your focused checks only, never the whole gate (`npm test` with no file) and no full `progression` measurement.
- Before you commit, run `npx prettier --check` and `npx eslint` on the files you changed; the whole gate fails on either.
- Trust boundary: yes for the load of a saved game state, the reader and `src/server/**`. No operation that cannot be undone.
- The other files of the record directory are not yours to read.

## From the orchestrator

## From the orchestrator

- Slice 11 exported `GONE_NAME_BOUND` from `src/browser/sim/program-check.ts`; import it. The strict load takes each gone name once on a trip list (D-181), so the reader must not make two positions of the same gone name on one list. A top list whose one part is a gone part is admitted.
- Write the part map changes following .the-way/elements/part-map/skill/SKILL.md.

## Your slice, copied from the plan

### Slice 12 — the reader of programs, and the strict checks it calls

- **Goal:** The reader takes the list of programs of an old document. From `saved-game.ts` the small checks of
  one value that a reader needs are exported — an identifier, a count, a safe integer, a piece, a gear
  slot, the wear, a skill's entry, the envelope of a program — with one function that runs a check and
  gives nothing where the check refuses, letting every other error through; the load behaves as before,
  no check is copied and none leaves the file. `src/browser/sim/carried-numbers.ts` holds the rules of
  numbers all of the reader uses: a sum that would pass the largest safe integer stops at it, and a
  number that hands out the next one is readable only up to 2^52, after which the next free number is
  given. `src/browser/sim/carried-programs.ts` reads the programs with their numbers, names and
  contents. An element the data lack is translated by the former names of Slice 4
  (`src/browser/sim/former-names-lookup.ts`) or becomes a gone part, `{gone: name}` of Slice 6, whose
  name `src/browser/sim/element-words.ts` of Slice 5 composes; a program that cannot be kept is lost
  by its name. Its result gives the programs, the losses, the names of the programs that hold a gone
  part, and which number of the document each program had. The reader checks the form of a document
  with `document-checks.ts`, reads own data properties, looks identifiers up as own keys, throws for no
  value and goes no deeper than `CONDITION_DEPTH_BOUND`. The part map names the two new files under
  *Trust boundary*. The first case: a rule with an action of a kind the data lack keeps its place under
  „{kind} — {target}” and the rest of the program stays. The test carries `decision:` lines of
  Foundation entries, rows 6, 22, 23, 32 and 34 and the `invariant:` line of Foundation entries, row 37. In tests/sim/saved-game-archetypes.test.mjs the comments at lines 52, 97 and 112 cite a sentence of D-206 those cases do not check (remark #231-14): each cites what its case checks, or nothing; and the name and comment at line 134 that call version 24 the version before the current one say what is true at version 26. The comment at src/browser/sim/saved-game.ts:1682 names D-403, which is withdrawn; it names D-213.
- **Change:** `src/browser/sim/saved-game.ts` · `src/browser/sim/carried-numbers.ts` · `src/browser/sim/carried-programs.ts` · `tests/sim/carried-programs.test.mjs` · `stryker.config.json` · `foundations/part_map.md` · `tests/sim/saved-game-archetypes.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` · `src/browser/sim/types.ts` · `src/browser/sim/program-check.ts` · `src/browser/sim/document-checks.ts` · `src/browser/sim/programs.ts` · `src/browser/sim/data/conditions.ts` · `src/browser/sim/data/actions.ts` · `foundations/part_map.md:30-48` simulation · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:80-86` When the reader makes one · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:104-111` The rows, use and both identifiers · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:130-148` 3. The units of the reader · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:162-163` Document and programs · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:169-172` Numbers · `foundations/decisions.md:9741-9760` D-169 · `foundations/decisions.md:9910-9940` D-442 · `foundations/decisions.md:684-769` D-213 · Foundation entries, rows 6, 22, 23, 32, 34, 37, 41 and 42
- **Model:** same — it settles how every later part of the reader meets a bad value
- **Risk:** trust boundary — the reader of a stored document and the exported checks of `src/browser/sim/saved-game.ts`
- **Checks:** `npm test -- tests/sim/carried-programs.test.mjs` · `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/document-checks.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slices 4, 5 and 11 · Foundation entries, rows 6, 22, 23, 32, 34, 37, 41 and 42

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 5 — Element programu, którego gra już nie ma, zostaje na swoim miejscu ze starą nazwą i powodem „nie działa w tej wersji: {nazwa}”, a jego reguła jest pomijana. — entry: D-547

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 6 — D-169 — the name „{name} (z wyprawy)” and the numbering of a carried program — D-169
- Foundation entries, row 22 — D-441 — a restored game takes a new moment of making — D-441
- Foundation entries, row 23 — D-442 — a carried program starts at content revision 0 — D-442
- Foundation entries, row 32 — Gone elements — an element the game lacks stays in its place under its old name, is passed over, cannot be added, is not revived — entry: D-547
- Foundation entries, row 34 — Former names — where they stand, what an entry of them says, the register that demands them — entry: D-549
- Foundation entries, row 37 — The reader — it throws for no document value, and every game it gives is accepted by the strict load; in place of previous-save-programs-reader; check: `tests/sim/document-checks.test.mjs` from Slice 3, `tests/sim/carried-save.test.mjs` from Slice 18 — entry: saved-game-reader
- Foundation entries, row 41 — The gone part, named as the player reads it, an element that does not work in this version
- Foundation entries, row 42 — Part map, *simulation*, *Trust boundary* — `previous-programs.ts` out, the reader's files in; each change written by the slice that removes or adds the file — entry: no entry

## Current ranges of the foundation entries

These hold where they differ from the ranges in the copied section. Read each whole.

- simulation: not found in the worktree (withdrawn or written by a slice)
- `foundations/decisions.md:9759-9781` D-169
- `foundations/decisions.md:9932-9962` D-442
- `foundations/decisions.md:682-765` D-213
- `foundations/decisions.md:14297-14350` D-441
- `foundations/decisions.md:9632-9650` D-547
- `foundations/decisions.md:4506-4522` D-549
- `foundations/invariants.md:1387-1396` saved-game-reader
- `foundations/glossary.md:412-417` element that does not work in this version

## Passages the slice's Read names

### From `spec.md`, lines 80-86

When the reader makes one:

- An action, or a condition that is no list, whose `kind` is a text and which the check of a stored element refuses — the kind is gone, its target is gone, the verb no longer takes that target, or its number is unreadable — becomes a gone part.
- Its name is composed as the player reads that element today: label, number and target. A piece the data no longer hold takes the name of its former row, and with no row its raw identifier. An unreadable number or target is left out.
- An element renamed in the data, target included, is translated to its new identifier and works on; no gone part is made.
- What has no text `kind`, is no list, is nested deeper than the bound or would have a name over 100 characters cannot be named. Its program is lost and named in „Przepadło”.
- A trip position whose item is gone or unknown and whose count is good becomes a gone part; two of one name in one list become one with the counts added (see *Numbers*). A position with no readable item text or a bad count costs its program.

### From `spec.md`, lines 104-111

- Catalogues: actions, conditions, connectives, places of the gear, items, skills, branches, maps, creatures, archetypes. A resource of a map is always an item of the same identifier, so the items cover the resources.
- A row says one of two things: *removed*, with the old name as the player read it — for an action or a condition its label alone — or *became*, with the identifier that took its place.
- The unit has one use: give it a catalogue and an identifier, and it answers "today's identifier", "gone, with this name" or, with no row, "gone, with the raw identifier as the name". It follows *became* from row to row until it reaches today's data or a *removed* row.
- The reader uses today's table by default and accepts another one, so a test can hand it rows of made-up content.
- No identifier has left the data since version 24, so the tables start empty; a test of the data compared with the full save of version 24 confirms it. `FORMER_ACTION_ITEMS` goes, since it serves versions before 24.
- Hints and slots of the gear need no row: a hint is no thing the player loses, and a slot that is gone sends its gear to the chest under the item's own name.

**When both identifiers of a *became* row stand in one document** (two things merged into one): counts of an item and pieces add up (see *Numbers*); maps and discoveries join; of two skills or two branches of one character the one under today's identifier stays and the other is named as lost.

### From `spec.md`, lines 130-148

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

### From `spec.md`, lines 162-163

- **Document.** An unknown extra field is passed over; a missing one counts as unreadable, and only its own part suffers. An unreadable whole part, such as the team or the chest, leaves that part as in a new game, and the report names it by its name on the screen.
- **Programs.** A lost program is named by its name. A program with an unreadable name takes the name of a new program; a name already taken is numbered as D-169 gives. An unreadable or repeated number becomes the next free one. The content revision starts at 0 (nothing remembered compares with it, D-441). With no readable program the game holds one empty program, as a new game does. The rules and groups keep their order and identities.

### From `spec.md`, lines 169-172

- **Numbers.** A value may pass its own check and still not bear being added to, so these rules hold everywhere the reader reckons, and the first one also in the closing of outings and the kept copy when a reset uses them:
  - *A sum* — practice paid from a loop or a run, counts of an item or of a trip position put together, pieces put into the chest — that would pass the largest safe integer stops at it. Nothing is named as lost: no player reaches such a number by playing.
  - *A number that hands out the next one* — of a character, of a program, and the two counters — is readable only up to 2^52. A greater one counts as unreadable: the thing gets the next free number, and the counter is reckoned from the numbers in use. The document's size bounds how many numbers the reader can give, so the next one is always safe.
  - A moment of the resurrection's clock from which the next one cannot be reckoned as a safe integer counts as unreadable.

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

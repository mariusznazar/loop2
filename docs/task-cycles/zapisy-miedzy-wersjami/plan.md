# Plan — loop2: postać i programy przechodzą do nowej wersji zapisu gry, a reset da się zrobić częściami

- Task: .runs/task-cycles/zapisy-miedzy-wersjami/task.md
- Spec: .runs/task-cycles/zapisy-miedzy-wersjami/spec.md
- Base: 32172129

## Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| D-04 — the moment of making of a carried and of a restored game | decision, changed | spec, *Settled by the orchestrator* | Slices 18, 22 and 30 |
| D-44 — the names of the two controls and their waiting, and a shared checkbox in its list of the shared controls, for the fields of the window „Zacznij od nowa” | decision, sentence corrected | spec | Slices 2, 27, 29, 31 and 33 |
| D-96 — the notice above a carried or rescued game | decision, changed | row 10 · spec | Slices 21 and 22 |
| D-118 — carrying adds to the Understanding besides play | decision, changed | spec | Slice 15 |
| D-167 — the buttons of the list of programs | decision, sentence corrected | spec | Slices 1, 2, 29 and 31 |
| D-169 — the name „{name} (z wyprawy)” and the numbering of a carried program | decision, changed | spec | Slices 12 and 14 |
| D-173 — an outing closed by carrying or a reset asks nothing | decision, changed | spec | Slices 14 and 23 |
| D-181 — a position of the trip plan may be a gone part | decision, sentence corrected | spec | Slices 6, 10 and 11 |
| D-195 — a skill tree entering by carrying | decision, changed | spec | Slice 15 |
| D-204 — the saves that carry `afterRefusedLoad` | decision, changed | spec | Slices 22, 26 and 30 |
| D-206 — a save from version 24 up is carried in parts | decision, changed | row 1 · spec | Slices 11, 18, 22 and 32 |
| D-207 — the save at once after a carrying, a restore and a partial reset; no moment of saving while the game stands still | decision, changed | spec | Slices 22, 25, 26 and 30 |
| D-208 — a save at once after a carrying, a restore and a partial reset, in place of the pull | decision, sentence corrected | spec | Slices 2 and 22 |
| D-213 — a refused document of the current version goes to the reader, with one console line; the strict load is the last gate | decision, changed | row 2 · spec | Slices 18, 22 and 32 |
| D-280 — the names of the two controls | decision, sentence corrected | spec | Slices 29 and 31 |
| D-310 — the reason „nie działa w tej wersji: {name}” before the others | decision, changed | spec | Slices 6 and 7 |
| D-399 — the wider meaning of the mark at the move of the slot | decision, changed | spec | Slices 24, 26 and 30 |
| D-400 — the privilege covers the restore and „Zacznij od nowa”; one place decides on each side | decision, changed | row 9 · spec | Slices 24, 26, 30 and 33 |
| D-402 — „Zacznij od nowa” with its scope, the save before every reset, the marked save of a partial one | decision, changed | row 8 · spec | Slices 23, 26, 28, 29, 32 and 33 |
| D-403 — the case is completed by the reader | decision, changed | spec | Slice 15 |
| D-435 — the wider meaning of the mark | decision, sentence corrected | spec | Slice 24 |
| D-441 — a restored game takes a new moment of making | decision, changed | spec | Slices 12 and 30 |
| D-442 — a carried program starts at content revision 0 | decision, sentence corrected | spec | Slice 12 |
| D-443 — the former verbs of versions before 24 are read no more | decision, sentence corrected | spec | Slice 3 |
| D-491 — a part of a condition may be a gone part | decision, sentence corrected | spec | Slices 6, 8, 9 and 11 |
| D-507 — the names of the destructive buttons | decision, sentence corrected | spec | Slices 27, 28, 29 and 33 |
| D-514 — the waiting of the two controls | decision, sentence corrected | spec | Slices 2, 29, 31 and 33 |
| D-532 — the name of the reset | decision, sentence corrected | spec | Slice 29 |
| „Przywróć poprzedni zapis” swaps the present game and the previous save, and every reset first puts the present game away; D-401 withdrawn | decision, new, in place of D-401 | row 7 · spec | Slices 1, 2, 3, 26, 30, 31, 32 and 33 |
| Trees — a carried tree is emptied only when its ranks cannot be held today | decision, new | row 3 · spec | Slice 15 |
| Outings — a carried run and loops end; what returns, what is paid, the order of room in the chest, an unsettled end, the program kept from the copy | decision, new | row 4 · spec | Slices 13, 14, 17 and 18 |
| Gone elements — an element the game lacks stays in its place under its old name, is passed over, cannot be added, is not revived | decision, new | row 5 · spec | Slices 6, 7, 8, 9, 10, 11, 12 and 33 |
| Understanding — carrying adds only what follows from the discovered itself, and gives new skills practice 0 | decision, new | row 6 · spec | Slices 15 and 16 |
| Former names — where they stand, what an entry of them says, the register that demands them | decision, new | spec | Slices 4, 12 and 32 |
| save-version — nothing of a save of another version enters the game except through the reader, from version 24 on; check: `tests/sim/saved-game.test.mjs` and the tests of Slice 18 | invariant, changed | spec | Slices 3, 11, 18, 19, 20, 22 and 32 |
| previous-save-slot — the marked save named by its wider meaning, the moves the same three; check: `tests/account-storage.test.mjs`, `tests/http.test.mjs`, `tests/transport.test.mjs` | invariant, changed | spec | Slices 24, 26, 30 and 32 |
| The reader — it throws for no document value, and every game it gives is accepted by the strict load; in place of previous-save-programs-reader; check: `tests/sim/document-checks.test.mjs` from Slice 3, `tests/sim/carried-save.test.mjs` from Slice 18 | invariant, new, one withdrawn | spec | Slices 3, 12, 16, 17, 18, 19, 20 and 32 |
| Former identifiers — every identifier that ever stood in a catalogue since version 24 is in the data or has an entry of its former name; check: `tests/sim/former-names.test.mjs` of Slice 4 | invariant, new | spec | Slices 4 and 32 |
| previous save — the replacement by a restore and a partial reset | glossary term, changed | spec | Slices 26 and 30 |
| previous-save privilege — restoring and starting anew | glossary term, changed | spec | Slices 24 and 26 |
| The gone part, named as the player reads it, an element that does not work in this version | glossary term, new | spec | Slices 6, 7, 8, 9, 10, 11 and 12 |
| Part map, *simulation*, *Trust boundary* — `previous-programs.ts` out, the reader's files in; each change written by the slice that removes or adds the file | part map, changed | spec | Slices 3, 12, 16, 17 and 18 |
| `guidelines/coding-saved-game.md`, „Wersja podnoszona razem z kształtem” — the author's rule, with the register line for a new identifier; written by Slice 32, no entry of the foundation | guidelines | row 11 · spec | Slice 32 |

How these entries are written, since they come before any code:

- Their agent writes everything but the part map and the guidelines, and runs
  `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`, because the tests
  of the two new invariants come with later slices.
- Where it changes a sentence that a `decision:` line of a test quotes, and the test still holds what
  the new sentence says, it puts the new words into that line, a comment, in the same commit. Where
  the test holds what the new sentence denies, it leaves the line, and the check reports it until the
  slice that rewrites the test: the lines of D-401 and of previous-save-programs-reader until Slices
  1, 2 and 3, and the lines about „Zacznij od zera” and its confirmation until Slices 26 and 29.
- So a slice's foundation check asks for no report on that slice's own files, and only the last slice
  asks for none at all.
- D-308 and D-252 stay as they are, and the agent changes neither.

## Slices

### Slice 1 — the list of programs without the pull, and its controls of the saved game in a file of their own

- **Goal:** The screen Programy no longer offers „Wciągnij programy z poprzedniego zapisu”: the list draws
  neither that button nor its line, and the entry of Programy neither builds the pull nor asks the
  server about a previous save. „Zacznij od zera”, its confirmation, its failure sentence and its
  handling of the focus leave the function `ProgramListView`, with no change of behaviour, for a
  component of their own in the new `src/browser/view/saved-game-controls.tsx`, which the list draws
  from one property and one group of callbacks it only passes on. That is where later slices of this
  plan put „Zacznij od nowa” and „Przywróć poprzedni zapis” (Choices, „The two controls”: „a component
  of their own, which the list draws from one property”), so they need not touch the list. The cases
  of the reset move from `tests/view/program-list.test.mjs` to
  `tests/view/saved-game-controls.test.mjs`; those of the pull go. Start from a case that the list of
  a privileged account holds no button of the pull. The file `src/browser/view/programs-pull.ts`
  stays, unused, for Slice 2, which deletes it. `tests/view/previous-save.test.mjs` fails after this
  slice in its cases of the pull, and Slice 2 makes it pass. The slice walks the change itself: a
  privileged account sees the list without the pull and can still open and withdraw „Zacznij od zera”.
- **Change:** `src/browser/view/program-list.tsx` · `src/browser/view/saved-game-controls.tsx` · `src/browser/view/programs-entry.ts` · `tests/view/program-list.test.mjs` · `tests/view/saved-game-controls.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `foundations/decisions.md:9703-9721` D-167 · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:57-57` To do, item 10 · Foundation entries, rows 5 and 29
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/saved-game-controls.test.mjs` · `npm test -- tests/view/program-list.test.mjs` · `npm run typecheck` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Foundation entries, rows 5 and 29

### Slice 2 — the page's code of the pull removed

- **Goal:** Nothing of the page pulls programs any more. `src/browser/view/programs-pull.ts`, which nothing
  uses since Slice 1 took the pull off the screen Programy, is deleted; `previous-save-lines.ts`
  keeps only the sentences of the reset, so it imports nothing of the reader of previous programs;
  the options of the game view and of the entry of Programy lose the client's
  `loadPreviousSavedGame`. The cases of the pull go from `tests/view/previous-save.test.mjs`: they
  stand between lines 273 and 936 of the file at the plan's base, all of them about the pull except
  the one that the page gives the game the account's flag, which stays, rewritten to the reset
  control; the cases of the reset from line 937 on stay, less the one that a new game's programs can
  be pulled. The user sees nothing change, so no walk is due. Slice 1 left three places that still speak of the pull and are fixed here: the unread options `client` and `onSignedOut` of the entry of Programy with their documentation in `programs-entry.ts` and what the callers pass, the comment in `game-view.ts` that the pull fetches through the client, and the comment in `previous-save-lines.ts` that names the pull's button.
- **Change:** `src/browser/view/programs-pull.ts` · `src/browser/view/previous-save-lines.ts` · `src/browser/view/programs-entry.ts` · `src/browser/view/game-view.ts` · `tests/view/previous-save.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `tests/view/previous-save.test.mjs:1-60` imports and constants · `tests/view/previous-save.test.mjs:801-865` the account's flag · `tests/view/previous-save.test.mjs:937-990` the reset control · `tests/view/previous-save.test.mjs:1270-1304` the new game's Programy · `foundations/decisions.md:9703-9721` D-167 · Foundation entries, rows 2, 5, 13, 27 and 29
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/previous-save.test.mjs` · `npm test -- tests/view/page-programs.test.mjs` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slice 1 · Foundation entries, rows 2, 5, 13, 27 and 29

### Slice 3 — the reader of previous programs removed

- **Goal:** The simulation holds no reader of programs of versions before 24. `previous-programs.ts`, its test
  and `FORMER_ACTION_ITEMS` in the data of the items are deleted; nothing outside the tests uses them
  since Slice 2 removed the page's code of the pull. `appendPrograms` in `programs.ts` stays: Slice 14
  uses it to put the program kept from a copy on the list. The test of the content revision keeps its
  case of appended programs with programs written in the test in place of read ones.
  `document-checks.test.mjs` names, in each `invariant:` line, the invariant of the reader that
  Foundation entries, row 37 writes. The part map's *Trust boundary*, the test list of the mutation
  tool and the table of files in `guidelines/coding-simulation-module.md` lose the deleted file.
  `guidelines/coding.md` and `guidelines/testing.md` still name it until Slice 32. Before deleting
  the test, list in the report which of its cases the new reader must have too — no value throws, a
  frozen document, nothing shared with the document, a very deep value, a very long list, inherited
  and accessor properties — so that the orchestrator can hand the list to Slices 12 and 18. The comment at the head of `document-checks.ts` stops naming D-401, which is withdrawn.
- **Change:** `src/browser/sim/previous-programs.ts` · `tests/sim/previous-programs.test.mjs` · `src/browser/sim/data/items.ts` · `tests/sim/content-revision.test.mjs` · `tests/sim/document-checks.test.mjs` · `stryker.config.json` · `foundations/part_map.md` · `guidelines/coding-simulation-module.md` · `src/browser/sim/document-checks.ts`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` · `guidelines/coding-content-data.md` · `src/browser/sim/document-checks.ts` · `foundations/part_map.md:30-48` simulation · `tests/sim/previous-programs.test.mjs:1-60` imports · `foundations/decisions.md:9571-9596` D-443 · `foundations/decisions.md:9910-9940` D-442 · `foundations/invariants.md:1387-1395` previous-save-programs-reader · `foundations/invariants.md:1047-1055` save-version · Foundation entries, rows 24, 29, 35, 37 and 42
- **Model:** cheaper
- **Risk:** trust boundary — the reader of a stored document's programs, `src/browser/sim/previous-programs.ts`, removed
- **Checks:** `npm test -- tests/sim/document-checks.test.mjs` · `npm test -- tests/sim/content-revision.test.mjs` · `npm test -- tests/quality/test_mutation_test_selection.py` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slice 2 · Foundation entries, rows 24, 29, 35, 37 and 42

### Slice 4 — the former names of the data and the register that demands them

- **Goal:** `src/browser/sim/data/former-names.ts` holds one table for each catalogue — actions, conditions,
  connectives, places of the gear, items, skills, branches, maps, creatures, archetypes — keyed by an
  identifier the data no longer hold. An entry says *removed*, with the old name as the player read
  it, or *became*, with the identifier that took its place. The tables are empty. A small unit of the
  simulation, `src/browser/sim/former-names-lookup.ts`, takes a catalogue and an identifier and
  answers today's identifier, or gone with a name, or, with no entry, gone with the raw identifier as
  the name; it follows *became* from entry to entry, looks identifiers up as own keys only, ends on a
  circle, and takes another set of tables where a caller gives one. The register in
  `tests/sim/former-names.test.mjs` writes out every identifier each catalogue has had since version
  24, and fails, naming what to write, in the four cases the spec lists; a control shows each of the
  four failing on made-up catalogues. The first case to write is the control of a removal with no
  entry. The full document of version 24 is compared with the data in Slice 20, not here. The test
  carries the `invariant:` line of Foundation entries, row 38 and a `decision:` line of Foundation
  entries, row 34. `guidelines/coding-content-data.md` gains the file in its table, with what an
  author writes there.
- **Change:** `src/browser/sim/data/former-names.ts` · `src/browser/sim/former-names-lookup.ts` · `tests/sim/former-names.test.mjs` · `stryker.config.json` · `guidelines/coding-content-data.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/sim/data/actions.ts` · `src/browser/sim/data/conditions.ts` · `src/browser/sim/data/items.ts` · `src/browser/sim/data/skills.ts` · `tests/sim/content-identifiers.test.mjs` · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:98-128` 2. The rows of old names and the test that demands them · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:152-162` Co robi autor zmiany kształtu zapisu · `foundations/invariants.md:236-245` content-identifiers · Foundation entries, rows 34 and 38
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/former-names.test.mjs` · `npm test -- tests/sim/content-identifiers.test.mjs` · `npm test -- tests/quality/test_mutation_test_selection.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slice 3 · Foundation entries, rows 34 and 38

### Slice 5 — the words of a program's element composed in the simulation

- **Goal:** The simulation can compose the name of an action or a condition as the player reads it, from pieces:
  a label, a number with its unit, a target. The reader of Slice 12 needs that for an element the data
  no longer hold whole, and the simulation may import nothing of the view. A new
  `src/browser/sim/element-words.ts` holds `targetName` and `tenths`, moved from
  `item-target-pick.ts` and `body-row.ts`, and one function for an action and one for a condition
  that put the pieces together; `rule-sentence.ts` builds its sentences with them. Behaviour does not
  change, neither file re-exports what moved, and every import points at the new place. A case written
  first: „Zapas poniżej 8 szt. · Patyk”, „Wytwórz — Opatrunek”, „Puste — Głowa” and a number with a
  decimal comma come out of the pieces, and a piece left out leaves no separator behind. The user sees
  nothing change.
- **Change:** `src/browser/sim/element-words.ts` · `src/browser/view/item-target-pick.ts` · `src/browser/view/body-row.ts` · `src/browser/view/rule-sentence.ts` · `src/browser/view/rule-picks.ts` · `src/browser/view/knowledge-facts.ts` · `tests/sim/element-words.test.mjs` · `stryker.config.json`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `guidelines/coding-simulation-module.md` · `src/browser/sim/data/conditions.ts` · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:80-86` When the reader makes one
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/element-words.test.mjs` · `npm test -- tests/view/program-editor.test.mjs` · `npm test -- tests/view/rule-editor.test.mjs` · `npm test -- tests/view/rule-picks.test.mjs` · `npm test -- tests/view/body-row.test.mjs` · `npm test -- tests/view/knowledge-facts.test.mjs` · `npm run typecheck`
- **Depends on:** Slice 4

### Slice 6 — a gone part in the simulation: what it is and that it is passed over

- **Goal:** The simulation knows a *gone part*, the record that stands in a program where an element the game no
  longer has stood: `{gone: name}` for an action, a condition, a part of a list or a list whose
  connective is gone, and `{gone: name, count}` for a position of „Zabierz” or „Wynieś”. Its types
  stand in `types.ts`, and the unit `src/browser/sim/gone-parts.ts` says whether a value is one, gives
  the reason text „nie działa w tej wersji: {name}”, the first gone part of a rule in reading order,
  condition before action, the working positions of a trip list, and the gone parts of a program by
  the kind of their place. Running, as the spec settles it: a gone part of a condition does not hold
  and lies outside every repertoire; a rule with one in its action or anywhere in its condition is
  passed over whole, whatever the connectives, and a group with one in its own condition too; a trip
  position with one is neither taken nor brought, and is left out of the frozen bring list of a run
  and of a loop and of the warning that a map cuts the plan. The reason stands before every other
  reason of D-310, exactly where a rule outside the repertoire shows its reason, so an amber rule has
  it, and a rule in a group that does not hold, or whose own condition is gone, is dark with none.
  The type `Program` itself is not widened here: Slice 11 does that once the view can draw a gone
  part. The functions take a gone part already, so the tests give them programs written by hand. The
  first case: a program whose first rule holds „any” of a gone part and „Zawsze” passes to its second
  rule. The user sees nothing until Slice 22 lets a stored game with a gone part in; its walk takes
  over the whole of the task's item 6, the passages `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:37-41`. The new test carries `decision:`
  lines of Foundation entries, rows 16, 25 and 32.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/gone-parts.ts` · `src/browser/sim/program.ts` · `src/browser/sim/understanding.ts` · `src/browser/sim/run-readouts.ts` · `src/browser/sim/trip.ts` · `src/browser/sim/game.ts` · `src/browser/sim/loop.ts` · `tests/sim/gone-parts.test.mjs` · `stryker.config.json`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:52-96` 1. The shape of an element the game no longer has · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:37-41` To do, item 6 · `foundations/decisions.md:9453-9479` D-126 · `foundations/decisions.md:11362-11441` D-308 · `foundations/decisions.md:11484-11523` D-310 · `foundations/decisions.md:9598-9629` D-491 · `foundations/decisions.md:10017-10039` D-181 · `foundations/invariants.md:247-261` program-rule-pick · `foundations/invariants.md:1237-1245` rule-state-from-pick · Foundation entries, rows 8, 16, 25, 32 and 41
- **Model:** same — one meaning has to hold in eight files of the simulation, some of which the type checker does not point at
- **Risk:** none
- **Checks:** `npm test -- tests/sim/gone-parts.test.mjs` · `npm test -- tests/sim/joined-program.test.mjs` · `npm test -- tests/sim/rule-signs.test.mjs` · `npm test -- tests/sim/trip.test.mjs` · `npm test -- tests/sim/loop.test.mjs` · `npm test -- tests/sim/program-rule-pick.test.mjs` · the working tree alone gets, in `src/browser/sim/types.ts`, a gone part added to `JoinedCondition`, to the action of `ProgramRule` and to the entries of `TripPlan`, `npm run typecheck` then names no file of this slice's *Change*, and the edit is taken back before the commit · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slice 5 · Foundation entries, rows 8, 16, 25, 32 and 41

### Slice 7 — a gone part in the lines of rules and groups

- **Goal:** A *gone part* is the record Slice 6 brings, `{gone: name}` in place of an action, a condition or a
  list, with `src/browser/sim/gone-parts.ts` to tell one and to give its text „nie działa w tej
  wersji: {name}”; read that file too.
  With this slice every sentence that reads a rule or a group — the line of a rule, the header of a
  group, the sentence over the editing, the chronicle, the end window, which all go through
  `rule-sentence.ts` — says „nie działa w tej wersji: {name}” in the element's own place, in a run and
  outside one, whether the group holds or not. The line of a rule with a gone action has no time and
  no icon of an action. The marked words stand in the styleguide's role for a reason that a rule does
  not run, `warning`; an amber rule does not repeat the words that already stand in its line, and
  keeps the bar (Choices, „The amber rule”: „the bar alone marks it where the line already says the
  words”). The drawing of a bracket in the window of the tutorial and the question whether a condition
  holds a bracket pass over a gone part. The first case: a rule of a gone action „Wytwórz — tłuk” reads
  „… → nie działa w tej wersji: Wytwórz — tłuk”. The type of a program holds no gone part before Slice 11, so the cases give programs written by
  hand, and the product shows none before Slice 22, whose walk takes over the requirements
  `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:37-41`.
- **Change:** `src/browser/view/rule-sentence.ts` · `src/browser/view/rule-row.tsx` · `src/browser/view/rule-editing.tsx` · `src/browser/view/tutorial-bracket.tsx` · `src/browser/program-panel.css` · `tests/view/gone-part-lines.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/program-panel.css:1-80` head of the sheet · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:66-78` Rules of its life · `foundations/decisions.md:11362-11441` D-308 · `foundations/decisions.md:11484-11523` D-310 · Foundation entries, rows 16, 32 and 41
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/gone-part-lines.test.mjs` · `npm test -- tests/view/rule-signs.test.mjs` · `npm test -- tests/view/rule-editing.test.mjs` · `npm test -- tests/view/tutorial-bracket.test.mjs` · the working tree alone gets, in `src/browser/sim/types.ts`, a gone part added to `JoinedCondition`, to the action of `ProgramRule` and to the entries of `TripPlan`, `npm run typecheck` then names no file of this slice's *Change*, and the edit is taken back before the commit · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slices 5 and 6 · Foundation entries, rows 16, 32 and 41

### Slice 8 — a gone part in the picks and the pure edits of a rule

- **Goal:** A *gone part* is the record Slice 6 brings, `{gone: name}` in place of an action, a condition or a
  list, with `src/browser/sim/gone-parts.ts` to tell one and to give its text „nie działa w tej
  wersji: {name}”; read that file too.
  The data of the picks take a gone part as the value a field holds: the groups of actions and of
  conditions come out with today's choices, none of them chosen and none of them the gone name, and
  the group shown is the first. The pure edits replace a gone action by the action chosen, a gone
  condition by the condition chosen, and a gone list by one condition; moving, wrapping, deleting and
  changing the connective around a gone part keep it as it stands. The first case: a pick of „Zbierz”
  over a gone action gives a rule that gathers, and the gone part of the rule beside it is untouched.
  Drawing the open field is Slice 9. The type of a program holds no gone part before Slice 11, so the cases give programs written by
  hand, and the product shows none before Slice 22, whose walk takes over the requirements
  `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:37-41`.
- **Change:** `src/browser/view/rule-picks.ts` · `src/browser/view/program-editor.ts` · `src/browser/view/condition-edits.ts` · `tests/view/gone-part-edits.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:66-78` Rules of its life · `foundations/decisions.md:9598-9629` D-491 · `foundations/decisions.md:11162-11233` D-289 · Foundation entries, rows 25, 32 and 41
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/gone-part-edits.test.mjs` · `npm test -- tests/view/condition-edits.test.mjs` · `npm test -- tests/view/rule-picks.test.mjs` · `npm test -- tests/view/program-editor.test.mjs` · the working tree alone gets, in `src/browser/sim/types.ts`, a gone part added to `JoinedCondition`, to the action of `ProgramRule` and to the entries of `TripPlan`, `npm run typecheck` then names no file of this slice's *Change*, and the edit is taken back before the commit
- **Depends on:** Slices 5 and 6 · Foundation entries, rows 25, 32 and 41

### Slice 9 — a gone part in the open editing of a rule

- **Goal:** A *gone part* is the record Slice 6 brings, `{gone: name}` in place of an action, a condition or a
  list, with `src/browser/sim/gone-parts.ts` to tell one and to give its text „nie działa w tej
  wersji: {name}”; read that file too.
  In the editing of a rule or a group the field of a gone part shows the marked text as its present
  value and opens on today's choices, which Slice 8 gives through `rule-picks.ts`; choosing one
  replaces the gone part through the edits of the same slice. The line of a gone condition has the
  menu every line has, a gone list stands as one such line, and no number, target or description is
  drawn for a gone part. The marked text is never among the choices of another field. `RulePanelView`
  stands at 193 counted lines of 200, so what this slice adds goes into the files of the pick and of
  the condition field, or into a component of its own, not into that function. The first case: the
  editing opened on a rule with a gone action shows its text on the button and, open, the six groups
  with no cell chosen. The type of a program holds no gone part before Slice 11, so the cases give programs written by
  hand, and the product shows none before Slice 22, whose walk takes over the requirements
  `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:37-41`.
- **Change:** `src/browser/view/rule-pick.tsx` · `src/browser/view/rule-panel.tsx` · `src/browser/view/condition-field.tsx` · `tests/view/gone-part-editing.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/view/open-rule.ts` · `src/browser/view/condition-field.tsx:55-130` addresses of the parts · `src/browser/view/condition-field.tsx:640-784` the lines and the lists · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:78-78` Fixing · Foundation entries, rows 25, 32 and 41
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/gone-part-editing.test.mjs` · `npm test -- tests/view/rule-pick-view.test.mjs` · `npm test -- tests/view/rule-editor.test.mjs` · `npm test -- tests/view/condition-window.test.mjs` · the working tree alone gets, in `src/browser/sim/types.ts`, a gone part added to `JoinedCondition`, to the action of `ProgramRule` and to the entries of `TripPlan`, `npm run typecheck` then names no file of this slice's *Change*, and the edit is taken back before the commit · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slices 7 and 8 · Foundation entries, rows 25, 32 and 41

### Slice 10 — a gone thing in the trip plan

- **Goal:** A *gone thing* is the record Slice 6 brings, `{gone: name, count}` in place of a position of
  „Zabierz” or „Wynieś”; `src/browser/sim/gone-parts.ts`, which that slice makes, tells one and gives
  its text „nie działa w tej wersji: {name}” and the working positions of a list; read it too. With
  this slice the trip plan shows such a position marked in its place, folded and unfolded: its select
  list holds the marked text as the present value and today's things as choices, its count, „↑”, „↓”
  and „Usuń” work as for any position, and choosing a thing replaces it. „Dodaj przedmiot” never
  offers it. The mark „Pętla nic nie zarobi do skrzynki” stands also where „Wynieś” holds gone things
  alone, and „Wejdzie: …” and „Wyniesie: …” leave them out. Two positions are told apart by their
  place in the list where they were told apart by their thing. `TripPlanView` stands at 179 counted
  lines of 200 and the slice adds an estimated 10 to it. The first case: a plan whose „Wynieś” holds
  only a gone thing shows it marked and gives the mark of the empty loop.
  The type of a program holds no gone thing before Slice 11, so the cases give programs written by
  hand, and the product shows none before Slice 22, whose walk takes over the requirements
  `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:37-41`. „Pętla nic nie zarobi do skrzynki” (trip-lines.ts, today counting plan.bring.length) counts only the positions that work.
- **Change:** `src/browser/view/trip-plan.tsx` · `src/browser/view/trip-lines.ts` · `src/browser/view/trip-editor.ts` · `src/browser/program-panel.css` · `tests/view/gone-part-trip.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/program-panel.css:1-80` head of the sheet · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:66-78` Rules of its life · `foundations/decisions.md:10017-10039` D-181 · Foundation entries, rows 8, 32 and 41
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/gone-part-trip.test.mjs` · `npm test -- tests/view/trip-plan.test.mjs` · `npm test -- tests/view/trip.test.mjs` · the working tree alone gets, in `src/browser/sim/types.ts`, a gone part added to `JoinedCondition`, to the action of `ProgramRule` and to the entries of `TripPlan`, `npm run typecheck` then names no file of this slice's *Change*, and the edit is taken back before the commit · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slices 6 and 7 · Foundation entries, rows 8, 32 and 41

### Slice 11 — a program may hold a gone part: the types, the strict load of version 26, the editor's check

- **Goal:** From here a program of the game can hold a gone part, `{gone: name}` in place of an action, a
  condition, a part of a list or a list, and `{gone: name, count}` in place of a trip position. The
  types of the action of a rule, of `JoinedCondition` and of the lists of `TripPlan` admit one;
  `Action`, `Condition` and `TripEntry` do not, and nothing else does. `SAVED_GAME_VERSION` is 26. The
  strict load takes a well-formed gone part in a saved program, a copy, its base and a loop's program:
  a name not empty after trimming and at most 100 characters, exactly the fields of its kind, and
  refuses one anywhere else. The editor's check takes one only where the program before the edit held
  one of the same name in the same kind of place — action, condition, „Zabierz”, „Wynieś” — and no more
  of them than before; adding, doubling and renaming are refused, moving, wrapping and a changed count
  pass. The simulation and the view know what to do with a gone part since Slices 6 to 10, which the
  type checker now confirms: where it names a file outside *Change*, that place is fixed here and
  named in the report. The current full document of the tests gets the version 26 and gone parts in
  its programs, the versions 24 and 25 stay refused by `loadSavedGame` with the reason `version`, and
  the small document of version 25 joins the table of refused versions. The first case: a document
  whose program holds a gone action loads as it stands. The new test carries a `decision:` line of
  Foundation entries, row 32.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/saved-game.ts` · `src/browser/sim/program-check.ts` · `tests/sim/gone-part-check.test.mjs` · `tests/sim/saved-game.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/saved-game-spells.test.mjs` · `stryker.config.json`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` · `tests/sim/saved-game.test.mjs:200-260` the current full document · `tests/sim/saved-game.test.mjs:1735-1760` the document of headquarters · `tests/sim/saved-game.test.mjs:2200-2246` the current version · `tests/sim/saved-game.test.mjs:2565-2676` the refused versions · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:64-70` Rules of its life, name to editing · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:94-96` Cost if wrong and the version · `foundations/decisions.md:9598-9629` D-491 · `foundations/decisions.md:4000-4077` D-206 · `foundations/invariants.md:1047-1055` save-version · `foundations/invariants.md:363-372` program-closed-lists · `foundations/invariants.md:857-865` saved-program-edit · Foundation entries, rows 8, 11, 25, 32, 35 and 41
- **Model:** same — a type change that reaches the whole game and a check that compares a program with the one before the edit
- **Risk:** trust boundary — the strict load of a saved state, `src/browser/sim/saved-game.ts`, and the check of a program, `src/browser/sim/program-check.ts`
- **Checks:** `npm run typecheck` · `npm test -- tests/sim/gone-part-check.test.mjs` · `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/saved-game-pieces.test.mjs` · `npm test -- tests/sim/saved-game-spells.test.mjs` · `npm test -- tests/sim/saved-program-edit.test.mjs` · `npm test -- tests/sim/program-closed-lists.test.mjs` · `npm test -- tests/view/judging-cache-page.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slices 3, 6, 7, 8, 9 and 10 · Foundation entries, rows 8, 11, 25, 32, 35 and 41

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

### Slice 13 — the closing of outings

- **Goal:** `src/browser/sim/closed-outings.ts` ends a manual run and the loops of a team and gives the team and
  what did not fit in the chest. A run going on gives its gear and wear back as the end of a run does
  and its backpack to the chest whatever the bring list and the exit cap, and its practice is lost. A
  run that ended gives nothing back; an unsettled first completion and an unsettled death are settled
  at the given moment. A loop pays the practice waiting in it and that of the run going on, as
  „Zatrzymaj” does, gives its gear back, and its backpack goes to the chest. Room in the chest goes
  first to the gear given in from outside and to gear returned to a slot changed meanwhile, then to
  the backpack of the manual run, then to those of the loops in the order of the characters; what does
  not fit comes back named with its count, and a chest over its capacity takes nothing and loses
  nothing. Sums stop at the largest safe integer through `src/browser/sim/carried-numbers.ts` of Slice
  12. The unit works on a game's own types, for the reader of Slice 18 and for the reset of Slice 23,
  and reads no document. The first case: a run going on with three sticks in the backpack and room for
  two puts two in the chest and names one. The test carries a `decision:` line of Foundation entries,
  row 31.
- **Change:** `src/browser/sim/closed-outings.ts` · `tests/sim/closed-outings.test.mjs` · `stryker.config.json`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/sim/types.ts` · `src/browser/sim/gear.ts` · `src/browser/sim/loop.ts` · `src/browser/sim/skills.ts` · `src/browser/sim/resurrection.ts` · `src/browser/sim/pieces.ts` · `src/browser/sim/trip.ts` · `src/browser/sim/game.ts:460-600` the end of a run and its settlements · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:169-172` Numbers · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:176-184` The closing of outings · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:35-35` To do, item 4 · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:172-191` Fakty i ustawienia domyślne · `foundations/decisions.md:4386-4405` D-386 · `foundations/decisions.md:10784-10803` D-490 · Foundation entries, row 31
- **Model:** same — it joins the ends of runs and loops from six files, where a slip loses or doubles a player's things
- **Risk:** none
- **Checks:** `npm test -- tests/sim/closed-outings.test.mjs` · `npm test -- tests/quality/test_mutation_test_selection.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slice 12 · Foundation entries, row 31

### Slice 14 — the unsaved changes of a copy kept as a program

- **Goal:** `src/browser/sim/kept-copy.ts` takes the list of programs, the next number and the copy of a run and
  gives the list with or without one new program, and the name it got. It adds one exactly where the
  game's own measure, `copyHasUnsavedChanges`, says that the copy has unsaved changes: the measure is
  split so that it can be asked of a list and a copy with no run around them, with no change for its
  callers. The new program stands last, under the next number, at content revision 0, with the content
  of the copy; its source stays untouched and no character's choice moves. Its name is „{name} (z
  wyprawy)”, where {name} is the name of the copy's program, or the name it had when it was deleted,
  or, with none readable, the name of a new program; a taken name is numbered as D-169 gives, through
  `appendPrograms`, whose comment stops naming a previous save. The unit serves the reader of Slice 18
  and the reset of Slice 23. The first case: a copy that differs from its base adds „Las (z wyprawy)”,
  and one equal to its program adds nothing. The test carries `decision:` lines of Foundation entries,
  rows 6, 7 and 31. The five cases of `appendPrograms` in `tests/sim/program-list.test.mjs` stop citing D-401 and the removed clause of D-169, and cite what their entries say now. The two comments of programs.ts that speak of „a pulled or a copied program” stop naming the pull, which is gone. The comments of appendPrograms (programs.ts, about lines 231 and 256) no longer speak of the programs of a previous save or a pulled program; they say who calls it now.
- **Change:** `src/browser/sim/kept-copy.ts` · `src/browser/sim/programs.ts` · `tests/sim/kept-copy.test.mjs` · `stryker.config.json` · `tests/sim/program-list.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/sim/types.ts` · `tests/sim/program-list.test.mjs` · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:169-172` Numbers · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:186-199` The unsaved changes of the copy · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:145-150` Q15 · `foundations/decisions.md:9741-9760` D-169 · `foundations/decisions.md:9833-9865` D-173 · `foundations/invariants.md:867-875` copy-save · Foundation entries, rows 6, 7 and 31
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/kept-copy.test.mjs` · `npm test -- tests/sim/program-list.test.mjs` · `npm test -- tests/sim/copy.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slices 6 and 13 · Foundation entries, rows 6, 7 and 31

### Slice 15 — trees that can no longer be held, and what follows from the discovered

- **Goal:** Two units for the reader of Slice 18. `src/browser/sim/carried-trees.ts` keeps a character's tree
  whole when every bought branch is in the data and belongs to that skill, has no more ranks than
  today's, the practice reaches its tier, and the cost of all ranks is at most the points the practice
  has earned, compared on earned and spent points themselves; otherwise it empties the whole tree and
  names the skill and the character. `src/browser/sim/completed-understanding.ts` joins the held
  Understanding with that of a new game and then repeats, until nothing new comes: a skill tree enters
  where a pair of verb and target it grows is held, not where the data give the tree an event of its
  own; an entry of the data enters where its event is itself the discovery of a held entry — „tree
  discovered”, „attacked” by a held creature, „met” of a held archetype, „tile holds” of a held item.
  No other event adds anything. A tree or an entry of made-up data given to the units shows each rule
  apart from today's data. The first cases: a tree whose branch costs more points than the practice
  earned comes back empty and named; an Understanding without „Eksploruj” gets it. The test carries
  `decision:` lines of Foundation entries, rows 4, 9, 20, 30 and 33.
- **Change:** `src/browser/sim/carried-trees.ts` · `src/browser/sim/completed-understanding.ts` · `tests/sim/carried-trees.test.mjs` · `tests/sim/completed-understanding.test.mjs` · `stryker.config.json`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/sim/types.ts` · `src/browser/sim/skills.ts` · `src/browser/sim/understanding.ts` · `src/browser/sim/data/skills.ts` · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:201-212` The trees · What follows from the discovered · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:34-36` To do, items 3 to 5 · `foundations/decisions.md:8629-8665` D-118 · `foundations/decisions.md:8132-8151` D-195 · `foundations/decisions.md:4477-4516` D-403 · Foundation entries, rows 4, 9, 20, 30 and 33
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/carried-trees.test.mjs` · `npm test -- tests/sim/completed-understanding.test.mjs` · `npm test -- tests/quality/test_mutation_test_selection.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slice 14 · Foundation entries, rows 4, 9, 20, 30 and 33

### Slice 16 — the reader of the team

- **Goal:** `src/browser/sim/carried-team.ts` reads, from the team of an old document, the characters with their
  numbers, names, archetypes, generation, skills, gear, wear and completed maps, the chest with its
  pieces, and the spent resurrections with the moment of the next return. A bad value takes only its
  own thing: the spec's list for characters, gear and pieces, maps, numbers and resurrections says
  what each becomes and what is named. What no longer fits its slot goes to a pile of taken-off gear,
  which Slice 13's closing of outings puts into the chest first; the gear of a character that is lost
  goes there too. The skills of the archetype that the document lacks come with practice 0. It uses the
  exported checks of `saved-game.ts` with the function that gives nothing on a refusal,
  `src/browser/sim/carried-numbers.ts` and `src/browser/sim/former-names-lookup.ts`, all in place since
  Slices 4 and 12, and accepts another set of former names for its tests; two identifiers that became
  one are joined as the spec says. It throws for no value. The part map names the file under *Trust
  boundary*. The first case: a character with one unreadable skill keeps everything else, and the
  skill is named with the character. The test carries a `decision:` line of Foundation entries, row 33
  and the `invariant:` line of Foundation entries, row 37.
- **Change:** `src/browser/sim/carried-team.ts` · `tests/sim/carried-team.test.mjs` · `stryker.config.json` · `foundations/part_map.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` · `src/browser/sim/saved-game.ts` · `src/browser/sim/types.ts` · `src/browser/sim/pieces.ts` · `src/browser/sim/resurrection.ts` · `src/browser/sim/document-checks.ts` · `foundations/part_map.md:30-48` simulation · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:108-111` The rows, both identifiers · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:158-175` What each part does with a bad or unknown value · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:33-33` To do, item 2 · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:36-36` To do, item 5 · `foundations/decisions.md:684-769` D-213 · `foundations/decisions.md:4386-4405` D-386 · Foundation entries, rows 33, 37 and 42
- **Model:** cheaper
- **Risk:** trust boundary — the reader of a stored document's team
- **Checks:** `npm test -- tests/sim/carried-team.test.mjs` · `npm test -- tests/quality/test_mutation_test_selection.py` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slices 4, 12 and 15 · Foundation entries, rows 33, 37 and 42

### Slice 17 — the reader of the outings of an old document

- **Goal:** `src/browser/sim/carried-outings.ts` reads from an old document what the closing of outings needs of
  the manual run and of each loop: whose it is, its map, the gear and wear on its character, the
  backpack with its pieces, whether it ended and how and whether that end is settled, the practice
  waiting in a loop and of its run going on, and the copy of the program with its base and its name.
  An outing whose own data are unreadable gives what can be read of it. An outing of a character that
  was lost gives its gear and backpack and no practice. An unreadable copy is named under the name it
  would have had, and an unreadable base counts as a difference. What it gives fits
  `src/browser/sim/closed-outings.ts` of Slice 13 and `src/browser/sim/kept-copy.ts` of Slice 14; the
  programs of the copy and its base are read by `src/browser/sim/carried-programs.ts` of Slice 12, and
  gear by `src/browser/sim/carried-team.ts` of Slice 16. The lists of stopped loops, the report on
  absence, the map of the run and its discoveries are not read. It throws for no value. The part map
  names the file under *Trust boundary*. The first case: a run whose map is unknown still gives its
  backpack. The test carries a `decision:` line of Foundation entries, row 31 and the `invariant:` line
  of Foundation entries, row 37.
- **Change:** `src/browser/sim/carried-outings.ts` · `tests/sim/carried-outings.test.mjs` · `stryker.config.json` · `foundations/part_map.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` · `src/browser/sim/saved-game.ts` · `src/browser/sim/types.ts` · `src/browser/sim/document-checks.ts` · `foundations/part_map.md:30-48` simulation · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:176-199` The closing of outings · The unsaved changes of the copy · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:35-35` To do, item 4 · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:145-150` Q15 · `foundations/decisions.md:684-769` D-213 · Foundation entries, rows 31, 37 and 42
- **Model:** cheaper
- **Risk:** trust boundary — the reader of a stored document's outings
- **Checks:** `npm test -- tests/sim/carried-outings.test.mjs` · `npm test -- tests/quality/test_mutation_test_selection.py` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slices 12, 13, 14 and 16 · Foundation entries, rows 31, 37 and 42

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

### Slice 19 — the test that every field of a save is carried or listed as skipped

- **Goal:** `tests/sim/carried-fields.test.mjs` fails for a field of the current document that the reader neither
  carries nor names. It holds the three full documents of the current version the spec asks for — a
  run going on with unsaved changes of its copy and a loop; a run that ended, whose copy's program was
  deleted; headquarters with no outing — built from those of `tests/sim/saved-game.test.mjs`, which
  move into `tests/sim/saved-game-documents.mjs` with no change of what they hold, so that both tests
  read one source. Every place holds in some document a value that is not empty and, unless skipped,
  not what the reader puts in for a missing one. Each place is taken out in turn and the document
  carried by `src/browser/sim/carried-save.ts` of Slice 18: a skipped place changes nothing in state
  and report in any document, every other one changes the outcome in at least one. The list of skipped
  fields stands in the test, each entry with its reason and naming one field; an entry for a whole
  branch only for the report on absence, the lists of stopped loops, the map of a run, its running
  activity, its encounter and its counters. An entry that names no field fails. The first case is the
  control: a made-up field added to a document fails with its name. Where a field proves neither
  carried nor skippable by the spec, the fault is the reader's: name it in the report with status
  `questions` rather than add it to the list. The test carries the `invariant:` line of Foundation
  entries, row 37. Slice 18 added tests/sim/saved-game-version-24.json (two real documents of version 24) and tests/sim/saved-game-fixture.mjs (the full documents of today): use them rather than making older documents of today's shape.
- **Change:** `tests/sim/carried-fields.test.mjs` · `tests/sim/saved-game-documents.mjs` · `tests/sim/saved-game.test.mjs` · `stryker.config.json`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` · `tests/sim/saved-game.test.mjs:1-2175` the documents and their helpers · `tests/sim/saved-game.test.mjs:5732-5830` hostile values and the places of a document · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:158-235` What each part does with a bad or unknown value, to the test of the fields · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:61-67` Acceptance criteria · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:152-162` Co robi autor zmiany kształtu zapisu · Foundation entries, rows 35 and 37
- **Model:** same — the documents have to be made so that each field shows, which takes judgment field by field
- **Risk:** none
- **Checks:** `npm test -- tests/sim/carried-fields.test.mjs` · `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/quality/test_mutation_test_selection.py` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slice 18 · Foundation entries, rows 35 and 37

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

### Slice 21 — the words of the notice after carrying

- **Goal:** `src/browser/view/carried-notice.ts` makes, from the report of a carrying, the sentences of the
  notice, and only the true ones, in this order and these words: „Gra ma nową wersję. Twoje postacie,
  skrzynka i programy zostały.”, or after the rescue of a current-version save „Zapis był uszkodzony.
  Gra wczytała z niego to, co się dało.”; „Trwające wyprawy i pętle zostały zakończone.”; „Drzewa z
  oddanymi punktami: Zbieranie małych przedmiotów (Mag Jan).”; „Przepadło: tłuk × 2, umiejętność
  Wytwarzanie prostych narzędzi (Mag Jan).”; „Programy z elementami, które nie działają w tej wersji:
  Las nocą.”; and the sentence that names the program kept from the copy of a run, for which the task
  gives no words. A lost character, map, discovery, program or unreadable part is named under
  „Przepadło” too, the part by the name of its place on the screen. The report is the plain data
  Slice 18 gives from `src/browser/sim/carried-save.ts`; read its type there. Names are plain text of
  the document. The page shows the notice from Slice 22 on, whose walk covers the task's passages
  `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:43-48`. The first case: a report with nothing lost gives the first sentence alone. The test
  carries a `decision:` line of Foundation entries, row 3. tests/sim/carried-versions.test.mjs (Slice 20) was never seen failing: break the product once where its invariant sits (the reader), show the case failing, restore, and report it.
- **Change:** `src/browser/view/carried-notice.ts` · `tests/view/carried-notice.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/view/previous-save-lines.ts` · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:214-216` The carrying report and the notice · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:196-196` What the player reads · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:347-357` Left to the maker · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:43-48` To do, item 8 · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:145-150` Q15 · `foundations/decisions.md:3144-3159` D-96 · Foundation entries, row 3
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/carried-notice.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slice 18 · Foundation entries, row 3

### Slice 22 — the page opens a save through the reader and shows what stayed

- **Goal:** A stored game of version 24 or 25 opens in the new version for every player, and a save of the
  current version that the strict load refuses is rescued. `src/browser/view/opened-save.ts` takes a
  document and the moment and gives one of: the game of the strict load with no notice; the carried
  game of `src/browser/sim/carried-save.ts` (Slice 18) with the sentences of
  `src/browser/view/carried-notice.ts` (Slice 21), to be saved at once with the mark
  `afterRefusedLoad`; today's refusal, a new game with the sentence of D-96, for a version below 24,
  above the current one or not readable; or the error of the code, as an outcome, so that Slice 30 can
  use the same function and keep its game. For a rescue the page writes one console line with the
  fact, the version and the kind of the refusal and nothing of the document. `startFrom` of `app.ts`
  goes through it, so the load from the server and the state kept over an expired session take one
  path; an error keeps today's sentence, line and untouched save. The notice stands once above the
  first screen, in the place of the page's sentences. The cases of a refused save of the current
  version in `tests/view/page-saved-game.test.mjs` change to a rescue, the new cases stand in
  `tests/view/page-carried-save.test.mjs`. The first case: a document of version 24 answered by the
  server gives its game with the notice above it, and one save with the mark. The slice walks the
  change in a real browser: stored games of versions 24 and 25 composed for it, an outing going on
  among them, one with elements the game does not know, and a damaged one of version 26. Its walk
  covers besides what Slices 6 to 10 and 21 left to it, the requirements `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:37-41` — the marked
  element in a rule, in a group's condition and in the trip plan, sending, looping, copying, editing
  beside it, fixing and deleting it — and `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:43-48`. It keeps screenshots of the notice on a
  computer and on a phone for the request (`.runs/task-cycles/zapisy-miedzy-wersjami/task.md:174`). The tests carry `decision:` lines of
  Foundation entries, rows 3, 10, 11, 12 and 14. After this slice the case of `tests/view/page-screens-by-address.test.mjs` that loads a save of the version before the current one fails, since such a save is now carried; Slice 23 makes it pass. By the day advisor's ruling of 2026-12-22 (A2): the notice of carrying, and the sentence of a discarded saved game state (D-96), stand until the player closes them with a button of their own, through changes of screen; the page's other sentences leave at the first change of screen as before. A closed sentence does not come back after a reload; one not closed may be gone after a reload, and no new field of the save keeps it. The changed D-286 and D-96 say this. The close button reads „Zamknij”, as the catch-up report's does; the sentence also leaves with its game, at „Wyloguj”, a reset or a restore (D-286). The comment of page-places.ts that says the sentences leave at the first change of screen says what D-286 says now.
- **Change:** `src/browser/view/opened-save.ts` · `src/browser/view/app.ts` · `src/browser/view/page-game-acts.ts` · `src/browser/view/page-sentences.tsx` · `tests/view/page-carried-save.test.mjs` · `tests/view/page-saved-game.test.mjs` · `src/browser/view/page-places.ts`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `tests/view/page-saved-game.test.mjs:1-60` imports and helpers · `tests/view/page-saved-game.test.mjs:977-1036` a refused save · `tests/view/page-saved-game.test.mjs:1095-1130` a refused save after a conflict · `.claude/skills/loop2-play/SKILL.md:1-103` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:403-474` Compose a game state · `.claude/skills/loop2-play/SKILL.md:599-625` End the check · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:150-156` The opening of a save · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:37-48` To do, items 6 to 8 · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:174-174` Fakty i ustawienia domyślne, the screenshots · `foundations/decisions.md:4282-4322` D-211 · Foundation entries, rows 1, 3, 10, 11, 12, 13, 14 and 35
- **Model:** same — it changes the one road by which every player's game comes back, on the page and after an expired session
- **Risk:** trust boundary — the page opens a crafted stored document through `src/browser/sim/saved-game.ts` and the reader
- **Checks:** `npm test -- tests/view/page-carried-save.test.mjs` · `npm test -- tests/view/page-saved-game.test.mjs` · `npm test -- tests/view/refused-load-mark.test.mjs` · `npm test -- tests/view/uncaught-failure.test.mjs` · `npm test -- tests/view/judging-cache-page.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand · the walk and its screenshots
- **Depends on:** Slices 6, 7, 8, 9, 10, 11, 18 and 21 · Foundation entries, rows 1, 3, 10, 11, 12, 13, 14 and 35

### Slice 23 — the reset by scope in the simulation

- **Goal:** `src/browser/sim/reset-scope.ts` holds the scope — Postacie, Skrzynka, Mapy, Odkrycia, Programy —,
  says which scope is the whole, so that the window and the page cannot differ, adds Postacie to
  Odkrycia, and makes from a game state, a scope and the real moment the next state, with the name of
  the program kept from a copy where there was one. The order and what each field takes are the
  spec's, *The reset by scope*. The closing of outings is `src/browser/sim/closed-outings.ts` of Slice
  13 and the kept copy `src/browser/sim/kept-copy.ts` of Slice 14. The whole is a new game made at the
  moment; in every other scope the moment of making, the hints, the pace and the counters stay. A
  scope with nothing ticked throws. The test runs every combination of the five fields over a game
  with a run going on, loops, a chest and discoveries: the strict load takes the result, a character
  can be made where none is left, and one can be sent to a map. The first case: „Skrzynka” alone
  empties the chest and leaves the run and the loops as they were. The page uses it from Slice 26 on.
  The test carries `decision:` lines of Foundation entries, rows 7 and 19. Slice 22 carries a saved game of the version before the current one, so the case of `tests/view/page-screens-by-address.test.mjs` that loads such a save and expects the sentence of another version fails; this slice rewrites it to what Slice 22 brought: the game opens with the notice of carrying. The quotation of D-286 in that test file is brought to the sentence as it stands now. From slice 13: a caller of closedOutings drops the run and the loops and clears ruleCounts and paused, or the strict load refuses the state. The test of this slice carries the decision line of D-173 (the unit of Slice 14 asks no question, so it could hold none).
- **Change:** `src/browser/sim/reset-scope.ts` · `tests/sim/reset-scope.test.mjs` · `stryker.config.json` · `tests/view/page-screens-by-address.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/sim/types.ts` · `src/browser/sim/game.ts` · `src/browser/sim/programs.ts` · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:190-190` When the unsaved changes are kept · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:267-278` The whole and the reset by scope · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:49-56` To do, item 9 · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:61-67` Acceptance criteria · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:172-191` Fakty i ustawienia domyślne · `foundations/decisions.md:4460-4475` D-402 · Foundation entries, rows 7 and 19 · `tests/view/page-screens-by-address.test.mjs:990-1050` a save of the previous version
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/reset-scope.test.mjs` · `npm test -- tests/quality/test_mutation_test_selection.py` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand · `npm test -- tests/view/page-screens-by-address.test.mjs`
- **Depends on:** Slices 13, 14 and 20 · Foundation entries, rows 7 and 19

### Slice 24 — one place on the server that says who may restore and start anew

- **Goal:** On the server one function, in the new `src/server/previous-save-access.ts`, answers from the
  account's flag whether it may take the previous save back and start the game anew. The route
  `GET /api/previous-saved-game` and the reset inside its transaction ask it, and nothing else on the
  server reads the flag for that purpose, so opening both to everyone is later one line. Answers,
  codes and transactions do not change. The comment at the mark `afterRefusedLoad` says its wider
  meaning, a save that replaces the stored game by another game, so that the stored one is kept: the
  first save after a refused load, a carrying, a rescue, a restore or a partial reset. The two
  sentences the operator's command prints say that the account can restore its previous save and start
  the game anew. `src/server/database.ts` stands at 799 counted lines of 800, so the slice may add no
  more than the one line of an import to it. The existing tests of the 403 and of the reset stay as
  they are and pass; the test of the operator's command gets the new sentence first and fails. Slice 1 took the pull off the screen Programy, so the comment in `database.ts` that names the pull and the operator message of `account-previous-save.ts`, which says the account can pull the programs of its previous save and start from zero, are rewritten to say restore and start anew. src/server/database.ts stands close to its size limit (tests/quality): if this slice grows it beyond the limit, split the file first.
- **Change:** `src/server/previous-save-access.ts` · `src/server/account-routes.ts` · `src/server/database.ts` · `src/server/account-previous-save.ts` · `tests/account-owner.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-http-application.md` · `guidelines/coding-database-access.md` · `guidelines/testing.md` · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:248-248` What the mark says · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:280-280` Who may do it · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:58-58` To do, item 11 · `foundations/decisions.md:4407-4422` D-399 · `foundations/decisions.md:4424-4439` D-400 · `foundations/decisions.md:3102-3123` D-435 · `foundations/invariants.md:1377-1385` previous-save-slot · `foundations/invariants.md:1007-1015` player-save-isolation · Foundation entries, rows 17, 18, 21, 36 and 40
- **Model:** cheaper
- **Risk:** trust boundary — `src/server/**`, who may read the previous save and reset
- **Checks:** `npm run typecheck` · `npm test -- tests/account-owner.test.mjs` · `npm test -- tests/account-storage.test.mjs` · `npm test -- tests/http.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Foundation entries, rows 17, 18, 21, 36 and 40

### Slice 25 — the game can be saved and held still

- **Goal:** The game view can save the present game and hold it still, for a swap of games: one call sends the
  present state, after a request already on its way, and waits for the answer, as the save before a
  logout does, and from the moment its last request leaves until the page lets the game go on, the
  clock makes no reading, the store takes no result, the hints included, and the saver sends nothing —
  no moment of saving, no 30-second check, no save on hiding the page, no retry. So the state held is
  the state saved, and the answer carries its revision. On any outcome but `saved` the game goes on by
  itself, with a sentence of the failure that does not ask to log out again; a conflict, an outdated
  page and an ended session go their usual ways. When the page lets it go on, the first reading passes
  the time that went by. The save before a logout behaves as before and shares the code. Besides, the
  act the page gives the game for a reset takes the scope of `src/browser/sim/reset-scope.ts` (Slice
  23), through the game view, the entry of Programy and its memory of the reset; the control passes the
  whole until Slice 29, so nothing the user sees changes and no walk is due. The first case: after the
  saving call a minute of the clock, an act and a hidden page send nothing, and after letting go on the
  minute passes. The cases stand in the new test. It carries a `decision:` line of Foundation entries,
  row 12.
- **Change:** `src/browser/view/clock.ts` · `src/browser/view/state-store.ts` · `src/browser/view/game-saver.ts` · `src/browser/view/game-view.ts` · `src/browser/view/programs-entry.ts` · `src/browser/view/programs-reset.ts` · `tests/view/standing-still.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:250-263` The steps · Standing still · `foundations/decisions.md:4079-4165` D-207 · Foundation entries, row 12
- **Model:** same — clock, store and saver have to stop and start together, and each has timers of its own
- **Risk:** none
- **Checks:** `npm test -- tests/view/standing-still.test.mjs` · `npm test -- tests/view/game-saver.test.mjs` · `npm test -- tests/view/state-store.test.mjs` · `npm test -- tests/view/clock.test.mjs` · `npm test -- tests/view/previous-save.test.mjs` · `npm run typecheck` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slices 2 and 23 · Foundation entries, row 12

### Slice 26 — the page's act of a reset, whole and partial

- **Goal:** The page carries out a reset of any scope. `src/browser/view/page-swap-acts.ts` holds it and the
  steps it will share with the restore of Slice 30, moved out of `page-game-acts.ts`: the present game
  is saved and held still by the game view (Slice 25), and anything but `saved` ends the act with one
  sentence and the game going on. For the whole scope, as `src/browser/sim/reset-scope.ts` (Slice 23)
  tells it, the page then sends `POST /api/saved-game-reset` and builds a new game at revision 0, as
  D-402 did. For a part it builds the game of the scope at the revision of the save, with the mark
  `afterRefusedLoad` waiting, and saves at once, so the server puts the former game in the slot; no
  other request is sent. One sentence above the game says that the former game waits as the previous
  save, and names the program kept from the copy where there is one. „Wyloguj” is not pressable
  meanwhile. After an error nothing handled no game is built. `src/browser/view/previous-save-access.ts`
  answers in one function of the account whether resets and the restore are offered, and `app.ts` gives
  the game the act only where it says so. The control of the screen still asks for the whole until
  Slice 29, so of this the user now sees „Zacznij od zera” saving first: the slice walks that. The
  partial resets are walked in Slice 29, which takes over `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:49-56`. The cases of the reset in
  `tests/view/previous-save.test.mjs` get the save before the request; those of the parts stand in
  `tests/view/page-reset-scope.test.mjs`. The first case: a reset of „Skrzynka” sends two saves, the
  second with the mark, and no reset request. The new test carries `decision:` lines of Foundation
  entries, rows 10, 18, 19 and 29.
- **Change:** `src/browser/view/page-swap-acts.ts` · `src/browser/view/page-game-acts.ts` · `src/browser/view/previous-save-access.ts` · `src/browser/view/app.ts` · `src/browser/view/previous-save-lines.ts` · `tests/view/page-reset-scope.test.mjs` · `tests/view/previous-save.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `tests/view/previous-save.test.mjs:1080-1270` the page and the reset · `tests/view/previous-save.test.mjs:1300-1400` the outcomes held, the failures · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:244-263` 4. How restore and the partial reset reach the server, to standing still · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:280-280` Who may do it · `foundations/decisions.md:4460-4475` D-402 · Foundation entries, rows 10, 12, 17, 18, 19, 29, 36, 39 and 40
- **Model:** same — an act of several requests in which every failure must leave the game and the server as they were
- **Risk:** trust boundary — which account is offered the acts, and the marked save that moves the slot on `src/server/**`
- **Checks:** `npm test -- tests/view/page-reset-scope.test.mjs` · `npm test -- tests/view/previous-save.test.mjs` · `npm test -- tests/view/uncaught-failure.test.mjs` · `npm test -- tests/view/page-session-and-forms.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand · the walk of „Zacznij od zera”
- **Depends on:** Slices 2, 22, 23 and 25 · Foundation entries, rows 10, 12, 17, 18, 19, 29, 36, 39 and 40

### Slice 27 — the shared checkbox

- **Goal:** The shared controls have a checkbox, `src/browser/view/controls/react-checkbox.tsx`: a native
  checkbox with its label, ticked or not, that can be locked in either state and can carry a line of
  explanation under the label (Choices, „The checkbox”: „a shared control of its own, a native
  checkbox”). It has the states the styleguide asks of every shared control, stands on the page of all
  states with the ones that do not apply named with their reason, holds the touch target in the phone
  layout, and takes its look from the design tokens in `styles.css`. The styleguide's rule *States of
  shared controls* gains it in its list of controls. The sample of a waiting destructive button on that
  page is labelled „Zacznij od nowa” in place of „Zacznij od zera”. The window of Slice 28 is its first
  use. The first case: a locked, ticked checkbox gives no change and says that it is ticked. The slice
  looks at the page of all states in both layouts; the game itself does not show the control before
  Slice 29. The test carries a `decision:` line of Foundation entries, row 2.
- **Change:** `src/browser/view/controls/react-checkbox.tsx` · `src/browser/styles.css` · `src/browser/kitchen-sink/control-samples.tsx` · `guidelines/styleguide-browser-view.md` · `tests/view/checkbox.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/view/controls/react-switch.tsx` · `src/browser/styles.css:1485-1560` the switch of a setting · `src/browser/styles.css:1700-1730` the touch target of the controls · `foundations/decisions.md:5365-5384` D-44 · `foundations/decisions.md:5900-5917` D-501 · `foundations/decisions.md:5386-5399` D-45 · `foundations/decisions.md:4522-4568` D-265 · Foundation entries, rows 2 and 26
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/checkbox.test.mjs` · `npm test -- tests/view/shared-controls.test.mjs` · `npm run kitchen-sink` and a look at the page · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Foundation entries, rows 2 and 26

### Slice 28 — the window „Zacznij od nowa” and its words

- **Goal:** The window with the fields exists as a component, `src/browser/view/start-anew-window.tsx`, with its
  words in `start-anew-lines.ts`: „Postacie”, „Skrzynka”, „Mapy”, „Odkrycia”, „Programy” and
  „Wszystko”, each a shared checkbox of Slice 27, `src/browser/view/controls/react-checkbox.tsx`, with what vanishes.
  „Odkrycia” ticks and locks „Postacie” and says „Postacie znają umiejętności, które trzeba będzie
  odkryć od nowa.”; „Wszystko” ticks every field, and all five ticked by hand are „Wszystko”. The scope
  and what the whole is come from `src/browser/sim/reset-scope.ts` (Slice 23). Before the confirmation
  the window says what will vanish, that the present game goes to the place of the previous save and
  can be restored from it, and that a previous save there is replaced; with „Mapy” and „Skrzynka”, that
  the backpacks are lost; with „Mapy” alone, that what does not fit in the chest is lost; with „Mapy”
  or „Postacie”, only when the run's copy has unsaved changes, that they are kept as a separate
  program, or with „Programy” that they are lost with the programs. With nothing ticked it cannot be
  confirmed. It is a dialog of the page: named by its title, taking the focus when it opens, closed by
  Escape and by „Wróć”, confirmed by a destructive button, drawn in both layouts with nothing scrolling
  to the side. The component gives the scope to its caller and sends nothing. The first case: ticking
  „Odkrycia” gives a scope with both fields and a locked „Postacie”. The game does not show the window
  before Slice 29, whose walk takes over `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:49-56`. The test carries a `decision:` line of
  Foundation entries, row 19.
- **Change:** `src/browser/view/start-anew-window.tsx` · `src/browser/view/start-anew-lines.ts` · `src/browser/programs-screen.css` · `tests/view/start-anew-window.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/view/end-question.tsx` · `src/browser/run-screen.css:525-575` the frame of the end window · `src/browser/view/end-window.tsx:71-140` a dialog of the page · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:190-199` When the unsaved changes are kept, to a loop · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:267-278` The whole and the reset by scope · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:49-56` To do, item 9 · `foundations/decisions.md:4460-4475` D-402 · `foundations/decisions.md:5919-5934` D-507 · Foundation entries, rows 19 and 26
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/start-anew-window.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slices 23 and 27 · Foundation entries, rows 19 and 26

### Slice 29 — „Zacznij od nowa” on the screen Programy

- **Goal:** Where „Zacznij od zera” stood, a privileged account finds „Zacznij od nowa”, which opens the window of
  Slice 28, `src/browser/view/start-anew-window.tsx`; its confirmation gives the scope to the page's act
  of Slice 26, and the control waits, disabled, for its end. The control stands in
  `src/browser/view/saved-game-controls.tsx`, made by Slice 1, and `programs-reset.ts` holds whether the
  window is open, waits or shows a failure. Leaving Programy closes the window. The old confirmation
  and its styles go. The focus goes into the window and back to the control. The tests that press
  „Zacznij od zera” press the new control and confirm „Wszystko”. The first case: „Mapy” and „Skrzynka”
  confirmed call the page once with that scope. The slice walks the whole of the task's item 9 on a
  computer and on a phone, the requirements `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:49-56` that Slices 26 and 28 left to it, over a
  game with a run going on, unsaved changes of its copy and a loop, and reloads after each reset. It
  keeps screenshots of the window on a computer and on a phone for the request (`.runs/task-cycles/zapisy-miedzy-wersjami/task.md:174`). The
  tests carry `decision:` lines of Foundation entries, rows 19 and 26. From slice 26: saved-game-controls.test.mjs (about lines 63, 77, 79, 106, 131) quotes sentences of D-402 and D-507 that no longer stand; the quotes are brought to the sentences as they are now.
- **Change:** `src/browser/view/saved-game-controls.tsx` · `src/browser/view/programs-reset.ts` · `src/browser/view/programs-entry.ts` · `src/browser/programs-screen.css` · `tests/view/saved-game-controls.test.mjs` · `tests/view/previous-save.test.mjs` · `tests/view/judging-cache-page.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `tests/view/previous-save.test.mjs:937-1080` the reset control on the screen · `tests/view/previous-save.test.mjs:1150-1216` the page and the reset control · `.claude/skills/loop2-play/SKILL.md:1-103` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:403-474` Compose a game state · `.claude/skills/loop2-play/SKILL.md:599-625` End the check · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:49-56` To do, item 9 · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:174-174` Fakty i ustawienia domyślne, the screenshots · Foundation entries, rows 2, 5, 15, 19, 26, 27 and 28
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/saved-game-controls.test.mjs` · `npm test -- tests/view/previous-save.test.mjs` · `npm test -- tests/view/judging-cache-page.test.mjs` · `npm test -- tests/view/page-programs.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand · the walk and its screenshots
- **Depends on:** Slices 1, 26 and 28 · Foundation entries, rows 2, 5, 15, 19, 26, 27 and 28

### Slice 30 — the page's act of a restore

- **Goal:** The page can swap the present game and the previous save. In `src/browser/view/page-swap-acts.ts`,
  made by Slice 26, the restore saves the present game and holds it still as a reset does, fetches the
  previous save with `loadPreviousSavedGame`, and opens it with `src/browser/view/opened-save.ts` of
  Slice 22. Then it builds the game at the revision of the save, with the mark `afterRefusedLoad`
  waiting and a new moment of making, the moment of the restore, also for a game the strict load took,
  and saves at once; the server then holds the former game in the slot. A carried or rescued game shows
  its notice, any other none. With no previous save, a failed fetch, a privilege taken away, or a
  document older than version 24, above the current one or not readable, nothing changes, the game goes
  on and one sentence says which; for the version, that this version of the game cannot read it. An
  error of the code in the opening leaves the game standing, writes the console line of a load failure
  and says that the previous save could not be loaded. An ended session keeps the state as for a save.
  „Wyloguj” is not pressable meanwhile. The game view offers the act to the screens only where
  `src/browser/view/previous-save-access.ts` of Slice 26 says so, and its option with the account's flag
  goes, so the page asks one function. The first case: a restore sends a save, the fetch and a marked
  save on the revision of the first, and shows the former game. No control calls it before Slice 31,
  whose walk takes over `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:57`. The test carries `decision:` lines of Foundation entries, rows 1, 17, 22 and 29. From slice 29: after a confirmed part reset the keyboard focus lands on the page body; it goes to the control or the screen, as the styleguide asks (page-swap-acts.ts, game-view.ts), and a restore does the same.
- **Change:** `src/browser/view/page-swap-acts.ts` · `src/browser/view/app.ts` · `src/browser/view/game-view.ts` · `src/browser/view/programs-entry.ts` · `src/browser/view/programs-reset.ts` · `src/browser/view/previous-save-lines.ts` · `tests/view/page-restore.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:250-265` The steps, to what the restored game shows · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:57-57` To do, item 10 · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:182-183` Fakty i ustawienia domyślne, the restored game and its version · Foundation entries, rows 1, 10, 12, 17, 18, 22, 29, 36 and 39
- **Model:** same — a swap of two games over three requests, where a wrong order loses one of them
- **Risk:** trust boundary — the previous save is a crafted document, and its fetch rests on the privilege of `src/server/**`
- **Checks:** `npm test -- tests/view/page-restore.test.mjs` · `npm test -- tests/view/page-reset-scope.test.mjs` · `npm test -- tests/view/previous-save.test.mjs` · `npm test -- tests/view/judging-cache-page.test.mjs` · `npm run typecheck` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slices 22, 26 and 29 · Foundation entries, rows 1, 10, 12, 17, 18, 22, 29, 36 and 39

### Slice 31 — „Przywróć poprzedni zapis” on the screen Programy

- **Goal:** A privileged account finds „Przywróć poprzedni zapis” beside „Zacznij od nowa”. It asks first, in the
  task's words: „Obecna gra i poprzedni zapis zamienią się miejscami. Jeśli poprzedni zapis jest ze
  starszej wersji, jego wyprawy i pętle się zakończą.” Confirmed, it calls the page's act of Slice 30
  once and waits, disabled, for its end; a failure shows its sentence beside the control, and the focus
  returns to it. While one of the two controls waits, the other cannot be pressed. The control always
  stands for such an account and asks the server nothing before the confirmation (Choices, „The restore
  with nothing to restore”: „the control stands always, and a restore with no previous save says so”).
  It stands in `src/browser/view/saved-game-controls.tsx` of Slice 1, its state in the new
  `src/browser/view/programs-restore.ts`, in the manner of `programs-reset.ts`. An account without the
  privilege sees neither control. The first case: the press opens the question and sends nothing. The
  slice walks the task's item 10, `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:57`, on a computer and on a phone, with what Slice 30 left to
  it: a reset taken back, a restore taken back by a second one, a previous save of version 24, one of
  version 23, and none. The test carries `decision:` lines of Foundation entries, rows 5 and 29.
- **Change:** `src/browser/view/saved-game-controls.tsx` · `src/browser/view/programs-restore.ts` · `src/browser/view/programs-entry.ts` · `src/browser/view/game-view.ts` · `src/browser/programs-screen.css` · `tests/view/restore-control.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/view/programs-reset.ts` · `.claude/skills/loop2-play/SKILL.md:1-103` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:403-474` Compose a game state · `.claude/skills/loop2-play/SKILL.md:599-625` End the check · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:256-265` The restore, to what the restored game shows · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:57-57` To do, item 10 · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:182-183` Fakty i ustawienia domyślne, the restored game and its version · Foundation entries, rows 2, 5, 15, 27 and 29
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/restore-control.test.mjs` · `npm test -- tests/view/saved-game-controls.test.mjs` · `npm test -- tests/view/previous-save.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand · the walk
- **Depends on:** Slices 29 and 30 · Foundation entries, rows 2, 5, 15, 27 and 29

### Slice 32 — the coding and testing guidelines say what an author does now

- **Goal:** The guidelines tell the author of the next change of the save what to do and name the files as they
  stand. `coding-saved-game.md`, under „Wersja podnoszona razem z kształtem”, gives the rule of the
  task's *Context*, all five points of `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:152-162`, with the line in the register of
  `tests/sim/former-names.test.mjs` for a new identifier added, and names the tests that hold it:
  `tests/sim/carried-fields.test.mjs`, `tests/sim/carried-versions.test.mjs` and that register; the
  sentence on a document of every previous version says that versions from 24 on are carried and older
  ones refused; its table of files gains the reader. `coding.md` names the new reader where it named
  the reader of previous programs, and *Logging scope* says that `saved-game-reset` is the reset of the
  whole game, not of a part and not a restore. `coding-simulation-module.md` gains the new files of
  the simulation in its table. `testing.md` changes near line 174 (each earlier version is refused by
  the strict load, those from 24 on are carried), in the paragraph on what happens to a refused save,
  in the table of boundaries, where the reader's files and the checks they share stand with the
  invariant of Foundation entries, row 37, in the lines of access to the previous save and the reset,
  and it names the test of the fields and the register. These files are written by the pinned
  the-way's method for guidelines, in Polish as they stand, stating what is, with no story of the
  change. The table „Files of this kind” of coding-simulation-module.md gains a row for each new module the change added in src/browser/sim/, among them gone-parts.ts, element-words.ts and former-names-lookup.ts. Lines 72 and 98 of coding-saved-game.md name D-403, which is withdrawn; they name D-213. The table of trust boundaries of testing.md loses the row of previous-programs.ts and gains carried-numbers.ts and carried-programs.ts (and the later files of the reader); the rule on checking a document in coding.md (about lines 362 and 373) no longer speaks of previous-programs.ts; „Files of this kind” lists carried-numbers.ts and carried-programs.ts too. „Files of this kind” lists closed-outings.ts too. Line 195 of testing.md's table also gains carried-team.ts; lines about 372-374 of coding-saved-game.md no longer name previous-programs.ts. coding-saved-game.md's table of files gains the reader's files (carried-*.ts, closed-outings.ts, kept-copy.ts, completed-understanding.ts); testing.md's list of rules names saved-game-reader where previous-save-programs-reader stands. From slice 22: coding-saved-game.md (about lines 160-168) says a current-version document naming a gone identifier is rejected, it is now rescued; coding-browser-module.md (about lines 374-379 and 409-411) says what a refused save makes and what PageSentence draws; testing.md (about line 179) says the game starts anew after a refusal. From slice 24: the list under *Logging scope* in coding.md is brought to the spec's word on it. From slice 25: coding-browser-module.md (about lines 414-420) lists the saving methods of createGameView without saveAndStandStill and goOn. From slice 26: coding-browser-module.md (about lines 399-403) says page-game-acts.ts holds the reset; it names the module that holds it now.
- **Change:** `guidelines/coding-saved-game.md` · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md`
- **Read:** `guidelines/coding-content-data.md` · `.the-way/product-guidelines/coding/SKILL.md` · `.the-way/product-guidelines/testing/SKILL.md` · `.the-way/product-guidelines/template.md` · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:222-234` The test of the fields · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:280-280` Who may do it · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:338-345` Foundation entries, guidelines · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:59-59` To do, item 12 · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:152-162` Co robi autor zmiany kształtu zapisu · Foundation entries, rows 11, 14, 19, 29, 34, 35, 36, 37, 38 and 43
- **Model:** cheaper
- **Risk:** none
- **Checks:** `git ls-files -z -- guidelines | xargs -0 rg -U 'previous-programs|previous-save-programs-reader|Wciągnij\s+programy'` prints nothing · `git ls-files -z -- guidelines | xargs -0 rg -U 'stare\s+→\s+nowe|former-names'` prints the rule · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slices 3, 4, 18, 19, 20, 24 and 31 · Foundation entries, rows 11, 14, 19, 29, 34, 35, 36, 37, 38 and 43

### Slice 33 — the styleguide, the deploy skill and the last mentions of the old controls

- **Goal:** Nothing the repository keeps for its readers speaks of the pull or of „Zacznij od zera” any more.
  `guidelines/styleguide-browser-view.md` says of „Zacznij od nowa”, its window with fields and
  „Przywróć poprzedni zapis” what it said of the two old buttons, in *States of shared controls*, *The
  screen Programy* and *The list of accounts*, and says how an element that does not work in this
  version looks in a line of a rule, a field and the trip plan, as Slices 7, 9 and 10 made it; the
  block of the notice after carrying is described where the page's sentences are, if a rule names
  them. The comments of the list of accounts that take the old control for their pattern name the new
  one. The user sees nothing change. Slice 36 takes the deploy skill and the checks of the whole repository. From slice 22: the loop2-play skill (about line 458) says a refused document shows the discard sentence and a new game; a current-version one is now rescued. From slice 27: guidelines/styleguide-browser-view.md (about lines 316 and 1665) cites D-401, which is withdrawn; it cites the decision that stands in its place (cycle plan, Foundation entries, row 7).
- **Change:** `guidelines/styleguide-browser-view.md` · `src/browser/view/accounts-screen.tsx` · `src/browser/accounts-screen.css` · `.claude/skills/loop2-play/SKILL.md`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md`· `.claude/skills/loop2-deploy/SKILL.md:571-640` The previous-save privilege· `.the-way/product-guidelines/styleguide/SKILL.md` · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:344-345` Foundation entries, styleguide and deploy skill · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:59-59` To do, item 12 · Foundation entries, rows 2, 18, 19, 26, 27, 29 and 32
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/accounts-screen.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slices 27, 31 and 32 · Foundation entries, rows 2, 18, 19, 26, 27, 29 and 32

### Slice 34 — one source for the words of a gone part

- **Goal:** The text „nie działa w tej wersji: {name}” is written once. `src/browser/sim/gone-parts.ts` holds it and `src/browser/view/rule-sentence.ts`, which today writes its own copy in `goneWords`, takes it from there, with no change of behaviour.
- **Change:** `src/browser/sim/gone-parts.ts` · `src/browser/view/rule-sentence.ts`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/gone-part-lines.test.mjs` · `npm test -- tests/sim/gone-parts.test.mjs` · `npm run typecheck`
- **Depends on:** Slice 7

### Slice 35 — the restore instructions check that a game was carried

- **Goal:** In the reference `backup_and_restore.md` of the deploy skill, in `.claude` and in `.agents` alike, the sentences (about lines 281 and 301) and step 7 of the restore (about line 501) stop saying that a save of an older version is lost and that a new game is a correct result: after this change a save of version 24 or newer is carried, so step 7 checks that the game was carried (the characters, the chest and the programs of the restored save are there, with the notice of carrying where the version is older), and a new game is a failure there. A save older than version 24 still starts a new game. In step 8, both places that say „run it again with a larger number after `tail -n`” gain the condition that the printout has as many lines as that number.
- **Change:** `.claude/skills/loop2-deploy/references/backup_and_restore.md` · `.agents/skills/loop2-deploy/references/backup_and_restore.md`
- **Read:** `guidelines/coding.md` · `.claude/skills/loop2-deploy/references/backup_and_restore.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/agent_workflow/test_loop2_deploy_skill.py` · `python -B .the-way/instruction-files/check_instructions.py`
- **Depends on:** Slice 18

### Slice 37 — the old words „od zera”

- **Goal:** The sentences the player reads and the comments say „od nowa”, as the control „Zacznij od nowa” does (D-507): `RESET_NOT_ALLOWED` and `RESET_FAILED` of `previous-save-lines.ts`, and the comments of `app.ts` and `game-view.ts` that say „Zacznij od zera”. The same holds for the comment at `page-swap-acts.ts` about line 218, the comment of `control-samples.tsx` about line 58 and the name of the case of `accounts-screen.test.mjs` about line 349. A test that holds one of the old sentences is brought to the new one.
- **Change:** `src/browser/view/previous-save-lines.ts` · `src/browser/view/app.ts` · `src/browser/view/game-view.ts` · `tests/view/previous-save.test.mjs` · `src/browser/view/page-swap-acts.ts` · `src/browser/kitchen-sink/control-samples.tsx` · `tests/view/accounts-screen.test.mjs`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/previous-save.test.mjs` · `npm run typecheck`
- **Depends on:** Slice 30

### Slice 36 — the deploy skill, and the last checks of the repository

- **Goal:** The deploy skill, `SKILL.md` in `.claude` and in `.agents` alike (about lines 380-400, 571-640 and 690-705), describes the previous-save privilege as restoring the previous save and starting the game anew, and no longer says „pull the programs” or „start the game from zero” as the old controls did. Then nothing the repository keeps for its readers speaks of the pull or of „Zacznij od zera”, and the foundation check reports nothing at all: a report that remains is corrected here, in whatever file it names.
- **Change:** `.claude/skills/loop2-deploy/SKILL.md` · `.agents/skills/loop2-deploy/SKILL.md`
- **Read:** `guidelines/coding.md` · `.claude/skills/loop2-deploy/SKILL.md:380-400` · `.claude/skills/loop2-deploy/SKILL.md:560-710` · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:344-345` · Foundation entries, rows 2, 18, 19, 26, 27, 29 and 32
- **Model:** cheaper
- **Risk:** none
- **Checks:** `git ls-files -z -- ':!.the-way' ':!foundations' | xargs -0 rg -U 'Wciągnij\s+programy|Zacznij\s+od\s+zera|pull\s+the\s+programs|previous-programs'` prints nothing · `npm test -- tests/agent_workflow/test_loop2_deploy_skill.py` · `python -B .the-way/elements/common/foundation_check.py` with no report · `python -B .the-way/instruction-files/check_instructions.py`
- **Depends on:** Slices 27, 31, 32, 33, 34 and 35 · Foundation entries, rows 2, 18, 19, 26, 27, 29 and 32


## Coverage

| What the task requires | Slices or entries |
|---|---|
| Outcome: the game goes to a new version with characters and programs, only what the version does not understand is lost, and the player reads what | Slices 12, 16, 17, 18, 21, 22 |
| Outcome: a player who starts anew picks what to erase and can take it back | Slices 23, 26, 28, 29, 30, 31 |
| To do 1 — the reader beside the strict load, from version 24 | Slices 12, 16, 17, 18, 22 |
| To do 2 — what is carried, and a bad value takes only its own thing | Slices 12, 16, 18 |
| To do 3 — trees kept or returned empty | Slice 15, used in Slice 18 |
| To do 4 — runs and loops closed | Slices 13, 17, 18 |
| To do 5 — Understanding completed, new skills with practice 0 | Slices 15, 16 |
| To do 6 — a gone element keeps its place, is passed over, editable, not addable | Slices 6, 7, 8, 9, 10, 11, 12; walked in Slice 22 |
| To do 7 — a refused current save rescued, one console line | Slices 18, 22 |
| To do 8 — the notice | Slices 21, 22 |
| To do 9 — „Zacznij od nowa” with its fields | Slices 23, 26, 27, 28, 29 |
| To do 10 — every reset keeps the present game; „Przywróć poprzedni zapis” | Slices 1, 2, 3 (the pull out), 26, 30, 31 |
| To do 11 — carrying for everyone; one place of the privilege on each side | Slices 22, 24, 26, 30 |
| To do 12 — the author's rule, the deploy skill, the styleguide, testing guidelines | Slices 27, 32, 33 |
| Criterion: one full save of each carried version, with what stayed and what was named | Slice 20 |
| Criterion: every combination of the window gives a playable game the strict load takes | Slice 23 |
| Criterion: every field carried or listed as skipped | Slice 19 |
| Criterion: a removal without its old name fails | Slice 4 |
| Criterion: no value throws; an error of the reader leaves the save untouched | Slices 12, 16, 17, 18, 20, 22 |
| Settlements to record, row 1 | Foundation entries, row 11; Slices 18, 22 |
| Settlements to record, row 2 | Foundation entries, row 14; Slice 22 |
| Settlements to record, row 3 | Foundation entries, row 30; Slice 15 |
| Settlements to record, row 4 | Foundation entries, row 31; Slices 13, 17 |
| Settlements to record, row 5 | Foundation entries, row 32; Slices 6 to 12 |
| Settlements to record, row 6 | Foundation entries, row 33; Slices 15, 16 |
| Settlements to record, row 7 | Foundation entries, row 29; Slices 26, 30, 31 |
| Settlements to record, row 8 | Foundation entries, row 19; Slices 23, 28, 29 |
| Settlements to record, row 9 | Foundation entries, row 18; Slices 22, 24, 26, 30 |
| Settlements to record, row 10 | Foundation entries, row 3; Slices 21, 22 |
| Settlements to record, row 11 | Foundation entries, row 43; Slice 32 |
| Q15 — unsaved changes of the copy kept as „{nazwa} (z wyprawy)” | Slices 14, 17, 18, 21, 23, 26, 28 |
| The request's screenshots of the window and the notice, computer and phone | Slices 22, 29 |

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The order around the pull: the pull and its reader go first, in Slices 1 to 3, and the restore comes last | Replace the button in one step at the end: the same files are too large to change in one slice with everything the restore needs, and D-401, withdrawn before any code, would stay quoted by tests through the whole plan | Between Slices 1 and 31 the branch has no way to use the previous save; a request cut short after Slice 29 would ship a reset that cannot be undone, so the plan is not to be merged in part |
| The two controls: a component of their own, which the list draws from one property. `ProgramListView` stands at 200 counted lines, the limit of D-425, so the move opens the plan | Add to the list: over the limit | None; it is a move inside the view |
| Gone parts in the order simulation, view, type: functions learn to take one before the type of a program admits it, and each slice proves it with the types widened in its working tree. The list of places comes from a trial of the planner: with the three types widened, `tsc` named 14 files | Widen the type first: every one of the 14 files must change in one slice, over the limit of 10 | A place the trial did not show appears at the type check of Slice 11, which fixes it |
| No change in `balance/`: it reads only the reference programs, never a saved game, so no gone part reaches it. The spec expected places there | Teach its descriptions a gone part nobody can give them | A later tool that reads a player's save fails on a gone part, visibly |
| `src/browser/sim/element-words.ts`: the words of an element are composed in the simulation, and `targetName` and `tenths` move there | A second composition in the reader: the name of a gone part would drift from what the player reads | None; pure functions |
| The list of tests in `stryker.config.json` changes in most slices of the simulation, so those slices depend on one another in their order, for that file alone | One slice that adds every test file to the list at its end: `tests/quality/test_mutation_test_selection.py` would fail in between | None |
| The checkbox: a shared control of its own, a native checkbox, named in the list of shared controls that D-44 holds, an entry the spec already changes. The task settles that the window has fields of choice, and no shared control is one | The switch of a setting, `ReactSwitch`: nothing to add, but its meaning is a setting that is on, and the task asks for fields of choice | One control and one sentence to take back |
| The restore with nothing to restore: the control stands always, and a restore with no previous save says so | Ask the server at each entering of Programy, as the pull did: one more request and a control that appears late | A player presses, confirms and reads that there is nothing to restore |
| The amber rule: the bar alone marks it where the line already says the words | Repeat the reason beside it: the same words twice in one line | A line of the view |
| The reader's unit of outings: reading what a document says of a run is a file of its own beside the closing of outings, which works on the game's types and serves the reset too | One unit for both: the reset would go through code that reads untrusted values | None; both are inside the simulation |
| The steps shared by reset and restore stand in `src/browser/view/page-swap-acts.ts` | Leave them in `page-game-acts.ts` with the logout | None |
| `src/server/previous-save-access.ts` for the server's one function: `database.ts` stands at 799 counted lines of 800, and the slice adds one | Put the function into `database.ts`: over the limit of D-425 | If the size test counts the import over the limit, the import joins an existing one, or the function is given to the database by its constructor |
| `TripPlanView` (179 counted lines) and `RulePanelView` (193) and `createGameSaver` (172) get no move ahead: the estimated additions are 10, 0 and 20 | Three slices of moves, each reading the whole guidelines of the view | A slice that passes 200 stops on the size test and splits its function in its own files |
| The moved documents of the tests, `tests/sim/saved-game-documents.mjs` and `tests/sim/carried-documents.mjs`: the first is the current full document in one place, the second the documents of versions that ended | One file for all: the author of the next version would edit frozen documents by accident | None |

# Plan — loop2: zapis gry, którego gra nie przyjęła, nie przepada bez kopii

- Task: .runs/task-cycles/odrzucony-zapis-bez-utraty/task.md
- Spec: none
- Base: 04a71844881938e9d3d9ec9225d0668b1b4f8c17

## Foundation entries

Rows 1 to 10 are written in the foundation step, before Slice 1, through the pinned skills
`.the-way/elements/decisions/skill/SKILL.md`, `.the-way/elements/invariants/skill/SKILL.md` and
`.the-way/elements/glossary/skill/SKILL.md`, as `.the-way/task-cycle/skill/foundation_step.md`
gives. Row 11 is written by Slice 9, only where its condition holds, and row 12 by Slice 2, in its
place (a guidelines discipline, no entry). Choice 9 below says which sentences quoted by tests the
step keeps word for word.

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 1. D-213 changed: the load refuses only a badly formed document — keys, types and ranges of numbers, identifiers of the data, references the simulation follows, holes in lists, counts of pieces against the places they stand in — and loads a well-formed state impossible by today's rules and data with no trimming or repair; the agreement of fields of the same document that reads no game data belongs to the build of the document; the one exception is the refusal of a state in which the game cannot go on, today D-403 alone, and a further one is a change of D-213; its *Verification* gets the well-formed impossible state loaded unrepaired | decision | Settlements rows 1, 7 and 9; task *To do* 2; questions 1, 4 and 6 | Slices 1, 5, 6, 7, 8 |
| 2. D-386 changed: limits of the balance are kept by the simulation at the move; a state above a limit of the data reads as full or exhausted, uses of the resurrection spent above the data's number giving none left and no refusal; its paragraph that a lowered number of uses makes the load refuse goes, and "The load repairs no state" of its *Rationale* stays | decision | Settlements row 2; task *To do* 3; question 1 | Slices 1, 5, 7, 10, 11 |
| 3. New invariant: the simulation, on a game state in which every counter and every number bounded by the data stands above its limit, throws no exception and computes no `NaN` and no negative number through the next steps of play; *Part* simulation, *Method* test; its test is `tests/sim/over-limit.test.mjs` of Slice 10 (Choice 6), so the foundation step runs `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` (WAY-321) | invariant | Settlements row 3; task *To do* 4 | Slices 10, 11 |
| 4. D-399 changed: a third move — an accepted save marked as the first after a refused load moves the stored saved game state into the previous save, of any version, replacing what stood there; "No other act writes it" loses the save of the same version for that case, and tells a save the server refused from a saved game state the load refused; *Rationale* gets the accepted risk of two refusals in a row | decision | Settlements row 4; question 2 | Slices 1, 14, 15 |
| 5. Invariant `previous-save-slot` changed: the server moves the stored saved game state into the previous save also at an accepted save marked as the first after a refused load; check: the cases of `tests/account-storage.test.mjs` and `tests/http.test.mjs` marked `invariant: previous-save-slot`, extended by Slices 14 and 15 | invariant | Settlements row 4; task *Decisions in play*, `previous-save-slot` | Slices 14, 15 |
| 6. Glossary term "previous save" changed: the saved game state replaced by an accepted save of a higher version, by a reset, or by an accepted save marked as the first after a refused load | glossary term | Settlements row 4 (its definition names the two moves alone) | Slices 14, 15 |
| 7. D-206 changed: the server keeps as the previous save also the saved game state the load refused, for every reason of refusal; the browser marks the first save after every refused load — `version`, `archetype` and `shape`, a save loaded after a conflict included — and the server knows it by the mark, not by the version and reading nothing of the game; its *Verification* gets the move of the refused save | decision | Settlements row 5; task *To do* 1 and *Context* | Slices 1, 16, 17, 18, 19 |
| 8. D-204 changed: the body of `PUT /api/saved-game` holds also the mark of the first save after a refused load, in the form of Choice 1 | decision | task *Questions carried to cycle*; Choice 1 | Slices 15, 16 |
| 9. Every decision whose binding sentence or *Verification* holds a refusal of the load that entry 1 drops — among them D-58 (an Otulina of more minutes or blows than the skills give), D-64 (what the load admits of the backpack's height), D-120 (what only a suppressed skill gives) and D-140 (the mage acting first, a turn with no action of the creature) — found by the search of entry 1 (WAY-33) | decision | Settlements row 1; task *To do* 2 | Slices 5, 6, 7, 8 |
| 10. Every entry that states that only a save of a higher version or a reset moves a saved game state into the previous save — D-210's *Rationale*, D-401's and D-402's accepted losses among those to look at — found by the search of entries 4 and 7 (WAY-33) | decision | Settlements rows 4 and 5 | Slices 14, 15 |
| 11. D-425 changed: the exception for `src/browser/sim/saved-game.ts` goes, only where that file holds fewer than 800 lines of code after Slice 5; otherwise no change | decision | Settlements row 8; question 5 | Slice 9 |
| 12. `guidelines/coding.md`: code that reads a document from outside a program — the saved game, the previous programs, an answer of the server — checks it with the shared checking functions, not with a copy of its own | guidelines: coding | Settlements row 6 | Slices 2, 16 |

## Slices

### Slice 1 — the rule "Trust boundaries" without test names

- **Goal:** The rule "Trust boundaries" of `guidelines/testing.md` is changed through the project
  skill `the-way-maintain-testing-guidelines` (its file `.the-way/product-guidelines/testing/SKILL.md`)
  as the task's *To do* 9 and 10 give. The table "Granica z mapy | Reguła i bezpośrednie
  sprawdzenie" keeps only the pair of each boundary and its invariant (or, where a boundary has
  none, the decision or the review that stands for it, as each cell says today), and the rule gains
  the sentence that tests are not listed there, since each test names its invariant by its line
  `invariant:`. A sentence of a cell that is a rule and no list of tests moves into the text of the
  rule — such as the need of one named refusal test for each previous version of the saved game.
  The table of authorization (*Who*, *Resource*, *Action*, *Expected result*, *Decision*) stays as
  it is (WAY-235). The rule also gains what the pinned template asks at a boundary where a refusal
  loses the only copy of the data (`.the-way/product-guidelines/testing/template.md`, the point
  "Trust boundaries", the sentences from "At a boundary where a refusal means that the only copy of
  the data is lost"): for the load of the saved game it points to loop2's decisions on what becomes
  of a refused saved game state, D-206 and D-399 as Foundation entries, rows 7 and 4 write them, it
  settles that the unsaved state kept in the page's memory falls under them too, as those entries
  cover every refused load, and it tells a badly formed document from one impossible by today's
  rules, D-213 and D-386 as Foundation entries, rows 1 and 2 write them. The *Decision* line of the
  rule keeps naming every decision its text then names. Nothing else of the file changes.
- **Change:** `guidelines/testing.md`
- **Read:** `.the-way/product-guidelines/testing/SKILL.md` ·
  `.the-way/product-guidelines/testing/template.md` ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:37-38` To do ·
  `foundations/decisions.md:933-947` D-73 · Foundation entries, rows 1, 2, 4 and 7 ·
  `foundations/part_map.md:1-216` the parts and their trust boundaries
- **Model:** same — a meaning-keeping rewrite of a rule over every boundary of the product.
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py`;
  `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -l "a\s+crafted\s+document\s+of\s+the\s+current\s+version\s+is\s+refused\s+whole\s+as\s+shape"`
  prints no `guidelines/testing.md`; `rg -n "D-206|D-399|D-213|D-386" guidelines/testing.md`
  prints lines of the rule "Trust boundaries"
- **Depends on:** Foundation entries, rows 1, 2, 4 and 7

### Slice 2 — one set of checking functions

- **Goal:** Choice 4 holds, word for word: "The shared functions stand in the new file
  `src/browser/sim/document-checks.ts` and return a value or a mark of failure — a type guard or
  `undefined` — and never throw; each caller keeps its own answer to a failure: `saved-game.ts`
  refuses through its thin forms `plainObject`, `own`, `fields`, `list` and `tripList` built on
  them, `previous-programs.ts` skips the item, `account-api.ts` answers `null`; the own keys are read
  with `Reflect.ownKeys`, so an inherited key never counts and an own `__proto__` does." In this
  slice `src/browser/sim/saved-game.ts` and `src/browser/sim/previous-programs.ts` read through the
  shared functions and keep the copies no more (`isPlainObject`, `ownData`, `hasExactKeys`,
  `listWithoutHoles` of the reader go); `account-api.ts` moves to them in Slice 16. Choice 5 holds,
  word for word: "`checkAction` is exported from `programs.ts` with no change of what it checks;
  `saved-game.ts` reads an action through it as `checkProgram(value, null)` reads one, and `matches`
  still compares the value with the action built, so a foreign key is refused." — the program of one
  rule built in `action` goes. The reader of previous programs stays a file of its own and still
  skips an item instead of throwing (D-401). No load and no reading changes what it admits. The new
  file enters the trust boundary of the part `simulation` in `foundations/part_map.md`, through
  `the-way-update-part-map` (its file `.the-way/elements/part-map/skill/SKILL.md`). Foundation
  entries, row 12 is written into `guidelines/coding.md` through `the-way-maintain-coding-guidelines`
  (its file `.the-way/product-guidelines/coding/SKILL.md`). The comments of `saved-game.ts` get the
  task's *To do* 6: the comment over `loadSavedGame` says again that the reasons of refusal are
  checked "in this order", and the comment over `earningLoop` says again that the map run of the
  loop "goes on", with D-241 beside the sentence it explains. The new test file
  `tests/sim/document-checks.test.mjs`, written first and seen failing, holds the shared functions:
  an inherited key not counted as present, an own `__proto__` counted, an accessor, a list with a
  hole or a key besides its indexes, and values of other prototypes; it is added to the list of
  `stryker.config.json`.
- **Change:** `src/browser/sim/document-checks.ts` · `src/browser/sim/saved-game.ts` ·
  `src/browser/sim/previous-programs.ts` · `src/browser/sim/programs.ts` ·
  `tests/sim/document-checks.test.mjs` · `stryker.config.json` · `foundations/part_map.md` ·
  `guidelines/coding.md`
- **Read:** `guidelines/testing.md` · `guidelines/coding-saved-game.md` ·
  `guidelines/coding-simulation-module.md` · `.the-way/product-guidelines/coding/SKILL.md` ·
  `.the-way/product-guidelines/coding/template.md` · `.the-way/elements/part-map/skill/SKILL.md` ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:33-34` To do ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:123-123` Settlements to record ·
  `foundations/part_map.md:3-66` browser-view and simulation · Foundation entries, row 1 ·
  `foundations/decisions.md:4306-4324` D-401 · `foundations/decisions.md:729-778` D-351 ·
  `foundations/invariants.md:214-235` simulation-isolation and simulation-inputs ·
  `foundations/invariants.md:1048-1057` save-version ·
  `foundations/invariants.md:1388-1397` previous-save-programs-reader ·
  `foundations/invariants.md:618-627` mutation-test-selection
- **Model:** same — a shared reading for three files on two trust boundaries.
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`
  and the new `src/browser/sim/document-checks.ts`
- **Checks:** `npm test -- tests/sim/document-checks.test.mjs` (written first);
  `npm test -- tests/sim/saved-game.test.mjs`; `npm test -- tests/sim/previous-programs.test.mjs`;
  `npm test -- tests/invariants/test_simulation_inputs.py`;
  `npm test -- tests/invariants/test_simulation_isolation.py`;
  `npm test -- tests/quality/test_mutation_test_selection.py`;
  `python -B .the-way/elements/common/foundation_check.py`;
  `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n "in\s+this\s+order"` prints a line of
  `src/browser/sim/saved-game.ts` in the comment over `loadSavedGame`, and
  `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n "goes\s+on"` a line of it in the comment over
  `earningLoop`
- **Depends on:** Foundation entries, row 1

### Slice 3 — the current document written out, a small document for each version

- **Goal:** In `tests/sim/saved-game.test.mjs` the document of the current version (`DOCUMENT`,
  and `HEADQUARTERS` beside it) is written out as it stands, no longer built from the chain of
  historical documents and the functions `inShapeOf…` that turn one into the next; it still fills
  every optional branch and loads into the state it describes (`guidelines/coding-saved-game.md`,
  "Wersja podnoszona razem z kształtem"). The refusal of each previous version is held by a small
  document of that version, one named test for each version as today, in the way of the block "A
  document of each version of the saved game the reader reads" of
  `tests/sim/previous-programs.test.mjs`; the case "a document of another version is refused as
  version, whatever its game holds" stays. The header of the file tells no history of versions. The
  constants and helpers the later cases of the file read keep their names or the cases are pointed
  at the new ones; no case below the documents changes what it checks. Each `decision:` line kept
  quotes its sentence word for word.
- **Change:** `tests/sim/saved-game.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-saved-game.md` ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:35-35` To do ·
  `tests/sim/saved-game.test.mjs:1-2530` the documents and the first cases ·
  `tests/sim/saved-game.test.mjs:2756-3460` the refusals of versions ·
  `tests/sim/previous-programs.test.mjs:150-467` the block of the documents of each version ·
  `foundations/decisions.md:3895-3948` D-206 · `foundations/decisions.md:684-728` D-213 ·
  `foundations/invariants.md:1048-1057` save-version
- **Model:** same — a rewrite of 2 400 lines that keeps every check below them.
- **Risk:** none
- **Checks:** `npm test -- tests/sim/saved-game.test.mjs`;
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** none

### Slice 4 — the matrix of bad numbers from a table

- **Goal:** In `tests/sim/saved-game.test.mjs` the cases of a bad number written field by field in
  the table `CRAFTED` — "fractional", "as text", "not a number", "infinite", "beyond the safe
  integers" — are made from one table of the fields and one of the kinds of bad value, as the table
  of the gear in the same file is made (`for (const [where, gearOf] of
  Object.entries(GEAR_PLACES_OF))`); each pair still gets its own named case, and no field or kind
  checked today is lost. Choice 10 holds, word for word: "The matrix of bad numbers is made from a
  table in `tests/sim/saved-game.test.mjs` alone; the bad numbers of
  `tests/sim/saved-game-pieces.test.mjs`, `tests/sim/saved-game-spells.test.mjs` and
  `tests/sim/weapon-wear.test.mjs` stay as written."
- **Change:** `tests/sim/saved-game.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:36-36` To do ·
  `tests/sim/saved-game.test.mjs:3461-5060` the table CRAFTED and the table of the gear (lines at
  the plan's base; Slice 3 moves them, the declaration of CRAFTED finds them) ·
  `tests/sim/saved-game.test.mjs:5470-5540` the table NOT_COUNTS ·
  `tests/sim/saved-game.test.mjs:5912-5945` the case of the crafted document
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/saved-game.test.mjs`;
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3

### Slice 5 — the load checks the build of the document alone

- **Goal:** `src/browser/sim/saved-game.ts` refuses only what Foundation entries, row 1 (D-213)
  gives: keys (each present, none foreign, own alone), types and ranges of numbers, identifiers of
  the data, references the simulation follows, no holes in lists, counts of pieces equal to the
  pieces in the places they stand in, and the agreement of fields of the same document that reads no
  game data (the minute of a run written twice, the minutes of the actions summing to the minute of
  the run, the longest streak, the completed runs of a loop below its number); and the one exception,
  the Understanding without „Zawsze” and „Eksploruj” (D-403, unchanged). Every check against the
  balance and the rules of today goes — the chest's capacity (also the length of the list of its
  pieces), the backpack's height, the uses of the resurrection in the team and in the settlement of
  a death, the number of prices of a branch, the points to spend against the thresholds of practice,
  a rank against the level of its tier (D-494), the predispositions of the archetype, the limit of
  blows of a weapon, the cap of nature energy, the minutes and blows of an Otulina against the data
  and the skills, „Kontra” for the damage of „Odskocz”, „Rozbłysk” for the mage first, „Zawierucha”
  for a lost turn, a branch for a turn of a spell of combat, and all that a map's suppressed skills
  would refuse — and the load trims and repairs nothing. A check that keeps the simulation from
  following a missing reference stays (the tiles as many as the map's layout, a pace of the closed
  list). Where a check is uncertain, the agent weighs it against D-213 as Foundation entries, row 1
  writes it and names it in its report. A new test file `tests/sim/saved-game-admitted.test.mjs`
  (Choice 6), written first and seen failing, holds that a well-formed document beyond today's
  rules and data loads as it stands — at least one case for each kind of check that went — and is
  added to `stryker.config.json`. `guidelines/coding-saved-game.md` says the same through
  `the-way-maintain-coding-guidelines` (its file `.the-way/product-guidelines/coding/SKILL.md`): its
  rules "Odmowa zamiast wyjątku" and "Wersja podnoszona razem z kształtem" stop listing the checks of
  the state against the data, name the agreement of fields of one document as part of its build,
  and say that the previous versions are held by a small document of each (Slice 3); its examples
  stop naming checks that went. The agent measures with the rule of size how many lines of code
  `saved-game.ts` holds and gives the number in its report (Slice 9 reads it). This slice leaves
  failing `tests/sim/saved-game.test.mjs` (Slice 6 makes it pass),
  `tests/sim/saved-game-tiers.test.mjs`, `tests/sim/saved-game-suppression.test.mjs`,
  `tests/sim/saved-game-spells-cast.test.mjs` and `tests/sim/team.test.mjs` (Slice 7), and
  `tests/sim/saved-game-spells.test.mjs`, `tests/sim/saved-game-pieces.test.mjs` and
  `tests/sim/weapon-wear.test.mjs` (Slice 8); any other test that fails names a refusal that went,
  and the agent names it in its report.
- **Change:** `src/browser/sim/saved-game.ts` · `tests/sim/saved-game-admitted.test.mjs` ·
  `stryker.config.json` · `guidelines/coding-saved-game.md`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` ·
  `.the-way/product-guidelines/coding/SKILL.md` · `.the-way/product-guidelines/coding/template.md` ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:30-30` To do ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:42-47` Questions to settle ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:60-64` Questions to settle ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:70-74` Questions to settle ·
  Foundation entries, rows 1, 2 and 9 · `foundations/decisions.md:4342-4382` D-403 ·
  `foundations/decisions.md:3895-3948` D-206 · `foundations/decisions.md:7318-7372` D-140 ·
  `foundations/decisions.md:8543-8585` D-120 · `foundations/invariants.md:1048-1057` save-version ·
  `tests/sim/saved-game-tiers.test.mjs` a small example of a document built for the load
- **Model:** strongest — each of about 110 refusals is judged against the new D-213.
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** `npm test -- tests/sim/saved-game-admitted.test.mjs` (written first);
  `npm test -- tests/sim/previous-programs.test.mjs`;
  `npm test -- tests/sim/document-checks.test.mjs`;
  `npm test -- tests/quality/test_mutation_test_selection.py`;
  `python -B .the-way/elements/common/foundation_check.py`;
  `git ls-files -z -- ':!.the-way' | xargs -0 rg -U "Wczytanie\s+sprawdza\s+też\s+wobec\s+danych"`
  prints nothing
- **Depends on:** Slice 2 · Slice 4 · Foundation entries, rows 1, 2 and 9

### Slice 5a — the check of programs moves out of `programs.ts` (added by the orchestrator after Slice 5's second fix)

- **Goal:** `src/browser/sim/programs.ts` holds 796 lines of code by the rule of size and the fix of
  Slice 5's finding N-1 needs about 32 more; no part can be split off the file except the checking of
  conditions and actions. This slice moves that checking — `checkAction`, the checking of conditions
  and of programs, the readings (`checkProgramBy` and the reading type), `ProgramCheckError` and what only
  they use — out of `src/browser/sim/programs.ts` into a new file of its own in `src/browser/sim/`
  (the name the agent chooses, e.g. `program-check.ts`), with no change of what any function checks
  or throws, no change of any test's expectations, and every import of the moved names changed to the
  new file (about 15 files; `programs.ts` may re-export nothing it did not export before). The new file
  enters the part `simulation` in `foundations/part_map.md` through `the-way-update-part-map`
  (its file `.the-way/elements/part-map/skill/SKILL.md`), and its trust-boundary row in
  `guidelines/testing.md` only if the file is one the part map names as a trust boundary. Each file
  stays under 800 lines of code (measured by the rule of size, as Choice 11 gives). Estimate of the
  move: about 300 lines out of `programs.ts`; the fix of N-1 that follows adds about 32. The two tests
  of `tests/sim/saved-game-admitted.test.mjs` that Slice 5's last fix committed failing stay failing here
  (the fix of N-1 makes them pass).
- **Change:** `src/browser/sim/programs.ts` · the new file of the check · the files that import the
  moved names (`src/browser/**`, `balance/**`, `tests/**` that import them) · `foundations/part_map.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` ·
  `.the-way/elements/part-map/skill/SKILL.md` · `foundations/part_map.md:35-66` simulation ·
  `foundations/invariants.md:1438-1447` function-and-file-size ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-5-fix2-report.md` (why the move) ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/review-slice-5-fix-report.md` finding N-1
- **Model:** same — a move of about 300 lines with imports in about 15 files and no change of behaviour.
- **Risk:** trust boundary — the check of programs is read by the load of the saved game
- **Checks:** `npm test -- tests/sim/previous-programs.test.mjs`; `npm test -- tests/sim/document-checks.test.mjs`;
  `npm test -- tests/quality/test_function_and_file_size.py`;
  `npm test -- tests/invariants/test_cross_part_imports.py`;
  `python -B .the-way/elements/common/foundation_check.py`; every test file that imported a moved name,
  run one at a time; `npm run` of the project's typecheck and lint scripts on the changed files if the project has them
- **Depends on:** Slice 5

### Slice 6 — the tests of the load of the current document follow the new load

- **Goal:** `tests/sim/saved-game.test.mjs`, which Slice 5 left failing, passes. Slice 5 made the
  load admit a well-formed state beyond today's rules and data (D-213 as Foundation entries, row 1
  writes it): each case or entry of `CRAFTED` that fails because it expects the refusal of such a
  state is removed; a case that checks an edge and the step beyond it keeps the loading half; a case
  that fails for another reason is a fault, which the agent names in its report instead of changing
  the case. Each removal is weighed by "Changing an existing test" of `guidelines/testing.md`, its
  cause being Foundation entries, row 1. The `decision:` lines of the cases kept quote their
  sentences word for word, those of D-386 as Foundation entries, row 2 writes it.
- **Change:** `tests/sim/saved-game.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:35-35` To do ·
  Foundation entries, rows 1 and 2 · `foundations/decisions.md:4342-4382` D-403 ·
  `tests/sim/saved-game.test.mjs:3380-5060` the uses, the archetype and the table CRAFTED (lines at
  the plan's base) · `tests/sim/saved-game.test.mjs:5470-5700` the counts of blows ·
  `tests/sim/saved-game.test.mjs:5912-6500` the crafted document and the cases at the edges
- **Model:** same — each failing case is told apart as a refusal that went or a fault.
- **Risk:** none
- **Checks:** `npm test -- tests/sim/saved-game.test.mjs`;
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 5

### Slice 7 — the tests of tiers, suppression, spells cast and the team follow the new load

- **Goal:** `tests/sim/saved-game-tiers.test.mjs`, `tests/sim/saved-game-suppression.test.mjs`,
  `tests/sim/saved-game-spells-cast.test.mjs`, `tests/sim/team.test.mjs` and `tests/sim/pressure.test.mjs`
  (the case „a turn of „Ucisk” dealing 3”, line 672, which Slice 5's report found failing and no slice owned;
  added by the orchestrator after Slice 5), which Slice 5 left
  failing, pass. Slice 5 made the load admit a well-formed state beyond today's rules and data
  (D-213 as Foundation entries, row 1 writes it), the uses of the resurrection spent above the
  data's number included (D-386 as Foundation entries, row 2 writes it): a case that expects the
  refusal of such a state is removed, or keeps its loading half; a case that fails for another
  reason is a fault, which the agent names in its report. Each removal is weighed by "Changing an
  existing test" of `guidelines/testing.md`. A file left with no case is deleted and taken off the
  list of `stryker.config.json`. The two `decision:` lines of `tests/sim/team.test.mjs` quoting the
  sentence of D-386 on a lowered number of uses go with their cases or quote the sentence Foundation
  entries, row 2 writes.
- **Change:** `tests/sim/saved-game-tiers.test.mjs` · `tests/sim/saved-game-suppression.test.mjs` ·
  `tests/sim/saved-game-spells-cast.test.mjs` · `tests/sim/team.test.mjs` · `tests/sim/pressure.test.mjs` · `stryker.config.json`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:35-35` To do ·
  Foundation entries, rows 1, 2 and 9 · `foundations/decisions.md:8371-8386` D-494 ·
  `foundations/decisions.md:8543-8585` D-120
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/saved-game-tiers.test.mjs`;
  `npm test -- tests/sim/saved-game-suppression.test.mjs`;
  `npm test -- tests/sim/saved-game-spells-cast.test.mjs`; `npm test -- tests/sim/team.test.mjs`;
  `npm test -- tests/quality/test_mutation_test_selection.py`;
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 5

### Slice 8 — the tests of spells, pieces and the wear of weapons follow the new load

- **Goal:** `tests/sim/saved-game-spells.test.mjs`, `tests/sim/saved-game-pieces.test.mjs` and
  `tests/sim/weapon-wear.test.mjs`, which Slice 5 left failing, pass. Slice 5 made the load admit a
  well-formed state beyond today's rules and data (D-213 as Foundation entries, row 1 writes it) —
  among them an Otulina above what the data and the skills give, the energy of a result above its
  cap, a turn the skills would not allow and a count of blows at or above its weapon's limit — while
  the numbers of a piece checked against the piece's own numbers stay refused: a case that expects
  the refusal of such a state is removed, or keeps its loading half; a case that fails for another
  reason is a fault, which the agent names in its report. Each removal is weighed by "Changing an
  existing test" of `guidelines/testing.md`. The `decision:` lines kept quote their sentences word
  for word.
- **Change:** `tests/sim/saved-game-spells.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` ·
  `tests/sim/weapon-wear.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:35-35` To do ·
  Foundation entries, rows 1 and 9 · `foundations/decisions.md:6677-6706` D-58 ·
  `foundations/decisions.md:7520-7588` D-145
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/saved-game-spells.test.mjs`;
  `npm test -- tests/sim/saved-game-pieces.test.mjs`; `npm test -- tests/sim/weapon-wear.test.mjs`;
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 5

### Slice 9 — the exception of D-425 where the file of the load fell under the threshold

- **Goal:** The agent measures `src/browser/sim/saved-game.ts` with the rule of size (lines of code
  without comments and blank lines, as `tests/quality/eslint-size-rules.mjs` counts them). Where it
  holds 800 lines or more, nothing changes and the report gives the number. Where it holds fewer,
  Foundation entries, row 11 is written through `the-way-record-decision` (its file
  `.the-way/elements/decisions/skill/SKILL.md`): the exception of that file leaves D-425, the
  constant `FILE_EXCEPTION` and its use leave `tests/quality/eslint-size-rules.mjs`, and
  `tests/quality/test_function_and_file_size.py` holds that file to the threshold like any other.
- **Change:** `foundations/decisions.md` · `tests/quality/eslint-size-rules.mjs` ·
  `tests/quality/test_function_and_file_size.py`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` ·
  `.the-way/elements/decisions/skill/SKILL.md` ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:65-69` Questions to settle ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:125-125` Settlements to record ·
  `foundations/decisions.md:850-868` D-425 · `foundations/invariants.md:1438-1447`
  function-and-file-size
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/quality/test_function_and_file_size.py`;
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 5

### Slice 10 — the simulation tolerates a state above its limits: the test and the chest, the backpack and the trip

- **Goal:** Foundation entries, row 3 gets its test, `tests/sim/over-limit.test.mjs` (Choice 6),
  written first, marked `invariant:` with the identifier the foundation step gave that entry, and
  added to `stryker.config.json`: a saved document whose every counter and every number bounded by
  the data stands above its limit loads and, through several steps of play — map runs going on and
  ending, an earning loop, a completion depositing, a death settled, a gathering, a purchase of a
  rank — throws nothing and computes no `NaN` and no negative number. Its table of limits is the list
  of checks Slice 5 took out of the load: the chest's capacity and the length of the list of its
  pieces, the backpack's height (D-64), the uses of the resurrection spent (team and settlement of a
  death), a rank above the number of prices of its branch, points spent above the thresholds of
  practice, a rank above the level of its tier, a count of blows at or above its weapon's limit,
  nature energy above its cap (map run and result of a fight) and an Otulina above what the data
  give. A state above a limit reads as full or exhausted, as `chestFull` in `src/browser/sim/gear.ts`
  reads a full chest today (D-386 as Foundation entries, row 2 writes it). This slice hardens the
  chest, the backpack and the trip — `src/browser/sim/gear.ts`, `src/browser/sim/trip.ts`
  (`BALANCE.chestCapacity - pieceCount(chest.pieces)` in `Math.min` gives a negative number),
  `src/browser/sim/gathering.ts`, `src/browser/sim/loot.ts` and `src/browser/sim/character.ts` where
  `backpackCap` is read — and leaves the cases of the test for the resurrection, the ranks and
  points, the blows and nature energy failing, which Slice 11 makes pass. A place that already
  compares with `>=` and bears a state above the limit stays as it is.
- **Change:** `tests/sim/over-limit.test.mjs` · `stryker.config.json` · `src/browser/sim/gear.ts` ·
  `src/browser/sim/trip.ts` · `src/browser/sim/gathering.ts` · `src/browser/sim/loot.ts` ·
  `src/browser/sim/character.ts`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` ·
  `guidelines/coding-simulation-module.md` ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:31-32` To do ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:82-82` Context ·
  Foundation entries, rows 2 and 3 · `foundations/decisions.md:7092-7120` D-64 ·
  `foundations/decisions.md:9973-9991` D-189 · `foundations/invariants.md:978-1007` trip-transfer,
  trip-run-end and trip-plan-progress · `foundations/invariants.md:618-627` mutation-test-selection
  · `tests/sim/understanding-fixture.mjs` · `tests/sim/program-fixture.mjs`
- **Model:** strongest — what full and exhausted mean at each place, and a test over every limit.
- **Risk:** none
- **Checks:** `npm test -- tests/sim/over-limit.test.mjs` (written first; its cases of the chest, the
  backpack and the trip pass); `npm test -- tests/sim/trip.test.mjs`;
  `npm test -- tests/quality/test_mutation_test_selection.py`;
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 5 · Foundation entries, rows 2 and 3

### Slice 11 — the simulation tolerates a state above its limits: the resurrection, the ranks, the blows and nature energy

- **Goal:** `tests/sim/over-limit.test.mjs`, which Slice 10 wrote and left failing in its cases of the
  resurrection, the ranks and points, the blows and nature energy, passes. A state above a limit of
  the data reads as full or exhausted (D-386 as Foundation entries, row 2 writes it): uses of the
  resurrection spent above the data's number give none left (`src/browser/sim/game.ts`), a rank at
  or above the number of prices of its branch has no price and buys no further rank
  (`src/browser/sim/skills.ts`, `costs[rank]`), points spent above what practice gave leave none to
  spend, a count of blows at or above its weapon's limit gives no negative blows left
  (`src/browser/sim/wear.ts`), and nature energy above its cap stays a number within what the
  simulation computes from it (`src/browser/sim/body.ts`). `game.ts` holds 787 lines of code by the
  rule of size at the plan's base; its change keeps it at most 800, and where it would not, the
  agent stops and reports (Choice 11).
- **Change:** `src/browser/sim/game.ts` · `src/browser/sim/skills.ts` · `src/browser/sim/wear.ts` ·
  `src/browser/sim/body.ts` · `tests/sim/over-limit.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` ·
  `guidelines/coding-simulation-module.md` ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:31-32` To do ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:82-82` Context ·
  Foundation entries, rows 2 and 3 · `foundations/decisions.md:6932-6953` D-219 ·
  `foundations/decisions.md:7520-7588` D-145 · `foundations/decisions.md:8371-8386` D-494 ·
  `foundations/decisions.md:7805-7854` D-177 · `foundations/invariants.md:958-967`
  nature-energy-range · `foundations/invariants.md:1068-1077` resurrection-renewal ·
  `foundations/invariants.md:1438-1447` function-and-file-size
- **Model:** same — four rules of the simulation made to bear a state above their limits.
- **Risk:** none
- **Checks:** `npm test -- tests/sim/over-limit.test.mjs`; `npm test -- tests/sim/death.test.mjs`;
  `npm test -- tests/sim/weapon-wear.test.mjs`; `npm test -- tests/sim/body.test.mjs`;
  `npm test -- tests/quality/test_function_and_file_size.py`;
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 10

### Slice 12 — the lines of the chest and of the gear bear a state above its limits

- **Goal:** The view lines of the chest and of the gear give no negative number and no value out of
  their type for a state above a limit of the data, which the load admits since Slice 5:
  `src/browser/view/chest-lines.ts` (the share of the chest's capacity, `pieceCount(chest.pieces) /
  BALANCE.chestCapacity`) and `src/browser/view/gear-lines.ts` (the blows left of a weapon counted
  in pieces, `blowLimit` less the blows lost). A state above a limit reads as full or exhausted (D-386
  as Foundation entries, row 2 writes it). The new test file `tests/view/over-limit-lines.test.mjs`
  (Choice 6), written first and seen failing, holds both. A line that already bears such a state
  stays as it is, and its case says so.
- **Change:** `src/browser/view/chest-lines.ts` · `src/browser/view/gear-lines.ts` ·
  `tests/view/over-limit-lines.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` ·
  `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:31-31` To do · Foundation entries, row 2 ·
  `tests/view/chest-lines.test.mjs` · `tests/view/gear-lines.test.mjs`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/over-limit-lines.test.mjs` (written first);
  `npm test -- tests/view/chest-lines.test.mjs`; `npm test -- tests/view/gear-lines.test.mjs`
- **Depends on:** Slice 11

### Slice 13 — the end-of-run window and the cells of the body bear a state above its limits

- **Goal:** `src/browser/view/end-window-lines.ts` (the uses of the resurrection left after a death,
  `BALANCE.resurrectionUses - settlement.usesSpent`, gives a negative number) and
  `src/browser/view/body-row.ts` (the bar and the number of nature energy against
  `BALANCE.natureEnergy.max`) give no negative number and no value out of their type for a state
  above a limit of the data; a state above a limit reads as full or exhausted (D-386 as Foundation
  entries, row 2 writes it). Their cases go into `tests/view/over-limit-lines.test.mjs`, which Slice
  12 made, written first and seen failing. Added by the orchestrator after Slice 12's report: the same
  defect in `nameAndLeft` and `pieceNumbers` of `src/browser/view/gear-lines.ts` (a kept-piece item worn past
  its limit gives a negative number), which Slice 12's agent named and did not change: they get the same
  treatment and their cases go into the same test file.
- **Change:** `src/browser/view/end-window-lines.ts` · `src/browser/view/body-row.ts` ·
  `src/browser/view/gear-lines.ts` · `tests/view/over-limit-lines.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` ·
  `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:31-31` To do · Foundation entries, row 2 ·
  `tests/view/end-window-lines.test.mjs:1-120` the helpers and the first cases ·
  `tests/view/body-row.test.mjs:1-120` the helpers and the first cases
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/over-limit-lines.test.mjs` (written first);
  `npm test -- tests/view/end-window-lines.test.mjs`; `npm test -- tests/view/body-row.test.mjs`
- **Depends on:** Slice 12

### Slice 14 — the database moves the stored save at a marked save

- **Goal:** Choice 3 holds, word for word: "In the transaction of an accepted save, the stored saved
  game state moves to the previous save when the save's version is higher than the stored one or
  the save carries `afterRefusedLoad: true`, once, whatever the stored version; with no stored saved
  game state nothing moves." `SaveRequest` of `src/server/database.ts` gets the field
  `afterRefusedLoad`, a boolean that `writeSavedGame` checks beside `version`, `basedOn` and `game`;
  a save refused as blocked, outdated or conflicting moves nothing, marked or not (D-399 as
  Foundation entries, row 4 writes it; the invariant `previous-save-slot` as Foundation entries, row
  5 writes it). Choice 8 holds, word for word: "The move at a marked save writes no line of a
  business event, as the move at a save of a higher version writes none." `database.ts` holds 793
  lines of code by the rule of size at the plan's base and the change is estimated at 3 to 5 lines;
  it keeps the file at most 800, and where it would not, the agent stops and reports (Choice 11).
  The cases of `tests/account-storage.test.mjs`, the failing one written first, hold the marked
  save moving a stored save of the same, a lower-than-incoming and a higher-than-stored version,
  replacing what the previous save held, a marked first save moving nothing, and a marked save
  refused moving nothing; they are marked `invariant: previous-save-slot`. The `decision:` lines of
  D-399 in that file quote the sentences Foundation entries, row 4 writes.
- **Change:** `src/server/database.ts` · `tests/account-storage.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-database-access.md`
  · `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:29-29` To do ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:48-53` Questions to settle ·
  Foundation entries, rows 4, 5 and 6 · `foundations/decisions.md:4116-4150` D-210 ·
  `foundations/decisions.md:4069-4115` D-209 · `foundations/decisions.md:263-299` D-07 ·
  `foundations/invariants.md:1008-1017` player-save-isolation ·
  `foundations/invariants.md:1438-1447` function-and-file-size ·
  `tests/account-storage.test.mjs:1-120` the helpers ·
  `tests/account-storage.test.mjs:1522-1840` the saves, the moves and the resets
- **Model:** cheaper
- **Risk:** trust boundary — `src/server/database.ts` (the part map's `src/server/**`), the move of
  the marker
- **Checks:** `npm test -- tests/account-storage.test.mjs` (the new cases written first);
  `npm test -- tests/quality/test_function_and_file_size.py`;
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries, rows 4, 5 and 6

### Slice 15 — the save route takes the mark

- **Goal:** Choice 1 holds, word for word: "The body of `PUT /api/saved-game` holds `version`,
  `basedOn` and `game` and, on a save marked as the first after a refused load, also
  `afterRefusedLoad` with the value `true`; the server accepts a body of exactly those three fields
  or of those three and `afterRefusedLoad`, whose value must be a boolean, refuses any other value of
  it with 400 `invalid-request`, and reads a missing field as `false`." `saveFields` of
  `src/server/account-routes.ts` reads it so and the route hands it to `writeSavedGame`, which
  Slice 14 taught to move the stored saved game state into the previous save at an accepted marked
  save, whatever its version. The cases of `tests/http.test.mjs`, the failing one written first,
  hold, on real HTTP and SQLite, a marked save moving the stored save of the same version into the
  previous slot, which the privileged account then reads, an unmarked save of the same version
  moving nothing, and a mark that is no boolean refused with 400 and nothing stored; they are marked
  `invariant: previous-save-slot` and `invariant: account-mutation-request-guards` as each holds.
  `account-routes.ts` holds 775 lines of code by the rule of size at the plan's base; its change
  keeps it at most 800 (Choice 11). The `decision:` lines of D-399 and D-204 in that file quote the
  sentences Foundation entries, rows 4 and 8 write.
- **Change:** `src/server/account-routes.ts` · `tests/http.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-http-application.md`
  · `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:29-29` To do ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:87-89` Questions carried to cycle ·
  Foundation entries, rows 4, 5 and 8 · `foundations/decisions.md:2699-2721` D-104 ·
  `foundations/decisions.md:4116-4150` D-210 ·
  `foundations/invariants.md:758-767` account-mutation-request-guards ·
  `foundations/invariants.md:1038-1047` saved-state-http-exchange ·
  `tests/http.test.mjs:1-140` the helpers · `tests/http.test.mjs:3968-4054` the isolation of saves
  · `tests/http.test.mjs:4170-4325` the save routes and the malformed bodies ·
  `tests/http.test.mjs:4614-4734` the previous slot of a privileged account
- **Model:** cheaper
- **Risk:** trust boundary — `src/server/account-routes.ts` (the part map's `src/server/**`), the
  route of the save
- **Checks:** `npm test -- tests/http.test.mjs` (the new cases written first);
  `npm test -- tests/transport.test.mjs`;
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 14 · Foundation entries, row 8

### Slice 16 — the account client sends the mark and checks answers with the shared functions

- **Goal:** `src/browser/account-api.ts` reads the answers of the server through the shared
  functions of `src/browser/sim/document-checks.ts`, which Slice 2 made (Choice 4, word for word:
  "The shared functions stand in the new file `src/browser/sim/document-checks.ts` and return a value
  or a mark of failure — a type guard or `undefined` — and never throw; each caller keeps its own
  answer to a failure: `saved-game.ts` refuses through its thin forms `plainObject`, `own`,
  `fields`, `list` and `tripList` built on them, `previous-programs.ts` skips the item,
  `account-api.ts` answers `null`; the own keys are read with `Reflect.ownKeys`, so an inherited key
  never counts and an own `__proto__` does."); its own `hasExactKeys`, which lets an inherited key
  pass, goes (Foundation entries, row 12). `SavedGameSubmission` gets the optional
  `afterRefusedLoad`, and `saveGame` sends it as Choice 1 gives, word for word: "The body of `PUT
  /api/saved-game` holds `version`, `basedOn` and `game` and, on a save marked as the first after a
  refused load, also `afterRefusedLoad` with the value `true`; the server accepts a body of exactly
  those three fields or of those three and `afterRefusedLoad`, whose value must be a boolean,
  refuses any other value of it with 400 `invalid-request`, and reads a missing field as `false`." —
  the client sends the field only where the submission holds it `true`. The cases of
  `tests/account-api.test.mjs`, the failing one written first, hold the body of a marked and of an
  unmarked save, and an answer whose expected key is only inherited taken as no success; the
  `decision:` lines of D-204 there quote the sentences Foundation entries, row 8 writes.
- **Change:** `src/browser/account-api.ts` · `tests/account-api.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` ·
  `guidelines/coding.md` · `guidelines/coding-browser-api-client.md` · `src/browser/AGENTS.md` ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:33-33` To do · Foundation entries, rows 8
  and 12 · `foundations/decisions.md:669-683` D-117 ·
  `foundations/invariants.md:828-847` account-client-requests and account-client-outcomes ·
  `foundations/invariants.md:1038-1047` saved-state-http-exchange ·
  `foundations/part_map.md:3-34` browser-view · `tests/account-api.test.mjs:1-80` the helpers ·
  `tests/account-api.test.mjs:650-830` the saved-game calls
- **Model:** cheaper
- **Risk:** trust boundary — `src/browser/account-api.ts`, which reads the answers of the server and
  sends the marker
- **Checks:** `npm test -- tests/account-api.test.mjs` (the new cases written first);
  `npm test -- tests/invariants/test_cross_part_imports.py`;
  `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 2 · Slice 15

### Slice 17 — the saver carries the mark until a save is stored

- **Goal:** Choice 2 holds, word for word: "The saver of a game built after a refused load — of the
  saved game state the server sent, also after a conflict, or of the unsaved state kept in the
  page's memory — sends `afterRefusedLoad: true` with every save request until one is answered
  `saved`, and with none after it." `src/browser/view/game-saver.ts` gets the option
  `afterRefusedLoad` beside `afterConflict` and puts the field into the submission it hands to
  `saveGame` of the account client, which Slice 16 taught to send it (D-206 as Foundation entries,
  row 7 writes it). The cases of `tests/view/game-saver.test.mjs`, the failing one written first,
  hold the mark on the first save, on its retry after a failure, on a save before a logout while no
  save was stored, and on no save after the first one stored, and no mark without the option.
- **Change:** `src/browser/view/game-saver.ts` · `tests/view/game-saver.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` ·
  `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:29-29` To do · Foundation entries, row 7 ·
  `foundations/decisions.md:4069-4115` D-209 · `tests/view/game-saver.test.mjs:1-266` the helpers
  and the cases of a conflict
- **Model:** cheaper
- **Risk:** trust boundary — the marker
- **Checks:** `npm test -- tests/view/game-saver.test.mjs` (the new cases written first)
- **Depends on:** Slice 16

### Slice 18 — the game view hands the mark to the saver

- **Goal:** (amended by the orchestrator after the review of Slice 17, finding I-1: the saver exposes whether its mark is still pending, and the state store's `keep()` carries that with the kept state, so a game later built from the kept state is marked while the mark is pending.) `createGameView` of `src/browser/view/game-view.ts` and the state store of
  `src/browser/view/state-store.ts` take the option `afterRefusedLoad` and hand it to the saver,
  whose option of that name Slice 17 made, as they hand `afterConflict` today. Choice 12 holds, word
  for word: "The game view and the state store hand the mark on without a test of their own, as they
  hand `afterConflict`; the page's case of Slice 19 holds the whole way from the refused load to the
  body of the save." The option of the saver named `afterRefusedSave`, which `game-view.ts` hands
  elsewhere, is no part of this change.
- **Change:** `src/browser/view/game-view.ts` · `src/browser/view/state-store.ts`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · Foundation entries, row 7
- **Model:** cheaper
- **Risk:** trust boundary — the marker
- **Checks:** `npm test -- tests/view/game-saver.test.mjs`;
  `npm test -- tests/view/account-screen.test.mjs`
- **Depends on:** Slice 17

### Slice 19 — the page marks the save after a refused load

- **Goal:** (amended by the orchestrator after the review of Slice 17, finding I-1: the page also marks a game built from a kept state whose saver's mark is still pending, as the saver exposes it and the state store carries it; a case holds that a first save that finds no session, followed by a sign-in, still carries the mark.) `showGame` of `src/browser/view/app.ts` builds the game with `afterRefusedLoad` true
  wherever the load refused (`start.refused !== null`): a saved game state the server sent, also
  after a conflict, and the unsaved state kept in the page's memory (Choice 2, word for word: "The
  saver of a game built after a refused load — of the saved game state the server sent, also after
  a conflict, or of the unsaved state kept in the page's memory — sends `afterRefusedLoad: true` with
  every save request until one is answered `saved`, and with none after it."). The comment "A
  refused save is replaced at once, so its sentence does not come back (D-96)." says that the
  replaced save goes to the previous save, with D-206 beside it. The new test file
  `tests/view/refused-load-mark.test.mjs` (Choice 6), written first and seen failing, starts the page
  through `startApp` with a client whose calls the case answers, as
  `tests/view/owner-panel.test.mjs` does, and holds the save sent at once after a refused load — of
  another version, of an archetype missing from the data and of a shape the game does not admit,
  also loaded after a conflict, and of the kept state after a 401 — carrying the mark, its retry
  after a failure carrying it too, and the save after a load that succeeded carrying none. The
  player sees nothing new, so no walk is due (WAY-406).
- **Change:** `src/browser/view/app.ts` · `tests/view/refused-load-mark.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` ·
  `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:29-29` To do ·
  `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md:81-81` Context ·
  Foundation entries, row 7 · `tests/view/owner-panel.test.mjs` a page started with a stand-in
  client · `tests/view/page-document.mjs` the page on jsdom
- **Model:** cheaper
- **Risk:** trust boundary — the marker
- **Checks:** `npm test -- tests/view/refused-load-mark.test.mjs` (written first);
  `npm test -- tests/view/account-screen.test.mjs`
- **Depends on:** Slice 18

## Coverage

| What the task requires | Slices or entries |
|---|---|
| Outcome: a saved game state the game does not take is not lost without a copy | Foundation entries, rows 4, 5, 6, 7, 8, 10; Slices 14 to 19 |
| Outcome: the load checks only what the game needs | Foundation entries, rows 1, 2, 9; Slices 5 to 8, 10 to 13 |
| Outcome: one set of checking functions | Foundation entries, row 12; Slices 2, 16 |
| Outcome: lighter tests of the save | Slices 1, 3, 4, 6 to 8 |
| *To do* 1 — the mark, the move in one transaction, after a conflict too, replacing the previous save, no new place in the database | Slices 14, 15, 16, 17, 18, 19 |
| *To do* 2 — the load checks the build and the trust boundary, D-403 kept, nothing trimmed; the saved-game guidelines say the same | Slice 5; Slices 6, 7, 8 for the tests |
| *To do* 3 — the simulation keeps the limits at the move; no negative number, value out of type or exception | Slices 10, 11, 12, 13 |
| *To do* 4 — the test of tolerance | Foundation entries, row 3; Slices 10, 11 |
| *To do* 5 — one set of checking functions, `checkAction` shared, the reader apart, the file in the trust boundary | Slices 2, 16 |
| *To do* 6 — the comments of `saved-game.ts` | Slice 2 |
| *To do* 7 — the current document written out, a small document for each version, the header, the refusals that went removed in every test file of the save | Slices 3, 6, 7, 8; Slice 10 holds the limits the refusals held |
| *To do* 8 — the matrix of bad numbers from a table | Slice 4 |
| *To do* 9 — the table of boundaries as pairs, no test names | Slice 1 |
| *To do* 10 — the decision on refused data and the badly formed against the impossible | Slice 1 |
| Settlements row 1 | Foundation entries, rows 1 and 9; Slice 5 |
| Settlements row 2 | Foundation entries, row 2; Slices 10 to 13 |
| Settlements row 3 | Foundation entries, row 3; Slices 10, 11 |
| Settlements row 4 | Foundation entries, rows 4, 5, 6 and 10; Slices 14, 15 |
| Settlements row 5 | Foundation entries, rows 7 and 10; Slices 16 to 19 |
| Settlements row 6 | Foundation entries, row 12; Slices 2, 16 |
| Settlements row 7 | Foundation entries, row 1; Slice 5 |
| Settlements row 8 | Foundation entries, row 11; Slice 9 |
| Settlements row 9 | Foundation entries, row 1; Slice 5 |
| *Questions carried to cycle* — the form of the mark | Choice 1; Foundation entries, row 8; Slices 15, 16 |

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| 1. The body of `PUT /api/saved-game` holds `version`, `basedOn` and `game` and, on a save marked as the first after a refused load, also `afterRefusedLoad` with the value `true`; the server accepts a body of exactly those three fields or of those three and `afterRefusedLoad`, whose value must be a boolean, refuses any other value of it with 400 `invalid-request`, and reads a missing field as `false`. | The field on every save, `true` or `false` — a tab open across the deployment sends three fields and would get 400 at every save; a route of its own, as the reset — a second request and transaction, and a move with no save written; a header — the body is the save's only input (D-209). | A rename changes the server, the client, D-204 and their tests in one deployment; an old tab only never marks. |
| 2. The saver of a game built after a refused load — of the saved game state the server sent, also after a conflict, or of the unsaved state kept in the page's memory — sends `afterRefusedLoad: true` with every save request until one is answered `saved`, and with none after it. | The mark on the first request alone — a first request that fails is retried unmarked and replaces the refused save with no copy; the kept state left unmarked — its refusal replaces the server's save, which was never refused, with a new game. | A marked retry after a stored save whose answer was lost meets a conflict, as any stale basis does, and moves nothing twice. |
| 3. In the transaction of an accepted save, the stored saved game state moves to the previous save when the save's version is higher than the stored one or the save carries `afterRefusedLoad: true`, once, whatever the stored version; with no stored saved game state nothing moves. | A second write path for the marked save — two places to keep the order of block, version and revision (D-435, D-210, D-209). | One condition of `writeSavedGame` to change. |
| 4. The shared functions stand in the new file `src/browser/sim/document-checks.ts` and return a value or a mark of failure — a type guard or `undefined` — and never throw; each caller keeps its own answer to a failure: `saved-game.ts` refuses through its thin forms `plainObject`, `own`, `fields`, `list` and `tripList` built on them, `previous-programs.ts` skips the item, `account-api.ts` answers `null`; the own keys are read with `Reflect.ownKeys`, so an inherited key never counts and an own `__proto__` does. | Shared functions that throw — the reader and the client would wrap every call in `try`; the file under `src/browser/` — the simulation may not import browser-view (D-351). | The thin forms of `saved-game.ts` change with the shared file. |
| 5. `checkAction` is exported from `programs.ts` with no change of what it checks; `saved-game.ts` reads an action through it as `checkProgram(value, null)` reads one, and `matches` still compares the value with the action built, so a foreign key is refused. | `checkAction` changed to refuse foreign keys itself — a change of the program editor's check beyond the task. | One export to take back. |
| 6. The new test files: `tests/sim/document-checks.test.mjs` (Slice 2), `tests/sim/saved-game-admitted.test.mjs` (Slice 5), `tests/sim/over-limit.test.mjs` (Slices 10, 11, the test of Foundation entries, row 3), `tests/view/over-limit-lines.test.mjs` (Slices 12, 13) and `tests/view/refused-load-mark.test.mjs` (Slice 19). | The cases added to the files of `saved-game.ts`, `trip.ts` or the view lines — those files are read whole by their slices, and `tests/sim/saved-game.test.mjs` alone is 322 000 characters and `tests/view/account-screen.test.mjs` 375 000. | A later move of cases between files. |
| 7. The order: the rule "Trust boundaries" first, since every later slice reads `guidelines/testing.md` and the rule is half of its size; the rewrite of `tests/sim/saved-game.test.mjs` (Slices 3, 4) before the trim, so the trim's test slice reads the file 1 900 lines shorter; the comments of *To do* 6 in Slice 2, which reads `saved-game.ts` anyway. | The order of the orchestrator's guidance: shared functions, trim, tolerance, mark, test rewrite, guidelines, comments. | None in behaviour; only the reading of the slices. |
| 8. The move at a marked save writes no line of a business event, as the move at a save of a higher version writes none. | A business event `saved-game-set-aside` beside `saved-game-reset` — a field of the outcome, a line of the route and an item of the list of `guidelines/coding.md`. | The operator learns of a set-aside save from the database alone; adding the event later is one line of the route and one field of the outcome. |
| 9. The foundation step adds the new sentences beside those that stay true and keeps word for word every sentence a test quotes that stays true — the first sentences of D-206 and D-204 among them; the quotes it breaks are those of D-399 (`tests/account-storage.test.mjs`, `tests/http.test.mjs`, owned by Slices 14 and 15) and the sentence of D-386 on a lowered number of uses (`tests/sim/team.test.mjs`, owned by Slice 7). | Rewriting the quoted sentences — the quotes in `tests/view/previous-save.test.mjs`, `tests/sim/previous-programs.test.mjs` and `tests/view/account-screen.test.mjs` would need slices of their own. | The foundation check fails on a quote no slice owns, and the orchestrator gives it an owner. |
| 10. The matrix of bad numbers is made from a table in `tests/sim/saved-game.test.mjs` alone; the bad numbers of `tests/sim/saved-game-pieces.test.mjs`, `tests/sim/saved-game-spells.test.mjs` and `tests/sim/weapon-wear.test.mjs` stay as written. | All save test files — three more files for small local tables. | A follow-up task for the three files. |
| 11. No slice moves code out ahead of the threshold of size: `src/server/database.ts` stands at 793 lines of code with an estimated addition of 3 to 5, `src/server/account-routes.ts` at 775 with about 5, `src/browser/sim/game.ts` at 787 with about 2, `src/browser/sim/programs.ts` at 780 with an export alone; a slice that would pass 800 stops and reports. | A move slice ahead of each file — no addition reaches the threshold by the estimate. | One move slice inserted before the slice that stopped. |
| 12. The game view and the state store hand the mark on without a test of their own, as they hand `afterConflict`; the page's case of Slice 19 holds the whole way from the refused load to the body of the save. | A case of their own — a second test of a pass-through (`guidelines/testing.md`, "Not tested on purpose"). | A pass-through broken shows only in the page's case. |
| 13. Foundation entries, row 11 is a slice of its own after the trim, which measures and changes nothing where `saved-game.ts` holds 800 lines of code or more. | The measure inside Slice 5 — it would read the test of size and its guideline for a change that very likely does not come (1 639 lines of code at the base). | A slice that only measures. |

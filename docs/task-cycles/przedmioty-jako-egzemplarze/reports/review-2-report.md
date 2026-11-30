FAIL 89770a37a23fb82451703b45b21caacc97f9fe57

# Review of slice 2 — task `przedmioty-jako-egzemplarze`

Range `34472dad..89770a37` (one commit, `89770a37`, "every holder of the game state carries the pieces
of the kinds kept piece by piece, and the saved game is of version 14"). `git rev-parse HEAD` in the
task's worktree is `89770a37a23fb82451703b45b21caacc97f9fe57`, the head given.

Counts: blocking 1 (Important), Minor 4, out of scope 3 (the three lines of Declined to judge).

## Findings

### Important

**I-1. The new test file is missing from the StrykerJS list, so the gate's own test fails.**
`stryker.config.json` (its `tap.testFiles`, around line 63) does not list
`tests/sim/saved-game-pieces.test.mjs`, which this commit adds. The invariant `mutation-test-selection`
(`foundations/invariants.md:618-620`: "The StrykerJS configuration lists every `tests/sim/*.test.mjs`
file except `rules.test.mjs`.") and the rule "Test files in the gate" of `guidelines/testing.md`
(invariant `mutation-test-selection`, D-94) require it. Its test,
`tests/quality/test_mutation_test_selection.py`, fails on the head:
`AssertionError: Items in the second set but not the first: … 'tests/sim/saved-game-pieces.test.mjs'`
(log: `reports/review-2-probe/mutation-selection.log`). The full `npm test` before the request will
therefore be red, and a mutation run of `saved-game.ts` misses the very tests that guard the new load
code. Evidence of that second effect: with the project's configuration, the mutants of the new
`piece`/`pieceList`/`gearPieces` code (`src/browser/sim/saved-game.ts:701`, `:707`, `:718`, `:735`)
survive or have no coverage (7 survived, 3 no coverage of 32); with the file added to a copy of the
configuration, all 33 mutants of `saved-game.ts:682-741` and `run.ts:466` are killed
(`reports/review-2-probe/stryker.log`). The executor's list of checks did not include this test. The
fix is one line in `stryker.config.json`, a file outside the slice's *Change* list, which the
requirement of the invariant brings in.
Contradiction: yes — invariant `mutation-test-selection` (D-94).

### Minor

**M-1. The load does not compare the item a gear slot names with the piece the same slot holds.**
`src/browser/sim/saved-game.ts:726-739` (`gearPieces`) reads each slot's piece against the slot's place
but never against `gear[slot]`. The comment of the type this commit writes,
`src/browser/sim/types.ts:274-279`, says a slot holding a counted item or no item holds no piece; the
load admits the opposite. Probe (`reports/review-2-probe/probe.mjs`, output `probe-output.txt`): a team
character or map-run character whose gear holds `stick` in the main hand with a club piece in the main
hand loads `ok`; so does an empty main hand with a club piece, and a club in the main hand with no piece.
None of these is a state any game function makes. No code reads `gearPieces` yet, so this has no
effect today. That is why it is Minor and not Important. The slice defers only "compare the counts with
the pieces" to slice 8, and a gear slot holds an item, not a count. The orchestrator should make sure
slice 8, or the first slice that reads a gear piece, refuses these pairs. If it does not, a later
strike that reads `gearPieces.mainHand` beside `gear.mainHand === "club"` meets `null` from a crafted
document.

**M-2. A holder built by hand with counts alone throws in combat.** The slice's *Goal* says "a holder
built by hand with counts alone — as tests build them — keeps working for counted kinds".
`src/browser/sim/combat.ts:258-259` reads `character.backpackPieces.map(...)` and
`copyGearPieces(character.gearPieces)` with no fallback. A map-run character without the two new
fields, holding only sticks, makes `resolveCombat` throw
`TypeError: Cannot read properties of undefined (reading 'map')` (probe, last line of
`probe-output.txt`). The executor found the save/load side of this sentence and explained it with the
strict load. The combat side is not reported. No test and no production path builds such a holder
(every run character comes from `newMapRun`, and the balance instrument builds through it too), so
nothing breaks now. The plan sentence is either narrowed to "read as today" or met with a tolerant
copy. Since the type makes both fields required, narrowing the sentence is the cheaper and cleaner way.

**M-3. The trust-boundary row of `guidelines/testing.md` does not name the new refusal cases.**
`guidelines/testing.md:176` lists the cases that check refusal at `src/browser/sim/saved-game.ts`. It
does not name `tests/sim/saved-game-pieces.test.mjs` and its cases ("a document of version 13 is refused
as version…", "a crafted piece, or a holder of pieces with a key missing or one more, is refused whole as
shape", "no value a document can hold, at any place of its pieces, throws out of the load"). It also
does not name "the document of version 13 is refused as version, whatever its game holds" in
`saved-game.test.mjs`. The guideline is outside the slice's *Change*. The executor reported it
(concern 5). It belongs to whichever slice updates the guidelines. The cost is that a later reviewer of
the boundary reads an incomplete list.

**M-4. The current document of `saved-game.test.mjs` does not fill one new optional branch.**
`tests/sim/saved-game.test.mjs` (`LAST_COMBAT_14`, around line 1463) gives the combat result
`gearPieces: NO_GEAR_PIECES`. `guidelines/coding-saved-game.md:104-107` says the current-version
document of that file fills every optional branch, and a piece in the gear of a combat result is one.
`tests/sim/saved-game-pieces.test.mjs:116` fills it, so the load of that branch is tested (the
executor said so, concern 6). Only the rule's letter about this one file is missed.

## Trust boundary — hostile input at `src/browser/sim/saved-game.ts`

Checked by reading `piece`, `pieceList`, `gearPieces` (`saved-game.ts:682-740`), the helpers they use
(`fields`, `list`, `own`, `plainObject`, `integer`, `count`, `uint32`, `oneOf`, `saved-game.ts:135-244`)
and their three call sites (`team` :613, `combatResult` :940-941, `plainMapRun` :1188-1193 and :1263),
by the new tests, and by the probe:

- Missing key, extra key, own `__proto__`, symbol key, accessor in place of a data value, list with an
  extra key or a hole: refused as `shape` (tests and probe).
- Wrong type, negative, fractional, `NaN`, `Infinity`, beyond safe integers, text, `null` for each
  number and for the wear: refused as `shape`. Kind of a counted item, of no item, `toString`,
  `__proto__`: refused as `shape`.
- Wear at or above the piece's blows: refused. Blows from 1 and damage from 0 are what the slice gives
  ("whole numbers in their types' ranges").
- Count beyond a cap: 61 chest pieces, 16 pieces in the backpack of a run or of a combat result are
  refused. 100 000 chest pieces are refused without throwing (the probe; every piece is read before the
  cap is compared, which costs time only).
- `pieceRandom`: text, below 0, fractional and 2^32 are refused, and 0 and 2^32−1 load.
- The old shape: a v13 document is refused as `version`, and the v13 game under v14 as `shape` (both test
  files).
- No hostile value throws: the sweep of `saved-game-pieces.test.mjs:444-485` over every place under the
  six holders and `pieceRandom`, plus the probe's extra forms.
- The load's result shares no piece with the document (`copyPiece` style construction in `piece`;
  tests at `saved-game-pieces.test.mjs:187-199` and `saved-game.test.mjs` around line 1843).
- Admitted and consistent with the existing load: an object with a null prototype as `numbers`
  (`plainObject` admits it everywhere), and a frozen piece.

Gap: the slot/piece pairing of M-1.

## Against the task, the foundation and the guidelines

- *To do* 9 / D-206 / `save-version`: `SAVED_GAME_VERSION` is 14, version 13 is refused as `version`,
  `DOCUMENT_V13` stays in `saved-game.test.mjs` and is refused, and the new `DOCUMENT` is written
  together with the raise (`guidelines/coding-saved-game.md` "Wersja podnoszona razem z kształtem").
- D-469 / D-471: the load accepts only a kind the data mark `piece-by-piece`, with its own damage, blows
  and wear. The wear counts at the piece. The kind-level `wear` record of task 9 stays, which later
  slices change.
- D-22 (changed): `newMapRun` starts `pieceRandom` from `streamState(seed, "piece")`. Restart keeps it
  through the same seed. No draw happens yet, so no other stream moves.
  `tests/invariants/test_map_run_repeatability.py` passes.
- D-213 / D-386: there is no lenient fill of missing keys. Every state the game's functions make loads,
  since no function makes a piece yet and every maker makes empty holders.
- `simulation-inputs`: `newMapRun`, `resolveCombat`, `finishMinute` and `startRun` copy pieces with
  `copyPiece` / `copyGearPieces` and share nothing with their inputs.
- `guidelines/coding.md` "Size of a function and a file": `tests/quality/test_function_and_file_size.py`
  passes.
- No reserved choice is taken.
- No invariant test is changed.
- Code made only to pass a test: none found.
- Changed tests outside *Change* (`flow`, `team`, `death`): each adds the new field to an expectation or
  a hand-built fixture, and none weakens an assertion. The cause is a requirement (new holders carry the
  new fields; the strict load refuses a team without `chestPieces`), as "Changing an existing test"
  requires.
- The removal of `assert.equal(SAVED_GAME_VERSION, DOCUMENT_V12.version + 1)` from the v12 test is
  replaced by the same pairing for v13.
- Executor's own-work check: it named the "hand-built holder" sentence as weakest and checked it only
  with the existing tests. That check could not catch the combat case of M-2, since no test builds such
  a holder for combat.
- Executor's walkthrough: it says nothing a user sees changes, apart from the discard of a v13 save as
  another version. That agrees with the change, since no game function makes a piece yet.

## Declined to judge

- `src/browser/sim/loop.ts:82` and `src/browser/sim/judging.ts:93` call `newMapRun` without the gear's
  pieces, so an earning loop's run and a judging start with no gear piece. This is outside the slice's
  *Change*, and no piece exists in the game yet. It is for the slice that carries pieces through the
  loop and the judging (the executor's concern 1).
- `src/browser/sim/gear.ts` (`teamAtRunEnd`, `teamAtRunStop`) and `trip.ts`/the deposit, and a
  refill or break inside a fight, move counts only. They are outside the slice's *Change* and are later
  slices' work (the executor's concerns 2–4).
- `tests/sim/previous-programs.test.mjs` fails at two cases (":136" "a document of each readable
  version, the current one included…" and ":847" "…version up to 12 with the former „Uderz — patyk”…").
  The slice's *Goal* announces this failure and gives it to slice 3.

## Checks run

All from the worktree root `the task's worktree root`, one at a time.

| Command | Exit |
|---|---|
| `npm test -- tests/sim/saved-game-pieces.test.mjs` | 0 |
| `npm test -- tests/sim/saved-game.test.mjs` | 0 |
| `npm test -- tests/sim/weapon-wear.test.mjs` | 0 |
| `npm test -- tests/sim/loop-record.test.mjs` | 0 |
| `npm test -- tests/invariants/test_map_run_repeatability.py` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npm test -- tests/sim/flow.test.mjs` | 0 |
| `npm test -- tests/sim/team.test.mjs` | 0 |
| `npm test -- tests/sim/death.test.mjs` | 0 |
| `npm test -- tests/sim/previous-programs.test.mjs` | 1 (the two announced cases, see Declined to judge) |
| `npm run typecheck` | 0 |
| `npm test -- tests/quality/test_mutation_test_selection.py` | **1** (I-1) |
| `npm test -- tests/quality/test_node_test_selection.py` | 0 |
| `node .runs/review-2/probe.mjs` (probe of crafted documents and a hand-built holder; input and output kept in `reports/review-2-probe/`) | 0 (results as in M-1, M-2 and the trust-boundary section) |
| `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/saved-game.ts:682-741,src/browser/sim/combat.ts:258-259,src/browser/sim/run.ts:466"` with the project's configuration | 1: the dry run fails on the announced `previous-programs` cases |
| `node node_modules/@stryker-mutator/core/bin/stryker.js run .runs/review-2/stryker.review.json` (the project's configuration less `previous-programs.test.mjs`, the same three ranges) | 0: 22 killed, 7 survived, 3 no coverage, all at the new load code, since the new test file is not in the list (I-1) |
| the same, with `tests/sim/saved-game-pieces.test.mjs` added to the copied list | 0: 33 of 33 killed (32 in `saved-game.ts`, 1 in `run.ts`; `combat.ts:258-259` gives no mutant) |

Not run:
- The full `npm test`: it belongs to the orchestrator.
- `foundation_check.py` and `check_instructions.py`: they run in the full gate.
- "Written first and failing": I did not run the new test on the base. I accept it by reading, since
  the test asserts `SAVED_GAME_VERSION === 14` and fields the base lacks.

## Reach beyond the handoff

- `foundations/decisions.md` D-469–D-476 (13204-13322) whole, to check the projected entries the slice
  leans on.
- `foundations/invariants.md:618-620` `mutation-test-selection`, after the Stryker run showed the new
  file missing from the list.
- `stryker.config.json` and `tests/quality/test_mutation_test_selection.py` (the assertion lines), for
  the same reason.
- `src/browser/sim/pieces.ts` (lines 1-80), `src/browser/sim/data/items.ts` (grep of `keeping`,
  `PieceNumberName`), and `src/browser/sim/character.ts:31-38` (`backpackCap`, `gearSlots`): the types
  and helpers the load reads.
- `src/browser/sim/previous-programs.ts:40-100`, to see how the reader takes version 14.
- `balance/engine.mjs` (grep of hand-built characters) for M-2.
- `task.md:20-25` (Context, beside the *To do*) and a grep of `task.md` for the load.
- `a note in the author's private notes`, the user's rule before writing the probe.

## Working copies

- `.runs/review-2/` held the probe, the test
  logs, a copy of the Stryker configuration and the Stryker log. It is removed. What the report needs is
  kept in `.runs/task-cycles/przedmioty-jako-egzemplarze/reports/review-2-probe/`: `probe.mjs` (it runs
  from `.runs/review-2/`, as its relative imports `../../dist/…` and `../../tests/sim/…` give),
  `probe-output.txt`, `mutation-selection.log`, `stryker.review.json` and `stryker.log`.
- StrykerJS's sandbox `.stryker-tmp/sandbox-xQ6Jf4`,
  left by the run that failed its dry run, is removed. The empty `.stryker-tmp/` (ignored) stays.
- The `npm test` runs rebuilt `dist/` (ignored), as the product's own tool does.
- No tracked file changed: `git status --short` is empty, and HEAD is still `89770a37`.

## Unread material

- `tests/sim/saved-game.test.mjs` is read in the parts the diff touches and the ranges near them. Of
  the *Read* ranges (1206-1530, 1978-2000, 4154-4290, 4675-4730), only what the diff shows of
  1206-1530 and 1978-2000 is read. 4154-4290 and 4675-4730 are not read.
- `foundations/decisions.md` D-22 is read whole (5664-5726).
- The plan's Foundation entries „Which items are single pieces with numbers of their own?”, row 2 and the
  change of D-22 are read as the entries that hold them (D-469, D-471, D-22), not in the plan.

## Searches not found or unclear

- The handoff's range for D-451 (`12996-13010` in the table, `12947-12961` in the slice's *Read*)
  differs; the entry stands at 12996-13010, and I read it there.
- Likewise D-22 (`5664-5726` against `5664-5715`): the entry runs to 5726.
- Unclear: whether "the load does not yet compare the counts with the pieces: slice 8 adds that" covers
  the pairing of a gear slot's item with its piece (M-1). I did not read the plan.

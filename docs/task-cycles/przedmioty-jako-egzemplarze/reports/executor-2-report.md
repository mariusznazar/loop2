done with concerns

# Executor of slice 2 — report

**Status:** done with concerns (the concerns are the three test files outside the slice's *Change* that I adapted, and the places outside *Change* that do not carry pieces yet; see "Plan against code" and "Concerns").

## Commits

- `89770a37` feat: :sparkles: every holder of the game state carries the pieces of the kinds kept piece by piece, and the saved game is of version 14 (D-469, D-471, D-22, D-206)

Range: `34472dad..89770a37`.

## Files changed (added / removed lines)

| File | + | − |
|---|---|---|
| `src/browser/sim/types.ts` | 33 | 3 |
| `src/browser/sim/saved-game.ts` | 103 | 7 |
| `src/browser/sim/run.ts` | 21 | 3 |
| `src/browser/sim/game.ts` | 13 | 6 |
| `src/browser/sim/character.ts` | 30 | 1 |
| `src/browser/sim/combat.ts` | 5 | 1 |
| `tests/sim/saved-game-pieces.test.mjs` (new) | 590 | 0 |
| `tests/sim/saved-game.test.mjs` | ~180 | ~41 |
| `tests/sim/weapon-wear.test.mjs` | 2 | 0 |
| `tests/sim/team.test.mjs` (outside *Change*) | 3 | 0 |
| `tests/sim/flow.test.mjs` (outside *Change*) | 1 | 0 |
| `tests/sim/death.test.mjs` (outside *Change*) | 1 | 0 |

(Total from `git diff --stat 34472dad..89770a37`: 12 files, 972 insertions, 72 deletions.)

## Names chosen where the slice left the choice to me

- `Team.chestPieces: Piece[]` — the chest's pieces stand **beside** `chest` on the team, not inside `Chest`. Reason: `gear.ts`, `trip.ts`, `loop.ts` and `game.ts` build the chest as `chest: { pieces }`; a required key inside `Chest` would break their typecheck and drop the pieces, and those files are not in this slice's *Change*. Beside, the `{ ...team, chest: { pieces } }` writes keep the list. Rejected: `Chest.kept` — cost if wrong: a later slice moves the field, a rename and a version bump inside the task, before any save of v14 exists.
- `Character.gearPieces: GearPieces`, `RunCharacter.gearPieces: GearPieces`, `RunCharacter.backpackPieces: Piece[]`, `CombatResult.backpackPieces: Piece[]`, `CombatResult.gearPieces: GearPieces`.
- `GearPieces = Record<GearSlot, Piece | null>` (types.ts): every slot of the data present, `null` where the slot holds no piece. Rejected: `Partial<Record<GearSlot, Piece>>`, which has two forms for "no piece" and a looser load.
- `MapRun.pieceRandom: number`, started `streamState(seed, "piece")` in `newMapRun`; key `pieceRandom` in `MAP_RUN_KEYS`, after `gatherRandom`.
- `type Piece` is re-exported from `types.ts` (from slice 1's `pieces.ts`, which matches the handoff: `{ kind; numbers: { damage, blows }; wear }`).
- `character.ts`: `newGearPieces()`, `copyPiece(piece)`, `copyGearPieces(pieces)`.
- `newMapRun(map, seed, program, ids, traits?, skills?, backpack?, gear?, wear?, backpackPieces = [], gearPieces = newGearPieces())`: two optional trailing positional parameters, so every caller outside *Change* (`loop.ts`, `judging.ts`, `balance/engine.mjs`, tests) keeps working. `startRun` (game.ts) passes `[]` and `listed.gearPieces`. A character built by hand without `gearPieces` hits the default.
- `saved-game.ts`: `piece`, `pieceList(value, capacity)`, `gearPieces(value)`, and the table `PIECE_NUMBER_LEAST: Record<PieceNumberName, number> = { damage: 0, blows: 1 }`. The `Record` type makes a new number name in the data a compile error here. The load reads:
  - each piece: exactly `kind`, `numbers`, `wear`; the kind in `ITEMS` and `keptPieceByPiece`; `numbers` exactly `damage` and `blows`, each a safe integer from its least value; `wear` a count below `numbers.blows`;
  - each gear's pieces: exactly the slots of the data; `null` or a piece that `fitsSlot`;
  - each list: no hole, and no longer than its capacity (60 for the chest from `BALANCE.chestCapacity`, the carrying capacity for the backpack of a map run and of a combat's result);
  - `pieceRandom`: `uint32`.
  
  The length bound is my choice ("each piece counts as one", D-50/D-64). It compares no count with a piece; that comparison is slice 8's.
- `SAVED_GAME_VERSION = 14`, with the doc comment naming what version 14 holds.

## Checks (command → exit code)

The test written first, `npm test -- tests/sim/saved-game-pieces.test.mjs`, failed three times:

1. **Before any code → 1.** The first, second, fifth and sixth cases stopped on `TypeError` (a missing `gearPieces` in the document builder), so they had not failed yet. The other five failed on assertions: `actual: 13, expected: 14`, and `actual: undefined` for the makers and the combat result.
2. **After the types and makers, with a temporary stub in the load (reverted before the commit) → 1.** Five failed on assertions (`{ ok: false, reason: 'shape' }` against `ok: true`, `actual: 13`, `actual: false`); four passed.
3. **After the load → 0** (9 of 9).

Output of the runs: `.runs/executor-2/first-run.txt`, `second-run.txt` and `third-run.txt`, removed with the directory (see "Working copies").

The slice's *Checks*, each as written, after `git add`:

- `npm test -- tests/sim/saved-game-pieces.test.mjs` → 0
- `npm test -- tests/sim/saved-game.test.mjs` → 0
- `npm test -- tests/sim/weapon-wear.test.mjs` → 0
- `npm test -- tests/sim/loop-record.test.mjs` → 0
- `npm test -- tests/invariants/test_map_run_repeatability.py` → 0
- `npm test -- tests/quality/test_function_and_file_size.py` → 0
- `npm run typecheck` → 0

Other focused checks:

- `npm test -- tests/sim/flow.test.mjs` → 0, `npm test -- tests/sim/team.test.mjs` → 0, `npm test -- tests/sim/death.test.mjs` → 0. All three failed after the code and before I adapted them (see below).
- `npm test -- tests/sim/previous-programs.test.mjs` → 1. The failing cases are at :136 ("a document of each readable version, the current one included…") and :847 ("…version up to 12 with the former „Uderz — patyk”…"). This is the failure the slice's *Goal* announces, with slice 3 as the one that repairs it; I did not measure it on the base.
- `npm test -- tests/invariants/test_simulation_inputs.py` → 0, `test_simulation_randomness.py` → 0, `test_character_team.py` → 0, `test_program_closed_lists.py` → 0, `test_copy_save.py` → 0, `test_restart_seed.py` → 0, `tests/quality/test_quality_invariants.py` → 0.
- `python -B .the-way/elements/common/foundation_check.py` → 0 ("0 errors"). It checks the `decision:` quotes of D-469, D-471, D-22, D-206 and D-213 in the new test.
- `npx prettier --check` on the changed files → 1 for the new test only. I ran `--write` on it, and it then passed through `test_quality_invariants.py`.
- `npx eslint` on the changed files → 0.
- Diagnostic sweep, not the gate: `npm run build` then `node --test tests/sim/*.test.mjs`. Before the test adaptations it gave 43 failures: `saved-game.test.mjs` (then not yet rewritten), `previous-programs.test.mjs` (announced), `flow`, `team` and `death`. `node --test tests/view/*.test.mjs tests/balance/*.test.mjs tests/*.test.mjs` → 0 (2438 of 2438).

Not run: `npm test` with no file, which belongs to the orchestrator. The plan's *Checks* do not name it.

## Plan against code: small mismatch, adapted

The plan's *Change* does not name `tests/sim/flow.test.mjs`, `tests/sim/team.test.mjs` and `tests/sim/death.test.mjs`. They passed on the base and failed after the change:

- `flow.test.mjs:48` and `team.test.mjs:78` compare a whole new team and whole new characters, so they now need `chestPieces: []` and `gearPieces` (all null). The cause is in the requirement: new holders carry the new fields.
- `death.test.mjs` (:246, :389) builds a whole team by hand, with no `chestPieces`, and saves it. The strict load refuses that document as `shape`, which `guidelines/coding-saved-game.md` requires ("Brakujących kluczy nie uzupełniaj"). I made the fixture spread `...state.team`.

I added the field to the expectations and fixtures and weakened no assertion.

The *Goal*'s sentence "a holder built by hand with counts alone … keeps working for counted kinds" holds for every reading of counts: all other sim, view and balance tests pass with hand-built holders. It does not hold for a hand-built team **saved and loaded**. I did not make `savedGame` fill missing keys, because that would hide a missing field and goes against the strict reading.

## Own-work check

- **Requirement most likely unmet:** "a holder built by hand with counts alone — as tests build them — keeps working for counted kinds".
  - **Check:** every Node test under `tests/sim`, `tests/view`, `tests/balance` and `tests/*.test.mjs` on the build of this change (above).
  - **Result:** only whole-state equalities (flow, team) and the save of a hand-built team (death) broke, besides the announced `previous-programs`. Adapted as above.
- **Mutations in my head** (`simulation` has StrykerJS, which the reviewer runs, WAY-253; these are the ones I checked by hand):

| Mutation | Caught by |
|---|---|
| Mark check dropped | "a piece of the stick/bandage" at every place |
| `>=` turned into `>` in the wear check | "a wear at the piece's blows" |
| Damage least value set to 1 | the "no damage" edge |
| Fit check dropped | the "club's piece in a pocket / second hand" cases |
| Capacity bound off by one | the 60 edge loads and 61 is refused |
| `pieceRandom` from another stream | "a state of its own" and the `streamState(seed, "piece")` equality |
| The combat result dropping pieces | the combat case |

  Equivalent mutation: a blows least value of 0, since a wear from 0 below the blows already forces blows ≥ 1.

## Concerns for later slices (observed, not changed: outside this slice's *Change*)

1. `src/browser/sim/loop.ts` and `src/browser/sim/judging.ts` call `newMapRun` without `gearPieces`. The run of an earning loop and of a judging therefore starts with no gear pieces even when the character holds one. `send`/`restart` pass them.
2. `src/browser/sim/gear.ts` (`teamAtRunEnd`, `teamAtRunStop`) gives the run's gear back to the character without its `gearPieces`. After a run the character keeps its old gear pieces.
3. `src/browser/sim/trip.ts` (`takeTrip`, `tripLoot`) and `game.ts`'s deposit move counts only; the backpack and chest pieces stay as they were.
4. Within a fight, a refill or a break moves the count of the club but not its piece; the result carries the pieces as they stood.

None of these shows now, since no function of the game makes a piece yet.

5. `guidelines/testing.md`, the "Trust boundaries" row of `src/browser/sim/saved-game.ts`, does not yet name the cases of `tests/sim/saved-game-pieces.test.mjs` nor "the document of version 13 is refused as version, whatever its game holds". Guidelines are outside this slice's *Change*.
6. In `saved-game.test.mjs`, `DOCUMENT` and `HEADQUARTERS` fill pieces in the chest, the backpack of a map run, the backpack of the combat's result, the gear of a map run and the gear of a team character. They hold no piece in **the gear of the combat's result**, whose turns left a stick in the hand. `saved-game-pieces.test.mjs` fills that branch. `HEADQUARTERS` was rewritten in place with the version raise, as before; the old `DOCUMENT` stays as `DOCUMENT_V13`.

## Walkthrough

The change alters no behaviour a user sees in the running product. No function of the game makes a piece yet, and every new field is empty or read only by the save and the load. A saved game of version 13 is discarded and a new game started, which is the D-206 behaviour the version raise always has.

## Reach beyond the handoff

- `tests/quality/eslint-size-rules.mjs`: read to see the thresholds and the exception of `saved-game.ts` (rule of size).
- `scripts/build.mjs` and `scripts/test-node-file.mjs` (parts): to know whether a build emits despite type errors, and how a single file runs.
- `src/browser/sim/wear.ts`, `src/browser/sim/random.ts`, the `ITEMS` marks in `src/browser/sim/data/items.ts` (grep), `foundations/decisions.md` D-469 and D-470 whole: to use `keptPieceByPiece`, `PieceNumberName` and the stream of pieces.
- `tests/sim/loop-record.test.mjs` (lines 1–120 and 290–370), `tests/sim/combat.test.mjs`, `tests/sim/rule-signs.test.mjs`, `tests/sim/flow.test.mjs`, `tests/sim/team.test.mjs` and `tests/sim/death.test.mjs` (parts): to see how tests build holders.
- Greps over `src`, `tests` and `balance` for constructors of holders and for users of `SAVED_GAME_VERSION`.

## Working copies

- `.runs/executor-2/` held a copy of the base `saved-game.ts` (used to revert the temporary stub), the outputs of the test runs and the commit message file. Removed before returning.

## Unread material

- `guidelines/testing.md` was read whole, lines 1–510.
- `tests/sim/saved-game.test.mjs` was read whole (1–5439).

none

## Searches not found or unclear

- The handoff's ranges for D-22 (`5664-5726` in the table, `5664-5715` in the plan's *Read*) differ; the entry runs to 5726, and I read it whole. none other.

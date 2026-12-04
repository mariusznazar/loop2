# Executor report, second turn — slice 8, gathering sticks with the toporek

**Status:** done

No code of the product changed in this turn; the work was reading, one test file and one list.

## Commits this turn

- `ad48f5e4` — `tests/sim/hatchet-gathering.test.mjs` (+152 / −1) and `stryker.config.json` (+1).

Commits of the first turn, still on the branch: `d45b9573` (the slice), `b16fb710` (the stryker line for my file).

## 1. Unread material, read now, and what each showed

Each item was read at the range the handoff gave; the code and the tests were checked against it.

- **D-66** (missed gathering leaves stock and backpack as they were): consistent. A miss changes no stock and no backpack; the wear on a miss is the separate rule of D-145, which the code applies.
- **D-145** (wear rules; quoted in full at 7240–7303): consistent with `finishGathering`. Each finished gathering with a toporek takes one use, hit or miss; a piece whose uses reach its limit leaves its pocket. Its verification's "a hatchet of 30 uses breaking as its thirtieth gathering ends" matches `wornOnce` (wear 29 holds, 30 breaks). No code change.
- **D-193** (practice in the minute of an effect; a gathering that misses adds none): consistent with the practice change of the first turn, which counts a moved piece (backpack reference change), so a worn toporek on a miss grants no practice.
- **D-197** (Obchód): not affected; the patrol takes no tool (verb `patrol` does not match `gather`).
- **D-471** (numbers and wear of a piece count at the piece): consistent. The uses are in `piece.numbers.uses` and the wear in `piece.wear`; no count for the kind.
- **D-474** (order of pieces in chest and backpack): not affected by the slice; the toporek's pick follows D-23 (first pocket), which narrows D-474 as the handoff said.
- **D-183** (gear stays with the character at the ends of a map run): consistent; the new cross-run cases below hold it for a toporek.
- **D-22** (generators per kind of draw; a piece's numbers have their own generator): consistent. The tool path draws nothing; `finishGathering` draws only through the existing gathering generator, as before.
- **D-293** (time the program editor shows): not the slice's (Slice 9). The two view callers still pass no gear; named as the gap, unchanged.
- **D-460** (merge of an earning loop's gear slot by slot): consistent; a slot the player did not change takes what the map run left, so a worn or broken toporek comes back worn or gone. Covered by the new loop cases.
- **`action-in-progress`, `map-run-repeatability`, `simulation-randomness`, `simulation-inputs`, `function-and-file-size`**: the code adds no draw, no clock, no mutation of inputs (`finishGathering`, `gatherPieces`, `toolPocket`, `toolShortening`, `actionMinutes` return new values), and no action in progress changes; `function-and-file-size` passes (see checks).
- **`guidelines/coding-simulation-module.md`** (whole): the file's rules (no clock, no argument mutation) hold for `tools.ts` and `gathering.ts`; the table has the `copy` row for `tools.ts`.
- **`guidelines/testing.md` lines 179–267**: trust-boundary rows and the AI-in-tests rule. The simulation's trust boundary is `saved-game.ts` and `previous-programs.ts`, which this slice does not touch; no change needed.
- **`guidelines/testing.md` lines 372–510** (unit-test rules, integration, smoke, excluded categories): the new file is a unit test under `tests/sim/`; its cases build their own data, use literal expectations, and wait on no clock. The wear-across-runs cases are unit-level over the game's functions with no process or file, which the unit-test level allows.

## 2. Wear across map runs (test added)

Test file `tests/sim/hatchet-gathering.test.mjs`, the section after the first gathering tests. It uses the game's own functions only: `send`, `advanceMinutes`, `end`, `restart`, `createCharacter`, `setProgram`, `startLoop`, `advanceLoopRun`, `endLoopRun`.

- Manual map run: a toporek worn 3 uses is carried from the team into the run, a gathering in the run wears it to 4; after the completion, after „Zakończ”, after „Restart” and in the next map run it stands at 4 (`toporek worn by a gathering of a manual map run stands worn in the gear…`).
- Manual map run, break: a toporek at 29 uses breaks at the gathering's end; the gear slot is empty after the completion, after „Zakończ” and in the next map run (`…broke in a gathering of a manual map run is gone…`).
- Earning loop: the same two cases through `startLoop`, `advanceLoopRun` and `endLoopRun`; the merge takes what the map run left (`…map run of an earning loop stands worn in the gear after the loop's merge`, and its break counterpart).

All four cases passed on their first run, without a prior failing run. The break and the wear are the behaviour already in the code; this is recorded as a passing hold, not as a test seen failing. A mutation probe of the gear write-back was not run in this turn.

## 3. Failing test with no owner (mutation selection)

`stryker.config.json` `testFiles` now lists `tests/sim/hatchet-gathering.test.mjs` (commit `b16fb710`, first turn) and `tests/sim/hatchet.test.mjs` (commit `ad48f5e4`, this turn), each at its place in the order of the list (after `gear-wear`, before `held-items`, and `hatchet.test.mjs` after `hatchet-gathering`). `npm test -- tests/quality/test_mutation_test_selection.py` now exits 0.

## Checks (each run alone; exit codes)

- `npm test -- tests/sim/hatchet-gathering.test.mjs`: exit 0, `ℹ pass 13`, `ℹ fail 0`.
- `npm test -- tests/quality/test_mutation_test_selection.py`: exit 0, OK.
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0, OK.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, `0 errors`. The first run of this turn reported three quotation errors in my test file (two quotes not beginning a sentence of D-145, one with an ellipsis in a D-460 quote); they were corrected by quoting the full sentences as they stand, and the check passed on rerun.
- Not run this turn: the other checks of the slice (`skills`, `gather`, `eating-time`, `first-map-balance`, invariant tests, `typecheck`). This turn changed no product code and no file they read; they passed in the first turn at `d45b9573`.
- Not run: the whole suite (the handoff forbids it).

## Walk

Not made in this turn, as the handoff says; slice 10 takes it over.

## Other places that state what changed

- `stryker.config.json`: the list now names the two simulation test files of the toporek. Changed, as the handoff's *Change* now includes it.
- Searches: none beyond the first turn's; no product text changed in this turn.

## Defects left uncorrected

- none

## Unread material

- none of the items the handoff named remains unread. Not read in full, by design: `guidelines/testing.md` is read as the two ranges named plus the rules it links; the rest is the first turn's reading.

## Searches not found or unclear

- none

## Working copies

- `.runs/executor-8/` (run outputs of this turn) removed by its full path: `.runs/executor-8`. Nothing kept beyond this report and the first turn's `executor-8-first-run.txt` and `executor-8-mutation-probe.txt`.

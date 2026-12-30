PASS e689b4e8fcf3557e2c381ae635243302e222339b

# Review of the whole change — b86c3c01c..e689b4e8f

No blocking finding. The four commits meet every item of *To do*, the acceptance criterion, the settlement rows, the projected entries and the choice added after the plan (the turned lattice).

## Critical

none

## Important

none

## Minor

All five lie within the task.

1. **`tests/sim/journey-size.test.mjs:15` — the six straight directions are not the longest coordinates (slice 2, c94aa46cb).** The comment says "a walk that never turns back meets the longest coordinates" of the six axes. A walk that steps in turn by -q and -r gets a minus sign and three digits in both numbers of nearly every tile (`-270,-270`), which is longer than `-540,540`. Same pace, same three seeds: exploring 11 643 bytes against the test's 10 893, gathering 10 246 against 9 779. The limit of 16 384 still holds with a wide margin, so no requirement is broken, but the test and the sizes meant for the request understate the worst case by about 7 %. Way: add such a walk to the directions, correct the comment and quote the new numbers. Evidence: `review-whole-probe.mjs`.
2. **`tests/sim/journey-tiles.test.mjs`, "the shape of the patches and the side of the other lands depend on the seed" — passes with no irregular border at all (slice 1, e689b4e8f).** Since the lattice is turned, the turn alone makes more than 30 shapes. With `patchStray: 0` in the built data all 11 tests of the file pass, so the "lekko nieregularny" of To do 5 has no test. The code does stray the borders. Way: an assertion that only the stray can meet.
3. **`tests/sim/journey-paths.test.mjs` — two gaps in the way (slice 2, c94aa46cb).** (a) With `wayToResource` changed so that any goal earlier by row and column wins, a farther one included (`journey-paths.ts:54`), all 7 tests pass: no case has a farther revealed goal with a smaller row met after the nearer one. (b) The steps `1,-1`, `-1,1` and `0,1` of `BESIDE` (lines 14, 17, 18) can be broken unseen: no case needs one of them as the first step. The code is right in both: 3 994 random ways agree with an independent search. Evidence: StrykerJS survivors, the hand-made break of (a), `review-whole-fuzz.mjs`.
4. **`tests/sim/journey-world.test.mjs` — two gaps in taking pieces (slice 2, c94aa46cb).** (a) `id === resource` changed to `true` in `takeJourneyPieces` (`journey-world.ts:75`) survives: no case takes more of a resource than its own stock where another resource stands first on the tile. (b) The early return at `taken <= 0` (line 78) can go unseen: no case checks that taking nothing leaves the saved form without a state for that tile, which D-1168 asks. The code is right in both, by the same random run. Evidence: StrykerJS survivors, `review-whole-fuzz.mjs`.
5. **`src/browser/sim/journey-tiles.ts:40`, `journey-world.ts:28`, `journey-paths.ts:9` — the camp's place is written three times (spans slices 1 and 2).** The same private constant `CAMP` stands in three modules that import one another. One exported from `journey-tiles.ts` would do (WAY-420).

## Notes for the return step (no findings)

- The *Verification* of D-1160 to D-1168 still says that no test checks the entry. Tests now cite each of the nine by a line `decision:`. This is the return step's planned work, as the foundation report says.
- No entry says that the lattice of the patches is turned by an angle of the seed. It is a choice that came after the plan; the return step decides whether it binds after the merge.
- D-1163's rationale gives about 85 % from the one-off model. The code gives 82.1 % at the 26th tile (my run: 20 000 random seeds and directions; the executor's: 82.3 %). The request should quote the measured number.

## Slices without a review of their own

- **Foundation entries (565999711):** each settlement row and projected entry stands with the task's meaning; the left-out parts (a new world at every start, the attacks of creatures) are the ones the task leaves out. The code does what each entry says.
- **Slice 1 (cc33c26f7, e689b4e8f):** the bounds equal the table of To do 2; the argument for touching patches (looked up at most 4.2 apart, patches of one land 4.6) is right and holds on my 300 random seeds. The own-work check names the weakest requirement and would catch it.
- **Slice 2 (c94aa46cb):** the own-work check names the size and reckons a bound; its "longest coordinates met" is the error of finding 1, its conclusion stands.
- "No walk" is right for all: nothing of the game imports the new modules.
- Changed invariant test: `tests/sim/simulation-randomness.test.mjs` — the sentence takes in the seed of a journey's world, one case is added, none is weakened.

## Declined to judge

- `readJourneyWorld` checks nothing of the document it reads: nothing loads it from outside yet, and the task leaves the saved game state untouched. Project 7 has to check it when it puts it into the save.
- `turnOf` is computed again at each tile: no user of the code yet, and no speed is asked.

## Parts neither checked nor named

none

## Checks the product gives this review

- Mutation testing (`guidelines/testing.md`, D-94): run once, on the three new modules whole with their three test files, 329 mutants in 8 min 21 s. Killed 263, timeout 9, survived 57. Real gaps: findings 2, 3 and 4. The rest are equivalent (`+ 0` to `- 0`, `<` to `<=`, a copy in place of the same world) or not worth pinning (the exact form of the stray, the evenness of the angle, the rounding at the corners of a patch). `data/lands.ts` was left out: data, and `landOfMap` has its own test.
- Where each expected value comes from: checked; the tables of bounds are written by hand, from the task.
- Trust boundaries, workflow files, container files: not touched.

## Checks run

| Check | Result |
|---|---|
| `npm test --` `land-bounds`, `journey-tiles`, `journey-world`, `journey-paths`, `journey-size`, `simulation-randomness`, `content-identifiers`, `import-cycles`, `simulation-inputs`, `rules` (each `tests/sim/<name>.test.mjs`) | exit 0 each |
| `npm test -- tests/invariants/test_simulation_isolation.py` | exit 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | OK, 2 tests; `node tests/quality/eslint-size-rules.mjs`: 0 over a threshold, so no run on the base |
| `npm run typecheck`; `npx eslint` and `npx prettier --check` on the changed code files | exit 0 |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 errors, 0 warnings |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `change_file_sizes.py` on the range | the largest new source file has 192 lines, the largest test 353 |
| `git diff --stat` of `src`, `package.json`, `scripts`, `balance` | four new files alone; no file a map run loads changed |
| `review-whole-probe.mjs` | 572 038 borders on 300 random seeds, 0 with one land on both sides; 0 tiles within 3 steps outside Las; each resource lies as often as its chance; the sizes of finding 1 |
| `review-whole-fuzz.mjs` | 400 random worlds of 200 minutes against an independent model: taking, renewal, save and read back, number of saved states, 3 994 ways with ties and first steps — all agree |
| `review-whole-threeLands.mjs` | all three lands seen by 67.5 % / 82.1 % / 92.5 % at 24 / 26 / 40 tiles |

The three scripts lie beside this report. They import `../../dist/...`, so they run from a directory directly under `.runs/`, after a build.

Not run: the whole `tests/sim`, `tests/view`, `tests/quality` and the full gate (forbidden here; they run on GitHub). No check ran over 15 minutes.

## Reaches beyond the dispatch

- `task-cycle/skill/return_step.md` of the-way: whose work the stale *Verification* is.
- The head of `tests/sim/simulation-inputs.test.mjs`: it calls every exported function of the simulation, and no executor had run it. It passes.

## Working copies

`.runs/review-whole/` (logs, scripts, a copy of `dist/browser/sim` and `tests/sim` for the two hand-made breaks) and the tool's output `.runs/stryker/`: removed. StrykerJS removed its own `.stryker-tmp/`. The reviewed worktree has no change git sees.

## Unread material

- Decisions read whole: 23 of the 52 the index lists in full (D-1160 to D-1168 and D-18, D-22, D-24, D-25, D-26, D-58, D-67, D-94, D-104, D-120, D-206, D-325, D-464, D-1029). The binding sentences of the others were read in the index.
- Invariants of the part: their sentences read, not their fields.
- Not read: the glossary whole (only the entries of the terms used), the-way's own glossary, `guidelines/coding-saved-game.md` (its condition does not match).

## Searches not found or unclear

none

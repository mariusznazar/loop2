# Report — fix of the review's findings

**Status:** done

Commit: `5a16299ec` (from e689b4e8f) — `test: :white_check_mark: close the gaps of the journey world's tests and keep one camp place`

| File | + / - |
|---|---|
| `src/browser/sim/journey-paths.ts` | 1 / 2 |
| `src/browser/sim/journey-tiles.ts` | 3 / 1 |
| `src/browser/sim/journey-world.ts` | 1 / 3 |
| `tests/sim/journey-paths.test.mjs` | 20 / 0 |
| `tests/sim/journey-size.test.mjs` | 16 / 4 |
| `tests/sim/journey-tiles.test.mjs` | 26 / 0 |
| `tests/sim/journey-world.test.mjs` | 20 / 0 |

## Findings

1. **Fixed.** `journey-size.test.mjs` walks a list of walks: the six straight directions and one that steps in turn by -q and -r; the comment is corrected. New sizes of the saved form, the largest after any stop (limit 16 384 bytes): **exploring 11 643, gathering 10 244, typical 495**. Gathering is 2 bytes under the reviewer's 10 246; the reviewer's probe is a separate script, and I did not look into the difference. These are the numbers for the request's description.
2. **Fixed.** New test "the borders of the patches are irregular": some line of tiles along one of the three axes leaves a patch and comes back to it, which a regular hexagon cannot give. Measured over the 40 seeds within 16 steps: 13 worlds with the stray, 0 without it (also 0 within 24 steps, 20 with the stray). The test asks for more than 5.
3. **Fixed.** (a) The test of the nearest revealed tile also reveals the nearer goal first, with the precondition that the farther one has the smaller row. (b) New test: on a straight line to the camp the first step is the one nearer neighbour, on each of six sides.
4. **Fixed.** (a) New test: taking moss, listed after sticks on the tile, takes moss's 6 and leaves the sticks. (b) The saved-form test checks that taking 0 pieces, and taking from the camp, where nothing lies, leave `missing` empty.
5. **Fixed.** `CAMP` is exported from `journey-tiles.ts`; `journey-world.ts` and `journey-paths.ts` import it.

## Each new assertion seen failing

The code was broken on purpose, one break at a time, and only the named test file was run (`npm test -- tests/sim/journey-<name>.test.mjs`); each run exited 1 and the source was restored after it.

| Break | File run | Failing test |
|---|---|---|
| `patchStray: 0` | tiles | the borders of the patches are irregular |
| a farther goal with a smaller row wins | paths | the way leads to the nearest revealed tile ... |
| step `1,-1` changed | paths | along a straight line ...; the first step to a resource ... |
| step `-1,1` changed | paths | along a straight line ... |
| step `0,1` changed | paths | along a straight line ... |
| `id === resource` to `true` | world | taking a resource counts its own stock ... |
| early return at `taken <= 0` removed | world | the saved form holds the seed ... |

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/sim/journey-size.test.mjs` | 0 |
| `npm test -- tests/sim/journey-tiles.test.mjs` | 1 first (my first threshold, more than half of the worlds, was a guess; 13 of 40), then 0 with "more than 5" |
| `npm test -- tests/sim/journey-paths.test.mjs` | 0 |
| `npm test -- tests/sim/journey-world.test.mjs` | 0 (again after the breaks, on rebuilt source) |
| `npm test -- tests/sim/import-cycles.test.mjs`, `content-identifiers`, `simulation-randomness` | 0 |
| `npm test -- tests/invariants/test_simulation_isolation.py` | 0 |
| `npm run typecheck` | 0 |
| `npx eslint`, `npx prettier --check` on the changed files | 0 |
| `node tests/quality/eslint-size-rules.mjs` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 |

Not run: the full gate and the whole `tests/sim` and `tests/view` directories (handoff).

**Own-work check:** the requirement most at risk was finding 2, an assertion that only the stray can meet. Checked by the count with and without the stray (13 and 0) and by the break above.

**Working copies:** `.runs/fix/` under the task's worktree (edit, count and break scripts, logs); removed.

**Other places that state what changed:** searched the tracked files for `straight directions`, `never turns back`, `const CAMP`, `10 893`, `10893`, `9 779`, `9779` and `q: 0, r: 0` in `src/browser/sim`. No other place states the old comment or sizes. `const CAMP` also stands in the journey tests as literals written out on purpose, and `HERE` in `src/browser/sim/camp-pick.ts` and the `CAMP` of `data/camp.ts` and `data/scene.ts` are other things; none changed.

**Defects left uncorrected:** none

**Unread material:** the foundation entries D-1165, D-1166, D-1168 and `journey-tiles` were not opened in the foundation files; I read the sentences of D-1165, D-1166 and D-1168 as the tests quote them. None of the fixes changes what they state.

**Searches not found or unclear:** none

**Choices:**
- The irregularity is tested as "a line leaves a patch and comes back". Rejected: comparing with fixed patch names, which would pin today's output. Cost if wrong: a later, gentler stray that dents fewer than 6 of the 40 worlds fails the test though the borders are still irregular.
- The sixth-plus-one walk is a repeating list of steps. Rejected: a fractional direction vector. No cost beyond a few lines in the test.

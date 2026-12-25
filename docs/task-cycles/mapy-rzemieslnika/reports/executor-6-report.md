# Slice 6 — The mode `progression` measures each map with the characters it needs

**Status:** done. The code, its test and the comparison with the base are complete; three points under *Adaptations* and *Other places* need the reader's eye.

## Files and commits

Commit `0212ecef` (added / removed lines):

| File | + | - |
| --- | --- | --- |
| `balance/cli.mjs` | 18 | 10 |
| `balance/counted-programs.mjs` | 116 | 15 |
| `balance/engine.mjs` (outside *Change*) | 5 | 4 |
| `balance/fingerprint.mjs` | 2 | 0 |
| `balance/progression-refusals.mjs` | 37 | 13 |
| `balance/progression-text.mjs` | 21 | 0 |
| `balance/progression.mjs` | 352 | 245 |
| `balance/stock.mjs` | 151 | 86 |
| `balance/threads.mjs` | 2 | 1 |
| `tests/balance/progression-archetype.test.mjs` (new) | 734 | 0 |

Part of the lines of `progression.mjs` and `stock.mjs` is comments wrapped anew. `balance/lines.mjs`, named in *Change*, needed no change: it keys a chunk by all of its arguments, which now hold the archetype.

## Checks

| Command | Exit |
| --- | --- |
| `npm test -- tests/balance/progression-archetype.test.mjs` on the state before the slice (`cdd3b363`, in a copy) | 1: 15 of 15 tests fail |
| `npm test -- tests/balance/progression-archetype.test.mjs` on the commit | 0 |
| `npm test -- tests/balance/<name>.test.mjs`, one after another, for `progression`, `progression-character`, `progression-feed`, `quick-progression`, `saved-progression`, `threads`, `lines`, `fingerprint`, `cli` | 0 each |
| the same for `measured-archetype`, `engine`, `campaign`, `map-watch`, `best-share`, `craftsman-start`, `craftwork`, `pieces`, `gear` (not asked for; their code was touched) | 0 each |
| `npm test -- tests/invariants/test_balance_instrument_repeatability.py` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py`, through the queue | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (a first run gave 1: three quotations of my test did not begin a sentence; corrected) |
| `npx eslint` and `npx prettier --check` on the changed files | 0 |
| the quick measurement of every map, base and slice, and their `diff` | 0, 0, and 0 (empty) |

- The new test was written after the code, not before it. Its failing run was made afterwards, against the code as it stood before the slice. Its made-up maps were adjusted until both characters solve the shared map with different shares; no number of the game or of the instrument was changed for that.
- `progression`, `quick-progression` and the new test, with the size test and the foundation check, ran on the committed code. The other files ran just before the commit, after which only the new test changed.
- A first batch had nine files exit 1 or 2, because I ran two `npm test` at once and each rebuilds the one `dist/`. All nine passed when run one after another.
- Six places of the new code were broken on purpose, one at a time. Five made a test fail at once; the sixth (a candidate's given stone) did not, so a test was added, and it fails without that line.

### The comparison

Command, on the base `c33cc25a` in a copy and on the commit, through `heavy.py`:

`npm run --silent balance -- progression --saved .runs/pomiary/saved --out <file>`

`diff reports/executor-6-base-quick.md reports/executor-6-slice-quick.md` prints nothing and exits 0. The two files stand beside this report. The fingerprint lines go to standard error, so they are not in the files; both fingerprints differ from the base's (slice: game `de2776ac…`, instrument `64e96842…`). Nothing was taken from saved results in the slice's run: 338110 map runs and 7111 stock attempts were counted. 29 maps checked, none failed.

### Not run

- The full gate, `npm test` with no file, and `--full`, both by the handoff.
- No measurement of a real map with the craftsman: no map of the game names him yet and no program is written for him, so his side is held by made-up maps alone.
- The craftsman's chunks were counted in the calling thread, not on worker threads. The workers run the same functions, and the thread tests pass for the mage.

### Commands over 15 minutes

None. The base measurement with its `npm ci` took about 8 minutes, the slice's about 8.

## Check of my own work

The requirement most likely unmet was that each run of a fed attempt is made by the character of its own source, since the stock code held one character. Checked with two attempts in which each side makes what the other archetype cannot, and by removing the swap: the test then fails. Result: met.

Nothing a user of the game sees changes, so there was no walk.

## Choices

- **Fed attempt with two archetypes:** the character not running waits outside the state and the two are swapped before each run. Rejected: both in one team, since the functions of the instrument that change a program or enchant write a team of one; it would have changed files outside the slice.
- **The given stone in stock runs:** it is put into the chest before the run, and what is not carried in is taken out again. Rejected: leaving it, by which a stone no run brought out would count as stock.
- **The mage beside a map:** a second archetype is left out silently where the caller's `--programs` holds no program for it on a map it needs. Rejected: refusing, by which narrowing to the mage's programs would stop working on Zbocze once it opens a map of the craftsman. Cost: with such a flag the extra line may be missing with no word why.

## Adaptations

1. **The stone in the comparison with the opener departs from the plan.** The plan passes the measured map to `wornFromStock`; I pass the map the stock was brought out for (`listMapId`), the opener. The craftsman's list for the opener already leaves the given stone out. With the measured map he would go to the second map with neither the stone nor one in stock, so he would not be "the one character on both maps" of D-448. A test holds it.
2. **`balance/engine.mjs`** is outside *Change*: `runOnce` takes an `archetype`, by default the map's own, as nothing else lets a map be run with another one.
3. **`--thing-program` of another archetype than the wall's** is refused, by the measurement and by the command; the handoff asks only that refusals count programs by archetype.

## Other places that state what changed

Searched in `foundations/`, `guidelines/`, `.claude/skills/`, `.agents/skills/`, `balance/` and `tests/` for `progression`, `best program`, `maps before`, `candidate`, `archetype`, `D-982`. Not changed, as they lie outside *Change*:

- `.claude/skills/loop2-balance/SKILL.md` and its identical copy `.agents/skills/loop2-balance/SKILL.md`: lines 191-210 (best program, practice, stock and "the best program of the map it is made on" with no archetype), 267-293 (the craftsman's things), 326-329 (the opener's character), 396-399 (a wall's candidates); the output described at 319 lacks the line of the craftsman's maps.
- `foundations/decisions.md`, the *Verification* of D-427, D-438, D-448, D-468 and D-982 says that no test checks sentences the new test now holds; D-980 and D-981 say "none".

## Changed outside *Change*: `guidelines/testing.md`

By the coordinator's later message, commit `8d881a12` (2 lines changed): the lists of files by level (lines 460 and 472) now name two tests this cycle added as integration tests, by the resources they use. `tests/balance/progression-archetype.test.mjs` takes the fingerprint from the files of the game; `tests/balance/measured-archetype.test.mjs` writes an overlay file and gives it to the command. The cycle added no other test file under `tests/balance/`.

`python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.

Not changed: `tests/balance/cli.test.mjs`, older than this cycle, writes an overlay file to a temporary directory too, yet the lists leave it a unit test.

## Unread material

none

## Searches not found or unclear

none

## Working copies

`.runs/executor-6/base`, a worktree at `c33cc25a` and later at `cdd3b363`, and `.runs/executor-6/` with my scripts and logs: both removed, and `git worktree prune` run. Saved results stay in `.runs/pomiary/saved`, which the command made.

## Problems

- The first slice measurement ran while I was still rewrapping comments, so it was thrown away and made again on the commit; both gave an empty difference.

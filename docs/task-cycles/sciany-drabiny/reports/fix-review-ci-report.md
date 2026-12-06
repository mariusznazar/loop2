PASS 77a91d36ef168385ccfd3760853dbbaa457c231b

# Review of the fix of the red CI run — task cycle `sciany-drabiny`

The fix range is `eda8663edb6b0be227a0bbab6511a1325f972273..77a91d36ef168385ccfd3760853dbbaa457c231b`,
one commit. In the reviewed worktree, `git rev-parse HEAD` gave `77a91d36…`. The fix changes two test
files and no product code: `tests/view/body-row.test.mjs` (+3 −1) and
`tests/balance/overlay.test.mjs` (+3 −3). The fix diff adds no Critical or Important finding.

## Each finding of `reports/ci-findings.md`

- **1. `tests/balance/overlay.test.mjs:62` — fixed, for its true cause.**
  - **Cause.** The test took its baseline, a solved run, from the run of `forestBest` on Las with
    seed 1. Slice 17 (`b61fa346`) lowered the density of berries on Las from 0.5 to 0.35. That
    changed the layout of seed 1, and the run now dies of cold at minute 283. I reproduced the CI's
    `'death' !== 'solved'` by putting back the parent's test file (exit 1, 1 failed). The fix's
    `probe-density.txt` shows seed 1 solved at the old density (minute 790).
  - **Fix.** The three runs of the case use seed 2. All assertions stay: the baseline is `solved`,
    the chilled run is `death` by `cold` and ends sooner, and the run after the restore deep-equals
    the baseline. No expectation was weakened.
  - **Seed chosen by evidence.** `probe-seeds.txt` gives seeds 1-20 on the current data. 8 seeds die
    of cold (1, 6, 7, 10, 11, 12, 19, 20); the report's text says 9, but its own list and the probe
    hold 8. `probe-chilled.txt` checks every claim of the test for seeds 2, 3, 4, 5 and 9:
    - seeds 2-5 are solved at the base, die of cold when chilled, and deep-equal again after the
      restore;
    - seed 9 is solved even when chilled (minute 1752), so it would not serve.

    Seed 2 is the first seed that meets all three claims. The choice rests on the evidence, not on
    the first seed that passed.
- **2-4. `tests/view/body-row.test.mjs:43`, `:47`, `:59` — fixed, for their true cause.**
  - **Cause.** The file's helper `character()` built a character with no `gear`. Since Slice 6,
    `backpackCap` reads `gear.back`. With the parent's test file I reproduced the CI's
    `TypeError: Cannot read properties of undefined (reading 'back')` (exit 1, 3 failed).
  - **Fix.** The helper gives `gear: newGear()`, the empty gear of the data, the same fix as
    `e546a9a9` for `hand-piece-words.test.mjs`. The three cases keep their expected texts
    („Plecak 0/15”, „Plecak 7/15: patyk 5, jagoda 2”, „Plecak 2/20: mech 2”). The case „the cap is
    the character's carrying capacity” still checks the cap with nothing worn, which is what it
    names. No expectation was weakened.

## The reach of the search

The fix's single-file runs (`fix-ci-probes/files-run-first.txt`, 181 files, and
`files-run-second.txt`, 32 files) cover 213 of the repository's 223 tracked `tests/**/*.test.mjs`
files. All 213 exited 0 (`each-results-first.txt`, `each-results.txt`). The 10 not run are:

- `tests/account-api`, `account-database-check`, `account-mail`, `account-owner`,
  `account-storage`, `password-measurement`, `passwords` and `startup` (`.test.mjs`), which belong
  to the account server and never build a character or a map run;
- `tests/view/memory-limit` and `tests/view/page-document`, the memory guard of the document tests.

The Python tests were not run. The CI run of `eda8663e` failed only these four of its 4391 tests, so
it covers every other file of the same tree, and the fix changes no product code that could break
them. The reach is covered.

## Note on my own earlier review

My review of the whole change (`reports/review-whole-report.md`) passed `dbefd3ef` without running
`tests/view/body-row.test.mjs` or `tests/balance/overlay.test.mjs`. Both were broken from Slices 6 and
17 on. My focused selection followed the files the change named, not every test that builds a
character by hand or plays Las by a fixed seed, so these two stayed unchecked there. I did not name
them as unchecked in that report, and I should have.

## Observation, outside the fix's bound

With the density of 0.35, `forestBest` dies of cold on 8 of seeds 1-20 of Las when it is played by
`runOnce` with a new character's skills (`probe-seeds.txt`). In the progression measurement, Las
stays at 99.6 % with Skraj lasu's character, but that measurement counts by the best reference
program, and `forestBest` is no longer that program. This is a fact for the balance, not a defect
of this fix.

## Checks run

| Command | Where | Exit |
|---|---|---|
| `npm test -- tests/view/body-row.test.mjs` | worktree of `77a91d36` | 0 (28 tests, 0 fail) |
| `npm test -- tests/balance/overlay.test.mjs` | worktree of `77a91d36` | 0 (6 tests, 0 fail) |
| `npm run typecheck` | worktree of `77a91d36` | 0 |
| `npm test -- tests/invariants/test_simulation_type_check.py` | worktree of `77a91d36` | 0 (4 tests OK) |
| The same two test files restored from `eda8663e` (`git show eda8663e:<file> > <file>`), each run with `npm test -- <file>`, then restored with `git checkout -- tests` | worktree of `77a91d36` | 1 (3 failed, the CI's TypeError) and 1 (1 failed, `'death' !== 'solved'`) |
| A comparison of the fix's two lists of files run with `git ls-files 'tests/**/*.test.mjs'`, and a tally of the exit codes in its two results files | reviewed worktree (reads only) | 213 of 223 run, 213 exit 0 |

Not run, as the handoff says: the full gate.

## Working copies

- `.runs/review-whole/head`: a worktree of `77a91d36`, with
  `.the-way` populated and `npm ci` run, the place of the reproduction (restored before removal).
  It was removed with `git worktree remove --force`, then `git worktree prune`.
- `.runs/review-whole` (logs and the two file lists of the
  comparison) was removed whole by its full path. No remainder.
- The reviewed worktree is unchanged; `git status --short` is empty.

## Unread material

- `reports/fix-ci-probes/probe-*.mjs`: only their outputs, not the scripts.
- `run-each.sh`: not read.
- `.runs/orchestrator/ci-failed.log`: not read. The findings file quotes its words, and I
  reproduced each failure.
- The rest of the two test files beyond the fix's hunks and the helper `character()`.
- The commits between `0ed0dc30` and `eda8663e` (`2c01351a`, `3bb63b5b`, `172b9dff`, `57101415`,
  and the record commits): seen only by their titles, since they lie outside this range.

## Searches not found or unclear

- The fix report says „9 die of cold”, while its list and `probe-seeds.txt` hold 8. This is an
  error of the report, not of a file.
- The Python tests that hold `backpack:` or `backpackCap` were run neither by the fix nor by me.
  They are covered only by the CI run of `eda8663e`, where none failed.

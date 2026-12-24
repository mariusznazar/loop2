PASS d821bdc43ef8da6999dc42f37d1f9c029b960c70

Range: `f5e85ffbaef280bdf76b182649041437f11c518e..d821bdc43ef8da6999dc42f37d1f9c029b960c70`.

## The findings of the file

1. **D-980, *Verification*: fixed.** The field reads `none`, and each binding sentence has a test with a `decision:` line: the sameness of quick and full (`quick-progression.test.mjs`), quick as the default (`saved-progression.test.mjs`), stopping and the first table (`quick-progression.test.mjs`), the full measurement (`saved-progression.test.mjs`), the comparison with the opener (`best-share.test.mjs`). I read each of the added lines against its test: the test checks what the line quotes.
2. **D-981, *Verification*: fixed.** `tests/balance/fingerprint.test.mjs`, "a changed byte in a loaded file...", carries the line, and the false statement and its pair are gone. The parts the new line does not quote (data, program, seeds, starting character) are held by tests that carry lines for D-981: "a second measurement counts the lines that use one changed number..." in `quick-progression.test.mjs`, and for the seeds "a result marked by the watch..." in `lines.test.mjs`. So `none` is true.
3. **Guideline: fixed.** It names the `esbuild` import and the one `createHash` import. Both statements agree with the code, with D-351 (a package is the file of no part) and with the invariant's test.
4. **`writeSaved`: fixed.** The rename is tried 5 times, 20 ms apart, and a lasting failure still ends the command with its error. Probe: the function's text from `balance/cli.mjs`, against a second process on the same file for 6 s each:

   | Second process | Writes | Failed for good |
   | --- | --- | --- |
   | reads without pause | 220 | 1 |
   | reads, 1 ms between | 3242 | 0 |
   | reads, 5 ms between | 3059 | 0 |
   | writes without pause | 4558 and 4999 | 0 |

   Before the fix 1314 of 1614 writes failed beside the reader without pause. The new test tells the fix from a broken one: with `RENAME_TRIES` set to 2 in a copy it failed, and the other 5 tests of the file passed.
5. **Times: fixed.** Both copies of the skill say that each time comes from one run and that a ratio is uncertain by about a third. This agrees with the measured pairs (14801 against 11488 s; 7793 against 5835 s).

## New findings in the fix

Critical: none. Important: none. Minor: none.

Notes on the "defects left uncorrected" of the fix report:

- The guideline's "tylko pliki przyrządu i pliki symulacji" is no defect. `tests/sim/**` belongs to the part `simulation` in the part map, and D-427 says the file of the reference programs stands in the simulation, so the sentence covers it.
- The `.tmp` file left where the rename fails for good was there before the fix. It is harmless, since only names ending in `.record` are results. Minor, not worth a change now.

## Declined to judge

None.

## The gap in my earlier reading

- Read whole now: D-427, D-428 and D-351. **Decisions read whole: 15 of the 31** in the index of my selection (section "Balance measurement" and part `balance-tools`): D-351, D-425, D-427, D-428, D-429, D-437, D-438, D-448, D-468, D-477, D-483, D-488, D-794, D-980, D-981.
- The binding sentences of every decision the index lists in full were read uncut.
- I also made the index with the parts `agent-workflow` and `test-helpers`, which I had not done. It lists 71 decisions by heading; I read the questions, and none beyond those above points to a bearing on the change that needs the entry opened.

What bears on the change:

- **D-427** bears and is kept: the instrument reads every reference program from `tests/sim/reference-programs.mjs` and holds no copy. The made-up programs of the new tests are not reference programs.
- **D-351** bears and is kept: the `esbuild` import is a package, so the file of no part, and `cross-part-imports` passed in the review of the whole change. The fix adds no import between parts.
- **D-428** concerns the map check, which the change does not alter: neither its table, its labels nor its seeds.
- The uncut index shows nothing that goes against the change. **My verdict on the whole change stays PASS.**

## Checks

| Check | Exit code |
| --- | --- |
| `node --test --test-concurrency=2` on `saved-progression`, `best-share`, `fingerprint`, `quick-progression`, `cli` of `tests/balance`, through the queue | 0 (77 pass, 0 fail) |
| `python -B -m unittest discover -s tests/invariants -p "test_balance_instrument_*.py"` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 (0 error, 0 warn) |
| `npx eslint balance tests/balance` | 0 |
| `npx prettier --check balance tests/balance` | 0 |
| `node tests/quality/eslint-size-rules.mjs` | 0 (0 over a threshold) |
| `cmp` of the two copies of the skill | 0 |

Free memory before the tests: 23.0 GB. Not run: the full gate, as the constraints give, so CI is the gate; map measurements, which the fix does not call for. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

`.the-way/elements/decisions/template.md`, section "Verification", to judge the value `none`; the part map's entry of `simulation`.

## Working copies

`.runs/review-whole/` (a copy of `balance`, `dist` and the needed tests, the probe, indexes and logs): removed. Nothing of mine stood in `/tmp`. The probe of the rename is kept as `reports/review-fix-probe-retry.mjs`; it takes the role, a directory, the milliseconds and the pause. `git status` is clean and HEAD is unchanged.

## Unread material

None of the dispatch. Of my selection in the review of the whole change, `guidelines/testing.md` and `guidelines/coding-simulation-module.md` stay read in part, as that report says; the dispatch did not ask for them.

## Searches not found or unclear

None.

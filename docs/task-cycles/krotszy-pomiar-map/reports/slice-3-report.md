# Report — Slice 3, the watch over the maps and the lines with their records

**Status:** done with concerns (one: *Verification* of D-981 now says less than the tests hold, see "Other places that state what changed")

## Files and commits

Commit 9edd3952, on base 1a07d417:

- `balance/map-watch.mjs`: +76 -0
- `balance/lines.mjs`: +195 -0
- `balance/threads.mjs`: +30 -6
- `balance/worker.mjs`: +7 -6
- `balance/fingerprint.mjs`: +6 -3 (outside *Change*, see "Adaptations")
- `tests/balance/map-watch.test.mjs`: +228 -0
- `tests/balance/lines.test.mjs`: +388 -0
- `guidelines/coding-balance-instrument.md`: +2 -0
- `guidelines/testing.md`: +2 -2

## What the later slices get

- `withThreads` gives its `work`, beside the three measurements, `count(name, args, { rank, played })`. With `played`, the maps the runs are made on, the chunk is counted under the watch and gives `{ result, marked }`; without it, the bare result. `countChunk({ name, args, played })` is the same function the worker calls.
- `openLines({ keyOf, count, read, write })` of `balance/lines.mjs`: `keyOf` from `takeFingerprint`, `count` from `withThreads`. `read(name)` gives the text of a record or undefined; `savedRecords(directory)` makes it for a directory. `write(name, text)` is given the file's name and its whole text, may be asynchronous, and its error reaches who saves. A test can keep records in a `Map`.
- `lines.of(name, args)` gives the line. `held(items)` gives the results already there, undefined for the others; `results(items, { rank })` a promise of all; `save()` a promise that hands the record over where something was added. The items are the seeds, the take lists, or for a fed attempt its entries. `lines.numbers()` gives `{ runs, attempts }`, each `{ taken, counted, unsaved }`.
- **One call of `results` counts what it lacks in one chunk.** The caller cuts long lists of seeds itself.
- A line with no key is a new line at every `of`, so a contest keeps the line it opened.
- `held` counts an entry of a record as taken, since the caller uses it; each entry is counted once. An entry of a record nobody asked for is not counted.
- Slice 7: a chunk of its own needs a row in `LINES` of `balance/fingerprint.mjs` and in `KINDS` of `balance/lines.mjs`.

## Checks

| Command | Exit | Result |
|---|---|---|
| `node --test --test-concurrency=2 tests/balance/map-watch.test.mjs tests/balance/lines.test.mjs`, on files of empty functions | 1 | 16 of 17 fail: 14 at an assertion of the behaviour or a precondition, 2 at a `TypeError` in the test, since the empty function gave nothing to read. The one that passed, the table of the maps being the same, was seen failing later with the restoring line taken out |
| `npm run build` | 0 | |
| `node --test --test-concurrency=2 tests/balance/map-watch.test.mjs tests/balance/lines.test.mjs tests/balance/threads.test.mjs tests/balance/fingerprint.test.mjs` | 0 | 46 tests, about 22 s; the fingerprint's test added by me, as I changed its file |
| `node --test tests/balance/lines.test.mjs`, after the last edit of that file | 0 | 13 tests |
| `npm test -- tests/invariants/test_balance_instrument_file_writes.py` | 0 | |
| `npm test -- tests/invariants/test_balance_instrument_repeatability.py` | 0 | |
| `npm test -- tests/invariants/test_cross_part_imports.py` (added by me) | 0 | |
| `npx eslint balance tests/balance` | 0 | |
| `npx prettier --check balance tests/balance` | 0 | |
| `node tests/quality/eslint-size-rules.mjs`, through the shared queue (added by me) | 0 | 0 over a threshold |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |

The last edit after the full set removed one comment line from `tests/balance/lines.test.mjs`; the tests of that file and the foundation check ran again after it, ESLint and Prettier did not.

Not run: the full gate, as the constraints give. No check ran longer than 15 minutes.

**The tests seen failing.** I broke the finished code in 30 single places, one at a time, and ran both new test files on each. 24 were caught, one of them by the tests not ending within 120 s (the table of the maps not restored). Of the six others:

- four led to added cases, and the same breaks then failed: the names of the fields read by `Reflect.ownKeys`; a record rewritten though nothing was added; a fed entry whose own items are equal copies; the rank not passed on by the line;
- the watch over reads of the prototype showed nothing a run could depend on, so I took it out;
- an unknown extra argument in the chunk changes nothing, so there is nothing to catch.

`balance-instrument-threads` has one more test, "a chunk is counted the same on one thread and on two…". It failed on the empty functions, and again with the watch not reaching the worker.

## Own-work check

The requirement most likely unmet: that real runs, not only my small examples, read nothing the key does not cover, and that their results survive a record. I ran each of the 47 reference programs on its own map and on the last map of the data: 178 map runs, and 178 stock attempts, half of them fed. Result: 178 and 178 counted, none unsaved. The script is `reports/slice-3-probe.mjs`, run with `node` from the worktree's root. It started from an empty stock, so runs with gear, enchanted things or a chest brought out before were not covered; such a result would be counted as unsaved, not saved wrongly.

The watch costs nothing measurable: 300 runs on `forest` took 855 to 900 ms without it and 866 to 886 ms with it.

## Walk through the running product

None: no mode uses the two units yet, and the three measurements of `withThreads` give what they gave, so no behaviour a user sees changes.

## Adaptations

- `balance/fingerprint.mjs` is not in *Change*, but I exported two things it already held: `LINES`, which names the maps each kind of chunk plays, and `sha256`. A second list of the played maps would let the watch and the key speak of different maps with no symptom.

## Choices

- **The played maps are given with the request for the watch** (`played`), and not found by the thread. The worker then needs neither the fingerprint nor esbuild. Cost if wrong: a caller could name the wrong maps; the lines are the only caller and take them from `LINES`.
- **The watch replaces the maps in the table by proxies for the time of one chunk.** The list of a map's resources is a plain list of watched resources, so its length and order pass unmarked; spec section 6 leaves that to the review of the simulation. The opener passes only for the maps in the chain of the played ones.
- **A result is saved only if it survives a record**, compared with itself after a trip through JSON. Otherwise it is used and counted as unsaved. Rejected: saving it and trusting the format, where an `undefined` or `Infinity` would come back as something else.
- **The form of a record**: the file `<key>.record`, its first line the digest of the second, the second a JSON object with the key and the entries. The digest is of the bytes, so nothing of the content is read before it is checked. Rejected: one JSON object with the digest inside, which has to be taken apart first.
- **A fed entry is named by its take list and by which places of it are own items**, since `fedAttempts` tells them apart by identity. An entry with other own items than its line is refused with an error.
- **`results` counts one chunk a call.** Rejected: cutting into chunks inside the line, which repeats what the contest does with its steps.
- **A line with no key is counted without the watch**, as spec section 5 asks for it only where a line may be saved.
- **The entries are shared objects, not copies.** A reader that changed one would change it for the others; the functions of the instrument change nothing they are given.

## Reaches beyond the handoff

- `plan.md`, Slices 4 to 7, and `spec.md` sections 9 and 10: how the units will be used, to shape what they give.
- `balance/best-share.mjs`, `balance/progression.mjs` (`seedRunsOf`), `balance/character.mjs` (`wornFromStock`): what consumes the results.
- `src/browser/sim/action-targets.ts`, `program-check.ts`, `document-checks.ts`, `character.ts`, and a search of the simulation for `MAPS` and for values kept between runs: what a run reads of other maps, and that no run keeps a value read from one.
- `reports/slice-2-report.md` and `tests/balance/fingerprint.test.mjs` (its first 330 lines): the form of the arguments and the tests.
- `guidelines/testing.md`, `guidelines/coding-balance-instrument.md`: the rules for the files I wrote.

## Other places that state what changed

Searched the files git lists for `fingerprint.mjs`, `fingerprint.test.mjs` and "function of `CHUNKS`", and `guidelines/testing.md` for `tests/balance`.

- Changed: the table of `guidelines/coding-balance-instrument.md`; in `guidelines/testing.md` the recipe "integration test", and the recipe "unit test", which lists the same files as its exceptions. Both name both new test files, since `map-watch.test.mjs` starts worker threads.
- **Named only: D-981, *Verification*, `foundations/decisions.md`.** It says that no invariant and no test checks any part of the decision. Two tests of `tests/balance/lines.test.mjs` now carry a line `decision:` for its sentence "What the fingerprint does not cover is counted anew.", as the method asks. The file is not in my *Change*; the field should then name only the part left unchecked. The foundation check reports no error on it.
- Code taken over: none.

**Unread material:** `guidelines/testing.md`, read in part: most of the table of "Trust boundaries", and "AI in tests", "Mutation testing", the two sections on flaky tests and "Tests on a document imitation" not read. All else the handoff names was read.

**Searches not found or unclear:** none

## Working copies

`.runs/slice-3/` held the script of the breaks, a copy of `balance/threads.mjs` as it was, the probe and the outputs of the runs. Removed; the probe stays in `reports/slice-3-probe.mjs`. The tests' own directories stand in the system's temporary directory and go when each test ends.

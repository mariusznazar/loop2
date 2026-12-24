# Report — Slice 2, the fingerprint

**Status:** done

## Files and commits

Commit 1a07d417, on base 00ef12c6:

- `balance/fingerprint.mjs`: +439 -0
- `guidelines/coding-balance-instrument.md`: +1 -0
- `guidelines/testing.md`: +2 -2
- `tests/balance/fingerprint.test.mjs`: +726 -0
- `tests/invariants/test_balance_instrument_repeatability.py`: +40 -3

## What the new file gives

`balance/fingerprint.mjs`, asked after the overlays are laid:

- `takeFingerprint({ root, node })` gives a promise of `{ instrument, keyOf, gameOf }`. Each answer is `{ digest }` or `{ reason }`, a phrase that says why there is none.
- `keyOf(name, args)` takes the name of the chunk and its arguments whole; it leaves out `seeds`, `takes` or `entries` itself and keeps the own items of a fed attempt.
- `gameOf(choice)` takes the resolved choice; `programIds` is required, and an `undefined` entry counts as not given.
- `loadedFiles(root)` and `CHUNK_FILES` are exported for the test.
- The code, tables and maps are read once, when `takeFingerprint` is called. A later watch over the maps in the main thread does not reach the keys.

## Checks

| Command | Exit | Result |
|---|---|---|
| `node --test --test-concurrency=2 tests/balance/fingerprint.test.mjs`, on a file of empty functions | 1 | 17 of 17 fail, each at an assertion |
| `python -B -m unittest discover -s tests/invariants -p test_balance_instrument_repeatability.py`, new file present, scan not yet changed | 1 | "balance/fingerprint.mjs holds the string 'node:crypto'" |
| the same command, scan changed | 0 | 2 tests |
| `npm run build` | 0 | |
| `node --test --test-concurrency=2 tests/balance/fingerprint.test.mjs` | 0 | 17 tests, about 7 s |
| `npm test -- tests/invariants/test_balance_instrument_repeatability.py` | 0 | |
| `npm test -- tests/invariants/test_balance_instrument_file_writes.py` | 0 | |
| `npm test -- tests/invariants/test_cross_part_imports.py` | 0 | |
| `npm test -- tests/quality/test_quality_invariants.py`, through the shared queue | 0 | 8 tests, 38 s |
| `python -B tests/quality/test_function_and_file_size.py` (added by me) | 0 | 2 tests |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |

Not run: the full gate, as the constraints give. The other tests of `tests/balance/` were not run either: no file they load changed.

The new flagged controls of the repeatability scan (`createHash` beside another name, a renaming, a namespace import, a dynamic import and others) were flagged before the change too, since every import of the module was; the form that passes is the one seen failing.

## Own-work check

The requirement most likely unmet: every doubt about an importer of `data/maps.js` ends in counting. I tried 27 forms of import against esbuild before designing the reading, then broke 20 single places of the finished file, one at a time, and ran the test on each.

- 17 breaks were caught, among them each of the three conditions that read the importers, the rule of one import a file, and the checks for an external import, a warning and a strange file.
- The needs of a program in the game's fingerprint were not caught. I added the case to the test, and the same break then failed it.
- Two were not caught and stay so: the sorting of the instrument's files, which shows only where a file system lists in another order, and the name of the chunk in the key, since the arguments of the three chunks differ in shape already.

## Walk through the running product

None: nothing uses the new file yet, so no behaviour a user sees changes.

## Choices

- **How the importers are read.** esbuild builds the importers three times with the maps' file replaced: by one that exports `MAPS` alone (an error means another name), by an empty one (no error means a namespace, a bare import or `export *`), and by an empty one with the importer read as TypeScript (a missing error means the name is re-exported). Rejected: reading the names from esbuild's printed text, which would again be an expression of our own. The third reading rests on esbuild's behaviour as I observed it in 0.28.2; the test holds it, so an upgrade that changes it fails the test. More than one import of the maps in a file counts as another name.
- **The maps' file hashed as code brings the values of all the maps too.** The spec asks for the bytes. But the functions of that file can read `ROWS`, whose whole maps are the same objects as in `MAPS`, so an overlay on a map not played would reach a run with no change of any byte and past the watch. Cost if wrong: more counting in a case that does not arise today.
- **A function inside a map's data.** Lines that do not play the map keep a key, with the file as code; lines that play it have none (decision 3: the value has no text). Where a file also takes another name from the maps' file, no line has a key.
- **`undefined` counts as no plain data**, as JSON cannot give it back. No start the progression builds for a reference program on `forest` from an empty stock holds one; the test covers that.
- **The set of the resources is sorted**, being the one place with sorting: it is a set, and both readers in the game use it only to ask for membership.
- **The game's fingerprint leaves out the files of the instrument**, so a rebuild of the instrument alone keeps it, unless the rebuilt files load other files of the game.
- **An import esbuild leaves out of the list** (`node:fs`, an `import()` of an address known at run time) leaves no key. The warnings esbuild gives for the second only at a lower level are raised to warnings.
- **The test of decision 6** has two halves. It runs the loaded files with `MAPS` behind a proxy and fails at any read while they load. And it lists every use of the whole table in their text and compares it with four judged uses, so a new one fails until it is judged. I included the instrument's own loaded files, where two of the four stand. Cost: a rewritten line among those four has to be updated in the test.
- **An existing invariant test changed:** `tests/invariants/test_balance_instrument_repeatability.py`, as the plan gives. Only `"node:crypto"` with that one name passes; `"crypto"` stays flagged.

## Other places that state what changed

Searched `*.md` files of `guidelines/`, `foundations/`, `AGENTS.md` and the skill `loop2-balance` for `esbuild`, the code, tests, scripts, guidelines and foundation for `node:crypto`, and `guidelines/testing.md` for `tests/balance`.

- Changed: `guidelines/testing.md`, the recipe "integration test", and the recipe "unit test", which lists the same files as its exceptions; the table of `guidelines/coding-balance-instrument.md`.
- Named only: `guidelines/coding-balance-instrument.md`, "Importy przyrządu", says that a file of the instrument imports only files of the instrument and of the simulation. A package is a file of no part (D-351), so nothing is broken, but the rule does not mention esbuild. "Zegar i losowość" does not mention the import that passes.
- Code taken over: none merged. The check of plain data uses `ownData` and `listWithoutHoles` of the game's `document-checks.js`.

## Reaches beyond the handoff

- `balance/threads.mjs`, `balance/worker.mjs`, `balance/program-needs.mjs`, `balance/progression.mjs`: the arguments of the chunks and the needs of a program.
- `src/browser/sim/data/maps.ts`, `action-targets.ts`, `program-check.ts`, `document-checks.ts`: what a run reads of all the maps, and the shared checks.
- `tests/sim/source-text.mjs`, `tests/invariants/source_lexer.py`: the cutting of source text the tests use.
- `guidelines/testing.md`: the rules for the tests.

## Problems observed

- `guidelines/testing.md` does not pass `prettier --check`; it does not on the base either. I left its layout.

## Working copies

`.runs/slice-2/` held the probe of esbuild, the edit scripts, the script of the breaks and the outputs of the runs. Removed. The test's own copies stand in the system's temporary directory and go when each test ends. `.runs/quality-venv` was made by the repository's quality test and stays.

**Unread material:** `guidelines/testing.md`, read in part: most of "Trust boundaries" and "Mutation testing" not read, the rest read. All else the handoff names was read.

**Searches not found or unclear:** none

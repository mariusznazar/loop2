FAIL f62c09112d22e1b5255ab8679cc347443f1b629f

# Review of slice 6, range 22e23049..f62c0911

Two blocking findings (both Important), two Minor, none out of scope.

## Important

### I1. `tests/sim/carried-versions.test.mjs` fails the Prettier check, so the one command is red

- Place: `tests/sim/carried-versions.test.mjs:258-262`, the loop over `DOCUMENT_OF_24`, `DOCUMENT_OF_25`, `DOCUMENT_OF_26`.
- What: the array is written on five lines. Prettier 3.9.10 wants `for (const document of [DOCUMENT_OF_24, DOCUMENT_OF_25, DOCUMENT_OF_26]) {` on one line.
- Why: `tests/quality/test_quality_invariants.py::test_prettier_source_format` (invariant `prettier-source-format`, D-32) covers `tests/sim/**`, so `npm test` fails at this commit. The executor ran only the focused Node tests.
- Evidence: `node node_modules/prettier/bin/prettier.cjs --no-config --no-editorconfig --ignore-path .gitignore --check <the six changed files>` exits 1 and names only this file. The same file at 22e23049 passes. The file is stored and checked out with LF, so line endings are not the cause.
- Contradiction: yes — invariant `prettier-source-format` (D-32; `guidelines/coding.md`, "Formatter").

### I2. Version 26 stopped being current, but the tests of `saved-game*.test.mjs` were not moved with it

- Places:
  - `tests/sim/saved-game.test.mjs:238` and `:595` still say "26 is the current version". This is false, and it is the literal 26 the slice says becomes 27.
  - `tests/sim/saved-game.test.mjs:240-260` and `:596-605`: the lists of refused versions stop at 25.
  - `tests/sim/saved-game.test.mjs`, `DOCUMENT_OF_VERSION` (comment: "A small document of each version of the saved game before the current one"): it holds 1 to 25 and has no 26, so the comment is now false.
  - `tests/sim/saved-game-pieces.test.mjs:284`: the list is `[13 … 25]`.
  - `tests/sim/saved-game-spells.test.mjs:230`: "versions 17 to 25 are earlier versions the current version 27 refuses too", and its cases stop at 24.
- Why: the slice's *Change* says "The literals 26 in the tests become 27", and `saved-game.test.mjs` is one of the slice's *Checks*. Earlier raises added the version that stopped being current to these cases (24 and 25 are there). Version 26 is the one every saved game of today holds, and no test of `tests/sim` says the strict load refuses it.
- Evidence (probe): in a worktree of f62c0911, `saved-game.ts:1884` was changed to `if (version !== SAVED_GAME_VERSION && version !== 26) return { ok: false, reason: "version" };`, then `node scripts/build.mjs` and `node --test tests/sim/*.test.mjs`: 2221 tests, 2221 pass, 0 fail.
- Limit of the finding: the gate is not wholly blind. With the same change, three tests in `tests/view/` (`judging-cache-page`, `page-screens-by-address`, `refused-load-mark`) fail, because they use `SAVED_GAME_VERSION - 1`; the three files pass 36 of 36 unchanged. They fail on page behaviour and are not the named refusal of the load.
- Expected fix: add the `26:` entry to `DOCUMENT_OF_VERSION`, add 26 to the version lists, and correct the three comments. `saved-game.test.mjs` is not in the slice's *Change* list; that list is incomplete here.
- Contradiction: no

## Minor

- M1. `tests/sim/carried-versions.test.mjs`, the version 26 test: of the programs it asserts only their names and `programsWithGone`. The rules of "Tłuk i sznur" and "Naprawa" are what slices 12 and 13 build on. A carrying that dropped a rule, without turning it into a gone part, would pass. An assertion of the two programs' actions would close this.
- M2. `tests/sim/carried-versions.test.mjs`, comment over `NOW`: "after the save of both documents". There are three documents now.

## Claims verified

- `DOCUMENT_OF_26` equals the fixture's `DOCUMENT` at 22e23049, key order included, apart from programs 5 and 6 and `nextProgramId` (5 to 7). Checked by a script comparing the two objects.
- It holds what the slice asks: Ala (`elementalMage`, toolmaking practice 5, `strongBinding` 1), Ola (practice 0), a program with craft `club` and craft `rope`, a program with repair `club` alone, a program with neither.
- The non-empty `programsWithGone` (executor's concern 1) is right: the fixture holds gone parts (D-547), nothing is in `lost`, and the slice asks for the fixture as it stood.
- Executor's concern 3 is not a finding: `carried-fields.test.mjs` checks the fields of documents of the current version only, for 24 and 25 as for 26, so this slice leaves no gap that was not there.
- Trust boundary `saved-game.ts`: the only change is the constant. The load compares with `!==` against it (line 1884). A version 26 document goes to `carriedSave`, which admits 24 up to the current version and answers `notReadable` above it. The edge numbers over the version 26 document and `carried-save.test.mjs` pass. No irreversible operation in the range.
- Invariant tests changed in the range: `carried-versions.test.mjs` (`save-version`, `saved-game-reader`), `saved-game-pieces.test.mjs` and `saved-game-spells.test.mjs` (`save-version`).
- The executor's report gives no walk through the running product and no judgment on user-visible behaviour. The change does alter it: a version 26 save is now carried. Not graded.

## Declined to judge

- `PIECE_NUMBER_BOUNDS.shortening` still starts at 1 (flint shortening 0, task point 10): the slice's *Goal* gives later shape changes to later slices; outside this slice.
- `foundation_check.py` reports `craftsman-first-maps` as a `test` invariant with no test: that entry is not written in this range.

## Checks

- `node scripts/build.mjs` (worktree of f62c0911): exit 0.
- `node --test` of `carried-versions`, `saved-game`, `saved-game-pieces`, `saved-game-spells`, `carried-fields`, `carried-save`: exit 0, 171 pass, 0 fail.
- Probe of I2, `node --test tests/sim/*.test.mjs` with the changed load: exit 0, 2221 pass (about 3.5 minutes).
- Probe of I2, the three view test files: exit 1 with the changed load (3 failures), exit 0 without it (36 pass).
- Prettier on the six changed files: exit 1 (I1).
- ESLint on the six changed files: exit 0.
- `python -B -m unittest discover -s tests/quality -p test_function_and_file_size.py`: exit 0, 2 tests.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, the one error named under Declined to judge.
- `.the-way` stands on the pinned commit 49639a42.
- Not run: the full gate (handoff), StrykerJS (one constant changed; not a whole-change review), `progression`.

## Reaches beyond the dispatch

- `tests/sim/saved-game.test.mjs`, `saved-game-pieces.test.mjs`, `saved-game-spells.test.mjs`, the version cases: the search for places naming the old version.
- `tests/view/` files using `SAVED_GAME_VERSION - 1`: to see whether anything guards the refusal of 26.
- `src/browser/sim/carried-save.ts:486-540, 745-810`: where a version 26 document goes.
- `tests/sim/carried-fields.test.mjs`: executor's concern 3.
- `tests/quality/test_quality_invariants.py`: the Prettier flags of the gate.

## Working copies

- `.runs/review-slice-6/` of the task's worktree (full path `.runs/review-slice-6/`): a git worktree `wt` of f62c0911 with a junction `node_modules` to the task worktree's, the comparison script and logs. The junction was removed first, then the worktree (`git worktree remove --force`, `git worktree prune`), then the directory. Nothing remains. The reviewed worktree is clean at f62c0911.

## Unread material

- `tests/sim/carried-documents.mjs`: not read line by line; `DOCUMENT_OF_26` was checked by comparison with the fixture.
- `task.md` and `plan.md`: not opened; the passages of the handoff were read.
- Otherwise none of the dispatch: `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-simulation-module.md`, `src/browser/AGENTS.md`, D-206 and D-213 were read whole.

## Searches not found or unclear

- none

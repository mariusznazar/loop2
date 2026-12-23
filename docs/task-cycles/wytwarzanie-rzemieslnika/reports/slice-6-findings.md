# Findings of the review of slice 6 (blocking, in the reviewer's words)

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


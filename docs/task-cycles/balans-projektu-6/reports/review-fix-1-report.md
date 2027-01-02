PASS 7be0d092c8ca5425c73f51906115c4915b693a7e

# Review of fix 1 — bc6e438cc..7be0d092c

One commit, four files, comments and one test name. The findings file holds Minor findings alone.

## Findings of the file

1. **Fixed.** `src/browser/sim/data/map-rows-furnace.ts:81` no longer compares the forge with Las — wilczy trop; it says the
   wolves come often, since the breastplate takes their hides. True of the row (0.05 a minute, 40 minutes of quiet), whose
   numbers did not change. The name of the test in `tests/sim/furnace-maps-two.test.mjs:64`, which said the same false thing,
   changed with it, its assertions untouched. My own search over `src`, `tests/view`, this test file, `guidelines` and the skills found no other place
   that states the equality.
2. **Fixed.** The long lines of `balance/cli.mjs` and of the opening comment of `balance/progression.mjs` are wrapped with their
   words unchanged. The comment of `fullCounting` now says plainly that a full measurement opens it for every map and a
   narrowed one for the named maps only, which is what `countingBy` does.

## New findings

Critical, Important, Minor: none.

## Declined to judge

none

## Checks

- `esbuild --minify` of the three source files at both commits, compared by sha256: the same, so only comments changed.
- `npx prettier --check` on the four files; `foundation_check.py`; `check_instructions.py`; `node --test
  tests/sim/furnace-maps-two.test.mjs` on the built `dist/`: all passed (0 errors, 0 warnings, test exit 0).
- Not run: the other tests. CI had no run listed for this branch when I looked; the run on the last pushed commit is the cycle's.

Since only comments changed, the measurements still speak of the head, though the fingerprint of the instrument, which
counts comments, now differs from the one in the kept files of 4836552c6.

## Reach beyond the dispatch

`countingBy` in `balance/progression.mjs` and the row of the forge, to check the new comments against the code.

## Working copies

None made; `.runs/review-fix-1/` was not created.

## Unread material

none

## Searches not found or unclear

none

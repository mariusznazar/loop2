PASS 3c3c9b5513496fe29c5d27f9d90b8f01c4350455

# Review of slice 1 - range `80866e7c..c42ebbf1` (foundation commit `419f5f7a` and slice `419f5f7a..c42ebbf1`)

1 blocking, 2 Minor, 0 out of scope.

## Important

### I1. A file whose pixel data names a filter PNG does not have is accepted

- **Place:** `scripts/png-check.mjs:104-138` (the size check is the only check of the inflated data).
- **What is wrong:** the check compares only the length of the inflated data. The first byte of each row is the filter type, and PNG has 0 to 4 only. A 1 x 1 RGBA file with filter byte 200 and right checksums is accepted.
- **Why it matters:** such a file is no PNG image; a decoder rejects it (libpng: "bad adaptive filter value"; that message is from knowledge of libpng, not run here), so the game would ship a broken picture. The byte of every row is also free for any content: a 1 pixel wide picture carrying a sentence in its filter bytes passes. `sprite-file-content` says both builds stop at a file "that is no PNG image or carries anything but pixels", D-273 says each refuses one "that is no PNG image of pixels alone", and item 10 of the task says the same. The list in decision 10 of the spec does not name filter bytes, so the gap comes from there too.
- **Evidence:** `reports/review-1-probe.mjs`, output `reports/review-1-probe-out.txt`, first two lines (`ACCEPTED`).
- **Fix:** after inflating, walk the rows of each pass (the pass sizes are already computed) and refuse a filter byte above 4; add a refusal case to `tests/png-check.test.mjs`, an interlaced one if cheap. The 40 files of today are expected to pass (not run with the rule).
- Contradiction: yes — `sprite-file-content` and D-273

## Minor

### M1. A palette longer than the bit depth allows is accepted

`scripts/png-check.mjs:85-91`. For colour kind 3 PNG allows at most 2^depth entries; the check allows 256 at any depth, so a depth 1 picture with 768 bytes of PLTE passes (probe line 3). Decoders commonly tolerate it, hence Minor; the surplus is up to 762 bytes that are no pixels. One condition closes it. Related and not asked to be fixed: a pixel index beyond the palette also passes (probe line 5), which would need the rows unfiltered.

### M2. Several refusal rules have no case in the test

`tests/png-check.test.mjs`. No case reaches: the palette rules (no PLTE for kind 3, PLTE with grey, length not divisible by 3), any tRNS rule, a non-empty IEND, IDAT chunks split by another chunk, an unknown compression, filter or interlace method, a zero size. Deleting any of these lines leaves the tests green. The cases the plan lists are all present.

## What was checked and holds

- Crafted input: chunk lengths beyond the file, a header of 0x7fffffff x 0x7fffffff, a large header with little data, unknown interlace method and non-empty IEND are refused. Trailing bytes in the stream and after IEND are covered by the tests.
- Adam7 table and the 33-byte sum of the interlaced test case recomputed by hand: right.
- `build.mjs` calls the check before the removal of `dist/` and only outside `--check`; what is copied is unchanged.
- `Dockerfile` copies `scripts/` and `assets/sprites/` whole and builds on Node 24, so the new module and `zlib.crc32` reach the image. `kitchen-sink.mjs` imports `static-files.mjs` and gets the module with it.
- Changed invariant tests: `tests/invariants/test_node_script_rules.py` (`MODULES` gains `scripts/png-check.mjs`, as the guideline asks); new `tests/invariants/test_sprite_file_content.py`.
- Foundation entries of `419f5f7a` (D-600, D-601, D-273, D-73, D-76, `sprite-file-content`, `application-build-drawings`, `drawings-server-access`) read in the diff against item 10 of the task: nothing found beyond what is listed under Declined.
- Author's walk: the judgement "no behaviour a user sees changes" agrees with the diff.
- The executor's question about the words of D-273 quoted by the task: `419f5f7a` removed them, as item 10 asks; nothing is left to settle.

## Declined to judge

- `guidelines/testing.md` still lists D-273 among the departures and keeps the sprite files under review, while D-73 and D-273 no longer do: the foundation report assigns it to slice 17.
- `tests/view/scene-picture.test.mjs:927-928` still says review keeps the boundary: assigned to slice 17 by the same report.
- `scripts/static-files.mjs:52` "one recipient": true until the drawings build exists; assigned to slice 9.
- `sprite-file-content`, `application-build-drawings` and `drawings-server-access` speak of the drawings page, not yet built, and have no test marked `invariant:`: later slices of the plan.
- A small file with a huge header can make the inflate allocate much memory: the build then fails, so it does not let a bad file through.
- A suggested PLTE (up to 768 bytes) in an RGB or RGBA picture passes: PNG allows it and decision 10 of the spec admits the chunk.

## Checks run

| Check | Result |
|---|---|
| `npm test -- tests/png-check.test.mjs` | 6 pass, 0 fail |
| `npm test -- tests/invariants/test_sprite_file_content.py` | exit 0, 2 tests OK |
| `npm test -- tests/invariants/test_node_script_rules.py` | OK, 1 expected failure |
| `ruff check` and `ruff format --diff` (0.17.1, binary of the main checkout's `.runs/quality-venv`, run on the worktree's files) | exit 0, both Python files; the executor could not run this |
| `node tests/quality/eslint-size-rules.mjs` | 0 over a threshold |
| `npx eslint` over the four changed `.mjs` files | exit 0 |
| `npx prettier --check` over them and `guidelines/coding-node-script.md` | exit 0 |
| `foundation_check.py --skip-test-citations` | 0 errors, exit 0 |
| `node` probe of crafted files | see I1 and M1 |

Not run: the full gate (the handoff forbids it); `npm run build` on its own (the Python test builds a copy of the tree); the foundation check without `--skip-test-citations` (tests of later slices are missing). The red runs of the executor were not repeated.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `reports/foundation-report.md`: the dispatch names it for the entries.
- `Dockerfile`, `.dockerignore`: whether the new module reaches the image.
- D-425 and `tests/quality/eslint-size-rules.mjs`: size of the new functions.
- A search for `static-files`, `D-273`, `sprite-file-content` over the repository: other places that state what changed.

## Working copies

`.runs/review-1/` held the probe and its output; both are copied to `reports/review-1-probe.mjs` and `reports/review-1-probe-out.txt`, and the directory is removed. No worktree or clone made. The copies the Python tests make in the temporary directory are the product's own test tooling.

## Unread material

none

## Searches not found or unclear

none

## Review of the fix - range `c42ebbf1..3c3c9b55`

The first line is the verdict after the fix. The sections above are the review of `c42ebbf1` as it was made.

0 blocking remain. Findings of the findings file:

- **I1 - fixed.** `scripts/png-check.mjs` now walks the rows of every non-empty pass and refuses a filter byte above 4. The two probes of I1 are refused, all 40 sprite files pass, and the test has a refusal case for a plain and for an interlaced picture. The offsets of the walk follow the same blocks as the size check.

New in the fix diff:

- **M3 (Minor).** `scripts/png-check.mjs:3-8`: the header comment lists what the check holds a file to and does not name the filter byte, which the fix added. The comment at the walk itself says it.

The fix diff holds no new Critical or Important finding and nothing made for a test's input. M1 and M2 above stand; they were not to be fixed.

Checks on `3c3c9b55`:

| Check | Result |
|---|---|
| `node reports/review-1-probe.mjs` | filter probes refused; the others as before |
| `checkPng` over every PNG of `assets/sprites/` | 40 pass |
| `npm test -- tests/png-check.test.mjs` | 6 pass, 0 fail |
| `npm test -- tests/invariants/test_sprite_file_content.py` | 2 tests OK |
| `npm test -- tests/invariants/test_node_script_rules.py` | OK, 1 expected failure (the fix report did not rerun it) |
| `npx eslint` and `npx prettier --check` over the two changed files | exit 0 |
| `node tests/quality/eslint-size-rules.mjs` | 0 over a threshold |
| `foundation_check.py --skip-test-citations` | 0 errors |

Read for this review: `.the-way/task-cycle/review/fix.md`, `reports/review-1-findings.md`, the section of the fix in `reports/executor-1-report.md` and the diff of the range. The red run of the fix was not repeated; the probes of I1, accepted on `c42ebbf1`, stand for it. No working copy was made. Unread material: none. Searches not found or unclear: none.

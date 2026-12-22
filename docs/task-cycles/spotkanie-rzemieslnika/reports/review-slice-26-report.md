PASS ead113e356aad7c627b24a3a5d73ae44d667bd77

Slice 26, range 89989e8f..ead113e3. HEAD was the head given; the-way stands on the pinned commit.

## Findings

**Critical:** none. **Important:** none. **Minor:** none.

## Out of scope

1. **`tests/sim/craftsman-run.test.mjs:5` breaks the part map; the full gate will fail on it.** The file imports `../../balance/engine.mjs`, and the part `simulation` does not list `balance-tools` in *Depends on*. `npm test -- tests/invariants/test_cross_part_imports.py` fails: 1 of 10 tests, `test_every_import_of_the_repository_stays_within_the_part_map`. Not from this slice: the import stands at 89989e8f already, came with 3835da9f, and the range touches neither the file, `balance/` nor the part map. By weight it is Important for the whole change, because the request cannot pass the gate until it is mended.

## Verified against the slice's goal

- Strips: the four blobs at HEAD equal `.runs/craftsman-body/` byte for byte. Beyond that, cutting them anew from the pack's `Body_A` sheets with the command `README.md` gives produced files identical to the committed ones, so "cut unchanged", the frame counts and the command in `README.md` hold.
- Files from outside: each strip holds only the chunks IHDR, IDAT and IEND, with no bytes after IEND; sizes 256, 384, 384 and 512 x 64. No metadata is published. A truncated strip in the default directory ends in exit 1 with the file named and the four sheets untouched; a missing one in exit 2 with `usage:`.
- Default and named directory: both work. The named-directory test moves the strips away from the default place, so it cannot pass by reading the default.
- The comparing test fails when it should (mutations below), and its expected value is the committed sheet, not a value the test computes.
- D-539: its sentences, Verification, Rationale and Rejected agree with the code, `README.md` and spec section 9. It keeps that the terms say nothing of handing the pictures on in source form. It has its own commit, first.
- Credit: `README.md` names the four files as the graphics of the pack by Anokolisa, not of this game.
- Trust boundary: `assets/sprite-sources/` is not listed in the part map's *Trust boundary*; spec decision 7 settles that, and its reason (no player gets the files) still holds: `Dockerfile` copies only icons, fonts and sprites.
- Search repeated, by the paths and by the words of the old rule (strips with commit, ignore, repository or pack; "not in this repository"): no sentence left that says the strips stand in no commit.
- Changed tests: the two changed expectations (no argument was a usage error) have their cause in spec section 9.
- The author's own-work check fits the weakest requirement, and its judgment that no behaviour a user sees changes is right: `assets/sprites/` is unchanged in the range.

## Declined to judge

- Whether to publish the pack's frames: decided by the human on 2026-12-22, excluded by the handoff.
- The import in `tests/sim/craftsman-run.test.mjs`: outside the slice, reported above.

## Checks

- `npm test -- tests/craftsman-sprites.test.mjs`: exit 0, 18 pass, 0 skipped.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `npx prettier --check` and `npx eslint` on the two `.mjs`: exit 0 each.
- `npm test -- tests/invariants/test_node_script_rules.py`: OK, 2 tests, 1 expected failure (the invariant is marked violated).
- `npm test -- tests/invariants/test_cross_part_imports.py`: FAILED, 1 of 10, see Out of scope.
- Mutations in a scratch copy (unchanged copy: 18 pass). One pixel changed by one in `craftsman-idle.png`, in `craftsman-death.png` or in `body-run.png`: both comparing tests fail each time. The script ignoring its argument: 4 tests fail.
- Not run: the full gate and `progression` (handoff). The failing first run of the new test is the author's claim, not repeated. No CI result.
- No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `guidelines/testing.md`, `coding.md`, `coding-node-script.md`: rules for the changed script and test.
- `foundations/decisions.md` D-539 and D-271; `environment_facts.md` `pixel-crawler-terms`; `invariants.md` `sprite-file-content` and `sprite-credits`; `part_map.md`: what the strips and D-539 rest on.
- `spec.md`, decisions 1-3, 7-9 and *Foundation entries*: section 9 is named by the handoff, the rest for the trust boundary. `plan.md`: lines a search for the boundary printed. The handoff does not name `plan.md`; only those lines were read.
- `Dockerfile`, `.dockerignore`: whether the strips reach the image.
- The pack's `Body_A` sheets in a worktree of the repository `loop` on this computer: read only, to repeat the cut.

## Working copies

`.runs/review-slice-26/` (scratch copy, then the cut strips): removed.

## Unread material

- `guidelines/testing.md`: the end of the table of permissions of the account server, and the tail of its longest lines (cut at 900 characters), none about sprites or scripts as far as read; the opening of "Flaky tests" was also not displayed.
- D-271: the middle of its *Verification* and the rest of its *Rationale* and *Rejected*.

## Searches not found or unclear

none

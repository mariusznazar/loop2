PASS 32239d8644c8d1e24a2519136e009142090e092b

# Review of slice 14 (ff014613..32239d86)

## Findings

Critical: none. Important: none.

### Minor

1. `tests/sim/carried-fields.test.mjs:349-352` — the comment inside `fieldsOfVersion` still says "only a carrying of version 26 shows that the reader carries a field of that version", though the function now runs for versions 26 and 27. A reader of the test of version 27 is told the reason of the other version. "Only a carrying under the frozen version shows …" holds for both, and for the next one.
2. `tests/sim/carried-fields.test.mjs:371-375` — the new case adds about 81 s to the tests: in my run of the file (250 s in all) the case of version 26 took 79 s and that of version 27 took 81 s. Most of the work is the full documents of the current version (`beside`) carried again under each frozen version. The plan asks for the check, so this is no fault of the slice; every later raise of the version adds the same cost again. Consequence: a longer full run only.

## What was verified

- `DOCUMENT_OF_27` is, character for character, the `DOCUMENT` of `tests/sim/saved-game-fixture.mjs` at `99628910`, and holds no `madeHere`. From that commit to the head only slice 4 and this slice changed `types.ts`, `saved-game.ts`, `data/items.ts` or `data/actions.ts`, and the fixture differs only by the mark, `madeHereCounts`, the counted rope and the version. The documents of 24 to 26 are untouched; only the head comment of the file changed.
- The version is raised once, 27 to 28, as the advisor settled. `origin/main` stands at `72ebd332` with version 26; the merge of `main` has to ask for the number again.
- Neither the shape nor the reader changed. The false sentence above `DOCUMENT` is gone.
- The two files outside *Change* (`saved-game.test.mjs`, `carried-save.test.mjs`) only move numbers of the version, which the *Goal* asks for. The rename of the two titles in `carried-save.test.mjs` is true: they use the current `DOCUMENT`.
- Repeated search for places that name version 27, or 26 as the last carried: the remaining ones (`MAGE_PASSES_OVER_FROM`, `carried-notice.ts:17`, `carried-save.test.mjs:186-188`) name the version from which the rule holds and stay true.
- The tests fail when the behaviour breaks: with `settleCompletion` skipped in `closed-outings.js`, exactly the new test of the solved order fails; with the constant back at 27, two tests of `carried-versions`, one of `saved-game-pieces` and two of `saved-game-spells` fail.
- Trust boundary, 20 crafted versions and 14 crafted marks and counts, each under versions 28 and 27: nothing throws. Only the number 28 loads whole. 24, 26 and 27 are carried; 23 and -28 are too old; 29, 2^53, strings, fractions, NaN, a list, an object, a bigint and an inherited `version` are refused and not carried. The shape of version 27 under the number 28 is refused as `shape` and rescued by the reader. Every carried game passes the strict load and holds no mark.
- The author's own-work check fits the weakest place, and its check catches the failure (above). The author's judgement that a user sees a change (runs and loops end, notice shown) agrees with the code; the cases follow from the task, and the unchecked ones are named.
- No invariant test had its expectation weakened. Tests under `save-version` gained version 27 as a refused one; the fields test under `saved-game-reader` was turned into one function for two versions with the same assertion. No reserved choice is taken.

## Declined to judge

- `foundation_check.py` reports `craftsman-first-maps` with no test citing it: outside this slice, which touches no foundation entry; the author reports the same error on the base.
- The page sending again without stopping after a 409 with a made-up revision (the author's side observation): the saver is not changed here.

## Checks

| Check | Result |
|---|---|
| literal comparison of `DOCUMENT_OF_27` with the fixture at `99628910` | equal, 43143 characters |
| `node .runs/review-slice-14/probe.mjs` (kept as `reports/slice-14-review-probe.mjs`; its imports are relative to a directory two levels under the worktree's root) | exit 0, results above |
| `node --test tests/sim/carried-fields.test.mjs`, in a copy of the built game and the tests | exit not recorded, 4 pass, 0 fail, 4 min 10 s |
| `node --test tests/sim/carried-versions.test.mjs` and `carried-fields.test.mjs` together, unchanged copy | no failing test printed; counts and exit code not captured |
| `carried-versions` with the settlement removed | 1 fail, the expected one |
| `carried-versions`, `saved-game-pieces`, `saved-game-spells` with the constant at 27 | 2, 1 and 2 fail, as expected |
| `python -B .the-way/elements/common/foundation_check.py` | 1 error, `craftsman-first-maps`; exit code not captured (piped) |

Run on the `dist/` present in the worktree, which holds version 28; I did not rebuild it. A run of `saved-game.test.mjs` with the constant at 27 was stopped unfinished after a few minutes, with no result. Not rerun: the author's focused checks through `npm test` (handoff), the full gate, `progression`, the browser (limits). No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/sim/closed-outings.ts`, `carried-outings.ts`, the head of `carried-save.ts`: what the carrying does with an ended run and with the mark.
- `git show origin/main:src/browser/sim/saved-game.ts` after `git fetch`: the version on `main`.

## Working copies

`.runs/review-slice-14/` of the worktree (the fixture at `99628910`, the probe, a copy of `dist/browser` and `tests/sim`), removed. No git worktree was made.

## Unread material

none (`spec.md` and `plan.md` only by the passages the handoff carries)

## Searches not found or unclear

none

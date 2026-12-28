# Slice 26 — report

**Status:** done with concerns

## Concerns

1. **The `sweep` files are not identical; the only difference is the key `lantern: 0`.** All 60 files differ.
   The paths that differ are `results.#.taken.lantern`, `results.#.backpack.lantern` (60 files, 30000 values
   each) and `summary.backpackAtSolve.lantern` (53 files), absent on the base and `0` on the change.
   Cause: the count records of a map run now carry one entry for the new item. With every `lantern: 0`
   dropped from the new side, 60 of 60 files are equal as text (`slice-26-proof/nolantern.mjs`). The base
   side holds 14880 solved runs, so the comparison is of real runs. No code was changed for it: it is no
   change of an outcome, and it does not arise in `craftwork.mjs` or `extraction-stock.mjs`.
2. **Unreachable today, for the task that teaches the instrument the cook.** A program of the craftsman
   that named a lantern in its gear or list „Zabierz” would make `existsOnMap` throw
   `no map of the data meets the archetype elementalMage`: the lantern is the first thing with a recipe
   that the mage alone makes, and no map's figure meets the mage. The lantern is also a „craftsman's thing”
   by `isCraftsmanThing`, so the instrument would make it from a stock. No reference program names it (a new
   test holds that for the craftsman's programs).
3. `givenTo` would give the cook one stone for a flint it does not use (D-560). Nothing measures with the
   cook. The comment above the function now says so; the code is unchanged.

## Commits and files

`23dd6075e` test: :white_check_mark: hold the cook and the lantern in the tests of the balance instrument

| File | Added | Removed |
|---|---|---|
| `balance/craftwork.mjs` (comments only) | 6 | 5 |
| `tests/balance/craftsman-start.test.mjs` | 25 | 24 |
| `tests/balance/craftwork.test.mjs` | 57 | 3 |
| `tests/balance/extraction-stock.test.mjs` | 26 | 1 |

`balance/extraction-stock.mjs` is unchanged.

## Checks

- `npm test -- tests/balance/<f>.test.mjs`, through `heavy.py`, one after another, each exit 0:
  `craftwork` 34/34, `extraction-stock` 15/15, `craftsman-start` 3/3, `engine` 11/11,
  `measured-archetype` 12/12, `progression-archetype` 15/15.
- `python -B .the-way/elements/common/foundation_check.py` after `git add`: 0 errors.
- `node_modules/.bin/prettier --write` and `node_modules/.bin/eslint` on the four files: no finding.
- Proof, `bash .runs/executor-26/proof.sh` through `heavy.py`: exit 0 on both sides. A first attempt exited 1
  before measuring, because the base checkout had no `node_modules` of its own and `scripts/build.mjs`
  needs it; `npm ci` was added.
  - `sweep` of all 60 reference programs, seeds 1-500, same flags on both sides (`flags.json`, `cmp` exit 0;
    `slopeFlintCamp` with the craftsman overlay): 0 programs failed; `cmp` differs for 60 of 60, concern 1.
  - `progression --maps forestDeep,slope --tuning-seeds 1-100 --jobs 4`: `diff` of the two outputs exit 0,
    the whole files identical (mage on both maps, craftsman on Zbocze, best share 25 %). 149 s base, 212 s new.
- Not run: `npm test` whole (CI is the gate). No invariant test was written or changed.
- No check ran longer than 15 minutes.

The new tests pass on the code as it stands, since no behaviour of the instrument was to change; none was
written to fail first.

## Own-work check

Requirement most at risk: „a map without a program of the cook is not measured with one”. Check: the guard
`isOwn(each) &&` in `extractionSourcesOf` removed for one run of `extraction-stock.test.mjs`: exit 1, 14 pass,
1 fail („the ore of the game's maps is asked of the craftsman's measurements alone…”). Restored with
`git checkout --`; the tree was clean after.

## Choices

- **Base of the proof is `e3bcef95`, the task's base, not this slice's base `ee349270a`.** Rejected: the
  slice's base, which already holds the cook and the lantern and, with no code change in the slice, would
  compare a thing with itself. Cost if wrong: none, the stricter side was taken. `balance/`, `tests/balance/`
  and `tests/sim/reference-programs.mjs` were equal at both before this slice.
- **The `sweep` difference is returned, not removed.** Rejected: dropping zero counts in `engine.mjs`, which
  the slice's Goal does not let change and which would alter the form of every earlier result.
- **The test of the measured archetypes stands in `craftwork.test.mjs`** and reads `charactersOf` of
  `balance/counted-programs.mjs`. Rejected: `progression-archetype.test.mjs`, outside *Change*.
- **Two comments of `craftwork.mjs` corrected**, since the lantern and the cook made them false. Rejected:
  leaving the file untouched under „code changes only where a comparison shows a difference”; no code changed.
- The test name „…for the mage alone” was no longer true with the cook in the data; it now reads „for the mage
  and the cook” and asserts both. The cause lies in the requirement (a third archetype).

## Walk

The change alters no behaviour a user sees in the running product: comments of the instrument and tests only.

## Reach beyond the dispatch

- `src/browser/sim/data/archetypes.ts`, `items.ts` (the lantern), `skills.ts` (by search): what the cook and
  the lantern are.
- `balance/character.mjs`, `counted-programs.mjs`, `progression.mjs`, `cli.mjs`, `threads.mjs` (parts):
  where the instrument meets an archetype, and the flags of the measurement.
- `foundations/decisions.md` D-479: the sentence a test quotes.
- `.runs/heavy/heavy.py` (head): how the queue runs.

## Working copies

`.runs/executor-26/` in the task worktree: the base checkout `.runs/executor-26/base` (a git worktree with its
own `npm ci`), the outputs and the scripts. The worktree was removed with `git worktree remove --force` and
`git worktree prune`, then the directory. Kept in `reports/slice-26-proof/`: `proof.sh`, `proof.mjs`,
`proof.log`, `flags.json`, `diff.mjs`, `nolantern.mjs`, `progression-base.md`, `progression-new.md`. The
`sweep` outputs are not kept; `proof.sh` makes them again.

## Other places that state what changed

Searched tracked files (without `.the-way`), across line breaks, for „both archetypes”, „two archetypes”,
„the only thing given”, „lights with a flint”, „craftsman alone makes” and their Polish forms.

- Changed: `balance/craftwork.mjs`, the comments of `isCraftsmanThing` and `givenTo`.
- Named only, outside *Change*, wording from when there were two archetypes: `src/browser/sim/data/skills.ts:107`
  and `tests/sim/skills.test.mjs:863-866` („the trees both archetypes hold”);
  `tests/view/scene-clothes.test.mjs:2` („for both archetypes”).
- Left: the quotations of D-477, D-982 and D-563 in tests; `tests/sim/archetype-reason.test.mjs:114`,
  `tests/view/archetype-choice.test.mjs:103`, `tests/view/furnace-tree.test.mjs:128` and
  `tests/view/scene-pictures.test.mjs:158`, which speak of a case with two archetypes.
- No code was taken over.

**Unread material:** none.

**Searches not found or unclear:** The Goal's „the lantern is no thing a program of the craftsman asks the
stock for” could mean a fact of the reference programs or that the instrument should leave a named lantern
out. It was read as the first, since the second needs a code change that no comparison calls for
(concern 2). The Goal's „identical files” does not allow for the zero count a new item adds to every record
(concern 1).

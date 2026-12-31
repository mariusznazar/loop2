# Slice 14 — the tests of the balance instrument and of the catch-up hold the new fight

## Status

done

## Files and commit

Commit `9bbf321ea` on `task/walka-z-zapowiedzia` (base `99ab1b304`). No code of the product changed.

| File | +/- |
|---|---|
| `tests/balance/agreement.test.mjs` | 20 / 7 |
| `tests/sim/catch-up.test.mjs` | 1 / 1 |
| `tests/balance/pieces.test.mjs` | unchanged: it passes at the head of the slice, its precondition of a strike with a club included |

## Seen failing first (head of the slice)

- `heavy.py -- node --test --test-concurrency=2 tests/balance/agreement.test.mjs tests/balance/pieces.test.mjs`: 31 cases, 28 pass, 3 fail, all in `agreement.test.mjs`:
  - DRESSING precondition, "it crafted": on seed 1 an attack kills the character (the program has no rule of combat);
  - bandages precondition, "seed 6 dressed": seed 6 solves the map and never dresses;
  - two pieces on Las — jar: the hand ends with the new piece (10 / 17) worn above 5, since a long fight broke the worn one.
- `tests/sim/catch-up.test.mjs:530`: the old quotation of D-140, reported by the foundation check. The test itself was not run before the change; only its comment line changed.

## What changed

- DRESSING precondition: seed 3 instead of 1 (crafts and dresses).
- Bandages precondition: ten seeds 1-5 and 7-11 instead of 1-10. Seed 6 has no dressing; `pressed > 0` stays.
- Two pieces on Las — jar: the old assertion took every hand with wear above 5 to be the worn piece. Now every piece held at an end has the numbers of one of the two pieces, told apart by damage, and the precondition asks that some run ends with the worn piece (14 / 23) worn further. The piece numbers of the input are unchanged.
- `catch-up.test.mjs`: the `decision: D-140` line quotes "A creature acts by its fixed sequence of moves (D-1240), and an attack interrupts the action under way, which is lost."

## Checks

| Command | Result |
|---|---|
| `heavy.py -- npm run build` | exit 0 |
| `heavy.py -- node --test --test-concurrency=2` with the ten files of *Checks* | exit 0; 206 of 206 pass; 331 s |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1; 44 errors, only in `tests/sim/saved-game-spells.test.mjs` and `tests/view/*` (files of later slices); none in the files of this slice |
| `npx prettier --check`, `npx eslint` on the two changed files | exit 0, exit 0 |

Free memory before the build and the test runs: 12.6 to 12.7 GB. Not run: `tests/quality`, `tests/invariants`, the full gate (CI on the request).

## Own-work check

Requirement: the preconditions hold with the fight of Slice 9, without weakening what the file checks. The likeliest gap is the changed assertion of the two pieces: it still fails on a held piece whose numbers are neither input piece's, and on no run striking with the worn piece; the equality of game and instrument per seed (`agrees`) is unchanged. All 31 cases of the two balance files pass (inside the run of 206).

Walk: none. The change touches tests only and alters no behaviour a user sees.

## Choices

- Seeds changed, programs and numbers kept. Rejected: a fight rule in DRESSING (changes what the program is for). Cost if wrong: a later tuning of numbers moves these seeds again.
- A listed set of ten seeds rather than a shorter contiguous range (7-12), to keep the number of seeds.
- Worn piece: assertion rewritten. Rejected: more `blows` on the worn input (above the range a club is made with). Cost if wrong: the case no longer asserts that every hand with wear above 5 is the worn piece, which the new fight makes false.

## Other places that state what changed

Searched: the old quotation of D-140 is reported by the foundation check only at `catch-up.test.mjs:530`, now changed. The seeds and the piece assertion are stated nowhere else.

Named, not changed (stale since Slices 9 and 39, not altered by this slice, and the Goal says what `catch-up.test.mjs` checks does not change): `tests/sim/catch-up.test.mjs:47-52` and `:156-160` and the title at `:529` speak of the wolf of Las — głębiej with a 0.01 chance; Las — głębiej now has the fox and another chance. The case passes.

## Problems observed

- `.claude/skills/loop2-balance/SKILL.md` was read at the lines given only; nothing in it was needed.

## Reaches beyond the dispatch

- `tests/sim/reference-programs.mjs` (search and passages of `forestDeepBest`, `forestBandages`, `ravineClub`) and `src/browser/sim/data/items.ts` (search for the club's ranges): to pick seeds and to judge a larger `blows`.
- `reports/executor-9-report.md`, whole: for the numbers of Slice 9. The handoff does not name it.
- `foundations/decisions.md`, D-140 and the head of D-141: for the sentence quoted.

## Unread material

none

## Searches not found or unclear

The plan expects `pieces.test.mjs` to need the change too; at the head of the slice it passes.

## Working copies

`.runs/executor-14/` (probe scripts, an edit script, logs): removed. No git worktree was made.

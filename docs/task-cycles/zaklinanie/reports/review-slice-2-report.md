PASS 8fc223c31cbafd335a5693a78610a5a3a21b2b15

# Review of slice 2 — a piece of an item carries an enchantment

Range `18d73549..8fc223c3`, one commit; `git rev-parse HEAD` was the head given.

Blocking: 0. Minor: 1. Out of scope: 0.

## Critical

None.

## Important

None.

## Minor

1. **`foundations/decisions.md`, D-471, *Verification*: "No test holds yet the enchantment at the piece."** The change makes this untrue: `tests/sim/enchanted-piece.test.mjs` ("two pieces that differ by the enchantment alone are different pieces", with a `decision: D-471` line, and the copy, run-end, load and reader cases) now holds it. A reader would take the part as unprotected. The binding sentences of D-471 agree with the code, so this is a stale statement on coverage only. The executor reported it and wrote no entry; the return step, or whoever records entries in this cycle, should correct it. The same holds more weakly for D-791, whose *Verification* names only an agent's comparison while the tests now hold two of its sentences (no enchantment on a shield, tool or counted item; the three mendings leaving it).

## What was checked against the requirements

- **Data file**: `ENCHANTMENTS` holds flame 4, ember 5 for 4 turns, frost 1, warmth 60 with 0.1 a minute, and imports nothing. A probe over all items: the three weapon powers go into club, stoneKnife, spear and fangKnife only; warmth into fiberCap, fiberTunic, fiberLeggings, leatherTunic and furTunic only. The stick, counted, takes none.
- **Copy and comparison**: `copyPiece` makes an object of its own; `samePiece` compares both keys, also against a piece with none. Its callers (`teamAtRunEnd`, the pick from the chest, `chest-grid.tsx`) gain the right distinction.
- **Paths that build a piece anew**: `drawPiece` and `pieceOfKind` (new pieces, rightly unenchanted), `piece` in the load. Every other path spreads or copies the piece (`lessWorn`, `wornOnce`, `withoutMadeMark`, the moves to and from chest, slot and backpack), so the field stays.
- **Strict load (trust boundary)**: every place that reads a piece goes through `piece`, `runPiece` included; the key is taken by `Object.hasOwn`, the inner object by `fields`, the kind by an own key. `madeHere` stays foreign outside a map run, also beside an enchantment. No upper bound of `value`: D-213 and D-386 ask for none.
- **Reader**: `carriedPiece` passes the field on; a wrong one loses that piece alone, the wear fallback included. The gear of a map run or loop that ends at the carrying goes through the same function.
- **Version**: 30, raised by slice 1 for the whole task and not again, as the plan gives.
- **Guidelines**: both files say what the code does; the search for "the only optional key" and for "kind, numbers and wear" found no other place left untrue by the change.
- **Walk**: the executor made none, since no player can enchant yet. Agreed: no screen or behaviour changes.
- **Own-work check**: its choice, the gear of a map run that ends at the carrying, fits a weak place, and its test fails when the reader drops the field.
- No reserved choice, no code made for a test's input, no changed invariant test beyond the enriched full document, no screenshot in the range.

## Declined to judge

- The powers acting in combat and in a map run, the enchanting itself, and the words a player reads: later slices of the plan.
- The 27 quotation errors of the foundation check: they cite D-306, D-337 and D-495 in tests this slice does not touch.

## Checks run

- `npm test -- tests/sim/<file>.test.mjs`, each exit 0: `enchanted-piece` (8), `saved-game` (84), `saved-game-pieces` (25), `carried-fields` (6), `carried-team` (28), `pieces` (23), `pieces-transfer` (9), `mending` (25), `carried-save` (51), `made-here-kept` (12).
- `npm run typecheck` through `heavy.py`: exit 0.
- Prettier `--check` and ESLint on the changed TS/JS files: exit 0 both.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: **exit 1**, 27 errors, all "the quotation stands in no binding sentence" (13 of D-337, 11 of D-495, 3 of D-306); none names a file of this slice. That the base gives the same output is the executor's claim; I did not run the base.
- Crafted input, `reports/review-slice-2-probe.mjs` (put it in a directory directly under `.runs/` of the built worktree, then `node .runs/<dir>/probe.mjs`): exit 0. 18 bad values (an own `__proto__`, `constructor`, `toString`, a list as kind, `1e400`, `-0`, booleans, null, a 100 000-character text, a list nested 3000 deep and others) at 5 places: the load refused each as `shape`, and the reader, over versions 24, 29 and 30 (270 runs), threw nothing and gave a game the load accepts. A deeply frozen document loads, sharing no enchantment object with the state.
- Breaks made in a copy of the built modules, against `enchanted-piece` and `saved-game-pieces`: unbroken copy exit 0; each of 10 breaks exit 1 with an expected case failing: copy sharing the object, `samePiece` ignoring the kind, and ignoring the value, a power on any thing, value from 0, the load dropping the field, the keys of a map run's piece without it, the reader dropping it, mending dropping it, a unit of wear dropping it.

Not run or not finished:

- `tests/quality/test_function_and_file_size.py`: stopped after 2 minutes in the queue of `heavy.py`, unverified. In its place ESLint's two size rules at 800 and 80 lines on the changed files: over them stand only `saved-game.ts` (2023 lines, the file the size rules name as an exception, with `plainMapRun` and `game`, which this change does not touch) and `saved-game-fixture.mjs` (long before the change).
- `npm test` whole and the other tests of `tests/quality`: left to the cycle, as the method and the limits of this computer give.
- Mutation testing with Stryker: belongs to the review of the whole change.

No check command ran longer than 15 minutes by itself; the typecheck waited 816 s in the queue of `heavy.py`.

## Reaches beyond the dispatch

- `src/browser/sim/carried-save.ts`, `carried-outings.ts`, `closed-outings.ts`, `spells.ts`, `judging.ts`, `judging-record.ts`, `document-checks.ts`, `data/items.ts`, `src/browser/view/judging-cache.ts`, by range: whether another path builds, compares or keeps a piece.
- D-472, read between D-471 and D-473.
- `foundations/glossary.md`, `enchantment`, whole: named by row 28.

## Working copies

`.runs/review-slice-2/` (logs, the probe, a copy of `dist/browser` and `tests/sim` for the breaks): removed. No git worktree was made. The probe is kept beside this report.

## Unread material

- `src/browser/sim/saved-game.ts` and `tests/sim/saved-game-fixture.mjs`: read around the places the slice touches, not whole.
- Otherwise none.

## Searches not found or unclear

none

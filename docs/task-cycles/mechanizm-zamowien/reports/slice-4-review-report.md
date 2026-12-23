PASS f78dae27db07299e33bf4ff0cba744b0bfc0a689

# Review of slice 4 (99628910..f78dae27)

## Findings

### Critical

None.

### Important

None.

### Minor

1. **The saved-game guideline does not name the new agreement or the optional key.** `guidelines/coding-saved-game.md:91-105` and `:161-180`.
   - What is wrong: the rule "Odmowa zamiast wyjątku" lists the agreements between fields of one document that the load checks, and the later passage lists what the load reads of a piece. Neither mentions that `madeHereCounts` may not exceed the backpack of the same run, that its keys are counted items only, or that a piece of a map run alone may carry `madeHere: true`. The same rule says "każdy klucz obecny i żaden obcy", and `madeHere` is now a key that may be absent.
   - Why it matters: an author who follows the text alone could take the optional key for a fault, or miss the check. No sentence there forbids what the code does; D-213, D-469 and the spec's decision 10 settle it.
   - Evidence: `runPiece` and `madeHereCounts` in `src/browser/sim/saved-game.ts:755-770` and `:1315-1332`, against the passages above. A search of `plan.md` finds the guideline only under *Read*, in slices 4 and 14, never under *Change*, so no slice corrects it as planned.

2. **The sentence above `DOCUMENT` becomes false in slice 14.** `tests/sim/saved-game-fixture.mjs:57-58`.
   - What is wrong: "the document was rewritten without raising the version" is right now, and the guideline asks for it. Slice 14 raises the version, and its goal does not mention this comment.
   - Why it matters: left there, it would tell the next author that the exception still applies to a document whose version was raised.
   - Evidence: slice 14 of `plan.md`, its *Goal*. Nothing to change in this slice; slice 14 should remove the sentence.

## What was judged

- **Task and spec.** The type of the mark, the required and initially empty counts, the four places that admit the mark, the refusal at the chest and at a character's gear, the bounds of the counts, no question about what the map asks for, no code in the reader, and the version left at 27 all match decisions 4, 5 and 10 and the slice's goal. The raise of the version is planned as slice 14.
- **Version without a raise.** The guideline allows it only while no save of the current version exists on a server. `origin/main`, as fetched in this clone, holds `SAVED_GAME_VERSION = 26`, which agrees with the claim. I did not check the server.
- **Trust boundary.** `runPiece` reads own keys only through `fields`, which refuses accessors and foreign keys. `madeHereCounts` reads through `entries` and `oneOf`, so `__proto__`, `constructor` and symbol keys are refused. The probe below shows no throw and no refusal of a game the reader made.
- **Copies.** `copyPiece` spreads all keys, so the mark survives into the combat result and back. The loaded and the saved counts are new objects.
- **The reader.** `carriedPiece` in `src/browser/sim/carried-team.ts` builds a piece from `kind`, `numbers` and `wear` alone, so the mark cannot pass.
- **Tests.** Expected values are written by hand. The refusal tests start from a document that another test shows loading, so a refusal comes from the edited value. The precondition for the character's gear is asserted. No product code is made for a test's input.
- **Invariant tests.** No existing invariant test was weakened. `tests/sim/carried-fields.test.mjs` gained rows and one table name. New tests for `save-version` and `saved-game-reader` stand in `tests/sim/saved-game-made-here.test.mjs`.
- **Author's own-work check.** It names the right weak point: the mark reaching the chest or a character's gear. The game side the author flags (`movedToChest`, `teamAtRunEnd`) is slice 8 of the plan, so it is no finding here.
- **Author's walk.** Its judgment that a user sees no change is right: nothing sets either field.
- **Reserved choices.** None taken.
- **Search for other places, repeated.** "entry cap" and "numbers and wear" over `src`, `guidelines`, `balance`, `.claude`, `tests` and the glossary: the other hits stay true. `src/browser/sim/judging.ts:48` already names the list of D-187.

## Declined to judge

- A completed run would today copy a marked piece into the chest, and the load would then refuse the save: out of scope, slice 8 takes the mark off and nothing sets it before slice 5.

## Checks

- `npm test -- tests/sim/saved-game-made-here.test.mjs`: exit 0, 8 of 8.
- `node .runs/review-slice-4/probe.mjs`, on the build of the head: exit 0. It edited `DOCUMENT` of `tests/sim/saved-game-fixture.mjs`, in the manual run and in `loops[2]`, and gave each result to `loadSavedGame` and to `carriedSave`:

| Edit, in each of the two runs | Load | Reader |
|---|---|---|
| none | ok | carried, result loads |
| the mark as a throwing accessor, inherited, or `undefined` | shape | carried, result loads |
| a marked piece with a foreign key, or an own `__proto__` | shape | carried, result loads |
| counts with the key `__proto__`, `constructor` or a symbol, or `rope` as a throwing accessor | shape | carried, result loads |
| `rope` as NaN, Infinity, -1, 1e300, null, `{}`, `[1]` | shape | carried, result loads |
| `madeHereCounts` inside the last combat's result | shape | carried, result loads |
| 2 berries held and 2 counted, an item no map asks for | ok | carried, result loads |

  It also showed that the document, the loaded state and the saved copy share no counts object.
- Not rerun, taken from the author's report: the other seven test files, the mutations, prettier, eslint, the size test and `foundation_check.py`. The author reports `foundation_check.py` at exit 1 with one error, `craftsman-first-maps` cited by no test, the same on the base; I did not verify that.
- Not run: the full gate, `tests/view/`, `tests/balance/`, `progression`, a browser (limits of the handoff). No test file outside `tests/sim/` holds a hand-written map run (searched by `pieceRandom`).

No check ran longer than 15 minutes.

## Reach beyond the dispatch

- `plan.md`, slices 5 to 9 and 14: to see whether the mark in the chest, the raise of the version and the guideline are handled later.
- `src/browser/sim/character.ts` (`copyPiece`) and `src/browser/sim/gear.ts:380-400`: whether the mark survives copies, and what `samePiece` compares.
- `SAVED_GAME_VERSION` on `origin/main`: the claim that no server holds version 27.

## Working copies

`.runs/review-slice-4/` held `probe.mjs` alone; removed. No worktree was made.

## Unread material

- The named ranges of `tests/sim/saved-game-fixture.mjs` were read through the diff, not whole.
- `guidelines/testing.md` was read by the ranges the dispatch names, not whole.

## Searches not found or unclear

None.

# Slice 4 — version 45 of the saved game

**Status:** done

## Commit and files

`1c58db2b7` feat: :sparkles: raise the saved game to version 45 for the variables of functions

| File | + | - |
| --- | --- | --- |
| `src/browser/sim/saved-game.ts` | 1 | 1 |
| `tests/sim/carried-document-44.mjs` (new) | 2195 | 0 |
| `tests/sim/saved-game-fixture.mjs` | 97 | 19 |
| `tests/sim/saved-game-functions.test.mjs` | 14 | 9 |
| `tests/sim/saved-game.test.mjs` | 7 | 3 |
| `tests/sim/saved-game-spells.test.mjs` | 3 | 3 |
| `tests/sim/saved-game-pieces.test.mjs` | 2 | 2 |
| `tests/sim/saved-game-dish.test.mjs` | 1 | 1 |

- `origin/main` held version 44 (fetched in this slice), so the number is 45.
- `DOCUMENT_OF_44` is the `DOCUMENT` of commit `4902ef621`, cut out by script, before any edit of the fixture.
- `saved-game-functions.test.mjs`, `saved-game.test.mjs` and `saved-game-dish.test.mjs` are outside *Change*. The first is in *Checks*; all three write the current version or stand on `DOCUMENT`, so the *Goal* asks for their change.

## What `DOCUMENT` now holds

- Function 2 (list, copy, base): a thing variable and a number variable (`satietyBelow`), marks in its joined condition and its action. Function 5 (list): a number variable (`campfireLeftBelow`) and a thing variable, a mark in its single condition and in its action.
- Every use has values (list programs, camp program, copy program, base program); the second use of function 2 in each holds `{ gone: "tłuk" }`.
- The first rule of function 2 in the copy and in its base was a single condition and is now a joined one (the same `satietyBelow` plus `itemBelow berry`), so that the copy and the base hold a joined mark too. Consequence: copy and base hold no mark in a single condition; only the list does (function 5). The base rule now equals the list's rule, the copy differs in the number 20.

## Changed invariant tests (cause: the *Goal* changes the document)

In `saved-game-functions.test.mjs`:
- Two preconditions asserted uses with no values (`[use(2), use(2)]`, `use(5)`); they now assert the function numbers.
- In "a rule uses only a function that is there and of its program's kind", three cases ("a camp function in a map program", "a map function in a camp program", "a use in the program of an earning loop") changed only the number or wrote a bare use. With values in the document they would be refused for the values, not for the function. They now write a whole use with values that fit the function used.
- Seen failing once: with `|| used.kind !== programKind` removed from `src/browser/sim/program-check.ts:639`, `npm run build` exit 0, `node --test --test-name-pattern="a rule uses only a function" tests/sim/saved-game-functions.test.mjs` exit 1 ("a camp function in a map program"). Code restored with `git checkout`; the same test passes in the final run.

## Checks

| Command | Exit |
| --- | --- |
| `npm run build` | 0 |
| first run: `node --test --test-concurrency=2` on `saved-game-pieces`, `saved-game-spells`, `saved-game-functions`, `saved-game`, `saved-game-dish` | 1 (180 pass, 2 fail: the two preconditions above) |
| the same, final state of the files | 0 (182 pass, 0 fail) |
| `python -B .the-way/elements/common/foundation_check.py` | 0 |
| `npx eslint` on the changed fixture, tests and `saved-game.ts` | 0 |
| `npx prettier --check` on the eight changed files | 0 |
| `npx prettier --check tests/sim/*.mjs …` | 1 ("The command line is too long", no check ran; replaced by the line above) |

Not run: the full gate, and every other test file.

## Own-work check

Requirement most likely missed: the *Goal*'s "in the list, the copy and its base". A probe over `DOCUMENT` listed, for each of the three, the variable kinds, mark places and values. Its first run (before the joined condition in copy and base) showed no joined mark in either; after the fix all three hold both variable kinds, a joined mark, an action mark, values and a gone value; a single-condition mark stands in the list only (see above).

## Tests that may be red and were not run

Announced by the *Goal* for Slice 5, not run: `carried-fields-versions.test.mjs`, `carried-versions.test.mjs`, `carried-fields-43.test.mjs`.

Other test files read the current documents and were not run (not in *Checks*, not changed): `carried-fields.test.mjs`, `carried-functions.test.mjs`, `carried-save.test.mjs`, `carried-waiting-loop.test.mjs`, the `carried-sweep-*` files, `enchanted-piece.test.mjs`, `furnace-walk.test.mjs`, `saved-game-{camp,extracted-here,fed,made-here,meal,waiting}.test.mjs` and the other `carried-fields-<version>` files through `carried-fields-fixture.mjs`. Guess, not verified: the reader tests among them may fail until the reader carries variables (Slice 5); the `saved-game-*` ones should pass, since a search found no other test that writes a use or a function into `DOCUMENT`.

## Other places that state what changed

Searched `\b44\b`, `_44`, `document-44`, "version 44" and "wersja 44" over tracked files (without `.the-way`, assets and JSON). The places stating 44 as the current version were `saved-game.ts` and the five `saved-game*.test.mjs` files and the fixture; all changed. Comment in `carried-document-43.mjs` names version 44 as history and stays. No foundation or guideline file states the number. No code was taken over (the frozen document is repeated on purpose, as each earlier version's).

## Choices

- `carried-document-44.mjs` as its own file, like `carried-document-43.mjs`; the other way, adding it to `carried-documents.mjs`, is not what the plan asks.
- Joined condition in copy and base instead of a second rule in function 2: a second rule would change the composed rule numbers, the counts and faults of the document. Cost if wrong: one condition of the fixture.

## Unread material

The passages given were read; `tests/sim/carried-document-43.mjs` only its first lines, `tests/sim/saved-game-fixture.mjs`, `saved-game.test.mjs`, `saved-game-pieces.test.mjs` and `saved-game-spells.test.mjs` only around the places changed (changed by search, not read whole), and `saved-game.ts` around the two ranges of the plan.

## Reaches beyond the dispatch

- `tests/sim/saved-game-functions.test.mjs` and `src/browser/sim/variable-check.ts`: to see how the load reads variables and which tests stand on `DOCUMENT`.
- `src/browser/sim/program-check.ts:639`: to break the kind check for the failing run.
- `scripts.md` and `git.md` of the user's rules, asked for by a hook.

## Working copies

`.runs/executor-4/` (scripts that cut and edited the fixture, the probe, logs) — removed.

## Searches not found or unclear

none

# Report — executor of slice 5: a tool without a shortening and a number that is fixed

## Status

done

## Commits and files

`cab538e1` feat: let the data give a tool no shortening and mark a number of a piece as fixed

| File | Added | Removed |
| --- | --- | --- |
| `src/browser/sim/pieces.ts` | 37 | 20 |
| `src/browser/sim/tools.ts` | 10 | 4 |
| `src/browser/sim/data/items.ts` | 14 | 6 |
| `src/browser/sim/saved-game.ts` (comment only) | 2 | 1 |
| `tests/sim/pieces.test.mjs` | 143 | 0 |
| `tests/sim/saved-game-pieces.test.mjs` | 34 | 2 |
| `guidelines/coding-saved-game.md` | 2 | 1 |

What the code does now:

- The mark of fixed is the value `"fixed"` in a row's `drawn` (`NumberRule = NumberDraw | "fixed"`).
- `tool.shortening` is optional. A tool without it has `uses` alone as the names of its numbers, so the strict load asks for exactly `uses`.
- A fixed number takes no step of the generator, and gets no bonus of a level, no `pieceNumber` branch and no blows of „Mocne wiązanie”.
- `toolShortening` gives 0 for a piece with no shortening.
- No item of the game uses either yet; the saved-game version is not raised by this slice.

## Checks

| Command | Exit | When |
| --- | --- | --- |
| `npm test -- tests/sim/pieces.test.mjs` | 1 (6 fail, 23 pass) | tests written, code unchanged |
| `npm test -- tests/sim/saved-game-pieces.test.mjs` (the `save-version` test) | 1 (1 fail, 26 pass) | tests written, code unchanged |
| `npm test -- tests/sim/pieces.test.mjs` | 0 (29 pass) | with the code |
| `npm test -- tests/sim/saved-game-pieces.test.mjs` | 0 (27 pass) | with the code |
| `node --test --test-concurrency=2` on `tests/sim/{hatchet,hatchet-gathering,flint,data,skills,pieces-run,piece-wear}`, `tests/balance/craftwork`, `tests/view/{gear-words,knowledge-facts}` `.test.mjs`, through the heavy queue | 0 (210 pass) | with the code |
| `npm test -- tests/quality/test_function_and_file_size.py`, through the heavy queue | 0 (2 pass) | with the code |
| `npx eslint` on `pieces.ts`, `tools.ts` and the two test files | 0 | with the code |
| `npx prettier --write` on the six changed TS and JS files | all "unchanged" | with the code |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors | before and after the commit |

The foundation check prints one listed line that this slice did not cause: `foundations/invariants.md:1027`, `trip-plan-progress` reads `test` and its sentence is changed by this change while `tests/sim/trip.test.mjs` is unchanged. The request has to name it.

Not run: the full suite and the mutation tool (not this stage's).

## Own-work check

Requirement most likely unmet: "neither the maker's level nor a branch raises" a fixed number. „Mocne wiązanie” reaches blows by a path of its own, apart from the `pieceNumber` branches, so skipping only the latter would have missed it. Check: the test "„Mocne wiązanie” adds no blows to a bound weapon whose blows are fixed". It failed before the change and passes after it.

## Walk

The change alters no behaviour a user sees: no item of the game gives a fixed number or leaves out a shortening until slice 6.

## Other places that state what changed

Searched, over the files git lists without `.the-way` and `assets`: "two numbers of a tool", "numbers of a/the tool", "each number its/the", "draws each number", "steps of the generator", "shortening and uses", "liczby, które jego rodzaj"; and in `src`, `balance`, `scripts` the readers of `shortening`, `drawn`, `pieceOfKind`, `pieceNumberNames`, `.tool`.

Changed, inside *Change*: the comments of `pieces.ts`, `data/items.ts`, `tools.ts`, `saved-game.ts` (`PIECE_NUMBER_BOUNDS`) and `guidelines/coding-saved-game.md`.

Named only, outside *Change*:

- `foundations/decisions.md`, D-472, *Verification* (about lines 15642-15657): "No invariant and no test checks that a fixed number is drawn by nothing and moved by neither level nor branch, or that no shortening is drawn for a tool whose data give none." This is no longer true: `tests/sim/pieces.test.mjs` and `tests/sim/saved-game-pieces.test.mjs` now hold both sentences with `decision:` lines. The foundation check does not report it.
- `tests/sim/data.test.mjs:1315` "every kind kept piece by piece draws each number of its row from an interval…": it asks every `tool` row for both `shortening` and `uses`, and every number of `drawn` for a `width` and a `bonus`. It passes today and will fail on the pickaxe and the whetstone of slice 6, whose *Change* should hold it.

The readers in `src/browser/view/gear-lines.ts` and `knowledge-facts.ts` already read a missing shortening as 0 (commit `8576dadd`). No code was taken over from elsewhere.

## Reaches beyond the dispatch

- `src/browser/sim/skills.ts` (`pieceNumberBonusOf`, by search), to see how branches reach a number.
- `src/browser/sim/data/branches-of-making.ts` and `data/skills.ts` (`toolCrafting`), for the branch „Wytrzymałe narzędzia” and the pairs a made-up tool needs.
- `src/browser/view/gear-lines.ts`, `knowledge-facts.ts` (by search and the last commit) and `balance/` (by search), for other readers of a shortening.
- `tests/sim/data.test.mjs:1310-1360`, for the test of the draws on the real rows.
- `.the-way/elements/decisions/template.md` (by search), for the `decision:` line.

## Working copies

`.runs/executor-5/` of the worktree held two edit scripts and the test logs. No worktree or clone was made. The directory is removed.

## Unread material

- `src/browser/sim/saved-game.ts`: changed (a comment) after reading lines 640-940 only, not the whole file.
- `tests/sim/saved-game-pieces.test.mjs`: read lines 1-140 and 735-1011 and the list of test names, not the whole file.

## Searches not found or unclear

none

## Choices

| Choice | Rejected | Cost if wrong |
| --- | --- | --- |
| The mark of fixed is the value `"fixed"` in `drawn`, so "both a draw and the mark" cannot be written and "neither" is caught by the existing fault of a row | a second property `fixed: [names]` beside `drawn`, with its own check against "both" | a change of the row type and of the rows slice 6 writes |
| Only `shortening` may be left out of a kind's numbers | any number of any kind may be left out when the row lacks it | a later optional number needs one more condition in `rowOfKind` |

No existing invariant test was changed in what it asserts; `withAxe` in `saved-game-pieces.test.mjs` gained an optional row argument.

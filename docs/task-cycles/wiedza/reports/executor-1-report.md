# Report of executor 1 (slice 1)

**Status:** done

## Commits (branch `task/wiedza`, base `00b5a86b`)
- `f5225cf9` feat: keep the counts of what the player saw on Wiedza in the game state and the saved game of version 24
- `23cf7cb0` docs: name the case of version 23 and the counts of Wiedza in the trust-boundary entry of the saved game, the earlier cases by one pattern

## Files changed
- `src/browser/sim/types.ts` +15 (type `KnowledgeSeen`, field `GameState.knowledgeSeen`)
- `src/browser/sim/knowledge-seen.ts` new, 29 lines (`understandingCounts`, `enterKnowledge`)
- `src/browser/sim/game.ts` +2 (import, one property of `newGame`); file 1015 lines (it stood over the size threshold already; the addition is an import and one property in a function, with no move)
- `src/browser/sim/saved-game.ts` +27/-1 (`SAVED_GAME_VERSION` 24, key `knowledgeSeen` in `GAME_KEYS`, `KNOWLEDGE_KEYS`, `knowledgeSeen()` strict read, import)
- `tests/sim/knowledge-seen.test.mjs` new, 6 tests
- `tests/sim/saved-game.test.mjs` about +170/-16
- `guidelines/testing.md` one line (the entry of `saved-game.ts`), net about -134 characters

## Checks (command, exit code)
- `npm test -- tests/sim/knowledge-seen.test.mjs` 0 (6 pass). First run, with the stub of the module: 1, 5 of 6 failing on their assertions.
- `npm test -- tests/sim/saved-game.test.mjs` 0 (77 pass). Seen failing for the crafted counts: with the line `if (seen[key] > known[key].length) refuse();` removed the run exits 1 with „the count of trees one above the length of its list”; the line was restored before the commit. The case of version 23 was not seen failing before the code (the version constant and the document were raised in the same step).
- `npm test -- tests/sim/hints.test.mjs` 0 (16 pass)
- `npm test -- tests/invariants/test_simulation_inputs.py` 0
- `npm test -- tests/quality/test_function_and_file_size.py` 0
- `npm run typecheck` 0
- guideline size command prints `126864` (was `126998` on the base; limit 127000)
- extra: `npx eslint` on the touched files 0; `npx prettier --check` of `src/browser/sim` and the two tests 0
- extra: `python -B .the-way/elements/common/foundation_check.py` exits 1 with 11 errors, none in my files after the fix (my first run flagged four `decision: D-531` quotations that did not begin a sentence; fixed). The 11 are: 6 quotations of `D-416` in `tests/view/knowledge-lines.test.mjs` and `tests/view/knowledge-screen.test.mjs`, and `understanding-order` with no test (Slice 3's); not tested on the base, they come from files of later slices that already exist or are written later. Not a check of this slice.
- Not run: the full gate (held back); `tests/sim/previous-programs.test.mjs`, `tests/sim/saved-game-pieces.test.mjs`, `tests/sim/saved-game-spells.test.mjs` (the goal leaves them failing, they hold 23 as the current version; Slice 2).

## Own-work check
- Requirement most likely not met: the strict load of the counts (a count above its list's length, any other value, any key set but the five, refused as `shape`, and a count from 0 to the length loads). Checks: 5 keys x (one above the length, below 0, fractional, 2^53, text, `null`, list) entries of `CRAFTED`, plus key missing, key added, own `__proto__` beside the five keys and in place of one, field missing, `null`, list; the positive case „a count of the Wiedza from 0 up to the length of its list loads, and the document saved by the game gives it back” (none, at the lengths, below them) and the places `game.knowledgeSeen`, `.trees`, `.creatures` in the no-throw sweep. Showed: all pass; the mutation above fails the above-length entry.
- Mutation in my head: `enterKnowledge` with `>=` instead of `>` would return a copy at equal counts: caught by the test of the very state; setting only the grown counts: caught by the five-lists test; returning a copy with the same counts when nothing grew: caught by `assert.equal`; writing into the argument: caught by the deep-frozen state.

## Walk of the running product
Alters no behaviour a user sees: nothing reads `knowledgeSeen` yet, and the version raise discards no save before deployment (the cycle deploys nothing); the screen is Slice 3 onward. No walk made.

## Choices
- `enterKnowledge` counts a list as grown only where `length > count`; a count above its length alone gives the same state back (the loader refuses such a document, so a game never holds it). Rejected: `!==` (would write on a count above the length). Cost if wrong: none seen.
- `newGame` takes `understandingCounts(newUnderstanding())`, calling `newUnderstanding()` twice, rather than a local variable, to keep the addition to one property as the plan says.
- The documents of the test: `DOCUMENT_V23` is the former `DOCUMENT`; `DOCUMENT` is `inShapeOf24(DOCUMENT_V23, SEEN)` with `SEEN = {trees 5, actions 17, conditions 9, items 0, creatures 0}` below the lists of 12, 18, 10, 8, 1 (lengths read by a temporary print, removed); `HEADQUARTERS` counts 0, 1, 2, 0, 0 below/at its lists of 0, 2, 2, 0, 0.
- Entry of `guidelines/testing.md` written by direct edit as the plan's *Choices* give it, not through a run of the refinement skill `the-way-maintain-testing-guidelines` (whose method is the human's refinement, not an edit of a given text). The sentence now reads „od następnej wersji po wersji N także przypadek „the document of version N is refused as version, whatever its game holds”, dla każdej wersji N od 12 do 23”.

## Other places that state what changed
- Searched: the number 23 as the current version, `SAVED_GAME_VERSION`, the size of the four guidelines, the five-key shape of `GameState` literals.
- Changed, in my files: the tests of `saved-game.test.mjs` that said 23 is the current version (lists of other versions, comments, the version 20 case now loads `inShapeOf24(inShapeOf23(DOCUMENT_V20), SEEN)`).
- Named, outside my *Change*: `tests/sim/previous-programs.test.mjs` (lines 103, 364, 441 ...), `tests/sim/saved-game-spells.test.mjs` (lines 223, 226, 615: `assert.equal(SAVED_GAME_VERSION, 23)`), `tests/sim/saved-game-pieces.test.mjs` hold 23 as current: Slice 2 as the plan says. `guidelines/coding-saved-game.md` states no number of the version; nothing there to change. `src/browser/sim/saved-game.ts` comment of `SAVED_GAME_VERSION` states a rule, not the count; unchanged.
- Repeats of code taken over: none.

## Unread material
- `foundations/decisions.md` D-206, D-386, D-403, `foundations/invariants.md` save-version and simulation-inputs read only as far as I searched them (D-386 whole its first paragraphs; D-206, D-403 and the two invariants were not opened whole). `tests/sim/saved-game.test.mjs` ranges 3076-3110 and 5775-5800 read; 5140-5215 read; the rest only by search. `guidelines/testing.md` read only the entry of `saved-game.ts` (line 174) and the size count, not whole.

## Searches not found or unclear
- none

## Reaches beyond the dispatch
- `.the-way/product-guidelines/testing/SKILL.md` (to see whether the entry must go through the skill; see Choices); `foundations/decisions.md` D-531 whole, to quote its sentences in `decision:` lines (the foundation check requires a quotation to begin a sentence).

## Working copies
- `.runs/executor-1/` in the worktree held a backup of `saved-game.ts` and outputs of checks; removed.

## Problems observed
- The foundation check fails on the base's later-slice files (see above); not caused by this slice.

## Questions
none

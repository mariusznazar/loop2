# Return step — report

- **Status:** `done with concerns`
- **Commits:** `14fed964` and `d85b5b56`, on `task/zapisy-miedzy-wersjami`, not pushed

## Settlements written, and where each went

| Settlement | Place |
|---|---|
| What a reset of a part lost stands as a notice of its own, until closed | `foundations/decisions.md` D-286, a new sentence and the relation to D-546; D-402, a sentence after the one about "one sentence above it" (it also names the kept program) |
| The practice and time an ended run or loop loses are not named (ruling of the day advisor) | D-96, the sentence that lists the notice's sentences. It had said the notice names every lost thing |
| A manual map run whose end cannot be read gives nothing back, and what no character wears is named (code since 236d4508 and 1c988ff1) | D-546, a new sentence. It had said such an outing gives what can be read of it |
| The comment that did not know the reset's loss notice | `src/browser/view/app.ts`, comment only |
| The lower-case „Wytwórz — tłuk” of a gone action | gone from D-547 and D-310: both examples left the pairs because tests hold them |
| Parts of pairs of examples that tests hold | moved into `tests:` of D-04, D-96, D-118, D-169, D-195, D-204, D-206, D-207, D-213, D-286, D-310, D-399, D-400, D-402, D-442, D-514, D-544 to D-549 |

The three new sentences are quoted by a `decision:` line in `tests/view/page-carried-save.test.mjs`, `tests/view/page-reset-scope.test.mjs` and `tests/sim/carried-save.test.mjs`.

No environment fact, glossary term, invariant or part-map entry was written.

## Day advisor: D-255 and D-256

Read against the change: no binding sentence of either is altered. The change adds no other way to build a game state for a check, and the local start keeps nothing between starts as before. One remark: the *Rejected* of both (and of D-255 "saves lost at each new version") rests on saves going at a change of version, which is no longer so from version 24. *Rejected* stays as it was by the rule of the step; nothing written.

## Left, for the request

- `foundations/decisions.md` about line 14775: a decision older than this change writes „Wytwórz — tłuk” in a *complies* example. It names a current action, not a gone one; not changed.
- Pairs not moved because I did not verify that a test holds them: items of D-44, D-173, D-181, D-208, D-441, D-443, D-491 and D-507, and the remaining items of the decisions above. Which tests hold the moved parts was judged from test names, their `decision:` lines and passages of the tests, not by breaking the code.
- D-514 and D-402 now have no pair; their parts stand under `tests:` (D-402 also under its invariant).
- The foundation check lists, without an error, the changed sentences of `trip-run-end` and `understanding-order`, to be named in the request.

## Checks

| Command | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors, two `listed` lines |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |
| `npm run build` | 0 | |
| `node --test tests/sim/carried-save.test.mjs` | 0 | 38 pass |
| `node --test tests/view/page-carried-save.test.mjs` | 0 | 6 pass |
| `node --test tests/view/page-reset-scope.test.mjs` | 0 | 7 pass |

Not run: `npm test` (the cycle's run). Scripts used for the edits stand in the session scratchpad, outside the repository.

**Unread material:** `spec.md` and `plan.md` except the plan's *Foundation entries*; foundation-report texts read through the tool output.

## Fix of the review of the return step

- **Status:** `done`
- **Finding 1 (Important):** a test added, `tests/sim/carried-save.test.mjs`, "a tree that follows from a held action enters the carried Understanding with no practice in it, not yet seen", quoting D-548, D-195 and D-118. The `tests:` clauses of the three now have a test behind them, so the examples were not restored. It fails (with one more case of the file) when `completedUnderstanding` is replaced by a plain union in the built `carried-save.js`.
- **Finding 2 (Minor):** `src/browser/styles.css` (comment) and `guidelines/coding-browser-module.md` now name the reset's loss too.
- **Every other moved part:** the behaviour of each was broken in a scratch copy of the build and the test files named for it run, after a baseline run of those files with no failure. Each moved part has a mutant that a test fails on; no other example needed restoring. Four first mutants did not show it and were redone: two hit a line that was not the behaviour (an unknown chest item; a removal of a made-up kind of action), one removed a gate that the unchanged game state makes redundant (a hidden page during a swap), and one hung the test file (`saveAwaited` in the saver, stopped by the runner's time limit). The redone mutants of the same parts all fail a test.
- This replaces the earlier line that moved parts had been judged from test names.

| Check | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors, the same two `listed` lines |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |
| `npm run build` | 0 | |
| `node --test tests/sim/carried-save.test.mjs` | 0 | 39 pass |

Not run: `npm test`. **Working copies:** `mut` in the session scratchpad (with a junction to `node_modules`), removed, the junction first.

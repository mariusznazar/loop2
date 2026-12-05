# Second report: executor of slice 10, task samouczek

## Status

**done** — the answer to Q1 is applied, the form of `tests/sim/hints.test.mjs` is fixed, and every focused check of the slice passes. The foundation check still shows the 2 errors it shows on the slice's base.

## Files and commits

| Commit | What |
|---|---|
| `9559077dbc0ee8191ce4e5415af56593aceae73e` | setup of the case after the end of a map run, and the file's header comment |
| `90fde20cdf45e2070d15be2e9170de58f2d8868d` | `tests/sim/hints.test.mjs` in Prettier's form, formatting alone |
| `d8f981fff28dc6a28cc51fcbb6a5b886713b4dd6` | `.git-blame-ignore-revs` names `90fde20c` |

| File | + | - |
|---|---|---|
| `tests/view/hints-run-screen.test.mjs` | 6 | 4 |
| `tests/sim/hints.test.mjs` | 11 | 3 |
| `.git-blame-ignore-revs` (outside *Change*) | 3 | 0 |

The commits of the first report stand under these: `38388bb2`, `34f18dea`.

## Changed outside *Change*

- `.git-blame-ignore-revs`, this round: `guidelines/coding.md`, "Reformatting commits", asks a commit that only reformats to be named there in a later commit.
- From the first round, for the record: `src/browser/run-screen.css` and `src/browser/styles.css` (the gap around the empty place of a stack and the layering of the frames, which only a stylesheet gives) and `tests/view/hint-frame.test.mjs` (the cases of the corrections of the shared control).

`tests/view/hints-run-screen.test.mjs` and `tests/sim/hints.test.mjs` are in *Change* as the plan's section of slice 10 now stands.

## The case of Q1

Setup only: the run is passed on until it ends, `screenState.openWindow()` before the drawing is gone, and the screen is entered after the ended run is drawn, so the end-of-run window stands. Every expectation and precondition assertion is word for word. The header of the file no longer says that the cases fail until slice 10.

The ended run is drawn once before the screen is entered, so the span of the expectation on `stood` holds that drawing too; the task forbids a frame there as well ("żadna nie stoi na odsłoniętym ekranie zakończonego przejścia").

**I saw the case fail against the faults it names**, by breaking the product for a moment in the worktree, each run `npm test -- tests/view/hints-run-screen.test.mjs`:

| Break | Exit | Failure |
|---|---|---|
| none (corrected setup) | 0 | 7 pass |
| `runGoingOn` of `hint-moments.ts` returns the run also after its end | 1 | "no frame reported as stood while the window stands: expected [], got [ ["stood","chill"] ]" — the report comes from the drawing of the ended run, since a hidden stack reports nothing |
| the same, and the stack under the header not emptied while the window covers | 1 | "no frame of the three shown after the end: expected [], got ["streak"]" |

Both files were restored with `git checkout -- src/browser/view/hint-moments.ts src/browser/view/run-screen.tsx` before the final runs; no commit of this round touches product code.

## Checks

Before this round: `npm test -- tests/view/hints-run-screen.test.mjs` exit 1 (6 pass, 1 fail) and `npm test -- tests/quality/test_quality_invariants.py` exit 1 (Prettier on `tests/sim/hints.test.mjs`), as the first report gives.

Run on the content committed:

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/hints-run-screen.test.mjs` | 0 | 7 pass |
| `npm test -- tests/view/run-screen.test.mjs` | 0 | 25 pass |
| `npm test -- tests/view/run-header.test.mjs` | 0 | 24 pass |
| `npm test -- tests/view/world-area.test.mjs` | 0 | 20 pass |
| `npm test -- tests/view/body-row-cells.test.mjs` | 0 | 9 pass |
| `npm test -- tests/view/body-row-explanation.test.mjs` | 0 | 5 pass |
| `npm test -- tests/invariants/test_content_identifiers.py` | 0 | 5 OK |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 OK |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 | 8 OK |
| `npm test -- tests/sim/hints.test.mjs` | 0 | 7 pass |
| `npm test -- tests/view/hint-frame.test.mjs` | 0 | 9 pass |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 2 errors, `tests/view/body-row.test.mjs:553` and `tests/view/shared-controls.test.mjs:899` (D-337), the same as on the base `fa3c1495` |

These ran before the three commits, with the two test files staged; the third commit adds only the entry of `.git-blame-ignore-revs`, after which nothing was run again. Not run: the full gate and `npm test` with no file.

## Own-work check

Requirement most at risk: that the reformatting changes nothing else, and that the new setup does not make the case pass whatever the product does. The diff of `tests/sim/hints.test.mjs` is three statements broken over lines, and its 7 cases pass; the case of Q1 fails under both breaks above.

## Walk

This round alters no behaviour a user sees in the running product, since it changes two test files and `.git-blame-ignore-revs` alone; the walk of the first report stands.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The reformatting stands in its own commit and its hash in a later one | one commit with the setup of the case — against "Reformatting commits" | one commit more |

No invariant test was changed.

## Other places that state what changed

Searched for the sentence "fail until the screen takes the tracker": it stood in the header of `tests/view/hints-run-screen.test.mjs` alone and is removed. The formatting and the new setup change nothing another file states.

## Reaches beyond the dispatch

- `.runs/task-cycles/samouczek/plan.md`, the section of slice 10 — the handoff says it now names the two files.
- `.git-blame-ignore-revs` and the log of its commits — the form of an entry; a search of `tests/` for the file's name found nothing.

## Defects left uncorrected

- `c7f379ed` (slice 6, "the hint samples of the kitchen-sink page are formatted as Prettier gives them") is not named in `.git-blame-ignore-revs`, which `guidelines/coding.md`, "Reformatting commits", asks for.
- `tests/view/body-row.test.mjs:553` and `tests/view/shared-controls.test.mjs:899`: quotations that stand in no binding sentence of D-337, by the foundation check.

## Working copies

`.runs/executor-10/` (logs of this round) — removed. No worktree, clone or browser was made or opened in this round.

## Unread material

none

## Searches not found or unclear

none

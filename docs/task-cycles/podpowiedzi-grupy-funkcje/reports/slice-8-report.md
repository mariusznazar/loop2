# Slice 8 report

## Status

Done and committed. One check outside this slice's files fails: the foundation check, on `tests/sim/program-advice.test.mjs` (slice 6).

## Commit

`c669047e9c68719d13d07fc1495118bc8a821c41` "feat: :sparkles: raise at most one program-layout hint at a closed editing", on base `46554b638`. Not pushed.

## Files (added / removed lines)

| File | + | - |
| --- | --- | --- |
| src/browser/view/program-advice-report.ts | 68 | 24 |
| src/browser/view/program-panel.tsx | 8 | 1 |
| src/browser/view/tutorial-layer.tsx | 12 | 2 |
| src/browser/view/tutorial-moments.ts | 4 | 2 |
| src/browser/view/tutorial-shared.ts | 60 | 16 |
| src/browser/view/tutorial-tracker.ts | 32 | 7 |
| tests/view/tutorial-program-advice.test.mjs (new) | 365 | 0 |

`program-advice-words.ts`, named in *Change*, needed no edit. `tutorial-moments.ts` is not named there: see "Reach beyond the dispatch".

## Checks

All on the committed content of `src/`; the last full batch ran after the last source edit, and the new test file ran once more after a formatting-only rewrite.

| Command | Exit | Result |
| --- | --- | --- |
| `npm test -- tests/view/tutorial-program-advice.test.mjs`, before the code | not captured; re-run 1 | 8 of 8 failed. Re-run after the commit: the committed test file in a copy of the tree at base `46554b638` under `.runs/executor-8/base/` (with a link to the worktree's `node_modules`), removed afterwards; 8 of 8 failed, each on an assertion |
| `npm test -- tests/view/tutorial-program-advice.test.mjs` | 0 | 8 pass |
| `npm test -- tests/view/program-panel-advice.test.mjs` | 0 | 5 pass |
| `npm test -- tests/view/tutorial-shared-condition.test.mjs` | 0 | 7 pass |
| `npm test -- tests/view/tutorial-tracker.test.mjs` | 0 | 16 pass |
| `npm test -- tests/view/tutorial-layer.test.mjs` | 0 | 17 pass |
| `npm test -- tests/view/program-panel.test.mjs` | 0 | 62 pass |
| `npm test -- tests/view/camp-programs.test.mjs` | 0 | 17 pass |
| `npm test -- tests/browser/tutorial-phone.test.mjs` | 0 | 1 pass |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | pass (failed once before: `createTutorialTracker` 201 lines, then `heldAfter` moved out) |
| `node node_modules/eslint/bin/eslint.js src/browser/view tests/view/tutorial-program-advice.test.mjs` | 0 | clean |
| `node node_modules/prettier/bin/prettier.cjs --check src/browser/view` | 0 | clean; the test file was then rewritten with `--write` |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 0 warnings |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 13 errors, all in `tests/sim/program-advice.test.mjs`, none in a file of this slice |

The failing-first run: in the first run some cases failed on faults of the test's own data (an action or a number the game refuses). After those were corrected, and before any product code, the cases about a hint failed on the assertion that no frame or no name stood. Two more test faults showed only after the code (two groups that repeated each other; `run.paused` for `paused`) and were corrected.

**Foundation check, for the orchestrator:** the 13 errors are quotations in slice 6's test that do not match sentences of D-1190 and D-1191 verbatim. CI runs this check, so the request will fail on it until that file is corrected. I did not edit it: it is outside this slice.

## Own-work check

- No trust boundary and no irreversible operation in the change.
- No suppression comment, no new dependency, no style change.
- The test holds D-1190, D-1191 and D-1192 sentences; the foundation check reports nothing on it.
- The report effect runs at every render of the panel, since the two new readings are new objects each time. The tracker compares what stands by content, so nothing redraws for it. Memoising was the other way; its cost is two more dependencies lists to keep right for a small computation.

## Walk in the browser

Built game, local server, headless Chromium, one browser, over 6 GB free. A saved game composed from `knownTeam()` with every hint but the three layout hints shown.

| What | Where | Verdict |
| --- | --- | --- |
| Entry to a program that fits: no hint | phone | pass |
| Drag of a rule: order changed, no hint | phone | pass |
| Closing 1 „Te same reguły”, closing 2 „Długa grupa”, closing 3 none | phone, computer | pass |
| Text of point 9, other program; same program („w grupie 2”, „cztery”) | phone, computer | pass |
| Text of point 8 with 8 and 9 rules | phone | pass |
| Header above the frame at the bottom of the window | phone | pass |
| Folded first group carries the hint at its header | phone, camp program | pass |
| Deleting a rule moves the hint to the next long group with its number; none left, it goes | phone, camp program | pass |
| Map run: words with „zapisz program”, the run goes on after the closing | phone | pass |
| Point 8 done as written: „+ grupa”, group dragged under the long one, rules 5-8 dragged into it | computer | the way exists; no hint from the drags |
| Point 9 done as written: „Zrób z tego funkcję”, variables step, „Utwórz funkcję”, „+ reguła” in the other program, pick „Funkcje”, drag into place, delete the three rules | computer | the way exists; see finding 1 |
| Acceptance criterion 3: programs before and after, 400 game minutes in the simulation, `forest`, with an „Eksploruj” rule added at the end of both so that the rules can start | from the saved programs of the walk | same trail of backpack, body and action in both programs; 19 sticks in each |
| Amber bar and the changed-rule frame (D-1221) with the step over the list | phone, map run | see finding 2 |

Screenshots of the two hints on the phone, in this directory: `the screenshot of the hint about the same rules on a phone (published in the screenshots repository, linked from the request)`, `the screenshot of the hint about a long group on a phone (published in the screenshots repository, linked from the request)`.

### Findings

1. **Point 9, „Odtąd poprawisz je w jednym miejscu”** is true of the rules, and only partly true where the player picks a variable at the step between „Zrób z tego funkcję” and the function (D-1142). With „30 szt.” picked, the use put into the other program shows its own field „liczba: 30 szt.”, so that number is then corrected at each use. With no variable picked the sentence holds. Not reworded.
2. **D-1221 under a standing step:** the frame of a changed rule is drawn, but under the step's shade, so it is dim; it can still be told on the screenshot taken 150 ms after „Gotowe”. Only the header the step speaks of stays bright. Not changed: the shade is the step's existing behaviour.

### Not walked

- „Pokaż podpowiedzi od nowa” after a hint was closed: held by the new test (`restore`), not by the walk.
- A group that uses a function or holds a dead element: slice 6's tests.
- „Wspólny warunek” taking a closing before the other two: held by the new test, not by the walk.
- A real touch drag; the drags were made with a mouse.
- A real bottom sheet together with a later step: no screen shows it (handoff).
- The last page of the walk (same program, computer) was not checked for unhandled page errors, because my walk server crashed at its own teardown; every earlier page closed without one.

## Reach beyond the dispatch

- `tutorial-moments.ts`: `sameRules` and `longGroup` stand beside `sharedCondition` as moments the game state does not hold, and the module comment names the three; its old comment would have read as if those two were not held yet.
- `tutorial-layer.tsx`: a text that holds a name the player typed is not searched for `{imię}` again (found by slice 7).

## Choices

- The report carries `sameRules` and `longGroup` beside `advice`, and `nextShared` takes what the tracker has seen as a third, optional argument. The rejected way, one list of advices, would have changed the tests of the common condition. Cost: the first field is named less plainly than the other two.
- „Stands on the screen” (P-7) is read as: the hint of the held advice has stood and is not yet counted as shown.

## Working copies

All under `.runs/executor-8/` of the worktree (walk server and command files, edit scripts, logs, walk screenshots). Removed before return. The two screenshots named above stay in this directory.

## Other places that state what changed

Searched `foundations/`, `guidelines/`, `src/`, `tests/` for the advice of a common condition, `nextShared` and `useAdviceReport`. The only stale statements found were the comments rewritten in this commit.

## Unread material

None of the named *Read* material. `slice-1-report.md`, which the handoff allows, was not read.

## Searches not found or unclear

None.

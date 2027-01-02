# Slice 10 — report

**Status:** done

**Commit:** `0ee381bf0c486e024e1ceefa4278834782c24971` on `task/nieaktualne-opisy-fundamentu`, base `9baa396eee77216a22061b4b7c89dd5b1dc6fb87`.

## Files changed

| File | Added | Removed |
|---|---|---|
| `foundations/decisions.md` | 5 | 3 |
| `tests/view/chronicle.test.mjs` | 2 | 2 |
| `tests/view/chronicle-entries.test.mjs` | 1 | 1 |
| `tests/view/tutorial-tracker.test.mjs` | 1 | 0 |

## What changed

- **D-340:** the first sentence now reads "The start of each action of the character outside an encounter gives an entry of the chronicle in the words in which …". The added words are "outside an encounter", taken from the plan.
- **D-526:** a new sentence follows the first one in the binding words: "On the screen of a map run or a journey that has ended, no hint stands, an editing opened there included."
- **D-526 Verification:** the `tests:` clause is removed. Each part it named is matched by a test with a `decision: D-526` line: the one-hint-at-a-time part (tutorial-tracker.test.mjs line 146), the waiting-and-lost part (line 168), the order part (line 184), and the campfire band part (line 146 test). The new field says that no invariant and no test checks the journey case, with a complies/violates pair for that part.
- **Quotations:** the three `decision: D-340` lines quoting the old opening ("…gives an entry of the chronicle") are updated to the new wording: chronicle.test.mjs at lines 159 and 253, and chronicle-entries.test.mjs at line 269.
- **New line:** tutorial-tracker.test.mjs line 485 carries `decision: D-526 "On the screen of a map run or a journey that has ended, no hint stands, an editing opened there included"`, in the test "no hint stands on the screen of a map run that has ended, …".

## Checks

| Command | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 | "0 errors" |
| `npm test -- tests/view/chronicle-entries.test.mjs` | 0 | 19 pass, 0 fail |
| `npm test -- tests/view/chronicle.test.mjs` | 0 | 33 pass, 0 fail |
| `npm test -- tests/view/tutorial-tracker.test.mjs` | 0 | 16 pass, 0 fail |
| `python the shared heavy-run queue script -- npm test -- tests/quality/test_quality_invariants.py` | 0 | 8 tests OK, 102.7 s |

All runs used `LOOP2_INVARIANT_PROCESSES=2`, one test file at a time. Disk had about 170 GB free. Logs are in `.runs/slice-10/` (ignored by git).

No test was written first and no invariant test was seen failing: this slice changes prose and quotation lines only.

## Own-work check

- **Requirement:** the quoted sentences must stand word for word in the binding words, and D-340 must stay within 600 words.
- **Check:** `foundation_check.py` compares each `decision:` quotation with the binding words and counts the words; the run above was clean.
- **Result:** 0 errors. The script reports no excess for D-340.
- **Also checked:** a grep for "journey" or "podróż" in the three test files finds only the new quotation line, so the journey part has no test.

## Reach beyond the dispatch

- None. I read the decision skill, the decision template, the testing and coding guidelines, and the passages named in the handoff.

## Choices and adaptations

- **Wording of the new D-526 sentence.** The task row (task.md line 146) describes the sentence in Polish without giving its words. I wrote the English sentence above to match the English of the binding words. The test quotation uses the same words. If the human wants other words, the sentence and its quotation change together.
- **Rejected for D-526.** Unchanged, and this is a gap. The task row names no rejected way for the new sentence, and the decision template asks that a sentence the cycle writes on its own add a line saying what was weighed is `unknown`. I did not add that line, because the choice of words is the executor's. The orchestrator should decide whether that line goes in, or whether the human names the ways weighed.

## Working copies

- None made. The log directory `.runs/slice-10/` is not a working copy and has nothing to remove.

## Other places that state what changed

- Search: the phrase "start of each action of the character" over the repository, excluding `.runs`, `node_modules` and `.the-way`.
- Found and changed: the three quotation lines listed above.
- Found and not changed: none.
- The old D-526 quotations in tests/view/tutorial-tracker.test.mjs and tests/view/tutorial-band-chill.test.mjs still match the unchanged first sentence, so they stay as they are.

## Unread material

- `foundations/decisions.md`: D-340 and D-526 read in the ranges the handoff gives.
- `foundations/decisions.md`: the entries quoted by the task row at lines 143 and 146 were read from the handoff ranges and the entries themselves.
- Not read whole: `guidelines/styleguide-browser-view.md` and `.the-way/elements/decisions/skill/` files beyond `SKILL.md`. The slice's files are not in the browser-view part's source, and the decision skill's steps were covered by `SKILL.md`.

## Searches not found or unclear

- The task row at line 146 gives no English words for the new D-526 sentence; see the choice above.
- The handoff names `handoff_rows_check.py`. Not run, because slice 10 names no row number.

## Defects left uncorrected

- None observed.

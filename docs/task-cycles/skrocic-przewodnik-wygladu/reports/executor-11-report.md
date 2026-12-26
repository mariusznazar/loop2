# Executor report — slice 11

**Status:** done

## Files and commits

Commit 958cf598 "docs: :memo: add the rule on what a general rule holds and hold the styleguide's limit by a test", on `task/skrocic-przewodnik-wygladu`, not pushed.

| File | Added | Removed |
| --- | --- | --- |
| `guidelines/styleguide-browser-view.md` | 18 | 0 |
| `foundations/decisions.md` | 5 | 4 |
| `tests/quality/test_styleguide_length.py` (new) | 53 | 0 |

- The rule `### What a general rule holds` stands right after `### Sections of screens`, *Decision* D-931, *Invariant* `none`, with no number of the limit.
- D-931: the limit stays 170 000, since the finished file holds 130638 characters and so leaves 39362 (7000 or more). The quoted sentence and the test hold 170 000. *Verification* now names only the part the test does not hold, with a pair of examples for it.
- No sentence of the removed-sentences list had to come back (see own-work check); the list is unchanged.

## Lengths for the description of the request

Unicode characters, an end of line as one.

| What | Base 238c6ce5 | Finished |
| --- | --- | --- |
| General rules | 183710 | 81013 |
| Whole styleguide | 234344 | 130638 |
| `guidelines/testing.md` | 192903 | 72055 |
| `guidelines/coding.md` | 26484 | 24055 |
| `guidelines/coding-browser-module.md` | 35747 | 32143 |
| `guidelines/coding-browser-api-client.md` | 3720 | 3720 |
| The five files together | 493198 | 262611 |

The base values count the spaces that aligned the tables, which slice 1 removed. The task gives for the base without them: whole styleguide 196043, general rules 146418. "General rules" is the whole file but the sections whose heading begins with `### The screen ` or `### The list of accounts`. The orientation figure of the acceptance criteria (at most 110000) is met.

## Checks

| Command | Exit | Result |
| --- | --- | --- |
| `heavy.py -- npm test -- tests/quality/test_styleguide_length.py`, test written first with `LIMIT = 100_000` | 1 | seen failing: `test_the_styleguide_is_within_its_limit`, "holds 129123 characters, over the limit of 100000 of D-931"; 1 failure of 2 |
| the same with `LIMIT = 170_000` and the finished file | 0 | 2 tests OK |
| `heavy.py -- npm test -- tests/quality/test_guideline_tables.py` | 0 | 2 tests OK |
| `heavy.py -- npm test -- tests/quality/test_quality_invariants.py` | 0 | 8 tests OK, 29 s |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn, 157 info |
| headings of the styleguide, script, against 238c6ce5 and 26986573 | 0 | `### What a general rule holds` alone added, none gone |

About 18 GB of memory were free before each test run; one test process at a time. The full suite was not run (the cycle's).

After the failing run, besides the limit, one change was made to the test's message: the rule's name stands in ASCII quotes, because the Polish quotation marks printed as garbage on the Windows console.

## Own-work check

Requirement most likely unmet: every place in the styleguide that `removed-sentences.md` names still stands in the finished file with the same cases. Check: I pulled the place of each entry that names a rule, the list of states, the table or a sentence that stays (by search of the list, 184 lines) and compared each with the finished styleguide, read by its rules; the later slices' removals from a rule an earlier slice relied on (Main button, Everything is done by touch, Menu bar, Section headings, States of shared controls) were among them. Every named place stands. Nothing was restored. This was a reading, not a script; entries whose places are only decisions, invariants, tests or the kitchen-sink page were not rechecked, as the slice asks for places in the styleguide.

## Choices

- The new rule leaves out the last point of item 4 of *To do* (a sentence that stays may be written shorter if it keeps every requirement, case and reason, WAY-312). Rejected: adding it. The *Goal* asks for when a sentence may be removed and what may be added, and WAY-312 already binds the shortening. Cost if wrong: one sentence to add.
- The rule gives no reason of its own: it names a decision, and the template of guidelines puts reasons in the decision. D-931's *Rationale* speaks of the limit, not of the criterion of removal. Cost if wrong: a reviewer asks for one sentence.
- "Reguła z listy ekranu, którą dostaje drugi ekran, dalej przechodzi do reguł ogólnych" points at the rule Sections of screens instead of citing WAY-422, as the styleguide cites no entry of the-way.
- The rule does not define which sections count as general rules; Sections of screens already uses the term. Cost if wrong: one sentence to add.
- The test counts by `read_text`, whose universal newlines read CRLF as one character; its control case uses a file at exactly the limit with `ż` and CRLF, and one a character longer.

## Other places that state what changed

Searched, over the files git lists outside `.the-way`: `D-931`, `test_guideline_tables` (a listing of the quality tests that would need the new one), `What a general rule`, `170 000` / `170000` / `170_000`, `reguł… ogóln…`, `ogólnych przewodnika`, `general rule(s)`. Found: the new rule, D-931 and the new test; uses of the term "reguła ogólna" in the screens' sections, which say nothing this change alters; unrelated numbers 170000 in other tests. `guidelines/testing.md` and `foundations/part_map.md` cover the new test by `tests/quality/`. Changed none; no other place states what changed. No code was taken over (the test shares no helper with `test_guideline_tables.py`).

## Reaches beyond the dispatch

- `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/removed-sentences.md`, whole: the *Goal* requires checking its places.
- `guidelines/styleguide-browser-view.md`, whole but the opening table of Roles: a file I change, and the check of places.
- `tests/quality/test_guideline_tables.py`, whole: the form of a neighbouring test.
- The author's private rule files for scripts, git and knowledge artifacts: required by the user's instructions.

## Working copies

`.runs/executor-11/` of the task's worktree held a list of places (`refs.txt`) and the test logs; removed, with no worktree or clone made.

## Unread material

- `.the-way/product-guidelines/styleguide/template.md`: read to "Why the meanings stand twice", its last part not read.
- `.the-way/foundations/decisions.md`: WAY-312, WAY-168 and WAY-422 read by their first 14 lines each, which hold the binding sentences; the rest of each entry not read.
- `foundations/decisions.md`: D-38, D-45, D-425 and the section Look of the browser view read whole, after the commit; they changed nothing.

## Searches not found or unclear

none

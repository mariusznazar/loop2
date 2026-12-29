# Findings of the review of slice 11 (blocking, in the reviewer's words)

## Findings

### Critical

None.

### Important (blocking)

**I1. The foundation check fails with 4 errors, all in the new test file.** `tests/sim/dish-condition.test.mjs`, lines 32, 71, 80 and 88.

`python -B .the-way/elements/common/foundation_check.py` at the head exits 1 (output: `reports/review-slice-11-foundation-check.txt`):

- line 32: the quotation does not begin a sentence of `D-290`. The sentence starts with „Ugotuj” and „Ugotuj garnek”, and the test quotes it from the middle.
- line 71: the quotation stands in no binding sentence of `D-1023`. The words "the minutes left to the working dish" are in D-376 (`foundations/decisions.md:9951`), not in D-1023.
- line 80: the quotation does not begin a sentence of `D-376` ("in „co najmniej” each condition …" is the middle of a sentence).
- line 88: the quotation stands in no binding sentence of `D-376` (it joins two pieces with "…").

Why it matters: each `decision:` line claims that the test holds that sentence, and four of these claims are wrong or cannot be matched. The one command of tests runs this check (`AGENTS.md`), so the gate and the CI of the request fail. The executor's report gives "`0 errors`, exit 0 (run after the change and after the last test edit)"; that does not hold at the committed head.

Fix direction: quote each sentence from its start and without an ellipsis, and take the line at 71 from D-376, not D-1023.

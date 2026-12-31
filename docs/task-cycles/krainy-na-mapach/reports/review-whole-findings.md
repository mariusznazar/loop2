# Findings of the review of the whole change (PASS, Minor only)

From reports/review-whole.md, in the words of the reviewer.

### Minor

1. `tests/view/region-strips.test.mjs:8` — the header says "The expected values are written out by hand from the data of Las, Zbocze and Pustkowie".
   - Reasoning: since this change the expected values of the same file (lines 149, 162, 181-196, 220-223) also come from the data of Martwa strefa, so the sentence names three regions where the test holds four. No test turns on it; a reader looking for where the numbers come from is told one region too few.
   - Evidence: the diff of the file changes those expectations and leaves the header.
   - Slice: none.


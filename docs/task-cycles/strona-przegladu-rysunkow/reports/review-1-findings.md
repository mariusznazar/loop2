## Important

### I1. A file whose pixel data names a filter PNG does not have is accepted

- **Place:** `scripts/png-check.mjs:104-138` (the size check is the only check of the inflated data).
- **What is wrong:** the check compares only the length of the inflated data. The first byte of each row is the filter type, and PNG has 0 to 4 only. A 1 x 1 RGBA file with filter byte 200 and right checksums is accepted.
- **Why it matters:** such a file is no PNG image; a decoder rejects it (libpng: "bad adaptive filter value"; that message is from knowledge of libpng, not run here), so the game would ship a broken picture. The byte of every row is also free for any content: a 1 pixel wide picture carrying a sentence in its filter bytes passes. `sprite-file-content` says both builds stop at a file "that is no PNG image or carries anything but pixels", D-273 says each refuses one "that is no PNG image of pixels alone", and item 10 of the task says the same. The list in decision 10 of the spec does not name filter bytes, so the gap comes from there too.
- **Evidence:** `reports/review-1-probe.mjs`, output `reports/review-1-probe-out.txt`, first two lines (`ACCEPTED`).
- **Fix:** after inflating, walk the rows of each pass (the pass sizes are already computed) and refuse a filter byte above 4; add a refusal case to `tests/png-check.test.mjs`, an interlaced one if cheap. The 40 files of today are expected to pass (not run with the rule).
- Contradiction: yes — `sprite-file-content` and D-273


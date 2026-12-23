# Findings of the review of the whole change to fix

The blocking finding first, then the Minor findings within the task, in the reviewer's words.

### Important

1. **`stryker.config.json`, `tap.testFiles` — none of the nine new files `tests/sim/*.test.mjs` is listed.** Missing: `order-data`, `kept-out-items`, `saved-game-made-here`, `made-here`, `made-here-kept`, `made-here-reset`, `made-here-leaves`, `order-run`, `order-making`.
   - Why it matters: the invariant says the configuration lists every such file except `rules.test.mjs`. The test that holds it fails, so the full `npm test`, which the repository requires before a merge, cannot pass. A run of the tool with the committed configuration would also leave out exactly the tests that hold this change and report its new code as unprotected.
   - Evidence: `npm test -- tests/quality/test_mutation_test_selection.py` at the head ends with exit 1 and names these nine files. `git diff bf4a94ca..32239d86 -- stryker.config.json` is empty. No executor report names the test or the file.
   - The same failure names `flint.test.mjs` and `mending.test.mjs`. They were missing at the base already and come from task 5 (see *Outside the task*). Adding the nine lines alone leaves the test red until task 5 adds its two.
   - Contradiction: yes — invariant `mutation-test-selection` and D-94 ("The configuration lists every `tests/sim/*.test.mjs` file except `rules.test.mjs`").
   - Slices: 1 (eeef40b9, `order-data`), 2 (37a61926, `kept-out-items`), 4 (f78dae27, `saved-game-made-here`), 5 (f200aad6, `made-here`), 6 (8de7113b, `made-here-kept`), 7 (7669b61e, `made-here-reset`), 8 (0670fbfa, `made-here-leaves`), 9 (cf56318e, `order-run`), 12 (91b1ec35, `order-making`). One edit of one file fixes all.

### Minor

2. `guidelines/coding-saved-game.md:91-105, 161-180` — the guideline of the strict load does not name what slice 4 added: the counts of `madeHereCounts` no larger than the backpack holds and of counted items alone, and the optional key `madeHere` allowed only on the pieces of a map run. Its sentence "każdy klucz obecny i żaden obcy" now has an exception it does not say. The code and its tests are right; the next author of the load reads an incomplete rule. (Slice 4, f78dae27; Minor 1 of the review of slice 4, still standing.)
3. `tests/sim/carried-fields.test.mjs:349-352` — the comment says "only a carrying of version 26 shows that the reader carries a field of that version", while the function runs for versions 26 and 27. (Slice 14, 32239d86; Minor 1 of its review, graded the same.)
4. `tests/sim/carried-fields.test.mjs:371-375` — the case of version 27 roughly doubles the time of the file (161 s here), and every raise of the version adds as much again. The plan asks for the check, so nothing needs a fix now. (Slice 14; Minor 2 of its review, graded the same.)
5. `tests/sim/made-here-reset.test.mjs:177-219` — the last test swaps `MAPS.forest` by hand with `try`/`finally`, though `withLaidMap` of `tests/sim/laid-map.mjs`, made in slice 1 for this, does the same and the other tests of the change use it. (Slice 7, 7669b61e.)
6. `src/browser/view/run-header.tsx:263-271` and `src/browser/view/end-window.tsx:95-104` — the block of warnings beside „Restart” stands twice with the same markup and nearly the same comment, and `send-card.tsx:228-232` repeats its inner list. A change of the look of these lines has three places to remember. (Slice 11, ab3f554a and 3fa3d58f.)
7. `tests/sim/order-run.test.mjs:27-51` — `hatchets` and `KIT` repeat those of `tests/view/map-page-setup.mjs`, and the helper `runWith` is written anew in `made-here.test.mjs`, `made-here-kept.test.mjs` and `order-run.test.mjs`. The first repetition has a reason (a test of the simulation cannot import a module that loads jsdom); a small file without jsdom under `tests/sim/` would serve both. (Slices 5, 6, 9 and 10.)
8. `foundations/decisions.md:10304` (D-187, *Rejected*) — a doubled space and a loose join where a rejected way was cut out: "no loot;  no cap of a map at all". (Foundation commit 29afff4a.)
9. `foundations/decisions.md`, lines 12342 and 12423 (D-311), 12884 and 12899 (D-368), and the sentence of the menu „⋯” in D-515 — they still name beside „Restart” only "the warning of a cut trip plan", while the sentence of the kept-out items stands there too. D-188 says it, so nothing contradicts; a reader of those entries alone misses the second line. (Foundation commit 29afff4a.)
10. `src/browser/sim/landing.ts:36-42` — the comment of `dropped` holds a line far longer than the rest and tells more what the function does than why. (Slice 6, 8de7113b.)

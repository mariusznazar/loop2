PASS 8c8cd54440456468e6bae1c03273643d3fc03229

Review of the merge of d8277093 into c0fab29e (merge base a41535c3). Question: do the two sides still hold together? They do. No blocking finding.

## Conflict resolutions

- `foundations/part_map.md`: correct. Against d8277093 the result adds only this task's sentence on the craftsman's variants and the line `tests/craftsman-variants.test.mjs`. The other side's browser-test sentence, "for both it may depend on `agent-workflow`", `tests/browser/**` and the Playwright row are all kept.
- `guidelines/testing.md`: correct. Against d8277093 the result adds only the entry of `tests/craftsman-variants.test.mjs` in the integration level and its line in the file list. The base sentence moved within the list, with no loss.
- `README.md`, changed on both sides, merged by itself: only this task's sentence is added to the other side's text.
- No other file was changed on both sides.

## Findings

### Critical, Important

None.

### Minor

1. `scripts/craftsman-variants.mjs:24` and `:49` — the script accepts the label `obecny`, which the newer reader refuses (`scripts/drawing-variants.mjs:147`). The two label rules were equal before the merge. Materials in `assets/sprite-sources/craftsman-obecny/` would be joined and written with exit 0, and only `npm run drawings` would then stop, naming the folder. The test case "a label the drawings page does not take" (`tests/craftsman-variants.test.mjs`) covers the characters of a label alone. Consequence today: none, the labels are 1, 2 and 3, and the later refusal is loud and names the place. Evidence: a scratch run wrote 5 files under `craftsman/obecny/`, then the reader refused with "the label obecny is the present drawing's own". Mend, if wanted: refuse that label in `labelsOf` and add a test case.

### Out of scope

None.

## Does this task's change hold under the newer reader and page

- Yes. `dist/drawings/variants.json`, written after the merge, lists all 12 variants: craftsman 1, 2, 3 and their `-kaftan`, bear 1-3 (sink 4), fox 1-3 (sink 16), each with four motions, every frame 64x64.
- The newer refusals (label `obecny`, a null `sink`, more than one frame of a landscape, a palette longer than its bit depth, an unknown filter) meet none of the committed files.
- The merge left this task's pictures, sources, joining script, its test, the mage's scripts and the skill's picture code as they were at c0fab29e; under `assets/` only `assets/sprite-variants/README.md` changed.
- The newer README of the variants asks a character and a creature for `variant.json` with the frames of every motion; all 12 have it.

## Foundation entries the merge brought in or changed that bear on this change

- D-600 (changed): what counts as a drawing of the scene, and its verification. This change adds no new kind of drawing, so it complies.
- D-81, D-83, D-405 (changed): a fourth level of tests and its stage. `tests/craftsman-variants.test.mjs` starts a child process, so it stays an integration test, in the Node stage.
- D-690, D-691 (new): the browser tests. They do not reach the variants or the joining script; they do reach the coming full `npm test`, which may download Chromium.
- D-273 (its verification changed) with the invariant `sprite-file-content`: the picture check, stricter now, covers `assets/sprite-variants/` through `npm run drawings`.
- Not changed by the merge, still binding: D-601, `application-build-drawings`.
- Outside the foundation: the skill `loop2-scene-art` has a new section "Variants of a drawing", and `guidelines/testing.md` a new trust-boundary row for `assets/sprite-variants/`. The change agrees with both.

## Declined to judge

- The other side's own content (browser tests, the page's code, its decisions): outside the question.
- The new section of the skill does not name `craftsman-variants.mjs`; `README.md` does. No false sentence, so no finding.

## Checks

- `node --test tests/craftsman-variants.test.mjs tests/drawing-variants.test.mjs tests/png-check.test.mjs tests/mage-sprites.test.mjs`: 65 of 65 pass (output read through `tail`; 0 failed).
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors. `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings.
- Diffs of the merge against each parent, and `git show --cc`: as above. `git diff --check c0fab29e HEAD`: no output.
- Scratch run of the joining script and then the reader, for labels `1` and `obecny`: as above.
- `git status --short` after the checks: clean.
- Not run by me: `node scripts/drawings.mjs --build-only` (the orchestrator's run gave 0; I read its output file). It writes `dist/`, which a page server may be serving.
- Unverified: the full `npm test`, with the browser tests and the Python invariant tests of the build and the drawings page (left to the cycle by the dispatch); how the page looks in a browser after the merge.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- D-600, D-601 and the changed hunks of `foundations/decisions.md`; the invariants `sprite-file-content` and `application-build-drawings`; the diff of the skill `loop2-scene-art`; the diffs of `guidelines/testing.md`: to find what the merge brought to the touched parts.

## Working copies

One directory `merge-review-*` in the system's temporary directory, removed by the run that made it.

## Unread material

The guideline files and the changed decisions were read as diffs, not whole, apart from D-600 and D-601, read whole. The cycle's earlier reports were not read.

## Searches not found or unclear

None.

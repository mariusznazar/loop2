# Findings of the review of the whole change — Minor, within the task

Source: reports/review-whole-report.md, in the words of the reviewer. No blocking finding.

## Minor

1. **`tests/view/scene-props.test.mjs:19` — a comment of a test points to a document outside the foundation.** It reads "The limits of the task that gave each resource a prop". `guidelines/testing.md`, "Where the expected value comes from", says a comment of a test points to no document outside the foundation. A later reader cannot open the task, so the comment does not tell why 122 and 136 are limits. The numbers themselves are right to stand here: the row 1 of *Settlements to record* sends the places to data with a test. The comment can give the reasons instead: the frost is 16 pixels deep (D-372), the bush stands on 122, the mage on 136, and a new map is a change of data alone (D-18). Evidence: the line, and the guideline. Within the task.

2. **`src/browser/sim/data/scene.ts:321-323` — the comment of `SCENE_PROPS` says a little more than is so.** It says the mage gathering the mushroom or the herb "covers neither". In the frames of the bend the mage hides up to 10 % of the mushroom's pixels and up to 13 % of the herb's. The test of the same data even asks that the figure reach the prop it gathers from. "Hides neither whole", or "hides little of either", would be true. The behaviour is right; only the sentence is off. Evidence: `reports/review-whole-figures.mjs`, run on the built game. Within the task.

3. **`tests/view/icons.test.mjs:712` — a comment line was not wrapped again after the edit.** The line runs from "for none but of a project" to "(lpc-wolf-licence," at about 170 characters, while its neighbours are wrapped near 100. Prettier does not wrap comments, so no check says it. Within the task.


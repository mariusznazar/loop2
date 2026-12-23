PASS 94ef990aeeb82e86159e4c502e00c76b7658ab25

Review of the merge of origin/main 1e83181b (props of the resources) into 2815d61c (merge base 6bf92893). The settlements of both sides stand, nothing false or doubled came in, and there is no blocking finding.

## Conflict resolutions

- `foundations/decisions.md`, D-271: correct. The first sentence holds "the things" of main; the list of packs in use holds this task's two packs; the drawn mushrooms, the reason for drawn things and the *Rejected* of the own drawings came from main; the craftsman of a pack, the bear's pack and their *Based on* facts stay gone. Main's "and on the craftsman's outfit as the one exception" is rightly dropped from the last *Rejected* sentence. This task's "unknown" for the own drawings rightly gives way to main's stated alternatives.
- `foundations/decisions.md`, D-415: correct. This task's sentence on a chosen drawing and main's sentence on a thing with no picture stand side by side and do not conflict: one is about a drawing the human chose, the other about a thing with no picture. *Verification*, *Rationale* and *Rejected* hold the additions of both, each once.
- `foundations/decisions.md`, the rest: a word diff of each side against the merge shows every other change of each side carried over. D-640 of this task and D-720 of main both stand.
- `README.md`: correct in content. Two packs; the craftsman, the bear and the fox are the game's own, and so are the four things of main. The passages on the third pack and the strips are gone.
- `tests/view/icons.test.mjs`: correct. Main's four lines and this task's twelve are all there, each once.

## Files merged without a conflict

- In every file but `README.md` and `foundations/decisions.md`, the merge carries exactly the lines each side changed (hash of the changed lines, both directions).
- The new prop test and the prop places rest on the figures' measures: standing columns 20-44 and 34 rows, widest bend columns 16-47. The new craftsman fits both: he stands in columns 26-39, 29 rows, and bends in columns 20-45. The bear, the fox and the wolf fit the creature width of 64.
- The craftsman's full bend reaches each of the seven props: its box overlaps the prop by 1 to 16 px, and at the moss it meets the prop's edge exactly. This is computed from boxes, not seen in the running game.
- Main's new step 6 and this task's section on the craftsman's frames both stand in the skill `loop2-scene-art`; its two copies are identical.

## Findings

### Critical, Important

None.

### Minor

1. `README.md:32`, last sentence — the list of own drawings now reads "...; and the fox, `...`; and the things to gather that no pack gives: ...". The "and" before the fox closed the list before main's item was added after it. The meaning is unharmed. Mend: drop the "and" before "the fox".

### Out of scope

None.

## Declined to judge

- `src/browser/sim/data/scene.ts:74` and `:190` still say that the craftsman is the pack's base character with an outfit and that the fox's death is turned walk frames. Both are false now, but not from this merge: 2815d61c holds the same words, and slice 5 of the plan corrects them. The merge changed other passages of that file, so slice 5 must start from the merged file.
- Main's own content (the look of the props, their places, D-720): outside the question.

## Checks

In a detached worktree of 94ef990a, with a fresh build (`node scripts/build.mjs`, exit 0):

- `node --test <file>`, one at a time, each exit 0 with 0 failed: `tests/view/icons` (51 tests), `icon-credits` (3), `scene-props` (6), `scene-picture` (82), `scene-pictures` (8), `scene-timeline` (31), `scene-timeline-effects` (33), `scene-timeline-moments` (26), `scene-archetype` (8), `camp-picture` (7), `tests/craftsman-sprites` (7), `tests/mage-sprites` (33).
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors. `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 1170 warnings (exit code not captured, read through `tail`; the warnings were not compared with a parent).
- `npx eslint` on `tests/view/icons.test.mjs` and `src/browser/sim/data/scene.ts`: exit 0. `npx prettier --check` on these two and `README.md`: "All matched files use Prettier code style!".
- `git diff --check` of the merge against each parent: no output. Search for conflict markers and for the words of the removed pack, strips and outfit: only the two comments above and the two lines of withdrawn facts.
- `sheet-frames.mjs measure` on all sheets of the five figures, and a scratch computation of the craftsman's bend against each prop: as above.
- Not run: `npm test` (forbidden by the dispatch), the Python invariant tests, the drawings page, a walk in the running game.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `tests/view/scene-props.test.mjs`, `src/browser/sim/data/scene.ts` and the diffs of the view's code from main: whether they rest on the replaced figures.
- `reports/reviewer-merge-report.md`: the form of the earlier merge review.

## Working copies

`.runs/reviewer-merge-2/wt`, a detached worktree with a link to this worktree's `node_modules` and an unpacked copy of `.the-way`. The link was removed first, then the worktree and the directory.

## Unread material

- The entries of the plan's table: D-271, D-415, D-539 and D-640 were read; the withdrawn facts, `sprite-credits`, the part map and the styleguide only as diffs.
- `guidelines/testing.md` and `guidelines/coding.md` were not read; the dispatch names no guideline.
- The plan's *Coverage* table was cut off near its end; the slices and the entries were read.
- The diff of `tests/view/scene-picture.test.mjs` was read only in its larger first part; its tests pass.

## Searches not found or unclear

None.

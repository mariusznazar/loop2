# Findings — Minor findings of the review of the whole change, within the task

### Minor

All five lie within the task and block nothing.

1. `tests/view/drawings-list.test.mjs:770` — the comment "The rows a character has after the four of its sheets." stands over `rows.slice(3)`, changed in this range from `slice(4)`. A character now has three sheet rows, so the comment is untrue. Correct it to "three".
2. `src/browser/sim/data/scene.ts:106` — the rewritten comment over `SCENE_MAGES` was not wrapped again: one line of about 160 characters ("standing, running and dying. The mage's frames of dying are six, ...") between lines of about 100. Prettier does not wrap comments, so no check reports it. Wrap it.
3. `.claude/skills/loop2-scene-art/SKILL.md`, check 3, and its copy in `.agents/` — the preview command now lays `.runs/<name>/mage.png`, a file only the first command of check 1 writes. Check 3 does not say so. Before the change it named a committed picture and ran on its own; an agent who starts at check 3 now gets a missing file. Add one sentence naming the command that writes it.
4. `foundations/decisions.md`, D-710, *Verification* — it says no test checks the image a movement stands on under reduced motion, nor that a movement that does not repeat stands on its last image. Tests do check both: `tests/view/scene-movement.test.mjs`, "with no time passed to count, as under reduced motion, the movement stands on its still image" and "after the end, a movement that does not repeat stands on its last image"; also `tests/view/scene-described-movement.test.mjs`, "under reduced motion the character stands at its place at once, on the still image", which cites D-317. The wording follows the template of the-way, by which a test counts only by its line `decision:`, so this is no mismatch of the entry with the code, and no test was lost (WAY-419 does not apply). Lines `decision: D-710` at those tests would let the two parts leave the unchecked list.
5. `src/browser/drawings/drawings-list.ts:89` — the comment "A motion of a character: a sheet, or the columns it takes in the frames pictures of its layers." No character has a sheet of its own any more; the sheet half of `CharacterMotions` serves only the creatures that `figureGroup` takes through the same type. The code is still needed; the comment and the name of the type stopped being true.


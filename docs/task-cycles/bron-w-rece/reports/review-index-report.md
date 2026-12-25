PASS 65655e917b9c3e7767805b2a7bcb5d6e0e738cbe

# The decisions of the reviewer's selection against the change — bron-w-rece

Range `f8dab978..65655e91` (three commits). This closes the gap of `review-whole-report.md`: the index of the selection had not been read through. It is no second review of the code.

## Findings

- **Critical:** none.
- **Important:** none.
- **Minor:** none.

No decision outside those the task names is contradicted by the change or left stating something it made untrue. The nearest ones, each compared with the text or the code:

- **D-831** (a turn counts as changed by what the scene shows of it): the weapon is part of a turn's look (`SHOWN_PLACES` in `src/browser/view/scene-turn-looks.ts`), so a change of the weapon counts.
- **D-18** (no exception for one action in the scene's code): whether the hand is free stands in the data of the movements; a search of the changed view files for the names of the fight's actions found no condition on one.
- **D-552, D-711** (which pictures the scene waits for): the weapons load with the layers, in the scene and on the pages.
- **D-322, D-190** (the dead character lies in what it wore): holds for the weapon too.
- **D-541, D-482, D-272** (the met archetype and the window of the tutorial): starting clothes and no weapon; `tests/view/tutorial-picture.test.mjs` holds the second.
- **D-446, D-389, D-329, D-505, D-462** (the other places of the figure): they take what the tiles show, by D-540.
- **D-467, D-455, D-515** (the wear, the gear and the backpack, the phone layout): agree with D-930.
- **D-481**: the break of clothing or a shield gives no entry; the change adds none.

The last commit drops the descriptions of tests from *Verification* of D-311, D-540, D-711, D-832 and D-930, as the template of a decision asks. I looked at the two places where it changes what the field claims:

- **D-311** now calls unchecked that the editing of a rule stands again as it was once the end-of-run window closes, which the old text gave as tested. A search of the tests found none that holds it, so the new text is right. The gap is older than this change.
- **D-930** now says `none`. The width of the badges is no part of its sentences and stays named as unchecked in D-311 and D-467.

## Decisions read

- The index held 543 decisions: 131 in full (question, binding sentences, *Scope*) and 412 by heading. I read all of it.
- Its selection: the parts browser-view, simulation, product-foundation, agent-workflow and build-tools; the sections "Scene", "Gear of a character", "Items kept piece by piece", "Screen of a map run and the end-of-run window" and "Combat"; and each decision that the task names or a changed test file cites. It is wider than the selection of the first review (70 and 457).
- **Read whole: 43.** D-18, D-34, D-186, D-190, D-271, D-272, D-311, D-316, D-317, D-322, D-329, D-389, D-415, D-445, D-446, D-455, D-457, D-462, D-467, D-481, D-482, D-502, D-505, D-515, D-532, D-539, D-540, D-541, D-550, D-552, D-554, D-600, D-601, D-640, D-710, D-711, D-720, D-774, D-830, D-831, D-832, D-833, D-930.

## Checks

- `python -B .the-way/elements/common/decision_index.py --output .runs/review-whole/i.txt …` with the switches above — wrote the index.
- `python -B .the-way/elements/common/foundation_check.py` at 65655e91 — 0 errors.
- No build and no tests were run at 65655e91: it changes, after 44483edd, five decisions and comment lines in four test files.

## Working copies

`.runs/review-whole/` in the reviewed worktree (the index, the list of sections, one script), removed. No tracked file was changed.

## Unread material

- Of the 98 other decisions listed in full, the *Rationale*, *Rejected* and *Verification*; of the 412 by heading, the entries, save D-18, D-34, D-329, D-482, D-502, D-505, D-532, D-539, D-541 and D-601. None of their headings pointed to a bearing on the change.
- `guidelines/styleguide-browser-view.md` and `.claude/skills/loop2-scene-art/SKILL.md`: not read whole, as the two earlier reports say; this dispatch did not ask for them.

## Searches not found or unclear

- A test that opens the editing of a rule, lets the end-of-run window stand and close, and finds the editing as it was: not found (above, D-311).

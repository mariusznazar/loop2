# Findings of the review of the whole change, second phase (the reviewer's words)

## Blocking

### I1. The tests that hold D-640 and D-539 carry no line `decision:`

- **Place:** `tests/mage-sprites.test.mjs`: the three cases "a worn item of the gear place … hides the starting clothes of that place and of no other", and "the committed sheets of the mage are what the script makes of the committed materials" (the case "the command writes the four sheets of the mage in its starting clothes" beside it).
- **Slice:** 3 (edabba82).
- **What is wrong:** the file holds no line `decision:` at all, and D-640 is named nowhere outside `foundations/decisions.md`. The first three cases hold the sentence of D-640 "A worn item takes the place of the starting clothes of its gear place and of no other."; the fourth holds the sentence of D-539 "A second script, run by hand before the commit and never by the build, joins the parts of the mage into its finished files of `assets/sprites/`."
- **Why it matters:** `.the-way/task-cycle/change/SKILL.md` and `.the-way/elements/decisions/template.md`, "Verification", require the line at a test whose break goes against a decision's sentence. The plan says of its first foundation entry "Slice 3, whose tests quote it", and spec decision 8 brings the permanent case in "with the decision that then holds the rule". Without the lines `foundation_check.py` cannot report a later change of these sentences against their tests, and the return step has nothing by which to trim the pairs of D-640 and D-539 that were written "for now". The sister file has the line for the same sentence about the craftsman (`tests/craftsman-sprites.test.mjs:292`).
- **Evidence:** `git grep -n D-640 -- ':!.the-way'` gives one hit, the entry's heading; `grep -n "decision:" tests/mage-sprites.test.mjs` gives none. The tests do hold the sentences: with the comparison in `seenLayers` turned round, all three worn-item cases fail; with the pack's `mage-run.png` put back, the committed-sheets case fails.
- **To fix:** the line at each of these tests, and in *Verification* of D-640 and D-539 the clause `tests:` with the pairs trimmed to what no test holds (the last part may stay with the return step, as the method gives).
- Contradiction: no

### I2. *Verification* of D-271 says that every sprite file is assigned to a pack; eight files are not

- **Place:** `foundations/decisions.md`, D-271, *Verification*: "every picture file of the sprites having an assignment to a pack in the table of its test, which does not judge whether the assignment is right".
- **Slice:** spans 2 (e1ea397b, which rewrote this entry and this field) and 4 (5761feb9, which changed the table).
- **What is wrong:** the table in `tests/view/icons.test.mjs` assigns `mage-*.png` and `wolf-*.png` to "the game's own drawings", and the test's name says "one of the three packs or … the game's own drawings". The invariant `sprite-credits` was adjusted for exactly this ("the pack of a file that is of a pack"); D-271 was not.
- **Why it matters:** the entry this change writes disagrees with the code (WAY-364, WAY-263). The next drawing task, already running for the craftsman, the bear and the fox, reads here that an own drawing needs a pack, the opposite of the entry's first sentence.
- **Evidence:** the quoted sentence beside `PACK_OF_SPRITE` in `tests/view/icons.test.mjs`.
- **To fix:** "an assignment to a pack or to the game's own drawings".
- Contradiction: yes — D-271

## Minor

1. **A comment explains a number by the old mage's white beard.** `src/browser/view/stage-things.ts:39-40`: "Without it a white beard at the fire would be brighter than they are". The chosen mage's beard is `#1f1a24` to `#64566a`, and no other character has a white one. The number (`EMBER_LIGHT`) shows no fault: the walk at the fire passed. The reason should name what is light now, or say it generally. Within the task (*To do* 6 and 9). Named by the executor of slice 5 as outside its files.
2. **A rule of the style guide can be read against D-640.** `guidelines/styleguide-browser-view.md`, "The screen of a map run", the rule on a creature's sheets: "żadnego piksela nie dorysowuje się". It was written when every creature came from a pack and speaks of standing the feet on the ground by `sink`; since this change the wolf is the game's own drawing and D-640 says that a pose it lacks is drawn in. Limiting the words to the creatures from a pack, or to the placing, removes the doubt. Within the task (*To do* 9).
3. **The comment on the page's padding no longer derives its number.** `src/browser/styles.css`, the shell of the phone layout: "the mage at the right edge ends on column 317 of 336 …, so 304 px must stay". 304 follows from column 319, the end of the shared envelope (336 less 16 px on each side), not from 317. The rule itself is right; naming the envelope's 319 would restore the reason. The plan ordered the 317. Within the task.

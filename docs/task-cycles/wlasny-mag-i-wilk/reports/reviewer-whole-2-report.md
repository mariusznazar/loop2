FAIL d8277093f7f6914e6753b7ee0c6566d00c4618ac

Range: 2b5ba7a0, e1ea397b, edabba82, 5761feb9, a41535c3 and the conflict resolutions of 54311939 (none) and d8277093 (four files). `git rev-parse HEAD` is d8277093. Two blocking findings, both about how the foundation and the tests are tied together; the game itself, the drawings and the code were found right. One Important finding lies outside the task and will still stop the full gate on this branch.

## Critical

None.

## Important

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

### I3. Out of scope: a test function over the size threshold, brought by the merge

- **Place:** `tests/png-check.test.mjs:112`, the callback of "each thing that is not pixels alone is refused, naming the file": 203 lines, the maximum is 200 (D-425, invariant `function-and-file-size`, which is marked not violated).
- **Slice:** none. It goes beyond this task: the file is the same blob as at 30fe571e and comes from b9a746a3 of the drawings page branch. The task's own commits do not touch it.
- **Why it matters:** the full gate fails on this branch, and on `task/strona-przegladu-rysunkow`, until it is mended there and merged again. The checks the orchestrator ran on d8277093 do not include the size test.
- **Evidence:** `python -B -m unittest tests.quality.test_function_and_file_size` on d8277093: 1 of 2 fails and names this one place.

## Minor

1. **A comment explains a number by the old mage's white beard.** `src/browser/view/stage-things.ts:39-40`: "Without it a white beard at the fire would be brighter than they are". The chosen mage's beard is `#1f1a24` to `#64566a`, and no other character has a white one. The number (`EMBER_LIGHT`) shows no fault: the walk at the fire passed. The reason should name what is light now, or say it generally. Within the task (*To do* 6 and 9). Named by the executor of slice 5 as outside its files.
2. **A rule of the style guide can be read against D-640.** `guidelines/styleguide-browser-view.md`, "The screen of a map run", the rule on a creature's sheets: "żadnego piksela nie dorysowuje się". It was written when every creature came from a pack and speaks of standing the feet on the ground by `sink`; since this change the wolf is the game's own drawing and D-640 says that a pose it lacks is drawn in. Limiting the words to the creatures from a pack, or to the placing, removes the doubt. Within the task (*To do* 9).
3. **The comment on the page's padding no longer derives its number.** `src/browser/styles.css`, the shell of the phone layout: "the mage at the right edge ends on column 317 of 336 …, so 304 px must stay". 304 follows from column 319, the end of the shared envelope (336 less 16 px on each side), not from 317. The rule itself is right; naming the envelope's 319 would restore the reason. The plan ordered the 317. Within the task.
4. **The hat of the mage lying dead crosses the muzzle of the standing wolf** (slice 4 review, Minor 1; my judgment as asked). `assets/sprites/mage-death.png`, last frame, beside `wolf-idle.png` placed by `SCENE_FIGHT`: 19 shared pixels on either side, 15 with the old pictures. Minor, and no criterion is broken: nothing is cut or shifted, both figures read at once, and the state overlapped before. It looks somewhat worse, since the tip now lies over the jaw line, as if the wolf held the hat. No number can be moved for it alone: `mageFigure` and `gap` also place the living mage, the craftsman and the met character. Curing it needs a place for the creature beside a dead character, or a changed drawing, which the human did not ask for. I recommend leaving it and naming it with a picture in the request. Not to be fixed in this change.
5. **The glow of a mage lying dead at the right edge passes the frame by one column** (slice 3 review, Minor 1). Columns 271 to 336 of 0 to 335; the lost column is the outer end of a faint ellipse. Harmless, as slice 5 judged after looking. Not to be fixed.
6. **The walks do not state touch and sideways scrolling at 360 px** (slice 3 review, Minor 2, and slice 4 review, Minor 2; slice 5 repeats it). No consequence: no style rule, control or frame size changed. A line in the request's list of what was not checked is enough.

## The two sides of the merge

They hold together, apart from I3, which one side brings alone.

- Both copies of the skill are one blob; "The frames of the mage" and "Variants of a drawing" stand one after the other, and step 5 agrees with the longer section.
- `foundations/part_map.md` keeps the sentence on the browser tests, the wording "for both it may depend on `agent-workflow`" and the sentence on the mage's parts.
- `guidelines/testing.md` keeps the mage's test with its new words and all seven files of the drawings page.
- 54311939 has no resolution of its own.
- The drawings page sets `glow: null` in its own cells and is untouched by the glow boxes. With no variant left it shows the present drawings alone. `assets/sprite-variants/README.md` stays true.

## The task, point by point

- *To do* 6: met. The mage is the same four files everywhere; the numbers counted from the old drawing fit the measured figure (columns 21-42, rows 30-63), and the glow has its own boxes. The craftsman's files and numbers are unchanged, his glow boxes included.
- *To do* 7: met for the chosen case. Unchosen variants and materials are gone, the kaftan stays in `assets/sprite-sources/mage/`. No motion was added since the choice. The night check is not due: `task/krajobrazy-map` is not on `main`.
- *To do* 8: met; no text says the game uses the pack LPC Wolf. The *Rejected* of D-271 keeps the old reasons, as a record should.
- *To do* 9: met, with Minor 1 to 3.
- *To do* 10: met in the binding sentences; I2 in the *Verification*. The parts the task gives to other tasks are left out, and the craftsman's paragraph and the last paragraph are word for word as ordered.
- *Settlements to record*: rows 1 to 4 stand in D-640, the style guide, D-271 and D-415.
- **Acceptance criteria:** none is left unmet by the commits. The first, the human's words with their date, is met only by the text of the request and is still to be written. The second was met in the first phase; the drawings are the same pixels. The third is met by the walks of slices 3 to 5. The fourth is not due.

## Slices with no review of their own

- **Slice 1:** right. Its palettes equal the colours of the committed sheets, 33 for the mage and 28 for the wolf, nothing missing or extra; sizes agree. The claim that the wolf's four edge colours never stand inside the figure holds in all 15 frames, the frame's border counted as outside. "No line of its own, the edge takes the darkest shade of its material" describes what is seen and agrees with the spec. The rule gives its reason under `Decision: none`.
- **Slice 2:** right but for I2. The quotations of the tests follow the new words, and the sentence on the figure of Postać rightly moved to D-550.
- **Slice 5:** right. The boxes stand in the data by archetype, the compiler asks for one for each, and the view names no archetype. The craftsman's comment (about 18 px each side) agrees with his columns 25-39 and 27-57. The own-work checks of slices 1, 2 and 5 fit their weakest points, but that of slice 2 searched for words of the old pack and so missed I2. The takeover of the glow and the credits by slice 5 was walked, each with a verdict; what it left unchecked is listed, and the tile of „Wyślij na wyprawę” was walked in slice 3.

No code exists only to pass a test, no reserved choice was taken, no screenshot is among the commits. The tests of the invariant `sprite-credits` changed with its entry. Trust boundary: the eight new sheets hold alpha 0 or 255 alone (measured) and only pixel chunks; the hostile inputs were tried in the reviews of slices 3 and 4, and the readers they tried changed since only by the merged branch.

## Structure of the code

`change_file_sizes.py 8bc47261 a41535c3`: `scripts/mage-sprites.mjs` 241 to 173 lines, `scene-timeline.ts` 699 to 689, `credits.ts` 408 to 397, `scene.ts` 393 to 426, `scene-picture.ts` 289 to 293, `tests/mage-sprites.test.mjs` 510 to 536. (In that range `drawings.tsx`, `app.ts` and `scene-pictures.ts` are the first merge's.) The task pushed nothing over a threshold and moved no code because of one. `joinFigure` keeps its argument for a worn item, used by the tests and meant for the later task on clothes, as the plan chose.

## Declined to judge

- The look of the mage and the wolf: the human chose both as seen.
- "the rule that only a missing movement is drawn from a figure of a pack" in D-271 names a rule no entry states yet: the task gives this wording and leaves the rule to task 6.
- Figures crossing while a wolf runs to or from the left side: unchanged view code.
- The commits of the drawings page branch and of `main`, beyond I3: not this task's change.

## Checks

- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `node --test --test-concurrency=2` on `scene-timeline-moments`, `icons`, `scene-picture`, `craftsman-sprites` and `mage-sprites`: exit 0, 211 of 211, on the `dist/` found in the worktree, built at 18:16, before the merge; the sources of these tests in the merge differ only by the drawings page's part.
- Two breaks in a copy of the head, as I1 gives: the right cases fail and no others.
- `python -B -m unittest tests.quality.test_function_and_file_size`: fails, I3; run twice, 50 s and 38 s. Not run on a base: the one report lies in a file whose blob differs from that at 8bc47261 and equals that at 30fe571e.
- `reports/reviewer-whole-2-palette-probe.py` and `reports/reviewer-whole-2-edge-probe.py`: exit 0, values above. The first also draws two pictures into my removed directory, so that directory must exist to run it again.
- `python -B reports/reviewer-12-overlap-probe.py`: 19 and 15 shared pixels confirmed.
- `git show --remerge-diff` of both merges.
- Not run, by the handoff: the full gate and a browser. The walks are the executors' claims; I opened none of their screenshots, only the two composed pictures of the overlap and a sheet of all frames.
- No check ran longer than 15 minutes.

## Reach beyond the dispatch

- `reports/executor-11-report.md` and `executor-12-report.md`, section "Walk": to see what the walks of slices 3 and 4 covered.
- `src/browser/view/stage-things.ts` and `assets/sprite-variants/README.md`: other places that speak of the old mage or of variants.
- `.the-way/elements/decisions/template.md`, its skill and `.the-way/task-cycle/change/SKILL.md`: the rule on the line `decision:`.

## Working copies

`.runs/review-whole-2/` in the task's worktree (a partial archive of the head, the index of decisions, probes, two pictures): removed. No git worktree was made.

## Unread material

Decisions of the index of my selection read whole: 8 (D-82, D-271, D-315, D-415, D-539, D-550, D-601, D-640), of 56 listed in full and 349 by heading.

- Decisions that bear on the change and were read only in the index: D-316, D-317, D-322, D-389, D-425, D-445, D-540, D-600.
- `guidelines/styleguide-browser-view.md` (228 KB): read the style of the mage and of the wolf, "The drawings page", "The screen of a map run" and the end; not the rest. The reviewer of slice 4 read it whole.
- `guidelines/testing.md` (191 KB): read to "Trust boundaries" and the changed passage; not the rest.
- `guidelines/coding-browser-module.md`: read to the middle of its last examples, long lines cut.
- `guidelines/coding.md`, `coding-node-script.md`, `coding-content-data.md`: whole.
- Glossary: headings only. Invariants: eight that the change reaches, whole; the others by name and part.

## Searches not found or unclear

- The method asks for the size test in a worktree of the base; equal blobs answered the question without one.

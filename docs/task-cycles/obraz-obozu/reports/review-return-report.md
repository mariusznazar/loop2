FAIL 2c91afabb6decb992326b6fe4f0f244fcf8d5350

# Review of the return step — obraz-obozu

Range `0a72bd54a..2c91afabb`: two commits, `foundations/decisions.md` and comment lines in six test files. No product code changed, and I found no wrong product code. What blocks is that the step says, in *Verification* and by lines `decision:`, which parts are checked, and for six parts this is not so.

How the findings were shown: each part was broken on trial in the product code of a worktree of the head, built, and run against 30 named test files that touch the camp picture, its data, the band, the tutorial's windows or Siedziba (510 tests). All eight breaks (seven for the findings that block, one for a Minor) left all 510 green; a control break turned 2 red. Input, command and output: `reports/review-return-probe.py`, `reports/review-return-probe-tests.sh`, `reports/review-return-probe-output.txt` (the script expects a built worktree `mut` beside it, and the second file beside it as `tests.sh`).

## Critical

None.

## Important (blocking)

### 1. D-389: "taking no click and no key" lost the test the base gave it, and has no pair

- **Place:** `foundations/decisions.md`, D-389, *Verification*; `tests/view/tutorial-picture.test.mjs:83-96`.
- **What is wrong:** on the base, `tests/view/headquarters-screen.test.mjs:2690` ("the picture band is a picture: nothing in it takes the keyboard or a click, and it is hidden from readers", with a line `decision: D-389`) held this part: it looked for `a, button, input, …, [tabindex], [role]` in the band and pressed its parts. The change removed that test. The return step names the part as unchecked, and neither "complies" nor "violates" holds an example of it.
- **Why it matters:** WAY-419: a part to which the base gave a test and which is left with no test and no pair is Important, also where *Verification* names it unchecked. The band still stands in the tutorial's windows, where a control inside the picture would be a stray stop of the keyboard.
- **Evidence:** probe C, `role="button"`, `tabIndex={0}` and an `onClick` on `.camp` in `camp.tsx`: 510 pass.
- **Way out:** the base's check moved to `tutorial-picture.test.mjs`, and the words taken out of the unchecked list; or at the least a pair.

### 2. D-389: the character whose earning loop waits has no test in the band and is not named unchecked

- **Place:** D-389, "and one whose earning loop waits for the things of its list „Zabierz” (D-179) too"; *Verification* of D-389; `tests/view/waiting-character.test.mjs:115`.
- **What is wrong:** on the base that test read `campDrawing(state)` under a line `decision: D-389`. The change turned it to `campFigures`, the camp picture, under D-1690. Nothing now checks the band for such a character: `camp-picture.test.mjs` has a running and a stopped loop, no waiting one. *Verification* does not name the part, and the author's report lists "who stands" as held.
- **Why it matters:** a part that had a test lost it in silence (WAY-419, both clauses).
- **Evidence:** probe W, `campDrawing` leaving out every character with an entry in `state.loops`: 510 pass.
- **Way out:** one assertion on `campDrawing` beside the one on `campFigures`, with its D-389 line.

### 3. D-1691: "reached by the keyboard" is claimed as held and is not

- **Place:** D-1691, "Each character on the picture is reached by the keyboard as a control of its own"; *Verification* of D-1691; `tests/view/camp-view.test.mjs:106`.
- **What is wrong:** the foundation step gave this part the example "violates: a character that the keyboard does not reach". The return step removed it and does not name the part unchecked. The tests call `focus()` and fire clicks, which works as well on an element the keyboard never stops at.
- **Why it matters:** it is a requirement of the task ("Każdą postać na obrazie da się wybrać klawiaturą"), and it now has no test, no pair and no mention (WAY-419).
- **Evidence:** probe K, `tabIndex={-1}` on the control of every character: 510 pass.
- **Way out:** an assertion that each control is a button in the keyboard's order, or the pair back with the part named.

### 4. D-1691: the line of what the character does is not checked, in the close-up nor in the name a reader reads

- **Place:** D-1691, "the line „W obozie …” of its card (D-447)" and "whose name a reader of the screen reads with the line of what it does"; `tests/view/camp-view.test.mjs:106-148`.
- **What is wrong:** every case stands on idle characters, whose line is the bare „W obozie”; the close-up is matched only on `/W obozie/`. What the character does or why its work stops, the point of the line, is asserted nowhere. *Verification* does not name it. The author's report lists both as held.
- **Why it matters:** the exclamation mark says that the work stops, and the close-up is where the task has the player read why. Losing it would go unseen.
- **Evidence:** probes L and A, the line cut to its first 8 characters in the close-up and in `aria-label`: 510 pass each.
- **Way out:** one case with a working or stopped character, its full line written out in both places.

### 5. D-1691: "which follows the character" is not checked

- **Place:** D-1691, first sentence; `tests/view/camp-canvas.test.mjs:95-130`.
- **What is wrong:** the crop is tested for figures at given points and, in the painter, for a character at its place. No case has the painter paint the close-up during a walk. *Verification* does not name the part.
- **Evidence:** probe F, the painter taking the crop from the character's place in place of where it walks: 510 pass.
- **Way out:** one case of the painter with a walk in the memory, or the part named unchecked with an example.

### 6. D-1691: "no names stand there" is claimed as held and is not

- **Place:** D-1691, second paragraph; the line at `tests/view/camp-scene.test.mjs:251`; *Verification* of D-1691.
- **What is wrong:** the foundation step gave the example "violates: a name written on the picture"; the return step removed it and does not name the part unchecked. The test that quotes the sentence checks only where the signs lie; `camp-view.test.mjs` checks that each control has no text, not the picture around it.
- **Evidence:** probe N, a `span` with each character's name inside `.camp-view-stage`: 510 pass.
- **Way out:** an assertion that the stage holds no text, or the pair back with the part named.

Findings 3-6 may be closed by a test or, where the part stays unchecked, by naming it and giving it an example. For 1, 3 and 6 naming alone is not enough, since the base or the foundation step gave the part a test or a pair.

## Minor

- **D-502, *Verification*:** names an unchecked part with no "An agent compares a change with that part" and no pair, against the form of the entry. The pair for the place of the close-up stands in D-1691, so no reader is misled.
- **D-1691, example "a click on a character that opens its screen Postać" removed:** a press that shows the close-up and also changes the address passes (probe G, 510 pass). A press that opens the screen in place of the close-up is caught, so the binding sentence itself is held.

## Findings taken over

none

## What holds

- `62c4c6c8a` (D-04): the sentence on Godot reads word for word as on the base again, and the moved sentence stands whole at the end of *Rejected*. Only that move.
- D-04 and D-532: the sentences on reduced motion, the loading of the pictures and whether they can be drawn agree with `camp-view.tsx` and `camp-canvas.ts` and are held by the cases that quote them.
- D-502: the order from the top, the counts under both tabs, the plaque, the cards, the grid of the chest and the tab at each entering are held by the cases quoted.
- D-1690: the parts not listed as unchecked were followed to their tests: both sizes, the campfire with embers, who stands, dress, the mark, the walk and the entering, 16 places and the further rounds, the freed place, the memory outside the state, reduced motion. The parts listed as unchecked are unchecked. The removed examples are held by tests.
- D-1691: size, steps round and round, one character, 24 px, the arrow, entering, leaving, the empty camp, the choice over tabs and outside the save, the drawing hidden from readers are held.
- The test files changed in comments alone; no assertion was altered, so "Changing an existing test" of `guidelines/testing.md` is not reached. No invariant test changed. No reserved choice. The trust boundary (`assets/sprites/**`) is not touched in this range.
- The author's own-work check names the right requirement, a line that claims more than its test holds, but was made by reading alone; breaking the code is what shows findings 2-6.
- The step alters nothing a user sees; no walk was due.

## Declined to judge

- Whether the other decisions of the whole change (D-54, D-271, D-272, D-396, D-445, D-540) lost a check: the return step did not write them, and the dispatch does not name them.

## Checks

- `git rev-parse HEAD`: the head given. `.the-way` stands on the recorded commit `bbcd3b94`.
- `python -B .the-way/elements/common/foundation_check.py`: "0 errors" (output read, exit code not recorded).
- `python -B .the-way/instruction-files/check_instructions.py`: 0 error, 0 warn, 154 info (output read, exit code not recorded).
- `npm ci` in the worktree, through the shared queue: done.
- `node scripts/build.mjs` and `node --test --test-concurrency=2` on the 8 main files, unbroken head: 150 pass, 0 fail.
- The probe, 8 breaks and 1 control, on 30 named files: results above. Run in the background, not through the shared queue; 17.9 GB were free before.
- Not run: the whole suite, `tests/quality`, `tests/browser`. A search of `tests/browser` found nothing that names the camp picture. Not broken on trial: the parts listed under "What holds", which were checked by reading the assertions.
- No check ran longer than 15 minutes.

## Reach beyond the dispatch

- `tests/view/` of the base and the head, `camp-view.tsx`, `camp-canvas.ts`, `camp-figures.ts`, `camp-picture.ts`, `camp.tsx`, `tutorial-picture.tsx`, part of `headquarters.css`: to compare the entries with code and tests.
- `foundations/decisions.md` on the base and at `9667f0e40`, the *Verification* of D-389, D-502, D-1690, D-1691: to see which parts had a test or a pair.
- *Verification* of D-54, D-272, D-540: to see whether a part of D-389 is named there. It is not.
- the-way: WAY-419, part of WAY-30, and the passage on *Verification* in `elements/decisions/template.md`: for the grade.

## Working copies

- `.runs/review-return/mut`, a detached worktree of the head, with the probe's files beside it in `.runs/review-return/`: removed with `git worktree remove --force`, `git worktree prune`, and the directory deleted. The probe's script, command and output are kept in `reports/` as named above.

**Unread material:** none

**Searches not found or unclear:** none

# Findings of the review of the whole change, range 6f6a61a5..54486d4f, in the reviewer's words

## Blocking

### 1. The check of the instruction files gives two new warnings

Place: `.agents/skills/loop2-scene-art/SKILL.md:208` and `.claude/skills/loop2-scene-art/SKILL.md:208`.

What is wrong: the new sentence "The movements of gathering stand in `src/browser/sim/data/movements-gathering.ts`, which `movements.ts` takes in." names the second file with no directory, and the check reads it as a path that does not exist.

Why it matters: the base has no warning, so the change ends the clean state of the check, and `whole_change.md` counts a warning of this run as Important within the task. The author's report names "2 warnings" and leaves them.

Evidence: `python -B .the-way/instruction-files/check_instructions.py` on the head: `WARN dead-path … :208 movements.ts does not exist`, twice, exit 0. On the base: 0 errors, 0 warnings.

Fix: write `src/browser/sim/data/movements.ts` in both copies.

Contradiction: no
Slice: none

### 2. D-367 is no longer true and is left as it was

Place: `foundations/decisions.md:14268` (statement) and `:14276` (rationale); the code is `mageDrawn` and `effectsAfter` in `src/browser/view/scene-memory.ts` and `flightOf` in `src/browser/view/scene-timeline.ts`.

What is wrong: D-367 says the scene "places the effect at the place the mage stands or walks to at the previous reading", with the reason that "it stands where that mage stood or was walking to". On a crossing of „Obchód” the change places the effect at the place the character has reached, not the place it walks to, and the icon then follows the character round the prop.

Why it matters: *To do* 3 requires the new behaviour, so the code is right and the entry is wrong. *To do* 6 requires the sentences the change makes untrue to be corrected. The next change to these effects would be made, or reviewed, against a rule the code breaks. The author's search for other places does not name D-367.

Evidence: the change's own test "…, the icon of what was gathered lands on the character" in `tests/view/scene-round.test.mjs:203` expects, on a crossing, the place reached (59.5) and not the target of the walk (77). The comment of `effectsAfter` was rewritten the same way.

Fix: correct the clause in the statement of D-367 and its reason, through the skill that records decisions.

Contradiction: yes — D-367
Slice: none

### 3. The test of `scene-picture-coverage` does not hold "no other action"

Place: `tests/view/gathering-movements.test.mjs`, the first test, the map `taken`.

What is wrong: for the other actions the test reads one movement only, `chooseMovement` with the target `null` and the phase `place`. A movement of gathering that another action plays for one of its targets, or on its way, is not seen. The plays of states that are no action are not read either.

Why it matters: *To do* 4 asks for this guard, and the widened invariant says "a movement of gathering that no other resource and no other action names", with the method `test` and "Violated: no". Rows by target are the very form this change uses for gathering, so they are the likely way for another action to take such a movement.

Evidence: `review-whole-probe-coverage.md` beside this report. With „Wytwórz — Opatrunek” playing the movement of moss and „Wyrzuć” playing the movement of the herb on its way, the file gives 4 pass, 0 fail.

Fix: gather the movements from every row of `PLAYS`, its `targets` and both phases, except the rows of „Zbierz” and „Obchód”.

Contradiction: no (the data on the head keep the invariant; its test does not hold the whole of it)
Slice: none

## Minor, within the task


4. `tests/view/drawings-page.test.mjs:33`: the comment "The page's own pictures, which the command puts under `pictures/` beside the page." lost its constant and now stands over `CANNOT`. It describes a directory the change removed.
5. `scripts/drawings.mjs:90`, `checkPicturesOfData`: the name is cut with `address.slice("/sprites/".length)` and the prefix is not checked. `pictures/` has the same length, so by reading, an address `pictures/<name of a sprite>.png` would pass although nothing is copied there now. Every address in the data comes from `spriteOf`, so nothing fails today and no hostile input reaches it. Not run as a probe.
6. `tests/invariants/test_application_build_drawings.py`: the removed cases took with them the one where a name differs from its file only in the case of its letters. No case for `/sprites/` replaces it, while the code still says names are compared as they are written.
7. `foundations/decisions.md`, after D-364: two blank lines where the file has one.

Probe of finding 3: reports/review-whole-probe-coverage.md

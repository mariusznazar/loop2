# Findings of the review of the return step, range 0a72bd54a..2c91afabb

In the reviewer's words. The Minor findings are not fixed.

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

Fix B report (documents of the whole-change review) — samouczek

**Status:** done with concerns (one: code and D-528 now disagree, see Minor 12)

**Commit:** `9d7c8470` — `foundations/decisions.md` (5+/5-), `guidelines/styleguide-browser-view.md` (3+/3-).

## Checks
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, "0 error, 0 warn, 128 info" (was 5 warn).
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors".
- Guideline limit: styleguide grew by 28 characters (174127 -> 174155 by `wc -m`), about 11 tokens at 2.5 characters per token, under the 13-token margin. I did not run the `slice_size.py` method itself (no such script found in `.the-way/task-cycle`); the figure is my own count of the one changed file, so the 127 000 limit is checked by estimate only.
- No code changed, so no test run (token-values, size, screen-focus, account-screen not run: nothing they read changed). No full gate.

## Findings
- **I1 fixed.** Line 1524: `src/browser/sim/first-rule.ts`, `src/browser/sim/pick-reading.ts`. Line 1529: written as `src/browser/view/tutorial-{picture,loop,bracket}.tsx` (brace form, to stay in the size margin); the check reports 0 warnings with it. If a reader wants each path greppable, the brace form is the cost.
- **I2 fixed.** Line 1641 now: "Pasek telefonu leży nad ekranem i jego warstwami; krok go omija jako strefę wolną (D-329). Powód: stoi stale, więc nic nie zasłania „Wejdź →”." "ramkami podpowiedzi" is gone (`git grep` finds nothing else).
- **Minor 12 fixed in the decision's example, not in code.** What the task says: row 13 and D-528's binding sentence — the step of a discovery stands "od razu"; row 17 and item 10 make only the windows wait for the menu „Konto”. The code (`tutorial-tracker.ts:497`, `holder === null && !facts.accountMenu`) holds every hint while the menu is open, so it follows the old example, not the task. I changed D-528's *complies* ("the step of a discovery standing at that band at once, with the menu „Konto” still open under it") and *violates* (adds "or waiting for the menu „Konto” to close"). The binding sentences are unchanged, so the tests that quote D-528 still quote them. Consequence: the code now goes against the example until agent A (or the return step) makes the step of a later moment stand while the menu is open and keeps the wait for windows only. If that code change is not made, the decision's example must go back; I did not touch code.
- **Minor 14 fixed.** D-522, D-528, D-530 `*Rejected:*` filled from task rows 16, 17 and 12 ("What the cycle would otherwise guess"): D-522 the step at a hidden tab, the step waiting for the player to pick it, the tab brought back; D-528 the discovery step waiting for the next discovery, the first-skills window never coming back or only at the first standing of the tab, the bracket window standing over / closing the menu or only at a later editing; D-530 the name in a case the sentence asks for, forms of the sex of the player. Each reason is the one the rationale or the row gives. Written by editing the entries' field directly, not through the `the-way-record-decision` flow (the skill file was read; this was a form fix of one field, no change of binding sentences).

## Defects left uncorrected
- D-528's *complies* example now says the step stands with the menu open; the code does not yet (see Minor 12). Not a code finding I may fix.

## Other places that state what changed
- Searched `ramkami podpowiedzi`, the five bare file names and `once the menu „Konto” closes` over tracked files: only the three lines edited and the D-528 example. Comments in code (`tutorial-tracker.ts:59`, `game-view.ts:125`) say a hint "waits for the menu to close (D-528)"; they describe the code and go with the code change, named here, not changed.

## Own-work check
Requirement most likely unmet: I2 "z reguł i list ekranów znika to, co mówi o ramce podpowiedzi". Check: `git grep -n "ramkami podpowiedzi\|ramce podpowiedzi"` — only the replaced line existed; now none. Not rerun for other phrasings beyond that.

## Unread material
`reports/review-whole-report.md` not read (no finding needed it). `.the-way/elements/decisions/template.md` not read (the skill's read.md not read either; only the field `*Rejected:*` was filled in the form the neighbouring entries use).

## Searches not found or unclear
- `slice_size.py` not found under `.the-way/task-cycle`; the guideline limit was estimated from characters as stated above.

## Working copies
None made.

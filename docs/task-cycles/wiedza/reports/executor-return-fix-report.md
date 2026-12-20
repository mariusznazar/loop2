# Return fix report — wiedza

**Status:** done
**Commit:** `fc120320` — `foundations/decisions.md` (+1/-1).

## What was fixed
Finding 1 (Important): the clause `tests:` of D-499's *Verification* named a test of the belt in `accent` at the left of a section heading "on the screens Wiedza and Mapy". Wiedza has no section heading since the areas went (`src/browser/view/knowledge-view.tsx` has only the title `h2.knowledge-heading`; no `.section-heading` in `knowledge*` sources, `knowledge-screen.css` or tests), and the test that held it was deleted with `knowledge-screen.test.mjs`. The clause now reads "on the screen Mapy". Only the *Verification* changed; no binding sentence of D-499 changed.

**Departure from the projected wording:** the definition's projected D-499 has "on the screens Wiedza and Mapy" in this clause (written before the areas of Wiedza were dropped). The entry departs from it at this one place because the code and tests no longer have what the words name, and a clause `tests:` may name only tests that stand. The definition outside the repository is not changed by this step; the coordinator should carry the same correction there if it is to stay the source.

## Rest of D-499 checked against code and tests
- Other members of the clause: Mapy headings, region headers of "Co daje" and "Postęp", parts of a map page and "Plan wyprawy" — cited by `tests/view/map-catalog.test.mjs:607`, `map-page.test.mjs:587`, `trip-plan.test.mjs:171`; "{k} pkt do wydania" — `character-screen.test.mjs:1824`; item tile with open details — `shared-controls.test.mjs:4497`; blocks over the screen — `over-screen.test.mjs:761`; round-mark dot — `shared-controls`; tile of a thing of Wiedza and step of the tutorial — `knowledge-controls-look.test.mjs`, `tutorial-step.test.mjs:388`. All stand.
- *complies* / *violates* lines name the tile of a thing of Wiedza framed in `accent`, the dot of a tab of Wiedza in `discovery` and the plaque in `accent` as a violation: all match the code (`knowledge-controls-look.test.mjs:159`). The binding paragraphs mention Wiedza only for a tile and the tab dot, both present. No further fault found.

## Checks
- `python -B .the-way/elements/common/foundation_check.py` — 0 errors (citations included).
- `python -B .the-way/instruction-files/check_instructions.py` — 0 error, 0 warn.
- Full gate not run.

## Unread material
`reports/review-return-report.md` (only the findings file was read; its three Minor findings are not fixed this round, as ordered). The definition projecting D-499 lies outside the repository and was not read. `decide_entry.md`, `read.md` of the decision element were not read; I read the `SKILL.md` and made a one-clause *Verification* edit.

## Searches not found or unclear
none

## Defects left uncorrected
none (the three Minor findings of the review are outside this round's order).

## Own-work check
Requirement most likely unmet: another clause of D-499 still naming a test or screen part that no longer exists. Check: `git grep "decision: D-499" -- tests` against each member of the clause and the complies/violates lines, plus the foundation check. Showed: every other member has a citing test or a present element; check 0 errors.

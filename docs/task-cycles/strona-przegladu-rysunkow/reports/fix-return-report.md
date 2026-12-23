# Fix of the return step's review — report

- **Status:** done
- **Commit:** `30fe571e` "docs: :memo: keep in D-600 a pair for new drawings that bring no new picture" (author address the address of the branch history)
- **Files:** `foundations/decisions.md`, 3 lines added, 3 removed.

## Findings

**I1 — fixed.** The finding holds: the two list tests compare picture files and add entries to tables the page already reads, so a new drawing made of pictures already shown, kept in data the list does not name, passes both. In D-600 *Verification*:

- the clause `tests:` now reads "every picture file the scene loads, and an entry added to a table of the data the page reads, standing on the page's list";
- the pair has again, for complies, "a new landscape or a new state of a thing, drawn from pictures the page already shows, also put on the page", and for violates the same "left off the page".

The binding sentences are unchanged. The lines `decision:` at the two list tests stay, since each holds a part of the sentence. Check that shows it: the foundation check below, and the text of the entry; no test can show a pair.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, 0 error, 0 warn, 140 info.
- Tests: none run, since no test or code file was touched.

## Defects left uncorrected

The reviewer's Minor findings, which the findings file does not hold, as `review-return-report.md` states them:

- M1: `tests/view/drawings-motion.test.mjs:2` still cites the spec. My return report said the citations of the spec were removed; this one was missed.
- M2: `tests/invariants/test_application_build_drawings.py:191` and `src/browser/drawings/drawings-list.ts:120` cite D-600 for facts it does not state; I wrote both citations in the return step.
- M3: the unit test of the stage holds the exclusion sentence of D-600, and neither the clause `tests:` nor a line `decision:` names it.
- M4: D-600's "glow" can be read to take in the campfire's glow; "the glow of Otulina" is meant.
- M5: `guidelines/styleguide-browser-view.md` counts the drawings page's rows as a third exception under D-396, which speaks of the game's screens.

## The rest

- **Other places that state what changed:** none; the pair and the clause stand in D-600 alone.
- **Working copies:** `.runs/fix-return/` (an edit script); removed.
- **Unread material:** none of what the findings file and the review report hold. Of `elements/common/way_of_working.md` only the headings were read in this step.
- **Searches not found or unclear:** none.

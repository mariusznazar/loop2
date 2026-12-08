# Fix 2 report — finding of the review of correction 1

## Status

done

## The finding as fixed

Finding 1 (Important): the clause after the semicolon of D-309's *Rationale* said that outside the minutes of an attack „Potem” names the rule the pick takes when the action ends (D-335), which D-335 qualifies in four cases (the fallback up to the end minute, the minute an attack resolves, the screen after the end of a map run, and no action under way).

Fixed. The clause now reads „outside them „Potem” follows D-335.”, the shortest wording the reviewer offered, so the sentence restates nothing of D-335 and points to it. Nothing else of D-309 changed.

## Files changed

- `foundations/decisions.md` — 1 line added, 1 removed (the one clause of D-309's *Rationale*).

## Commit

- `9a844927` docs: the Rationale of D-309 says outside the minutes of an attack Potem follows D-335.

## Checks (command and exit code)

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors".
- Not run: `npm test` (per the handoff; no code file changed, so no focused test was needed).

## Own-work check (section 3 of SKILL.md)

- Requirement most likely missed: that the D-309 *Rationale* clause still reads as a reference to D-335 and does not restate its rule. Check: the text read in place after the edit, with the four cases of the reviewer's finding compared against it. Showed: the clause no longer states the rule outside the attack's minutes; the four cases are left to D-335.
- The foundation check (exit 0) confirms the entry's format; it does not judge the wording, so the reading above is the check of the wording.

## Working copies

None made.

## Reaches beyond the dispatch

None.

## Other places that state what changed

- The earlier fix-report of correction 1 (`reports/correction-1-report.md`) describes the old clause („outside them „Potem” names the rule the pick takes when the action ends (D-335)”). That report is a record of the earlier stage and is not changed here; the current wording is in `foundations/decisions.md`.
- No other place in `foundations/`, `guidelines/` or `src/` states that rule outside an attack's minutes.

## Defects left uncorrected

- none

## Unread material

- none of the handoff's named material; the reviewer's findings file was read whole.

## Searches not found or unclear

- none

## Choices made, with the way rejected and its cost if wrong

1. The shortest wording the reviewer offered, „outside them „Potem” follows D-335.”, rather than the longer „names the rule the pick takes when the action ends, save where D-335 gives another”. Rejected: the longer one, which states the rule again and so keeps the restatement the finding objects to. Cost if wrong: a reader of D-309 alone must follow the reference to D-335 for the rule itself.

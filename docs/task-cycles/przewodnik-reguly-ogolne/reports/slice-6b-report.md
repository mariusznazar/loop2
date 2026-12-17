# Slice 6b report

**Status:** done

Commit: 0fe9a41b (branch task/przewodnik-reguly-ogolne).
Files: guidelines/styleguide-browser-view.md, rule `### Sections of screens`: text, Good and Bad rewritten; Decision D-38 and Invariant none kept. Nothing else touched.

Finding fixed: the rule now gives both forms (the section is a description until the code holds the screen whole; the finishing change turns it into Decision / one file line / list of rules with reasons), the move of a rule to a general rule when a second screen gets it, and that the code of a finished screen is a pattern to compare with, not a specification.

Checks:
- `python -B .the-way/elements/common/foundation_check.py` (run after `git add`): no error mentions the styleguide; all remaining errors are lines "the quotation stands in no binding sentence of D-..." in tests/view/*.test.mjs, left from earlier stages.
- Full gate not run (held back).

Own-work check: requirement "Good and Bad each in one line" checked by reading the edit; each is one line.

Other places that state what changed: searched for the old wording ("jakie ma stany z komunikatami") in the styleguide; the one remaining mention is in the new rule text as the description form, intended. No other place changed.

Defects left uncorrected: none
Unread material: none
Searches not found or unclear: none
Reaches beyond the dispatch: none (also read `.the-way/task-cycle/change/fix.md`, named by the skill)
Working copies: none made.

# Findings for the second, narrow fix

The day's advisor, answering for the requester (not confirmed by the requester), allowed one extra
round over the process's rule: "strike 'or leaves', since the player cannot bring it about, and add
one test for the second kind of step, where none holds it today". There is no third round.

From the review of the fix, in the reviewer's words:

**FI-1. D-1551: "or leaves" and, for a step of a later moment, the whole rule have no test, and *Verification* says `none`.** Blocking, within the task (commit `f6f4e001b`).

- Place: `foundations/decisions.md`, D-1551; `src/browser/view/controls/react-tutorial-step.tsx`, `signMoved`; `tests/view/tutorial-step.test.mjs:1338`.
- What is wrong: the sentence binds a row that "comes or leaves" and "a step of the tutorial", so both kinds of step. All three cases of the test add a row, and all draw a step that is not of a later moment.
- Fix: a case for a step of a later moment; and the words "or leaves" taken out of D-1551 and out of its question, since no way was found for a player to meet it. The code may stay as it is.

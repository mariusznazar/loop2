# Executor 4 — fix report (blocking finding of the review of slice 4)

**Status:** `done`

**Commit:** `c86c5d04` on `task/wiedza`: `docs: :memo: say in D-519 that bringing the hints back takes the mark off, the pause staying` (2 files, 4 insertions, 4 deletions; `foundations/decisions.md` and `tests/sim/hints.test.mjs`).

**Checks**
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: exit 1, 6 errors, all of them `the quotation stands in no binding sentence of D-416` in `tests/view/knowledge-lines.test.mjs` (lines 56, 98) and `tests/view/knowledge-screen.test.mjs` (lines 166, 189, 190, 281), the later-slice errors the coordinator listed as expected. No error concerns D-519 or the hints case.
- `npm test -- tests/sim/hints.test.mjs`: exit 0, 18 of 18 pass.

Full gate not run.

## What changed

`foundations/decisions.md`, D-519, edited in place, in the three places the findings named:
1. Second paragraph: one sentence added after the existing two, which keep their wording: „Bringing the hints back (D-280) takes the mark off such a map run too, and its pause stays as it is.” The paragraph now has three sentences (the template allows one to three) and well under 300 words; the binding sentences together stay under 600 words.
2. *Verification*, `tests:` clause: added the case of `tests/sim/hints.test.mjs`, „restoring the hints takes the tutorial's mark off a first map run waiting in its pause, and the pause stays”, with the words of the mark taken off by bringing the hints back and the pause staying.
3. *Rejected*: appended „For the sentence on bringing the hints back, what was weighed is `unknown`.” (the template's rule for a sentence the cycle writes on its own; no way of the human's statement names a rejected way for this sentence).

`tests/sim/hints.test.mjs`, line 585: the `decision:` line of the new case re-pointed to the amended sentence: `// decision: D-519 "Bringing the hints back (D-280) takes the mark off such a map run too, and its pause stays as it is."`

I kept the existing sentences untouched on purpose: several tests quote the first sentence of the second paragraph word for word (`tests/sim/tutorial.test.mjs` lines 121 and 141, and `tests/view/tutorial-paths.test.mjs` line 389), so changing them would have broken those quotations.

Not changed: *Rationale*, *Scope*, *Based on*, *Relations*, *Origin*. No invariant derives from D-519 (grep finds it only in `foundations/decisions.md`).

## Method followed

Read whole: `.the-way/task-cycle/skill/foundation_step.md`, `.the-way/elements/decisions/skill/SKILL.md`, `read.md`, `decide_entry.md`, `template.md`, and `elements/common/way_of_working.md` (the reading, search and step 4 sections). Applied: an edit in place of the current decision (template "Changing a decision"), the binding-sentence limits, the rule for *Rejected* of a sentence the cycle writes, the `decision:` quotation rule, and the foundation check run with `--skip-test-citations`.

## Unread material

- `.the-way/elements/decisions/skill/projected.md` and `elements/common/rules.md`: not read; the amendment is not in projected mode and the edit is inside an existing entry. The template's rules of form were read through `template.md`.
- The rest of `decide_entry.md` after its first steps (the collision search) and `template.md`'s lines after its *Relations* section: not read in full; the entry's relations and precedence rules do not change (no `narrows` or `derives` line was touched).
- The full text of the D-482 and D-280 entries, which the amended sentence cites by number: not opened (the citation only names them, as the existing sentence does).

## Searches not found or unclear

- Whether the decision's quoted `decision:` lines of the other tests would have failed the citation check: I checked by grep, and the amendment only adds a sentence, so those quotations hold; the foundation check run (with `--skip-test-citations`, as the coordinator asked) does not check the test citations, so that claim is by reading, not by the script.
- Prettier on `foundations/decisions.md` reports a style warning. The base file already has the same warning (it uses `*emphasis*` where Prettier prefers `_emphasis_`), and Markdown is not in the gate's Prettier set (`guidelines/coding.md`, Formatter, covers TS/JS and Python). Not caused by this edit; not changed.

## Defects left uncorrected

- The Minor finding of the review (the comment of `tests/sim/tutorial.test.mjs`): not fixed in this round, as the coordinator directed.
- The six D-416 quotation errors of the foundation check: from later slices, as the coordinator said; left.

## Own-work check

- Requirement: the amended D-519 must state that bringing the hints back takes the mark off, the pause staying; its *Verification* must name the case; the case's `decision:` line must quote the amended sentence word for word.
- Check: `grep` of the new sentence in `foundations/decisions.md` and `tests/sim/hints.test.mjs`; `foundation_check.py --skip-test-citations` (its only errors are the six D-416 ones); `npm test -- tests/sim/hints.test.mjs` (18/18).
- Result: all met. The sentence in the test's `decision:` line is identical to the one in the entry.
- Also checked: the three existing `decision:` quotations of the first sentence of the second paragraph (tests listed above) still match, because that sentence is unchanged.

## Working copies

The temporary logs and the base copy used for the checks were removed. `.runs/checks/` and `.runs/local-start/` from the earlier walk stay as before (kept until the cycle ends, per the play skill).

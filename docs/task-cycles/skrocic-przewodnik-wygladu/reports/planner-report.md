# Report — planner

- **Status:** done with concerns
- **Plan:** `.runs/task-cycles/skrocic-przewodnik-wygladu/plan.md` — 11 slices, one foundation entry (D-931).
- **Final size report:** `.runs/task-cycles/skrocic-przewodnik-wygladu/plan-size.md` — every slice fits; slices 2 to 9 and 11 fit by ranges of `guidelines/styleguide-browser-view.md`.

## How the sizes were measured

Slice 1 takes the padding out of the tables, so the later slices were measured with `python -B .the-way/task-cycle/slice_size.py <plan> --root <tree>`, the tree being the base with the nine padded guideline files stripped. The same script on the worktree as it stands, with the padding, also reports that every slice fits, slices 2 to 9 and 11 by ranges (largest: slice 8, 135 195 tokens), so the plan can be measured again without that tree.

The list of removed sentences grows from slice 2 to slice 9 and is in no *Read*, since the file does not exist yet; the slices search it and do not read it whole.

## Concerns

1. **The copies in `.runs/guidelines-lite/` differ from the originals in more than padding.** The two tables of colours in „The style of the mage and of the wolf” stand in a list with an indentation of two spaces; the copy holds one, 21 lines, so 196 022 characters against 196 043. Copied back, it would take the tables out of the list. Slice 1 says never to copy from there.
2. **Eight of the seventeen files carry `|---|---|`, with no spaces, under the header.** They have no padding. The plan leaves them and lets the test accept both forms; the task's words fit both. Way rejected: one form in all files.
3. **The number in D-931 is known only at the end.** The foundation step writes 170 000; slice 11 corrects it if less than 7000 characters are left. The whole file has to come to at most 163 000 characters for 170 000 to stay; it is 196 043 without padding, of which 146 418 are general rules, so about 33 000 have to go, plus the length of the new rule. After a fix of the review the orchestrator has to measure the length again, since the task counts it on the finished file.
4. **D-931 needs a pair of examples (`complies`, `violates`) when it is written**, or the foundation check reports it as held by nothing until slice 11 brings the test. The part on raising the limit and on not moving rules out of the repository is held by no test and keeps its pair.
5. **Removals are judged with no mechanical proof.** Slices 2 to 9 carry the model class `same` for that reason. The review of the whole change should take the list `reports/removed-sentences.md` and compare a sample of its places with the sentences.
6. **The closing paragraph of „States of shared controls”** says that a control departing from the list of states stands there with its path and reason. Once reasons of the kind „does not apply” may stand on the kitchen-sink page alone, that sentence is too wide; slice 3 brings it in line, by item 4 of *To do* and D-45.

## Guidelines missing or uncertain

- None missing. Neither `guidelines/coding.md` nor `guidelines/testing.md` says how the files of `guidelines/` are formatted; the plan leaves that to the message of the new test and to `.prettierignore`, since the content of the other guidelines is outside the task.
- `src/browser/view/rule-row.tsx:151` names a styleguide rule "The marked words" that the styleguide does not hold. It stood so on the base and lies outside this task.

## Order of the slices and the styleguide's example

The example „Plan of a user-interface change” orders environment, values, one screen and its states. This change alters no screen and no value, so the example does not apply. The order here: the format and its test, then the general rules with „States of shared controls” first as the task asks, then the comments that depend on it, then the rule, the limit and the test, which need the finished length.

## Reaches beyond the dispatch

- `.the-way/product-guidelines/reading.md`, `template.md`, `styleguide/template.md` and WAY-168, WAY-312, WAY-422 in `.the-way/foundations/decisions.md` — the form the styleguide has to keep and what the pinned process already says on removing sentences.
- `.the-way/task-cycle/skill/foundation_step.md`, `.the-way/task-cycle/skill/planning.md`, `.the-way/task-cycle/change/slice.md`, `.the-way/elements/common/foundation_check.py` (its description) — when D-931 is written and what the check asks of it.
- `foundations/invariants.md`, seven invariants of the styleguide and of Prettier — possible places of removed sentences.
- `scripts/test.py`, its first 150 lines, `tests/quality/test_quality_invariants.py`, by search, and `package.json` — how a new test enters the gate.
- `src/browser/kitchen-sink/run-control-samples.tsx`, `sample-parts.tsx`, `tile-kind-samples.tsx`, in part — the comments of item 7 of *To do*.
- `.runs/heavy/heavy.py` — the form of its command.

## Checks run

- `slice_size.py`: exit code 0, on the stripped tree and on the worktree.
- `foundation_check.py` on the base: 0 errors. `check_instructions.py` on the base: 0 errors, 0 warnings.
- A script compared each range of `foundations/decisions.md` in the plan with the heading of its decision: no difference.
- No test was run; the plan changes no file git tracks.

## Working copies

All stood in `.runs/planner/`: throwaway scripts, `stripped/` (the guidelines without padding) and `tree/` (an export of the base with those files, no git worktree). The whole directory was removed before the return.

**Unread material:**

- `guidelines/styleguide-browser-view.md` (copy): lines 1 to 1728 and 1969 to 1993 read whole; the sections of screens and the list of accounts, lines 1729 to 1968, only in their headings, sizes and the first lines of „The screen Siedziba”, since no slice changes them.
- `guidelines/testing.md` (copy): the opening, the rule „Test files in the gate” and most of the recipe of the unit test; the rest by headings.
- `guidelines/coding.md` (copy): by headings. `guidelines/coding-python-script.md` (copy): whole. `coding-browser-module.md` and `coding-browser-api-client.md`: not read.
- Decisions: D-32, D-38, D-40, D-45 and D-425 whole; D-44 in part; D-274, D-276, D-499, D-500 and D-501 only by heading and size. The other decisions the slices read were chosen by the numbers the rules cite, not by reading them.
- `foundations/part_map.md`: the parts browser-view, build-tools and agent-workflow whole.

**Searches not found or unclear:** whether the form `|---|---|` counts as padding for item 1 of *To do* is not said outright; see concern 2. Nothing else.

**Open questions:** none that hold the plan back.

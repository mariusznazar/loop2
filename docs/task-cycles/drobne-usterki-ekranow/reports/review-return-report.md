PASS aa93e981d6b43b0cb11b689fd62bb46cbf700d7a

Range reviewed: `8182c301..aa93e981`, the return step: one new environment fact, `stryker-mutation-range`, and its name added to *Based on* of D-94. No code, test or guideline changed.

## Findings

- **Critical:** none.
- **Important:** none.
- **Minor:**
  - **R-1.** `foundations/environment_facts.md:611`, the second passage of *Source*: `mutateDescription.some((range) => locationIncluded(range, path.node.loc!), ))` is a fragment. Its last `)` closes the group opened before `mutateDescription`, outside the quotation, so the passage is neither one statement nor one line of code, which `elements/environment-facts/template.md`, section "Source", asks for. The words do stand in the source in that order and support the sentence, so no reader is misled. Quoting `locationIncluded(range, path.node.loc!),` alone would do.

## Judgement of the entries

- **The fact is true.** Both cited files at the pinned commit hold the passages, and the package there is version 10.0.0, the version installed here. The installed code has the same expression and the same comparison. A probe of the installed tool agrees with both halves of the sentence (below).
- **D-94 rests on it.** The binding sentence that every range is written `<from>-<to>`, and the rationale about a cut function and a line with no end, would come into question if the tool changed. That is what *Based on* is for. The binding sentences did not change, and they still match row 11 of *Settlements to record* and point 12 of *To do*.
- **The other places agree.** `guidelines/testing.md`, "Mutation testing", and `README.md:96` say the same. No other tracked file states how a range is read.
- **Settlements.** I searched the decision log for the distinctive words of rows 1, 2, 3, 5, 7, 9, 10, 11 and 12, and `loop2-play` for row 13; each is there. Rows 4, 6 and 8 I did not search for again; the reviews of the whole change and of its fix passed them.
- **The author's walk.** "No change of behaviour" agrees with the diff.
- No invariant test changed, no reserved choice was taken, no screenshot was committed, and `src/server/**` is untouched in this range.

## Declined to judge

None.

## Checks run

- `git rev-parse HEAD`: the head given. `git diff --check 8182c301 aa93e981`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings.
- `npm test -- tests/quality/test_quality_invariants.py`: exit 0, 8 tests.
- `npm test -- tests/quality/test_mutation_test_selection.py`: exit 0, 1 test. A first call that named both files at once was refused by the runner, which takes one file.
- Both cited source files fetched with `curl` and compared with the passages by eye.
- A Node probe of the installed StrykerJS 10.0.0, exit 0:
  - `MUTATION_RANGE_REGEX` refuses `a.ts:2` and `a.ts:2:1`, and accepts `a.ts:2-2`, `a.ts:2-4` and `a.ts:2:1-4`.
  - The instrumenter ran on a six-line function with an `if` block on lines 2-4. Range 2-4 mutates the block; range 2-3 leaves the block out and still mutates the condition on line 2 and the sum on line 3; range 2-2 mutates only the condition; range 1-6 mutates everything.

Not run, by the dispatch: the full `npm test` and `progression`. Not run by choice: Node tests, since no code or test changed, and a full StrykerJS run, since the probe answers the question of the fact.

## Reaches beyond the dispatch

- `.the-way/elements/environment-facts/template.md` and its skill's `SKILL.md` and `write.md`: the form of the new entry.
- `.the-way/task-cycle/skill/return_step.md`: what the step had to do.
- The fact `stryker-simulation-execution`: the same source and commit.
- `guidelines/testing.md`, the section "Mutation testing" only, and `README.md:96`: other places that state the behaviour.
- D-432 and single lines of other decisions, found by search: whether the settlements stand in the log.
- `review-fix-report.md`, its first 40 lines: what the earlier review covered.

## Working copies

`.runs/review-return/` held the probe and two test logs. Removed.

## Unread material

none

## Searches not found or unclear

none

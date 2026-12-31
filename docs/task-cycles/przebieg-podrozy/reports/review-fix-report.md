PASS c839ff90aaefba5b3721a1d1d32eca37edc28dfe

Review of the fix `e953709bed23f4693212cba76cbbff8c219d8fc9..c839ff90a` against `reports/review-whole-findings.md` (Minor findings alone). `src` is unchanged. 4 of 4 findings fixed, none contested, no new Critical or Important finding in the diff.

## The findings

- **M1, fixed.** Three new tests in `tests/sim/journey-paths.test.mjs`. I broke each named survivor again in a copy of the build (`37:7`, `41:5` both ways, `41:25`, `44:5`) and the file now fails for each. `37:35` I did not break; it makes the same wrong answer as `37:7` in the tie the new test holds.
- **M2, fixed.** Two new tests in `tests/sim/journey-run.test.mjs` and one in `tests/sim/journey-beside.test.mjs`. Breaking `105:24`, `194:7`, `213:17`, `226:13`, `377:7` and `396:17` now fails the file that is to see it. The tests use character 2 with a stick in the hand, so the wrong character and lost gear both show, and they assert required behaviour, not the form of the code.
- **M3, fixed.** D-720 now says „Idź — wędrowcy” and „Idź — obóz” are shown as „Idź — ognisko” is, and `tests/view/doing-movements.test.mjs` quotes it and holds it. D-443 says why „Idź — obóz” keeps a kind of its own. Both agree with the code. The tests of the walk to the camp use that kind, though no `decision:` line quotes the new sentence of D-443.
- **M4, fixed.** *Rejected* of D-1010, D-290 and D-368 says what was weighed is unknown. D-1010, D-200, D-389 and D-453 derive from D-1160.

## Critical, Important, Minor in the fix diff

None.

## Notes outside the fix diff

- Minor, not reopening the review: the author names, and leaves, wording in *Rejected* of entries the change wrote. In D-71 a rejected way comes from the task's column of what would otherwise be guessed; in D-200 a cost is worded by the author; D-128, D-387, D-389, D-200 and D-1166 lack the line that what was weighed is unknown. No sentence that binds is affected.

**Declined to judge:** none.

## Checks run

| Check | Result |
|---|---|
| `python <reports>/review-fix-mutants.py <copy>`: 11 breaks and 3 runs unbroken | unbroken: exit 0 three times; all 11 breaks detected (exit 1) |
| `node --test --test-concurrency=2` on `tests/sim/journey-paths`, `journey-run`, `journey-beside`, `tests/view/doing-movements`, `scene-picture` | exit 0, 147 pass |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings, 154 info |
| `npx prettier --check` on the four changed test files | all formatted |
| Search for other places that state the sentences the fix altered in D-720 and D-443 | none left with the old text |

Not run: the whole suite, which the orchestrator orders on GitHub; ESLint and the size test, which the author ran (the size limit on a file does not cover `tests/`). Mutation testing by the tool is not repeated for a fix (D-94).

Commands over 15 minutes: none.

**Reaches beyond the dispatch:** none. The tests ran on the build that stood in the worktree, made after the last change of `src`.

**Working copies:** `.runs/review-whole/mut`, a copy of `dist/` and `tests/sim/`: removed with its directory. Left in `reports/`: `review-fix-mutants.py`.

**Unread material:** none.

**Searches not found or unclear:** none.

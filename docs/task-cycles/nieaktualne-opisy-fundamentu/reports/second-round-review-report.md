PASS 72d43fa6796ab56a411b933534a676d6a481197d

Review of the range `a989be25f..72d43fa67` (3 commits, 4 files), and of that range alone. All four findings of `whole-fix-review-report.md` are closed. No new finding. HEAD is the head given; the tree is clean.

| Finding | Judgement |
|---|---|
| 1, Important: the row of `assets/sprite-sources/` | Closed. `guidelines/testing.md:247` now says that the boundary has no invariant and that the review of each change to the script and the materials stands in for it. That agrees with *Trust boundary* in `foundations/part_map.md:30` and with what the paragraph above the table asks. D-273 is no longer named as the stand-in. |
| 2, Minor: D-317 | Closed. The run of a creature is out of the unchecked parts; the line and the test at `tests/view/scene-fight-end.test.mjs:129` hold it. The other unchecked parts stand as before. |
| 3, Minor: D-337 | Closed. The test at `tests/view/shared-controls.test.mjs:768` carries the line, and the part is out of *Verification*. The added assertion on the background of the open cell is right: the quoted sentence speaks of both cells, and the test had checked only the one under the pointer. |
| 4, Minor: the name with `?` | Closed. Each name of the case must now bring the words "the page cannot ask for", which only the refusal at `scripts/drawings.mjs:91` writes. The next check, which let the case pass before, says "assets/sprites/ holds no …". The case can no longer pass without the refusal. The fixer saw it fail that way; I judged it by reading both messages and did not repeat the trial. |

## Checks

| Check | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | no error |
| `npx prettier --check` and `npx eslint` on the changed `.mjs` file | 0, 0 | clean |
| `ruff check` and `ruff format --check` on the changed `.py` file | 0, 0 | clean |
| `git diff --check` on the range | 0 | clean |
| `npm test -- tests/view/shared-controls.test.mjs` | 0 | 191 pass |
| `npm test -- tests/invariants/test_application_build_drawings.py`, through `heavy.py` | 0 | 16 pass |

Not run: the whole gate, the type check and the quality tests. I did not look up CI for this head; it has to run on the last commit before the merge.

No tracked file changed and no working copy was made.

**Unread material:** none for this range.

**Searches not found or unclear:** none

PASS 0e211f32abf39dc78fe87e8834960fa8c44cde85

Range `3ad09c9a..0e211f32`, one commit, against `return-findings.md`. All three blocking findings are fixed. Nothing new is Critical or Important.

## The findings of the file

1. **Fixed: every created character takes the mage.** The docstring of `runnerArchetype` now says "otherwise `CREATED_ARCHETYPE`", which is what the function returns; the comment in `tests/sim/repertoire.test.mjs` says "The predispositions of the mage". The author also corrected a comment in `tests/sim/data.test.mjs` and a test name in `tests/sim/team.test.mjs`. The search across line breaks finds no such statement left.
2. **Fixed: a new game knows „Zawsze” and „Eksploruj” alone.** The test name and every comment I listed now name the archetype of the mage, and so do three further places the author found (`judging`, `knowledge-seen`, `player-map-run-pace`). The „Zbadaj” corrected in `judging.test.mjs` was no action of the game: „Eksploruj” is right.
   - The test in `repertoire.test.mjs` is also stronger. `completeUnderstanding` takes its default archetypes from `newUnderstanding()`, the code under test, so before the fix the archetype part compared the code with itself. My first review called that assertion right and missed this. `archetypes: ["elementalMage"]` is now written out.
3. **Fixed: the picture band drawn from the mage's files.** `README.md` says "drawn from the same files of their archetype and of the campfire as in the scene". The *complies* example of D-271's *Verification* said the same old thing and is corrected; it agrees with the entry's binding sentence, which is untouched.

## Minor

None new. The three Minor findings of `review-return-report.md` were not in the findings file and are unchanged: the first bend frame in `run-screen.css:1306` and `styleguide-browser-view.md:1704`, the 165-character comment line in `body-row-cells.tsx:3`, and the docstring of `createCharacter`. They block nothing.

## The fix itself

Only comments, two test names, one expected value, a README clause and one example of D-271 changed. No product code, no invariant's test expectation: `player-map-run-pace` and `minute-span-split` hold invariants, and only their header comments changed. No other file cites the old test names.

## Declined to judge

- *Rationale* and *Rejected* sentences that name „Zawsze” and „Eksploruj” alone, such as `foundations/decisions.md:6595`: the return step leaves those parts as they are.

## Checks

| Command | Result |
|---|---|
| `npm run build` | exit 0 |
| `npm test --` each: the twelve changed test files, `tests/view/icons.test.mjs`, `tests/quality/` test_quality_invariants, test_function_and_file_size, test_mutation_test_selection | exit 0 each |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 errors, 0 warnings |
| `npx prettier --check` and `npx eslint` on the 13 changed code files | exit 0 each |
| Search over the files git lists, `.the-way` and `.agents` left out, across line breaks and comment marks: created character, new game with alone/only/nothing, „Zawsze” with „Eksploruj” in both orders, the scene's mage, mage files | no place left that states the old thing as today's |

Not run: the full gate and `progression` (forbidden by the handoff); the mutation run. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `tests/sim/understanding-fixture.mjs`: what `completeUnderstanding` fills in, to judge the changed assertion.
- `foundations/decisions.md`: the hits of the search, as passages.

## Working copies

None. The ignored `dist/` was rebuilt; no tracked file changed.

## Unread material

- `return-report.md`: the appended section and the parts read in the first review.

## Searches not found or unclear

None.

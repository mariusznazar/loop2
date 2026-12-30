FAIL 773dc485a721c72f9d28f5458d93bd61fa2cbb3c

Range `691d0f6f6..773dc485a`, whole change, one author, no plan, so no finding names a slice.

## Findings

### Critical

None.

### Important

**1. The part of D-1232 on „robi to {archetyp}” is held by a test that asserts nothing about it, and nothing says it is unchecked.** In scope (task.md line 34 gives this order of the reasons). Blocking.

- Place: `tests/view/walk-fields.test.mjs:263-282`, the case „„robi to {archetyp}” stands over „już na liście””; the code `src/browser/view/rule-picks.ts:396`, `taught ?? (beside.includes(id) ? PICK_REASONS.onList : lacked)`; the binding sentence and *Verification* of D-1232, `foundations/decisions.md:12894-12901`.
- What: the case computes its expected value from the reason of each thing alone, `alone?.startsWith("robi to") ? alone : ON_LIST`. In its game (a mage on `forest`) no thing of „Idź” has such a reason: the eight cells give `null` or „nie ma go na tej mapie”. So the branch the case is named for never runs, and the case has no precondition that would say so. Nor can another game give it: over the 3 archetypes, every map and every resource, 1080 combinations, the reason of „Idź” is always `null`, since every archetype teaches „Idź”.
- Why: the line `decision: D-1232` makes a later reader and a later reviewer take the order as protected, and it is not. The change writes a binding part with no invariant, no test that holds it and no mention in *Verification* that it is unchecked (review method, section 3, WAY-419), and a test that asserts nothing of its title is Important by the same section.
- Evidence: with the order in `rule-picks.ts` turned round, „już na liście” before „robi to”, all of `walk-fields.test.mjs` passes: line `SURVIVED pick: on list before robi to` of `reports/review-whole-breaks.log` (made by `review-whole-breaks.py`). The reachability is `reports/review-whole-probe-taught.mjs`, whose positive control gives „robi to mag” at „Wyczuj” and „robi to rzemieślnik” at „Odłup”.
- The code itself has the order the task asks for. Ways to mend: name in *Verification* of D-1232 that this part is unchecked, with an example of complying and violating, because no archetype lacks „Idź” today, and rename the case to what it does hold; or let a case reach the branch with a repertoire made for it. The author chooses.

### Minor

**2. One case cites a sentence of D-547 that does not say what it checks.** In scope, not blocking. `tests/sim/walk-things.test.mjs:488` cites „In that use only the rules of the function in which the thing stands are passed over…” over the case of the reader that turns an „Idź” with a lost thing into a gone action. The sentence is about a use of a function; the one that fits is the first of D-547, that such an action stays in its place as an element that does not work. A reader who follows the citation from D-547 looks for the wrong behaviour. Line 321, over the case of a use, cites it rightly.

**3. A doc comment was extended without being wrapped.** In scope, not blocking. `src/browser/view/rule-pick.tsx:468` has 177 characters and names „them” far from the fields it speaks of; the neighbours wrap near 110. Style only.

**4. The frame of the marked field in `accent` stands in no binding sentence.** In scope, not blocking. `src/browser/program-panel.css`, `.walk-thing.marked`; `foundations/decisions.md`, D-1232; `guidelines/styleguide-browser-view.md`, the line on the fields of „Idź”. D-499 says that `accent` stands „only in the uses this decision names”, and its rationale that a use of one place beyond them stands in the decision of that place, which narrows D-499. The nearest named use is „around or at the left of the thing whose details stand open beside its list or over it”; a field whose list of things stands under it is not plainly that, and D-499 gives „the chosen cell of a picker framed in `accent`” as a violation. D-1232 names the frame only in *Verification*, with no relation to D-499, while the styleguide cites D-499 for it. The colour itself is right: it is the mockup the author of the game chose (M1 a), and D-40 and D-279 give `accent` to what stands open and to the place the player is at, which is why this is Minor. A reader who holds the field against D-499 alone would call it a fault. Mending: one sentence on the frame in the binding text of D-1232 and the relation `narrows D-499`.

**5. A field is 2 px higher than the button beside it.** In scope, not blocking. `src/browser/program-panel.css`, `.walk-thing`: the frame stands round buttons that already hold `--control-height`, so in the computer layout the field is 42 px high and „+ jeszcze jedna rzecz” 40 px, and on the phone about 50 and 48. The mockup draws both of one height, and the styleguide (Main button, secondary action and tab) gives a plain button 40 px and a control the height its mockup draws. The two stand centred in one row, so the player hardly sees it.

## Declined to judge

- D-289 and D-306 do not name D-1232 in their own text: the author reports the limit of words as the reason, and D-1232 carries the relations `narrows D-289` and `derives from D-306`.
- A name of a gone „Idź” over 100 characters costs its program (D-547): behaviour of today that several things only bring nearer; no names of the data reach it.
- The merge with the target branch, which moved, and the save version 46 of the parallel task: set outside by the handoff.
- The answers of the agent given in the author's name in D-1230 to D-1232: the decisions say themselves that he has not confirmed them, and the orchestrator holds them.

## Parts neither checked nor named:

- D-1232, the order „robi to {archetyp}” before „już na liście” (finding 1). Every other binding part of D-1230, D-1231, D-1232 and of the changed sentences of D-26, D-310 and D-1141 has a test or stands in *Verification*.

## Checks the product gives this review:

- Mutation testing (`guidelines/testing.md`): StrykerJS was started twice and gave **no result**. The first run, 593 changes over the changed and the moved code with 4 test files, was stopped by me at about 10 minutes; the second, 180 changes with `walk-things.test.mjs`, ended at its limit of 7 minutes. In its place I broke 13 places by hand, each with a build and the one test file that is to catch it: 12 caught, 1 survived (finding 1). Not covered by any break: `variable-edits.ts`, `understanding.ts`, `program-check.ts`, `character.ts`, and the code moved into `carried-elements.ts` except its words of a gone „Idź”.
- Tests of an invariant changed by the change: `tests/sim/walk-target.test.mjs` and `tests/sim/walk-feasibility.test.mjs`, together with the rows `walk-target` and `walk-feasibility`. Both read stricter, not weaker: one thing as before, and several beside it.
- Documents of the version and the shape: version 47, the document of version 45 and the cases of refusal by shape read and run; version 46 is left to the parallel task.
- Size of functions and files: the test passes. `carried-elements.ts` is the code of `carried-programs.ts` moved whole, with one subject, words and identifiers of an element of an older program; the split follows a subject and not the count of lines.
- Comments: read in every changed file; only finding 3.

## Checks run

- `git rev-parse HEAD`, `git status --short`, `.the-way` at its gitlink: as expected, 0.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `python -B .the-way/task-cycle/change_file_sizes.py 691d0f6f6 773dc485a`: 0.
- `python -B -m unittest tests.quality.test_function_and_file_size`: 0.
- `python -B` on `tests/quality/test_styleguide_length.py`, `tests/quality/test_guideline_tables.py`, `tests/invariants/test_cross_part_imports.py`, `tests/invariants/test_simulation_isolation.py`: each OK. (My first call, as modules in one `unittest` command, ended with 2 errors of import, a fault of the call; each file run on its own passes.)
- `npm run -s build` and `node --test --test-concurrency=2` on 7 named files: 65 pass, 0.
- The same on the 16 changed test files with `saved-game.test.mjs` and `rule-pick-view.test.mjs`: 389 pass, 0 fail, 0.
- Crafted input at the trust boundary: read in `variable-check.ts`, `saved-game.ts` and the reader; breaks of the count, of the empty list, of the repeat and of the reader's count are all caught.
- The game in Chromium through `npm run local`: page area 360 x 740 with touch. „Idź” with one thing has no „✕”; the empty field stands and shows „już na liście” at the other thing; a second thing is added; „Nie ma już czego dodać.” stands at the disabled button. `phone-measure.js`: no scroll to the side, no text over a frame, no touch area under 48. Then the page area of 1280 px: the fields stand in one row, and the chronicle reads „Idź — Patyk i Jagoda”. The look agrees with the approved mockup of the phone. The console has only the 401 before the login.
- Repeated search for other places that state what changed („Idź” in decisions, glossary, part map, skills; `walkTo`; the old description; the save version): nothing left with the old statement.

- After the orchestrator's request: `guidelines/styleguide-browser-view.md` read to its end and the change held against the sections not read before. The styles take every value from tokens and `python -B tests/invariants/test_browser_view_token_values.py` passes (4 tests, exit 0); `tokens.css` is not changed, so no source is missing. No new shared control: `WalkFields` is built of the shared button and the dashed button and stands in the program editor alone, so the kitchen-sink page needs no sample. The fields take no place in the sections of the other screens; the rule on names typed by the player holds, since the text of a field may break anywhere and the field is no wider than its row. New from this reading: findings 4 and 5.

## Checks not run

- `npm test` whole: the handoff leaves it to CI on the request. ESLint, Prettier and the type check as runs of their own were left to it too.
- The three-thing row and the variable fields in a real browser: seen in jsdom tests only, since the start map gives two things.

Check commands over 15 minutes: none.

Reaches beyond the dispatch: `npm run build` ran once in the reviewed worktree and rewrote its ignored `dist/`; no tracked file changed. `npm ci` and the submodule used the network. The mutation tests took about 17 minutes together, over the 15 the product gives.

## Working copies

One worktree of `773dc485a` at `.runs/review-whole/head`, with its own `.the-way` and dependencies; the local game ran from it and was stopped, the browser session was closed. The worktree and the whole of `.runs/review-whole/` were removed and `git worktree prune` run. The three files `review-whole-*` beside this report are what is kept.

## Unread material:

Of the decisions of my selection, 52 listed in full by the index and the 3 the change adds among them, I read 50 whole; D-289 and D-306 I read with some long lines of their rationale cut. For findings 4 and 5 I read D-499 and D-279 whole besides, and the binding text of D-40 and D-44. The rest of the index, listed by heading alone, I did not open. `guidelines/styleguide-browser-view.md` is read whole. `src/browser/tokens.css` is read to its end, every token and value, with the end of some long `Source:` comments cut. The content of `tests/sim/carried-document-45.mjs` was not read, only run.

## Searches not found or unclear:

- No sentence of the foundation says which archetypes teach „Idź”; the probe answered it from the data.

FAIL 3ad09c9afd3748d98ef95a96f5a8fc19daa31c09

Range `453adf54..3ad09c9a`. What the three commits write is correct, and the foundation needed no further entry. The return step is not complete: three groups of statements still say as true today what the change made false. `return_step.md` gives the step "every other place that states as what holds today what the change altered" (WAY-420).

## Important (blocking)

1. **`understanding.ts` and a test comment still say that every created character takes the mage's archetype.**
   - Contradiction: yes - D-52 and D-541 (the player picks the archetype of a new character among those the Understanding holds).
   - Places: `src/browser/sim/understanding.ts:328-331`, docstring of `runnerArchetype`: "otherwise the archetype every created character takes"; `tests/sim/repertoire.test.mjs:81`: "The predispositions of the archetype every created character takes, the mage's (D-120)".
   - Why: this is the very sentence the step corrected over `CREATED_ARCHETYPE` ("The archetype of every character the player creates"), and both files are ones the step edited. `3ad09c9a` says it did this for the comments that spoke of the archetype of every created character. The first docstring was written by this change itself (`0fedf6af`). A file of the change that restates an entry differently is Important (WAY-263).
   - Evidence: a search across line breaks for `every created character takes`. The phrase wraps in `understanding.ts`, so a one-line search misses it.
   - Way out: "otherwise `CREATED_ARCHETYPE`"; "The predispositions of the mage (D-120)".

2. **A test name and comments still say a new game knows „Zawsze” and „Eksploruj” alone.**
   - Contradiction: yes - D-118, which this change altered: "The condition „Zawsze”, the action „Eksploruj” and the archetype of the mage are in the Understanding from the start of a new game".
   - Place: `tests/sim/repertoire.test.mjs:84-85`: "are all a new game knows" and the test name "a new game's Understanding holds the condition Zawsze and the action Eksploruj alone". The new D-118 sentence is quoted right under that name and says otherwise.
   - The same in comments: `tests/sim/pick-reading.test.mjs:118` ("alone"). Without "alone", incomplete and to be judged with it: `tests/sim/discovery.test.mjs:60`, `tests/sim/spells-discovery.test.mjs:21`, `tests/sim/encounters.test.mjs:630`, `tests/sim/minute-span-split.test.mjs:13`, `tests/view/program-editor.test.mjs:763`.
   - Why: `return_step.md` names the name of a test case among the places to correct. The author's list of searches holds none for this rule. The assertion itself is right and passes.

3. **`README.md` still says the characters of the picture band are drawn from the mage's files.**
   - Contradiction: yes - D-271 (each character of the band stands in the idle sheet of its archetype) and D-540.
   - Place: `README.md:32`: "the characters and the campfire of the picture band are drawn from the same mage and campfire files as in the scene". The change added the craftsman's files in the clause right after it.
   - Why: a craftsman in Siedziba is drawn from `craftsman-idle.png` (`src/browser/view/camp.tsx:59-64`, the sheet of the member's archetype). The author reports having read the README diff and does not name the sentence.
   - Way out: "...from the same files of their archetype and of the campfire as in the scene".

## Minor

1. `src/browser/run-screen.css:1306-1310` ("stands on its first frame, a bend, where the frames are left out") and `guidelines/styleguide-browser-view.md:1704` ("pierwsza klatka to pełne schylenie. Powód: na niej mag stoi pod ograniczeniem ruchu"). Read for every archetype, as D-540 has it, they are false for the craftsman: its first bend frame is standing (figure rows 34-63, as in its idle frame 1; the mage's first bend frame is 36-63 against 32-63). D-271, *Rationale*, accepts this. The report's "Changed only the one that was false for the craftsman" is therefore not right. Minor because both sentences name the mage, for which they hold; a line on the craftsman would keep a later author from reordering its frames against row 9 of the settlements.
2. `src/browser/view/body-row-cells.tsx:3`: the edited comment line is 165 characters long; the block around it wraps at about 110. Prettier does not wrap comments.
3. `src/browser/sim/game.ts:331-332`, docstring of `createCharacter`: "the one a new character makes where none is given" does not read; `CREATED_ARCHETYPE` is meant.

## What holds

- `stryker.config.json`: the five tests are the ones missing; list and directory now agree. The fix is needed and right.
- Comments over `CREATED_ARCHETYPE`, `SCENE_MAGES`, `outsideReason`, `programOf`, `buildSkills`, and the two on the cells in `run-screen.css`: agree with the code, D-271, D-310, D-178 and D-539.
- `guidelines/testing.md`: agrees with `tests/craftsman-sprites.test.mjs` (`scratchRepository`, `assertCommittedSheets`).
- Row 9 of *Settlements to record* goes to data or code; no entry is right. Rows 2-6, 8, 10-14, 16, 18-20 have entries in the change; 1, 7, 15 and 17 are data. I read whole or in their binding part only the entries listed under *Unread material*.
- D-271 "about twenty-six frames" is in the *Rationale*; leaving it is right.
- "version 24" in the tests: none calls 24 current.
- No invariant test changed. No screenshot, no reserved choice, no code made for a test. The step changes no behaviour, so the author's "no walk" agrees with the diff.
- The own-work check looked at lists held by a test; the weak place was prose no test holds (findings 1-3).

## Declined to judge

- The open Minor findings of the whole review: outside the return step.
- The behaviour of the change before `453adf54`: reviewed earlier.

## Checks

| Command | Result |
|---|---|
| `npm run build` | exit 0 |
| `npm test --` each: `tests/quality/` test_mutation_test_selection, test_quality_invariants, test_function_and_file_size; `tests/sim/repertoire`, `tests/craftsman-sprites`, `tests/view/body-row-cells`, `tests/balance/engine` | exit 0 each |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 errors, 0 warnings |
| `npx prettier --check` on the changed code files and `stryker.config.json` | exit 0 |
| `npx eslint` on `src/browser/sim`, `body-row-cells.tsx`, `balance/engine.mjs`, `repertoire.test.mjs` | exit 0 |
| Frame boxes of the mage's and the craftsman's idle and bend sheets, by a scratch script | as in Minor 1 |
| Repeated search over the files git lists, `.the-way` left out, across line breaks: every created character, one archetype, four cells, five lists, „Zawsze” with „Eksploruj”, bend, version 24, `CREATED_ARCHETYPE`, `knownRepertoire` | findings 1-3 |

Not run: the full gate and `progression` (forbidden by the handoff); the mutation run with the five new tests, so whether they pass under the runner is unverified, as the author says. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `return-handoff.md`, `review-whole-fix-report.md`: what was already named to the author.
- `.the-way/task-cycle/change/SKILL.md`, section 1: the search the review repeats.
- `scene.ts`, `understanding.ts`, `game.ts`, `run-screen.css`, `camp.tsx`, `team-cards.tsx`, the styleguide's rules on the scene: passages, to compare the statements with the code.

## Working copies

`.runs/review-return/`: removed. The ignored `dist/` was rebuilt. No tracked file changed.

## Unread material

- `task.md`: *Settlements to record* and *Out of scope* whole; *To do* points 1-10 whole and 11 in part; *Context*, *Decisions in play* and *Questions to settle* in part; *To do* 12 onward and *Acceptance criteria* not read.
- Foundation: D-271, D-539, D-540 whole; D-52, D-175, D-178, D-196, D-289, D-310, D-541 without *Rationale* and *Rejected*; D-118 its binding sentence and the start of *Verification*. The other entries of the change were not read whole; its diff of the glossary, facts, invariants and part map was read.
- `guidelines/testing.md`: the changed row only.

## Searches not found or unclear

None.

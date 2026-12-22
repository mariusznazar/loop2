# Findings of the review of the return step to fix (range 453adf54..3ad09c9a)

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


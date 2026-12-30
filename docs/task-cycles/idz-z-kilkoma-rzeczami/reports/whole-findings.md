# Findings of the review of the whole change (range 691d0f6f6..773dc485a), in the reviewer's words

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

